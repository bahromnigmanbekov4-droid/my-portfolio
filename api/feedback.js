import { createHmac } from 'node:crypto';

const publicFields = 'id,name,role,message,rating,created_at';
const maxBytes = 8000;
function reply(res, status, data) {
 res.statusCode = status;
 res.setHeader('Content-Type', 'application/json; charset=utf-8');
 res.setHeader('Cache-Control', 'no-store');
 res.end(JSON.stringify(data));
}
async function readBody(req) {
 if (req.body !== undefined) {
  const raw = typeof req.body === 'string' ? req.body : JSON.stringify(req.body);
  if (Buffer.byteLength(raw) > maxBytes) throw new Error('payload');
  return JSON.parse(raw);
 }
 const chunks = []; let size = 0;
 for await (const chunk of req) {
  size += Buffer.byteLength(chunk);
  if (size > maxBytes) throw new Error('payload');
  chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
 }
 return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}
export function createFeedbackHandler({ env = process.env, fetchImpl = fetch, now = Date.now } = {}) {
 return async function feedback(req, res) {
  if (!['GET', 'POST'].includes(req.method)) {
   res.setHeader('Allow', 'GET, POST'); return reply(res, 405, { error: 'method' });
  }
  if (req.method === 'POST') {
   if (req.headers.origin) {
    try { if (new URL(req.headers.origin).host !== req.headers.host) return reply(res, 403, { error: 'origin' }); }
    catch { return reply(res, 403, { error: 'origin' }); }
   }
   if (!(req.headers['content-type'] || '').startsWith('application/json')) return reply(res, 415, { error: 'content_type' });
  }
  let body;
  if (req.method === 'POST') {
   try { body = await readBody(req); }
   catch (error) { return reply(res, error.message === 'payload' ? 413 : 400, { error: 'invalid' }); }
   if (!body || typeof body !== 'object' || Array.isArray(body)) return reply(res, 400, { error: 'invalid' });
   if (body.website) return reply(res, 400, { error: 'invalid' });
   body = {
    name: typeof body.name === 'string' ? body.name.trim() : '',
    role: typeof body.role === 'string' ? body.role.trim() : '',
    message: typeof body.message === 'string' ? body.message.trim() : '',
    rating: body.rating
   };
   if (body.name.length < 2 || body.name.length > 60 || body.role.length > 80 || body.message.length < 10 || body.message.length > 1000 || !Number.isInteger(body.rating) || body.rating < 1 || body.rating > 5) {
    return reply(res, 400, { error: 'invalid' });
   }
  }
  const secret = env.SUPABASE_SECRET_KEY;
  let base;
  try { base = new URL(env.SUPABASE_URL); if (base.protocol !== 'https:') throw new Error(); }
  catch { base = null; }
  if (!base || !secret) {
   return reply(res, req.method === 'GET' ? 200 : 503, req.method === 'GET' ? { configured: false, reviews: [] } : { error: 'not_configured' });
  }
  const headers = { apikey: secret, 'Content-Type': 'application/json' };
  // Legacy service_role JWTs need Authorization; modern sb_secret keys use apikey.
  if (!secret.startsWith('sb_secret_')) headers.Authorization = `Bearer ${secret}`;
  try {
   if (req.method === 'GET') {
    const url = new URL('/rest/v1/feedback', base);
    url.search = new URLSearchParams({ select: publicFields, order: 'created_at.desc,id.desc', limit: '3' }).toString();
    const result = await fetchImpl(url, { headers, signal: AbortSignal.timeout(8000) });
    if (!result.ok) return reply(res, 502, { error: 'unavailable' });
    const reviews = await result.json();
    if (!Array.isArray(reviews)) return reply(res, 502, { error: 'unavailable' });
    return reply(res, 200, { configured: true, reviews: reviews.slice(0, 3).map(({ id, name, role, message, rating, created_at }) => ({ id, name, role, message, rating, created_at })) });
   }
   const ip = env.VERCEL ? String(req.headers['x-forwarded-for'] || '').split(',')[0].trim() : (req.socket?.remoteAddress || 'local');
   const client_hash = createHmac('sha256', secret).update(ip || 'unknown').digest('hex');
   const minute_bucket = Math.floor(now() / 60000);
   const result = await fetchImpl(new URL(`/rest/v1/feedback?select=${publicFields}`, base), {
    method: 'POST', headers: { ...headers, Prefer: 'return=representation' },
    body: JSON.stringify({ ...body, client_hash, minute_bucket }), signal: AbortSignal.timeout(8000)
   });
   if (result.status === 409) { res.setHeader('Retry-After', '60'); return reply(res, 429, { error: 'rate_limit' }); }
   if (!result.ok) return reply(res, 502, { error: 'unavailable' });
   const rows = await result.json();
   if (!rows[0]?.id) return reply(res, 502, { error: 'unavailable' });
   const { id, name, role, message, rating, created_at } = rows[0];
   return reply(res, 201, { review: { id, name, role, message, rating, created_at } });
  } catch { return reply(res, 502, { error: 'unavailable' }); }
 };
}
export default createFeedbackHandler();

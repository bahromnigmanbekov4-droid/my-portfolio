import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createFeedbackHandler } from '../api/feedback.js';

async function fixture(t, options) {
 const server=http.createServer(createFeedbackHandler(options));
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 t.after(()=>new Promise(resolve=>server.close(resolve)));
 return `http://127.0.0.1:${server.address().port}/api/feedback`;
}
const env={SUPABASE_URL:'https://example.supabase.co',SUPABASE_SECRET_KEY:'sb_secret_test'};
const review={name:'Test client',role:'Founder',rating:5,message:'A helpful and thoughtful interface.'};
const post=(url,body=review)=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});

test('unconfigured storage returns demo mode and never claims to save',async t=>{
 const url=await fixture(t,{env:{}});
 assert.deepEqual(await(await fetch(url)).json(),{configured:false,reviews:[]});
 assert.equal((await post(url)).status,503);
});
test('shared persistence, safe public fields, and latest three results',async t=>{
 const rows=[];
 const fetchImpl=async(url,options)=>{
  if(options.method==='POST'){
   const data=JSON.parse(options.body);assert(!JSON.stringify(data).includes('127.0.0.1'));
   const row={...data,id:String(rows.length+1),created_at:new Date().toISOString()};rows.unshift(row);
   return Response.json([row],{status:201});
  }
  assert.equal(new URL(url).searchParams.get('limit'),'3');
  return Response.json(rows);
 };
 const url=await fixture(t,{env,fetchImpl});
 for(let i=0;i<5;i++)assert.equal((await post(url,{...review,name:`Client ${i}`})).status,201);
 const data=await(await fetch(url)).json();
 assert.equal(data.reviews.length,3);assert.equal(data.reviews[0].name,'Client 4');
 assert(!JSON.stringify(data).includes('client_hash'));assert(!JSON.stringify(data).includes('minute_bucket'));
});
test('rejects invalid bodies, ratings, oversized input and cross-origin writes',async t=>{
 const url=await fixture(t,{env,fetchImpl:()=>{throw Error('must not call database');}});
 for(const body of [null,[],{}, {...review,name:' '},{...review,rating:9},{...review,message:'short'},{...review,website:'spam'}])assert.equal((await post(url,body)).status,400);
 assert.equal((await post(url,{...review,message:'x'.repeat(9000)})).status,413);
 assert.equal((await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Origin:'https://other.example'},body:JSON.stringify(review)})).status,403);
 assert.equal((await fetch(url,{method:'DELETE'})).status,405);
});
test('database cooldown and failures are reported without leaking secrets',async t=>{
 const limited=await fixture(t,{env,fetchImpl:async()=>new Response('',{status:409})});
 assert.equal((await post(limited)).status,429);
 const failed=await fixture(t,{env,fetchImpl:async()=>{throw Error('sb_secret_test');}});
 const response=await fetch(failed);assert.equal(response.status,502);assert(!JSON.stringify(await response.json()).includes('sb_secret'));
});

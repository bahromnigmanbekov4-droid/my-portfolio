import feedback from './api/feedback.js';
﻿import http from 'node:http';
import { readFile } from 'node:fs/promises';
const port = Number(process.env.PORT || 3000);
const routes = { '/assets/openai.svg': ['assets/openai.svg', 'image/svg+xml'], '/assets/claude.svg': ['assets/claude.svg', 'image/svg+xml'], '/assets/canva.svg': ['assets/canva.svg', 'image/svg+xml'], '/assets/figma.svg': ['assets/figma.svg', 'image/svg+xml'], '/assets/brand.png': ['assets/brand.png', 'image/png'], '/assets/bahrom.jpg': ['assets/bahrom.jpg', 'image/jpeg'], '/assets/uzer7.png': ['assets/uzer7.png', 'image/png'], '/assets/uzcinma.jpg': ['assets/uzcinma.jpg', 'image/jpeg'], '/assets/granit.jpg': ['assets/granit.jpg', 'image/jpeg'], '/assets/devroom.jpg': ['assets/devroom.jpg', 'image/jpeg'], '/feedback.js': ['feedback.js', 'text/javascript'], '/': ['index.html', 'text/html'], '/index.html': ['index.html', 'text/html'], '/style.css': ['style.css', 'text/css'], '/script.js': ['script.js', 'text/javascript'] };
http.createServer(async (req, res) => {
 if (new URL(req.url, 'http://localhost').pathname === '/api/feedback') return feedback(req, res);
 const route = routes[new URL(req.url, 'http://localhost').pathname];
 if (!route) { res.writeHead(404); res.end('Not found'); return; }
 try { const data = await readFile(new URL(route[0], import.meta.url)); res.writeHead(200, { 'Content-Type': route[1].startsWith('text/') ? `${route[1]}; charset=utf-8` : route[1] }); res.end(data); }
 catch { res.writeHead(500); res.end('Unable to load page'); }
}).listen(port, () => console.log(`Portfolio: http://localhost:${port}`));

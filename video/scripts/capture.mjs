#!/usr/bin/env node
// Captures screens of the academy's own activities for "screen demonstration" scenes.
// Serves the site from this repository (preview mode, every lesson unlocked), opens a page at
// 1920x1080 and saves a PNG to video/public/captures/<name>.png.
//
//   npm run capture -- "#trader-4" trader-4-module
//   npm run capture -- "#trader-4" trader-4-label --click "text=Label market structure" --wait 800
//
// Needs Playwright:  npm install --no-save playwright && npx playwright install chromium
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = path.resolve(ROOT, '..');
const args = process.argv.slice(2);
const [route, name] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
if (!route || !name) { console.error('Usage: npm run capture -- "<#route>" <name> [--click selector]... [--wait ms]'); process.exit(1); }
const clicks = args.flatMap((a, i) => (a === '--click' ? [args[i + 1]] : []));
const wait = Number(args[args.indexOf('--wait') + 1]) || 600;

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { console.error('Install Playwright first: npm install --no-save playwright'); process.exit(1); }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.json': 'application/json', '.woff2': 'font/woff2' };
const server = http.createServer((req, res) => {
  const p = path.join(SITE, decodeURIComponent(req.url.split('?')[0]) === '/' ? 'index.html' : decodeURIComponent(req.url.split('?')[0]));
  if (!p.startsWith(SITE) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'content-type': TYPES[path.extname(p)] ?? 'application/octet-stream' });
  fs.createReadStream(p).pipe(res);
}).listen(0);
const port = server.address().port;
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${port}/${route.startsWith('#') ? route : '#' + route}`);
await page.waitForTimeout(wait);
for (const c of clicks) { await page.click(c); await page.waitForTimeout(wait); }
const out = path.join(ROOT, 'public', 'captures');
fs.mkdirSync(out, { recursive: true });
await page.screenshot({ path: path.join(out, `${name}.png`) });
await browser.close(); server.close();
console.log(`Saved public/captures/${name}.png. Use it in a scene: { "component": "Screenshot", "props": { "src": "captures/${name}.png" } }`);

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
const planFile = args.includes('--plan') ? args[args.indexOf('--plan') + 1] : null;
const [route, name] = args.filter((a, i) => !a.startsWith('--') && !args[i - 1]?.startsWith('--'));
if (!planFile && (!route || !name)) { console.error('Usage: npm run capture -- "<#route>" <name> [--click selector]... [--wait ms]\n   or: npm run capture -- --plan capture-plans/<file>.json'); process.exit(1); }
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
const out = path.join(ROOT, 'public', 'captures');
fs.mkdirSync(out, { recursive: true });

// Plan mode: each plan opens a route (and an activity), then runs steps: { "shot": name, "marks": { key: selector } },
// { "click": selector }, { "fill": selector, "value": text }, { "set": slider, "value": n }, { "select": selector,
// "value": option }, { "press": key }, { "wait": ms }. A shot is the whole activity panel, taken twice: at desktop
// width for the academy video (<name>.png) and at phone width for the vertical short (<name>-v.png).
// captures/<plan file>.json records each shot's size, where its marks sit (boxes in CSS pixels, for
// highlights) and where each interaction happened (fractions of the shot taken just before it), so a
// scene's cursor moves to exactly the right control.
if (planFile) {
  const plans = JSON.parse(fs.readFileSync(path.resolve(ROOT, planFile), 'utf8'));
  const meta = { shots: {}, clicks: {} };
  const VIEWS = [{ key: '', vp: { width: 1600, height: 1000 } }, { key: '-v', vp: { width: 620, height: 1000 } }];
  for (const view of VIEWS) {
    for (const plan of plans) {
      const page = await browser.newPage({ viewport: view.vp, deviceScaleFactor: 2, reducedMotion: 'reduce' });
      await page.goto(`http://127.0.0.1:${port}/${plan.route}`);
      await page.waitForTimeout(700);
      await page.addStyleTag({ content: '.toast,.burst{display:none!important} header{position:static!important}' });
      if (plan.open) { await page.click(plan.open); await page.waitForTimeout(800); }
      let last = null;
      for (const st of plan.steps) {
        if (st.wait) await page.waitForTimeout(st.wait);
        if (st.press) { await page.keyboard.press(st.press); await page.waitForTimeout(400); }
        const target = st.click ?? st.fill ?? st.set ?? st.select;
        if (target) {
          const el = page.locator(target).first();
          const b = await el.boundingBox();
          // Where the cursor goes, as fractions of the last shot. A slider's point is where its thumb ends up.
          let px = b ? b.x + b.width / 2 : 0;
          if (b && st.set !== undefined) {
            const [mn, mx] = await el.evaluate(e => [Number(e.min || 0), Number(e.max || 100)]);
            px = b.x + b.width * ((Number(st.value) - mn) / (mx - mn || 1));
          }
          if (last && b) {
            const id = st.id ?? target, c = (meta.clicks[last.name] ??= {});
            c[id] = { ...(c[id] ?? {}), [view.key ? 'v' : 'l']: [(px - last.clip.x) / last.clip.width, ((b.y + b.height / 2) - last.clip.y) / last.clip.height] };
          }
          if (st.click) await el.click();
          if (st.fill) await el.fill(String(st.value));
          if (st.select) await el.selectOption(String(st.value));
          if (st.set !== undefined) await el.evaluate((e, v) => { e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }, String(st.value));
          await page.waitForTimeout(st.after ?? 600);
        }
        if (st.shot) {
          // The whole activity panel, so every control is in the picture; scenes scroll it on cue.
          const el = page.locator(plan.panel ?? 'article.panel').first();
          await el.screenshot({ path: path.join(out, `${st.shot}${view.key}.png`) });
          // Measured after the screenshot, which may have scrolled the page.
          const box = await el.boundingBox();
          const marks = {};
          for (const [k, sel] of Object.entries(st.marks ?? {})) { const mb = await page.locator(sel).first().boundingBox(); if (mb) marks[k] = [mb.x - box.x, mb.y - box.y, mb.width, mb.height].map(Math.round); }
          const prev = meta.shots[st.shot] ?? {};
          meta.shots[st.shot] = { ...prev, [view.key ? 'v' : 'l']: [Math.round(box.width), Math.round(box.height)], marks: { ...(prev.marks ?? {}), [view.key ? 'v' : 'l']: marks } };
          last = { name: st.shot, clip: box };
        }
      }
      await page.close();
    }
  }
  const metaPath = path.join(out, path.basename(planFile));
  fs.writeFileSync(metaPath, JSON.stringify(meta, null, 1) + '\n');
  await browser.close(); server.close();
  console.log(`Saved ${Object.keys(meta.shots).length} shots (two sizes each) and ${path.relative(ROOT, metaPath)}.`);
  process.exit(0);
}
const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
await page.goto(`http://127.0.0.1:${port}/${route.startsWith('#') ? route : '#' + route}`);
await page.waitForTimeout(wait);
for (const c of clicks) { await page.click(c); await page.waitForTimeout(wait); }
await page.screenshot({ path: path.join(out, `${name}.png`) });
await browser.close(); server.close();
console.log(`Saved public/captures/${name}.png. Use it in a scene: { "component": "Screenshot", "props": { "src": "captures/${name}.png" } }`);

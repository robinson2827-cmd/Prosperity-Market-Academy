#!/usr/bin/env node
/*
 Uploads finished course videos to Bunny Stream, with their English captions.

   BUNNY_LIBRARY_ID=123456 BUNNY_API_KEY=... node scripts/upload-bunny.mjs --all
   node scripts/upload-bunny.mjs investor-1-v1 trader-6-v1     # only these site keys
   node scripts/upload-bunny.mjs --all --dry-run              # list what would be uploaded

 BUNNY_API_KEY is the video library's API key (Stream > your library > API). Keep it out of files
 and chats. In a session whose network proxy adds the key to requests for video.bunnycdn.com,
 any placeholder value works.

 For each video slot on the site (docs/videos/VIDEO-LIST.md) the master is the config whose key or
 `embedAs` matches, rendered in video/out/<config>/<config>.mp4 by scripts/render.mjs. Only the
 landscape version is uploaded: the vertical shorts are for promotion, not the course.

 Safe to run again: each Bunny video id is written to video/hosted.json as soon as it is created,
 and anything already uploaded is skipped. After uploading:
   1. js/content/videos.js lists the uploaded keys ({ bunny: true }), so lesson pages show them;
   2. run `node scripts/build-site.mjs` (in the site folder) and run supabase/seed.sql again, which
      stores the Bunny ids in the database for the video-access function. See docs/payments/SETUP.md,
      Step 8.
*/
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = path.resolve(ROOT, '..');
const API = process.env.BUNNY_API_URL || 'https://video.bunnycdn.com'; // override only for local tests
const HOSTED = path.join(ROOT, 'hosted.json');
const args = process.argv.slice(2), dry = args.includes('--dry-run'), all = args.includes('--all');
const wanted = args.filter(a => !a.startsWith('--'));
if (!all && !wanted.length) { console.error('Name the site keys to upload, or pass --all.'); process.exit(1); }

const lib = process.env.BUNNY_LIBRARY_ID, key = process.env.BUNNY_API_KEY;
if (!dry && (!lib || !key)) { console.error('Set BUNNY_LIBRARY_ID and BUNNY_API_KEY first.'); process.exit(1); }

// ---------------------------------------------------------------- what to upload
const cfgs = fs.readdirSync(path.join(ROOT, 'configs')).filter(f => f.endsWith('.json'))
  .map(f => ({ key: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(ROOT, 'configs', f), 'utf8')) }))
  .filter(c => !/-short$/.test(c.key) && (c.embedAs || /-v\d+$/.test(c.key)));
const slots = new Map();
for (const c of cfgs) slots.set(c.embedAs || c.key, c);
const hosted = fs.existsSync(HOSTED) ? JSON.parse(fs.readFileSync(HOSTED, 'utf8')) : {};
const save = () => fs.writeFileSync(HOSTED, JSON.stringify(Object.fromEntries(Object.entries(hosted).sort()), null, 2) + '\n');
const todo = [...slots].filter(([id]) => all || wanted.includes(id));
for (const w of wanted) if (!slots.has(w)) console.warn(`No config is the video for ${w}; skipped.`);

// ---------------------------------------------------------------- Bunny API
async function bunny(method, p, body, type = 'application/json') {
  for (let attempt = 1; ; attempt++) {
    const r = await fetch(`${API}/library/${encodeURIComponent(lib)}${p}`, {
      method, headers: { AccessKey: key, accept: 'application/json', ...(body ? { 'content-type': type } : {}) },
      body: body && type === 'application/json' ? JSON.stringify(body) : body });
    if (r.ok) return r.json().catch(() => ({}));
    if (r.status === 401) throw new Error('Bunny refused the API key (401). Use the video library\'s own API key, not the account key.');
    if (attempt >= 4 || (r.status < 500 && r.status !== 429)) throw new Error(`${method} ${p}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    await new Promise(res => setTimeout(res, 2000 * attempt));
  }
}

let done = 0, skipped = 0;
for (const [id, cfg] of todo) {
  const dir = path.join(ROOT, 'out', cfg.key), mp4 = path.join(dir, `${cfg.key}.mp4`), vtt = path.join(dir, `${cfg.key}.vtt`);
  const h = hosted[id] || {};
  if (h.uploaded) { skipped++; continue; }
  if (!fs.existsSync(mp4) || !fs.existsSync(vtt)) { console.warn(`${id}: no rendered master in out/${cfg.key}/ (run scripts/render.mjs ${cfg.key}); skipped.`); continue; }
  if (dry) { console.log(`would upload ${id} from out/${cfg.key}/ (${(fs.statSync(mp4).size / 1e6).toFixed(1)} MB)`); continue; }
  if (!h.bunny_id) {
    const v = await bunny('POST', '/videos', { title: `${id} · ${cfg.title}` });
    if (!v.guid) throw new Error(`${id}: Bunny did not return a video id`);
    hosted[id] = { bunny_id: v.guid, config: cfg.key, uploaded: false };
    save();
  }
  const guid = hosted[id].bunny_id;
  process.stdout.write(`${id}: uploading ${(fs.statSync(mp4).size / 1e6).toFixed(1)} MB… `);
  await bunny('PUT', `/videos/${guid}`, fs.readFileSync(mp4), 'application/octet-stream');
  await bunny('POST', `/videos/${guid}/captions/en`, { srclang: 'en', label: 'English', captionsFile: fs.readFileSync(vtt).toString('base64') });
  hosted[id] = { ...hosted[id], uploaded: true, at: new Date().toISOString() };
  save();
  done++;
  console.log('done');
}
if (dry) process.exit(0);

// ---------------------------------------------------------------- list uploaded videos on the site
const vjs = path.join(SITE, 'js/content/videos.js');
const src = fs.readFileSync(vjs, 'utf8');
const m = src.match(/const VIDEOS=\{([\s\S]*?)\n\};/);
if (!m) throw new Error('Could not find the VIDEOS list in js/content/videos.js');
const kept = m[1].split('\n').filter(l => l.trim() && !/\{bunny:true\}/.test(l));
const ours = Object.entries(hosted).filter(([, h]) => h.uploaded).map(([id]) => `  '${id}': {bunny:true},`).filter(l => !kept.some(k => k.includes(l.split(':')[0].trim())));
fs.writeFileSync(vjs, src.replace(m[0], `const VIDEOS={\n${[...kept, ...ours].join('\n')}\n};`));
console.log(`\nUploaded ${done}, already there ${skipped}. ${ours.length} hosted videos are listed in js/content/videos.js.`);
console.log('Next: node scripts/build-site.mjs, then run supabase/seed.sql again so the database has the Bunny ids.');

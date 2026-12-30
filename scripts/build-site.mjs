#!/usr/bin/env node
/*
 Builds the public website and the protected course content from this source folder.

   node scripts/build-site.mjs

 Output
   dist/site/               The public website. Upload this to the public GitHub Pages repository.
                            It contains the engine, catalog, dictionary and titles, but no lesson text,
                            quizzes, "explain it more simply" text, lab code or exercise code.
   dist/content-items.json  The protected content, one row per lesson, lab or exercise. Upload it in the
                            admin page (Content tab). Supabase row-level security serves each row only
                            to accounts allowed to open it.
   supabase/seed.sql        Courses, modules and the starting products, prices, free items and
                            Practice Lab items, generated from js/content/catalog.js.

 Requires Node 18+ and the `acorn` package (npm install, in this folder).
*/
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const acorn = require('acorn');

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const OUT = path.join(ROOT, 'dist');
const SITE = path.join(OUT, 'site');
const rd = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

const ENGINE = ['js/engine/core.js', 'js/engine/charts.js', 'js/engine/labs.js', 'js/engine/exercises.js', 'js/engine/builders.js'];
const ORDER = ['market-data.js', ...ENGINE, 'js/content/lessons.js', 'js/content/glossary.js', 'js/content/catalog.js', 'js/content/videos.js'];

// ---------------------------------------------------------------- 1. load the source in a sandbox
const ctx = {
  console, setTimeout, clearTimeout, innerWidth: 1200,
  matchMedia: () => ({ matches: false, addEventListener() {} }),
  localStorage: { getItem: () => null, setItem() {} },
  document: { querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getElementById: () => null },
  addEventListener() {},
};
ctx.window = ctx;
vm.createContext(ctx);
for (const f of ORDER) vm.runInContext(rd(f), ctx, { filename: f });
const G = n => vm.runInContext(n, ctx);
const COURSES = G('COURSES'), LESSONS = G('LESSONS'), LABS = G('LABS'), EX = G('EX');
const LABINFO = G('LABINFO'), EXINFO = G('EXINFO'), SIMPLE = G('SIMPLE');

// ---------------------------------------------------------------- 2. protected content items
const fnExpr = (id, fn) => {
  const src = fn.toString();
  for (const cand of [`(${src})`, `({${src}})[${JSON.stringify(id)}]`]) {
    try { new vm.Script(cand); return cand; } catch { /* try the next form */ }
  }
  throw new Error(`cannot serialise ${id}`);
};
const items = [];
const kinds = { lessons: 'lesson', labs: 'lab', ex: 'ex' };
for (const c of COURSES) for (const m of c.mods) for (const [k, kind] of Object.entries(kinds)) for (const id of (m.built?.[k] || [])) {
  let payload, title;
  if (kind === 'lesson') { payload = JSON.stringify({ lesson: LESSONS[id], simple: SIMPLE[id] || null }); title = LESSONS[id].t; }
  if (kind === 'lab') { payload = fnExpr(id, LABS[id]); title = LABINFO[id].t; }
  if (kind === 'ex') { payload = fnExpr(id, EX[id]); title = EXINFO[id].t; }
  items.push({ module_id: m.id, item_id: id, kind, title, payload });
}
const mapped = new Set(items.map(i => i.kind + ':' + i.item_id));
const missing = [...Object.keys(LESSONS).map(k => 'lesson:' + k), ...Object.keys(LABS).map(k => 'lab:' + k), ...Object.keys(EX).map(k => 'ex:' + k)]
  .filter(k => !mapped.has(k));
if (missing.length) throw new Error('Items not in any module (they would be lost): ' + missing.join(', '));

// ---------------------------------------------------------------- 3. strip protected code from public files
function strip(file, names) {
  const src = rd(file);
  const ast = acorn.parse(src, { ecmaVersion: 'latest', sourceType: 'script' });
  const cuts = [];
  (function walk(n) {
    if (!n || typeof n.type !== 'string') return;
    if (n.type === 'VariableDeclarator' && names.includes(n.id?.name) && n.init?.type === 'ObjectExpression') cuts.push(n.init);
    if (n.type === 'CallExpression' && n.callee.type === 'MemberExpression' && n.callee.object.name === 'Object'
        && n.callee.property.name === 'assign' && names.includes(n.arguments[0]?.name) && n.arguments[1]?.type === 'ObjectExpression') cuts.push(n.arguments[1]);
    for (const v of Object.values(n)) Array.isArray(v) ? v.forEach(walk) : (v && typeof v === 'object' && walk(v));
  })(ast);
  let out = src;
  for (const c of cuts.sort((a, b) => b.start - a.start)) out = out.slice(0, c.start) + '{}' + out.slice(c.end);
  acorn.parse(out, { ecmaVersion: 'latest', sourceType: 'script' });
  return out;
}
const publicLessons = () => {
  const stub = Object.fromEntries(Object.entries(LESSONS).map(([id, l]) => [id, { t: l.t, min: l.min, locked: true }]));
  return `/* Public lesson index: titles and reading times only. The lesson text, quizzes and
   simpler explanations are loaded from the protected database for accounts that may open them. */
const LESSONS=${JSON.stringify(stub)};
const LABINFO=${JSON.stringify(LABINFO)};
const EXINFO=${JSON.stringify(EXINFO)};
`;
};

// ---------------------------------------------------------------- 4. write the public site
fs.rmSync(SITE, { recursive: true, force: true });
const put = (rel, data) => { const p = path.join(SITE, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); };
const absent = [];
const copy = rel => fs.existsSync(path.join(ROOT, rel)) ? put(rel, fs.readFileSync(path.join(ROOT, rel))) : absent.push(rel);
for (const f of ['index.html', 'admin.html', 'market-data.js', '.nojekyll', 'css/academy.css', 'css/admin.css',
                 'js/app.js', 'js/access.js', 'js/store.js', 'js/admin.js', 'js/config.js', 'js/vendor/supabase.js',
                 'js/content/catalog.js', 'js/content/videos.js', 'js/engine/core.js', 'js/engine/charts.js']) copy(f);
// Finished lesson videos, captions and transcripts (added by video/scripts/add-to-site.mjs).
if (fs.existsSync(path.join(ROOT, 'videos'))) for (const f of fs.readdirSync(path.join(ROOT, 'videos'))) if (/\.(mp4|vtt|txt|jpg)$/.test(f)) copy(`videos/${f}`);
for (const f of ['js/engine/labs.js', 'js/engine/exercises.js', 'js/engine/builders.js']) put(f, strip(f, ['LABS', 'EX']));
put('js/content/glossary.js', strip('js/content/glossary.js', ['SIMPLE']));
put('js/content/lessons.js', publicLessons());
put('README.md', `# Prosperity Market Academy: public website\n\nThis folder is generated by \`scripts/build-site.mjs\` in the private source repository. Do not edit it here.\nPaid lesson content is not in these files; it is served from the academy's database to accounts with access.\n`);

// leak check: no lesson text, quiz text or lab body may appear in the public files
const pub = fs.readdirSync(SITE, { recursive: true }).filter(f => /\.(js|html)$/.test(f)).map(f => fs.readFileSync(path.join(SITE, f), 'utf8')).join('\n');
const probes = [];
for (const l of Object.values(LESSONS)) { probes.push(l.body[0].slice(20, 80), l.quiz[0].q, l.so.slice(0, 60)); }
// for labs and exercises, check their prose: string literals with at least eight words
const prose = src => { const out = []; const ast = acorn.parse(`(${'x'})`, { ecmaVersion: 'latest' }) && acorn.parse(src, { ecmaVersion: 'latest' });
  (function walk(n) { if (!n || typeof n.type !== 'string') return;
    const t = n.type === 'Literal' && typeof n.value === 'string' ? n.value : n.type === 'TemplateElement' ? n.value.cooked : null;
    if (t && /^[^<>{}=]*$/.test(t) && t.trim().split(/\s+/).length >= 8) out.push(t.trim().slice(0, 70));
    for (const v of Object.values(n)) Array.isArray(v) ? v.forEach(walk) : (v && typeof v === 'object' && walk(v)); })(ast);
  return out; };
const labProbes = [...Object.entries(LABS), ...Object.entries(EX)].flatMap(([id, fn]) => prose(fnExpr(id, fn)));
for (const s of Object.values(SIMPLE)) probes.push(s.slice(0, 50));
const leaks = probes.filter(p => p.length > 25 && pub.includes(p));
if (leaks.length) throw new Error(`${leaks.length} protected snippets found in the public site, e.g. ${JSON.stringify(leaks[0])}`);
// Lab wording that also appears in a shared public helper (for example a generic closing line) is reported, not fatal.
const shared = [...new Set(labProbes.filter(p => pub.includes(p)))];

if (absent.length && !process.env.PARTIAL) throw new Error('Missing files: ' + absent.join(', '));
fs.writeFileSync(path.join(OUT, 'content-items.json'), JSON.stringify({ built: new Date().toISOString(), items }));

// ---------------------------------------------------------------- 5. seed SQL from the catalog
const q = s => `'${String(s).replace(/'/g, "''")}'`;
const FREE_MODULES = ['investor-1', 'investor-2', 'trader-1', 'analyst-1', 'bonus-1'];
const LAB_ITEMS = ['orb-replay', 'bt-journal', 'lq-replay', 'em-replay', 'mg-sim', 'ws-setup', 'ws-ind', 'ws-wl', 'ws-draw', 'ws-paper', 'ws-alert', 'iv-sim', 'ts-sim'];
const sql = [];
sql.push(`-- Generated by scripts/build-site.mjs from js/content/catalog.js. Safe to run more than once.
-- Prices below are PLACEHOLDERS for testing: set real prices in the admin page before launch.
begin;`);
sql.push('insert into public.courses (id, name, sort) values\n' + COURSES.map((c, i) => `  (${q(c.id)}, ${q(c.name)}, ${i + 1})`).join(',\n') +
  '\non conflict (id) do update set name = excluded.name, sort = excluded.sort;');
sql.push('insert into public.modules (id, course_id, n, title) values\n' + COURSES.flatMap(c => c.mods.map(m => `  (${q(m.id)}, ${q(c.id)}, ${m.n}, ${q(m.t)})`)).join(',\n') +
  '\non conflict (id) do update set course_id = excluded.course_id, n = excluded.n, title = excluded.title;');
const free = items.filter(i => FREE_MODULES.includes(i.module_id));
sql.push('insert into public.free_items (module_id, kind, item_id) values\n' + free.map(i => `  (${q(i.module_id)}, ${q(i.kind)}, ${q(i.item_id)})`).join(',\n') + '\non conflict do nothing;');
// Course videos: one row per finished video, with its transcript (protected like the video itself).
// A video's Bunny id comes from video/hosted.json, written by video/scripts/upload-bunny.mjs.
const videos = videoRows();
if (videos.length) {
  sql.push('insert into public.videos (id, module_id, title, bunny_id, transcript) values\n' + videos.map(v =>
    `  (${q(v.id)}, ${q(v.module_id)}, ${q(v.title)}, ${v.bunny_id ? q(v.bunny_id) : 'null'}, ${q(v.transcript)})`).join(',\n') +
    '\non conflict (id) do update set module_id = excluded.module_id, title = excluded.title, transcript = excluded.transcript,\n' +
    '  bunny_id = coalesce(excluded.bunny_id, public.videos.bunny_id), updated_at = now();');
  const freeVids = videos.filter(v => FREE_MODULES.includes(v.module_id));
  if (freeVids.length) sql.push('insert into public.free_items (module_id, kind, item_id) values\n' +
    freeVids.map(v => `  (${q(v.module_id)}, 'video', ${q(v.id)})`).join(',\n') + '\non conflict do nothing;');
}
const labs = items.filter(i => i.kind === 'lab' && LAB_ITEMS.includes(i.item_id));
sql.push('insert into public.lab_items (module_id, kind, item_id) values\n' + labs.map(i => `  (${q(i.module_id)}, ${q(i.kind)}, ${q(i.item_id)})`).join(',\n') + '\non conflict do nothing;');
sql.push(fs.readFileSync(path.join(ROOT, 'supabase/seed-products.sql'), 'utf8'));
sql.push('commit;');
fs.writeFileSync(path.join(ROOT, 'supabase/seed.sql'), sql.join('\n\n') + '\n');

console.log(`Public site: ${SITE}`);
console.log(`Protected items: ${items.length} (${['lesson', 'lab', 'ex'].map(k => items.filter(i => i.kind === k).length + ' ' + k).join(', ')}), ${(fs.statSync(path.join(OUT, 'content-items.json')).size / 1024).toFixed(0)} KB`);
console.log(`Leak check: ${probes.length} lesson snippets checked, none in the public site. Lab and exercise prose: ${labProbes.length} strings, ${shared.length} also used by shared public helpers.`);
console.log(`Seed: supabase/seed.sql (${free.length} free items, ${labs.length} Practice Lab items, ${videos.length} videos, ${videos.filter(v => v.bunny_id).length} uploaded)`);

// The finished video for each slot in the catalog: the config in video/configs whose key or `embedAs`
// is the slot's key (a pilot's vertical cut-down is skipped). Its transcript is built the same way
// video/scripts/render.mjs writes transcript.txt.
function videoRows() {
  const dir = path.join(ROOT, 'video/configs');
  if (!fs.existsSync(dir)) return [];
  const hosted = fs.existsSync(path.join(ROOT, 'video/hosted.json')) ? JSON.parse(rd('video/hosted.json')) : {};
  const cfgs = fs.readdirSync(dir).filter(f => f.endsWith('.json')).map(f => ({ key: f.slice(0, -5), ...JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')) }))
    .filter(c => !/-short$/.test(c.key));
  const say = c => c.scenes.map(s => s.lines?.length ? s.lines.map(l => `${l.who[0].toUpperCase() + l.who.slice(1)}: ${l.text}`).join('\n') : s.narration).filter(Boolean).join('\n\n');
  return COURSES.flatMap(c => c.mods.flatMap(m => (m.vids || []).map((t, k) => {
    const id = `${m.id}-v${k + 1}`, cfg = cfgs.find(x => (x.embedAs || x.key) === id);
    return cfg && { id, module_id: m.id, title: t, bunny_id: hosted[id]?.bunny_id || null, transcript: say(cfg) };
  }))).filter(Boolean);
}

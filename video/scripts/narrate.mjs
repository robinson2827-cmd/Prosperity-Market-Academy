#!/usr/bin/env node
// Generates the narration for one video: one WAV per scene plus public/narration/<key>/timing.json
// (sentence, word and caption timing). Uses the free Kokoro voice model by default.
//
//   npm run narrate -- pilot-market-structure              (all scenes)
//   npm run narrate -- pilot-market-structure --voice af_heart --speed 0.95
//   npm run narrate -- pilot-market-structure --scene range   (redo one scene)
//
// Needs Python 3 with:  pip install kokoro-onnx soundfile
// The model files (about 120 MB) download once into video/.models/.
// Set PYTHON to the Python that has kokoro-onnx installed, if it is not "python3".
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { splitCues, normalizeConfig, speakerOf } from '../src/engine/timeline.ts';
import { validateConfig } from '../src/engine/validate.ts';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(HERE, '..');
const args = process.argv.slice(2);
const key = args.find(a => !a.startsWith('--'));
const opt = n => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
if (!key) { console.error('Usage: npm run narrate -- <video key> [--voice id] [--speed 0.92] [--scene id]'); process.exit(1); }
const cfgPath = path.join(ROOT, 'configs', `${key}.json`);
const cfg = normalizeConfig(JSON.parse(fs.readFileSync(cfgPath, 'utf8')));
const problems = validateConfig(cfg);
if (problems.length) { console.error('Fix the config first:\n- ' + problems.join('\n- ')); process.exit(1); }

// Written forms the voice would misread. Captions keep the written form; only the voice changes.
const SAY = {
  HH: 'higher high', HL: 'higher low', LH: 'lower high', LL: 'lower low', CHoCH: 'change of character', BOS: 'B O S',
  ORB: 'O R B', MES: 'M E S', MNQ: 'M N Q', ES: 'E S', NQ: 'N Q', ETF: 'E T F', ETFs: 'E T Fs', REIT: 'reet', REITs: 'reets',
  'P/E': 'P E', IRA: 'I R A', HSA: 'H S A', '401(k)': 'four oh one K', GDP: 'G D P', POC: 'P O C', HVN: 'H V N', LVN: 'L V N',
  '1R': 'one R', '2R': 'two R', '3R': 'three R', 'S&P': 'S and P', 'e.g.': 'for example', 'vs.': 'versus', 'a.m.': 'A M', 'p.m.': 'P M',
  ...(cfg.pronounce ?? {}),
};
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const spoken = text => Object.entries(SAY).sort((a, b) => b[0].length - a[0].length)
  .reduce((t, [w, say]) => t.replace(new RegExp(`(?<![\\w/])${esc(w)}(?![\\w/])`, 'g'), say), text);
// A sentence ends at . ! or ? before a space, but not inside abbreviations such as a.m. or e.g.
const sentences = text => text.split(/(?<=(?<![\s.][a-zA-Z]\.[a-zA-Z])(?<!\b[a-zA-Z]\.[a-zA-Z]\.)[.!?]["’”)]*)\s+/)
  .map(s => s.trim()).filter(Boolean);

const voice = opt('voice') ?? cfg.voice?.id ?? 'am_michael';
const speed = Number(opt('speed') ?? cfg.voice?.speed ?? 0.92);
const only = opt('scene');
const outDir = path.join(ROOT, 'public', 'narration', key);
fs.mkdirSync(outDir, { recursive: true });

// Model files.
const models = process.env.KOKORO_DIR ?? path.join(ROOT, '.models');
fs.mkdirSync(models, { recursive: true });
const base = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0';
for (const f of ['kokoro-v1.0.int8.onnx', 'voices-v1.0.bin']) {
  const p = path.join(models, f);
  if (fs.existsSync(p)) continue;
  console.log(`Downloading ${f} (once)...`);
  const r = await fetch(`${base}/${f}`);
  if (!r.ok) throw new Error(`Download failed: ${r.status} ${base}/${f}`);
  fs.writeFileSync(p, Buffer.from(await r.arrayBuffer()));
}

const scenes = cfg.scenes.filter(s => !only || s.id === only).filter(s => s.narration?.trim());

// Character voices come from src/characters/voices.json; the narrator from the config (or the CLI).
const VOICES = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'characters', 'voices.json'), 'utf8'));
function voiceOf(who) {
  if (!who) return { who: null, voice, speed };
  const v = VOICES[who];
  if (!v) throw new Error(`No voice for "${who}" in src/characters/voices.json`);
  const o = v.options[v.use];
  return { who, voice: o.voice, speed: o.speed ?? 0.95, ...(o.pause ? { pause: o.pause } : {}) };
}
const partsOf = s => s.lines?.length
  ? s.lines.map(l => ({ ...voiceOf(l.who), text: l.text }))
  : [{ ...voiceOf(speakerOf(cfg, s)), text: s.narration }];
const job = {
  model: path.join(models, 'kokoro-v1.0.int8.onnx'), voices: path.join(models, 'voices-v1.0.bin'),
  voice, speed, pause: 0.32, out_dir: outDir,
  scenes: scenes.map(s => ({ id: s.id, parts: partsOf(s).map(p => ({ voice: p.voice, speed: p.speed, ...(p.pause ? { pause: p.pause } : {}), sentences: sentences(p.text).map(spoken) })) })),
};
console.log(`Narrating ${scenes.length} scene(s) of ${key}...`);
const py = spawnSync(process.env.PYTHON ?? 'python3', [path.join(HERE, 'tts.py')], { input: JSON.stringify(job), encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
if (py.status !== 0) { console.error('Text-to-speech failed. Is kokoro-onnx installed? pip install kokoro-onnx soundfile'); process.exit(1); }
const res = JSON.parse(py.stdout.trim().split('\n').pop());

// Word times: spread each sentence's duration over its words by length, with a little extra for
// the pause after a comma or colon. Accurate to a few tenths of a second, which is enough for
// captions and for animation cues.
const timingPath = path.join(outDir, 'timing.json');
const timing = fs.existsSync(timingPath) && only ? JSON.parse(fs.readFileSync(timingPath, 'utf8')) : { key, voice, scenes: {} };
timing.voice = voice; timing.speed = speed; timing.generated = new Date().toISOString();
// Rhubarb Lip Sync (MIT) gives mouth shapes for scenes a character speaks. Optional: without it
// the characters keep their mouths closed. RHUBARB=/path/to/rhubarb, or rhubarb on the PATH.
const rhubarb = process.env.RHUBARB ?? 'rhubarb';
const hasRhubarb = spawnSync(rhubarb, ['--version'], { encoding: 'utf8' }).status === 0;
let warned = false;
for (const s of scenes) {
  const r = res[s.id];
  const parts = partsOf(s);
  const words = [];
  let k = 0;
  for (const p of parts) for (const sent of sentences(p.text)) {
    const { s: t0, e: t1 } = r.sentences[k++];
    const ws = sent.split(/\s+/).filter(Boolean);
    const wt = ws.map(w => w.replace(/[^A-Za-z0-9]/g, '').length + 2.5 + (/[,;:]$/.test(w) ? 3 : 0));
    const total = wt.reduce((a, b) => a + b, 0);
    let t = t0;
    ws.forEach((w, i) => { const d = (t1 - t0) * wt[i] / total; words.push({ w, s: +t.toFixed(3), e: +(t + d).toFixed(3) }); t += d; });
  }
  const entry = { audio: `narration/${key}/${s.id}.wav`, duration: r.duration, words, cues: splitCues(words) };
  if (parts.some(p => p.who)) {
    entry.lines = parts.map((p, i) => ({ who: p.who, s: r.parts[i].s, e: r.parts[i].e }));
    if (hasRhubarb) {
      const dialog = path.join(outDir, `${s.id}.txt`);
      fs.writeFileSync(dialog, parts.map(p => spoken(p.text)).join('\n'));
      const rb = spawnSync(rhubarb, ['-f', 'json', '-q', '--extendedShapes', 'GHX', '-d', dialog, path.join(outDir, `${s.id}.wav`)], { encoding: 'utf8', maxBuffer: 1 << 26 });
      fs.rmSync(dialog);
      if (rb.status) console.warn(`Lip sync failed for ${s.id}: ${rb.stderr}`);
      else entry.mouth = JSON.parse(rb.stdout).mouthCues;
    } else if (!warned) { console.warn('Rhubarb not found: characters will not move their mouths. Set RHUBARB=/path/to/rhubarb.'); warned = true; }
  }
  timing.scenes[s.id] = entry;
}
// Keep scene order and drop scenes no longer in the config.
timing.scenes = Object.fromEntries(cfg.scenes.filter(s => timing.scenes[s.id]).map(s => [s.id, timing.scenes[s.id]]));
fs.writeFileSync(timingPath, JSON.stringify(timing, null, 1));
const total = Object.values(timing.scenes).reduce((a, s) => a + s.duration, 0);
console.log(`Narration: ${total.toFixed(1)} seconds. Wrote ${path.relative(ROOT, timingPath)}`);

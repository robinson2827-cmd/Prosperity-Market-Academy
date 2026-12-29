// Voices character lines and makes lip-sync timings for them.
//   node scripts/voice-lines.mjs <lines.json> [--all-options]
// For each line, writes public/cast/<id>.wav and public/cast/<id>.json (duration, sentence times
// and Rhubarb mouth cues) with the character's production voice. With --all-options it also writes
// public/cast/auditions/<id>.<n>.wav for every voice option, for comparing voices.
// Needs: PYTHON with kokoro-onnx (see README), KOKORO_DIR with the model files, and Rhubarb Lip Sync
// (MIT; RHUBARB=/path/to/rhubarb, or rhubarb on PATH).
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const [linesFile] = process.argv.slice(2).filter(a => !a.startsWith('--'));
const all = process.argv.includes('--all-options');
if (!linesFile) { console.error('Usage: node scripts/voice-lines.mjs <lines.json> [--all-options]'); process.exit(1); }
const lines = JSON.parse(fs.readFileSync(path.resolve(linesFile), 'utf8'));
const voices = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/characters/voices.json'), 'utf8'));
const models = process.env.KOKORO_DIR ?? path.join(ROOT, '.models');
const rhubarb = process.env.RHUBARB ?? 'rhubarb';
const outDir = path.join(ROOT, 'public', 'cast');
fs.mkdirSync(path.join(outDir, 'auditions'), { recursive: true });
// A sentence ends at . ! or ? before a space, but not inside abbreviations such as a.m. or e.g.
const sentences = text => text.split(/(?<=(?<![\s.][a-zA-Z]\.[a-zA-Z])(?<!\b[a-zA-Z]\.[a-zA-Z]\.)[.!?]["’”)]*)\s+/)
  .map(s => s.trim()).filter(Boolean);

function tts(option, items, dir) {
  if (option.engine !== 'kokoro') throw new Error(`Engine ${option.engine} is not set up yet`);
  const job = { model: path.join(models, 'kokoro-v1.0.int8.onnx'), voices: path.join(models, 'voices-v1.0.bin'),
    voice: option.voice, speed: option.speed ?? 0.95, pause: option.pause ?? 0.3, out_dir: dir,
    scenes: items.map(l => ({ id: l.id, sentences: sentences(l.text) })) };
  const r = spawnSync(process.env.PYTHON ?? 'python3', [path.join(HERE, 'tts.py')], { input: JSON.stringify(job), encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'], maxBuffer: 1 << 26 });
  if (r.status) throw new Error('Text to speech failed');
  return JSON.parse(r.stdout);
}

function mouthCues(wav, text) {
  const dialog = path.join(os.tmpdir(), `dialog-${process.pid}.txt`);
  fs.writeFileSync(dialog, text);
  const r = spawnSync(rhubarb, ['-f', 'json', '-q', '--extendedShapes', 'GHX', '-d', dialog, wav], { encoding: 'utf8', maxBuffer: 1 << 26 });
  if (r.status) throw new Error(`Rhubarb failed: ${r.stderr}`);
  return JSON.parse(r.stdout).mouthCues;
}

const byWho = Object.groupBy(lines, l => l.who);
for (const [who, items] of Object.entries(byWho)) {
  const v = voices[who];
  if (!v) throw new Error(`No voice settings for ${who}`);
  const opts = all ? v.options.map((o, i) => [o, i]) : [[v.options[v.use], v.use]];
  for (const [option, i] of opts) {
    const dir = i === v.use ? outDir : path.join(outDir, 'auditions');
    const timing = tts(option, items, dir);
    for (const l of items) {
      const wav = path.join(dir, `${l.id}.wav`);
      if (i === v.use) {
        const cues = mouthCues(wav, l.text);
        fs.writeFileSync(path.join(outDir, `${l.id}.json`), JSON.stringify({ who, voice: option, text: l.text, ...timing[l.id], mouth: cues }) + '\n');
        if (all) fs.copyFileSync(wav, path.join(outDir, 'auditions', `${l.id}.${i}.wav`));
      } else {
        fs.renameSync(wav, path.join(outDir, 'auditions', `${l.id}.${i}.wav`));
      }
      console.log(`${l.id} · ${option.voice}${i === v.use ? ' (production)' : ''}`);
    }
  }
}

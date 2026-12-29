#!/usr/bin/env node
// Renders a video to MP4, with captions (.vtt and .srt), a transcript and a poster image.
//
//   npm run render -- pilot-market-structure                   (landscape and vertical)
//   npm run render -- pilot-market-structure --format vertical
//   npm run render -- pilot-market-structure --draft           (half size, quicker, for review)
//
// Output: video/out/<key>/<key>.mp4, <key>.vtt, <key>.srt, <key>-vertical.mp4 ..., transcript.txt
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { absoluteCues, buildTimeline, toVtt, toSrt, FORMATS, FPS } from '../src/engine/timeline.ts';
import { validateConfig } from '../src/engine/validate.ts';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const args = process.argv.slice(2);
const key = args.find(a => !a.startsWith('--'));
const opt = n => { const i = args.indexOf(`--${n}`); return i >= 0 ? args[i + 1] : undefined; };
if (!key) { console.error('Usage: npm run render -- <video key> [--format landscape|vertical] [--draft]'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'configs', `${key}.json`), 'utf8'));
const problems = validateConfig(cfg);
if (problems.length) { console.error('Fix the config first:\n- ' + problems.join('\n- ')); process.exit(1); }
const timingPath = path.join(ROOT, 'public', 'narration', key, 'timing.json');
if (!fs.existsSync(timingPath)) { console.error(`No narration yet. Run: npm run narrate -- ${key}`); process.exit(1); }
const timing = JSON.parse(fs.readFileSync(timingPath, 'utf8'));
const draft = args.includes('--draft');
const formats = opt('format') ? [opt('format')] : Object.keys(FORMATS);
const out = path.join(ROOT, 'out', key);
fs.mkdirSync(out, { recursive: true });

fs.writeFileSync(path.join(out, 'transcript.txt'), `${cfg.title}\n\n` + cfg.scenes.map(s => s.lines?.length ? s.lines.map(l => `${l.who[0].toUpperCase() + l.who.slice(1)}: ${l.text}`).join('\n') : s.narration).filter(Boolean).join('\n\n') + '\n');
for (const format of formats) {
  const id = format === 'landscape' ? key : `${key}-vertical`;
  const file = path.join(out, `${id}${draft ? '-draft' : ''}.mp4`);
  const cues = absoluteCues(cfg, timing, format);
  fs.writeFileSync(path.join(out, `${id}.vtt`), toVtt(cues));
  fs.writeFileSync(path.join(out, `${id}.srt`), toSrt(cues));
  const tl = buildTimeline(cfg, timing, format);
  console.log(`Rendering ${id}: ${(tl.totalFrames / FPS).toFixed(1)} s at ${FORMATS[format].width}x${FORMATS[format].height}${draft ? ' (draft, half size)' : ''}`);
  const r = spawnSync('npx', ['remotion', 'render', 'src/index.ts', id, file, ...(draft ? ['--scale=0.5', '--crf=26'] : []), '--log=error'], { cwd: ROOT, stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
  // Poster: the middle of the second scene.
  const sc = tl.segments.find(s => s.kind === 'scene' && s.index === Math.min(1, cfg.scenes.length - 1));
  spawnSync('npx', ['remotion', 'still', 'src/index.ts', id, path.join(out, `${id}.jpg`), `--frame=${sc.from + Math.floor(sc.frames * 0.85)}`, '--log=error', ...(draft ? ['--scale=0.5'] : [])], { cwd: ROOT, stdio: 'inherit' });
  console.log(`  ${path.relative(ROOT, file)}  (${(fs.statSync(file).size / 1e6).toFixed(1)} MB)`);
}
console.log(`\nCaptions and transcript are in ${path.relative(ROOT, out)}/. To put the landscape video on the site: npm run add-to-site -- ${key}`);

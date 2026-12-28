#!/usr/bin/env node
// Puts a finished, approved video into a course lesson.
//
//   npm run add-to-site -- pilot-market-structure                 (copies MP4, captions, transcript
//                                                                   into ../videos/ and lists it)
//   npm run add-to-site -- pilot-market-structure --yt VIDEO_ID   (YouTube instead of a file)
//
// The lesson slot comes from the config's "embedAs" (a key from docs/videos/VIDEO-LIST.md).
// Only run this once the video has been reviewed and approved: the site then shows it as a
// finished "Watch it" step.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const SITE = path.resolve(ROOT, '..');
const args = process.argv.slice(2);
const key = args.find(a => !a.startsWith('--'));
const yi = args.indexOf('--yt'), yt = yi >= 0 ? args[yi + 1] : null;
if (!key) { console.error('Usage: npm run add-to-site -- <video key> [--yt YOUTUBE_ID]'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'configs', `${key}.json`), 'utf8'));
const slot = cfg.embedAs;
if (!slot) { console.error(`Add "embedAs": "<key from VIDEO-LIST.md>" to configs/${key}.json first.`); process.exit(1); }
const list = fs.readFileSync(path.join(SITE, 'docs/videos/VIDEO-LIST.md'), 'utf8');
if (!list.includes('`' + slot + '`')) { console.error(`"${slot}" is not a key in docs/videos/VIDEO-LIST.md.`); process.exit(1); }

let entry;
if (yt) entry = `{yt:'${yt}'}`;
else {
  const out = path.join(ROOT, 'out', key);
  for (const f of [`${key}.mp4`, `${key}.vtt`, 'transcript.txt']) if (!fs.existsSync(path.join(out, f))) { console.error(`Missing ${f}. Run: npm run render -- ${key} --format landscape`); process.exit(1); }
  const size = fs.statSync(path.join(out, `${key}.mp4`)).size;
  if (size > 95e6) { console.error(`The MP4 is ${(size / 1e6).toFixed(0)} MB; GitHub refuses files over 100 MB. Upload it to YouTube and use --yt.`); process.exit(1); }
  fs.mkdirSync(path.join(SITE, 'videos'), { recursive: true });
  fs.copyFileSync(path.join(out, `${key}.mp4`), path.join(SITE, 'videos', `${slot}.mp4`));
  fs.copyFileSync(path.join(out, `${key}.vtt`), path.join(SITE, 'videos', `${slot}.vtt`));
  fs.copyFileSync(path.join(out, 'transcript.txt'), path.join(SITE, 'videos', `${slot}.txt`));
  entry = `{src:'videos/${slot}.mp4', vtt:'videos/${slot}.vtt', tr:'videos/${slot}.txt'}`;
}
const vf = path.join(SITE, 'js/content/videos.js');
let js = fs.readFileSync(vf, 'utf8');
const line = ` '${slot}': ${entry},`;
const re = new RegExp(`^ '${slot}': .*$`, 'm');
js = re.test(js) ? js.replace(re, line) : js.replace(/const VIDEOS=\{\n/, m => m + line + '\n');
fs.writeFileSync(vf, js);
console.log(`Listed ${slot} in js/content/videos.js: ${entry}`);

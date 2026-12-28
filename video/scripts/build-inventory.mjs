// Builds the video production inventory from storyboards/*.json and inventory/plan.mjs.
// Writes inventory/inventory.json, inventory/inventory.csv and
// ../docs/videos/PRODUCTION-INVENTORY.md.  Run: npm run inventory
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PLAN, FLAGS, FORMATS, CHARACTERS, COMPLEXITY } from '../inventory/plan.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SB = path.join(ROOT, 'storyboards');
const WPM = 157;           // measured on the market-structure pilot (302 words, 115.5 s)
const SCENE_GAP = 1.1;     // lead-in plus tail per scene, seconds
const BRAND = 7.5;         // intro plus outro, seconds
const EL_PER_CHAR = 22 / 121000; // ElevenLabs Creator: $22 for 121,000 credits (1 per character)
const HOURS = { L: [2, 3], M: [4, 6], H: [8, 12] };

const order = ['investor', 'trader', 'analyst'];
const keys = Object.keys(PLAN).sort((a, b) => {
  const [pa, ma, va] = a.split('-'), [pb, mb, vb] = b.split('-');
  return order.indexOf(pa) - order.indexOf(pb) || +ma - +mb || va.localeCompare(vb);
});

const rows = keys.map((key) => {
  const sbFile = path.join(SB, `${key}.json`);
  if (!fs.existsSync(sbFile)) throw new Error(`No storyboard for ${key}`);
  const sb = JSON.parse(fs.readFileSync(sbFile, 'utf8'));
  const p = PLAN[key];
  const text = sb.scenes.map((s) => s.narration || '').join(' ');
  const words = text.split(/\s+/).filter(Boolean).length;
  const chars = text.length;
  const spoken = sb.scenes.filter((s) => s.narration).length;
  const seconds = Math.round((words / WPM) * 60 + spoken * SCENE_GAP + BRAND);
  const recScenes = sb.scenes.filter((s) => /recording|activity on screen|activity:/i.test(s.visual || ''));
  const voices = p.ch.length ? ['Narrator', ...p.ch.map((c) => CHARACTERS[c].split(' (')[0])] : ['Narrator'];
  const flags = (FLAGS[key] || []).map(([severity, text]) => ({ severity, text }));
  return {
    key,
    course: sb.course,
    module: sb.module,
    title: sb.title,
    objective: sb.goal,
    keyTerms: sb.keyTerms,
    script: sb.source,
    format: p.f,
    formatName: FORMATS[p.f],
    pilot: p.pilot || null,
    scriptSeconds: sb.targetLength,
    estimatedSeconds: seconds,
    narrationWords: words,
    narrationCharacters: chars,
    characters: p.ch.map((c) => CHARACTERS[c]),
    backgrounds: p.env,
    props: p.props,
    animations: p.anim,
    narration: `${voices.join(', ')}${p.ch.length > 1 ? ' (dialogue)' : ''}; Kokoro, or ElevenLabs if approved`,
    screenRecordings: recScenes.map((s) => `Scene ${s.n}: academy activity (automated capture of our own site)`),
    activities: sb.record || '',
    complexity: p.cx,
    effortHours: HOURS[p.cx],
    cashCost: { kokoro: 0, elevenlabs: +(chars * EL_PER_CHAR).toFixed(2) },
    status: p.pilot ? `Script and storyboard ready; source for Pilot ${p.pilot}` : 'Script and storyboard ready',
    flags,
  };
});

fs.mkdirSync(path.join(ROOT, 'inventory'), { recursive: true });
fs.writeFileSync(path.join(ROOT, 'inventory', 'inventory.json'), JSON.stringify(rows, null, 2) + '\n');

// CSV, for spreadsheets.
const cols = [
  ['Key', (r) => r.key], ['Course', (r) => r.course], ['Module', (r) => r.module], ['Lesson video', (r) => r.title],
  ['Learning objective', (r) => r.objective], ['Script', (r) => r.script], ['Format', (r) => `${r.format}: ${r.formatName}`],
  ['Est. seconds', (r) => r.estimatedSeconds], ['Characters', (r) => r.characters.join('; ')],
  ['Backgrounds', (r) => r.backgrounds.join('; ')], ['Props', (r) => r.props.join('; ')],
  ['Animations', (r) => r.animations.join('; ')], ['Narration', (r) => r.narration],
  ['Screen recordings', (r) => r.screenRecordings.length], ['Complexity', (r) => r.complexity],
  ['Effort hours', (r) => r.effortHours.join('-')], ['Cash cost (Kokoro)', (r) => '$0'],
  ['Cash cost (ElevenLabs)', (r) => `$${r.cashCost.elevenlabs.toFixed(2)}`], ['Status', (r) => r.status],
  ['Review flags', (r) => r.flags.map((f) => `[${f.severity}] ${f.text}`).join(' | ')],
];
const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
fs.writeFileSync(
  path.join(ROOT, 'inventory', 'inventory.csv'),
  [cols.map((c) => q(c[0])).join(','), ...rows.map((r) => cols.map((c) => q(c[1](r))).join(','))].join('\n') + '\n',
);

// Markdown summary.
const count = (fn) => rows.reduce((m, r) => ((m[fn(r)] = (m[fn(r)] || 0) + 1), m), {});
const byFormat = count((r) => r.format);
const byCx = count((r) => r.complexity);
const totalSec = rows.reduce((s, r) => s + r.estimatedSeconds, 0);
const totalChars = rows.reduce((s, r) => s + r.narrationCharacters, 0);
const hrs = rows.reduce((s, r) => [s[0] + r.effortHours[0], s[1] + r.effortHours[1]], [0, 0]);
const charCount = {};
rows.forEach((r) => r.characters.forEach((c) => (charCount[c] = (charCount[c] || 0) + 1)));
const allFlags = rows.flatMap((r) => r.flags.map((f) => ({ key: r.key, ...f })));
const esc = (s) => String(s).replace(/\|/g, '\\|');

let md = `# Video production inventory

Generated by \`video/scripts/build-inventory.mjs\` from the 59 storyboards and the reviewed plan in \`video/inventory/plan.mjs\`. Do not edit this file by hand: change the plan and run \`npm run inventory\` in \`video/\`. A spreadsheet version is in \`video/inventory/inventory.csv\`.

## Totals

- **Videos:** ${rows.length}, about ${Math.round(totalSec / 60)} minutes in all (estimated from the script word counts at ${WPM} words a minute, plus scene pauses and the branded intro and outro).
- **By format:** ${Object.entries(FORMATS).map(([k, v]) => `${v} ${byFormat[k] || 0}`).join(' · ')}.
- **By complexity:** ${Object.entries(COMPLEXITY).map(([k, v]) => `${v.split(':')[0]} ${byCx[k] || 0}`).join(' · ')}.
- **Characters:** ${Object.entries(charCount).map(([k, v]) => `${k.split(' (')[0]} in ${v}`).join(' · ')}. ${rows.filter((r) => !r.characters.length).length} videos use no characters.
- **Effort:** about ${hrs[0]} to ${hrs[1]} hours of setup and checking for all 59, after the shared character and asset library is built.
- **Narration:** ${totalChars.toLocaleString('en-US')} characters. $0 with Kokoro; about $${(totalChars * EL_PER_CHAR).toFixed(0)} with ElevenLabs Creator, before retakes.
- **Review flags:** ${allFlags.filter((f) => f.severity === 'fix').length} to fix, ${allFlags.filter((f) => f.severity === 'check').length} to check, ${allFlags.filter((f) => f.severity === 'note').length} notes.

## Review flags

| Video | Severity | Finding |
|---|---|---|
${allFlags.map((f) => `| \`${f.key}\` | ${f.severity} | ${esc(f.text)} |`).join('\n')}

`;

for (const course of [...new Set(rows.map((r) => r.course))]) {
  md += `## ${course}\n\n| Key | Module | Video | Format | Est. | Characters | Screen recordings | Complexity | Hours |\n|---|---|---|---|---|---|---|---|---|\n`;
  for (const r of rows.filter((x) => x.course === course)) {
    md += `| \`${r.key}\`${r.pilot ? ` (Pilot ${r.pilot})` : ''} | ${esc(r.module)} | ${esc(r.title)} | ${r.format}: ${r.formatName} | ${r.estimatedSeconds} s | ${r.characters.map((c) => c.split(' (')[0]).join(', ') || 'None'} | ${r.screenRecordings.length || 'None'} | ${r.complexity} | ${r.effortHours.join('–')} |\n`;
  }
  md += '\n';
}

md += `## Details for each video\n\n`;
for (const r of rows) {
  md += `### \`${r.key}\`: ${r.title}\n\n`;
  md += `- **Course and module:** ${r.course}, ${r.module}\n- **Objective:** ${r.objective}\n- **Script:** \`docs/videos/scripts/${path.basename(r.script || '')}\`\n`;
  md += `- **Format:** ${r.formatName}${r.pilot ? ` (source for Pilot ${r.pilot})` : ''}\n- **Length:** script target ${r.scriptSeconds || 'not stated'}; estimate ${r.estimatedSeconds} s\n`;
  md += `- **Characters:** ${r.characters.join(', ') || 'None (narrator only)'}\n- **Backgrounds:** ${r.backgrounds.join(', ') || 'Brand stage only'}\n- **Props:** ${r.props.join(', ') || 'None'}\n- **Animations:** ${r.animations.join(', ')}\n`;
  md += `- **Narration:** ${r.narration}\n- **Screen recordings:** ${r.screenRecordings.length ? r.screenRecordings.join('; ') : 'None'}\n`;
  md += `- **Complexity:** ${COMPLEXITY[r.complexity]}\n- **Cash cost:** $0 with Kokoro; about $${r.cashCost.elevenlabs.toFixed(2)} with ElevenLabs\n- **Status:** ${r.status}\n`;
  if (r.flags.length) md += `- **Review flags:**\n${r.flags.map((f) => `  - *${f.severity}:* ${f.text}`).join('\n')}\n`;
  md += '\n';
}

fs.writeFileSync(path.resolve(ROOT, '..', 'docs', 'videos', 'PRODUCTION-INVENTORY.md'), md);
console.log(`${rows.length} videos · ${Math.round(totalSec / 60)} min · formats ${JSON.stringify(byFormat)} · complexity ${JSON.stringify(byCx)} · flags ${allFlags.length} · hours ${hrs.join('-')}`);

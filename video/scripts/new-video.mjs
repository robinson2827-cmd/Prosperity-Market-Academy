#!/usr/bin/env node
// Starts a config for one of the 59 scripted videos from its storyboard, so the narration,
// headlines and scene order are already filled in:
//
//   npm run new-video -- trader-5-v1
//
// Writes configs/<key>.json. Narration and on-screen text are copied word for word from the
// script. Each scene gets the component the storyboard suggests, with props marked "TODO" to
// fill in (datasets, cues). `npm test` then lists anything still missing or wrong.
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const key = process.argv[2];
const sb = path.join(ROOT, 'storyboards', `${key}.json`);
if (!key || !fs.existsSync(sb)) { console.error('Usage: npm run new-video -- <key from storyboards/INDEX.md>'); process.exit(1); }
const out = path.join(ROOT, 'configs', `${key}.json`);
if (fs.existsSync(out)) { console.error(`configs/${key}.json already exists.`); process.exit(1); }
const v = JSON.parse(fs.readFileSync(sb, 'utf8'));
const course = v.course?.replace(/^Course (\d+): /, 'Course $1 · ');
const map = {
  CandleChart: 'Chart', MarketStructure: 'Chart', SupportResistance: 'Chart', SupplyDemandZones: 'Chart', OpeningRange: 'Chart',
  LiquiditySweep: 'Chart', VolumeProfile: 'Chart', RiskManagement: 'Chart', CompoundGrowth: 'CompoundGrowth',
  PortfolioAllocation: 'PortfolioAllocation', ScreenCapture: 'Screenshot', Explainer: 'TitleCard', TitleCard: 'TitleCard',
};
const layer = { MarketStructure: 'structure', SupportResistance: 'levels', SupplyDemandZones: 'zones', OpeningRange: 'openingRange', LiquiditySweep: 'sweep', RiskManagement: 'risk' };
const scenes = v.scenes.filter(s => s.component !== 'Outro' && s.narration).map((s, i) => {
  const component = map[s.component] ?? 'TitleCard';
  const props = component === 'Chart' ? { data: 'TODO', layers: layer[s.component] ? [{ type: layer[s.component], TODO: 'see README: layer options' }] : [] }
    : component === 'Screenshot' ? { src: `captures/${key}-${i + 1}.png`, TODO: 'capture with npm run capture' }
    : component === 'CompoundGrowth' ? { principal: 1000, rate: 0.07, years: 30, TODO: 'check against the script' }
    : component === 'PortfolioAllocation' ? { slices: [{ label: 'TODO', weight: 100 }] }
    : { text: s.onScreen || 'TODO' };
  return { id: `s${s.n}`, visual: s.visual, narration: s.narration, ...(s.onScreen ? { onScreen: s.onScreen } : {}), component, props };
});
const cfg = {
  key, title: v.title, course, module: v.module ? `Module ${v.module.replace('. ', ' · ')}` : undefined, embedAs: key,
  style: v.style.primary, status: 'draft', voice: { engine: 'kokoro', id: 'am_michael', speed: 0.92 },
  dataLabel: v.style.primary === 'chart' ? 'Synthetic: made-up prices' : 'Illustrative',
  datasets: {}, scenes,
};
fs.writeFileSync(out, JSON.stringify(cfg, null, 2) + '\n');
console.log(`Wrote configs/${key}.json with ${scenes.length} scenes. Fill in the TODOs, then: npm test && npm run narrate -- ${key}`);

#!/usr/bin/env node
// Reads the 59 video scripts in docs/videos/scripts/*.md and writes one storyboard per video to
// video/storyboards/<key>.json, plus storyboards/INDEX.md (the classification table).
//
// Each storyboard keeps the script's words exactly (narration and on-screen text are never
// rewritten here), adds the module from docs/videos/VIDEO-LIST.md, classifies the video into one
// visual style, and suggests a reusable animation component for every scene.
//
// Run: npm run import-scripts   (safe to re-run; it overwrites the generated files only)
import fs from 'fs';
import path from 'path';

const HERE = path.dirname(new URL(import.meta.url).pathname);
const ROOT = path.resolve(HERE, '../..');
const SRC = path.join(ROOT, 'docs/videos/scripts');
const OUT = path.join(ROOT, 'video/storyboards');

export const STYLES = {
  storytelling: 'Animated storytelling',
  chart: 'Technical chart animation',
  motion: 'Motion graphics',
  presentation: 'Narrated presentation',
  screen: 'Screen demonstration',
};

// Reviewed by hand after reading every script. The automatic scores below agree with most of
// these; where a video's teaching point needs a different treatment, the override wins and the
// reason is recorded in the storyboard.
const OVERRIDES = {
  'investor-2-v1': ['motion', 'An order travelling from app to broker to exchange is a diagram in motion, not a story.'],
  'investor-3-v3': ['motion', 'Contracts, expiry dates and payoffs are clearest as animated diagrams.'],
  'investor-7-v1': ['chart', 'A single candle building from open to close is the core chart primitive.'],
  'investor-7-v2': ['chart', 'Four 15-minute candles merging into one hourly candle; exact OHLC data is given.'],
  'investor-8-v1': ['chart', 'Higher highs and higher lows are drawn on a price path.'],
  'investor-8-v2': ['chart', 'Support and resistance are levels on a chart.'],
  'trader-2-v1': ['motion', 'Contract specifications are tables and counters, not charts.'],
  'trader-2-v2': ['motion', 'Ticks and points are a counter and a ruler; the numbers must match exchange specifications.'],
  'trader-8-v1': ['motion', 'Position sizing is arithmetic shown as bars and counters.'],
  'trader-8-v2': ['chart', 'R multiples are shown as stop and target bands on a chart.'],
  'trader-10-v1': ['storytelling', 'The emotional cycle is told through a faceless character’s reactions.'],
  'trader-10-v2': ['storytelling', 'Choosing not to trade is a decision told as a short story.'],
  'trader-11-v2': ['motion', 'Win rate and expectancy are bars and a running total.'],
  'trader-1-v1': ['storytelling', 'An investor planting a tree and a trader catching a wave: a metaphor told as a short story.'],
  'trader-9-v1': ['chart', 'Market, limit and stop orders are shown filling (or not) against a moving price.'],
  'trader-9-v2': ['motion', 'The trade life cycle is a circular diagram that lights up step by step.'],
  'analyst-2-v1': ['chart', 'Four synchronised timeframes of one synthetic market.'],
  'analyst-7-v1': ['chart', 'Volume bars turning into a volume profile beside the price chart.'],
  'analyst-10-v1': ['chart', 'One trade path managed four ways, side by side.'],
  'investor-3-v2': ['motion', 'A fund as a basket that fills with holdings is an animated diagram.'],
  'investor-4-v2': ['motion', 'Matching contributions are counters and stacked bars.'],
  'investor-6-v2': ['motion', 'Price-to-earnings is a worked calculation shown as moving numbers.'],
  'investor-9-v1': ['motion', 'A rates dial, payments and a bond seesaw: animated metaphors rather than a character story.'],
  'investor-10-v2': ['motion', 'Allocation mixes shown as bars and swinging ranges.'],
  'analyst-9-v1': ['presentation', 'Weighing evidence is a checklist that fills in, narrated.'],
  'analyst-11-v1': ['screen', 'Four of its nine scenes walk through the academy’s own tools; they are captured automatically from the site.'],
};

const COMPONENT_RULES = [
  [/end card/i, 'Outro'],
  [/recording of|record(ing)? the/i, 'ScreenCapture'],
  [/opening range|\bORB\b|first (5|15|30)[- ]minute/i, 'OpeningRange'],
  [/sweep|liquidity|stop[- ]run|equal highs|equal lows/i, 'LiquiditySweep'],
  [/supply|demand|zone|rally[- ]base|drop[- ]base|formation/i, 'SupplyDemandZones'],
  [/support|resistance|level/i, 'SupportResistance'],
  [/\bHH\b|\bHL\b|\bLH\b|\bLL\b|swing|structure|\bBOS\b|CHoCH|uptrend|downtrend|trend|range/i, 'MarketStructure'],
  [/volume profile|value area|point of control|\bPOC\b/i, 'VolumeProfile'],
  [/candle|wick|OHLC|open.*close/i, 'CandleChart'],
  [/compound|growth on growth/i, 'CompoundGrowth'],
  [/alloc|portfolio|diversif|pie chart|slices|stocks.*bonds|basket of (investments|stocks|funds|shares)/i, 'PortfolioAllocation'],
  [/\brisk\b|stop[- ]?loss|position siz|\b[123]R\b|bracket|\btarget\b|account balance/i, 'RiskManagement'],
];

const CHARACTER = /\b(teenager|character|Jada|Sam|Riley|Jamie|Maya|Leo|Ava|Noah|Mia|Eli|Zara|Omar|Priya|Marcus|Tasha|Ben|Kai|bakery|lemonade|shop owner|friend|family|grandparent|parent)\b/gi;
const CHART = /\b(candle|candles|wick|chart|swing|zone|range|breakout|sweep|structure|BOS|CHoCH|volume profile|value area|trend|support|resistance|HH|HL|LH|LL|price path)\b/gi;
const MOTION = /\b(counter|bar|bars|pie|slice|icon|icons|arrow|arrows|diagram|calendar|table|ruler|split screen|number|percent|meter|scale|graph)\b/gi;
const PRESENT = /\b(checklist|list|text card|quote|title|bullet|summary|statement|card)\b/gi;
const SCREEN = /\b(recording|record|activity on screen|cursor)\b/gi;
const count = (re, s) => (s.match(re) || []).length;

function classify(key, scenes, record) {
  const vis = scenes.map(s => s.visual).join(' ');
  const scores = {
    storytelling: count(CHARACTER, vis) * 2,
    chart: count(CHART, vis),
    motion: count(MOTION, vis),
    presentation: count(PRESENT, vis),
    screen: count(SCREEN, vis) * 1.5 + (record ? 2 : 0),
  };
  // Screen recordings were the cheapest route for a human editor. With automated rendering,
  // a recording is only the main style when the video is mostly a walkthrough of an activity.
  const recScenes = scenes.filter(s => /recording/i.test(s.visual)).length;
  if (recScenes < Math.ceil(scenes.length / 2)) scores.screen = Math.min(scores.screen, 1);
  const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  let primary = ranked[0][1] > 0 ? ranked[0][0] : 'presentation';
  let reason = `Highest keyword score in the scene visuals (${ranked.map(([k, v]) => `${k} ${v}`).join(', ')}).`;
  if (OVERRIDES[key]) [primary, reason] = OVERRIDES[key];
  const secondary = ranked.map(r => r[0]).find(k => k !== primary && scores[k] > 0) || null;
  return { primary, label: STYLES[primary], secondary, secondaryLabel: secondary ? STYLES[secondary] : null, reason, scores };
}

function suggest(scene) {
  const txt = `${scene.visual} ${scene.onScreen}`;
  for (const [re, c] of COMPONENT_RULES) if (re.test(txt)) return c;
  return scene.narration ? 'Explainer' : 'TitleCard';
}

const clean = s => s.replace(/\*\*/g, '').replace(/`/g, '').trim();
const cells = line => line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map(c => c.trim());

function readVideoList() {
  const text = fs.readFileSync(path.join(ROOT, 'docs/videos/VIDEO-LIST.md'), 'utf8');
  const out = {};
  let course = '';
  for (const line of text.split('\n')) {
    const h = line.match(/^## (Course \d+): (.+)$/);
    if (h) course = `${h[1]}: ${h[2]}`;
    const m = line.match(/^\| `([a-z]+-\d+-v\d+)` \|/);
    if (m) { const c = cells(line); out[m[1]] = { title: c[1], module: c[2], method: c[3], lessons: c[4], activities: c[5], course }; }
  }
  return out;
}

export function parseScripts() {
  const list = readVideoList();
  const files = fs.readdirSync(SRC).filter(f => f.endsWith('.md')).sort();
  const videos = [];
  for (const file of files) {
    const blocks = fs.readFileSync(path.join(SRC, file), 'utf8').split(/\n(?=## `)/).slice(1);
    for (const block of blocks) {
      const head = block.match(/^## `([^`]+)`: (.+)$/m);
      const key = head[1], title = head[2].trim();
      const field = name => { const m = block.match(new RegExp(`^\\*\\*${name}:\\*\\*\\s*(.+)$`, 'm')); return m ? clean(m[1]) : null; };
      const lines = block.split('\n');
      const start = lines.findIndex(l => /^\| # \| Visual \| Narration \| On-screen text \|/.test(l));
      const scenes = [];
      let i = start + 2;
      for (; i < lines.length && lines[i].startsWith('|'); i++) {
        const [n, visual, narration, onScreen] = cells(lines[i]);
        scenes.push({ n: Number(n), visual: clean(visual), narration: clean(narration), onScreen: clean(onScreen) });
      }
      const notes = lines.slice(i).join('\n').replace(/^-{3,}\s*$/m, '').trim();
      const words = scenes.reduce((n, s) => n + (s.narration ? s.narration.split(/\s+/).length : 0), 0);
      const record = field('Record');
      const meta = list[key] || {};
      const style = classify(key, scenes, record);
      videos.push({
        key, title, course: meta.course || null, module: meta.module || null,
        goal: field('Goal'), keyTerms: field('Key terms'), targetLength: field('Length'), record,
        narrationWords: words, estimatedSeconds: Math.round(words / 140 * 60) + 8,
        style,
        scenes: scenes.map(s => ({ ...s, component: suggest(s) })),
        notes: notes || null,
        source: `docs/videos/scripts/${file}`,
      });
    }
  }
  return videos;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const videos = parseScripts();
  fs.mkdirSync(OUT, { recursive: true });
  for (const v of videos) fs.writeFileSync(path.join(OUT, `${v.key}.json`), JSON.stringify(v, null, 2) + '\n');
  const byStyle = Object.keys(STYLES).map(k => [STYLES[k], videos.filter(v => v.style.primary === k).length]);
  const md = [
    '# Storyboards: classification of all videos',
    '',
    'Generated by `npm run import-scripts` from `docs/videos/scripts/`. Do not edit by hand: change the scripts, or the overrides in `scripts/import-scripts.mjs`, and re-run.',
    '',
    `${videos.length} videos. ` + byStyle.map(([n, c]) => `${n}: ${c}`).join(' · '),
    '',
    '| Key | Title | Style | Also uses | Scenes | Est. length | Main components |',
    '|---|---|---|---|---|---|---|',
    ...videos.map(v => {
      const comps = [...new Set(v.scenes.map(s => s.component).filter(c => !['Outro', 'Explainer', 'TitleCard'].includes(c)))].join(', ') || 'Explainer';
      const m = Math.floor(v.estimatedSeconds / 60), s = String(v.estimatedSeconds % 60).padStart(2, '0');
      return `| \`${v.key}\` | ${v.title} | ${v.style.label} | ${v.style.secondaryLabel || ''} | ${v.scenes.length} | ${m}:${s} | ${comps} |`;
    }),
    '',
  ].join('\n');
  fs.writeFileSync(path.join(OUT, 'INDEX.md'), md);
  console.log(`Wrote ${videos.length} storyboards to video/storyboards/`);
  for (const [n, c] of byStyle) console.log(`  ${n}: ${c}`);
}

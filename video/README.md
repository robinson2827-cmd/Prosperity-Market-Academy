# Video production system

This folder turns the academy's video scripts into finished, captioned MP4s with no filming and almost no editing. It uses [Remotion](https://www.remotion.dev) (React components rendered to video) and a free, open-source voice ([Kokoro](https://github.com/hexgrad/kokoro), Apache 2.0).

Each video is one JSON file in `configs/`. The animation code is shared, so a new video needs a new config, not new code.

**Status:** one pilot video (`pilot-market-structure`) and a component showcase. None of the 59 lesson videos will be produced until the pilot's style, voice, pacing and animation are approved.

## How it works

```
docs/videos/scripts/*.md ──import-scripts──▶ storyboards/<key>.json   (all 59, classified)
                                               │ new-video
                                               ▼
                                         configs/<key>.json ──npm test──▶ checks charts match the narration
                                               │ narrate (Kokoro voice)
                                               ▼
                               public/narration/<key>/*.wav + timing.json
                                               │ render (Remotion)
                                               ▼
     out/<key>/<key>.mp4 (1920×1080) · <key>-vertical.mp4 (1080×1920) · .vtt · .srt · transcript · poster
                                               │ add-to-site
                                               ▼
                       ../videos/<lesson key>.mp4 + js/content/videos.js  →  "Watch it" step in the lesson
```

## Set up (once)

1. Install Node.js 22.18 or later and Python 3.10 or later.
2. In this folder, install the packages:
   ```bash
   npm install
   ```
3. Install the voice:
   ```bash
   pip install kokoro-onnx soundfile
   ```
   The voice model files (about 120 MB) download automatically the first time you narrate. They are saved in `.models/`, which git ignores.
4. Remotion downloads its own copy of Chrome the first time you render.

## Make a video

```bash
npm test                                         # checks every config
npm run narrate -- pilot-market-structure        # voice, word timing, captions (about 1 minute)
npm run studio                                   # preview and scrub in the browser
npm run render -- pilot-market-structure         # both formats (about 3 minutes each on a laptop)
npm run render -- pilot-market-structure --draft # half size, for quick reviews
```

Once a video is approved, add it to its lesson:

```bash
npm run add-to-site -- pilot-market-structure                # copies the MP4, captions and transcript
npm run add-to-site -- pilot-market-structure --yt VIDEO_ID  # or uses YouTube instead
```

## Start one of the 59 videos

```bash
npm run new-video -- trader-5-v1
```

This writes `configs/trader-5-v1.json` from the storyboard. The narration and on-screen text are copied word for word from the script, and each scene gets a suggested component. Then:
- Fill in the `TODO` props: the datasets and the cues.
- Run `npm test`. It explains what is still missing.
- Delete each scene's `visual` note when done; it is the script's description, kept for reference.

`storyboards/INDEX.md` lists all 59 videos with their visual style, scene count, estimated length and main components. After editing a script in `docs/videos/scripts/`, re-run `npm run import-scripts`.

## Visual styles

| Style | Videos | How it is made |
|---|---|---|
| Technical chart animation | 30 | `Chart` and `Split` with layers; data generated from swing points |
| Motion graphics | 15 | `CompoundGrowth`, `PortfolioAllocation`, `PositionSize`, `TitleCard`, `Bullets` |
| Animated storytelling | 11 | The same components with narrative pacing. Character scenes need illustration assets (see below). |
| Narrated presentation | 2 | `Bullets` and `TitleCard` |
| Screen demonstration | 1 | `Demo` (or `Screenshot`), using activities captured from the academy with `scripts/capture.mjs --plan` |

The 11 storytelling videos are all in Course 1, apart from `trader-1-v1`, `trader-10-v1` and `trader-10-v2`. They describe faceless characters (Jada with her grocery basket, Sam and Riley, and others). The framework can place images and animate them, but it does not draw characters. Those videos need a small set of flat illustrations: a one-off cost if bought from a stock library, or free if made in Canva. This is the main decision to make before Course 1.

## A config, briefly

```jsonc
{
  "key": "pilot-market-structure",            // file name and composition id
  "title": "Bullish and bearish market structure",
  "course": "Course 2 · The Strategic Trader", "module": "Module 4 · Market structure",
  "embedAs": "trader-4-v1",                   // lesson slot from docs/videos/VIDEO-LIST.md
  "voice": { "engine": "kokoro", "id": "am_michael", "speed": 0.92 },
  "dataLabel": "Synthetic: made-up prices",   // badge on every data scene
  "datasets": { "bullish": { "kind": "swings", "pivots": [[0, 5000], [5, 5014], ...],
                             "swingThreshold": 5,
                             "expect": { "labels": ["SL", "SH", "HL", "HH", ...], "trend": "bullish" } } },
  "scenes": [{
    "id": "bullish",
    "narration": "... When each swing high is higher than the last ...",
    "onScreen": "**Bullish structure:** higher highs (HH) + higher lows (HL)",
    "component": "Chart",
    "props": { "data": "bullish",
               "layers": [{ "type": "structure", "labels": { "from": "When each swing high", "to": { "after": "is higher too" } } }] }
  }]
}
```

**Cues** say when something happens. A cue is a number of seconds from the start of the scene, a phrase from the narration (the moment the narrator starts it), `{ "after": "phrase" }` (when they finish it) or `{ "at": cue, "plus": 0.5 }`. Animations follow the voice automatically, even after you change the voice or speed.

`onScreen` is the large headline. Text in `**bold**` is gold. It can also be a list of `{ "text", "at" }` to change the headline during a scene.

## Components

**Scene components** are named in `"component"`:

| Component | What it shows | Main props |
|---|---|---|
| `Chart` | Candlestick chart with teaching layers | `data`, `view` [first, last candle], `reveal` steps, `layers` |
| `Split` | Two or three charts side by side (stacked when vertical), or four in a two-by-two grid | `panels`: each a chart plus `title`, `subtitle`, `at`; `grid: true` for two by two |
| `CandleAnatomy` | One candle forming, then O/H/L/C labelled | `candle` [o, h, l, c], `at`, `dur`, `labelsAt` |
| `CompoundGrowth` | Yearly bars: money put in, and growth | `principal`, `rate`, `years`, `monthly`, `milestones` |
| `PortfolioAllocation` | Donut chart and legend (must add up to 100%) | `slices` [{label, weight, expectedReturn}], `showReturn` |
| `PositionSize` | Position-size calculation, step by step | `account`, `riskPercent`, `contract`, `entry`, `stop`, `steps` |
| `Bullets` | Titled checklist that builds on cue | `title`, `items` [{text, icon, at}], `footnote` |
| `TitleCard` | Large statement or key term | `eyebrow`, `text`, `sub` |
| `Screenshot` | Captured academy screen, zoom and highlights | `src`, `zoom`, `highlights` |
| `Demo` | A captured activity in a browser window, with a cursor that clicks on cue | `frames`, `cursor`, `highlights`, `start` |

**Chart layers** go in `"layers"`:

| Layer | What it draws |
|---|---|
| `structure` | Swing dots, HH/HL/LH/LL labels, zigzag, trend badge, rising-lows line, trend arrow, the key level, wicks that are noise, and BOS/CHoCH breaks |
| `levels` | Support, resistance or range edges (`price`: a number, `rangeHigh` or `rangeLow`), with the swings that touched them; `vlabel` is a shorter label for vertical video |
| `zones` | Supply and demand zones from their base candles, named by formation (RBR, DBR, RBD, DBD); `label: ''` hides the name, and `vlabel` is a shorter label for vertical video |
| `openingRange` | Opening-range box, extended edges, and the first close outside it. `lowAt` draws the low edge on its own cue; `highText`/`lowText` rename the labels (e.g. ORH, ORL) |
| `sweep` | Equal highs or lows, where stops cluster, and the wick that sweeps them |
| `risk` | Entry, stop, targets (R multiples, or `{ price, text }` for a target at a level) and an optional position size (`contract`, `riskDollars`). `stopAt` and `targetsAt` add the stop and targets on later cues. When the box is in the right half of the chart, the sizing note sits against the right edge |
| `highlight` | A shaded window over some candles, with a note (`vtext` for a shorter one in vertical video) |
| `marker` | A note pointing at one candle |
| `indicator` | A line over the candles: `kind` `vwap` (volume-weighted; `prior: [price, volume]` carries a session that began earlier), `ema` or `sma` with a `period`; `label`, `colour`, `until` |
| `volume` | Volume bars along the bottom of the chart; `focus: {i, at, text}` highlights one candle's bar; `until` fades them out |
| `profile` | A volume profile beside the candles, built like the academy's activities (each candle's volume spread over its range, 1-point bins, a 70% value area). `from`/`to` choose the candles, `build` grows it as candles appear, `pocAt` lights the POC, `vaAt` shades the value area and draws VAH, POC and VAL, `nodes: [{price, text, vtext, at, tone}]` label prices, `width` sets its share of the plot |

Explicit candles can carry a volume as a fifth number: `[open, high, low, close, volume]`.

**Reveal steps** show candles over time: `{ "count": 29 | "all" | "choch" | "bos", "at": cue, "until": cue, "forming": true }`. With `forming`, a candle builds tick by tick from its open.

## Accuracy safeguards

- **Labels are computed, never typed.** Chart data comes from a few swing points. Swing highs and lows are found with a zigzag rule (a minimum reversal, `swingThreshold`). HH, HL, LH and LL compare each swing with the previous one. BOS and CHoCH are judged on candle closes, using only swings already confirmed at that moment (no hindsight). The code is in `src/data/`.
- **Each dataset states what the narration claims**, in `expect`, and `npm test` fails if the chart disagrees. While building the pilot, this caught a chart whose wick sweep was actually a close above the level.
- **Arithmetic is tested** against the scripts' own figures (for example 1.07^10 = 1.967) and against CME contract specifications: MES $5 a point, ES $50, MNQ $2, NQ $20, all with a 0.25 tick. Position sizes always round down.
- **Rules from the blueprint are built in:**
  - Every data scene carries a "Synthetic" or "Illustrative" badge.
  - Up candles are hollow and down candles solid, so colour is never the only signal.
  - The intro says "Education only. Not financial advice."
  - Stops must be on the losing side of an entry.
  - Allocations must add up to 100%.

## Captions

Narration is voiced sentence by sentence, so sentence timing is exact. Word timing is estimated within each sentence, to within a few tenths of a second.
- **Landscape:** `.vtt` and `.srt` files, which the academy player and YouTube read. The captions are not burned into the picture.
- **Vertical:** captions are burned in, with the spoken word in gold, because social apps often play without sound.

Override either default per video with `"burnCaptions": { "landscape": true }`.

Check each caption file once by eye before publishing. The text is the script itself, so errors are rare, but the guide's rule stands.

## Costs

- **Free:** the voice (runs on your computer), Remotion's rendering, the fonts (SIL Open Font License, in `public/fonts/`) and all the code.
- **Remotion licence:** free for individuals and for companies of up to 3 people. Larger companies need a paid Remotion company licence. Check [remotion.pro/license](https://www.remotion.pro/license) for current terms.
- **Optional paid voices:** ElevenLabs and similar services sound more natural. To use one, add an engine to `scripts/narrate.mjs`; it only needs to return one WAV per scene and each sentence's start and end time.

## Files

```
configs/            one JSON per video (the only thing that changes per video)
storyboards/        generated from the scripts: <key>.json and INDEX.md
src/data/           candles, structure analysis, finance and risk maths, and their tests
src/engine/         timeline and cues, validation, the video composition and the component registry
src/components/     Chart and its layers, and the other scene components
src/brand/          colours, fonts, logo, intro, outro, headline, captions
scripts/            import-scripts, new-video, narrate (+ tts.py), render, add-to-site, capture
public/             fonts, captured screens; narration is generated here (git-ignored)
out/                rendered videos (git-ignored)
```

## Production inventory (Phase 1)

`npm run inventory` rebuilds the production inventory from `storyboards/` and the reviewed plan in `inventory/plan.mjs`:

- `inventory/inventory.json` and `inventory/inventory.csv` list format, characters, assets, animations, narration, screen recordings, complexity, cost, status and review flags for all 59 videos.
- `../docs/videos/PRODUCTION-INVENTORY.md` is the readable version.
- `../docs/videos/PHASE-1-REPORT.md` holds the findings, architecture, tools, hosting and roadmap.

## Characters and visual identity (Phase 2)

The cast is drawn in code, so every video uses the same characters and nothing needs to be bought.

- `src/characters/rig.tsx` — the character rig: body, head, hair styles, clothing, 6-part face
  (brows, eyes, lids, mouth), 9 lip-sync mouth shapes, head turns, arms with two-joint movement,
  hand shapes, and two props (tablet, phone).
- `src/characters/cast.ts` — the people (Charlie, Molly, Ricky, Nikki, plus supporting adults Sam and
  Jo), named poses and expressions. Add a pose here once and every character can use it.
- `src/characters/Character.tsx` — the animated character: give it timed tracks of poses,
  expressions, head turns and gaze, plus mouth cues from a voice line. Breathing, blinking, a
  slight sway and a talking nod are added automatically.
- `src/characters/voices.json` — each character's voice. `use` picks the production option.
- `src/environments/Environments.tsx` — backgrounds: `Studio`, `HomeDesk`, `MainStreet`.
- `src/identity/` — review compositions (folder "visual-identity" in the studio): movement tests,
  character sheets, mouth chart, cast lineup, style sheet and environment stills.

### Voicing lines with lip sync

```
PYTHON=/path/to/venv/bin/python KOKORO_DIR=/path/to/models RHUBARB=/path/to/rhubarb \
  node scripts/voice-lines.mjs src/identity/lines.json [--all-options]
```

This writes `public/cast/<id>.wav` and `public/cast/<id>.json` (timings and mouth cues). Rhubarb
Lip Sync (MIT licence) comes from https://github.com/DanielSWolf/rhubarb-lip-sync/releases.
`--all-options` also writes every audition voice to `public/cast/auditions/`. `public/cast/` is not
committed; it is rebuilt from the lines files.

### Characters in lesson videos (Phase 3)

A config can put the cast to work in three ways:

- **Dialogue scenes.** Give a scene `lines` instead of `narration`:
  `"lines": [{ "who": "nikki", "text": "..." }, { "who": "molly", "text": "..." }]`. Each line is voiced
  with that character's voice from `voices.json`, and Rhubarb lip sync is matched to whoever is
  speaking. Use the `CharacterScene` component with `env` (studio, home or street), a `cast` list
  (who, x, and `poses`, `expressions`, `turns` and `gaze` tracks of `[cue, value]`) and optional
  `callouts` (floating cards).
- **A narrator character.** `"voice": { ..., "character": "charlie" }` narrates every scene in that
  character's voice. A scene's `"speaker"` overrides it.
- **A host.** `"host": { "who": "molly", "poses": [...], "expressions": [...] }` on any scene shows
  the character beside the graphic (landscape) or in a bubble below the captions (vertical), lip
  syncing the narration. `"style": "bubble"` keeps the landscape host to a small bubble.

New graphics: `Imbalance` (buyers against sellers), `TwoSavers` (same monthly saving, different
start ages) and `RealReturns` (a smooth illustrative return against bumpy made-up returns). The
`zones` chart layer can name the proximal and distal lines with `linesAt`.

Pilots: `pilot-compounding` (Molly and Nikki), `pilot-supply-demand` (Charlie) and
`pilot-market-structure-short` (Charlie in a bubble). Narrate them with `RHUBARB` set so mouths move.

### Diagram scenes: Board and TugOfWar (Course 1 production)

`Board` draws a diagram from a list of `items`, each placed in fractions of the stage (`x`, `y`;
`vx`, `vy` for vertical video) and revealed on a narration cue (`at`, `until`). Kinds: `card`
(icon, title, value, text; `changes` swaps them on cue, `strike` crosses one out), `chip` (a small
label; `moves` sends it along a route), `icon`, `arrow`, `bars` (a comparison; `ghost` for a
missing amount), `grid` (ownership slices or a basket of companies), `number` (a counter), `steps`
(a chain or checklist) and `text`. `dimAt` and `pulseAt` fade or highlight an item. Use `-1` as a
cue for items already on screen when the scene opens, so a diagram can carry on across scenes.
Add `"dataLabel"` to any scene's props to show the data badge.

`TugOfWar` shows buyers and sellers pulling a price flag: `prices` and `teams` are cue tracks,
`headlines` drop in made-up news, and `record` draws the flag's history as a line.

A config can list `scriptChanges`: every place its narration differs from the written script.

### Candle scenes (Course 1, batch 2)

`CandleBuild` builds one candle live: a price dot follows `path` (`[cue, price]` keyframes) while a
`timer` runs, `marks` label the open, high, low and close on cue, and `bodyAt` and `wicksAt` draw the
candle. `typeAt` labels it as an up candle; `down` with `downAt` adds a down candle beside it.
`CandleMerge` shows short candles (`candles`: time, o, h, l, c), highlights the ones that set the
combined open, high, low and close (`glow`), and slides them into one candle at `mergeAt`.

`Board` bars take a `base` for waterfall steps, and `steps` a `span`. Chart `levels` take `band` (a
zone's height in price), `until` (fades the level out) and `relabel` (`{ at, label, role }`, for role reversal), the structure layer
takes `trendText`, and `breaks` take `text`.

### Economy and portfolio scenes (Course 1, batch 3)

`CycleWave` draws one illustrative business cycle (`draw`), labels its phases on cue (`phases`:
expansion, peak, contraction, trough; `notes` add a line under a label), highlights one with `focus`
(`[cue, phase]`), and adds a dashed, unknown future at `futureAt`. `MarketLine` draws a made-up
line through `points` as `reveal` keyframes (`[cue, index]`) arrive, with labelled `marks`, a flat
`cash` line for someone who sold and waited, and a `second` line for comparison. Both take Board
`items` on top.

Board adds `dial` (a gauge whose needle eases through `steps`, 0 to 1), `seesaw` (`tilt` and
`steps` in degrees), and `pie` (a donut whose `weights` ease through `steps`, with legend `texts`
and `title` changing on cue). `bars` take a negative `min` to show losses below a zero line.
`ring` places `nodes` round a circle with arrows between them (a repeating process, such as the
life cycle of a trade); `lit` (`[cue, [indexes]]`) highlights groups of nodes on cue, `r` and `vr`
set the radius as a fraction of the stage height, and `centre` adds a label in the middle.

### Screen demonstrations (Course 2)

Course 2 shows the academy's own activities. A capture plan (`capture-plans/*.json`) lists, for
each activity, the route, the activity to open and its steps: `shot` (with optional `marks`, CSS
selectors whose boxes are recorded for highlights), `click`, `fill`, `set` (a slider's value),
`select`, `press` and `wait`. Run it (it serves the site itself, on a local port):

```bash
node scripts/capture.mjs --plan capture-plans/course-2-batch-1.json
python3 scripts/shrink-captures.py public/captures/c2-*.png
```

Each shot is the whole activity panel, saved twice: `<name>.png` at desktop width for the academy
video and `<name>-v.png` at phone width for the vertical short, both with a fresh progress state.
`public/captures/<plan>.json` records each shot's size, its marks, and where every interaction
happened (as fractions of the shot taken just before it). `shrink-captures.py` saves them as
256-colour PNGs, a third of the size with no visible change.

`Demo` plays a sequence of shots in a browser-style window: `frames` (`src`, `at`, and the sizes from
the capture metadata), a `cursor` track of points (`x`, `y`, `vx`, `vy` in CSS pixels, `at`) that the
pointer glides to and clicks on cue, `highlights` (boxes with labels, `at` and `until`) and a
starting scroll (`start`, `vstart`). The page scrolls to keep the cursor in view.

`CandleBuild` also takes `points` (futures prices such as 5,010.50 instead of dollars), `live` (the
candle draws as it forms; `{hi, lo}` carries earlier extremes from scene to scene), a `clock`
(`start`, `total`, `from` and `to` minutes, for a time readout such as 10:02) and `closedAt` (a
Closed stamp). `CandleMerge` takes `points` and `names` above each candle. Board `steps` take
`vspan` for the vertical layout.

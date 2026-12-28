# Video production: Phase 1 report

Planning only. No characters, voices or videos have been produced in this phase. The full per-video inventory is in [PRODUCTION-INVENTORY.md](PRODUCTION-INVENTORY.md), with a spreadsheet copy at `video/inventory/inventory.csv`.

## Summary

- All 59 scripts were reviewed. They are sound, well labelled as illustrative or synthetic, and make no return promises. Each can be produced with little or no rewriting.
- The audit found **4 errors to fix**, **7 consistency items to check** and **4 notes**. Two of the fixes change narration and need your approval (see "Review flags").
- Recommended formats: technical chart animation 25, character-led explainer 13, motion graphics 10, animated storytelling 9, practical demonstration 2.
- At the measured narration pace, the 59 videos come to about 71 minutes, mostly 55 to 90 seconds each. That fits the 60 to 90 second target without cutting content; only `analyst-8-v1` (about 130 seconds) should be split.
- The framework already built in `video/` (charts, brand, narration, captions, both formats) carries over. Phase 2 adds characters, lip sync, dialogue, environments, music and short-form clips.
- Cash cost can stay at $0 for software and narration. Two optional costs: ElevenLabs narration (one $22 Creator month covers all 59 scripts) and hosting (about $1 to $10 a month at launch).
- Course 4 (From Education to Execution, 6 modules) has no video scripts. It is the natural home for real broker and platform walkthroughs, which need actual screen recordings. Writing those scripts would be a separate step.

## Formats by course

| Course | Storytelling | Character-led | Motion graphics | Chart animation | Demonstration |
|---|---|---|---|---|---|
| Course 1: The Independent Investor (23) | 8 | 4 | 7 | 4 | 0 |
| Course 2: The Strategic Trader (23) | 1 | 8 | 3 | 10 | 1 |
| Course 3: The Market Analyst (13) | 0 | 1 | 0 | 11 | 1 |

This follows your course direction. Course 1 leans on stories and explainers. Course 2 mixes characters with charts. Course 3 is mostly chart animation, with Charlie used for the supply and demand introduction and a few cameos.

**Characters:**
- **Molly** appears in 12 videos, all in Course 1.
- **Charlie** appears in 11 videos, mostly in Courses 2 and 3.
- **Ricky** appears in 10 videos, on risk and psychology.
- **Nikki** appears in 11 videos, as the learner.
- Supporting-cast figures appear in 9 videos.
- 24 videos use no character, mostly the chart lessons.

**Screen recordings:** 35 videos include short "Try it" moments that show the academy's own activities. These are recordings of our own site, captured automatically with the existing capture tool, so no platform functionality is invented. None of the 59 needs a third-party broker or platform recording.

## Review flags

Fix:
1. **`investor-2-v1`:** Leo buys "a fund" at a bid and ask on an exchange. Only an ETF trades that way, because mutual funds are priced once a day. Change "a fund" to "an ETF".
2. **`trader-1-v2`:** "When you buy, the most you can lose is what you paid, because prices can't fall below zero." That is true for shares bought with cash, but not for futures, which the same video covers: losses can exceed the deposit, and US crude oil futures went below zero in April 2020. Say "When you buy shares with cash…".
3. **`trader-8-v2`:** "Just over fifty percent at one-to-one … before costs." Before costs, break-even is exactly 50%. Say "fifty percent".
4. **`analyst-10-v1`:** The panels are meant to share one price path, but they contradict each other. The 3R target "isn't reached", yet half the position closes at +3R. A suggested single path is in the inventory. The scene 2 narration changes, so this needs your approval.

Check:
- **`trader-6-v1`, `trader-6-v2` and `trader-6-v3`:** "At nine fifty-five, a candle closes" refers to the candle that opens at 9:55, which closes at 10:00. Say "the nine fifty-five candle closes".
- **`trader-6-v1`:** "Five thousand nine fifty" for 5,009.50 can be heard as 5,950.
- **`trader-3-v1`:** The card gives a low of 5,009.50, but no scene shows the price dipping there. This will be handled in the animation.
- **`investor-1-v2`:** Both savers add the same monthly amount, so the scene doesn't show what it claims. A suggested replacement uses Nikki: she saves $200 a month from 25 to 35 and then stops, and ends with more at 65 than a friend who saves from 35 to 65 (illustrative 7%). This needs your approval.
- **`trader-4-v1`:** The first pilot added scenes that are not in the script. Pilot C returns to the script and fits 60 to 90 seconds.

Notes:
- **`investor-1-v1`:** Jada is written as a teenager. Make her an adult.
- **`investor-2-v1`:** Order routing to wholesalers is already covered by "such as an exchange", so no change is needed.
- **`investor-3-v1`:** Add one clause: after a company first sells its shares, later buyers pay other investors, not the company.
- **`analyst-8-v1`:** Split it into a long video and a short one.

**Recurring cast:** the scripts use 16 one-off names (Jada, Leo, Ana, Maya, Chris, Priya, Leah, Omar, Sam, Jordan, Ari, Dev, Ava, Ben, Kai and Noor). Recommended:
- Where a single learner appears, swap in Nikki.
- For before-and-after pairs (Leah and Omar, Ava and Ben, Jordan and Ari), use two reusable supporting-cast figures.

This changes names only, not the teaching, and keeps the cast to six designs.

## Proposed architecture

The pipeline:
1. A video config (JSON).
2. Narration and dialogue. Kokoro is the default, with one voice per character. ElevenLabs is optional.
3. Lip sync. Rhubarb turns each line's audio into mouth-shape timings.
4. Timing JSON: sentence, word and mouth timings.
5. Remotion render: 1920×1080 lessons, 1080×1920 short clips, captions, poster.
6. Hosting: Bunny Stream with signed URLs. Shorts go to social platforms.
7. The course lesson embed. A Supabase function checks course access before it issues a signed link.

**What exists and stays:**
- Config-driven compositions.
- Chart, structure, zone, sweep, opening-range and risk layers, checked against tests.
- Compound growth, allocation and position size components.
- Brand intro and outro.
- Kokoro narration with exact sentence timing, captions (VTT and SRT), transcripts and the poster still.

**New in Phase 2 and 3:**
- **Character rig (SVG, in code):**
  - Shared body parts, with an idle breathing and blinking loop.
  - 6 subtle expressions.
  - 9 mouth shapes driven by Rhubarb.
  - About 6 gesture poses per character (explain, point to the chart, think, open palms, hold a tablet, arms folded), blended with springs so they don't snap.
  - The character's look lives in one definition file, so every video draws the same Charlie, Molly, Ricky and Nikki.
- **Dialogue scenes:** a scene can hold lines, each with a speaker, text, emotion and gesture. The narrator and each character have their own voice settings.
- **Asset library (`video/assets/`):**
  - Characters, environments, props, financial illustrations, sound effects, music, voice settings and animation presets.
  - A licence manifest lists the source and licence of every file. A test fails if any asset lacks an entry.
- **Environments:** layered SVG backgrounds with gentle parallax: the academy studio, a home desk, a grocery store, an office, a main street, a farm and bakery, and a trading desk.
- **New chart components:** VWAP, volume bars, 200 EMA, volume profile (POC, VAH and VAL), equity and drawdown curves, and synchronised multi-timeframe panels.
- **Instructional beats:** each scene can be tagged hook, relate, explain, visualize, apply, reinforce or assess. A knowledge-check card asks a question, pauses, then reveals the answer. The validator warns if a lesson has no hook or recap.
- **Music and sound:** one licensed bed per series at low volume, dipped automatically under speech. A few soft sound effects, with no dramatic stings.
- **Short-form clips:** each lesson config names one or two scene ranges and a hook line. Rendering turns them into 30 to 60 second vertical clips with burned-in captions. This replaces making full-length vertical copies of every lesson.
- **Batch production:** `npm run batch -- --course 1 --status approved` narrates and renders every approved config, skipping any that haven't changed.
- **Hosting change:** finished videos are not committed to GitHub. The add-to-site step uploads to the video host and writes the host's ID into `js/content/videos.js`. Captions and transcripts, which are small text files, stay in the repository. The old copy-into-`videos/` step will be removed.

## Tools, licences and costs

| Tool | Use | Licence (checked) | Cost |
|---|---|---|---|
| Remotion 4 | Animation and rendering | Free for individuals and for-profit companies with up to 3 employees. Larger companies need a Company Licence, from $25 a seat a month. | $0 while the academy has 3 or fewer people |
| React, TypeScript | Components | MIT / Apache-2.0 | $0 |
| Kokoro-82M (kokoro-onnx) | Narration and character voices | Apache-2.0 weights; kokoro-onnx is MIT. It depends on espeak-ng (GPL-3.0), which is used as a tool and not distributed. | $0, runs locally |
| ElevenLabs (optional) | More expressive character dialogue | Commercial use from the Starter plan up; the free plan is not commercial. | Starter about $5–6 a month (30,000 credits); Creator $22 a month (121,000 credits). All 59 scripts are about 50,000 characters, so one Creator month covers them. |
| Rhubarb Lip Sync | Mouth shapes from audio | MIT; the output belongs to you | $0 |
| FFmpeg | Audio and video processing | LGPL/GPL, used as a tool | $0 |
| Playfair Display, Inter | Typography (already bundled) | SIL Open Font License | $0 |
| Kenney UI and interface sounds | Soft clicks and confirmations | CC0 | $0 |
| Music | Background beds | Pixabay allows commercial use. Some tracks are registered with Content ID and can be flagged on YouTube. Keep the download record, or choose tracks with a licence certificate. | $0, or about $15–50 once for a few licensed tracks |
| Illustrations and characters | All drawn in code as original SVG | Owned by the academy | $0 |

Nothing has been bought or subscribed to. ElevenLabs, paid music and the video host each need your approval and your own account. Any API key stays in a local `.env` file that is never committed.

## Hosting recommendation

**Bunny Stream** for the course lessons:
- Storage is about $0.01 per GB a month, delivery is from $0.005 to $0.01 per GB, and encoding is free. There is a $1 monthly minimum.
- It has built-in token authentication, so a Supabase edge function can issue a signed link only to learners who own the course. This fits the rule "Do not rely solely on frontend checks or local storage".
- Rough cost: all 59 videos take a few GB, which costs cents to store. 200 learners watching everything is about 400 GB, roughly $4 to $5 a month.

**Alternatives:**
- **Cloudflare Stream:** $5 per 1,000 minutes stored (bought in blocks) plus $1 per 1,000 minutes delivered. That is about $5 plus $14 for the same 200 learners. It is simple, with signed URLs.
- **YouTube (unlisted):** free, but it can't restrict a paid course to paying learners. Use it only for free previews and the vertical shorts (along with TikTok and Instagram).

## Roadmap

| Phase | Deliverable | Needs from you |
|---|---|---|
| 1. Planning (this report) | Audit, inventory, formats, architecture, costs | Approve the formats, the fixes and the cast approach |
| 2. Visual identity | The four characters built as the real production rig: turnaround, 6 expressions, 9 mouth shapes and 6 poses each, plus a 10-second movement test per character. Two Kokoro voice auditions per character. Three sample environments, a chart style sheet and a motion-graphics sample. Presented on a review page. | Approve or adjust the look and the voices. Decide whether to try ElevenLabs. |
| 3. Pilots | A: Molly and Nikki on compound interest (from `investor-1-v2`). B: Charlie on supply and demand, from an everyday analogy into a chart (from `analyst-4-v1`). C: market structure with no characters (from `trader-4-v1`). Each 60 to 90 seconds, in landscape plus one vertical clip each. | Review against the Phase 4 criteria |
| 4. Review | A scorecard for each pilot: character consistency, animation, narration, accuracy, professional look, pacing, engagement, accessibility, cost and render time | Approval, or changes |
| 5. Scaled production | Batch production course by course: chart lessons first (they reuse the most), then motion graphics, then character videos. Captions, posters and shorts for each. Upload to the host and embed in the lessons. | Approve each batch before it is embedded |

**Effort:**
- Production time is estimated at about 240 to 360 hours for all 59 after the shared library exists. Most of that is my work in sessions.
- Your part is roughly 15 to 20 minutes of review per video.
- A render takes about 3 to 4 minutes per format on 4 CPU cores.

Sources checked for licences and prices:
- [Remotion licence](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) and [pricing](https://www.remotion.dev/docs/license/pricing)
- [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)
- [Rhubarb Lip Sync licence](https://github.com/DanielSWolf/rhubarb-lip-sync/blob/master/LICENSE.md)
- [ElevenLabs pricing](https://elevenlabs.io/pricing)
- [Bunny Stream pricing](https://bunny.net/pricing/stream/)
- [Cloudflare Stream pricing](https://developers.cloudflare.com/stream/pricing/)
- [Pixabay licence FAQ](https://pixabay.com/service/faq/)
- [Kenney interface sounds](https://kenney.nl/assets/interface-sounds)

Prices change: check each before buying.

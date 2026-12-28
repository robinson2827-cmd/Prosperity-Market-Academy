# Video production guide

Prosperity Market Academy plans **59 short videos** across Courses 1 to 3 (the bonus course has none). [VIDEO-LIST.md](VIDEO-LIST.md) lists every video, with the lessons and activities it supports. Scripts and storyboards are in [scripts/](scripts/): all of Course 1 ([batch 1](scripts/course-1-batch-1.md), Modules 1 to 4; [batch 2](scripts/course-1-batch-2.md), Modules 5 to 11), all of Course 2 ([course-2](scripts/course-2.md)) and all of Course 3 ([course-3](scripts/course-3.md)). Every video has a script.

The site never shows a video as finished until its file exists. When a video is ready, you add one line to `js/content/videos.js`, and the lesson then shows a "Watch it" step (see the end of this guide).

## Automated production (recommended)

The [`video/`](../../video/README.md) folder produces these videos automatically: animated charts and graphics, a free AI voice, captions, and both landscape (academy) and vertical (social) formats, from one config file per video. The chart labels are computed from the prices and checked by tests.

A pilot video on market structure is ready for review. The 59 lesson videos will be produced once its style is approved. The routes below are alternatives, for example for character animation in Course 1.

## Where to get the videos made

There are three practical routes. Most academies mix them.

### 1. Make them yourself with an online animation tool

These are browser-based tools with ready-made characters, icons, charts and text animation. You paste in the script, build each scene from the storyboard, and export an MP4.

- **Vyond, Powtoon and Animaker** are built for explainer videos with characters and infographics. They are the closest match to "animated videos" for Course 1.
- **Canva** and **Adobe Express** have simpler animation, and are good for text-and-icon explainers. You may already have access to one of them.

Check each tool's current price, its education or nonprofit plans, and its licence for commercial use before you subscribe. Most offer a free trial. Export at 1920×1080.

### 2. Record the academy's own charts (best for Courses 2 and 3)

Most Course 2 and 3 videos are chart walkthroughs: a candle forming, an opening range, a sweep and a change of character. The academy's interactive activities already draw these charts accurately, with the same synthetic data the lessons use. Recording them gives perfectly matching visuals for the least cost.

- Record the screen with **OBS Studio** (free), or Loom or ScreenPal.
- Record narration with a USB microphone, in **Audacity** (free) or straight into the recorder. Your own voice suits a faith-based academy with a personal mission.
- Add simple labels and arrows in a video editor such as **DaVinci Resolve** (free), **CapCut** or **Clipchamp**.
- Each storyboard says which activity to open and what to click.

### 3. Hire an animator or video editor

- **Freelance marketplaces:** Upwork, Fiverr and Contra. Search for "educational explainer animation" or "2D motion graphics", and look at each person's portfolio for finance or education work.
- **Local talent:** animation, film or media students at a nearby college or community college often take paid projects for their portfolios.
- **What to send:** the script and storyboard from `scripts/`, the brand colours below, and this guide's rules.
- **What to agree in writing:** the price per finished minute, the number of revisions, delivery of the MP4 and the caption file, and that **you own the finished video** (a work-for-hire or full licence agreement). Also ask for the project source files.
- **Cost control:** start with one video as a paid trial before ordering a batch.

### AI tools: use with care

- **AI voiceover** (for example ElevenLabs, or the voices built into Vyond and Canva) is fine for narration if you prefer not to record. Check the licence, and listen for wrong pronunciations of finance terms.
- **AI avatar presenters** (for example Synthesia or HeyGen) can work. Use a stock avatar, never a likeness of a real person, and say that the presenter is AI-generated.
- **Avoid AI video generators for charts and numbers.** They often draw candles, prices and text that are wrong. Accuracy matters more than polish.

### Recommended mix

| Course | Route | Why |
|---|---|---|
| Course 1 (23 videos) | Animation tool, or a freelancer for the first few | Concept videos with characters, money and everyday examples |
| Course 2 (23 videos) | Screen recordings of the academy's charts, with narration | Chart walkthroughs that must match the lessons exactly |
| Course 3 (13 videos) | Screen recordings of the academy's charts, with narration | The same reason |

## Specifications for every video

- **Length:** 90 seconds to 3 minutes. One idea per video.
- **Format:** MP4 (H.264), 1920×1080, 30 frames per second, with clear audio and no background music under the narration.
- **Captions:** required. Export a `.vtt` caption file and check it by hand; automatic captions get finance terms wrong. Also keep a plain-text transcript.
- **Reading level:** 6th to 8th grade, the same as the lessons. Short sentences, with every term explained the first time it is used.
- **Brand:**
  - **Colours:** black #101010, emerald #005C45, gold #D4AF37, cream #F5F0E6 and white.
  - **Fonts:** Playfair Display for titles, a plain sans-serif for labels.
  - **Video ends:** the tagline "Commit. Learn. Grow. Prosper." may close each video.
- **Accessibility:** never rely on red and green alone; use labels, patterns or arrows as well. Keep on-screen text large, on screen for at least 3 seconds, and away from the captions area.

## Rules every video must follow

These come from the academy's blueprint and apply to every script, freelancer and tool:

1. **Never promise or imply profit.** No "make money fast", no lifestyle imagery, no profit screenshots, no countdowns.
2. **Label all data.** Say "synthetic" or "illustrative" on screen for made-up charts, and name the source and dates for historical data.
3. **No real brokerage logins, account screens with real details, or live trades.** Use the academy's simulators.
4. **Simulation for minors.** Never suggest that viewers under 18 open trading accounts or prop firm evaluations. Investing for minors means custodial accounts managed by an adult.
5. **No real company or person impersonated.** Use made-up businesses (for example "Maple Street Bakery") unless the lesson already uses labelled historical data, such as Apple's prices.
6. **Mention risk honestly** wherever returns appear: real returns vary from year to year and can be negative.

## Adding a finished video to the site

1. **Host it.**
   - **YouTube** is the easiest: upload, choose Public or Unlisted, and add the caption file. YouTube asks whether a video is "made for kids". Content aimed at children under 13 must be marked that way, which limits some features, so check YouTube's current guidance for your audience.
   - **Your own files:** put them in a `videos/` folder next to `index.html`. GitHub refuses files over 100 MB, and the whole site should stay well under 1 GB, so only short, compressed files belong there.
2. **Add one line to `js/content/videos.js`,** using the key from [VIDEO-LIST.md](VIDEO-LIST.md):
   ```js
   const VIDEOS={
    'investor-1-v1': {yt:'YOUTUBE_VIDEO_ID'},
    'investor-1-v2': {src:'videos/investor-1-v2.mp4', vtt:'videos/investor-1-v2.vtt'},
   };
   ```
3. **Upload the changed `js` folder** (and `videos/`, if you used it).

The module then shows a "Watch it" step after its lessons, and the module plan marks that video as ready. A file without captions is not shown.

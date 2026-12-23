# Prosperity Market Academy

A financial markets academy for beginners. Three learning paths (The Independent Investor, The Strategic Trader, The Market Analyst) and a bonus course, 42 modules in all. Learners read short plain-language lessons, build ideas in interactive labs, practise on **real historical stock charts**, pass mastery checks and reflect, earning XP, levels, streaks and badges along the way. A student dashboard tracks progress and a financial dictionary is one tap away from every lesson.

The academy is built in phases. Phase 1 (the foundation) is done; see [docs/IMPLEMENTATION-PLAN.md](docs/IMPLEMENTATION-PLAN.md). Modules that are not built yet are marked **Planned** in the app.

> Educational content only, not financial advice. All practice is simulated.

## Run it

It is a static site with no build step and no dependencies. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000. Progress is saved in the browser's `localStorage` (key `ticker-academy-v1`).

## Upload to GitHub by hand

Keep the folder structure. Upload `index.html` and `market-data.js` at the top level, and drag the `css`, `js` and `docs` folders in whole, so the files stay in their folders.

## Publish

Pushes to `main` deploy to GitHub Pages through `.github/workflows/pages.yml`. In the repository's **Settings → Pages**, set **Source** to **GitHub Actions** once.

## What's inside

| Path | What it is |
| --- | --- |
| `index.html` | Page shell: header, footer and the order the scripts load in |
| `css/academy.css` | All styles |
| `js/app.js` | State, progress, gamification, routing and every view |
| `js/content/catalog.js` | Every course and module: essential questions, objectives, planned lessons, and what is built |
| `js/content/lessons.js` | Lesson text and checks, lab and exercise descriptions |
| `js/content/glossary.js` | Financial dictionary and "Explain it more simply" text |
| `js/engine/` | Shared helpers, chart engine, interactive labs and chart exercises |
| `market-data.js` | Real historical prices used by the chart exercises (`window.MD`) |
| `scripts/build-market-data.py` | Rebuilds `market-data.js` from the public source CSVs |
| `docs/CONCEPT.md` | Product concept: audience, learning design, gamification, visual language |
| `docs/CURRICULUM.md` | Every course, module, lab and chart exercise, with goals and rewards |
| `docs/ROADMAP.md` | Phased plan from prototype to pilot to launch |
| `docs/IMPLEMENTATION-PLAN.md` | Repository audit, architecture and phase plan for the full academy blueprint |

## Data sources

- Apple daily OHLCV, Feb 2015 to Feb 2017: [plotly/datasets `finance-charts-apple.csv`](https://github.com/plotly/datasets)
- S&P 500 daily closes, 2007 to 2013: [plotly/datasets `stockdata.csv`](https://github.com/plotly/datasets)
- S&P 500 monthly price, inflation-adjusted price and 10-year Treasury yield since 1950: Robert Shiller via [datasets/s-and-p-500](https://github.com/datasets/s-and-p-500)

To rebuild the data file:

```bash
mkdir -p /tmp/src
curl -sSfo /tmp/src/apple.csv https://raw.githubusercontent.com/plotly/datasets/master/finance-charts-apple.csv
curl -sSfo /tmp/src/stock.csv https://raw.githubusercontent.com/plotly/datasets/master/stockdata.csv
curl -sSfo /tmp/src/spm.csv https://raw.githubusercontent.com/datasets/s-and-p-500/main/data/data.csv
python3 scripts/build-market-data.py /tmp/src > market-data.js
```

Cohort names and scores on the Cohort page are sample data. Lab figures are illustrative assumptions, not forecasts.

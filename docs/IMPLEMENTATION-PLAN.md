# Implementation plan: Financial Markets Academy blueprint

This plan follows the blueprint's own rule: inspect the existing repository first, keep what works, and build in phases. Do not build all 42 modules at once.

## 1. Audit of the existing repository (before Phase 1)

| Area | What was there |
| --- | --- |
| Framework | None. A static site with no build step: one `index.html` of about 98 KB holding the styles, content, chart engine and game logic. |
| Dependencies | None at runtime apart from Google Fonts. `market-data.js` supplies real historical prices as `window.MD`. |
| Routing | Hash routes: `#hub`, `#markets`, `#money`, `#reading`, `#risk`, `#cohort`. |
| State | `localStorage` key `ticker-academy-v1`: XP, lesson scores, labs, chart exercises, badges, streak days, daily challenge. |
| Content | 4 short courses with 12 lessons in all. Each lesson has a 3-question check. |
| Activities | 4 interactive labs (supply and demand, compounding, analyst desk, portfolio) and 9 chart exercises (8 on real Apple and S&P 500 prices, plus the "Label the chart" worksheet). |
| Gamification | XP, 5 levels, streaks, badges, daily challenge, sample cohort board ranked by learning XP. |
| Branding | "Prosperity Market Academy" (renamed from Ticker Academy). Tagline "Commit. Learn. Grow. Prosper."; founding scripture Proverbs 16:3; descriptor "Investing · Trading · Financial Education". Colours: black `#101010`, emerald `#005C45` (page headers), gold `#D4AF37` (accents and buttons), cream `#F5F0E6` (panels), white. Playfair Display for the brand name and tagline; Inter and Inter Tight for everything else. Red stays only where charts need it (bearish candles, stop-losses, wrong answers), because the lessons refer to it. The browser storage key and repository name are unchanged, so learners keep their progress. |
| Accessibility | Keyboard focus styles, reduced-motion support, tap alternative to drag and drop in the worksheet. |

### Reusable components identified

- `plot()`, `pchart()`: SVG chart engines with hover, picking, overlays, moving averages and log scale.
- `LABS` and `EX`: self-contained activities with a common `(element, done)` signature.
- Quiz renderer with per-answer explanations.
- Toast, burst, medal and progress ring.

### Gaps against the blueprint

- Everything in one file, with content mixed into presentation.
- No course or module structure matching the blueprint (3 courses plus bonus, 42 modules).
- No student dashboard, dictionary, mastery check, reflection or "Explain it more simply".
- No essential questions or learning objectives.
- No animated videos.
- Candlesticks use red and green fills. The chart exercises add labels and tooltips, but hollow and filled bodies should be added so colour is never the only cue.

## 2. Architecture (Phase 1, done)

```
index.html                 page shell: header, footer, dictionary panel, script order
css/academy.css            all styles (existing brand kept, Phase 1 additions at the end)
market-data.js             real historical prices (unchanged)
js/engine/core.js          DOM helpers, dates, money formats, toasts, burst, medal, ring
js/engine/charts.js        plot(), pchart() and chart helpers
js/engine/labs.js          interactive labs, keyed by lab id
js/engine/exercises.js     chart exercises, keyed by exercise id
js/content/lessons.js      lesson text and checks, lab and exercise descriptions
js/content/glossary.js     financial dictionary and "Explain it more simply" text
js/content/catalog.js      every course and module: essential question, objectives,
                           planned lessons, activities and videos, and what is built
js/app.js                  state, progress, gamification, routing and views
```

Content is data. Adding a lesson to a module means adding it to `lessons.js` and listing its id in that module's `built` entry in `catalog.js`. No view code changes.

Lesson, lab and exercise ids are unchanged from the prototype, so learners' saved progress carries over. Old links (`#markets`, `#money`, `#reading`, `#risk`, `#hub`) redirect to the matching new module.

### Module template

Every module page is built from the same steps, in this order, showing only what exists:

1. **Start here**: essential question, why it matters, objectives, what is ready now.
2. **Learn it**: each lesson, with dictionary terms linked and an "Explain it more simply" toggle, and a 3-question check.
3. **Build it**: interactive labs.
4. **Find it**: chart exercises, labelled "real market data" or "illustrative chart".
5. **Show it**: mastery check pooling every lesson question in the module. 80% to pass; each wrong answer explains why and links back to its lesson.
6. **Reflect**: written reflection, saved in the browser.
7. **Summary and vocabulary**: takeaways, vocabulary review, and the honest list of lessons, activities and videos still to be built.

A module with nothing built shows only its essential question and planned syllabus, marked **Planned**.

### Where existing content now lives (Course 1)

| Module | Ready now |
| --- | --- |
| 1 Money, wealth and financial independence | Compounding and time; Inflation and real returns; Compounding lab; 2 real-chart exercises |
| 2 How financial markets work | Prices are signals; Supply and demand; How an exchange matches orders; Supply and demand lab |
| 5 Understanding stocks and funds | Indices and what "the market" means |
| 6 Fundamental analysis | The three statements; Margins and P/E; Analyst lab |
| 7 Reading financial charts | Volume chart exercise |
| 8 Technical analysis for investors | Spot the trend; Label the chart; support, resistance and moving-average exercises; trendline exercise |
| 9 Economic and market analysis | Interest rates lesson |
| 10 Building an investment portfolio | Risk and time horizon; Diversification; Portfolio lab |
| 11 Managing and monitoring investments | Behavioural biases lesson; drawdown exercise |
| 3, 4, 12 | Planned |

Courses 2 and 3 and the bonus course are fully described in the catalog and marked Planned.

## 3. Phase plan

| Phase | Scope | Status |
| --- | --- | --- |
| 1 Academy foundation | Audit; curriculum architecture; course and module navigation; dashboard; progress tracking; reusable module template; dictionary | **Done** |
| 2 Course 1 completion | Fill modules 1 to 12 lesson by lesson; candlestick builder; inflation and growth simulators; account explorer; capstone plan builder; first animated videos | **All four courses' content complete** (videos planned for Courses 1 to 3) |
| 3 Course 2 | ORB course and the chart-replay simulator (one candle at a time, no future candles) | Later |
| 4 Course 3 | Supply and demand, multi-timeframe charts, volume profile | Later |
| 5 Bonus and simulators | Investing and trading simulators, prop-firm rule calculator, readiness plans | Later |
| 6 Polish | Accessibility review, performance, teacher tools, certificates | Later |

### Phase 2, round 1 (done)

- Candles no longer rely on colour: bullish bodies are hollow with a dark outline, bearish bodies are solid red, in every chart and in the Label the chart worksheet.
- Keyboard control for every chart exercise: arrow keys move a cursor (Shift for bigger steps), Up and Down set a price where one is asked for, Enter chooses. The reading is announced to screen readers.
- Module 1 is complete for lessons: new lessons on income, wealth, assets and liabilities; saving, investing and emergency funds; and time, risk and why nothing is guaranteed. New activities: Sort assets and liabilities, and the Inflation simulator.
- Module 7 is complete for lessons: new lessons on chart axes and types; open, high, low and close; and volume, timeframes and adjusted prices. New activities: Label a candlestick (tap or keyboard, no drag needed), Build a candle from OHLC values, and Switch timeframes on real Apple data.
- Each module's plan now marks which blueprint lessons and activities are covered, so the remaining work is visible in the app.
- Dictionary grows to 113 terms.

### Phase 2, round 2 (done)

- Module 3 (Explore the different financial markets): 4 lessons covering all 12 instrument types, from stocks, bonds and cash to funds, REITs, commodities, forex, crypto, futures and options. Activities: Market comparison dashboard (sortable, swings shown with filled dots rather than colour), Sort by risk (arrow buttons, keyboard friendly), and Choose for the goal.
- Module 4 (Investment and retirement accounts): 3 lessons covering accounts versus investments, custodial accounts, IRAs, HSAs, 401(k) and 403(b) plans, matching, vesting, rollovers and pensions. Activities: Match the account, Employer match calculator, Traditional or Roth?, and Read a retirement statement (a clearly fictional sample).
- Contribution limits are not quoted, because they change each year; lessons point to the IRS for current figures.
- Dictionary grows to 125 terms.

### Phase 2, round 3 (done)

- Module 2 (How financial markets work): 3 new lessons on why markets exist and who takes part, bull and bear markets, and market cap and liquidity. Activities: Who does what? (participants and roles), Marketplace order book (market and limit orders, a resting order, and slippage on a large sell), and Bull, bear or sideways? on real S&P 500 data, 2007 to 2013.
- Module 5 (Understanding stocks and funds): 3 new lessons on tickers, fractional shares and exchanges; growth, value, dividends and sectors; and fund holdings, fees and overlap. Activities: Read a stock page, Fund fee calculator, Spot the overlap, and Build a mini index fund.
- All companies, funds and quote pages in these activities are made up and labelled as such.
- Dictionary grows to 141 terms.

### Phase 2, round 4 (done)

- Module 6 (Fundamental analysis): 3 new lessons on business models and competitive advantages, debt and earnings reports, and basic valuation. Activities: Build an income statement, Compare two companies (including strengths and weaknesses), and a Company research report that saves in the browser and downloads as a text file.
- Module 8 (Technical analysis for investors): 4 lessons on trends and pullbacks, support, resistance and volume, moving averages, and bigger timeframes and the limits of chart reading. New activity: Zoom out, then describe, on real S&P 500 data, which teaches areas of interest without predicting.
- Module 9 (Economic and market analysis): 3 new lessons on GDP, CPI and jobs; economic cycles, sector rotation and earnings seasons; and sentiment, calendars and surprises. Activities: The economic cycle (animated, and still when reduced motion is on), Headlines and possible effects, and Read an economic calendar.
- Dictionary grows to 163 terms.

### Phase 2, round 5 (done)

- Module 10 (Building an investment portfolio): 2 new lessons on goals, concentration and international exposure, and on dollar-cost averaging, lump sums and target-date funds. Activities: Build a portfolio for Jamie (drag and drop, with Add buttons as the alternative, and a live allocation chart), Conservative, moderate or aggressive?, and Spot concentration and overlap.
- Module 11 (Managing and monitoring investments): 3 new lessons on total return and benchmarks, rebalancing, fees and taxes, and when to reassess. Activities: Calculate portfolio returns, Rebalance a portfolio, Live through a downturn (synthetic two-year path with five decisions), Plan or emotion?, and Build your review checklist (saves and downloads). The Module 5 fee calculator is reused for "Compare fees over time".
- Modules 1 to 11 of Course 1 now cover every planned lesson and activity in the blueprint. Videos remain planned.
- Dictionary grows to 172 terms.

### Phase 2, round 6 (done)

- Module 12 (Investor capstone): 2 lessons on writing a plan. Activities: Your Personal Investment Plan (six sections that save as you go and check that the stock share fits the lower of risk tolerance and risk capacity, then download as a printable plan with a portfolio workbook and review checklist), and the Course 1 final assessment (20 questions drawn across Modules 1 to 11, 80% to pass, a new set each try, and an optional downloadable practice certificate that states it is not an accredited qualification).
- Fix: quiz answer options are now shuffled in a stable order. Before this, the correct answer was the first option in most lesson questions.
- Course 1 now covers every planned lesson and activity in the blueprint. Dictionary: 174 terms.

### Course 2, round 1 (done)

- Module 1 (Introduction to trading): 4 lessons on investing versus day, swing and scalp trading; long, short and P&L; sessions, volatility and liquidity; and leverage, margin and realistic expectations (most day traders lose money). Activities: Investing or trading?, Calculate profit and loss, Long or short? (a synthetic candle-by-candle simulator), and a Market-session clock.
- Module 2 (Trading instruments and futures): 4 lessons on stocks, forex and futures; contract specifications, ticks and points; micro and mini contracts (MES, ES, MNQ, NQ, MGC, GC); and expiry, rollover, fees and liquidation risk. Activities: Match instruments, Tick and point calculator, Micro versus mini, Simulated futures P&L, and Which contracts fit my risk limit?
- All prices are synthetic or worked examples. No live data, brokers or accounts. Dictionary: 191 terms; "rollover" now covers both its retirement and futures meanings.

### Course 2, round 2 (done)

- Module 3 (Candlesticks and price action): 4 lessons on how a candle forms; momentum, rejection and indecision; consolidation, breakouts and closes versus wicks; and context. Activities: Build a candle and Label a candlestick (reused from Course 1), Which candle did that make?, Momentum, rejection or indecision?, and Predict, then reveal (six random synthetic charts, showing that guessing is close to a coin flip).
- Module 4 (Market structure): 4 lessons on swing highs and lows; trending and ranging markets; breaks of structure and changes of character; and support, resistance and real breaks. Activities: Label market structure, Connect the swing points (tap, click or Tab and Enter), Find the break of structure, Trending or ranging?, and Real break or noise?
- Dictionary: 198 terms.

### Course 2, round 3 (done)

- Shared engine: three synthetic 5-minute New York mornings (a clean long, a choppy day with failed breakouts both ways, and a clean short), plus a rule checker for the breakout-and-retest model (`orbAt`, `orbTrade` in builders.js). Every Module 5 and 6 activity uses them, so answers stay consistent.
- Module 5 (Understanding the opening range): 4 lessons. Activities: Find the opening range candles, Draw the ORH and ORL, Label the opening-range levels, Valid or invalid breakout?, Wick break or close break?, and Compare opening ranges across days.
- Module 6 (The ORB entry model): 4 lessons. Activities: Put the entry steps in order, Find the valid entry, Mark the entry, stop and target, Premature or rules met?, Breakout-only versus breakout-and-retest, and Replay three mornings one candle at a time (graded on rule-following, not profit).
- Dictionary: 206 terms.

### Course 2, round 4 (done)

- Module 7 (ORB confluences and filters): 4 lessons on confluence, bias and higher-timeframe trend; the 200 EMA, VWAP and volume; yesterday's and overnight levels and gaps; and news, conflicting signals and indicator overload. Activities: Match confluences, Toggle the indicators (synthetic VWAP, 200 EMA, volume and previous-day levels on the Module 6 long morning), Clean or conflicting?, Build your confluence checklist (saved for the Module 12 plan), and Is there room to the target?
- Module 8 (Risk management and position sizing): 4 lessons on risk per trade and stop distance, position sizing, risk-to-reward and R-multiples, and daily limits, drawdowns, streaks and slippage. Activities: Dollar risk calculator, Contract quantity calculator, Risk-to-reward and win rate, Simulate losing streaks, Spot the oversized position, and Trade it or reject it?
- Safeguard: the losing-streak simulation defaults to a strategy with no edge, and every run that assumes an edge says the edge is an assumption, so higher risk is never presented as a route to higher profit.
- Dictionary: 222 terms. The full-site regression test now takes about 5 minutes.

### Course 2, round 5 (done)

- Module 9 (Executing and managing a trade): 4 lessons on market, limit and stop orders; bracket and OCO orders; partials, break-even and trailing stops; and leaving a trade alone. Activities: Place simulated orders (a practice ticket), Place the entry, stop and target lines (drag, arrow keys or typed prices), Build a bracket order, Manage a developing trade (graded against a written management plan), and Proper or improper stop move?
- Module 10 (Trading psychology and no-trade decisions): 4 lessons on FOMO, fear and revenge trading; overtrading, chop and news; biases, losses and missed trades; and daily stopping rules. Activities: Trade, wait or no trade?, Spot emotional trading, the 20-chart decision lab (16 of 20 to pass), Build your stopping rules (saved for the Module 12 plan), and Rule-breaking win or rule-following loss?
- Dictionary: 235 terms. Common words such as "flat", "filled", "bracket" and "break-even" are deliberately not linked, so they do not point to trading meanings in other lessons.

### Course 2, round 6 (done)

- A generator for random synthetic mornings (`genMorning`). After any setup, prices move randomly, so the mornings have no built-in edge: over 2,000 simulated trades the rules average slightly below 0R. The activities say this plainly, so learners see what honest testing looks like and are never shown a "winning system".
- Module 11 (Backtesting, forward testing and journaling): 4 lessons on testing honestly and look-ahead bias; sample size and overfitting; win rate, expectancy, profit factor and drawdown; and journaling. Activities: Guided backtest (8 mornings), Log 50 simulated trades (with a running-total chart), Strategy statistics, Compare sessions (200 New York-open and 200 quieter midday mornings), Commissions and slippage, and Build your trading journal (saved in the browser, downloadable as CSV).
- Module 12 (ORB trading capstone): 2 lessons on writing a plan. Your Personal ORB Trading Plan has 7 sections and pre-fills the confluence checklist from Module 7 and the stopping rules from Module 10. It downloads as a printable plan with the journal, a pre-trade checklist and a weekly review table. The final assessment replays six unseen mornings one candle at a time and scores 3 points per morning for decisions, sizing and rule-following, never profit. One morning tests the daily loss limit. Only waiting scores 50%; 80% passes, and a certificate states that it is based on simulated trading only.
- Dictionary: 243 terms.

### Course 3, round 1 (done)

- One designed synthetic market (`MTF`): 384 fifteen-minute candles, combined into 96 one-hour and 24 four-hour candles, so all three timeframes always agree. On the 4H it trends up in higher highs and higher lows, then pulls back to the old 5,095 high, where the 15-minute chart makes a change of character back up. A fitted candlestick chart (`fchart`) draws any number of candles in a fixed width, and a swing filter (`swingsOf`) labels HH, HL, LH and LL at a chosen minimum reversal size.
- Module 1 (Advanced market structure): 4 lessons on internal and external structure; impulse, correction and displacement; BOS, CHoCH, continuation and reversal; and structural invalidation. Activities: Label internal and external structure, Identify BOS and CHoCH (including a wick that is not a break), Separate structure from noise (the swing filter), and Continuation or reversal?
- Module 2 (Multi-timeframe analysis): 4 lessons on why higher timeframes matter, the default 4H/1H/15m/5m or 3m/1m framework, top-down analysis and bias, and conflicting timeframes. Activities: Synchronised charts (select a 4H candle to see the same hours on 1H and 15m; works with taps or arrow keys), Match timeframes with purposes, Build a top-down analysis (saved for Modules 8 and 12), and Resolve conflicting timeframes.
- Dictionary: 252 terms.

### Course 3, round 2 (done)

- Module 3 (Higher-timeframe support and resistance): 4 lessons on major 4H levels and repeated reactions; flips and key versus minor levels; ranges and why the middle is a poor location; and refining levels on the 15-minute chart. Activities: Draw the 4H key levels (tap the chart or type a price), Remove unnecessary levels, Mark the range boundaries (a new designed synthetic range, `RNG`), Refine a 4H level on the 15-minute chart, and Spot mid-range entries to avoid. The key levels come from the Module 2 market: an old high at 5,095.25 retested at 5,090.50, and a high at 5,132 retested at 5,130.75.
- Module 4 (Supply and demand foundations): 4 lessons on buying and selling pressure and zones; the four formations and how to draw a zone (proximal and distal lines); imbalances and impulsive departures; and zones versus support and resistance, with their limits. Activities: Label the zone chart (drag a label, or tap a label and then a place), Identify the formations, Draw zone rectangles (typed or arrow-key prices, checked tick by tick), Match formations to scenarios, and Spot badly drawn zones. Formations come from a designed builder (`form`), and `fchart` now draws zones.
- Dictionary: 265 terms.

### Course 3, round 3 (done)

- Module 5 (Evaluating and refining zones): 4 lessons on fresh versus tested zones; departure strength, width and time at base; structure, 4H alignment and invalidation; and refining, nesting and choosing zones. Activities: Rank zones with a rubric (five criteria, each scored 0 to 2, for three hypothetical zones), Refine a broad zone (stop and MES size compared at a $100 limit), Fresh, tested or invalidated?, and Compare fresh and tested zones (a synthetic zone whose bounces shrink until it breaks, labelled as an illustration, not a statistic).
- Module 6 (Liquidity and liquidity sweeps): 4 lessons on liquidity and stop areas; equal highs and lows and session levels; sweeps versus genuine breakouts; and confirmation after a sweep. Activities: Label liquidity areas, Spot equal highs and lows (select swing points on the chart), Sweep or breakout? (including candles that have not closed), Replay a sweep with confirmation (graded on timing, with specific feedback for entering on the sweep, before the CHoCH, or late), and Spot entries made before confirmation. One hand-designed synthetic 15-minute session (`LIQ`) holds every level.
- An `ext` helper extends any synthetic chart with planned candles.
- Dictionary: 273 terms.
- The full regression test now takes about 7 minutes.

### Course 3, round 4 (done)

- Volume profile engine: `vprof` spreads each synthetic candle's volume evenly across its range in 1-point bins, then finds the POC and a 70% value area; `profChart` draws candles with the profile beside them. Synthetic volumes come from `synthVol`. The lessons say plainly that real platforms use actual trades at each price.
- Module 7 (Volume profile and market sessions): 4 lessons on volume by price and fixed range profiles; POC, value area and high- and low-volume areas; acceptance and rejection; and Asia, London and New York sessions. Activities: Construct a volume profile (candle by candle), Label POC, VAH and VAL, Choose the profile range (two anchoring tasks), Compare session profiles (one synthetic day in three sessions), and Value-area reactions.
- Module 8 (Advanced supply and demand entry model): 4 lessons on context and the area of interest; sweep, CHoCH, lower-timeframe zone and retest; confirmation candles; and stop, target and the full sequence. Activities: Assemble the entry sequence (ten steps), Valid confirmation candles, Mark the lower-timeframe zone, Build long and short trades (entry, stop, risk and R), Confirmation versus anticipation, and Replay full setups. The replays are a long, the same long mirrored as a short, and a third setup that is invalidated, where not trading is the right answer. All are graded on decisions, never profit. One hand-designed synthetic 3-minute setup (`EMS`) drives all of this.
- A shared `ordering` helper now backs the step-ordering activities.
- Dictionary: 286 terms.

### Course 3, round 5 (done)

- Module 9 (Advanced confluence and market context): 4 lessons on trend alignment and the 200 EMA; zone, profile, sweep and session-timing evidence; economic events and the ORB inside higher-timeframe zones; and trend-following versus countertrend with conflicting evidence. Activities: Personal confluence matrix (the learner's own weights and minimum, saved as `S.confl3`, applied to three setups with two fixed filters), Compare scenarios, Spot conflicting signals, Setup-quality rubric, and Reject trades with no room (R to the next level, then decide).
- Module 10 (Advanced trade management): 4 lessons on structure stops and level targets; partials, break-even and trailing stops; fixed versus dynamic exits and testing rules; and scaling, correlation and exposure. Activities: Manage simulated trades (follow a written plan candle by candle, graded on following it), Partial-profit outcomes, Fixed versus trailing exits, Spot excess combined exposure, and Compare methods on identical prices (5 methods on 3 synthetic paths).
- Trade-management engine: `MGP` (trend, chop and reversal paths from `bridgeCs`), `MGM` (5 methods) and `manage(cs,method)`. The stop is checked before the target inside each candle, which is the cautious assumption. No method wins on every path, and the three best finish within 0.05R of each other, so the lesson is about testing, not a winner.
- A shared `rubricLab` helper backs the setup-quality rubric.
- Dictionary: 295 terms.

### Course 3, round 6 (done)

- Module 11 (Building a personalised trading system): 4 lessons on conditions, instruments and sessions; repeatable setups with required and optional confluences; trend and range playbooks, backtesting and forward testing; and overfitting and performance review. Activities: Trading-system flowchart (order seven checks, then trace four situations), Trend and range playbooks, Session-specific rules (the learner's own rules, saved as `S.sysess`, applied to four situations), Test one variable at a time, and Strategy evaluation report (a synthetic 40-trade log `RLOG` with an equity curve: win rate, expectancy, profit factor and maximum drawdown, then judgement questions).
- Module 12 (Advanced trader capstone): 2 lessons. Activities:
  - Personal trading playbook (`S.play3`, seven sections, pre-filled from the saved confluence matrix, session rules and Course 2 plan). Downloads `advanced-trading-playbook.html` with the playbook, a pre-trade checklist, a weekly performance dashboard and a journal.
  - Final assessment (`S.final3`): six unseen scenarios built by `emScen` from the Module 8 shape, moved, scaled (1x or 2x), mirrored and on MES or MNQ, in a shuffled order each attempt. Types: valid long, valid short, invalidated area, countertrend, no room, and news. 3 points each: side, room, and the decision (with correct size when trading). 80% passes; certificate download. Graded on decisions, sizing and rules, never profit.
- Dictionary: 299 terms.
- **Course 3 content is complete** apart from its videos.

### Bonus course, round 1 (done)

- Module 1 (Choosing and setting up a brokerage account): 5 lessons on account types and cash versus margin; regulation (FINRA BrokerCheck, NFA BASIC) and what SIPC does and does not cover; identity checks, funding, withdrawals and permissions; security and fees; and scams. Activities: Compare hypothetical brokers (Broker A, B and C, with a year of fees for one situation), Simulated account application (choices only, made-up people), Fund a demo account (third-party and scam sources are rejected; ACH settles after two business days), Spot suspicious offers, and Broker-selection checklist (saved as `S.bkcheck`, with a download).
- Module 2 (Setting up a trading platform): 3 lessons. Activities all run on one simulated platform, `WS(el,cfg)`, using five synthetic instruments (`WSD`: MES-SIM and four others built with `bridgeCs`). It has a symbol menu, timeframes (15m, 1H and 4H by aggregation), a two-chart layout, a 20 EMA, a 200 EMA and volume, a watchlist (`S.wsWatch`), saved levels (`S.wsLevels`; tap the chart or type a price), price alerts, and a paper-trading ticket with a bracket order, hypothetical commission ($0.85 per side) and 0.25-point slippage on market and stop orders. Activities: Simulated chart workspace, Add indicators, Create a watchlist, Draw and save levels, Paper trades (then calculate gross, costs and net), and Price alerts.
- No activity asks for real personal details, passwords or brokerage credentials, and no real broker is named.
- Dictionary: 322 terms.

### Bonus course, round 2 (done)

- Module 3 (Understanding prop firms): 4 lessons on what retail prop firms are (many evaluation and funded accounts are simulated; firms are generally not regulated like brokers; adults only); targets, trailing and static drawdowns, daily limits and consistency rules; payouts, fees, termination and counterparty risk; and why a $25,000 account is not $25,000 of usable risk. Activities: Compare hypothetical rules (Firms X, Y and Z), Simulate a trailing drawdown (`PFD`: 12 hypothetical days; the account closes on day 10 while only $350 down, but a static floor would survive), Calculate available risk, Total evaluation costs (with break-even profit after the split), Spot rule violations, and Evaluation plan (`S.pfplan`, personal limits inside the firm's).
- Module 4 (The investing simulator): 3 lessons. One activity, `iv-sim`: the learner sets a goal, an account and a stock, bond and cash mix (clear mismatches are refused with an explanation), then manages $10,000 of virtual money through four historical four-year eras from the Shiller monthly data: Oct 2007 (crash), Jan 2013 (bull market), Jan 1976 (high inflation) and Jan 1966 (flat). There are 12 yearly decisions on contributions, rebalancing, mix and reason, each graded on following the plan (5-point drift rule, no panic or chasing). 80% passes. Results, a "plan alone" comparison and inflation-adjusted values are shown but not graded. The simplifications are stated on screen: an assumed 2% dividend, bonds estimated from the 10-year yield, and cash at the yield minus 2 points.
- Shared helpers: `lineSvg` and `keyL`.
- Dictionary: 331 terms.

### Bonus course, round 3 (done)

- Module 5 (The trading simulator): 3 lessons. One activity, `ts-sim`:
  - Two labelled data sources. Synthetic MES-SIM 5-minute sessions (`tsSession`, random walks with no edge built in, $0.85 per contract per side, 0.25-point slippage). Historical Apple daily prices from 2015 to 2017, a random 110-day window with dates hidden until the end ($1 per order, $0.02 slippage per share).
  - Only closed candles are shown. Market and limit orders with a bracket, a cancel button, a break-even stop and close at market (filled at the next open). A 20 EMA, volume, levels and a risk-with-costs preview. Positions close at the end of the session.
  - Every trade or no-trade session must be journaled (`S.tsj`, with a CSV download) before continuing. After 3 entries, a review shows stats and rule-following, and completes when the learner picks rule-following over profit and writes one thing to practise.
- Module 6 (Personal market readiness plan): 4 lessons. Two activities share `rdPlan`:
  - Investing readiness plan (`S.rdinv`): age, foundations, goal and account (custodial path for under-18s), rules pre-filled from the investing simulator, practice status from completed activities, review, and wait conditions.
  - Trading readiness plan (`S.rdtrd`): age (under 18 becomes a simulation-only plan), risk capital, knowledge from the Course 2 and 3 assessment scores, written rules from the Course 2 plan and Course 3 playbook, practice requirements checked against the simulator journal, review, and stop and wait conditions.
  - Each shows a verdict that treats waiting as a valid decision and never recommends real trading, then downloads as HTML.
- Dictionary: 334 terms.
- **All written content for Courses 1 to 3 and the bonus course is complete.**

### Payments and course access (done in Stripe test mode; live payments off)

- Architecture: the public site is built by `scripts/build-site.mjs` without paid content; lessons, labs and exercises are rows in Supabase `content_items`, readable only through row-level security (`can_read_item`). The browser never decides access.
- Purchase options: free account (first module of each course), single courses, Investor and Trader Pathways, All-Access Pass, Practice Lab monthly and annual, payment plans, discount and founding-member codes, upgrade credit.
- Server: `checkout` (prices, codes and credit worked out on the server; Stripe Checkout with inline prices from the database), `stripe-webhook` (signature-checked, idempotent, amount and currency checked; the only path from payment to access), `billing-portal`, `admin-billing` (refunds, cancellations).
- Admin page: products, prices, bundles, availability, free and Practice Lab items, codes, settings, orders and refunds, users and access, content upload, audit log.
- Tests: 73 database checks, 14 function steps against Stripe's mock server, 40 browser checks. See `docs/payments/`.
- Not done, and needed before going live: the manual test-mode checklist on real accounts, legal review (terms, privacy, refunds, children's privacy), own email provider, then the go-live checklist.

### Next steps, in order

1. Animated videos for Courses 1 to 3. Production guide in `docs/videos/README.md`, all 59 videos with keys in `docs/videos/VIDEO-LIST.md`, scripts and storyboards in `docs/videos/scripts/`.
   - Done: the player. A video listed in `js/content/videos.js` (YouTube id, or a file with a required `.vtt` caption file) adds a "Watch it" step after the lessons and is marked ready in the module plan; anything not listed stays "planned".
   - Done: scripts and storyboards for all 59 videos (Course 1 in two batches, Course 2, Course 3).
   - Next: production, outside this codebase (see the guide). Add each finished, captioned video to `js/content/videos.js`.

## 4. Guardrails kept in every phase

- Never promise or imply profit. No profit leaderboards; the cohort board ranks learning XP only.
- Badges reward learning, mastery, reflection and consistency, never risk-taking.
- Synthetic and historical data are always labelled.
- No API keys in the browser, no brokerage logins, no live transactions. All practice is simulated, including for minors.
- Payments: secret keys only in Supabase function secrets; live payments stay off until the go-live checklist is approved. Purchases are made by adults; learners under 18 use simulations only.
- Unfinished parts are labelled "Planned". No empty video placeholders presented as videos.
- Plain language aimed at a 6th to 8th grade reading level, with a dictionary link for every technical term.

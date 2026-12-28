// Phase 1 production plan: one reviewed entry per video.
// build-inventory.mjs merges this with storyboards/<key>.json (script text, scenes,
// module and recorded activities) to write inventory.json, inventory.csv and
// docs/videos/PRODUCTION-INVENTORY.md.
//
// f   format: A animated storytelling, B character-led explainer,
//     C professional motion graphics, D technical chart animation,
//     E practical demonstration
// ch  characters: molly, nikki, charlie, ricky, extra (a reusable supporting-cast figure)
// env backgrounds; props reusable props; anim technical or graphic components
// cx  complexity: L (existing components only), M (new props or one new component),
//     H (new environment, several new components, or multi-character dialogue)
// pilot  'A' | 'B' | 'C' when the video is the source for a pilot
// flags  review items found in the script audit (see FLAGS below)

export const FORMATS = {
  A: 'Animated storytelling',
  B: 'Character-led explainer',
  C: 'Professional motion graphics',
  D: 'Technical chart animation',
  E: 'Practical demonstration',
};

export const CHARACTERS = {
  charlie: 'Charlie (Chart Talk with Charlie)',
  molly: 'Molly (Market Moves with Molly)',
  ricky: 'Ricky (Risk Check with Ricky)',
  nikki: 'Nikki (everyday learner)',
  extra: 'Supporting cast',
};

export const COMPLEXITY = {
  L: 'Low: existing components; about 2 to 3 hours of setup and checking',
  M: 'Medium: new props or one new component; about 4 to 6 hours',
  H: 'High: new environment, several new components or dialogue; about 8 to 12 hours',
};

// Severity: fix = a factual or technical error to correct before production;
// check = a consistency or wording problem; note = a suggestion.
export const FLAGS = {
  'investor-1-v1': [
    ['note', 'Jada is described as a teenager. The new direction is adult audiences: make her an adult, or use Nikki.'],
  ],
  'investor-1-v2': [
    ['check', 'Scene 6 says "starting ten years earlier can matter more than adding extra money later", but both savers add the same $100 a month, so the scene shows more money in, not the power of time. Sam starts at 15. Suggested replacement (illustrative 7% a year, $200 a month, paid at the start of each year): Nikki saves from 25 to 35 and stops ($24,000 in, about $270,000 at 65); her friend saves from 35 to 65 ($72,000 in, about $243,000 at 65). Needs your approval because it changes the narration.'],
  ],
  'investor-2-v1': [
    ['fix', 'Leo buys one share of "a fund" at a bid and ask on an exchange. Mutual funds are priced once a day and have no bid or ask; only an ETF trades this way. Change "a fund" to "an ETF" (the made-up MSFX can stay).'],
    ['note', 'Many US retail orders are routed to wholesale market makers rather than an exchange. "A marketplace, such as an exchange" already allows for this; no change needed.'],
  ],
  'investor-3-v1': [
    ['note', 'Ana buys her shares from the bakery when it raises money. Scene 7 then moves to exchange trading, where buyers pay other investors, not the company. One clarifying clause would prevent a common misconception.'],
  ],
  'trader-1-v2': [
    ['fix', 'Scene 7: "When you buy, the most you can lose is what you paid, because prices can\'t fall below zero." This is true for shares bought with cash, but not for futures, which the same video introduces in scene 3: a long futures position can lose more than the deposit, and some futures prices have gone below zero (US crude oil in April 2020). Suggested wording: "When you buy shares with cash, the most you can lose is what you paid."'],
  ],
  'trader-3-v1': [
    ['check', 'The OHLC card gives a low of 5,009.50, but no scene shows the price dipping there. The animation must show that dip, or the labels contradict the picture. (The config will handle this; no narration change.)'],
  ],
  'trader-4-v1': [
    ['check', 'The first pilot of this video added scenes that are not in the script (a range, a change of character and a longer timeframe section) and ran 134 seconds against the script\'s 100. Pilot C will go back to the script\'s own scenes and fit 60 to 90 seconds.'],
  ],
  'trader-6-v1': [
    ['check', 'Candle times: the visual says "the 9:55 candle closes at 5,009.25" (a candle that opens at 9:55 and closes at 10:00), but the narration says "at nine fifty-five, a candle closes". Platforms label candles by their opening time. Suggested wording: "The nine fifty-five candle closes above the range high." The same applies to 10:05 and 10:10.'],
    ['check', '"Five thousand nine fifty" for 5,009.50 can be heard as 5,950. Say "five thousand and nine, point five" or show the number on screen as it is said.'],
  ],
  'trader-6-v2': [
    ['check', 'Same candle-time wording as trader-6-v1 ("at nine fifty, a candle closes" for the 9:50 candle).'],
  ],
  'trader-6-v3': [
    ['check', 'Same candle-time wording as trader-6-v1 (9:50 and 9:55 candles).'],
  ],
  'trader-8-v2': [
    ['fix', 'Scene 4: "just over fifty percent at one-to-one", while the sentence says "before costs". Before costs, break-even at 1:1 is exactly 50%. Say "fifty percent"; "just over" is only true after costs.'],
  ],
  'analyst-8-v1': [
    ['note', 'At about 180 seconds this is the longest video. The script already allows splitting it into a long part and a short part; recommended, so each stays near two minutes.'],
  ],
  'analyst-10-v1': [
    ['fix', 'The video promises one identical price path, but the panels contradict each other. Panel 2 says the 3R target is never reached, yet panel 3 closes half the position at +3R and panel 4 says price "rallies to the target". Suggested single path: price rises to +2R, falls back to the entry (not to the stop), then rises to +3R. Then fixed 2R = +2R, fixed 3R = +3R (after sitting through the dip), half at 1R and half at 3R = +2R, break-even stop = 0R, and a trailing stop 1R below the high = +1R. Scene 2\'s narration would change to match; needs your approval.'],
  ],
};

const P = (f, ch, env, props, anim, cx, extra = {}) => ({ f, ch, env, props, anim, cx, ...extra });

export const PLAN = {
  // Course 1: The Independent Investor
  'investor-1-v1': P('A', ['nikki', 'molly'], ['Grocery store', 'Home kitchen'], ['Grocery basket', 'Receipt', 'Price tags', 'Cash jar', 'Calendar'], ['Price-growth counter', 'Shrinking basket', 'Split growth bars'], 'H'),
  'investor-1-v2': P('A', ['molly', 'nikki'], ['Café or home', 'Academy studio'], ['Seed and plant growth', 'Coins', 'Phone'], ['CompoundGrowth', 'Smooth versus real-returns line', 'Two-saver comparison bars'], 'H', { pilot: 'A' }),
  'investor-2-v1': P('A', ['nikki', 'extra'], ['City street', 'Broker office', 'Exchange hall'], ['Phone app (labelled SIMULATED)', 'Order envelope', 'Price boards', 'Calendar'], ['Bid, ask and spread board', 'Order-journey map', 'T+1 timeline'], 'H'),
  'investor-2-v2': P('B', ['molly'], ['Academy studio', 'Open field'], ['Tug-of-war rope and flag', 'Newspaper headlines'], ['Line chart built from flag positions'], 'M'),
  'investor-3-v1': P('A', ['nikki', 'extra'], ['Bakery storefront', 'Main street'], ['Ownership pie (100 slices)', 'Coins', 'Second shop'], ['Ownership-percentage counter'], 'H'),
  'investor-3-v2': P('B', ['molly', 'nikki'], ['Market stall', 'Academy studio'], ['Fruit basket', 'Company tiles', 'Fee price tags'], ['Expense-ratio cost bars', 'Market-wave overlay'], 'M'),
  'investor-3-v3': P('A', ['ricky', 'extra'], ['Wheat farm', 'Bakery'], ['Contract paper', 'Option ticket', 'Seesaw (leverage)', 'Warning sign'], ['Loss-versus-deposit bars'], 'H'),
  'investor-4-v1': P('B', ['molly', 'nikki'], ['Academy studio', 'Home desk'], ['Account box', 'Investment jars', 'Phone app (labelled practice)'], ['Three-step checklist'], 'M'),
  'investor-4-v2': P('C', ['molly'], ['Office (brief)'], ['Paycheck', 'Rule card', 'Coin jar'], ['Calculation cards', 'Match versus missed-match bars', 'Vesting timeline'], 'M'),
  'investor-5-v1': P('C', ['molly'], [], ['Ticker card', 'Price tag'], ['Share grid (500 million squares, scaled)', 'Market-cap formula', 'Holding-value counter'], 'M'),
  'investor-5-v2': P('C', [], [], ['Fund jar', 'Company cards', 'Fact sheet'], ['NAV calculator', 'Holdings tiles moving', 'Fee slice'], 'M'),
  'investor-6-v1': P('C', [], ['Bakery (brief)'], ['Coin stacks'], ['Income-statement waterfall', 'Profit-margin pie', 'Two-year comparison'], 'M'),
  'investor-6-v2': P('C', ['molly'], [], ['Price tag', 'Bargain bin'], ['EPS and P/E calculation cards', 'Two-company comparison card', 'Checklist'], 'M'),
  'investor-7-v1': P('D', [], [], [], ['CandleAnatomy (live build)', 'Up and down candle shapes'], 'L'),
  'investor-7-v2': P('D', [], [], [], ['Candle aggregation (4 x 15-minute to 1-hour)', 'Timeframe zoom'], 'M'),
  'investor-8-v1': P('D', [], [], [], ['Chart: zigzag and swing labels', 'Range levels', 'Broken-pattern marker'], 'L'),
  'investor-8-v2': P('D', ['extra'], [], [], ['Chart: support and resistance zones', 'Breakout and role reversal', 'Failed level'], 'L'),
  'investor-9-v1': P('B', ['molly'], ['Academy studio', 'Town'], ['Rates dial', 'Loan papers', 'Bond seesaw', 'Newspaper'], ['Payment and bond-price indicators'], 'M'),
  'investor-9-v2': P('A', ['molly', 'extra'], ['Town through the seasons of a cycle'], ['Shops', 'Cranes', 'Closed signs'], ['Business-cycle wave with phase labels'], 'H'),
  'investor-10-v1': P('A', ['nikki', 'extra'], ['Home desk'], ['Company tiles', 'Asset jars'], ['Single versus diversified portfolio tiles', 'Market-wave overlay'], 'M'),
  'investor-10-v2': P('C', ['molly'], [], ['Goal flags'], ['PortfolioAllocation', 'Good-year and bad-year return bars'], 'L'),
  'investor-11-v1': P('C', ['molly'], [], ['Rule card', 'Calendar'], ['PortfolioAllocation (drift and rebalance)', 'Transfer animation'], 'L'),
  'investor-11-v2': P('A', ['ricky', 'nikki', 'extra'], ['Home desk', 'Living room'], ['Phone', 'Heart-rate icon', 'Plan card'], ['Market line with drawdown and recovery', 'Portfolio value counter'], 'H'),

  // Course 2: The Strategic Trader
  'trader-1-v1': P('B', ['charlie'], ['Academy studio', 'Shore and field (analogy)'], ['Tree', 'Sailboat', 'Pressure gauge'], ['Holding-time timeline', 'Session clock'], 'M'),
  'trader-1-v2': P('B', ['charlie', 'ricky'], ['Academy studio'], ['Stop sign'], ['Long and short P&L calculation', 'Capped versus uncapped loss chart', 'Chart: stop line'], 'M'),
  'trader-2-v1': P('B', ['charlie', 'extra'], ['Wheat farm (callback)', 'Academy studio'], ['Contract card', 'Margin seesaw', 'Calendar'], ['Contract-value versus margin', 'Roll timeline'], 'M'),
  'trader-2-v2': P('C', ['charlie'], [], ['Contract cards'], ['Tick ladder', 'Points-to-dollars calculation', 'ES versus MES loss bars'], 'L'),
  'trader-3-v1': P('D', [], [], [], ['Forming candle with timer (intrabar)', 'OHLC labels'], 'L'),
  'trader-3-v2': P('D', [], [], [], ['Chart: consolidation, wick-through versus close-beyond', 'Candle-shape trio'], 'L'),
  'trader-4-v1': P('D', [], [], [], ['Chart: swings, HH/HL/LH/LL, range, two timeframes'], 'L', { pilot: 'C' }),
  'trader-4-v2': P('D', ['charlie'], [], [], ['Chart: BOS and CHoCH on closes', 'Two-outcome split', 'Wick noise'], 'L'),
  'trader-5-v1': P('D', [], ['Trading floor (brief)'], ['Clock'], ['Chart: opening range box, ORH and ORL', 'Three-morning comparison'], 'L'),
  'trader-5-v2': P('D', [], [], [], ['Chart: breakout close, wick, retest, failed breakout'], 'L'),
  'trader-6-v1': P('D', [], [], ['Plan card'], ['Chart: ORB long steps', 'Risk layer (stop, 2R target, sizing)', 'Bracket order'], 'L'),
  'trader-6-v2': P('D', [], [], ['Plan card'], ['Chart: ORB short steps', 'Risk layer', 'Long and short checklists'], 'L'),
  'trader-6-v3': P('B', ['charlie', 'nikki'], ['Home desk'], ['Clock'], ['Chart: failed breakout', 'Ghost trade', 'Invalid-setup cards'], 'M'),
  'trader-7-v1': P('D', [], [], [], ['Chart: ORB long', 'Higher-timeframe panel', 'VWAP line (new)', 'Volume bars (new)', 'Checklist'], 'M'),
  'trader-7-v2': P('D', [], [], ['Economic calendar'], ['VWAP (new)', 'Resistance in the path to target', 'Indicator-clutter before and after'], 'M'),
  'trader-8-v1': P('B', ['ricky', 'extra'], ['Academy studio'], ['Account cards'], ['Losing-streak equity curves (new)', 'PositionSize', 'Zero-contracts example'], 'M'),
  'trader-8-v2': P('C', ['ricky'], [], [], ['R-multiple ladder', 'Results in R', 'Break-even table', 'Expectancy calculation'], 'M'),
  'trader-9-v1': P('E', ['charlie'], [], [], ['Simulated order ticket (the academy activity)', 'Chart: market, limit and stop fills', 'Bracket and OCO lines'], 'M'),
  'trader-9-v2': P('B', ['ricky'], ['Academy studio'], ['Plan card', 'Journal'], ['Trade life-cycle wheel', 'Management outcomes on one chart'], 'M'),
  'trader-10-v1': P('A', ['ricky', 'nikki'], ['Home desk'], ['Timer', 'Plan card'], ['Emotion-cycle wave', 'Chart: chasing', 'Loss bars growing'], 'H'),
  'trader-10-v2': P('B', ['ricky', 'nikki'], ['Home desk'], ['Checklist', 'Journal'], ['Chart: choppy morning', 'Stopping-rules card'], 'M'),
  'trader-11-v1': P('B', ['charlie', 'ricky'], ['Academy studio'], ['Tuning dial'], ['Chart replay (hidden future)', 'Ten-trade samples', 'Overfitting before and after'], 'M'),
  'trader-11-v2': P('C', ['ricky'], [], [], ['Expectancy cards A versus B', 'Profit factor', 'Equity curve with drawdown (new)', 'Costs slider effect'], 'M'),

  // Course 3: The Market Analyst
  'analyst-1-v1': P('D', [], [], [], ['Chart: external versus internal structure (zoom)', 'Impulse and correction legs', 'Displacement'], 'M'),
  'analyst-2-v1': P('D', [], [], ['Note card'], ['Four synchronised timeframe panels (4H, 1H, 15m, 3m)', 'Area of interest'], 'M'),
  'analyst-3-v1': P('D', [], [], [], ['Chart: 4H key levels, flip, level bands', 'Clutter removal', 'Refine on 15m', 'Mid-range marker'], 'M'),
  'analyst-4-v1': P('B', ['charlie'], ['Farmers market or concert ticket line (analogy)', 'Academy studio'], [], ['Chart: base and departure', 'Zones (demand and supply)', 'Proximal and distal lines'], 'H', { pilot: 'B' }),
  'analyst-4-v2': P('D', [], [], [], ['Four formation mini-charts (RBR, DBD, DBR, RBD)', 'Badly drawn zone'], 'L'),
  'analyst-5-v1': P('D', [], [], [], ['Two zones compared by rubric', 'Fresh, tested and invalidated states', 'Rubric score card'], 'M'),
  'analyst-6-v1': P('D', ['charlie'], [], [], ['Chart: equal lows and liquidity pool', 'Sweep layer', 'Breakdown comparison', 'Lower-timeframe CHoCH', 'Risk layer'], 'M'),
  'analyst-7-v1': P('D', [], [], [], ['Volume bars (new)', 'Volume profile built from candles (new)', 'HVN and LVN'], 'M'),
  'analyst-7-v2': P('D', [], [], [], ['Volume profile with POC, VAH and VAL (new)', 'Acceptance and rejection'], 'M'),
  'analyst-8-v1': P('D', [], [], [], ['Full-sequence checklist', 'Chart: sweep, CHoCH, LTF zone, retest, confirmation', 'Risk layer for long and short'], 'M'),
  'analyst-9-v1': P('D', [], [], [], ['Three-timeframe panels', '200 EMA (new)', 'Confluence matrix', 'Quality rubric'], 'M'),
  'analyst-10-v1': P('D', [], [], [], ['Five synchronised management panels on one price path', 'Exposure card (MES with MNQ)'], 'M'),
  'analyst-11-v1': P('E', ['charlie'], [], ['System document'], ['Flowchart', 'Session rules', 'Evaluation report'], 'M'),
};

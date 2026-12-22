/* Lesson content (read, takeaway, 3-question check). Ids are stable: saved progress uses them. */
const LESSONS={
 "markets-0": {
  "t": "Prices are signals",
  "min": 6,
  "body": [
   "A market is any arrangement that lets buyers and sellers trade: a farmers’ stall, a stock exchange, an app that matches drivers with riders. No one sets the price centrally; it emerges from many decisions at once.",
   "When a price rises, it tells producers to make more and buyers to use less. When it falls, the opposite. That signalling job is why economists describe prices as information."
  ],
  "so": "Before asking “is this price fair?”, ask “what is this price telling people to do?”",
  "quiz": [
   {
    "q": "Coffee bean prices jump after a poor harvest. What is the price signalling?",
    "o": [
     "Buyers should use less, and growers elsewhere should plant more",
     "The government should set a lower price",
     "Coffee is now a better investment",
     "Nothing: prices are random"
    ],
    "a": 0,
    "w": "A higher price rations the scarce supply and rewards new production."
   },
   {
    "q": "Which of these is a market?",
    "o": [
     "A stock exchange",
     "A ride-hailing app",
     "A weekend farmers’ stall",
     "All of these"
    ],
    "a": 3,
    "w": "Any arrangement where buyers and sellers meet and agree a price is a market."
   },
   {
    "q": "Who sets the price in a competitive market?",
    "o": [
     "The biggest seller",
     "No single participant: it emerges from buyers and sellers together",
     "The exchange’s staff",
     "The central bank"
    ],
    "a": 1,
    "w": "In competitive markets, price comes from the combined decisions of many participants."
   }
  ]
 },
 "markets-1": {
  "t": "Supply, demand and equilibrium",
  "min": 8,
  "body": [
   "Demand slopes down: at lower prices, people want more. Supply slopes up: at higher prices, producers offer more.",
   "Equilibrium is the price where the quantity buyers want equals the quantity sellers offer. Above it, unsold goods pile up and prices fall; below it, shortages push prices up.",
   "A change in price moves you along a curve. A change in anything else, such as income, tastes, input costs or technology, shifts the whole curve."
  ],
  "so": "If price and quantity both rose, demand moved. If price rose but quantity fell, supply moved.",
  "quiz": [
   {
    "q": "A study says oat milk is healthier; oat milk prices and sales both rise. What shifted?",
    "o": [
     "Demand rose",
     "Supply rose",
     "Supply fell",
     "Nothing shifted"
    ],
    "a": 0,
    "w": "Price and quantity rising together is the fingerprint of higher demand."
   },
   {
    "q": "If the price is held above equilibrium, what happens?",
    "o": [
     "A shortage",
     "A surplus: more is offered than bought",
     "Equilibrium quantity rises",
     "Demand shifts right"
    ],
    "a": 1,
    "w": "At a high price sellers offer more than buyers want, so goods go unsold."
   },
   {
    "q": "Cheaper fertiliser lowers farming costs. Expect…",
    "o": [
     "Higher prices, lower quantity",
     "Lower prices, higher quantity",
     "Higher prices, higher quantity",
     "No change"
    ],
    "a": 1,
    "w": "Lower costs shift supply out: more is produced and the price falls."
   }
  ]
 },
 "markets-2": {
  "t": "Exchanges and the order book",
  "min": 7,
  "body": [
   "On an exchange, buyers post bids (the most they will pay) and sellers post asks (the least they will accept). The gap between the best bid and the best ask is the spread.",
   "A market order trades immediately at the best available price. A limit order waits until the market reaches your price, and may never fill.",
   "Liquidity is how easily you can trade without moving the price. Large, heavily traded stocks have tight spreads; small or obscure ones can have wide spreads."
  ],
  "so": "Trading cost is not just the commission: the spread is a hidden fee each time you cross it.",
  "quiz": [
   {
    "q": "Best bid $49.95, best ask $50.05. The spread is…",
    "o": [
     "$0.05",
     "$0.10",
     "$50.00",
     "$100.00"
    ],
    "a": 1,
    "w": "$50.05 − $49.95 = $0.10."
   },
   {
    "q": "You must sell now, whatever the price. Which order?",
    "o": [
     "Limit order",
     "Market order",
     "Wait and place nothing",
     "A limit order far above the ask"
    ],
    "a": 1,
    "w": "A market order executes immediately at the best available bid."
   },
   {
    "q": "Which usually has the tightest spread?",
    "o": [
     "A heavily traded large company",
     "A thinly traded small company",
     "A rare collectible",
     "A private company"
    ],
    "a": 0,
    "w": "More buyers and sellers means more competition at each price, so the gap narrows."
   }
  ]
 },
 "money-0": {
  "t": "Compounding and time",
  "min": 6,
  "body": [
   "Money today is worth more than the same money later, because today’s money can earn a return. That return then earns its own return: compounding.",
   "The rule of 72 is a quick estimate: divide 72 by the annual rate to find the years to double. At 6%, about 12 years; at 9%, about 8.",
   "Time does most of the work. Starting ten years earlier often matters more than a slightly higher rate."
  ],
  "so": "When comparing options, compare them at the same point in time.",
  "quiz": [
   {
    "q": "At 8% a year, roughly how long until money doubles?",
    "o": [
     "6 years",
     "9 years",
     "12 years",
     "18 years"
    ],
    "a": 1,
    "w": "72 ÷ 8 = 9 years."
   },
   {
    "q": "$1,000 earns 10% a year, compounded annually. After 2 years you have…",
    "o": [
     "$1,200",
     "$1,210",
     "$1,100",
     "$1,020"
    ],
    "a": 1,
    "w": "$1,000 × 1.1 × 1.1 = $1,210. The extra $10 is interest on interest."
   },
   {
    "q": "Why is $100 today worth more than $100 in five years?",
    "o": [
     "Today’s money can be invested to earn a return",
     "Banknotes wear out",
     "Taxes are lower today",
     "It isn’t"
    ],
    "a": 0,
    "w": "This is the time value of money."
   }
  ]
 },
 "money-1": {
  "t": "Inflation and real returns",
  "min": 6,
  "body": [
   "Inflation is the general rise in prices, which means each unit of money buys less over time.",
   "Your real return is roughly your nominal return minus inflation. Earn 5% while prices rise 3%, and your purchasing power grows about 2%.",
   "Cash under the mattress earns 0% in nominal terms, and loses value in real terms whenever prices are rising."
  ],
  "so": "Always ask whether a number is nominal or real before celebrating it.",
  "quiz": [
   {
    "q": "Savings earn 4%; inflation is 6%. The real return is about…",
    "o": [
     "+10%",
     "+2%",
     "−2%",
     "0%"
    ],
    "a": 2,
    "w": "4% − 6% ≈ −2%: you can buy less than before."
   },
   {
    "q": "With 3% inflation, $100 of groceries costs about how much a year later?",
    "o": [
     "$97",
     "$100",
     "$103",
     "$130"
    ],
    "a": 2,
    "w": "Prices rise 3%, so the same basket costs about $103."
   },
   {
    "q": "Which figure is in real terms?",
    "o": [
     "Sales grew 8% after adjusting for price increases",
     "The bond pays 5% a year",
     "The stock rose $4",
     "Revenue hit $2 billion"
    ],
    "a": 0,
    "w": "“Adjusted for price increases” means inflation has been removed."
   }
  ]
 },
 "money-2": {
  "t": "Central banks, rates and bonds",
  "min": 8,
  "body": [
   "Central banks set a short-term policy interest rate. Raising it makes borrowing dearer, which tends to cool spending and inflation; cutting it does the opposite.",
   "Bond prices move opposite to interest rates. If new bonds pay 5%, an older bond paying 3% is less attractive, so its price falls until its yield competes.",
   "Rates ripple through mortgages, business loans, savings accounts and the value of future profits, which is why markets react so strongly to central bank decisions."
  ],
  "so": "A rate decision is a price change for money itself, and almost everything else reprices around it.",
  "quiz": [
   {
    "q": "Market interest rates rise. Existing bond prices typically…",
    "o": [
     "Rise",
     "Fall",
     "Stay fixed",
     "Double"
    ],
    "a": 1,
    "w": "Older bonds with lower coupons must get cheaper to offer a competitive yield."
   },
   {
    "q": "A central bank raises its policy rate mainly to…",
    "o": [
     "Encourage more borrowing",
     "Cool demand and bring inflation down",
     "Lift stock prices",
     "Print more money"
    ],
    "a": 1,
    "w": "Dearer borrowing slows spending, easing pressure on prices."
   },
   {
    "q": "Which is most directly affected by a rate cut?",
    "o": [
     "Payments on new variable-rate loans",
     "The number of shares a company has",
     "Last year’s revenue",
     "The exchange’s opening hours"
    ],
    "a": 0,
    "w": "Variable-rate loans reset with the policy rate."
   }
  ]
 },
 "reading-0": {
  "t": "The three financial statements",
  "min": 8,
  "body": [
   "The income statement shows revenue, costs and profit over a period. The balance sheet is a snapshot of what a company owns (assets), owes (liabilities) and what is left for owners (equity).",
   "The cash flow statement tracks the cash that actually moved in and out. Profit and cash can differ: a sale on credit counts as revenue before the cash arrives.",
   "Assets always equal liabilities plus equity. That identity is why it is called a balance sheet."
  ],
  "so": "Profit depends on accounting choices; cash is harder to dress up. Read both.",
  "quiz": [
   {
    "q": "Which statement is a snapshot at a single date?",
    "o": [
     "Income statement",
     "Balance sheet",
     "Cash flow statement",
     "All of them"
    ],
    "a": 1,
    "w": "The other two cover a period, such as a quarter or a year."
   },
   {
    "q": "Assets $900M, liabilities $600M. Equity is…",
    "o": [
     "$1,500M",
     "$300M",
     "$600M",
     "$900M"
    ],
    "a": 1,
    "w": "Equity = assets − liabilities = $300M."
   },
   {
    "q": "A company books a large sale, but the customer pays next year. This year it shows…",
    "o": [
     "The revenue but not the cash",
     "The cash but not the revenue",
     "Neither",
     "Both"
    ],
    "a": 0,
    "w": "Revenue is recognised when earned; cash arrives later as a receivable is collected."
   }
  ]
 },
 "reading-1": {
  "t": "Margins and valuation",
  "min": 8,
  "body": [
   "Gross margin = (revenue − cost of goods sold) ÷ revenue. Operating margin also subtracts running costs such as salaries and rent. Margins show how much of each sale the business keeps.",
   "Earnings per share (EPS) is net profit ÷ shares outstanding. The price-to-earnings ratio (P/E) is share price ÷ EPS: how many years of today’s earnings investors are paying for.",
   "Market capitalisation = share price × shares outstanding: the market’s price tag on the whole company."
  ],
  "so": "A high P/E is not “expensive” by itself; it is a bet on growth. Ask what growth the price assumes.",
  "quiz": [
   {
    "q": "Share price $40, EPS $2. The P/E is…",
    "o": [
     "2",
     "20",
     "42",
     "80"
    ],
    "a": 1,
    "w": "$40 ÷ $2 = 20."
   },
   {
    "q": "Revenue $200M, cost of goods $120M. Gross margin is…",
    "o": [
     "40%",
     "60%",
     "80%",
     "20%"
    ],
    "a": 0,
    "w": "($200M − $120M) ÷ $200M = 40%."
   },
   {
    "q": "50M shares at $30 each. Market cap is…",
    "o": [
     "$80M",
     "$1.5B",
     "$150M",
     "$30M"
    ],
    "a": 1,
    "w": "50M × $30 = $1.5 billion."
   }
  ]
 },
 "reading-2": {
  "t": "Indices: what “the market” means",
  "min": 6,
  "body": [
   "An index tracks a basket of securities to summarise a market. The S&P 500 covers about 500 large US companies; others track bonds, regions or sectors.",
   "Most major stock indices are weighted by market capitalisation: bigger companies move the index more. A handful of giants can drive most of a day’s move.",
   "Index funds buy the whole basket, giving broad diversification at low cost. They are the default building block for many long-term investors."
  ],
  "so": "“The market was up 1%” usually means one specific index. Ask which one, and what is inside it.",
  "quiz": [
   {
    "q": "In a market-cap weighted index, which company moves it most?",
    "o": [
     "The one with the highest share price",
     "The one with the largest market value",
     "The oldest",
     "All equally"
    ],
    "a": 1,
    "w": "Weight follows total market value, not the price of one share."
   },
   {
    "q": "An index fund aims to…",
    "o": [
     "Beat the index by picking winners",
     "Match the index’s return at low cost",
     "Avoid all losses",
     "Trade daily for profit"
    ],
    "a": 1,
    "w": "It holds the basket and accepts the market’s return, minus a small fee."
   },
   {
    "q": "A news anchor says “the market fell”. The best follow-up question is…",
    "o": [
     "Which index, and what does it hold?",
     "Who caused it?",
     "Should I sell everything?",
     "What time did it close?"
    ],
    "a": 0,
    "w": "Different indices can move in different directions on the same day."
   }
  ]
 },
 "risk-0": {
  "t": "Risk and return",
  "min": 7,
  "body": [
   "Higher expected returns usually come with higher risk: a wider range of possible outcomes, including losses. A high return promised with no risk is a warning sign.",
   "Volatility measures how much returns swing around their average. A drawdown is the fall from a peak to a later low.",
   "Time horizon matters. Money needed next year cannot ride out a deep drawdown; money for twenty years away usually can."
  ],
  "so": "Define risk by the goal: a 30% fall is a nuisance at 25 and a crisis the year you need the cash.",
  "quiz": [
   {
    "q": "An offer promises 20% a year, “guaranteed, no risk”. This is…",
    "o": [
     "A great deal",
     "A red flag",
     "Normal for bonds",
     "How index funds work"
    ],
    "a": 1,
    "w": "High return with no risk does not exist in real markets; it is a classic sign of fraud."
   },
   {
    "q": "A portfolio falls from $120k to $90k before recovering. The drawdown was…",
    "o": [
     "25%",
     "30%",
     "33%",
     "$90k"
    ],
    "a": 0,
    "w": "$30k ÷ $120k = 25%."
   },
   {
    "q": "Who can usually take more stock-market risk?",
    "o": [
     "Someone saving for a house deposit next year",
     "Someone saving for retirement in 30 years",
     "Someone paying rent next month",
     "Everyone equally"
    ],
    "a": 1,
    "w": "A long horizon gives time to recover from drawdowns."
   }
  ]
 },
 "risk-1": {
  "t": "Diversification",
  "min": 7,
  "body": [
   "Diversification means holding assets that do not all move together, so one bad outcome cannot sink the whole portfolio.",
   "Combining assets with low correlation can cut overall volatility by more than it cuts expected return, which is why it is often called the only free lunch in investing.",
   "It does not remove market-wide risk: in a broad crash, many assets fall together. It does remove the risk of one company or sector wiping you out."
  ],
  "so": "Count exposures, not holdings: ten tech stocks are closer to one bet than to ten.",
  "quiz": [
   {
    "q": "Which portfolio is most diversified?",
    "o": [
     "10 airline stocks",
     "A global stock index fund plus bonds",
     "One large tech company",
     "Three crypto tokens"
    ],
    "a": 1,
    "w": "Thousands of companies across regions, plus a different asset class."
   },
   {
    "q": "Diversification mainly reduces…",
    "o": [
     "Company-specific risk",
     "All risk",
     "Inflation",
     "Fees"
    ],
    "a": 0,
    "w": "Market-wide risk remains; single-company risk is spread away."
   },
   {
    "q": "Two assets with low correlation…",
    "o": [
     "Always move together",
     "Often move independently, smoothing a portfolio",
     "Are both risk-free",
     "Have identical returns"
    ],
    "a": 1,
    "w": "When one zigs the other may not, so the combination is steadier."
   }
  ]
 },
 "risk-2": {
  "t": "Behaviour: the biggest risk",
  "min": 6,
  "body": [
   "Loss aversion: a loss tends to feel about twice as painful as an equal gain feels good, which pushes people to sell in a panic.",
   "Herding and overconfidence lead people to chase what has already risen and to trade too often.",
   "Rules beat moods. Automatic monthly investing (dollar-cost averaging), a written plan and periodic rebalancing leave less room for impulse."
  ],
  "so": "Design the decision before the emotion arrives.",
  "quiz": [
   {
    "q": "Markets drop 15% and you want to sell everything. Which bias is likely at work?",
    "o": [
     "Loss aversion",
     "Home bias",
     "Survivorship bias",
     "Anchoring on dividends"
    ],
    "a": 0,
    "w": "The pain of losses drives the urge to make it stop, often at the worst time."
   },
   {
    "q": "Investing a fixed amount every month regardless of price is called…",
    "o": [
     "Market timing",
     "Dollar-cost averaging",
     "Leverage",
     "Short selling"
    ],
    "a": 1,
    "w": "It buys more units when prices are low and fewer when high, without needing a forecast."
   },
   {
    "q": "Buying a stock because everyone online is buying it is…",
    "o": [
     "Diversification",
     "Herding",
     "Rebalancing",
     "Hedging"
    ],
    "a": 1,
    "w": "Following the crowd rather than your own analysis."
   }
  ]
 }
};
/* Lab and chart-exercise descriptions; code lives in js/engine/labs.js and exercises.js. */
const LABINFO={
 "markets": {
  "t": "Supply and demand lab",
  "brief": "Shift the curves and watch the market find its new price. The dashed lines are where the market started.",
  "goal": "Push the price above $9 while more units trade than at the start (50 or more)."
 },
 "money": {
  "t": "Compounding lab",
  "brief": "Set a monthly saving plan and see what it becomes, in raw dollars and in today’s money after inflation.",
  "goal": "Reach $100,000 in today’s money while saving no more than $250 a month."
 },
 "reading": {
  "t": "Analyst desk lab",
  "brief": "You are covering Northwind Coffee Co., a fictional chain. Change its growth, costs and share price, and watch the statements and ratios update.",
  "goal": "Get Northwind to the board’s target: an operating margin of 20% or more."
 },
 "risk": {
  "t": "Portfolio simulator",
  "brief": "Choose a mix of stocks and bonds, then run twenty years of random markets starting from $10,000. Each run is different.",
  "goal": "Finish a run with $25,000 or more, without any single year worse than −20%."
 }
};
const EXINFO={
 "markets-0": {
  "t": "Spot the trend",
  "brief": "Three real windows of Apple’s daily price. Read the candles: is the stock climbing, falling or going nowhere? Hover any candle for its open, high, low and close.",
  "goal": "Call the trend correctly in at least 2 of 3 rounds."
 },
 "markets-1": {
  "t": "Volume tells the story",
  "brief": "Apple, January to March 2016. The bars under the chart show how many shares changed hands each day.",
  "goal": "Click the day with the biggest volume spike, then see what happened to the price."
 },
 "markets-2": {
  "t": "Label the chart",
  "il": true,
  "brief": "A classroom worksheet on trend structure: an uptrend, a downtrend, then a new uptrend. Match each word in the word bank to its numbered blank.",
  "goal": "Fill all 6 blanks correctly."
 },
 "money-0": {
  "t": "Inflation versus the index",
  "brief": "The S&P 500 from 1960 to 1985, with the 10-year Treasury yield in red on the right axis. The shaded years are the long stretch of high inflation and rising rates.",
  "goal": "Answer all three questions. Switch between dollars of the time and today’s money to find out."
 },
 "money-1": {
  "t": "Doubling time on a real chart",
  "brief": "The S&P 500 since 1950. Click any month to see how long the index took to double from there.",
  "goal": "Find a start that doubled within 5 years, then switch to today’s money and find one that took 20 years or more."
 },
 "reading-0": {
  "t": "Mark support and resistance",
  "brief": "Apple, March to June 2015, when the stock went sideways. Support is the floor where buyers kept stepping in; resistance is the ceiling where sellers did.",
  "goal": "Click the chart to place support and resistance within 1.5% of the real levels."
 },
 "reading-1": {
  "t": "Moving-average crossovers",
  "brief": "The S&P 500, 2007 to 2010, with its 50-day and 200-day moving averages. The fast line crossing below the slow one is a death cross; crossing above is a golden cross.",
  "goal": "Click the death cross before the 2008 crash and the golden cross of the 2009 recovery."
 },
 "risk-0": {
  "t": "Measure a real drawdown",
  "brief": "The S&P 500 from 2007 to mid-2013, through the global financial crisis.",
  "goal": "Click the peak before the crash, then the lowest point after it, to measure a drawdown of 53% or more."
 },
 "risk-1": {
  "t": "Draw the trend, set your stop",
  "brief": "Apple’s climb from June 2016 to February 2017. Draw an uptrend line under the price by clicking two swing lows.",
  "goal": "Draw a rising trendline that price respects, and see where a stop-loss would sit."
 }
};

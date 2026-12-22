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

/* ---------- Phase 2: Course 1 lessons ---------- */
Object.assign(LESSONS,{
 "inv1-wealth":{t:"Income, wealth, assets and liabilities",min:5,body:[
  "Income is money coming in, such as pay from a job. Wealth is what you have built up: everything you own minus everything you owe. Two people can earn the same and end up with very different wealth, because wealth depends on what you keep and what you do with it.",
  "Things you own that have value are assets: cash, savings, shares, a car, a home. Things you owe are liabilities: a phone contract, a car loan, a credit card balance, a mortgage. Subtract your liabilities from your assets and you get your net worth.",
  "A high income with large debts can mean low wealth. A modest income, spent carefully and saved regularly, can grow into real wealth over time. Income is the fuel; wealth is how far the fuel takes you."],
  so:"Raising income helps, but wealth is built by the gap between what comes in and what goes out, kept up for years.",
  quiz:[{q:"Maya owns $3,000 in savings and a bike worth $500. She owes $1,200 on a credit card. What is her net worth?",o:["$2,300","$3,500","$4,700","$1,200"],a:0,w:"Assets $3,500 minus liabilities $1,200 is $2,300."},
   {q:"Which of these is a liability?",o:["A savings account","A car loan","Shares in a company","Cash in your wallet"],a:1,w:"A loan is money you owe, so it is a liability."},
   {q:"Why can two people with the same income have different wealth?",o:["Wealth depends on what you keep and what you own, minus what you owe","Income is taxed differently for everyone","Wealth only depends on luck","They cannot: same income means same wealth"],a:0,w:"Spending, saving and debt choices decide how much of an income turns into wealth."}]},
 "inv1-saving":{t:"Saving, investing and being ready",min:6,body:[
  "Saving means putting money somewhere safe and easy to reach, such as a bank savings account. It grows slowly, but its value does not jump around. Investing means buying something, such as shares or a fund, that you hope will grow more over time. It can grow faster, but its value goes up and down, and it can fall.",
  "Before investing, most people build an emergency fund: savings to cover a few months of essential costs, such as rent, food and bills. If your car breaks down or your hours are cut, you can pay for it without selling investments at a bad time or borrowing on a credit card.",
  "Money you will need soon, within a year or two, usually belongs in savings. Money you will not need for many years can be invested, because you have time to wait out the falls. High-interest debt, such as a credit card balance, is often worth paying off before investing, because its interest is hard for any investment to beat."],
  so:"Ask two questions before investing: do I have an emergency fund, and will I need this money soon?",
  quiz:[{q:"What is the main job of an emergency fund?",o:["To pay for surprises without selling investments or borrowing","To earn the highest possible return","To buy shares when prices fall","To pay for holidays"],a:0,w:"It is a safety cushion, so a surprise bill does not force a bad decision."},
   {q:"Jay needs $4,000 for college fees in 8 months. Where does that money usually belong?",o:["In savings, because it is needed soon","In shares, to try to grow it","In cryptocurrency","Spread across risky investments"],a:0,w:"Money needed soon should not be exposed to a fall right before you need it."},
   {q:"Why do people often pay off a credit card balance before investing?",o:["Its interest is usually higher than an investment can reliably earn","Credit cards cannot be paid off later","Investing is not allowed if you have debt","It improves share prices"],a:0,w:"Paying off a 22% card is like earning a guaranteed 22%. Few investments can promise that."}]},
 "inv1-risk":{t:"Time, risk and no guarantees",min:5,body:[
  "Investments that can grow more usually come with more risk: their value swings more, and some lose money for good. Over long periods, broad stock markets have grown more than savings accounts, but with painful falls along the way. In 2008 the S&P 500 index fell by more than half before it recovered.",
  "Time helps in two ways. Compounding has longer to work, and a long time horizon gives you a chance to wait for a recovery instead of selling at the bottom. But time is not a promise. Past growth does not guarantee future growth, single companies can go out of business, and anyone who says an investment is \u201cguaranteed\u201d to make you rich is a warning sign.",
  "Investing is a tool, not a shortcut. It works best alongside steady income, careful spending, an emergency fund and patience. It is completely reasonable to decide that investing is not right for you yet."],
  so:"Higher possible rewards come with higher risk. Anyone promising guaranteed returns is either mistaken or not being honest.",
  quiz:[{q:"A stranger online promises \u201cguaranteed 20% a month\u201d. What should you think?",o:["It is a warning sign: no real investment can guarantee that","It sounds like a safe bet","It is fine if many people have joined","Only invest a little to test it"],a:0,w:"Guaranteed high returns are a classic sign of a scam."},
   {q:"How does a long time horizon help an investor?",o:["It gives compounding longer to work and time to recover from falls","It guarantees a profit","It removes all risk","It makes prices rise faster"],a:0,w:"Time helps, but it is not a promise of profit."},
   {q:"Which statement is true?",o:["Investments with higher possible returns usually carry more risk","Stock markets never fall for long","Past returns guarantee future returns","Savings accounts always beat shares"],a:0,w:"Risk and possible reward tend to travel together."}]},
 "inv7-axes":{t:"Reading a chart: axes and chart types",min:5,body:[
  "Almost every price chart has two axes. The horizontal axis along the bottom shows time, moving from older on the left to newer on the right. The vertical axis on the side shows price. A point higher up means a higher price.",
  "A line chart joins up one price per period, usually the closing price. It is simple and shows the big picture. A bar chart and a candlestick chart show four prices per period instead: where trading opened, the highest and lowest prices, and where it closed. Candlesticks are the most popular, because the thick body makes the open and close easy to see.",
  "Before reading any chart, check three things: which investment it shows, what time period each point or candle covers, and the price scale on the side. A chart that looks dramatic may cover a move of only a few cents."],
  so:"Read the labels before the shape: what is it, how long does each candle cover, and what are the prices?",
  quiz:[{q:"On a price chart, what does the horizontal axis usually show?",o:["Time","Price","Volume","Profit"],a:0,w:"Time runs along the bottom, from older on the left to newer on the right."},
   {q:"What does a basic line chart usually connect?",o:["One closing price per period","The highest price only","Every trade made","Opening prices of different companies"],a:0,w:"Line charts usually join the closing prices."},
   {q:"A chart looks like a huge jump. What should you check first?",o:["The price scale on the vertical axis","The colour of the line","How many people shared it","Nothing: big shapes mean big moves"],a:0,w:"A stretched scale can make a tiny move look huge."}]},
 "inv7-candles":{t:"Candlesticks: open, high, low and close",min:7,body:[
  "Each candlestick shows one period of trading, such as one day. It is built from four prices: the open (the first trade), the high (the top price reached), the low (the bottom price reached) and the close (the last trade).",
  "The thick part is the body. It stretches from the open to the close. The thin lines above and below are the wicks, sometimes called shadows. The top of the upper wick is the high; the bottom of the lower wick is the low.",
  "If the close is above the open, the candle is bullish: buyers pushed the price up during the period. If the close is below the open, it is bearish: sellers pushed it down. In this academy, bullish candles are hollow with a dark outline and bearish candles are solid red, so you can tell them apart even without colour. A candle with almost no body, where the open and close are nearly equal, is called a doji: neither side won."],
  so:"For a bullish candle, the open is at the bottom of the body. For a bearish candle, the open is at the top.",
  quiz:[{q:"A day opens at $40, reaches $45, falls to $38 and closes at $43. What kind of candle is it?",o:["Bullish, because it closed above the open","Bearish, because it fell to $38","Bearish, because it did not close at the high","A doji"],a:0,w:"Close $43 is above open $40, so the candle is bullish."},
   {q:"What does the top of the upper wick show?",o:["The highest price of the period","The closing price","The opening price","The average price"],a:0,w:"Wicks reach the high and the low."},
   {q:"On a bearish candle, where is the open?",o:["At the top of the body","At the bottom of the body","At the end of the lower wick","At the end of the upper wick"],a:0,w:"Price fell, so it started high (open, top of the body) and ended low (close, bottom of the body)."}]},
 "inv7-timeframes":{t:"Volume, timeframes and adjusted prices",min:6,body:[
  "Volume is the number of shares traded in each period. It is usually shown as bars along the bottom of a chart. A big move on high volume means many traders took part; a big move on very low volume involved fewer people and may matter less.",
  "The timeframe is how much time each candle covers. On a daily chart each candle is one day; on a weekly chart each candle is one week; on a one-minute chart each candle is one minute. Five daily candles combine into one weekly candle: the week opens at Monday\u2019s open, closes at Friday\u2019s close, and its high and low are the highest and lowest prices of the whole week. Zooming out to a longer timeframe shows the bigger trend; zooming in shows detail and noise.",
  "Some charts use adjusted prices. When a company splits its shares, for example turning each $200 share into two $100 shares, the price halves overnight even though nothing was lost. Adjusted charts rescale old prices so splits and dividends do not look like crashes. If a chart shows a sudden, huge drop, check whether it is a split before drawing conclusions."],
  so:"Always check the timeframe. The same stock can look like it is rising on a weekly chart and falling on a daily one.",
  quiz:[{q:"A weekly candle combines five daily candles. Its open is...",o:["The open of the first day of the week","The highest open of the week","The close of the last day","The average of the five opens"],a:0,w:"A longer candle opens where its first shorter candle opened."},
   {q:"A stock\u2019s price halves overnight because of a 2-for-1 split. What happened to the value of the shares you own?",o:["Nothing: you now own twice as many shares at half the price","You lost half your money","You doubled your money","The company went bankrupt"],a:0,w:"A split changes the number of shares, not their total value. Adjusted charts smooth this out."},
   {q:"Why might you zoom out to a monthly chart?",o:["To see the bigger, long-term trend","To see every single trade","To make the price go up","To hide volume"],a:0,w:"Longer timeframes filter out day-to-day noise."}]}
});
Object.assign(LABINFO,{
 "sort-al":{t:"Sort assets and liabilities",brief:"Twelve things a person might own or owe. Sort each one into the right column, then see the net worth they add up to.",goal:"Sort all 12 items correctly."},
 "inflation":{t:"Inflation simulator",brief:"Watch what inflation does to the price of everyday things, and to $1,000 left in cash or in savings. Uses simple assumptions: a steady inflation rate and a steady savings rate.",goal:"With inflation at 3% or more, find a savings rate that keeps $1,000 from losing buying power over 20 years, without going more than 1 point above inflation."},
 "candle-parts":{t:"Label a candlestick",brief:"Two candles, one bullish and one bearish, with eight numbered blanks. Choose a word, then choose the blank it belongs in. Works with a mouse, a finger or the keyboard.",goal:"Fill all 8 blanks correctly."},
 "candle-build":{t:"Build a candle",brief:"Read the story of a trading day, then set the open, high, low and close so the candle matches it.",goal:"Build all 3 candles correctly."}
});
Object.assign(EXINFO,{
 "inv7-tf":{t:"Switch timeframes",brief:"Apple shares from January 2015 to December 2016, built from real daily prices. Switch between daily, weekly and monthly candles and watch the same history change shape.",goal:"Answer 3 questions by reading the weekly and monthly charts."}
});

/* ---------- Phase 2 round 2: Course 1 modules 3 and 4 ---------- */
Object.assign(LESSONS,{
 "inv3-own":{t:"Stocks, bonds and cash: owning, lending and parking",min:6,body:[
  "There are three basic things you can do with money. You can own part of a business by buying stocks (also called shares). If the business grows and earns more, your share can become worth more, and some companies pay dividends. If it struggles, your share can fall, sometimes to zero.",
  "You can lend money by buying a bond. A government or company borrows from you, pays you interest called a coupon, and promises to pay back the original amount on a set date. Bonds usually swing less than stocks, but they can still lose value, especially when interest rates rise or the borrower gets into trouble.",
  "You can park money in cash equivalents: savings accounts, money market funds and short-term government loans called Treasury bills. They are easy to reach and rarely lose value in dollars, but they earn less and can fall behind inflation over long periods."],
  so:"Owning (stocks) can grow most and fall most. Lending (bonds) is usually steadier. Parking (cash) is safest day to day but slowest to grow.",
  quiz:[{q:"When you buy a company\u2019s bond, you are\u2026",o:["Lending it money in return for interest","Buying part ownership of it","Buying its products in advance","Guaranteed a profit"],a:0,w:"A bond is a loan. Stocks are ownership."},
   {q:"Which usually swings the most in value?",o:["A single company\u2019s stock","A Treasury bill","A savings account","A money market fund"],a:0,w:"Owning one company exposes you to everything that happens to it."},
   {q:"What is the main drawback of keeping long-term money in cash?",o:["It can fall behind inflation","It can easily drop to zero","It is hard to reach","It is illegal for teenagers"],a:0,w:"Cash is steady in dollars, but its buying power slowly shrinks when inflation is higher than its interest."}]},
 "inv3-funds":{t:"Funds: mutual funds, ETFs, index funds and REITs",min:6,body:[
  "A fund pools money from many people and buys a basket of investments. Owning one share of a fund means owning a small slice of everything in the basket, which is an easy way to spread risk.",
  "A mutual fund is bought and sold once a day, at a price worked out after the market closes. An exchange-traded fund, or ETF, trades on an exchange all day like a single stock. An index fund can be either type: its goal is simply to copy an index, such as the S&P 500, at a low cost, instead of paying a manager to try to beat it. Every fund charges a yearly fee called an expense ratio.",
  "A real estate investment trust, or REIT, owns property such as apartments, warehouses or offices. It collects rent and must pay most of its income out to shareholders. REITs let you own a slice of property without buying a building, but their prices still go up and down."],
  so:"A fund is a basket. Check what is inside it and how much it charges each year.",
  quiz:[{q:"What does an index fund try to do?",o:["Copy the return of an index at a low cost","Beat the market by picking winners","Guarantee no losses","Only buy property"],a:0,w:"Index funds aim to match an index, not to beat it."},
   {q:"How is an ETF different from a mutual fund?",o:["An ETF trades all day on an exchange like a stock","An ETF never charges fees","An ETF can only hold bonds","There is no difference"],a:0,w:"Mutual funds price once a day; ETFs trade throughout the day."},
   {q:"Where does most of a REIT\u2019s income come from?",o:["Rent from the property it owns","Interest on loans to governments","Selling gold","Trading currencies"],a:0,w:"REITs own property and pass most of the rental income to shareholders."}]},
 "inv3-other":{t:"Commodities, currencies and crypto",min:5,body:[
  "Commodities are raw materials traded in bulk: oil, natural gas, gold, wheat, coffee. Their prices move with supply and demand, weather, wars and the economy. Most people get commodity exposure through funds rather than barrels of oil in the garage. A commodity does not earn profits or pay interest; its value is only what the next buyer will pay.",
  "The foreign exchange market, or forex, is where currencies are swapped, such as dollars for euros. It is the largest market in the world. Businesses use it to pay for imports; travellers use it on holiday; traders try to profit from small moves, often with borrowed money, which is very risky.",
  "Cryptocurrencies, such as Bitcoin, are digital assets recorded on a shared online ledger called a blockchain. Their prices can rise or fall by large amounts in days. Many crypto projects have failed or turned out to be scams, and accounts can be hacked. If you ever hold crypto, treat it as a high-risk part of your money."],
  so:"Some markets swing wildly and pay you nothing while you wait. Know what, if anything, earns you money while you hold an investment.",
  quiz:[{q:"Why can a commodity like gold be riskier for income than a bond?",o:["It pays no interest or profits while you hold it","It always falls in value","It cannot be sold","It is taxed at 100%"],a:0,w:"Gold\u2019s return comes only from its price changing."},
   {q:"What is the forex market?",o:["The market for swapping one currency for another","A market for buying forests","A stock exchange in France","A type of savings account"],a:0,w:"Forex is short for foreign exchange."},
   {q:"Which is a sensible way to think about cryptocurrency?",o:["As a high-risk asset whose price can swing sharply","As a guaranteed store of value","As the same as a savings account","As risk-free because it is digital"],a:0,w:"Crypto prices are very volatile, and fraud and hacking are real risks."}]},
 "inv3-deriv":{t:"Derivatives: futures and options",min:6,body:[
  "A derivative is a contract whose value comes from something else, called the underlying asset, such as a stock, an index, oil or a currency. You do not own the underlying thing; you own a promise or a right about its price.",
  "A futures contract is an agreement to buy or sell something at a set price on a future date. Farmers and airlines use futures to lock in prices for wheat or fuel. Because you only put down a small deposit to control a large contract, small price moves cause large gains or losses. This is called leverage, and losses can be bigger than the money you put in.",
  "An option gives you the right, but not the duty, to buy (a call) or sell (a put) at a set price before a set date. Options can be used to protect a portfolio, but many options expire worthless. Course 2 teaches futures carefully, with simulations only. For a beginner investor, it is enough to know what derivatives are and why they are riskier."],
  so:"Derivatives are powerful tools that magnify both gains and losses. Learn them in a simulator long before real money.",
  quiz:[{q:"What is the \u2018underlying asset\u2019 of a derivative?",o:["The thing whose price the contract is based on","The fee the broker charges","The company that writes the contract","A type of bond"],a:0,w:"A derivative\u2019s value comes from an underlying asset such as a stock, index or commodity."},
   {q:"Why can futures losses be larger than the money you put in?",o:["You control a big contract with a small deposit, so moves are magnified","Futures always fall","Brokers add extra charges","They cannot be sold"],a:0,w:"That magnifying effect is leverage."},
   {q:"An option gives you\u2026",o:["The right, but not the duty, to buy or sell at a set price","Ownership of the company","A guaranteed profit","A loan from the exchange"],a:0,w:"Options are rights, and many expire worthless."}]},
 "inv4-accounts":{t:"The account versus the investment",min:6,body:[
  "An account is a container. An investment is what you put inside it. A brokerage account, a retirement account or a custodial account can each hold cash, stocks, bonds or funds. Opening an account does not invest your money, and the account\u2019s name does not tell you how risky it is: that depends on what you buy inside it.",
  "A common mistake is to pay money into an account and forget to choose investments. The money sits as uninvested cash, often in a settlement fund, earning little for years. Always check that contributions have actually been invested.",
  "A taxable brokerage account has no special tax benefits but lets you take money out at any time; you pay tax on dividends and on gains when you sell. Tax-advantaged accounts, such as IRAs and 401(k)s, give tax benefits in return for rules about when you can withdraw. People under 18 usually cannot open their own account. An adult can open a custodial account that the adult manages until the young person comes of age."],
  so:"Ask two separate questions: which account, and which investments inside it?",
  quiz:[{q:"Lena puts $2,000 into a new retirement account and does nothing else. What is likely?",o:["The money sits as uninvested cash until she chooses investments","It is automatically invested in the best stocks","It is lost","It is guaranteed to grow 10% a year"],a:0,w:"Opening and funding an account is not the same as investing."},
   {q:"What decides how risky a retirement account is?",o:["The investments chosen inside it","The name of the account","The colour of the app","The day it was opened"],a:0,w:"An account is a container; the risk comes from its contents."},
   {q:"How does a 15-year-old usually invest?",o:["Through a custodial account managed by an adult","By opening their own brokerage account","Through a 401(k) at school","They are not allowed to learn about investing"],a:0,w:"A custodial account lets an adult manage investments for a minor."}]},
 "inv4-iras":{t:"IRAs and HSAs: tax now or tax later",min:7,body:[
  "An individual retirement account, or IRA, is a retirement account you open yourself. You need earned income, such as wages from a job, to contribute, and there is a yearly limit that is updated from time to time. Check the current figures on the IRS website.",
  "A traditional IRA may lower your taxes now: contributions can often be deducted, then the money grows, and you pay income tax when you take it out in retirement. A Roth IRA works the other way: you pay tax now, the money grows, and qualified withdrawals in retirement are tax-free. If you expect a higher tax rate later, Roth tends to win; if you expect a lower one, traditional tends to win. Taking money out of either early, generally before age 59\u00bd, can mean taxes and an extra penalty, with some exceptions.",
  "A health savings account, or HSA, is available to people with certain high-deductible health insurance plans. Money goes in before tax, can be invested, and comes out tax-free when spent on qualified medical costs. Some people use an HSA as an extra long-term investment account."],
  so:"Traditional means a tax break now and tax later. Roth means tax now and no tax later. Both reward leaving money alone until retirement.",
  quiz:[{q:"With a Roth IRA, when do you pay income tax on the money you put in?",o:["Now, before it goes in","When you take it out in retirement","Never, on any money","Every month on the balance"],a:0,w:"Roth contributions are made with money that has already been taxed."},
   {q:"Sam expects to be in a much higher tax bracket in retirement. Which tends to suit Sam better?",o:["Roth","Traditional","They are always identical","Neither: Sam should keep cash"],a:0,w:"Paying tax now at a lower rate beats paying later at a higher one."},
   {q:"What usually happens if you withdraw from an IRA well before age 59\u00bd?",o:["You may owe taxes plus an early withdrawal penalty","Nothing at all","You earn a bonus","The account doubles"],a:0,w:"Retirement accounts trade tax benefits for withdrawal rules."}]},
 "inv4-work":{t:"Workplace plans: 401(k), matching and vesting",min:7,body:[
  "Many employers offer a workplace retirement plan. Private companies usually offer a 401(k); schools, hospitals and non-profits often offer a 403(b). You choose a percentage of each paycheck to contribute, and it is taken out automatically before you see it. Most plans offer traditional and Roth options, and a short menu of funds to choose from.",
  "Many employers add money through an employer match. For example, \u201c50% of what you contribute, up to 6% of pay\u201d means that if you earn $40,000 and contribute 6%, or $2,400, your employer adds $1,200. Contributing less than the amount needed for the full match leaves part of your pay package unclaimed.",
  "Employer money may come with a vesting schedule: you only keep it all once you have worked there long enough, such as 20% per year over five years. Your own contributions are always yours. When you leave a job, you can usually move your savings into a new plan or an IRA with a rollover, which avoids taxes when done correctly. Some workers, such as many teachers and government staff, also earn a pension: a set monthly income in retirement based on salary and years of work."],
  so:"Contribute at least enough to get the full match if you can afford to, and check how much of the employer money is vested.",
  quiz:[{q:"Pay $50,000. The match is 100% of contributions up to 4% of pay. You contribute 4%. How much does the employer add?",o:["$2,000","$4,000","$1,000","$200"],a:0,w:"4% of $50,000 is $2,000, matched dollar for dollar."},
   {q:"You are 40% vested in $5,000 of employer contributions and leave your job today. How much employer money do you keep?",o:["$2,000","$5,000","$0","$3,000"],a:0,w:"40% of $5,000 is $2,000. Your own contributions are always 100% yours."},
   {q:"What is a rollover?",o:["Moving retirement savings from an old plan into a new plan or an IRA","Cashing out and spending the money","Raising your contribution rate","A type of stock"],a:0,w:"A correctly done rollover keeps the savings invested and avoids tax."}]}
});
Object.assign(LABINFO,{
 "compare":{t:"Market comparison dashboard",brief:"Compare ten kinds of investment side by side: what you own, how it earns, how much it usually swings, and how easy it is to sell. Then use the dashboard to match each description.",goal:"Match all 6 descriptions to the right instrument."},
 "sort-risk":{t:"Sort by risk",brief:"Put six investments in order from usually least risky to usually most risky. Move each card with its arrow buttons.",goal:"Put all 6 in a sensible order."},
 "goals3":{t:"Choose for the goal",brief:"Four people with four different goals. Pick the instrument that fits each goal best. Fictional people; this is practice, not advice.",goal:"Make a good choice for all 4 people."},
 "acct-match":{t:"Match the account",brief:"Five fictional people. Choose the account that fits each one\u2019s situation.",goal:"Match all 5 people to a suitable account."},
 "match-calc":{t:"Employer match calculator",brief:"Set a salary and a contribution rate and see how much your employer adds under two common match formulas. Growth figures assume 6% a year, for illustration only.",goal:"Under both formulas, find the lowest contribution rate that gets the full match."},
 "roth-trad":{t:"Traditional or Roth?",brief:"Follow $1,000 of pay into a traditional and a Roth account. Change today\u2019s tax rate and the tax rate you expect in retirement. Growth is fixed at 6% a year for 30 years, for illustration.",goal:"Find one setting where Roth comes out ahead and one where traditional comes out ahead."},
 "statement":{t:"Read a retirement statement",brief:"A sample quarterly statement for a fictional worker. Read it the way you would read your own, then answer four questions.",goal:"Answer all 4 questions correctly."}
});

/* ---------- Phase 2 round 3: Course 1 modules 2 and 5 ---------- */
Object.assign(LESSONS,{
 "inv2-why":{t:"Why markets exist, and who takes part",min:6,body:[
  "Financial markets do two big jobs. First, they connect people who have spare money with businesses and governments that need it. When a company sells new shares to the public for the first time, in an initial public offering (IPO), it raises money to build factories, hire staff or develop products. Second, markets let people who already own investments sell them to someone else quickly, at a fair, visible price.",
  "Many kinds of participant take part. Individual investors, often called retail investors, buy and sell for themselves. Institutional investors, such as pension funds, insurance companies and mutual funds, manage huge pools of other people\u2019s money and make most of the trades. Market makers are firms that constantly offer to buy and sell, so there is almost always someone on the other side of your order; they earn the spread.",
  "Brokers carry your orders to the market. Companies and governments raise money by selling shares and bonds. Regulators, such as the Securities and Exchange Commission (SEC) in the United States, write and enforce rules so that companies report honestly and markets stay fair."],
  so:"Every trade has two sides. When you buy, someone else, often an institution or a market maker, is selling to you.",
  quiz:[{q:"A company sells shares to the public for the very first time. What is this called?",o:["An initial public offering (IPO)","A dividend","A stock split","A rollover"],a:0,w:"An IPO is how a private company raises money from public investors."},
   {q:"What does a market maker do?",o:["Constantly offers to buy and sell, so trades can happen quickly","Sets the price of every stock by law","Writes the rules for companies","Guarantees investors a profit"],a:0,w:"Market makers keep the market liquid and earn the gap between bid and ask."},
   {q:"Which of these is an institutional investor?",o:["A pension fund","A student buying one share","A broker\u2019s app","The SEC"],a:0,w:"Institutions invest large pools of money on behalf of many people."}]},
 "inv2-bull":{t:"Bull and bear markets",min:5,body:[
  "A bull market is a long period when prices rise and investors feel confident. A bear market is a long period when prices fall and fear spreads. A common rule of thumb: a fall of 20% or more from a recent high is a bear market, and a rise of 20% or more from a recent low starts a new bull market. A smaller fall, of 10% to 20%, is usually called a correction.",
  "Real history shows both. From October 2007 to March 2009 the S&P 500 fell about 57%, one of its worst bear markets, during the global financial crisis. Then, from March 2009, it more than doubled in about two years. In 2011 it fell about 19%, just short of the 20% line.",
  "Nobody rings a bell at the top or the bottom. Bear markets feel like they will never end, and bull markets feel like they will last forever. Neither does. People with a long time horizon and a plan are better placed to sit through both than those who try to jump in and out."],
  so:"Bull and bear markets are labels for what already happened. They describe the past; they do not predict the next move.",
  quiz:[{q:"An index falls from 4,000 to 3,100. Is that a bear market by the usual rule?",o:["Yes: it fell 22.5%, more than 20%","No: it must fall 50%","No: it is a correction","There is no way to tell"],a:0,w:"900 \u00f7 4,000 = 22.5%, beyond the 20% line."},
   {q:"A fall of about 12% from the high is usually called\u2026",o:["A correction","A bull market","A bear market","A split"],a:0,w:"A correction is a fall of roughly 10% to 20%."},
   {q:"What happened to the S&P 500 after its March 2009 low?",o:["It more than doubled in about two years","It kept falling for ten years","It stayed flat until 2020","It was closed"],a:0,w:"From about 677 in March 2009 it passed 1,360 by April 2011."}]},
 "inv2-cap":{t:"Market capitalisation and liquidity",min:5,body:[
  "Market capitalisation, or market cap, is the market\u2019s price tag for a whole company: the share price times the number of shares. A company with 1 billion shares at $50 has a market cap of $50 billion. Investors often group companies as large-cap (very big, often over $10 billion), mid-cap, and small-cap (smaller, often under $2 billion). Smaller companies can grow faster, but their prices usually swing more.",
  "Price per share alone tells you nothing about size. A $500 share in a company with few shares can be worth less, in total, than a $20 share in a company with billions of shares.",
  "Liquidity is how easily you can buy or sell without moving the price. Large, popular stocks trade millions of shares a day, so the spread is tiny and big orders fill smoothly. Small, quiet stocks may trade only a few thousand shares, with wide spreads: a large sell order can push the price down as it fills."],
  so:"Judge a company\u2019s size by market cap, not share price. Check liquidity before trading anything quiet.",
  quiz:[{q:"A company has 200 million shares at $30. What is its market cap?",o:["$6 billion","$30 million","$200 million","$600 million"],a:0,w:"200,000,000 \u00d7 $30 = $6,000,000,000."},
   {q:"Company A\u2019s shares cost $400; Company B\u2019s cost $25. Which is bigger?",o:["You cannot tell without the number of shares","Company A","Company B","They are the same"],a:0,w:"Size is price times shares, so the share price alone is not enough."},
   {q:"What usually happens when you sell a large order in a very illiquid stock?",o:["The price moves against you as the order fills","Nothing: the price never changes","You get a better price than the bid","The exchange buys it all at the ask"],a:0,w:"With few buyers waiting, each extra share sells at a lower bid."}]},
 "inv5-tickers":{t:"Tickers, shares and exchanges",min:5,body:[
  "Every listed investment has a ticker symbol: a short code used to find and trade it. Apple is AAPL, Coca-Cola is KO, and many funds have tickers too. Always check the ticker, not just the name: different companies can have similar names, and one typing mistake can buy the wrong thing.",
  "A share is one unit of ownership. If a company has 1,000 shares and you own 10, you own 1% of it. Many brokers now offer fractional shares, so you can buy $20 of a company even if one share costs $200, owning one-tenth of a share.",
  "Shares trade on stock exchanges. The two largest in the United States are the New York Stock Exchange (NYSE) and Nasdaq. Regular trading runs from 9:30 a.m. to 4:00 p.m. Eastern Time on weekdays, apart from market holidays."],
  so:"Check the ticker every time. A name can be confusing; a ticker is exact.",
  quiz:[{q:"Which of these is a ticker symbol?",o:["KO","Coca-Cola Company","New York Stock Exchange","$61.20"],a:0,w:"KO is Coca-Cola\u2019s ticker on the NYSE."},
   {q:"A share costs $250 and you invest $50. With fractional shares, how much of a share do you own?",o:["One-fifth (0.2) of a share","5 shares","50 shares","Nothing: you need $250"],a:0,w:"$50 \u00f7 $250 = 0.2 of a share."},
   {q:"When are regular US stock market hours?",o:["9:30 a.m. to 4:00 p.m. Eastern Time, weekdays","24 hours a day, every day","Midnight to noon","Weekends only"],a:0,w:"Regular sessions run 9:30 to 4:00 Eastern on trading days."}]},
 "inv5-kinds":{t:"Growth, value, dividends and sectors",min:6,body:[
  "Growth companies are expected to grow sales and profits quickly. They often reinvest everything back into the business and pay little or no dividend, and their shares can be priced highly compared with today\u2019s profits. Value companies are usually more established, with steadier profits, and their shares look cheaper compared with what they earn. Neither style always wins; each has had long stretches of doing better than the other.",
  "A dividend is cash a company pays to its shareholders, usually every three months. The dividend yield is the yearly dividend divided by the share price. A $2 yearly dividend on a $50 share is a 4% yield. A very high yield can be a warning sign: it sometimes means the share price has fallen because investors fear the dividend will be cut.",
  "Companies are grouped into sectors by what they do. A widely used system has 11 sectors, including information technology, health care, financials, energy, consumer staples (everyday goods) and utilities. Sectors behave differently: people still buy groceries and pay electric bills in a recession, so consumer staples and utilities often fall less than technology in hard times."],
  so:"Know what kind of company you are buying, how it rewards shareholders, and which part of the economy it depends on.",
  quiz:[{q:"A share costs $40 and pays $1.20 a year in dividends. What is the dividend yield?",o:["3%","1.2%","40%","12%"],a:0,w:"$1.20 \u00f7 $40 = 0.03, or 3%."},
   {q:"Which is more typical of a growth company?",o:["Reinvests profits to expand and pays little or no dividend","Pays out most of its profit as dividends","Has shrinking sales","Is always a utility"],a:0,w:"Growth companies usually put profits back into the business."},
   {q:"In a recession, which sector often holds up better?",o:["Consumer staples, such as groceries and household goods","Luxury travel","New technology start-ups","None: all fall the same"],a:0,w:"People keep buying essentials even when money is tight."}]},
 "inv5-funds":{t:"Inside a fund: holdings, fees and overlap",min:6,body:[
  "Every fund publishes its holdings: the list of investments it owns and how much of the fund each one makes up. Reading the top ten holdings tells you a lot. A fund named \u201cGlobal\u201d might still be mostly US companies; a broad index fund might have a quarter of its money in just a handful of giant companies.",
  "The expense ratio is the yearly fee, taken as a percentage of your money. On $10,000, a 0.05% fee costs $5 a year; a 1% fee costs $100 a year. Because fees are taken every year, and the money taken can no longer grow, a small difference adds up to thousands of dollars over decades.",
  "Owning several funds does not always mean you are diversified. A US large-company index fund and a US technology fund may own many of the same companies. That is called overlap. If both funds hold the same giant companies, a fall in those companies hits you twice. Compare holdings before adding a fund."],
  so:"Before buying a fund, read three things: its top holdings, its expense ratio, and how much it overlaps with what you already own.",
  quiz:[{q:"You invest $20,000 in a fund with a 0.5% expense ratio. Roughly how much is the fee in the first year?",o:["$100","$10","$1,000","$5"],a:0,w:"0.005 \u00d7 $20,000 = $100."},
   {q:"You own two funds that hold almost the same companies. What is the problem?",o:["Overlap: you are less diversified than you think","There is no problem: two funds always diversify","You pay no fees","The funds cancel each other out"],a:0,w:"Owning the same companies twice concentrates your risk."},
   {q:"Why do small fee differences matter so much over 30 years?",o:["Fees are taken every year, and the money taken cannot grow","Fees grow by law each year","They do not matter","Fees are only charged once"],a:0,w:"Fees compound against you, just as returns compound for you."}]}
});
Object.assign(LABINFO,{
 "participants":{t:"Who does what?",brief:"Match each market participant with the role it plays. Every trade involves several of them.",goal:"Match all 6 participants."},
 "marketplace":{t:"Marketplace order book",brief:"A practice order book for a made-up company, Example Outfitters (EXO). Place buy and sell orders and watch how they are matched. No real money or real market is involved.",goal:"Complete all 3 order tasks."},
 "quote":{t:"Read a stock page",brief:"A sample quote page for a made-up company. Read it the way you would read a real one, then answer five questions.",goal:"Answer all 5 questions correctly."},
 "fees":{t:"Fund fee calculator",brief:"Compare the same investment in two funds that charge different yearly fees. Growth before fees is fixed at 6% a year, for illustration.",goal:"Find out what a 1% fee costs compared with a 0.05% fee on $10,000 over 30 years."},
 "overlap":{t:"Spot the overlap",brief:"The top holdings of three made-up funds. Shared companies are marked with a star. Use them to answer three questions.",goal:"Answer all 3 questions correctly."},
 "mini-index":{t:"Build a mini index fund",brief:"Five made-up companies and their market caps. Set the weights so your fund is weighted by market cap, the way the S&P 500 is.",goal:"Get every weight within 1 point of its market-cap weight, with the total at 100%."}
});
Object.assign(EXINFO,{
 "inv2-bb":{t:"Bull, bear or sideways?",brief:"The S&P 500 from 2007 to mid-2013, with four shaded windows. Hover or use the arrow keys to read each window, then label it.",goal:"Label all 4 windows correctly."}
});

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

/* ---------- Phase 2 round 4: Course 1 modules 6, 8 and 9 ---------- */
Object.assign(LESSONS,{
 "inv6-model":{t:"How companies make money, and what protects them",min:6,body:[
  "Every company has a business model: the way it turns what it does into money. Some sell products, like a shoe maker. Some charge subscriptions, like a streaming service. Some take a small fee on each transaction, like a payment app. Some sell advertising in return for free services. Ask: who pays this company, for what, and how often?",
  "A competitive advantage is something that makes it hard for rivals to take a company\u2019s customers or profits. Investors sometimes call it a moat, like the water around a castle. Common moats are a trusted brand people will pay more for, a network effect (a service gets more useful as more people use it), switching costs (it is a hassle to move to a competitor), a cost advantage (making things more cheaply than anyone else), and patents or licences.",
  "Moats can dry up. New technology, new competitors and changing habits have brought down famous companies that once looked unbeatable. A strong business today is not a guarantee of a strong business in ten years."],
  so:"Before looking at the numbers, be able to explain in one sentence how the company makes money and why customers keep choosing it.",
  quiz:[{q:"A messaging app becomes more useful the more of your friends use it. What kind of advantage is that?",o:["A network effect","A patent","A cost advantage","A dividend"],a:0,w:"Each new user makes the service more valuable to everyone else."},
   {q:"Moving all your files and settings to a rival service would take weeks. What advantage does the current service have?",o:["Switching costs","A network effect","A low P/E ratio","A stock split"],a:0,w:"The hassle of leaving keeps customers in place."},
   {q:"Which is true about competitive advantages?",o:["They can weaken over time as technology and competitors change","They last forever once a company has one","Only small companies have them","They guarantee a rising share price"],a:0,w:"Even strong moats can be crossed."}]},
 "inv6-debt":{t:"Debt and earnings reports",min:6,body:[
  "Companies borrow money to build and grow, just as people take out loans. Some debt is normal and useful. Too much is dangerous: interest must be paid whether sales are good or bad, and in a downturn a company with heavy debt can be forced to cut jobs, sell parts of itself or even go bankrupt. Two simple checks are debt compared with equity (how much is borrowed compared with what owners have put in) and how many times operating profit covers the yearly interest bill.",
  "Public companies report their results every three months in an earnings report. It shows revenue, profit and earnings per share for the quarter, and often guidance: what managers expect for the coming months. These reports are where the numbers in a company\u2019s statements come from.",
  "Share prices often react to how results compare with what analysts expected, not to whether results are good or bad on their own. A company can report record profits and still see its shares fall if investors expected even more, or if its guidance disappoints."],
  so:"A company that cannot pay its interest in a bad year is risky, however exciting its story. And a good report is only good news if it beats expectations.",
  quiz:[{q:"Company X earns $50 million of operating profit and pays $25 million of interest a year. How many times is its interest covered?",o:["2 times","25 times","0.5 times","50 times"],a:0,w:"$50 million \u00f7 $25 million = 2. A small cushion if profits fall."},
   {q:"A company reports record profits, but its shares fall 8%. What is a likely reason?",o:["Results or guidance were below what investors expected","Record profits always cause falls","The exchange made a mistake","Shares cannot rise after a report"],a:0,w:"Prices move on surprises compared with expectations."},
   {q:"Why can heavy debt be dangerous in a recession?",o:["Interest still has to be paid even when sales fall","Debt disappears in a recession","Banks pay companies in a recession","It makes the share price rise"],a:0,w:"Fixed interest bills do not shrink when business slows."}]},
 "inv6-value":{t:"Basic valuation: what is it worth?",min:6,body:[
  "Valuation asks whether a share\u2019s price makes sense compared with what the business earns. The P/E ratio is the most common starting point: share price divided by earnings per share. Flip it over and you get the earnings yield: a P/E of 20 means each $1 of share price earns about 5 cents of profit a year.",
  "A P/E only means something when compared. Compare a company with its own history and with similar companies in the same industry. A higher P/E is not automatically bad: investors pay more for companies they expect to grow faster. A low P/E is not automatically cheap: profits may be about to fall.",
  "Careful investors look for a margin of safety: paying a price comfortably below what they estimate a business is worth, so that if their estimate is wrong, they are less likely to lose a lot. Every valuation is an estimate based on guesses about the future, and good investors stay humble about it."],
  so:"Price is what you pay; value is what you get. Compare, estimate carefully, and leave room for being wrong.",
  quiz:[{q:"A share costs $60 and earns $3 a year per share. What are its P/E and earnings yield?",o:["P/E 20, earnings yield 5%","P/E 3, earnings yield 60%","P/E 60, earnings yield 3%","P/E 5, earnings yield 20%"],a:0,w:"$60 \u00f7 $3 = 20, and $3 \u00f7 $60 = 5%."},
   {q:"Two similar shoe companies have P/E ratios of 12 and 35. What is a sensible next step?",o:["Find out why: is the second expected to grow faster, or is it simply expensive?","Buy the lower one immediately","Buy the higher one: it must be better","P/E ratios cannot be compared"],a:0,w:"A gap in P/E is a question to investigate, not an answer."},
   {q:"What is a margin of safety?",o:["Paying a price well below your estimate of value, in case you are wrong","A guarantee from the company","A fee charged by brokers","Selling when the price drops 5%"],a:0,w:"It is a cushion against your own estimate being too optimistic."}]},
 "inv8-trend":{t:"Trends: higher highs, lower lows and pullbacks",min:6,body:[
  "Prices rarely move in straight lines. They zigzag, and the zigzags form patterns. In an uptrend, each peak is higher than the last (a higher high) and each dip stops above the last dip (a higher low): a staircase going up. In a downtrend, peaks get lower (lower highs) and dips go deeper (lower lows). In a sideways market, price bounces between a floor and a ceiling without making progress.",
  "Even strong uptrends have pullbacks: short falls before the climb continues. A deeper fall of 10% to 20% is a correction. The first warning that an uptrend may be ending is often a lower high, a rally that fails to reach the previous peak, followed by a lower low.",
  "Markets also move in longer cycles of optimism and pessimism, often linked to the economy. Spotting where you might be in a cycle can help you stay calm, but nobody can reliably time the turns."],
  so:"Describe the trend by its swings: are the highs and lows getting higher, lower, or neither?",
  quiz:[{q:"Peaks at $50, $55, $61 and dips at $45, $49, $54. What is the trend?",o:["Uptrend","Downtrend","Sideways","Not enough information"],a:0,w:"Both the highs and the lows are rising."},
   {q:"In an uptrend, a rally stalls below the previous peak. What is that called?",o:["A lower high","A higher low","A golden cross","A dividend"],a:0,w:"A lower high is often the first sign an uptrend is tiring."},
   {q:"What is a pullback?",o:["A short fall within a larger trend","The end of every trend","A type of bond","A rule that prices must rise"],a:0,w:"Pullbacks are normal pauses."}]},
 "inv8-levels":{t:"Support, resistance and volume",min:6,body:[
  "Support is a price area where falling prices have repeatedly stopped and turned up, as if buyers were waiting there. Resistance is an area where rising prices have repeatedly stalled and turned down, as if sellers were waiting. They are areas, not exact lines: price often pokes a little through before turning.",
  "When price finally breaks through, old resistance often becomes new support, and the other way round. For example, in 2011 the S&P 500 turned down near 1,340 to 1,365 three times. In early 2012 it pushed through, and the old ceiling then sat below the price.",
  "Volume helps judge a move. A breakout on heavy volume shows many participants agree; a breakout on thin volume is more likely to fail. These are clues, not rules. Analysts call these levels areas of interest: places worth watching, not promises about what price will do."],
  so:"Mark areas where price reacted more than once. Watch them; do not assume they will hold.",
  quiz:[{q:"A stock has turned up from about $42 four times this year. What is $42?",o:["A support area","A resistance area","A dividend","The stock\u2019s market cap"],a:0,w:"Repeated turns upward mark support."},
   {q:"Price breaks above a resistance level and keeps climbing. What often happens to that old resistance?",o:["It can act as support later","It disappears from the chart","It becomes a guaranteed buy price","It turns into the stock\u2019s high forever"],a:0,w:"Old ceilings often become new floors."},
   {q:"Which is the best way to describe a support level?",o:["An area worth watching where buyers stepped in before","A price where the stock cannot fall below","A guaranteed bounce","A rule set by the exchange"],a:0,w:"Support describes the past and can break at any time."}]},
 "inv8-ma":{t:"Moving averages: the 50-day and 200-day",min:5,body:[
  "A moving average is the average closing price over a set number of recent days, recalculated every day. A 50-day moving average smooths out daily noise to show the medium-term direction; a 200-day average shows the long-term direction. When price is above a rising 200-day average, the long-term trend is up.",
  "When the 50-day crosses above the 200-day, people call it a golden cross; when it crosses below, a death cross. These crosses are widely watched, but they are lagging signals: because they average the past, they always arrive after a move has already begun. In late 2007 the S&P 500\u2019s death cross came after it had already fallen from its peak, and the golden cross in 2009 came after the rebound had started.",
  "Moving averages work best in clear trends. In sideways markets they cross back and forth and give many false signals."],
  so:"Moving averages describe the direction of the trend. They follow price; they do not lead it.",
  quiz:[{q:"What does a 200-day moving average show?",o:["The average closing price over the last 200 trading days","The highest price in 200 days","Tomorrow\u2019s expected price","The number of shares traded"],a:0,w:"It is a long, smooth average of recent closes."},
   {q:"The 50-day average crosses above the 200-day. What is this usually called?",o:["A golden cross","A death cross","A lower low","A doji"],a:0,w:"Above is golden; below is a death cross."},
   {q:"Why are moving-average crosses called lagging signals?",o:["They average the past, so they appear after a move has started","They are slow to load on apps","They only work at night","They predict moves weeks early"],a:0,w:"Averages trail price by design."}]},
 "inv8-limits":{t:"Bigger timeframes, and the limits of chart reading",min:6,body:[
  "Long-term investors usually start with weekly and monthly charts. They filter out daily noise and show the big picture: is the long-term trend up, down or flat? A fall that looks frightening on a daily chart may be a small dip on a monthly one.",
  "Technical analysis, reading charts, has real limits. Patterns are easy to see in hindsight and much harder to see as they form. A level that held five times can break on the sixth. Different people draw different lines on the same chart. And news, such as an earnings report or an interest-rate decision, can override any pattern in seconds.",
  "Used well, charts help investors describe what has happened, find areas worth watching and avoid buying in a panic or selling in a panic. Used badly, they become a way of pretending to predict the future. In this academy we use charts to describe and to plan, never to promise."],
  so:"Start with the longest timeframe, describe what you see, and never treat a pattern as a promise.",
  quiz:[{q:"Why do long-term investors often start with weekly or monthly charts?",o:["They show the bigger trend and filter out daily noise","They are always more accurate predictions","Daily charts are not allowed","They show more candles"],a:0,w:"Longer timeframes show the big picture."},
   {q:"Which statement about chart patterns is true?",o:["They are easier to spot in hindsight than as they form","They always repeat exactly","They guarantee profits if drawn correctly","News cannot affect them"],a:0,w:"Hindsight makes patterns look obvious."},
   {q:"What is a healthy way to use charts as an investor?",o:["To describe what happened and find areas worth watching","To predict exact future prices","To replace research on the business","To trade every day"],a:0,w:"Charts describe; they do not promise."}]},
 "inv9-data":{t:"Measuring the economy: GDP, inflation and jobs",min:6,body:[
  "Governments publish regular numbers that show how the economy is doing. Gross domestic product, or GDP, measures the total value of everything an economy produces. When GDP grows, businesses are generally selling more; when it shrinks for a sustained period, the economy is usually in a recession.",
  "Inflation is measured by price indexes. The Consumer Price Index, or CPI, tracks the price of a basket of everyday goods and services, such as food, rent, petrol and haircuts. If CPI rises 3% over a year, prices have risen about 3% on average. Central banks watch inflation closely when deciding interest rates.",
  "The monthly jobs report shows how many jobs were added or lost and the unemployment rate: the share of people who want work but cannot find it. More jobs usually means more spending, which helps businesses, but a very hot jobs market can also push up wages and inflation."],
  so:"GDP shows how much the economy makes, CPI shows how fast prices rise, and the jobs report shows how many people are working.",
  quiz:[{q:"What does GDP measure?",o:["The total value of everything an economy produces","The price of groceries","The number of shares traded","A company\u2019s profit"],a:0,w:"GDP is the broadest measure of economic output."},
   {q:"CPI rose 4% over the past year. What does that mean?",o:["Prices of everyday goods and services rose about 4% on average","Wages rose 4%","Stocks rose 4%","Unemployment is 4%"],a:0,w:"CPI is a measure of inflation."},
   {q:"What is the unemployment rate?",o:["The share of people who want work but cannot find it","The share of people who are retired","The number of companies closing","The interest rate on loans"],a:0,w:"It counts people looking for work without a job."}]},
 "inv9-cycle":{t:"Economic cycles, sectors and earnings seasons",min:6,body:[
  "Economies move in cycles. In an expansion, jobs and spending grow. At the peak, growth is strong but often running hot, with rising inflation and interest rates. In a contraction, spending slows and jobs are lost; a deep or long one is a recession. At the trough, things stop getting worse, and recovery begins. Cycles do not have a fixed length, and they are only clear in hindsight.",
  "Different sectors tend to do better in different phases. Companies selling things people can postpone, like cars, travel and new gadgets (consumer discretionary), often do well early in an expansion. Companies selling essentials, like food, medicine and electricity (consumer staples, health care, utilities), often hold up better in a contraction. Investors moving money between sectors as the cycle changes is called sector rotation. These are tendencies, not rules.",
  "Four times a year, most public companies report results within a few weeks of each other. This busy period is called earnings season, and it can move the whole market, because together the reports show how businesses are really doing."],
  so:"The economy moves in cycles, and different businesses do better at different points in them. Nobody can time the turns precisely.",
  quiz:[{q:"In which phase are jobs being lost and spending falling?",o:["Contraction","Expansion","Peak","Trough"],a:0,w:"A contraction is when the economy shrinks."},
   {q:"Which sector often holds up better in a recession?",o:["Utilities, such as electricity and water","Luxury travel","New car makers","Fashion brands"],a:0,w:"People keep paying for essentials."},
   {q:"What is earnings season?",o:["The few weeks when most companies report quarterly results","The time of year shares pay the most dividends","A tax deadline","When the stock market is closed"],a:0,w:"Most companies report in the weeks after each quarter ends."}]},
 "inv9-expect":{t:"Sentiment, calendars and surprises",min:6,body:[
  "Market sentiment is the overall mood of investors: fearful or greedy, pessimistic or optimistic. When nearly everyone is excited, prices may already reflect the good news; when nearly everyone is afraid, prices may already reflect the bad news.",
  "An economic calendar lists when important data will be released: CPI, the jobs report, GDP, central bank decisions. Each entry usually shows the previous figure, the forecast (what economists expect) and, once released, the actual figure.",
  "Markets mostly react to surprises: the difference between the actual figure and the forecast. A jobs report that is weaker than expected can sometimes make shares rise, if investors think it will lead the central bank to cut interest rates. The same news can move stocks, bonds and currencies in different directions, and the first reaction is often reversed later. This is why it is risky to trade on headlines."],
  so:"It is not just the news that matters, but the news compared with what people expected.",
  quiz:[{q:"Economists forecast 2.8% inflation. The actual figure is 3.4%. How is that usually described?",o:["Hotter than expected","In line with expectations","Cooler than expected","A recession"],a:0,w:"The actual figure is above the forecast."},
   {q:"Why might shares rise on a weak jobs report?",o:["Investors may expect the central bank to cut interest rates","Weak reports always make shares rise","The report is ignored","Shares only react to earnings"],a:0,w:"Expectations about interest rates can outweigh the news itself."},
   {q:"What does an economic calendar show?",o:["When important economic data and decisions will be released","Every company\u2019s share price","Holidays for brokers","The best day to buy"],a:0,w:"It lists releases with previous, forecast and actual figures."}]}
});
Object.assign(LABINFO,{
 "income-build":{t:"Build an income statement",brief:"Read the numbers for a made-up bakery chain, then work out each line of its income statement.",goal:"Fill in all 4 lines correctly."},
 "compare-co":{t:"Compare two companies",brief:"Key numbers for two made-up companies in the same industry. Compare them, then sort statements into strengths and weaknesses.",goal:"Answer all 6 questions correctly."},
 "report":{t:"Company research report",brief:"Write a one-page research report on any company you are curious about. It saves in this browser and you can download it. This is practice in thinking clearly, not a recommendation to buy anything.",goal:"Fill in all 6 sections."},
 "cycle":{t:"The economic cycle",brief:"Step through the four phases of an economic cycle, then identify which phase each situation describes. Illustrative: real cycles are uneven and only clear in hindsight.",goal:"Identify all 4 situations."},
 "headlines":{t:"Headlines and possible effects",brief:"Six made-up headlines. For each one, choose the most likely first effect. Real reactions vary, and often depend on what was expected.",goal:"Match all 6 headlines."},
 "calendar":{t:"Read an economic calendar",brief:"A practice calendar for one made-up week, with forecasts and actual results. Read it, then answer four questions about surprises and reactions.",goal:"Answer all 4 questions correctly."}
});
Object.assign(EXINFO,{
 "inv8-zoom":{t:"Zoom out, then describe",brief:"The S&P 500 from 2007 to 2013 as daily, weekly and monthly candles, built from real daily closes. Use the timeframes to answer four questions, describing what you see without predicting.",goal:"Answer all 4 questions correctly."}
});

/* ---------- Phase 2 round 5: Course 1 modules 10 and 11 ---------- */
Object.assign(LESSONS,{
 "inv10-goals":{t:"Goals, concentration and spreading around the world",min:6,body:[
  "A portfolio starts with a goal, not with an investment. A useful goal says what the money is for, how much you need, and when: \u201c$40,000 for a home deposit in 8 years\u201d is far more useful than \u201cmore money\u201d. Different goals can need different portfolios: money for a deposit in 3 years should not be invested like money for retirement in 40 years.",
  "Concentration risk is having too much riding on one thing: one company, one industry or one country. A common example is holding lots of shares in the company you work for. If it struggles, you could lose your job and your savings at the same time. Many planners suggest keeping any single company to a small slice of your investments.",
  "Spreading across countries is part of diversification too. US companies make up a large share of the world\u2019s stock market, but not all of it. Over some decades US shares did better than the rest of the world; over others, international shares did better. Owning both means your future does not depend on one economy."],
  so:"Write the goal first: what, how much, and when. Then make sure no single company, industry or country can sink it.",
  quiz:[{q:"Which is the most useful financial goal?",o:["$12,000 for a car in 4 years","Get rich","Beat my friends","Make money fast"],a:0,w:"A clear amount and date tells you how to invest."},
   {q:"Priya has 70% of her savings in her employer\u2019s shares. What is the main risk?",o:["Concentration: her job and savings depend on the same company","Too much diversification","Her account has too many fees","There is no risk if the company is big"],a:0,w:"If the company struggles, both her income and her savings are hit."},
   {q:"Why might an investor own international shares as well as US shares?",o:["So their results do not depend on one country\u2019s economy","Because international shares always do better","Because US shares are illegal to hold","To avoid all losses"],a:0,w:"Different regions lead at different times."}]},
 "inv10-dca":{t:"Dollar-cost averaging, lump sums and target-date funds",min:6,body:[
  "Dollar-cost averaging means investing a fixed amount on a regular schedule, such as $200 every month, whatever the market is doing. When prices are low, your $200 buys more shares; when they are high, it buys fewer. Most people who invest from each paycheck are already doing this.",
  "If you have a lump sum, such as an inheritance, you can invest it all at once or spread it out. Studies of past markets have found that investing it straight away came out ahead more often than not, because markets rose more often than they fell. Spreading it out can feel easier and lowers the regret of investing just before a fall. Both are reasonable; doing nothing for years is usually the costly choice.",
  "A target-date fund is a single fund built for people retiring around a certain year, such as 2060. It holds a mix of stock and bond funds and gradually shifts from stocks towards bonds as that year gets closer. This planned shift is called a glide path. It is a simple, hands-off option, but check its fees and remember that two target-date funds for the same year can hold quite different mixes."],
  so:"Regular investing builds the habit. For a lump sum, invest it all or spread it over a set plan, then stick to the plan.",
  quiz:[{q:"You invest $100 every month. One month shares cost $20, the next $25. How many shares did you buy in total?",o:["9 shares","10 shares","8 shares","4.5 shares"],a:0,w:"$100 buys 5 at $20 and 4 at $25: 9 shares."},
   {q:"What does a target-date fund do as its target year gets closer?",o:["Gradually shifts from stocks towards bonds","Moves everything into crypto","Stays exactly the same","Closes automatically"],a:0,w:"That gradual shift is its glide path."},
   {q:"What have studies of past markets generally found about lump sums?",o:["Investing all at once came out ahead more often than spreading it out","Spreading it out always wins","Waiting for a crash always wins","It makes no difference ever"],a:0,w:"Markets rose more often than they fell, so time in the market usually helped."}]},
 "inv11-perf":{t:"Measuring performance: total return and benchmarks",min:6,body:[
  "To know how your investments are doing, use total return: the change in price plus any dividends or interest you received, compared with what you started with. If $10,000 grows to $10,800 and paid $200 in dividends, the total return is $1,000, or 10%. Looking at price alone would have said 8%.",
  "Reinvesting dividends means using them to buy more shares automatically. Over long periods, reinvested dividends make up a large part of the stock market\u2019s total return, because those extra shares also grow and pay dividends.",
  "A benchmark is a fair yardstick to compare against. A US stock fund might be compared with the S&P 500; a bond fund with a bond index. If your portfolio rose 10% but its benchmark rose 12%, you trailed it by 2 percentage points, even though you made money. Compare over years, not weeks, and compare like with like."],
  so:"Count everything you earned, not just price changes, and compare it with a fair benchmark over a long period.",
  quiz:[{q:"$5,000 grows to $5,300, and you also receive $100 in dividends. What is the total return?",o:["8%","6%","2%","5,400%"],a:0,w:"($300 + $100) \u00f7 $5,000 = 8%."},
   {q:"Your stock fund rose 7% while its benchmark rose 9%. How did it do?",o:["It trailed the benchmark by 2 percentage points","It beat the benchmark","It lost money","You cannot compare them"],a:0,w:"Making money is not the same as doing well compared with a fair yardstick."},
   {q:"What does reinvesting dividends do?",o:["Uses dividends to buy more shares, which can also grow","Pays dividends twice","Removes all fees","Guarantees higher prices"],a:0,w:"Reinvested dividends compound over time."}]},
 "inv11-rebal":{t:"Rebalancing, fees and taxes",min:7,body:[
  "Over time, markets push a portfolio away from its plan. If you chose 60% stocks and 40% bonds and stocks have a great year, you might end up at 66% stocks, taking more risk than you meant to. Rebalancing means bringing it back to target: selling some of what grew most, or simply sending new contributions to whatever is below target. Many people rebalance once a year, or whenever a part drifts more than about 5 percentage points.",
  "Fees and costs quietly reduce returns every year: fund expense ratios, account fees, advisory fees and trading costs. Because they compound, a 1% yearly fee can take a quarter or more of your final balance over 30 years. Check them at least once a year.",
  "Taxes matter in taxable accounts. In the United States, selling an investment for more than you paid creates a capital gain. Gains on investments held for more than a year are usually taxed at lower rates than gains on investments held for a year or less. Inside retirement accounts like IRAs and 401(k)s, rebalancing does not create a tax bill, which makes them a good place to do it. Tax rules are detailed and change, so check current rules or ask a qualified professional."],
  so:"Rebalance on a schedule, keep an eye on fees, and think about taxes before selling in a taxable account.",
  quiz:[{q:"Your plan is 70% stocks and 30% bonds. After a strong year you are at 78% stocks. What does rebalancing do?",o:["Moves money from stocks to bonds to get back to 70/30","Moves everything into stocks","Sells everything","Nothing: you should never change"],a:0,w:"Rebalancing restores the mix you chose."},
   {q:"Where can you usually rebalance without creating a tax bill?",o:["Inside a retirement account like an IRA or 401(k)","In a taxable account","Only on weekends","Nowhere"],a:0,w:"Trades inside tax-advantaged accounts are not taxed when made."},
   {q:"In the US, gains on investments held longer than a year are usually\u2026",o:["Taxed at lower rates than short-term gains","Taxed at higher rates","Never taxed","Taxed twice"],a:0,w:"Long-term capital gains rates are usually lower."}]},
 "inv11-review":{t:"When to reassess, and building a review habit",min:5,body:[
  "Checking your portfolio too often makes it hard to stay calm: on any given day, markets are close to a coin flip between up and down. Over years, the picture is much clearer. Many investors review their plan once or twice a year, and otherwise leave it alone.",
  "Good reasons to reassess are about you or the investment itself, not about the news. Your life has changed: a new job, a new goal, a baby, a move, a date that is getting close. Or the investment has changed: a fund raises its fees, changes its strategy or swaps its manager, or a company you own has a lasting problem with its business, not just a falling price.",
  "A short written checklist makes reviews quick and calm: check your goals and dates, your mix against target, your fees, whether money is sitting uninvested, your emergency fund, and your beneficiaries. Then decide whether any action is needed. Often the right answer is none."],
  so:"Review on a calendar, not on a feeling. Change the plan when your life or the investment changes, not when the headlines do.",
  quiz:[{q:"Which is a good reason to reassess your investments?",o:["Your goal date is now only two years away","The market fell 2% today","A friend bragged about a stock","A scary headline"],a:0,w:"Changes in your own life or goals are good reasons to review."},
   {q:"How often do many long-term investors review their plan?",o:["Once or twice a year","Every hour","Every time the news changes","Never, under any circumstances"],a:0,w:"Regular, infrequent reviews keep decisions calm."},
   {q:"A fund you own doubles its expense ratio. What should you do?",o:["Reassess whether it still fits, and compare alternatives","Ignore it: fees never matter","Buy more of it","Sell everything else"],a:0,w:"A change to the investment itself is a good reason to review."}]}
});
Object.assign(LABINFO,{
 "builder":{t:"Build a portfolio for Jamie",brief:"Jamie is 30, has an emergency fund, and is saving for retirement in 35 years. Jamie can handle ups and downs but wants to be well diversified. Drag investments into the portfolio, or use the Add buttons, then set how much goes into each.",goal:"Build a portfolio that meets all 5 of Jamie\u2019s rules."},
 "risk-levels":{t:"Conservative, moderate or aggressive?",brief:"Three common stock and bond mixes, with illustrative ranges of how they have tended to behave. Compare them, then match each one to a person.",goal:"Match all 3 people to a mix."},
 "concentrate":{t:"Spot concentration and overlap",brief:"Three made-up portfolios. Find the concentration risk, the hidden overlap and the best-diversified one.",goal:"Answer all 3 questions correctly."},
 "returns":{t:"Calculate portfolio returns",brief:"A year in the life of a made-up portfolio. Work out its price return, its total return and how it did against its benchmark.",goal:"Get all 3 numbers right."},
 "rebalance":{t:"Rebalance a portfolio",brief:"A portfolio built as 60% stocks and 40% bonds has drifted after a strong year for stocks. Move money to bring it back to target.",goal:"Get back to exactly 60/40."},
 "downturn":{t:"Live through a downturn",brief:"A simulated two years for a made-up $50,000 portfolio with $500 added each month. At five moments you decide what to do. The price path is synthetic, not real market data.",goal:"Reach the end of the two years."},
 "emotions":{t:"Plan or emotion?",brief:"Six things investors say. Decide whether each is a plan-based decision or an emotional one.",goal:"Sort all 6 statements."},
 "checklist":{t:"Build your review checklist",brief:"Choose what goes on your own portfolio review checklist and how often you will use it. It saves in this browser and you can download it.",goal:"Choose at least 5 useful items, no harmful ones, and a sensible schedule."}
});

/* ---------- Phase 2 round 6: Course 1 module 12 (capstone) ---------- */
Object.assign(LESSONS,{
 "inv12-plan":{t:"Writing your plan: goal, risk and account",min:6,body:[
  "An investment plan is a short document you write before you invest, and read again whenever you are tempted to change course. The first half answers three questions. What is the money for, how much do you need, and when? How much risk can you take? And which account will hold it?",
  "Risk has two sides. Risk tolerance is how much ups and downs you can live with emotionally without selling in a panic. Risk capacity is how much risk your situation can actually afford: how long until you need the money, whether you have an emergency fund, and how steady your income is. Someone may feel brave but have little capacity, for example if the money is needed in two years. A sensible plan uses whichever of the two is lower.",
  "Then choose the account that fits the goal and your situation: a workplace plan with a match, an IRA, an HSA, a taxable account, a custodial account for someone under 18, or simply a savings account for a short-term goal. Write down why, in a sentence."],
  so:"Goal first, then risk (the lower of tolerance and capacity), then the account. Write each answer down in plain words.",
  quiz:[{q:"Alex feels comfortable with big swings but needs the money for college in 18 months. What should the plan follow?",o:["Risk capacity, which is low because the money is needed soon","Risk tolerance, which is high","Whatever is rising fastest","Neither: plans do not need risk"],a:0,w:"Use the lower of tolerance and capacity. A short horizon limits capacity."},
   {q:"What is risk capacity?",o:["How much risk your situation can afford, based on time, savings and income","How brave you feel","The most money you could ever make","A type of account"],a:0,w:"Capacity is about your circumstances, not your feelings."},
   {q:"Why write the plan down before investing?",o:["So you have something calm to return to when markets are scary","Because brokers require it","To guarantee returns","So you never have to look at it again"],a:0,w:"A written plan protects you from decisions made in the heat of the moment."}]},
 "inv12-keep":{t:"Writing your plan: mix, habits and the hard days",min:6,body:[
  "The second half of the plan says what you will hold and how you will look after it. Choose an asset allocation that matches your risk level and explain why in a sentence or two, using what you have learned: diversification, time horizon, costs, overlap and international exposure.",
  "Then set your habits. How much will you contribute, and how often? Will it be automatic? When will you rebalance: once a year, when a part drifts more than about 5 percentage points, or both? Habits written in advance remove most of the day-to-day decisions where mistakes happen.",
  "Finally, write what you will do on the hard days. If your portfolio fell 30%, what would you do, and what would you remind yourself? When will you review the plan, and what would make you change it? Changes in your life or goals are good reasons. Scary headlines are not."],
  so:"A good plan decides the mix, the habits and the hard-day response in advance, so future you does not have to decide under pressure.",
  quiz:[{q:"Which is the best explanation of an allocation in a plan?",o:["80% stocks because my goal is 30 years away and I can sit through falls; a fifth of that is international to spread country risk","80% stocks because stocks went up last year","Whatever my friend has","No explanation needed"],a:0,w:"A good reason links the mix to the goal, the time horizon and diversification."},
   {q:"Which rebalancing rule is clear enough to follow?",o:["Every January, or sooner if any part drifts more than 5 points","Whenever I feel like it","When the news says so","Never look at it"],a:0,w:"A rule with a date or a threshold removes guesswork."},
   {q:"What belongs in the downturn part of a plan?",o:["What you will do and remind yourself if the portfolio falls a lot","A promise that it will never fall","A list of hot stocks","Nothing: downturns cannot be planned for"],a:0,w:"Deciding in advance makes the hard days easier."}]}
});
Object.assign(LABINFO,{
 "plan":{t:"Your Personal Investment Plan",brief:"Build a complete plan in six short sections. Use a real goal of your own or a made-up one: either is fine, and nothing here is advice. It saves in this browser as you go, and you can download it as a printable Personal Investment Plan and Portfolio Workbook.",goal:"Complete all 6 sections."},
 "final":{t:"Course 1 final assessment",brief:"Twenty questions drawn from every lesson in The Independent Investor. Answer each one; you will see the explanation straight away. Score 80% or more to pass. Each attempt draws a new set.",goal:"Score 80% or more."}
});

/* ---------- Course 2 round 1: The Strategic Trader, modules 1 and 2 ---------- */
Object.assign(LESSONS,{
 "tr1-styles":{t:"Investing versus trading",min:6,body:[
  "Investing and trading both involve buying and selling, but they are different jobs. An investor buys part-ownership of businesses or funds and holds for years, expecting to benefit from the economy and companies growing. A trader tries to profit from price movements over much shorter periods, and usually closes a position long before a business has had time to grow.",
  "Traders are often grouped by how long they hold. A day trader opens and closes every position within the same day, so nothing is held overnight. A swing trader holds for a few days to a few weeks, trying to catch one \u201cswing\u201d in price. A scalper holds for seconds to minutes, aiming for very small moves many times a day.",
  "Shorter holding periods mean more decisions, more costs and more pressure. A long-term investor can be wrong for a month and still be fine. A day trader can be wrong for five minutes and take a real loss. This course teaches one structured, rule-based way of trading, and treats knowing when not to trade as a skill."],
  so:"Investors own and wait; traders aim to profit from shorter price moves. The shorter the holding period, the more decisions, costs and pressure.",
  quiz:[{q:"Maya buys a share at 10 a.m. and sells it at 2 p.m. the same day. What style is this?",o:["Day trading","Long-term investing","Swing trading","Index investing"],a:0,w:"Opened and closed on the same day."},
   {q:"Which describes a swing trader?",o:["Holds for a few days to a few weeks to catch one price swing","Holds for decades","Holds for a few seconds","Never sells"],a:0,w:"Swing traders hold between a day trader and an investor."},
   {q:"Why does a shorter holding period usually mean more pressure?",o:["There are more decisions and costs, and less time to be wrong","Prices stop moving","Fees disappear","Losses are not possible"],a:0,w:"More decisions in less time leaves less room for error."}]},
 "tr1-longshort":{t:"Long, short, profit and loss",min:6,body:[
  "Going long means buying first and selling later. You profit if the price rises. Going short means selling first and buying back later. You profit if the price falls. With shares, a short seller borrows the shares through a broker to sell them; with futures, you can simply sell a contract and buy it back later.",
  "Profit and loss, often written P&L, is simply the difference between your entry and exit, multiplied by how much you traded. For a long: (exit \u2212 entry) \u00d7 quantity. For a short: (entry \u2212 exit) \u00d7 quantity. Then take away commissions and fees. Buy 10 shares at $50 and sell at $53: $30 before costs. Short 10 at $50 and buy back at $53: a $30 loss.",
  "Shorting has a special risk. When you buy, the most you can lose is what you paid, because a price cannot fall below zero. When you short, a price can keep rising, so the possible loss has no fixed ceiling. This is one reason every trade needs a planned exit, called a stop-loss, before it is placed."],
  so:"Long profits when price rises; short profits when price falls. P&L is the difference between entry and exit, times size, minus costs.",
  quiz:[{q:"You short 20 shares at $40 and buy them back at $37. What is your P&L before costs?",o:["+$60","\u2212$60","+$37","\u2212$3"],a:0,w:"(40 \u2212 37) \u00d7 20 = $60 profit."},
   {q:"You go long 5 shares at $100 and sell at $96. What is your P&L before costs?",o:["\u2212$20","+$20","\u2212$4","+$480"],a:0,w:"(96 \u2212 100) \u00d7 5 = \u2212$20."},
   {q:"Why can a short position lose more than you expected?",o:["A price can keep rising with no fixed ceiling","A price can fall below zero","Shorts never have fees","Shorting is always illegal"],a:0,w:"A long can at most go to zero; a short has no built-in limit."}]},
 "tr1-sessions":{t:"Trading sessions, volatility and liquidity",min:6,body:[
  "Markets do not move the same way all day. Trading activity follows the business day around the world, often grouped into three sessions: Asia (centred on Tokyo), London and New York. US stock exchanges are open for regular trading from 9:30 a.m. to 4:00 p.m. New York time (ET). Many futures markets trade nearly 24 hours a day from Sunday evening to Friday afternoon, with a short daily break.",
  "Volatility is how much and how fast a price moves. Liquidity is how easily you can buy or sell without moving the price much, which shows up as many buyers and sellers and a small gap, or spread, between the bid and ask. Both tend to be highest when big sessions are open, especially when London and New York overlap, and around the New York open at 9:30 a.m. ET.",
  "Busy periods can offer more opportunities and tighter spreads, but they also move faster. Quiet periods, like lunchtime in New York or late at night, often have thinner liquidity: prices can drift, jump unexpectedly or fill at worse prices. Part of a trading plan is deciding which hours you will trade, and which you will not."],
  so:"Activity follows the clock. The New York open and the London\u2013New York overlap tend to be busiest; quiet hours can be thin and unpredictable.",
  quiz:[{q:"What are regular US stock market hours?",o:["9:30 a.m. to 4:00 p.m. ET","24 hours a day","8:00 a.m. to noon ET","Noon to midnight ET"],a:0,w:"Regular trading runs 9:30 to 4:00 New York time."},
   {q:"What does high liquidity usually mean?",o:["Many buyers and sellers and a small spread","Prices never move","Only one buyer is available","Trading is closed"],a:0,w:"Liquid markets let you trade easily near the current price."},
   {q:"When do activity and volatility often peak for US markets?",o:["Around the New York open and the London\u2013New York overlap","At midnight on Saturday","During a holiday","At lunchtime"],a:0,w:"More participants are active at those times."}]},
 "tr1-reality":{t:"Leverage, margin and realistic expectations",min:7,body:[
  "Leverage means controlling a position worth much more than the cash you put up. With futures, a deposit called margin lets you control a contract worth many times that amount. This magnifies results both ways: a small move against you can wipe out a large share of the deposit. If losses eat into your margin too far, a broker can close your positions automatically. This is called liquidation.",
  "Studies of day traders in several countries have found that the large majority lose money over time, and only a small fraction earn steady profits. Common reasons include trading too often, trading too large, costs adding up, having no written rules, and emotional decisions after a loss.",
  "Realistic expectations protect you. Losing trades are normal even with good rules. No strategy wins every time, and anyone promising fast or guaranteed profits is a warning sign. In this course success means following a tested plan, sizing positions so a single loss is small, and stopping when your rules say stop. Everything here is simulated: no real money, brokers or accounts are involved, and opening a real futures account requires being an adult."],
  so:"Leverage magnifies gains and losses. Most day traders lose money. Good trading means small, planned risk and rules you follow, not big wins.",
  quiz:[{q:"What does leverage do to results?",o:["Magnifies both gains and losses","Only increases gains","Removes all risk","Guarantees a profit"],a:0,w:"Leverage cuts both ways."},
   {q:"What have studies of day traders generally found?",o:["The large majority lose money over time","Almost everyone profits","Day trading is risk-free","Profits are guaranteed after a month"],a:0,w:"Only a small fraction earn steady profits."},
   {q:"What is liquidation?",o:["A broker closing your positions because losses ate too far into your margin","A type of bonus","A guaranteed exit at your price","Adding more money to an account"],a:0,w:"It can lock in a large loss at a bad moment."}]},
 "tr2-instr":{t:"Stocks, futures and forex",min:6,body:[
  "Traders can trade many kinds of instruments. A stock is a share of one company. Forex is trading one currency against another, such as the euro against the US dollar. A futures contract is an agreement to buy or sell a set amount of something, such as a stock index, gold or oil, at a price agreed today, with settlement on a future date.",
  "Futures are standardised and traded on an exchange, such as the CME Group in Chicago. Every contract of the same kind has the same size and rules, so buyers and sellers can trade easily. Most traders never hold a contract until it settles: they close it first and keep only the gain or loss.",
  "Stock index futures follow an index rather than one company. For example, the E-mini S&P 500 future tracks the S&P 500, and the E-mini Nasdaq-100 tracks the Nasdaq-100. They trade nearly around the clock on weekdays, can be sold short as easily as bought, and use leverage. That combination is why they are popular with day traders, and why they need careful risk control."],
  so:"Stocks are company shares; forex is currency pairs; futures are standard exchange contracts on things like indexes and gold, traded with leverage.",
  quiz:[{q:"What is a futures contract?",o:["A standard agreement to buy or sell a set amount at today\u2019s price, settling on a future date","A share of one company","A savings account","A loan from a bank"],a:0,w:"Futures are standardised, exchange-traded contracts."},
   {q:"What does the E-mini S&P 500 future track?",o:["The S&P 500 index","The price of gold","The euro against the dollar","One company"],a:0,w:"Index futures follow an index."},
   {q:"What do most futures traders do before a contract settles?",o:["Close it and keep only the gain or loss","Take delivery of the goods","Always hold to expiry","Nothing"],a:0,w:"Most positions are closed before settlement."}]},
 "tr2-ticks":{t:"Contract specifications, ticks and points",min:7,body:[
  "Every futures contract has published specifications: what it tracks, how big it is, the smallest price step, trading hours and expiry dates. The smallest price step is called a tick. The amount of money one tick is worth for one contract is the tick value.",
  "For the E-mini S&P 500 (ES), the tick size is 0.25 index points and the tick value is $12.50. Four ticks make one full point, so one point is worth $50 per contract. If ES moves from 5,000.00 to 5,002.00, that is 2 points, or 8 ticks: $100 per contract.",
  "To work out P&L on futures: count the points (or ticks) the price moved in your favour or against you, multiply by the point (or tick) value, then by the number of contracts, and take away fees. Always check the official specifications from the exchange, because values differ from contract to contract."],
  so:"A tick is the smallest step; the tick value is what it is worth. P&L = points moved \u00d7 point value \u00d7 contracts, minus fees.",
  quiz:[{q:"ES has a tick size of 0.25 and a tick value of $12.50. What is one point worth?",o:["$50","$12.50","$25","$100"],a:0,w:"4 ticks \u00d7 $12.50 = $50."},
   {q:"You buy 1 ES at 5,010.00 and sell at 5,013.50. What is the P&L before fees?",o:["$175","$350","$43.75","$3.50"],a:0,w:"3.5 points \u00d7 $50 = $175."},
   {q:"How many ticks are in a move of 1.5 points on ES?",o:["6","1.5","15","4"],a:0,w:"1.5 \u00f7 0.25 = 6 ticks."}]},
 "tr2-micro":{t:"Micro and mini contracts",min:6,body:[
  "Many futures come in more than one size. The micro contracts are one tenth the size of the standard or E-mini contracts, so every tick is worth one tenth as much. That makes them far easier to size for small, practice-scale risk.",
  "The common pairs: the E-mini S&P 500 (ES) is $50 per point and the Micro E-mini S&P 500 (MES) is $5 per point. The E-mini Nasdaq-100 (NQ) is $20 per point and the Micro (MNQ) is $2 per point. Gold (GC) is 100 troy ounces, so $100 per $1 move; Micro Gold (MGC) is 10 ounces, so $10 per $1 move, with a tick of $0.10 worth $1.",
  "Smaller is not safer by magic: the percentage move is identical. Micros only let you match position size to a small risk budget. A 20-point move against one ES contract costs $1,000; on one MES contract it costs $100. If even one micro is too large for your stop and risk limit, the right answer is to skip the trade."],
  so:"Micros are one tenth of the mini. MES $5, ES $50, MNQ $2, NQ $20, MGC $10 and GC $100 per point. Pick the size that fits your risk.",
  quiz:[{q:"How much is a 10-point move worth on one MES contract?",o:["$50","$500","$5","$12.50"],a:0,w:"10 points \u00d7 $5 = $50."},
   {q:"What is one point worth on one NQ contract?",o:["$20","$2","$50","$5"],a:0,w:"NQ is $20 per point; MNQ is $2."},
   {q:"Your stop would risk $300 on one MNQ contract, but your limit is $100. What should you do?",o:["Skip the trade, or find a setup with a closer logical stop","Trade NQ instead","Remove the stop","Trade three contracts"],a:0,w:"If the smallest contract is too big, the trade does not fit."}]},
 "tr2-roll":{t:"Expiry, rollover, fees and liquidation risk",min:7,body:[
  "Futures expire. Stock index futures such as ES, MES, NQ and MNQ have quarterly contracts expiring in March, June, September and December. Each month has a letter code: H for March, M for June, U for September and Z for December, so \u201cESM6\u201d means ES expiring June 2026. Gold uses different months.",
  "As expiry gets close, most traders and most trading activity move to the next contract. This switch is called rolling over, and it usually happens about a week before expiry. Charts, prices and liquidity all shift to the new contract, so check you are looking at the active month.",
  "Every trade has costs: the broker\u2019s commission plus exchange and regulatory fees, charged per contract, each way. On micros these are a larger share of a small move. Leverage adds one more risk: if the market moves sharply against you, a broker may close your position automatically before it reaches your stop, or the price may jump past your stop. A stop-loss limits risk but cannot guarantee the exit price."],
  so:"Index futures expire quarterly (H, M, U, Z) and traders roll to the next month. Costs come out of every trade, and stops cannot guarantee a price.",
  quiz:[{q:"Which months do ES contracts expire?",o:["March, June, September and December","Every month","Only December","January and July"],a:0,w:"Quarterly: H, M, U, Z."},
   {q:"What does \u201crolling over\u201d mean in futures?",o:["Switching to the next contract month as expiry gets close","Adding money to a retirement account","Doubling your position","Reversing from long to short"],a:0,w:"Activity moves to the next month."},
   {q:"Why can a stop-loss not guarantee your exit price?",o:["Prices can jump past it in a fast market","Stops are not allowed on futures","Stops always fill better than planned","Brokers ignore stops"],a:0,w:"A gap or fast move can fill a stop at a worse price."}]}
});
Object.assign(LABINFO,{
 "tr-sort":{t:"Investing or trading?",brief:"Six situations. Decide whether each person is investing or trading, and which style.",goal:"Sort all 6 situations."},
 "tr-pnl":{t:"Calculate profit and loss",brief:"Four simulated trades, long and short. Work out each P&L after costs.",goal:"Get all 4 right."},
 "tr-ls":{t:"Long or short? Simulate it",brief:"A synthetic price chart moves one candle at a time. Open a long or a short, step forward, and close it to see how the same move helps one side and hurts the other.",goal:"Close one long and one short trade."},
 "tr-clock":{t:"Market-session clock",brief:"Move through a 24-hour day in New York time and see which sessions are open and how busy markets tend to be. Then answer three questions.",goal:"Answer all 3 questions."},
 "tr-instr":{t:"Match instruments to characteristics",brief:"Stocks, forex and futures each work differently. Match each description to the right instrument.",goal:"Match all 6."},
 "tr-tick":{t:"Tick and point calculator",brief:"Choose a contract and a price move to see ticks, points and dollars. Then solve three challenges.",goal:"Solve all 3 challenges."},
 "tr-micro":{t:"Micro versus mini",brief:"Move the same number of points on a micro and a mini contract and compare what it is worth.",goal:"Answer both questions."},
 "tr-fpnl":{t:"Simulated futures P&L",brief:"Three simulated futures trades. Work out each one\u2019s P&L, including fees, in dollars.",goal:"Get all 3 right."},
 "tr-limit":{t:"Which contracts fit my risk limit?",brief:"A simulated trader has a maximum risk per trade. For each setup, find the contracts where one contract fits within the limit.",goal:"Finish all 3 setups."}
});

/* ---------- Course 2 round 2: modules 3 and 4 ---------- */
Object.assign(LESSONS,{
 "tr3-form":{t:"How a candle forms",min:6,body:[
  "Day traders often watch short candles, such as 1-minute or 5-minute candles. Each one is a summary of every trade in that time. When a 5-minute candle starts, its open is fixed at the first price. As trades happen, the high stretches up and the low stretches down. The close is not known until the very last second of those 5 minutes.",
  "That is why a candle can change completely before it finishes. A candle that looks strongly bullish two minutes in can end with a long upper wick and a small body if sellers push the price back down. Traders call a finished candle closed. Until then, it is still forming.",
  "OHLC stands for open, high, low and close. The body runs between the open and close; the wicks reach the high and low. In this course, hollow candles closed higher than they opened and solid red candles closed lower. Many rules in this course depend on where a candle closes, not on where it briefly reached."],
  so:"A candle is not finished until it closes. Until then, its body and wicks can still change completely.",
  quiz:[{q:"A 5-minute candle is 3 minutes old and looks strongly bullish. What do you know for sure?",o:["Only its open so far: its close is not fixed yet","It will close bullish","It will close at its high","It has finished forming"],a:0,w:"The close is only known when the 5 minutes end."},
   {q:"What does OHLC stand for?",o:["Open, high, low, close","Order, hold, limit, cancel","Open, hold, long, close","Only high and low count"],a:0,w:"The four prices every candle shows."},
   {q:"Why do many trading rules use the close, not the wick?",o:["The close is where buyers and sellers finally agreed for that period","Wicks are always wrong","The close is always the highest price","Closes never change"],a:0,w:"A wick shows a price that was reached but not held."}]},
 "tr3-moves":{t:"Momentum, rejection and indecision",min:6,body:[
  "Momentum candles have large bodies and small wicks. The price moved strongly in one direction and closed near the end of that move. Several momentum candles in a row show one side clearly in control for now.",
  "Rejection candles have a long wick and a small body. A long lower wick means sellers pushed the price down, but buyers pushed it back up before the close: the lower prices were rejected. A long upper wick shows higher prices being rejected. Rejection matters most when it happens at an important level.",
  "Indecision candles have small bodies with wicks on both sides, sometimes called dojis when the open and close are almost equal. Neither buyers nor sellers won that period. An indecision candle on its own predicts nothing: it simply says the balance is even for now."],
  so:"Big body, small wicks: momentum. Long wick, small body: rejection. Small body, wicks both sides: indecision.",
  quiz:[{q:"A candle has a long lower wick and a small body near its high. What does it suggest?",o:["Lower prices were rejected: buyers pushed back before the close","Strong selling momentum","Nothing traded","The market closed"],a:0,w:"The long lower wick is where sellers tried and failed."},
   {q:"Which describes a momentum candle?",o:["Large body, small wicks, closing near its high or low","Tiny body, long wicks on both sides","No body at all","Only a wick"],a:0,w:"The price moved strongly and held most of the move."},
   {q:"What does one indecision candle tell you on its own?",o:["Buyers and sellers were balanced for that period, and nothing more","The price will reverse","The price will rise","You should trade immediately"],a:0,w:"It predicts nothing on its own."}]},
 "tr3-break":{t:"Consolidation, breakouts and closes versus wicks",min:6,body:[
  "Consolidation is a period where the price moves sideways in a fairly tight area, with small candles overlapping each other. Buyers and sellers are roughly balanced. Consolidations often end with a breakout: price moves out of the area with force.",
  "A breakout candle usually has a large body that closes clearly beyond the edge of the consolidation, often with more volume than the candles before it. That close beyond the level is the evidence. A candle whose wick pokes through the level but whose body closes back inside has not broken out: buyers or sellers tested the level and it held.",
  "This difference, a close beyond the level versus a wick through it, is one of the most important habits in this course. Acting on wicks means acting on moves that have not been confirmed. Waiting for the close means sometimes entering a little later, in exchange for fewer false signals."],
  so:"Consolidation is sideways balance. A breakout needs a close beyond the edge; a wick that pokes through and returns is just a test.",
  quiz:[{q:"The top of a consolidation is $50.00. A candle reaches $50.40 but closes at $49.90. What happened?",o:["The level was tested and held: no confirmed breakout","A confirmed breakout","A new trend began","The consolidation got bigger"],a:0,w:"The wick went through, but the close came back inside."},
   {q:"What usually confirms a breakout?",o:["A candle closing clearly beyond the level, often with more volume","A wick touching the level","A small indecision candle","A news headline"],a:0,w:"The close is the evidence."},
   {q:"What is the trade-off of waiting for a candle to close?",o:["A slightly later entry, but fewer false signals","No trade-off","Guaranteed profits","More false signals"],a:0,w:"Confirmation costs a little time."}]},
 "tr3-context":{t:"Why candles need context",min:5,body:[
  "The same candle can mean different things in different places. A long lower wick in the middle of a quiet range may mean very little. The same wick at a key support level, after a long fall, tells a more interesting story.",
  "Context means asking: where is this candle? Is it at an important level, such as the opening range high, the previous day\u2019s high or a clear support area? What has the market been doing: trending, ranging, or moving fast after news? What time is it: the busy open or the quiet lunch hour?",
  "No single candle pattern works reliably on its own. Patterns with names, such as hammers or engulfing candles, are just shapes. Professional traders use candles as one piece of evidence inside a plan, alongside levels, structure and risk rules. Predicting the next candle is guesswork; reacting to what has closed, at a level you planned for, is a process."],
  so:"Read the candle, then read where it is. A pattern means little without a level, a trend and a plan.",
  quiz:[{q:"When does a rejection candle tend to matter more?",o:["When it forms at a key level you planned for","Whenever it appears anywhere","Only at lunchtime","Never"],a:0,w:"Location gives the candle meaning."},
   {q:"Which question is part of reading context?",o:["Is the market trending or ranging right now?","What colour do I like?","What did a friend predict?","Is it Friday?"],a:0,w:"Structure is part of context."},
   {q:"What is the most reliable way to use candle patterns?",o:["As one piece of evidence inside a written plan","As guaranteed signals on their own","To predict every next candle","Not at all, ever"],a:0,w:"Patterns are evidence, not promises."}]},
 "tr4-swings":{t:"Swing highs and swing lows",min:6,body:[
  "Prices rarely move in straight lines. They move in waves: up, pull back, up again. The peak of each wave is a swing high, a point with lower prices on both sides. The bottom of each dip is a swing low, a point with higher prices on both sides.",
  "Comparing each swing with the one before it tells you the structure. A higher high (HH) is a swing high above the previous swing high. A higher low (HL) is a swing low above the previous swing low. A lower high (LH) and a lower low (LL) are the opposite.",
  "Higher highs and higher lows together describe an uptrend: buyers keep pushing to new highs and stepping in sooner on each dip. Lower highs and lower lows describe a downtrend. Labelling swings is simply a careful way of answering \u201cwho is in control?\u201d"],
  so:"Swing highs are peaks; swing lows are dips. HH and HL mean an uptrend; LH and LL mean a downtrend.",
  quiz:[{q:"The last swing high was $105. The new swing high is $108. What is it?",o:["A higher high (HH)","A lower high (LH)","A lower low (LL)","A higher low (HL)"],a:0,w:"Above the previous swing high."},
   {q:"The last swing low was $98. The new swing low is $96. What is it?",o:["A lower low (LL)","A higher low (HL)","A higher high (HH)","A lower high (LH)"],a:0,w:"Below the previous swing low."},
   {q:"Which combination describes an uptrend?",o:["Higher highs and higher lows","Lower highs and lower lows","Higher highs and lower lows","No swings at all"],a:0,w:"Both peaks and dips step up."}]},
 "tr4-trend":{t:"Trending and ranging markets",min:5,body:[
  "A trending market makes a clear sequence of higher highs and higher lows (an uptrend) or lower highs and lower lows (a downtrend). Pullbacks happen, but each one ends before undoing the trend\u2019s last swing.",
  "A ranging market moves sideways between a roughly flat ceiling and floor. Highs are at about the same level; lows are at about the same level. Many markets spend a large share of their time ranging rather than trending.",
  "Knowing which one you are in changes what makes sense. Breakout strategies tend to struggle in tight, choppy ranges, where price keeps poking out of the area and coming back. Part of a good plan is recognising choppy conditions and choosing not to trade them."],
  so:"Trends step up or down; ranges go sideways between a ceiling and a floor. Breakout rules work best when the market is not chopping sideways.",
  quiz:[{q:"Highs at $50.10, $50.00 and $50.05; lows at $49.00, $49.10 and $48.95. What is this?",o:["A range","An uptrend","A downtrend","A breakout"],a:0,w:"Flat ceiling and flat floor."},
   {q:"In an uptrend, what does a healthy pullback do?",o:["Ends above the previous swing low","Falls below every previous low","Never happens","Always reverses the trend"],a:0,w:"Higher lows keep the trend intact."},
   {q:"Why might a breakout trader avoid a tight, choppy range?",o:["Price often pokes out of the area and comes back, causing false signals","Ranges never move","Ranges are illegal to trade","Breakouts always work in ranges"],a:0,w:"Choppy conditions produce false breakouts."}]},
 "tr4-bos":{t:"Breaks of structure and changes of character",min:7,body:[
  "In an uptrend, each new higher high breaks above the previous swing high. Traders call a close beyond the previous swing in the direction of the trend a break of structure (BOS). It is evidence that the trend is continuing.",
  "A change of character (CHoCH) is the first sign the trend may be changing. In an uptrend, it is the first close below the most recent higher low: buyers failed to defend the dip that kept the trend going. In a downtrend, it is the first close above the most recent lower high.",
  "A CHoCH is a warning, not a guarantee. Sometimes price breaks a level briefly and the old trend carries on. That is why traders look for the close beyond the swing, not just a wick, and wait for more structure to form, such as a lower high after the break, before treating the trend as changed."],
  so:"BOS: a close beyond the last swing in the trend\u2019s direction (trend continuing). CHoCH: the first close beyond the last swing the other way (trend may be changing).",
  quiz:[{q:"In an uptrend, price closes above the last swing high. What is that?",o:["A break of structure (BOS)","A change of character (CHoCH)","A range","An indecision candle"],a:0,w:"A break in the direction of the trend."},
   {q:"In an uptrend, price closes below the most recent higher low. What is that?",o:["A change of character (CHoCH)","A break of structure in the trend\u2019s direction","A higher high","Nothing important"],a:0,w:"The first sign the uptrend may be failing."},
   {q:"After a CHoCH, what is a sensible next step?",o:["Wait for more structure, such as a lower high, before treating the trend as changed","Assume the new trend is certain","Double the position size","Ignore all closes"],a:0,w:"A CHoCH is a warning, not a promise."}]},
 "tr4-sr":{t:"Support, resistance and real breaks",min:6,body:[
  "Support is a price area where buying has tended to stop falls; resistance is an area where selling has tended to stop rises. In structure terms, old swing lows and swing highs often become support and resistance, because many traders remember them.",
  "Levels are areas, not exact prices. Price often pokes slightly beyond a level before turning back. When a level breaks for real, it often swaps roles: old resistance can act as support when price comes back to test it from above. This is called a retest.",
  "To separate a real break from noise, look for a candle body closing beyond the level, ideally with strong momentum, and then for the level to hold on a retest. A wick through the level that closes back inside, or a close that is quickly reversed, is noise until proven otherwise."],
  so:"Old swings become support and resistance. A real break closes beyond the level and holds on a retest; a wick through is usually noise.",
  quiz:[{q:"Price breaks above resistance at $40, then dips back to $40 and bounces. What is that?",o:["A retest: old resistance acting as support","A failed breakout","A change of character","A gap"],a:0,w:"Levels often swap roles after a real break."},
   {q:"Which is the strongest evidence of a real break?",o:["A strong candle body closing beyond the level, then the level holding on a retest","A wick poking through","A small indecision candle near the level","A prediction on social media"],a:0,w:"Close beyond, then hold."},
   {q:"Why are levels treated as areas, not exact prices?",o:["Price often pokes slightly past a level before turning","Prices never reach levels","Levels move every second","Exchanges set them"],a:0,w:"Small overshoots are normal."}]}
});
Object.assign(LABINFO,{
 "tr-form":{t:"Which candle did that make?",brief:"Read how the price moved during one 5-minute period, then choose the candle it formed.",goal:"Match all 4."},
 "tr-read":{t:"Momentum, rejection or indecision?",brief:"Six candles, each shown with where it formed. Decide what each one shows.",goal:"Read all 6 candles."},
 "tr-predict":{t:"Predict, then reveal",brief:"Six synthetic charts. Guess whether the next ten candles will end higher or lower, then reveal what happened. Keep score.",goal:"Make all 6 predictions."},
 "tr-label":{t:"Label market structure",brief:"A synthetic price path with numbered swing points. Label each one as a higher high, higher low, lower high or lower low.",goal:"Label all 6 points."},
 "tr-connect":{t:"Connect the swing points",brief:"Select every swing high on the chart, then every swing low. The app joins them to show the trend\u2019s structure. Works by tapping, clicking or using Tab and Enter.",goal:"Find all the swing highs and swing lows."},
 "tr-bos":{t:"Find the break of structure",brief:"A synthetic uptrend that changes. Use the lettered points to find the break of structure and the change of character.",goal:"Answer all 3 questions."},
 "tr-class":{t:"Trending or ranging?",brief:"Four synthetic charts. Classify each as an uptrend, a downtrend or a range.",goal:"Classify all 4 charts."},
 "tr-noise":{t:"Real break or noise?",brief:"Four close-ups of price meeting a level. Decide whether each is a confirmed break or just noise.",goal:"Judge all 4."}
});

/* ---------- Course 2 round 3: modules 5 and 6 (opening range and ORB entries) ---------- */
Object.assign(LESSONS,{
 "tr5-what":{t:"What an opening range is",min:6,body:[
  "An opening range is the high and low price reached in a set period right after a market opens. This course studies the New York session, when the US stock market opens at 9:30 a.m. ET, and uses the first 15 minutes: 9:30 to 9:45 a.m.",
  "Market opens attract attention because a lot happens at once. Orders that built up overnight are filled, big institutions adjust positions, and news from before the open is priced in. Volume and volatility are usually much higher in the first hour than at midday.",
  "The opening range gives traders two clear reference prices for the rest of the morning. If price later closes above the top of the range, buyers have pushed beyond everything the busy open could reach. If it closes below the bottom, sellers have. The Opening Range Breakout (ORB) model is built around that idea. It is one structured approach, not a guaranteed edge."],
  so:"The opening range is the high and low of the first 15 minutes after 9:30 a.m. ET. It gives two reference prices for the rest of the morning.",
  quiz:[{q:"Which period does this course use for the opening range?",o:["9:30 to 9:45 a.m. ET","8:00 to 9:00 a.m. ET","The whole day","The last 15 minutes"],a:0,w:"The first 15 minutes of the New York session."},
   {q:"Why does the market open attract attention?",o:["Overnight orders, institutions and news all meet at once, so volume is high","Prices are fixed at the open","Nobody trades then","It is the quietest time of day"],a:0,w:"The open is usually the busiest part of the day."},
   {q:"What does a close above the opening range high suggest?",o:["Buyers pushed beyond everything the open reached","A guaranteed rise for the rest of the day","The market is closed","Nothing at all"],a:0,w:"It is evidence, not a promise."}]},
 "tr5-levels":{t:"ORH, ORL and the midpoint",min:6,body:[
  "On a 5-minute chart, the opening range is made by three candles: the ones starting at 9:30, 9:35 and 9:40 a.m. The range is complete when the 9:40 candle closes at 9:45. Before that, the high or low can still change.",
  "The opening range high (ORH) is the highest price any of those three candles reached, including wicks. The opening range low (ORL) is the lowest price, including wicks. The range size is ORH minus ORL, in points.",
  "The midpoint is halfway between them: (ORH + ORL) \u00f7 2. Some traders use it as a reference for stops or to judge whether a breakout is losing strength. Mark all three levels on your chart at 9:45 and leave them fixed for the morning."],
  so:"Use the three 5-minute candles from 9:30 to 9:45. ORH is their highest high, ORL their lowest low, and the midpoint is halfway between.",
  quiz:[{q:"The three opening candles have highs of 5,004.50, 5,006.00 and 5,003.75. What is the ORH?",o:["5,006.00","5,004.50","5,003.75","5,014.25"],a:0,w:"The highest high, including wicks."},
   {q:"ORH is 5,106.00 and ORL is 5,098.00. What is the midpoint?",o:["5,102.00","5,104.00","5,100.00","8.00"],a:0,w:"(5,106 + 5,098) \u00f7 2 = 5,102."},
   {q:"When is the 15-minute opening range complete?",o:["When the 9:40 candle closes at 9:45","At 9:30","At 9:35","At noon"],a:0,w:"Until 9:45 the high or low can still change."}]},
 "tr5-breaks":{t:"Breakouts, retests and failed breakouts",min:7,body:[
  "A breakout, in this model, is a 5-minute candle that closes beyond the opening range: above ORH for a possible long, or below ORL for a possible short. A wick that pokes through and closes back inside is not a breakout.",
  "After a breakout, price often comes back to test the level it broke. If price returns to ORH, does not close back inside the range, and turns up again, the old ceiling is acting as a floor. That is a retest that held.",
  "A failed breakout is a close beyond the range followed by a close back inside it. Failed breakouts are common, especially on choppy days and when the range is very narrow. Some days have failed breakouts in both directions and no valid trade at all."],
  so:"A breakout is a close beyond ORH or ORL. A retest that holds supports it; a close back inside means it failed.",
  quiz:[{q:"ORH is 5,006. A candle reaches 5,007.50 but closes at 5,005.25. What is it?",o:["Not a breakout: only the wick crossed","A confirmed breakout","A failed breakout short","A retest that held"],a:0,w:"The close stayed inside the range."},
   {q:"A candle closes at 5,105 above an ORH of 5,104. The next candle closes at 5,103. What happened?",o:["A failed breakout","A confirmed retest","A short signal","The range got bigger"],a:0,w:"A close back inside the range."},
   {q:"What makes a retest one that held?",o:["Price returns to the broken level without closing back inside, then turns away","Price closes deep inside the range","Price never returns","Any wick touch"],a:0,w:"The level keeps holding from the other side."}]},
 "tr5-expand":{t:"Range size, expansion and other durations",min:6,body:[
  "Opening ranges vary a lot from day to day. Busy days, often after big news, can produce wide ranges; quiet days produce narrow ones. Range size matters because it affects how far a stop might need to be, and so how large a position your risk limit allows.",
  "Range expansion means price moving well beyond the opening range after a breakout. A day that expands can move several times the range size. Many days do not expand at all and spend the morning inside or around the range.",
  "Some traders use 5-minute, 30-minute or 60-minute opening ranges instead of 15. Each behaves differently, so each must be tested separately on its own, over many days, before being trusted. This course uses 15 minutes throughout so you can learn one version properly."],
  so:"Range size changes daily and affects stop distance and size. Other durations exist, but each needs its own testing.",
  quiz:[{q:"Why does the size of the opening range matter?",o:["It affects stop distance and how large a position your risk limit allows","It sets the day\u2019s closing price","It never matters","It decides your broker\u2019s fees"],a:0,w:"A wide range can mean a wide stop."},
   {q:"What is range expansion?",o:["Price moving well beyond the opening range after a breakout","The range getting wider before 9:45","A type of order","A failed breakout"],a:0,w:"Some days expand a lot; many do not."},
   {q:"Can you assume a 30-minute range works the same as a 15-minute one?",o:["No: each duration must be tested separately","Yes, always","Only on Fridays","Only for gold"],a:0,w:"Different durations behave differently."}]},
 "tr6-wait":{t:"Waiting for the range, and choosing a direction",min:6,body:[
  "The first rule of the ORB model is patience. No trade is taken until the opening range is complete at 9:45. Entering at 9:40 because price looks strong means trading a range that does not exist yet.",
  "Direction comes from the breakout, not from a guess. A close above ORH opens the possibility of a long; a close below ORL opens the possibility of a short. Until one of those happens, the plan says wait. You do not need an opinion about which way the market will go.",
  "Premature entries are the most common mistake: entering before 9:45, entering while a candle is still forming, or entering on the first push before the plan\u2019s conditions are met. Each feels like getting in early. In practice, each means trading without the evidence the plan requires."],
  so:"No trades before 9:45. Let a close beyond the range choose the direction. Entering early means trading without evidence.",
  quiz:[{q:"At 9:41 price surges above the 9:30 high. What does the plan say?",o:["Wait: the opening range is not complete until 9:45","Buy now","Sell now","Double the size"],a:0,w:"The range is still forming."},
   {q:"What decides the direction of an ORB trade?",o:["Which side of the range a candle closes beyond","A prediction made before the open","A news headline","The colour of the first candle"],a:0,w:"The breakout chooses the direction."},
   {q:"A candle is pushing above ORH with 2 minutes left before it closes. What should you do?",o:["Wait for it to close","Enter now before it closes","Move the range","Cancel the plan"],a:0,w:"An unclosed candle is not confirmation."}]},
 "tr6-confirm":{t:"Breakout entries and breakout-and-retest entries",min:7,body:[
  "There are two common ways to enter. A breakout entry buys (or sells short) at the close of the first candle that closes beyond the range. It never misses a strong move, but it often enters far from the level, needs a wider stop, and is caught by more failed breakouts.",
  "A breakout-and-retest entry waits for three things in order: a close beyond the range, a pullback to the broken level that does not close back inside, and then a confirmation candle that closes away from the level in the breakout direction. You enter at the close of that confirmation candle.",
  "The retest version usually gives a closer stop and filters out some failed breakouts, but it misses days when price breaks out and never comes back. Neither is \u201cbetter\u201d in general. This course practises the breakout-and-retest version, and Module 11 shows how to test both."],
  so:"Breakout entry: enter on the first close beyond the range. Breakout-and-retest: wait for a close beyond, a retest that holds, and a confirmation close.",
  quiz:[{q:"In the breakout-and-retest model, when do you enter?",o:["At the close of the confirmation candle after the retest holds","At the first touch of ORH","At 9:30","When the breakout candle is still forming"],a:0,w:"Three steps, in order."},
   {q:"What is a common advantage of waiting for a retest?",o:["A closer stop and fewer failed breakouts","It never misses a move","It guarantees profit","No stop is needed"],a:0,w:"The trade-off is missing some moves."},
   {q:"What is a common cost of waiting for a retest?",o:["Missing days when price breaks out and never comes back","Higher fees","Trading before 9:45","Using a wider stop"],a:0,w:"Some breakouts never retest."}]},
 "tr6-place":{t:"Placing the entry, stop and target",min:7,body:[
  "In this course\u2019s example plan, a long entry is at the close of the confirmation candle. The stop goes one tick below the lowest low of the retest, which is the point that would prove the retest failed. For a short, the stop goes one tick above the highest high of the retest.",
  "Risk, in points, is the distance from entry to stop. If the entry is 5,009.50 and the stop is 5,006.00, the risk is 3.50 points. One R means one unit of that risk. A target of 2R is twice the risk away from entry: 5,009.50 + 7.00 = 5,016.50.",
  "Write all three prices down before entering, and size the position so that hitting the stop loses no more than your risk limit (Module 8). This is an example rule set for learning. A real plan must be tested, and even tested plans lose often."],
  so:"Stop: one tick beyond the retest. Risk = entry to stop. Target = entry plus (or minus) 2 \u00d7 risk. Write them down first.",
  quiz:[{q:"Long entry at 5,009.50, stop at 5,006.00. What is the 2R target?",o:["5,016.50","5,013.00","5,012.50","5,019.00"],a:0,w:"Risk is 3.50, so 2R is 7.00 above entry."},
   {q:"For a short, where does this plan put the stop?",o:["One tick above the highest high of the retest","At the opening range low","Far below the entry","No stop is needed"],a:0,w:"That is the price that would prove the retest failed."},
   {q:"Short entry at 5,191.25, stop at 5,196.00. What is the risk in points?",o:["4.75","5.25","191.25","2.00"],a:0,w:"5,196.00 \u2212 5,191.25 = 4.75."}]},
 "tr6-invalid":{t:"Invalid setups",min:5,body:[
  "Knowing when a setup does not count is as important as knowing when it does. In this model, there is no trade if: the opening range is not complete; the breakout was only a wick; the breakout closed back inside the range before a confirmation; or the confirmation candle closed against the breakout direction.",
  "There is also no trade if the setup is fine but the situation is not: the stop needed is too large for even one micro contract within your risk limit, major economic news is due in the next few minutes, the plan\u2019s cut-off time for new trades has passed (this course uses 11:00 a.m.), or you have already hit your daily loss limit.",
  "Finally, chasing is invalid: if the confirmation candle closed and you missed it, the setup has passed. Entering later, far from the planned price, means a different stop and a different trade from the one you planned. A missed trade costs nothing. A chased trade often does."],
  so:"No trade without the full sequence, a stop that fits your risk, a calm news window and time left. Missing a trade is fine; chasing is not.",
  quiz:[{q:"The setup is perfect, but even one micro contract would risk more than your limit. What do you do?",o:["Skip the trade","Trade anyway","Remove the stop","Use a bigger contract"],a:0,w:"If the smallest size does not fit, there is no trade."},
   {q:"You missed the confirmation close and price has moved 12 points further. What now?",o:["Let it go: chasing is not the planned trade","Enter immediately","Enter double size","Move your stop closer to make it fit"],a:0,w:"A missed trade costs nothing."},
   {q:"Which of these makes a setup invalid?",o:["The breakout closed back inside the range before confirmation","The range completed at 9:45","The confirmation candle closed in the breakout direction","Your stop fits your risk limit"],a:0,w:"That is a failed breakout."}]}
});
Object.assign(LABINFO,{
 "or-first":{t:"Find the opening range candles",brief:"A synthetic 5-minute chart of a New York morning. Select the candles that make up the 9:30 to 9:45 a.m. opening range.",goal:"Select the right 3 candles."},
 "or-draw":{t:"Draw the ORH and ORL",brief:"Move the two lines to the opening range high and low. Use the candle prices in the readout below the chart.",goal:"Place both lines exactly."},
 "or-label":{t:"Label the opening-range levels",brief:"Three unlabelled lines on a synthetic chart. Name each one, then work out the range size and midpoint.",goal:"Label all 3 lines and get both numbers right."},
 "or-valid":{t:"Valid or invalid breakout?",brief:"Four marked candles on synthetic charts. Decide whether each one is a valid breakout close, and if not, why not.",goal:"Judge all 4 candles."},
 "or-wick":{t:"Wick break or close break?",brief:"Five close-ups of candles meeting the opening range high or low. Decide which ones closed beyond it.",goal:"Judge all 5."},
 "or-days":{t:"Compare opening ranges across days",brief:"Five synthetic mornings with very different opening ranges. Compare them and decide what the comparison does and does not tell you.",goal:"Answer all 4 questions."},
 "orb-steps":{t:"Put the entry steps in order",brief:"Six steps of the breakout-and-retest entry, shuffled. Move them into the right order with the Up and Down buttons.",goal:"Get all 6 steps in order."},
 "orb-pick":{t:"Find the valid entry",brief:"Synthetic mornings with lettered candles. Find the valid entry under each set of rules, or decide there is none.",goal:"Answer all 4 questions."},
 "orb-mark":{t:"Mark the entry, stop and target",brief:"A completed long setup. Work out the entry, the stop, the risk and the 2R target from the candle prices, and see them drawn on the chart.",goal:"Get all 4 numbers right."},
 "orb-early":{t:"Premature or rules met?",brief:"Six moments from a trader\u2019s morning. Decide whether each entry follows the plan or jumps ahead of it.",goal:"Judge all 6."},
 "orb-compare":{t:"Breakout-only versus breakout-and-retest",brief:"The same four synthetic mornings traded with both entry styles. Compare the results, and what they can and cannot prove.",goal:"Answer all 3 questions."},
 "orb-replay":{t:"Replay three mornings, one candle at a time",brief:"Three synthetic mornings. After each 5-minute candle closes, choose Wait, Enter long or Enter short. You are graded on following the breakout-and-retest rules, not on profit.",goal:"Finish all 3 mornings."}
});

/* ---------- Course 2 round 4: modules 7 and 8 ---------- */
Object.assign(LESSONS,{
 "tr7-conf":{t:"Confluence, bias and the bigger picture",min:6,body:[
  "A confluence is a separate piece of evidence that points the same way as your setup. If an ORB long forms while the higher-timeframe trend is up and price is above an important average, several independent clues agree. A setup with agreeing evidence is often called clean.",
  "Directional bias is the side you lean towards before a setup forms, based on that bigger picture. A trader might note before the open that the daily and hourly charts are making higher highs and higher lows, so longs line up with the trend and shorts go against it. Bias is a filter, not a trade: you still wait for the setup\u2019s rules.",
  "Higher-timeframe trend means the structure on a longer chart, such as the 1-hour or daily chart, from Module 4. A 5-minute breakout in the same direction as the 1-hour trend has the bigger flow behind it. A breakout against it is working uphill."],
  so:"Confluences are extra, independent evidence that agrees with the setup. Bias from the bigger trend filters which setups you take; it never replaces the rules.",
  quiz:[{q:"What is a confluence?",o:["A separate piece of evidence that agrees with the setup","A guaranteed signal","A type of order","The opening range midpoint"],a:0,w:"More agreeing evidence, not certainty."},
   {q:"The 1-hour chart is making lower highs and lower lows. An ORB long forms. What does the bigger picture say?",o:["The long is against the higher-timeframe trend","The long is with the trend","Nothing: timeframes never matter","Shorts are banned"],a:0,w:"It is working uphill against the bigger structure."},
   {q:"What is directional bias for?",o:["Filtering which setups you take","Entering before the range completes","Skipping your stop","Predicting exact prices"],a:0,w:"A filter, not a trade."}]},
 "tr7-ind":{t:"The 200 EMA, VWAP and volume",min:7,body:[
  "An exponential moving average (EMA) is an average of recent closing prices that gives more weight to the newest ones. The 200 EMA on an intraday chart is a slow line many traders watch: price above it suggests buyers have had the upper hand over a long stretch, and below it suggests sellers have.",
  "VWAP stands for volume-weighted average price. It starts fresh at the open each day and shows the average price paid so far, weighted by how much traded at each price. Many large traders use it as a benchmark, so price holding above VWAP supports longs and below it supports shorts.",
  "Volume is how many contracts traded in each candle. A breakout candle with clearly higher volume than recent candles shows more participation behind the move. A breakout on very low volume has less behind it. None of these three tools is a signal on its own; each is one more clue for or against a setup."],
  so:"Above the 200 EMA and VWAP supports longs; below supports shorts. Higher volume on the breakout shows participation. All three are clues, not signals.",
  quiz:[{q:"What does VWAP show?",o:["The average price paid so far today, weighted by volume","Yesterday\u2019s closing price","The highest price of the week","A guaranteed target"],a:0,w:"It resets at each open."},
   {q:"An ORB long forms with price below VWAP and below the 200 EMA. What do these tools say?",o:["They disagree with the long","They confirm the long","They are always ignored","They mean a guaranteed short"],a:0,w:"Both point the other way."},
   {q:"What does clearly higher volume on a breakout candle suggest?",o:["More participation behind the move","The breakout will fail","Nothing traded","The market is closed"],a:0,w:"More traders took part."}]},
 "tr7-levels":{t:"Yesterday\u2019s levels, overnight levels and gaps",min:6,body:[
  "Some of the most-watched levels were set before today\u2019s open. The previous day\u2019s high and low (PDH and PDL) and the overnight high and low (the range futures traded between yesterday\u2019s close and today\u2019s 9:30 open) are levels many traders mark every morning.",
  "These levels matter for room. If an ORB long triggers just below the previous day\u2019s high, price may stall there before reaching your target. A setup with a major level sitting between the entry and the target is trapped. A setup whose path to the target is clear has room.",
  "An opening gap is when the market opens well above or below the previous close. Gaps show that news or orders arrived while the main session was closed. Price sometimes moves back towards the previous close (\u201cfilling\u201d the gap) and sometimes runs further. Basic supply and demand zones are simply areas where price previously turned sharply, suggesting sellers (supply) or buyers (demand) were waiting there."],
  so:"Mark yesterday\u2019s and overnight highs and lows. Check there is room between your entry and your target, and note any opening gap.",
  quiz:[{q:"A long entry is at 5,009.50, the target is 5,016.50, and the previous day\u2019s high is 5,011.00. What is the concern?",o:["A major level sits between entry and target, so price may stall","There is no concern","The stop is too close","The range is not complete"],a:0,w:"The setup is trapped below PDH."},
   {q:"What is the overnight range for index futures?",o:["Where they traded between yesterday\u2019s close and today\u2019s 9:30 open","The 9:30 to 9:45 range","Last week\u2019s range","The midpoint"],a:0,w:"Futures trade nearly around the clock."},
   {q:"What is an opening gap?",o:["Opening well above or below the previous close","A missing candle on the chart","A type of stop","The lunch break"],a:0,w:"News or orders arrived while the main session was closed."}]},
 "tr7-filter":{t:"News, conflicting signals and indicator overload",min:6,body:[
  "Scheduled economic news, such as the jobs report, inflation (CPI) or a central bank decision, can move prices sharply in seconds. Spreads widen and stops can fill far from their price. Many plans simply avoid opening trades in the minutes before and after major releases. Check an economic calendar each morning (Course 1, Module 9).",
  "Conflicting signals are common: the breakout is long, but price is below VWAP and the hourly trend is down. When the evidence disagrees, the safest plan is usually to skip or wait. A plan can say how many confluences are needed, so the decision is made before the pressure of the moment.",
  "More indicators are not better. Five indicators that all measure recent price movement are really one opinion repeated five times, and a cluttered chart makes it harder to see price and levels. Most consistent traders use a short list of tools they understand well. In this course: structure, the opening range, a couple of levels, VWAP or one average, and volume."],
  so:"Avoid trading into major news, skip setups when the evidence disagrees, and keep a short list of tools you understand.",
  quiz:[{q:"The jobs report is due in 3 minutes and an ORB setup confirms. What do many plans say?",o:["Skip it: avoid opening trades right before major news","Double the size","Remove the stop","Enter twice"],a:0,w:"Prices can jump and stops can slip."},
   {q:"Why are five price-based indicators often no better than one?",o:["They mostly repeat the same information and clutter the chart","They are illegal","They always disagree","They cost money to view"],a:0,w:"One opinion repeated five times."},
   {q:"The breakout is long, but price is below VWAP and the hourly trend is down. What is a sensible choice?",o:["Skip or wait: the evidence conflicts","Take it with a bigger size","Go short instead without a setup","Ignore all evidence"],a:0,w:"Disagreeing evidence is a reason for caution."}]},
 "tr8-risk":{t:"Risk per trade and stop distance",min:6,body:[
  "Risk per trade is the most you will lose if a trade hits its stop. Many traders keep it small, often around 0.5% to 1% of the account, so that a run of losses cannot do lasting damage. On a $10,000 practice account, 1% is $100.",
  "Some accounts, such as practice or evaluation accounts, also have a maximum loss: the account is closed if it falls by a set amount. Then what matters is not only the balance but how much you can lose before that limit, sometimes called available risk. Risking 1% of the balance can be far too much if the account is only $500 away from its limit.",
  "Stop distance is how far the stop is from the entry, in points. Dollar risk per contract = stop distance \u00d7 point value. A 3.5-point stop on one MES ($5 per point) risks $17.50; on one ES ($50 per point) it risks $175. The stop is set by the chart\u2019s structure first; the position size is then chosen to fit it."],
  so:"Decide the dollar risk first (often 0.5% to 1%). Dollar risk per contract = stop distance \u00d7 point value. Structure sets the stop; size fits the stop.",
  quiz:[{q:"What is 1% risk on a $10,000 practice account?",o:["$100","$1,000","$10","$1"],a:0,w:"$10,000 \u00d7 0.01."},
   {q:"Stop distance 6 points on one MES ($5 per point). What is the dollar risk?",o:["$30","$300","$6","$60"],a:0,w:"6 \u00d7 $5."},
   {q:"Which comes first: the stop or the position size?",o:["The stop, from the chart structure; then size the position to fit","The size, then move the stop to fit","Neither matters","Always trade 10 contracts"],a:0,w:"Never move a stop to make a bigger size fit."}]},
 "tr8-size":{t:"Position sizing",min:6,body:[
  "Position sizing answers one question: how many contracts can I trade so that hitting the stop loses no more than my risk limit? The formula is: contracts = dollar risk limit \u00f7 (stop distance \u00d7 point value), rounded down to a whole number.",
  "Example: a $100 limit, a 6-point stop on MES ($5 per point). Risk per contract is $30. $100 \u00f7 $30 = 3.33, so 3 contracts, risking $90. Always round down: rounding up to 4 would risk $120, breaking the rule.",
  "If the answer rounds down to zero, even one contract is too big. With a $50 limit and a 12-point MES stop ($60 per contract), the correct size is zero: skip the trade. Moving the stop closer just to make it fit puts the stop where the chart says the trade is not yet wrong, which tends to turn good setups into losses."],
  so:"Contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down. If that is zero, skip the trade.",
  quiz:[{q:"Limit $150, stop 10 points on MES ($5 per point). How many contracts?",o:["3","2","4","15"],a:0,w:"Each risks $50, so $150 \u00f7 $50 = 3."},
   {q:"Limit $125, stop 25 points on MNQ ($2 per point). How many contracts?",o:["2","3","2.5","5"],a:0,w:"$125 \u00f7 $50 = 2.5, rounded down to 2."},
   {q:"The size works out to 0.8 contracts. What do you do?",o:["Skip the trade","Round up to 1","Move the stop closer","Use ES instead"],a:0,w:"Zero contracts means no trade."}]},
 "tr8-rr":{t:"Risk-to-reward and R-multiples",min:6,body:[
  "The risk-to-reward ratio compares what a trade risks with what it aims to make. A trade risking 4 points with a target 8 points away is 1:2. A reward bigger than the risk means you can be wrong more often than you are right and still come out ahead, before costs.",
  "An R-multiple expresses any result in units of the risk. If you risked $50 and made $100, that is +2R. If you were stopped out, that is \u22121R. Measuring in R lets you compare trades of different sizes and instruments fairly.",
  "The win rate you need to break even depends on the ratio: 1 \u00f7 (1 + reward). At 1:1 you need over 50%; at 1:2, over 33%; at 1:3, over 25%. Bigger targets are reached less often, though, so a higher ratio is not automatically better. Expectancy, the average result per trade in R, brings both together: (win rate \u00d7 average win) \u2212 (loss rate \u00d7 average loss)."],
  so:"Measure results in R. Break-even win rate = 1 \u00f7 (1 + reward). Expectancy combines win rate and the size of wins and losses.",
  quiz:[{q:"Risk 5 points, target 10 points. What is the risk-to-reward ratio?",o:["1:2","2:1","1:5","1:10"],a:0,w:"Reward is twice the risk."},
   {q:"You risked $80 and lost $80. What is the result in R?",o:["\u22121R","\u221280R","+1R","0R"],a:0,w:"A full stop-out is \u22121R."},
   {q:"At 1:2, roughly what win rate breaks even before costs?",o:["About 33%","About 50%","About 66%","About 10%"],a:0,w:"1 \u00f7 (1 + 2) \u2248 33%."}]},
 "tr8-limits":{t:"Daily limits, drawdowns, streaks and slippage",min:7,body:[
  "A daily loss limit is the amount of loss after which you stop trading for the day, no matter what. For example, 2R or 2% of the account. Its job is to stop one bad day, often made worse by frustration, from becoming a disaster.",
  "Drawdown is the fall from an account\u2019s highest value to a later low. Maximum drawdown is the biggest such fall over a period. Losing streaks are normal: a strategy that wins 45% of the time will regularly lose 5 or more trades in a row over a few hundred trades. Small risk per trade is what makes those streaks survivable.",
  "Costs and slippage reduce every result. Slippage is the difference between the price you expected and the price you got, often worse in fast markets. A stop order becomes a market order when triggered, so in a gap or a fast move it can fill several points past your stop. A stop limits risk, but it cannot guarantee the exit price."],
  so:"Set a daily loss limit, expect losing streaks and drawdowns, and remember that costs and slippage come out of every trade.",
  quiz:[{q:"What is a daily loss limit for?",o:["Stopping a bad day from becoming a disaster","Guaranteeing a profit","Choosing the opening range","Removing fees"],a:0,w:"Stop, step away, come back tomorrow."},
   {q:"An account rose to $11,000, then fell to $9,900. What is the drawdown from the high?",o:["$1,100, or 10%","$900","$9,900","$0"],a:0,w:"$11,000 \u2212 $9,900 = $1,100."},
   {q:"Why can a stop fill worse than its price?",o:["It becomes a market order and fast moves or gaps can skip past it","Stops always fill better","Brokers ignore stops","Stops are not allowed"],a:0,w:"That difference is slippage."}]}
});
Object.assign(LABINFO,{
 "cf-match":{t:"Match confluences to their purpose",brief:"Six common confluences. Match each one to what it helps a trader judge.",goal:"Match all 6."},
 "cf-toggle":{t:"Toggle the indicators",brief:"The synthetic long morning from Module 6. Switch VWAP, the 200 EMA, yesterday\u2019s levels and volume on and off, then answer three questions about what they show.",goal:"Answer all 3 questions."},
 "cf-clean":{t:"Clean or conflicting?",brief:"Five ORB setups with their evidence listed. Decide whether each is clean or conflicting.",goal:"Judge all 5."},
 "cf-build":{t:"Build your confluence checklist",brief:"Choose the evidence you will check before every ORB trade, and how many items must agree. Saves in this browser.",goal:"Build a checklist of 2 to 4 useful items."},
 "cf-trap":{t:"Is there room to the target?",brief:"The same long setup on two different days, with yesterday\u2019s high in different places. Decide whether each trade has room.",goal:"Answer all 3 questions."},
 "rk-dollar":{t:"Dollar risk calculator",brief:"Choose a contract, an entry and a stop to see the dollar risk. Then solve three challenges.",goal:"Solve all 3 challenges."},
 "rk-qty":{t:"Contract quantity calculator",brief:"Set a practice account balance, a risk percentage and a stop distance to see the largest size that fits. Then solve three challenges.",goal:"Solve all 3 challenges."},
 "rk-rr":{t:"Risk-to-reward and win rate",brief:"Change the reward and the win rate to see the break-even point and the expectancy per trade.",goal:"Answer both questions."},
 "rk-streak":{t:"Simulate losing streaks",brief:"Run an imaginary strategy for 100 trades at 1% and at 5% risk per trade, and compare drawdowns and losing streaks.",goal:"Run the simulation 3 times."},
 "rk-over":{t:"Spot the oversized position",brief:"Six simulated trades with a $100 risk limit. Decide whether each fits or is oversized.",goal:"Judge all 6."},
 "rk-reject":{t:"Trade it or reject it?",brief:"Four setups where the smallest contract may already be too big. Decide the correct size, including zero.",goal:"Answer all 4."}
});

/* ---------- Course 2 round 5: modules 9 and 10 ---------- */
Object.assign(LESSONS,{
 "tr9-orders":{t:"Market, limit and stop orders",min:7,body:[
  "A market order buys or sells straight away at the best price available: you buy at the ask and sell at the bid. It almost always fills, but you do not control the exact price. In a fast or thin market, the fill can be worse than the last price you saw. That difference is slippage.",
  "A limit order sets the worst price you will accept: a buy limit fills at that price or lower, a sell limit at that price or higher. It controls price but may never fill if the market does not come to you. Buy limits sit below the current price; sell limits sit above it.",
  "A stop order waits until price reaches a trigger, then becomes a market order. A buy stop sits above the current price (for example, to buy a breakout); a sell stop sits below it (for example, to protect a long position). Because it becomes a market order, a stop can fill past its trigger in a fast move. A stop-limit order becomes a limit order instead, which controls price but may not fill at all, so it is risky as a protective stop."],
  so:"Market: fills now, price not controlled. Limit: price controlled, may not fill. Stop: triggers at a price, then fills at market, so it can slip.",
  quiz:[{q:"You want to buy only if price dips to 5,006, and it is now 5,008.50. Which order?",o:["Buy limit at 5,006","Buy stop at 5,006","Market buy","Sell stop at 5,006"],a:0,w:"Buy limits sit below the current price."},
   {q:"You are long and want to exit automatically if price falls to 5,000. Which order?",o:["Sell stop at 5,000","Sell limit at 5,000","Buy stop at 5,000","Buy limit at 5,000"],a:0,w:"A sell stop below the price protects a long."},
   {q:"Why can a stop order fill worse than its trigger?",o:["It becomes a market order once triggered","Stops never fill","The exchange adds a fee","It waits until the next day"],a:0,w:"Market orders take the best available price."}]},
 "tr9-bracket":{t:"Bracket and OCO orders",min:6,body:[
  "A bracket order sends three orders at once: the entry, a protective stop-loss and a take-profit target. As soon as the entry fills, the stop and target are working, so the trade is never left unprotected while you type.",
  "The stop and target in a bracket are linked as OCO: one cancels the other. If the target fills, the stop is cancelled automatically, and if the stop fills, the target is cancelled. Without OCO, a forgotten order could later open a new position you never intended.",
  "Execution means getting these orders in correctly and calmly. Before you click, check the side (buy or sell), the quantity, the contract month and the three prices against your written plan. Most platforms let you practise in simulation mode, which is the only kind of trading this course uses."],
  so:"A bracket sends entry, stop and target together. OCO means when one exit fills, the other cancels. Check side, size and prices before sending.",
  quiz:[{q:"What does OCO stand for?",o:["One cancels the other","Open, close, open","Only close once","Order cash out"],a:0,w:"When one exit fills, the other is cancelled."},
   {q:"Why use a bracket order?",o:["So the stop and target are working as soon as the entry fills","To trade without a stop","To guarantee the target fills","To double the size"],a:0,w:"The trade is protected from the first moment."},
   {q:"Your target fills on a bracket order. What happens to the stop?",o:["It is cancelled automatically","It stays open","It moves to break-even","It doubles"],a:0,w:"That is the OCO link."}]},
 "tr9-manage":{t:"Partials, break-even and trailing stops",min:7,body:[
  "Trade management is what you do after entry. Three common tools: partial profits (closing part of the position at a first target), moving the stop to break-even (the entry price, so a winner cannot become a full loser), and trailing stops (moving the stop behind price as it moves in your favour).",
  "Each has a cost. Taking partials or moving to break-even early protects some trades but also turns some future winners into small wins or scratches when price dips and then reaches the full target. A trailing stop can catch long moves but gives back some profit when it is finally hit.",
  "A fixed target is set before entry (such as 2R). A dynamic target depends on what price does later, such as trailing until structure breaks. Neither is better by default. What matters is that the rule is written before the trade and tested (Module 11), not invented during it."],
  so:"Partials, break-even and trailing stops all trade some profit for some protection. Write the management rules before entry, and follow them.",
  quiz:[{q:"What does moving a stop to break-even mean?",o:["Moving it to the entry price","Removing the stop","Moving it further away","Closing the trade"],a:0,w:"A winner can then no longer become a full loss."},
   {q:"What is a cost of moving to break-even too early?",o:["Some trades get stopped at entry before reaching the target","It increases the risk","It makes fees disappear","There is no cost"],a:0,w:"Normal dips can tag the stop."},
   {q:"When should management rules be decided?",o:["Before entry, in the written plan","During the trade, based on feelings","After the trade","Never"],a:0,w:"Rules made in the moment are usually emotional."}]},
 "tr9-alone":{t:"When to leave a trade alone",min:5,body:[
  "Once a trade is placed with a planned stop and target, the hardest skill is often doing nothing. Price will move against you at times. That is normal and is exactly what the stop is for. Closing early in fear turns many future winners into small losses.",
  "One move is never allowed: widening the stop, moving it further from the entry so the trade has \u201cmore room\u201d. It increases the risk beyond what you sized for and usually comes from hoping rather than planning. If the planned stop is hit, the trade idea was wrong; accept the \u22121R.",
  "Other unplanned moves are risky too: pushing the target further out because the trade is going well, or tightening the stop right under the current price to \u201cprotect\u201d profit before the plan says so. If your plan allows break-even at +1R, do it at +1R, not at +0.3R because you feel nervous."],
  so:"Let the stop and target do their job. Never widen a stop. Change the trade only where the written plan says you may.",
  quiz:[{q:"Your long is down 0.5R but has not reached the stop. The plan says leave it. What do you do?",o:["Leave it","Widen the stop","Close in panic","Double the size"],a:0,w:"The stop is there for this."},
   {q:"Why is widening a stop never allowed?",o:["It increases risk beyond what the trade was sized for","It reduces fees","It guarantees a win","Brokers ban it"],a:0,w:"It turns a planned \u22121R into a bigger loss."},
   {q:"The plan allows break-even at +1R. Price is at +0.3R and you feel nervous. What does the plan say?",o:["Not yet: wait for +1R","Move to break-even now","Close the trade","Move the target further"],a:0,w:"Follow the rule, not the nerves."}]},
 "tr10-emotion":{t:"FOMO, fear and revenge trading",min:6,body:[
  "Fear of missing out (FOMO) is the urge to jump into a move because it is already running and you might miss it. It leads to chasing: entering late, far from the planned price, with a stop that does not make sense.",
  "Fear of losing works the other way: skipping valid setups after a loss, or closing trades early at the first dip. Both fears are normal. The plan exists so that you can act the same way whether you feel brave or scared.",
  "Revenge trading is trading to win back a loss straight away, often bigger and faster than the plan allows. It is one of the quickest ways to turn a normal \u22121R day into a disaster. A useful habit: after any loss, step away from the screen for a few minutes before considering another trade."],
  so:"FOMO makes you chase; fear makes you freeze or exit early; revenge makes you trade bigger after a loss. The plan is your answer to all three.",
  quiz:[{q:"Price has run 15 points without you and you feel you must get in. What is this?",o:["FOMO","Discipline","A confirmed setup","Risk management"],a:0,w:"Chasing a move that has already gone."},
   {q:"After a loss, a trader immediately doubles their size to win it back. What is this?",o:["Revenge trading","Position sizing","A bracket order","Rebalancing"],a:0,w:"Trying to undo a loss in a hurry."},
   {q:"What is a useful habit after any loss?",o:["Step away for a few minutes before another trade","Trade again immediately","Double the size","Remove your stop"],a:0,w:"Give the emotion time to settle."}]},
 "tr10-over":{t:"Overtrading, choppy markets and news",min:6,body:[
  "Overtrading means taking more trades than your plan allows, often low-quality ones, out of boredom or a wish for action. Every extra trade adds costs and chances to make mistakes. Many ORB plans allow one or two trades a day at most.",
  "Choppy markets swing back and forth inside a tight area, with breakouts that keep failing. They are where breakout strategies struggle most. Recognising chop (overlapping candles, failed breakouts both ways, price circling VWAP) and stepping aside is a skill.",
  "Trading during major news means trading when prices can jump several points in a second and spreads widen. Unless a plan is specifically built and tested for news, it is usually wiser to be flat (out of the market) before major releases and wait for things to settle."],
  so:"Take only the trades your plan allows, step aside in chop, and stay flat through major news.",
  quiz:[{q:"A plan allows 2 trades a day. The trader takes 7 because the market is \u201cmoving\u201d. What is this?",o:["Overtrading","Diversification","A bracket order","Patience"],a:0,w:"More trades than the plan allows."},
   {q:"Which is a sign of a choppy market?",o:["Overlapping candles and failed breakouts both ways","A clean trend of higher highs","A single strong breakout that holds","A market holiday"],a:0,w:"Breakout rules struggle in chop."},
   {q:"What do many plans say about major news releases?",o:["Be flat before them and let things settle","Trade the biggest size","Remove stops","Trade only during them"],a:0,w:"Prices can jump and spreads widen."}]},
 "tr10-bias":{t:"Biases, losses and missed trades",min:6,body:[
  "Confirmation bias is noticing only the evidence that agrees with what you already think. A trader who is sure the market will rise sees every green candle and ignores the break below support. Writing down the evidence for and against before deciding helps.",
  "Recency bias is giving too much weight to the last few results. After three wins, the strategy feels perfect and size creeps up; after three losses, it feels broken and good setups are skipped. A handful of trades says almost nothing; dozens or hundreds do (Module 11).",
  "Losses are a cost of doing business, not a verdict on you. A rule-following loss is a good trade with a bad outcome. Missed trades are fine too: there will be another setup tomorrow. What damages accounts is not the planned \u22121R, but what people do afterwards."],
  so:"Look for evidence on both sides, judge strategies on many trades, and accept planned losses and missed trades calmly.",
  quiz:[{q:"After three wins in a row, a trader doubles their size because the strategy \u201ccan\u2019t lose\u201d. What bias is this?",o:["Recency bias","Confirmation bias","No bias","Diversification"],a:0,w:"Three results are far too few to judge."},
   {q:"A trader sure of a rise ignores a clear break below support. What bias is this?",o:["Confirmation bias","Recency bias","Loss aversion","Anchoring to fees"],a:0,w:"Only seeing what agrees."},
   {q:"How should you view a loss that followed every rule?",o:["A good trade with a bad outcome","Proof the plan is broken","A reason to double up","A reason to quit"],a:0,w:"Process over outcome."}]},
 "tr10-stop":{t:"Daily stopping rules and no-trade days",min:5,body:[
  "Daily stopping rules decide in advance when you stop for the day: after hitting your daily loss limit (for example 2R), after a set number of trades, after any broken rule, or at a set time. When a rule says stop, the platform is closed for the day.",
  "No-trade decisions are part of trading. On some days the setup never forms, the market is chopping, news is due or you are tired or upset. Choosing not to trade on those days is the plan working. Many traders track their no-trade days as carefully as their trades.",
  "Write your rules down, keep them short, and keep them where you can see them. If you find yourself arguing with your own stopping rule, that is usually the clearest sign it should be followed."],
  so:"Decide your stopping rules before the day starts and follow them. A no-trade day can be a good day.",
  quiz:[{q:"You hit your daily loss limit of 2R at 10:20. A great-looking setup appears at 10:40. What do you do?",o:["Nothing: the day is over","Take it with half size","Take it with double size","Move the limit to 3R"],a:0,w:"The limit exists for exactly this moment."},
   {q:"Which is a good daily stopping rule?",o:["Stop for the day after breaking any rule","Keep trading until I am back to even","Stop only when I feel tired","Never stop on a Friday"],a:0,w:"Breaking a rule is a sign to stop."},
   {q:"Is a day with no trades a failure?",o:["No: if no valid setup formed, not trading was correct","Yes, always","Only on Mondays","Only if others traded"],a:0,w:"Not trading can be the plan working."}]}
});
Object.assign(LABINFO,{
 "ex-orders":{t:"Place simulated orders",brief:"A practice order ticket for 1 MES. Five tasks: choose the side, order type and price for each, then send it.",goal:"Complete all 5 orders."},
 "ex-drag":{t:"Place the entry, stop and target lines",brief:"Drag the three lines to the planned prices, or select a line and use the arrow keys, or type the prices.",goal:"Place all 3 lines exactly."},
 "ex-bracket":{t:"Build a bracket order",brief:"Set up the short trade from Module 6 as a bracket order, then watch what OCO does when an exit fills.",goal:"Send a correct bracket order."},
 "ex-manage":{t:"Manage a developing trade",brief:"You are long 2 MES with a written management plan. At three moments, choose what to do. You are graded on following the plan.",goal:"Make all 3 decisions."},
 "ex-stops":{t:"Proper or improper stop move?",brief:"Six things traders did with their stops. Decide whether each one followed a sound plan.",goal:"Judge all 6."},
 "ps-tnt":{t:"Trade, wait or no trade?",brief:"Six moments from a trading morning. Decide whether the right action is to trade, to wait, or to stop for the day.",goal:"Answer all 6."},
 "ps-emo":{t:"Spot emotional trading",brief:"Six journal entries. Name what was driving each decision.",goal:"Name all 6."},
 "ps-20":{t:"20-chart decision lab",brief:"Twenty quick synthetic situations, one at a time. Decide Trade or No trade for each using the breakout-and-retest rules and your filters. Score 16 or more to pass.",goal:"Score at least 16 of 20."},
 "ps-rules":{t:"Build your stopping rules",brief:"Choose the rules that will end your trading day, and set a daily loss limit. Saved in this browser for your Module 12 plan.",goal:"Choose at least 3 sound rules and a sensible limit."},
 "ps-win":{t:"Rule-breaking win or rule-following loss?",brief:"Four pairs of trades. Decide which trade in each pair was the better decision.",goal:"Answer all 4."}
});

/* ---------- Course 2 round 6: modules 11 and 12 ---------- */
Object.assign(LESSONS,{
 "tr11-test":{t:"Backtesting, forward testing and look-ahead bias",min:7,body:[
  "Backtesting means applying your exact rules to past charts and recording every trade they would have taken. Forward testing means applying the same rules to new charts as they happen, in a simulator or on paper, without real money. A plan should pass both before it is trusted.",
  "Chart replay is the honest way to backtest by hand: the chart is hidden to the right, and you reveal one candle at a time, deciding as you go, exactly like the Module 6 replay. Looking at a finished chart and spotting the trades is much easier and much less honest.",
  "Look-ahead bias is using information you could not have had at the time. Examples: knowing a breakout will fail before it does, skipping a trade because you can see it lost, or choosing settings after seeing the results. Every one of these makes a backtest look better than reality. Write the rules first, then test, and record every trade the rules take, including the ugly ones."],
  so:"Backtest on past charts with replay, forward test on new ones, and never use information you would not have had at the time.",
  quiz:[{q:"What is forward testing?",o:["Applying the rules to new charts as they happen, without real money","Testing on charts from last year","Changing the rules after each loss","Trading with a bigger account"],a:0,w:"It checks the rules on data they were not built on."},
   {q:"A trader skips a backtest trade because they can see it hit the stop. What is this?",o:["Look-ahead bias","Good risk management","Forward testing","Position sizing"],a:0,w:"They used information they could not have had."},
   {q:"Why use chart replay for a manual backtest?",o:["It hides the future, so decisions are made with only the information available","It is faster","It makes results better","It is required by law"],a:0,w:"Honest decisions, one candle at a time."}]},
 "tr11-sample":{t:"Sample size and the limits of past results",min:6,body:[
  "Ten trades tell you almost nothing. With a win rate around 40%, a run of ten can easily produce two wins or seven by chance alone. Many traders want at least 50 to 100 trades, and preferably more, from different kinds of market days before judging a set of rules.",
  "Past results have limits even with a big sample. Markets change: a rule that worked in calm years may struggle in volatile ones. Overfitting is tuning rules until they fit the past perfectly, such as choosing a 13-minute range because it happened to test best; such rules often fail on new data.",
  "The honest conclusion from a good test is never \u201cthis will make money\u201d. It is \u201cthese rules behaved like this on this data, with these costs\u201d. Forward testing on new charts is the next check. Past performance never guarantees future results."],
  so:"Judge rules on many trades from different conditions, beware of overfitting, and remember that past results never guarantee the future.",
  quiz:[{q:"A strategy won 8 of its first 10 test trades. What can you conclude?",o:["Very little: 10 trades is far too small a sample","It will win 80% of the time","It cannot lose","It should be traded with real money immediately"],a:0,w:"Chance alone can produce that."},
   {q:"What is overfitting?",o:["Tuning rules until they fit past data so closely that they fail on new data","Using a stop-loss","Taking too few trades","Forward testing"],a:0,w:"Perfect on the past, poor on the future."},
   {q:"What is an honest conclusion from a backtest?",o:["These rules behaved like this on this data, with these costs","This will make money","This can never lose","The future will match the past"],a:0,w:"A description, not a promise."}]},
 "tr11-stats":{t:"Win rate, expectancy, profit factor and drawdown",min:7,body:[
  "Win rate is wins divided by all trades. Average win and average loss are measured in R. Together they give expectancy: (win rate \u00d7 average win) \u2212 (loss rate \u00d7 average loss), the average result per trade in R.",
  "Profit factor is the total of all winning trades divided by the total of all losing trades (as a positive number). Above 1 means the winners added up to more than the losers; below 1 means the opposite. A profit factor of 1.3 means $1.30 won for every $1.00 lost, before costs if costs were not included.",
  "Maximum drawdown is the biggest fall from a peak to a later low in the running total, also measured in R. It tells you how bad the worst stretch was, which matters more for whether you could actually stick with the rules than the final total does."],
  so:"Expectancy is the average result per trade in R. Profit factor is total wins \u00f7 total losses. Maximum drawdown is the worst peak-to-low fall.",
  quiz:[{q:"20 wins and 30 losses. What is the win rate?",o:["40%","20%","60%","66%"],a:0,w:"20 \u00f7 50."},
   {q:"Winners total +40R and losers total \u221230R. What is the profit factor?",o:["1.33","10","0.75","70"],a:0,w:"40 \u00f7 30."},
   {q:"Win rate 40%, average win 2R, average loss 1R. What is the expectancy?",o:["+0.2R","+0.8R","\u22120.2R","+2R"],a:0,w:"0.4 \u00d7 2 \u2212 0.6 \u00d7 1 = 0.2."}]},
 "tr11-journal":{t:"Keeping a trading journal",min:5,body:[
  "A trading journal records every trade and every no-trade decision. For each trade: date, instrument, setup, side, entry, stop, target, exit, result in R, whether every rule was followed, and how you felt before and during the trade.",
  "The point of a journal is not the profit figure. It is the patterns: which mistakes keep happening, on which kinds of days, and after which emotions. A trader who finds that most rule breaks happen after a loss has learned something no backtest can show.",
  "Review the journal on a schedule, such as every Friday: count rule breaks, compare rule-following trades with rule-breaking ones, and write one thing to improve next week. Change a rule only after enough new evidence, never because of one trade."],
  so:"Record every trade and no-trade with rules followed and emotions, then review weekly for patterns, not profits.",
  quiz:[{q:"What is the main purpose of a trading journal?",o:["Finding patterns in decisions and mistakes","Showing off profits","Predicting tomorrow","Replacing the stop-loss"],a:0,w:"Patterns lead to improvement."},
   {q:"Which field is most useful for finding emotional mistakes?",o:["Whether every rule was followed, and how you felt","The weather","Your broker\u2019s name","The colour of the chart"],a:0,w:"Rules and emotions show where decisions went wrong."},
   {q:"When should you change a rule?",o:["After enough new evidence from many trades","After one losing trade","Whenever you feel like it","Never, under any circumstances"],a:0,w:"One trade is noise."}]},
 "tr12-plan1":{t:"Your plan: market, session, entries and confluences",min:6,body:[
  "A written trading plan turns everything in this course into rules you can follow without deciding in the moment. The first half says what you trade and when you will trade it.",
  "Instrument: which contract, such as MES or MNQ, chosen so that one contract fits your risk limit on a normal stop. Session and range: this course uses the New York open with the 9:30 to 9:45 a.m. range; a different range length is a different plan that needs its own testing. Time window: when you stop looking for new entries, such as 11:00 a.m.",
  "Entry conditions: the exact sequence, such as breakout close, retest that holds, confirmation close. Confluences: the short checklist from Module 7, and how many items must agree. Write each one so that someone else could look at a chart and agree whether it was met."],
  so:"Write down the instrument, session, range, time window, exact entry sequence and confluence checklist, clearly enough for someone else to check.",
  quiz:[{q:"How should entry conditions be written?",o:["Clearly enough that someone else could check them on a chart","As a general feeling","Only in your head","As \u201cbuy when it looks good\u201d"],a:0,w:"Checkable rules remove guesswork."},
   {q:"You want to try a 30-minute opening range. What does that mean for your plan?",o:["It is a different plan that needs its own testing","Nothing changes","It is guaranteed to work better","You no longer need a stop"],a:0,w:"Each version must be tested separately."},
   {q:"Why choose an instrument as part of the plan?",o:["So one contract fits your risk limit on a normal stop","Because the name sounds good","To trade as big as possible","It does not matter"],a:0,w:"Size must fit the risk."}]},
 "tr12-plan2":{t:"Your plan: risk, limits, management and review",min:6,body:[
  "The second half says how you protect the account. Risk per trade (for example, 1% of a practice account), the stop rule (one tick beyond the retest), the target rule (2R), and the sizing formula from Module 8, including the rule that a size of zero means no trade.",
  "Daily limits and no-trade conditions: the daily loss limit and stopping rules from Module 10, the maximum number of trades per day, and conditions that mean no trading at all, such as major news or a range too wide for your risk. Management rules from Module 9: what you may do once in a trade, and the rule that a stop is never widened.",
  "Journaling and review from Module 11: what you record and when you review. A plan is a living document, but it changes only at reviews, with evidence, never in the middle of a trading day. In this course, the plan is for simulated trading only."],
  so:"Write down risk per trade, stop, target, sizing, daily limits, no-trade conditions, management rules and your review routine.",
  quiz:[{q:"When should a trading plan be changed?",o:["At a scheduled review, with evidence","In the middle of a trade","After every loss","Whenever the market feels different"],a:0,w:"Changes need evidence and calm."},
   {q:"Which is a no-trade condition?",o:["A major news release is due","The range completed at 9:45","Your stop fits your risk limit","The setup confirmed"],a:0,w:"News can make prices jump."},
   {q:"The sizing formula gives 0 contracts. What does the plan say?",o:["No trade","Trade 1 anyway","Move the stop","Use a bigger contract"],a:0,w:"Zero means skip."}]}
});
Object.assign(LABINFO,{
 "bt-guided":{t:"Guided backtest",brief:"Eight random synthetic mornings. For each, decide whether the breakout-and-retest rules gave a long, a short or no trade. Then see what the rules found and log the result.",goal:"Backtest all 8 mornings."},
 "bt-log":{t:"Log 50 simulated trades",brief:"The same rules run across many random synthetic mornings until they have taken 50 trades. Record them in batches of 10 and watch the running total.",goal:"Log all 50 trades."},
 "bt-stats":{t:"Strategy statistics",brief:"Work out the win rate, average win, average loss, expectancy and profit factor for the 50 logged trades.",goal:"Get all 5 statistics right."},
 "bt-sessions":{t:"Compare sessions",brief:"Run the same rules on 200 synthetic New York-open mornings and 200 quieter synthetic midday sessions, and compare the statistics.",goal:"Answer all 3 questions."},
 "bt-costs":{t:"The effect of commissions and slippage",brief:"Add realistic costs to the 50 logged trades and see how much of each result they take.",goal:"Answer both questions."},
 "bt-journal":{t:"Build your trading journal",brief:"Record at least three trades or no-trade decisions with the fields a useful journal needs. Saved in this browser, and downloadable as a spreadsheet file.",goal:"Record 3 complete entries."},
 "tp-plan":{t:"Your Personal ORB Trading Plan",brief:"Write your complete trading plan in seven sections. Your confluence checklist and stopping rules from earlier modules are filled in where you saved them. Download it as a printable plan with a journal template.",goal:"Complete all 7 sections."},
 "tp-exam":{t:"Course 2 final assessment: six unseen mornings",brief:"Six new synthetic mornings replayed one candle at a time, with a $100 risk limit on MES. You are graded on decisions, sizing and rule-following, never on profit. Score 80% or more to pass.",goal:"Score 80% or more."}
});

/* ---------- Course 3 round 1: modules 1 and 2 ---------- */
Object.assign(LESSONS,{
 "an1-layers":{t:"Internal versus external structure",min:7,body:[
  "In Course 2 you labelled swing highs and lows. Look closer and every big swing contains smaller swings inside it. External structure is the big picture: the major swing highs and lows that start and end each large move. Internal structure is the smaller ups and downs inside one of those moves.",
  "Major swings are the external points: the high that the whole rally reached, and the low it started from. Minor swings are internal: the small pullbacks on the way up. A minor pullback inside a rally can make a \u201clower low\u201d on a small scale while the bigger trend is still clearly rising.",
  "Which swings count depends on the question you are asking. To decide the overall direction, use external structure. To time an entry inside a pullback, internal structure is useful. Mixing the two is a common source of confusion: an internal lower low is not a trend change."],
  so:"External structure is the big swings that define the trend. Internal structure is the smaller swings inside one move. Judge the trend on external swings.",
  quiz:[{q:"A rally runs from 5,000 to 5,100 with small pullbacks along the way. What are those small pullbacks?",o:["Internal structure","External structure","A trend reversal","A gap"],a:0,w:"They sit inside one larger move."},
   {q:"Which swings decide the overall trend?",o:["External (major) swings","The most recent minor swing","Any wick","The first candle of the day"],a:0,w:"Big decisions use the big structure."},
   {q:"Inside a strong uptrend, a small pullback makes a lower low on the small scale. What is the best reading?",o:["An internal move; the external trend is still up unless the major higher low breaks","The uptrend is over","A guaranteed buy","A guaranteed sell"],a:0,w:"Internal breaks are not trend changes on their own."}]},
 "an1-impulse":{t:"Impulse, correction and displacement",min:6,body:[
  "Trends move in two kinds of legs. Impulse moves travel in the direction of the trend: fast, with large candles and little overlap. Corrective moves travel against it: slower, smaller and overlapping, often drifting sideways or gently against the trend.",
  "Displacement is a particularly strong impulse: several large candles in a row, closing near their extremes, often leaving a gap between the first candle\u2019s wick and the third candle\u2019s wick. It shows one side overwhelmed the other. A break of structure made with displacement carries more weight than one made by a slow drift.",
  "Reading the legs helps you know where you are. If the last leg against the trend was slow and overlapping, it looks corrective, and the trend may resume. If a leg against the trend suddenly shows displacement, the balance may be shifting."],
  so:"Impulse legs are fast and in the trend\u2019s direction; corrective legs are slow and overlapping. Displacement is a forceful impulse that adds weight to a break.",
  quiz:[{q:"Which describes a corrective move?",o:["Slow, small, overlapping candles against the trend","Large candles closing near their highs in the trend direction","A gap at the open","A single long wick"],a:0,w:"Corrections drift; impulses travel."},
   {q:"What is displacement?",o:["A forceful run of large candles showing one side overwhelmed the other","A small pullback","A sideways range","A news headline"],a:0,w:"It shows conviction."},
   {q:"In an uptrend, a downward leg suddenly shows displacement. What might that mean?",o:["The balance may be shifting; watch structure closely","Nothing at all","The uptrend is guaranteed to continue","Buy more immediately"],a:0,w:"Force against the trend is a warning."}]},
 "an1-breaks":{t:"BOS, CHoCH, continuation and reversal",min:7,body:[
  "A break of structure (BOS) is a close beyond the last swing in the trend\u2019s direction: in an uptrend, a close above the last swing high. It confirms continuation. A change of character (CHoCH) is the first close beyond a swing against the trend: in an uptrend, the first close below the last higher low.",
  "A CHoCH is a warning, not yet a new trend. A reversal is confirmed when new structure forms in the other direction: after a bearish CHoCH, a lower high and then a bearish BOS. Until then, the move could be a deep correction that resumes the old trend.",
  "Breaks are measured on closes, not wicks. A wick that pokes beyond a swing and closes back inside is not a break; in Module 6 you will see that such wicks are often liquidity sweeps. Breaks of external structure matter more than breaks of internal structure."],
  so:"BOS confirms continuation; CHoCH is the first warning of a possible reversal. Reversals are confirmed by new structure. Measure breaks on closes.",
  quiz:[{q:"In an uptrend, price closes above the last swing high. What is this?",o:["A break of structure (BOS)","A change of character (CHoCH)","A reversal","Noise"],a:0,w:"A break in the trend\u2019s direction."},
   {q:"In an uptrend, price first closes below the last higher low. What is this?",o:["A change of character (CHoCH)","A BOS higher","A confirmed new downtrend","A gap"],a:0,w:"The first break against the trend."},
   {q:"A wick pokes below the higher low but the candle closes back above it. Is structure broken?",o:["No: breaks are measured on closes","Yes, always","Only on Mondays","Only if volume is high"],a:0,w:"Closes, not wicks."}]},
 "an1-invalid":{t:"Structural invalidation",min:5,body:[
  "Every structural idea has a price where it is proven wrong. That price is its invalidation. For a bullish idea in an uptrend, invalidation is usually a close below the external higher low that the trend depends on. For a bearish idea, it is a close above the lower high.",
  "Knowing invalidation in advance is what makes a stop-loss logical. A stop placed just beyond the point that would prove the idea wrong has a reason; a stop placed at a round number or a random distance does not.",
  "Separate structure from noise by asking: if this swing breaks, does my idea change? If the answer is no, it is noise for your purpose. On the analysis charts you will see that a filter for swing size can turn a messy chart into a clean sequence of highs and lows."],
  so:"Invalidation is the price that would prove your structural idea wrong. Stops belong just beyond it. Noise is any swing whose break would not change your idea.",
  quiz:[{q:"You are bullish in an uptrend. What usually invalidates the idea?",o:["A close below the external higher low","Any red candle","A wick above the high","A slow day"],a:0,w:"That is the point the trend depends on."},
   {q:"Why place a stop just beyond the invalidation point?",o:["If price gets there, the idea is proven wrong","It guarantees a win","Brokers require it","It is the closest round number"],a:0,w:"The stop has a reason."},
   {q:"A small internal swing breaks, but your 4H bullish idea is unchanged. For your purpose this swing is\u2026",o:["Noise","Invalidation","A reversal","A BOS"],a:0,w:"It does not change the idea."}]},
 "an2-why":{t:"Why higher timeframes matter",min:6,body:[
  "A timeframe is how much time each candle represents. A 4-hour (4H) candle contains sixteen 15-minute candles; a 1-hour candle contains four. The same market can look like a strong rally on one chart and a falling pullback on another, because each chart shows a different slice of the story.",
  "Higher timeframes show context: the main trend, the key levels and where price sits within the bigger range. Lower timeframes show detail: how price is moving right now, and where an entry or stop could go. Neither is \u201ccorrect\u201d. They answer different questions.",
  "Markets are fractal: the same shapes (trends, pullbacks, ranges, breaks) appear on every timeframe. A pullback on the 4H chart is a downtrend on the 15-minute chart. Recognising this stops you from mistaking a higher-timeframe pullback for a new downtrend."],
  so:"Higher timeframes give context; lower timeframes give detail. The same shapes repeat on every timeframe, so a pullback on one chart is a trend on a smaller one.",
  quiz:[{q:"How many 15-minute candles are in one 4-hour candle?",o:["16","4","60","240"],a:0,w:"4 hours \u00d7 4 per hour."},
   {q:"What does a higher timeframe mainly show?",o:["Context: main trend and key levels","The exact entry candle","Tomorrow\u2019s price","Nothing useful"],a:0,w:"The big picture."},
   {q:"The 4H is in an uptrend and the 15m is falling. What is most likely happening?",o:["A 4H pullback, which looks like a downtrend on the 15m","The 4H trend has certainly ended","Charts are broken","A guaranteed crash"],a:0,w:"Fractal behaviour."}]},
 "an2-frame":{t:"Monthly to 1-minute: a default framework",min:6,body:[
  "Long-term investors use monthly and weekly charts. Day traders usually work from a few hours down to a minute. This course uses a default framework: 4H for the main direction and key levels, 1H to refine structure and areas of interest, 15m to watch price arrive and to spot sweeps, 5m or 3m for confirmation such as a CHoCH, and 1m for precise entry and stop placement if needed.",
  "Each timeframe has one job. Problems start when a trader uses a 1-minute chart to decide the trend, or a 4H chart to place a tight stop. Write down what each timeframe is for, and stick to it.",
  "Fewer timeframes is often better. Three or four, each with a clear purpose, give context and detail without overload. Your Module 11 system will fix which ones you use."],
  so:"4H: direction and key levels. 1H: refine. 15m: watch arrival. 5m or 3m: confirmation. 1m: precise entry. Give each timeframe one job.",
  quiz:[{q:"In this framework, which timeframe sets the main direction?",o:["4H","1m","5m","15m"],a:0,w:"Context comes from the top."},
   {q:"Which timeframe is used for confirmation such as a CHoCH?",o:["5m or 3m","Monthly","4H","Weekly"],a:0,w:"Lower timeframes show the turn."},
   {q:"What is a common mistake?",o:["Using a 1-minute chart to decide the trend","Giving each timeframe a job","Using three or four timeframes","Writing the framework down"],a:0,w:"Small charts show noise, not direction."}]},
 "an2-topdown":{t:"Top-down analysis and directional bias",min:6,body:[
  "Top-down analysis means starting on the highest timeframe and working down. On the 4H: is the trend up, down or ranging, and what are the key levels? On the 1H: is price pulling back or pushing, and where is the area of interest? On the 15m: has price arrived, and how is it behaving? Only then look at the 5m or 3m for confirmation.",
  "The result is a directional bias: bullish, bearish or neutral. A bias is a preference, not a prediction. A bullish bias means you look for longs at good locations and generally ignore shorts, until the 4H structure says otherwise.",
  "Write your top-down analysis before the session starts, in a few short lines. It stops you from reacting to every candle and keeps your decisions consistent with the bigger picture."],
  so:"Work from the highest timeframe down: trend and levels, then area of interest, then arrival, then confirmation. The result is a bias, not a prediction.",
  quiz:[{q:"Where does top-down analysis start?",o:["On the highest timeframe in your framework","On the 1-minute chart","On the news","On yesterday\u2019s trades"],a:0,w:"Context first."},
   {q:"What is a directional bias?",o:["A preference for longs or shorts based on higher-timeframe structure","A guaranteed prediction","A type of order","An indicator"],a:0,w:"A preference, not a promise."},
   {q:"With a bullish 4H bias, what do you generally look for?",o:["Longs at good locations","Shorts at every high","Trades at random","Nothing ever"],a:0,w:"Trade with the bigger picture."}]},
 "an2-conflict":{t:"Conflicting timeframes",min:6,body:[
  "Timeframes often disagree. Most of the time, a lower timeframe moving against a higher one is simply a pullback. The usual answer is to wait: let the lower timeframe turn back in the higher timeframe\u2019s direction, ideally at a key level, before acting.",
  "When the lower timeframe breaks something important on the higher timeframe, such as a close below the 4H higher low, the higher-timeframe bias itself is in question. Then the honest position is neutral: stand aside until new structure forms.",
  "When even higher timeframes disagree (for example, the daily is falling but the 4H is rising), decide in advance which timeframe sets your bias, and treat the other as context: a headwind that may limit how far a move can go. Conflict is a reason for caution, not a reason to trade both ways."],
  so:"A lower timeframe against a higher one is usually a pullback: wait for realignment. If a key higher-timeframe swing breaks, go neutral. Conflict means caution.",
  quiz:[{q:"4H uptrend, 15m falling, 4H higher low intact. What is the usual approach?",o:["Wait for the 15m to turn back up, ideally at a key level","Short because the 15m is falling","Buy immediately at market","Ignore the 4H"],a:0,w:"Let the pullback finish."},
   {q:"The 15m closes below the 4H higher low. What now?",o:["The 4H bias is in question: stand aside until new structure forms","Keep buying every dip","Nothing has changed","Double the size"],a:0,w:"A key higher-timeframe swing broke."},
   {q:"The daily is falling and the 4H is rising. What is a sound approach?",o:["Decide in advance which timeframe sets the bias and treat the other as context","Trade both directions at once","Flip a coin","Use only the 1-minute"],a:0,w:"Have a rule before the conflict appears."}]}
});
Object.assign(LABINFO,{
 "an-ie":{t:"Label internal and external structure",brief:"One synthetic swing chart. For each marked point, decide whether it is external (major) or internal (minor) structure.",goal:"Label all 6."},
 "an-bos":{t:"Identify BOS and CHoCH",brief:"Six synthetic moments. Decide whether each shows a break of structure, a change of character, or no confirmed break.",goal:"Answer all 6."},
 "an-noise":{t:"Separate structure from noise",brief:"A synthetic 1-hour chart with a swing filter. Small settings show every wiggle; larger ones show only meaningful swings. Find the smallest setting that shows a clean trend.",goal:"Find the right setting and answer the question."},
 "an-cont":{t:"Continuation or reversal?",brief:"Five synthetic swing charts. Decide whether each shows continuation, a reversal, or a picture that is not yet clear.",goal:"Classify all 5."},
 "mt-sync":{t:"Synchronised charts",brief:"The same synthetic market on 4H, 1H and 15-minute charts. Select any 4H candle (tap it, or use the arrow keys) and see the same hours on the smaller charts.",goal:"Answer all 4 questions."},
 "mt-match":{t:"Match timeframes with purposes",brief:"Six jobs in an analysis. Choose the timeframe this course uses for each one.",goal:"Match all 6."},
 "mt-top":{t:"Build a top-down analysis",brief:"Work down from the 4H chart to the 1H and the 15-minute chart of the same synthetic market, answering two questions at each level. Your analysis is written up at the end.",goal:"Complete all 3 levels."},
 "mt-conf":{t:"Resolve conflicting timeframes",brief:"Five situations where timeframes disagree. Choose the sound response.",goal:"Answer all 5."}
});

/* ---------- Course 3 round 2: modules 3 and 4 ---------- */
Object.assign(LESSONS,{
 "an3-key":{t:"Major 4H levels and repeated reactions",min:7,body:[
  "In Course 2 you drew support and resistance on a single chart. In this course, the important levels come from the 4H chart, because a level that matters to traders holding positions for hours or days moves the market more than one that only shows on a 1-minute chart.",
  "Good places to look: significant swing points (the major highs and lows from Module 1), and prices where the market reacted more than once. A level that stopped a rally, and later stopped a fall, has been tested from both sides. Each clear reaction adds evidence that other traders care about that price.",
  "Levels are areas, not exact prices. On the 4H, the old high might be 5,095.25 and the later retest low 5,090.50. Treat the level as the band between them. In the next lessons you will narrow that band using lower timeframes."],
  so:"Take key levels from the 4H: major swing points and prices with more than one clear reaction. Treat each as an area, not a single price.",
  quiz:[{q:"Why take key levels from the 4H chart in this course?",o:["Levels that matter on higher timeframes tend to affect more traders","The 4H is always right","Lower timeframes have no levels","It is required by brokers"],a:0,w:"Bigger levels, bigger audience."},
   {q:"Which level has the most evidence?",o:["One where price reacted clearly more than once","A round number price passed straight through","The open of the first candle","Any price you like"],a:0,w:"Repeated reactions add evidence."},
   {q:"The old high was 5,095.25 and the retest low 5,090.50. How should you treat the level?",o:["As an area from about 5,090.50 to 5,095.25","As exactly 5,093.00 and nothing else","As two unrelated levels","As unimportant"],a:0,w:"Levels are areas."}]},
 "an3-flip":{t:"Flips, key versus minor levels",min:6,body:[
  "A support and resistance flip happens when a broken level changes role: old resistance, once broken, is retested from above and holds as support (or old support, once broken, holds as resistance). Flips are among the clearest signs that a level matters.",
  "Not every line deserves to stay on the chart. Key levels have major swings, repeated reactions or flips. Minor levels have one small reaction, or none. A chart covered in lines makes every price look important, which means none is.",
  "A useful habit: before each session, remove any level price has passed straight through, and any level with only one small reaction that is far from current price. Keep the few that would change your decision if price arrived there."],
  so:"Flips show a level matters. Keep only key levels: major swings, repeated reactions and flips. Remove the rest.",
  quiz:[{q:"Old resistance is broken, then price comes back down to it and bounces. What is this?",o:["A support and resistance flip","A failed breakout","A gap","A range"],a:0,w:"The level changed role."},
   {q:"Price passed straight through a level twice without reacting. What should you do with it?",o:["Remove it","Mark it as key","Draw two more nearby","Trade every touch"],a:0,w:"No reactions, no evidence."},
   {q:"Why avoid too many lines?",o:["If every price looks important, none stands out","Lines cost money","Charts break","Brokers forbid it"],a:0,w:"Clutter hides the key levels."}]},
 "an3-range":{t:"Ranges, boundaries and the middle",min:6,body:[
  "A range is a market moving sideways between a ceiling and a floor. The boundaries are the range high (resistance) and the range low (support), each tested several times. Inside a range, structure is mixed: higher highs and lower lows alternate and mean little.",
  "The best locations in a range are its boundaries: buying near the floor or selling near the ceiling gives a clear invalidation just beyond the boundary and room to the other side. The middle of a range is a poor location: there is no nearby level to define the risk, and the opposite boundary may be too close for a worthwhile target.",
  "Before taking any trade, ask where price is within the bigger range. A setup that looks perfect on the 5m chart is still a mid-range trade if it sits halfway between 4H support and resistance."],
  so:"Ranges have a floor and a ceiling. Trade near the boundaries, not in the middle, where risk is hard to define and room is limited.",
  quiz:[{q:"In a range between 4,980 and 5,020, where is the poorest location for a long?",o:["Around 5,000, the middle","Near 4,982 after a rejection","Near the floor with a stop below it","None: every location is equal"],a:0,w:"No nearby level, limited room."},
   {q:"Why is a long near the range floor a better location?",o:["The stop can sit just below the floor, with room to the ceiling","It always wins","The middle is closed","Floors never break"],a:0,w:"Clear risk, clear room."},
   {q:"A 5m setup looks perfect but sits halfway between 4H support and resistance. What is it?",o:["A mid-range trade, so lower quality","A guaranteed winner","A reversal","A BOS"],a:0,w:"Location comes from the higher timeframe."}]},
 "an3-refine":{t:"Refining levels on lower timeframes",min:5,body:[
  "A 4H level is a band. Lower timeframes show where inside the band the reactions actually happened. Open the 15m chart at each reaction to the level, find the exact high or low, and use those to define a tighter area.",
  "Refining helps with two things: it shows where a stop would sit beyond the area, and it shows where price would have to close to break the level. A tight, well-defined area allows a smaller stop, and so a larger position for the same risk (Course 2, Module 8).",
  "Do not over-refine. If reactions on the 15m are spread over 5 points, the area is about 5 points wide. Squeezing it into a single price makes it look more precise than it is."],
  so:"Use the 15m reactions inside a 4H level to define a tighter area, with clear prices for breaks and stops. Do not pretend it is more precise than it is.",
  quiz:[{q:"Why refine a 4H level on the 15m?",o:["To find where reactions actually happened and define a tighter area","To change the 4H trend","To find more levels","To avoid using stops"],a:0,w:"Precision where it helps."},
   {q:"How does a tighter area help risk?",o:["A smaller stop allows a larger size for the same dollar risk","It removes risk","It guarantees the level holds","It has no effect"],a:0,w:"Sizing from Course 2."},
   {q:"Reactions inside a level are spread over 5 points. How wide is the area?",o:["About 5 points","Exactly 1 tick","50 points","Zero"],a:0,w:"Do not over-refine."}]},
 "an4-zones":{t:"Buying pressure, selling pressure and zones",min:7,body:[
  "Prices move when one side is more eager than the other. When buyers are willing to pay up faster than sellers will sell, price rises quickly. A supply and demand zone marks the area where that imbalance began.",
  "A demand zone is an area where buyers clearly took control: price paused, then left the area upward with force. A supply zone is the opposite: price paused, then left downward with force. The pause is called the base; the forceful move away is the impulsive departure, often with displacement (Module 1).",
  "The idea is that some orders may remain at that price: traders who missed the move, or institutions that could not fill everything at once. When price returns to the zone, those orders may react again. This is a reason to watch the zone, never a guarantee it will hold."],
  so:"A zone marks where an imbalance began: a base, then an impulsive departure. Demand zones lead to rises; supply zones lead to drops.",
  quiz:[{q:"What is a demand zone?",o:["An area where price paused, then left upward with force","Any low on the chart","A news release","A moving average"],a:0,w:"Buyers took control there."},
   {q:"What is the base?",o:["The pause of small candles before the impulsive departure","The first candle of the day","The 200 EMA","The spread"],a:0,w:"The area the zone is drawn on."},
   {q:"Price returns to a demand zone. What does that mean?",o:["A reason to watch for a reaction, not a guarantee","A guaranteed bounce","A guaranteed break","Nothing"],a:0,w:"Zones are areas of interest."}]},
 "an4-forms":{t:"The four formations",min:7,body:[
  "Zones come in four basic formations, named after the move in, the base, and the move out. Rally-base-rally (RBR): price rises, pauses, then rises again. It is a continuation demand zone. Drop-base-drop (DBD): price falls, pauses, falls again: a continuation supply zone.",
  "Drop-base-rally (DBR): price falls, pauses, then rallies hard. It is a reversal demand zone, because the direction changed there. Rally-base-drop (RBD): price rises, pauses, then drops hard: a reversal supply zone.",
  "Drawing a zone: for demand, the lower line (the distal line) goes at the lowest wick of the base, and the upper line (the proximal line) at the highest candle body in the base. For supply, the upper (distal) line goes at the highest wick of the base, and the lower (proximal) line at the lowest body. Draw on the base only, not on the move in or the move out."],
  so:"RBR and DBD are continuation zones; DBR and RBD are reversal zones. Draw from the base\u2019s extreme wick to its nearest body edge.",
  quiz:[{q:"Price falls, pauses, then rallies hard. Which formation?",o:["Drop-base-rally (DBR)","Rally-base-rally (RBR)","Drop-base-drop (DBD)","Rally-base-drop (RBD)"],a:0,w:"A reversal demand zone."},
   {q:"Which formations are continuation zones?",o:["RBR and DBD","DBR and RBD","Only DBR","None"],a:0,w:"The move out continues the move in."},
   {q:"Where does the distal line of a demand zone go?",o:["At the lowest wick of the base","At the top of the rally","At the first candle\u2019s open","Anywhere nearby"],a:0,w:"The far edge of the zone."}]},
 "an4-imb":{t:"Imbalances and what makes a departure impulsive",min:5,body:[
  "An imbalance is a stretch of price where one side so overwhelmed the other that the market moved without trading much in between. On a chart, it often shows as large candles in a row, closing near their extremes, with little overlap between them.",
  "A departure counts as impulsive when it travels clearly further and faster than the candles in the base: as a rough guide, several candles in a row, each larger than the base candles, closing in the direction of the move. A slow, overlapping drift away from an area is not impulsive, so the area is not a zone.",
  "The stronger the departure, the clearer the imbalance, and the more attention the zone deserves. Module 5 turns this into a rubric for ranking zones."],
  so:"An impulsive departure is fast, large and one-directional. Without it, there is no zone, only a pause.",
  quiz:[{q:"Which departure is impulsive?",o:["Several large candles closing near their extremes in one direction","Small overlapping candles drifting away","A single doji","A sideways range"],a:0,w:"Force shows imbalance."},
   {q:"Price pauses, then drifts away slowly with overlapping candles. Is the pause a zone?",o:["No: there is no impulsive departure","Yes, always","Only on Fridays","Yes, a strong one"],a:0,w:"No force, no zone."},
   {q:"What does a stronger departure suggest?",o:["A clearer imbalance, so the zone deserves more attention","A guaranteed reaction","Nothing at all","A weaker zone"],a:0,w:"Evidence, not certainty."}]},
 "an4-limits":{t:"Zones versus support and resistance, and their limits",min:5,body:[
  "Support and resistance are levels where price reacted. Zones are areas where an imbalance began. They often overlap, and the strongest areas are both: a demand zone sitting on an old 4H level that has flipped to support.",
  "The difference matters in two ways. A level is about where price turned; a zone is about where the move started. And a zone is drawn from one specific base, so it has clear edges for a stop and a break.",
  "Zone analysis has limits. Zones fail often. Different traders draw them differently. And because zones are easy to find after the fact, it is easy to fool yourself in hindsight. Treat a zone as an area of interest that needs confirmation (Module 8), never as an instruction to buy or sell."],
  so:"Levels show where price turned; zones show where moves began. The best areas are both. Zones fail often and always need confirmation.",
  quiz:[{q:"What is the strongest kind of area?",o:["A zone that sits on a key 4H level","Any zone on a 1-minute chart","A level price passed through","A round number"],a:0,w:"Two kinds of evidence agree."},
   {q:"What is a limit of zone analysis?",o:["Zones fail often and are easy to find in hindsight","Zones never fail","Zones predict the future","There are no limits"],a:0,w:"Be honest about the evidence."},
   {q:"Price reaches a demand zone. What should you do?",o:["Watch for confirmation before acting","Buy immediately","Sell immediately","Remove your stop"],a:0,w:"Zones are areas of interest."}]}
});
Object.assign(LABINFO,{
 "sr-draw":{t:"Draw the 4H key levels",brief:"The synthetic 4H chart from Module 2. Tap the chart to place a horizontal level, or type a price. Mark the two prices where the market reacted more than once.",goal:"Mark both key levels with no more than 4 lines."},
 "sr-clean":{t:"Remove unnecessary levels",brief:"Seven levels have been drawn on the 4H chart. Keep only the key ones.",goal:"Keep exactly the key levels."},
 "sr-range":{t:"Mark the range boundaries",brief:"A synthetic 1-hour market moving sideways. Set the range high and the range low.",goal:"Place both boundaries."},
 "sr-refine":{t:"Refine a 4H level on the 15-minute chart",brief:"The key 4H level near 5,095, seen on the 15-minute chart at its first reaction and at its retest. Read the exact prices and define the refined area.",goal:"Answer all 3."},
 "sr-mid":{t:"Spot mid-range entries to avoid",brief:"Five planned trades on the range chart, marked A to E. Decide which locations are sound and which to avoid.",goal:"Judge all 5."},
 "sd-label":{t:"Label the zone chart",brief:"Drag each label onto the right part of the chart. Or select a label, then select the place it belongs.",goal:"Place all 4 labels."},
 "sd-form":{t:"Identify the formations",brief:"Five synthetic charts. Name each formation, or say it is not a zone.",goal:"Name all 5."},
 "sd-draw":{t:"Draw zone rectangles",brief:"Draw a demand zone and a supply zone by setting the proximal and distal lines of each.",goal:"Draw both zones correctly."},
 "sd-match":{t:"Match formations to scenarios",brief:"Six descriptions. Choose the formation each one describes, and whether it is continuation or reversal.",goal:"Match all 6."},
 "sd-bad":{t:"Spot badly drawn zones",brief:"Five zones drawn by other learners. Decide which are well drawn, and what is wrong with the others.",goal:"Judge all 5."}
});

/* ---------- Course 3 round 3: modules 5 and 6 ---------- */
Object.assign(LESSONS,{
 "an5-fresh":{t:"Fresh versus tested zones",min:6,body:[
  "A fresh zone is one price has not returned to since it formed. A tested zone has been revisited at least once. The common idea is that each visit uses up some of the orders that created the zone, so later reactions tend to be weaker.",
  "You can often see this on a chart: the first bounce from a zone is large, the second smaller, the third smaller still, until price closes straight through. A zone that has been tested several times is less likely to hold, and a break of it can be forceful.",
  "Freshness is one piece of evidence, not a rule. Fresh zones still fail, and tested zones sometimes hold. That is why the next lessons combine several pieces of evidence into a rubric instead of relying on one."],
  so:"Fresh zones have not been revisited; tested zones have. Each test tends to weaken a zone. Freshness is evidence, not a guarantee.",
  quiz:[{q:"What is a fresh zone?",o:["One price has not returned to since it formed","One that formed today","One with a big base","One on a 1-minute chart"],a:0,w:"Untouched since it formed."},
   {q:"Why might tested zones be weaker?",o:["Each visit may use up some of the orders that created the zone","They are older","Brokers remove them","They are always wrong"],a:0,w:"Fewer orders left."},
   {q:"Is a fresh zone guaranteed to hold?",o:["No: it is one piece of evidence","Yes, always","Only in uptrends","Only on Mondays"],a:0,w:"Combine evidence."}]},
 "an5-strength":{t:"Departure strength, width and time at base",min:6,body:[
  "Three features of the zone itself carry weight. Strength of departure: did price leave with several large candles (displacement), or only a moderate push? A stronger departure suggests a bigger imbalance.",
  "Time at base: a short base of one to three candles suggests orders were filled quickly and price had to leave. A long base, with many candles, suggests the market was balanced for a while, which weakens the case that one side was in control.",
  "Width: a narrow zone gives a precise area and a small stop; a very wide zone gives a vague area and a large stop. If a zone is so wide that a sensible stop beyond it would be too big for your risk limit, the zone may still matter for analysis but does not suit a trade."],
  so:"Stronger departures, shorter bases and narrower zones make better zones. A zone too wide for your risk limit may matter, but is not tradeable.",
  quiz:[{q:"Which base is stronger evidence?",o:["Two candles, then a forceful departure","Twelve sideways candles, then a slow drift","A single doji with no departure","A gap"],a:0,w:"Short base, strong departure."},
   {q:"A zone is 20 points wide and your risk limit fits a 6-point stop. What follows?",o:["The zone may matter for analysis, but it does not suit a trade","Trade it with a 6-point stop inside the zone","Double the risk limit","Remove the stop"],a:0,w:"The stop must fit beyond the zone."},
   {q:"What does a long base suggest?",o:["The market was balanced for a while","One side was clearly in control","The zone is guaranteed","Nothing at all"],a:0,w:"Balance weakens the case."}]},
 "an5-context":{t:"Structure, higher-timeframe alignment and invalidation",min:6,body:[
  "Context often matters more than the zone\u2019s shape. Structural significance: did the departure from the zone break structure? A demand zone whose rally broke an external swing high (a BOS) started a meaningful move; one whose rally broke nothing started a small one.",
  "Higher-timeframe alignment: a demand zone in a 4H uptrend, sitting on a 4H key level, has the bigger picture on its side. A demand zone in a 4H downtrend is countertrend: it may still produce a bounce, but expect less.",
  "Invalidation: a demand zone is invalidated when a candle closes below its distal line; a supply zone when a candle closes above its distal line. A wick through the distal line that closes back inside is not invalidation, and may be a sweep (Module 6). Once invalidated, remove the zone."],
  so:"Prefer zones whose departure broke structure and that align with the 4H. A close beyond the distal line invalidates a zone; a wick does not.",
  quiz:[{q:"Which demand zone has more structural significance?",o:["One whose rally broke an external swing high","One whose rally broke nothing","One in the middle of a range","One drawn on the move out"],a:0,w:"A BOS from the zone."},
   {q:"When is a demand zone invalidated?",o:["When a candle closes below its distal line","When a wick touches its proximal line","After one hour","Never"],a:0,w:"Closes, not wicks."},
   {q:"A demand zone sits in a 4H downtrend. What is it?",o:["Countertrend: a bounce is possible, but expect less","Guaranteed to hold","Invalidated","A supply zone"],a:0,w:"The bigger picture is against it."}]},
 "an5-refine":{t:"Refining, nesting and choosing zones",min:6,body:[
  "A wide zone on a higher timeframe often contains a smaller, nested zone on a lower timeframe: usually the last small base just before the departure. Refining means using that nested zone instead of the whole wide one.",
  "The trade-off is simple. A refined zone gives a smaller stop, and so a larger position for the same risk. But price may pierce a tight zone and still hold the wider one, stopping you out before the move. Neither choice is free; your testing (Module 11) decides which suits you.",
  "Not every zone deserves a trade. Many are weak, tested, countertrend or mid-range. A short checklist, such as the rubric in this module\u2019s first activity, filters most of them out. Fewer, better zones is the aim."],
  so:"Refining uses the nested zone just before the departure: smaller stop, but more chance of being pierced. Filter zones with a rubric and trade few.",
  quiz:[{q:"What is a nested zone?",o:["A smaller zone inside a wider one, usually the last base before the departure","Two zones on different markets","A zone drawn twice","A supply zone inside a demand zone"],a:0,w:"Zones within zones."},
   {q:"What is the cost of refining a zone?",o:["Price may pierce the tight zone and stop you out while the wider zone holds","There is no cost","It increases the stop","It removes the zone"],a:0,w:"Tighter means easier to pierce."},
   {q:"Should every zone be traded?",o:["No: filter for the few with the strongest evidence","Yes, every one","Only the widest","Only the oldest"],a:0,w:"Fewer, better zones."}]},
 "an6-what":{t:"What liquidity means, and where stops sit",min:6,body:[
  "Liquidity is the supply of orders waiting to be filled. To buy a large amount, a trader needs many sellers; to sell a large amount, many buyers. Some of the most reliable clusters of orders are stop-losses, because traders place them in predictable places.",
  "Buy-side liquidity sits above highs: the stops of traders who are short (a buy stop closes a short), and the buy-stop entry orders of breakout traders. Sell-side liquidity sits below lows: the stops of traders who are long, and sell-stop breakout entries.",
  "Common stop areas are just beyond obvious swing highs and lows, beyond equal highs and lows, beyond the previous session\u2019s high and low, and beyond round numbers. Price often travels to these areas, because that is where large orders can be filled."],
  so:"Liquidity is waiting orders. Buy-side liquidity sits above highs; sell-side liquidity sits below lows. Stops cluster just beyond obvious levels.",
  quiz:[{q:"Where is buy-side liquidity?",o:["Above highs, where shorts\u2019 stops and breakout buy orders sit","Below lows","In the middle of the range","At the open"],a:0,w:"A buy stop closes a short."},
   {q:"Where do traders who are long usually place stops?",o:["Below a recent low","Above a recent high","At the target","Nowhere"],a:0,w:"So sell-side liquidity sits below lows."},
   {q:"Why does price often travel to obvious highs and lows?",o:["Many orders wait there, so large trades can be filled","Prices like round shapes","It is random","Brokers move it there"],a:0,w:"That is where the liquidity is."}]},
 "an6-pools":{t:"Equal highs and lows, and session highs and lows",min:5,body:[
  "Equal highs are two or more swing highs at almost the same price; equal lows are the same below. They look like strong resistance or support, so many traders place stops just beyond them. That makes them obvious pools of liquidity.",
  "The previous session\u2019s high and low (for example, yesterday\u2019s regular-session high and low) are watched by many traders and attract stops and breakout orders too. So do the Asia and London session highs and lows for a New York trader (Module 7).",
  "\u201cEqual\u201d is a matter of degree: on an index future, highs within about a point of each other are usually treated as equal. The more obvious the level, the more liquidity is likely to sit beyond it."],
  so:"Equal highs and lows, and previous session highs and lows, are obvious places for stops: pools of liquidity.",
  quiz:[{q:"Why are equal lows a pool of liquidity?",o:["They look like strong support, so many stops sit just below them","They are always broken","They never matter","They show volume"],a:0,w:"Obvious levels attract stops."},
   {q:"Two swing highs at 5,062.00 and 5,062.25. What are they?",o:["Equal highs","A gap","A supply zone","Unrelated"],a:0,w:"Within about a point."},
   {q:"Which is a common liquidity level for a New York trader?",o:["The previous session\u2019s high","A random candle\u2019s open","The middle of a candle","The 13th candle"],a:0,w:"Widely watched, so widely used for stops."}]},
 "an6-sweep":{t:"Sweeps versus genuine breakouts",min:6,body:[
  "A liquidity sweep is a move just beyond a liquidity level that fills the stops there and then reverses back inside. On a chart, it is often a wick beyond the level with a close back inside, or a close beyond followed straight away by a close back inside.",
  "A genuine breakout closes beyond the level and keeps going: the next candles hold beyond it, often with displacement, and a retest of the level holds from the other side (Course 2).",
  "You usually cannot tell which it is while it is happening. A wick that is still forming might close beyond the level; a close beyond might be reversed by the next candle. That is why the decision waits for closes, and why the next lesson adds confirmation."],
  so:"A sweep goes beyond a liquidity level and comes back inside. A breakout closes beyond and holds. You often cannot tell until candles close.",
  quiz:[{q:"A candle wicks below equal lows and closes back above them. What is it most likely?",o:["A sweep of sell-side liquidity","A genuine breakdown","A bullish BOS","A gap"],a:0,w:"Beyond, then back inside."},
   {q:"What does a genuine breakout look like?",o:["A close beyond the level that holds, often with displacement","A wick that closes back inside","A doji","A small base"],a:0,w:"It keeps going."},
   {q:"Price is pushing below equal lows and the candle has not closed. What can you say?",o:["Not enough information yet: wait for the close","It is certainly a sweep","It is certainly a breakdown","Buy now"],a:0,w:"Decide on closes."}]},
 "an6-confirm":{t:"Confirmation after a sweep",min:6,body:[
  "A sweep alone is not an entry. Many sweeps are followed by further moves in the same direction. In this course\u2019s model, a bullish idea after a sweep of sell-side liquidity needs confirmation: a change of character upward on the lower timeframe, meaning a close above the last lower high.",
  "Entering on the sweep wick itself is anticipation: guessing that the sweep will reverse before the market shows it. It can work, but over many trades it means taking every sweep, including the ones that turn into breakdowns.",
  "After confirmation, the stop usually sits just beyond the sweep\u2019s extreme, and targets often sit at the opposite pool of liquidity: after a sweep of equal lows, equal highs or the previous session\u2019s high. Module 8 builds the full entry sequence."],
  so:"Sweep, then CHoCH, then consider an entry. Entering on the sweep itself is anticipation. Stops go beyond the sweep; targets at the opposite liquidity.",
  quiz:[{q:"Price sweeps equal lows. What confirms a bullish idea in this model?",o:["A close above the last lower high (CHoCH up)","The sweep wick itself","A red candle","Nothing; enter at once"],a:0,w:"Confirmation comes after the sweep."},
   {q:"What is buying on the sweep wick before any confirmation?",o:["Anticipation","Confirmation","A BOS","Risk management"],a:0,w:"Guessing the reversal."},
   {q:"After a bullish sweep and CHoCH, where does the stop usually go?",o:["Just beyond the sweep\u2019s low","At the equal highs","In the middle of the range","No stop needed"],a:0,w:"Beyond the extreme."}]}
});
Object.assign(LABINFO,{
 "zn-rank":{t:"Rank zones with a rubric",brief:"Three synthetic demand zones, each described with its evidence. Score each against the five-point rubric, then choose the zone that deserves the most attention.",goal:"Score all 15 boxes correctly and choose the strongest zone."},
 "zn-refine":{t:"Refine a broad zone",brief:"A wide demand zone with a nested base inside it. Choose the refined zone, then compare the stop and size for each with a $100 risk limit on MES.",goal:"Answer all 5."},
 "zn-inval":{t:"Fresh, tested or invalidated?",brief:"Five synthetic charts, each with a zone and what price did next. Decide the zone\u2019s status.",goal:"Judge all 5."},
 "zn-fresh":{t:"Compare fresh and tested zones",brief:"One synthetic demand zone visited several times. Watch what happens to each bounce.",goal:"Answer all 3."},
 "lq-label":{t:"Label liquidity areas",brief:"A synthetic 15-minute session with five levels drawn. Decide whether each is buy-side or sell-side liquidity.",goal:"Label all 5."},
 "lq-equal":{t:"Spot equal highs and lows",brief:"Six swing points are marked on the chart. Select the two that form equal highs and the two that form equal lows.",goal:"Find both pairs."},
 "lq-sweep":{t:"Sweep or breakout?",brief:"Five synthetic moments at a liquidity level. Decide whether each is a sweep, a genuine breakout, or not clear yet.",goal:"Answer all 5."},
 "lq-replay":{t:"Replay a sweep with confirmation",brief:"The synthetic session revealed one candle at a time. Wait, or go long when the model\u2019s confirmation appears. You are graded on the timing of the decision, not the outcome.",goal:"Enter on the confirmation candle."},
 "lq-early":{t:"Spot entries made before confirmation",brief:"Five entries after a sweep. Decide whether each waited for confirmation.",goal:"Judge all 5."}
});

/* ---------- Course 3 round 4: modules 7 and 8 ---------- */
Object.assign(LESSONS,{
 "an7-profile":{t:"Volume versus price, and the volume profile",min:7,body:[
  "Ordinary volume bars, under a chart, show how much traded in each period of time. A volume profile turns that sideways: it shows how much traded at each price, as horizontal bars beside the chart. Long bars mark prices where a lot of trading happened; short bars mark prices the market passed through quickly.",
  "A fixed range volume profile (FRVP) measures only the candles you choose: a single session, one swing, or a range. Choosing the range is part of the analysis: a profile of the whole week answers a different question from a profile of this morning.",
  "Volume profiles in this course are calculated from synthetic candles, by spreading each candle\u2019s volume evenly across its high-to-low range. Real platforms use actual trades at each price, so their profiles are more detailed, but the ideas are the same."],
  so:"A volume profile shows how much traded at each price. A fixed range profile measures only the candles you choose, so choose the range deliberately.",
  quiz:[{q:"What does a volume profile show?",o:["How much traded at each price","How much traded in each hour","The future price","The spread"],a:0,w:"Volume by price, not by time."},
   {q:"What is a fixed range volume profile?",o:["A profile measured over candles you choose","A profile that never changes","An indicator for options","A moving average"],a:0,w:"You anchor the range."},
   {q:"A long horizontal bar at 5,050 means\u2026",o:["A lot of trading happened at 5,050","Price will return to 5,050","5,050 is the high","Nothing traded there"],a:0,w:"Long bars mark heavy trading."}]},
 "an7-value":{t:"POC, value area, and high- and low-volume areas",min:7,body:[
  "The point of control (POC) is the single price with the most volume: where the market spent the most effort. The value area is the band of prices around the POC that holds about 70% of the volume. Its top is the value area high (VAH) and its bottom the value area low (VAL).",
  "High-volume nodes (HVNs) are prices with lots of trading. The market found them fair and tends to slow down and chop around them. Low-volume nodes (LVNs) are prices with little trading. The market moved through them quickly, and often does again.",
  "These are areas of interest, like levels and zones. A POC or VAH that lines up with a 4H key level or a zone adds evidence; on its own it is just a place where a lot happened."],
  so:"POC: most traded price. Value area: about 70% of volume, between VAL and VAH. HVNs slow price down; LVNs let it move fast.",
  quiz:[{q:"What is the point of control?",o:["The price with the most volume","The highest price","The opening price","The value area high"],a:0,w:"Most traded price."},
   {q:"About how much of the volume sits inside the value area?",o:["70%","10%","100%","30%"],a:0,w:"By the usual convention."},
   {q:"How does price tend to behave at a low-volume node?",o:["It moves through quickly","It always stops","It reverses","It stays for hours"],a:0,w:"Little trading happened there before."}]},
 "an7-accept":{t:"Acceptance and rejection",min:6,body:[
  "Acceptance means the market spends time and trades volume at a new price: several candles close beyond the previous value area and stay there. It suggests the market now finds those prices fair, and value may be moving.",
  "Rejection means price moves beyond the value area, or a key level, but quickly returns: a wick beyond VAH or VAL, followed by closes back inside. A rejected move often rotates back towards the POC.",
  "A simple framework: if price opens outside yesterday\u2019s value area and is accepted there, look for continuation away from it. If it pokes outside and is rejected, look for a rotation back through value. Both ideas still need the structure and confirmation from earlier modules."],
  so:"Acceptance: time and volume beyond value, so value may be moving. Rejection: a quick return inside, often rotating towards the POC.",
  quiz:[{q:"Price closes above yesterday\u2019s VAH for several candles and trades heavy volume there. What is this?",o:["Acceptance above value","Rejection","A sweep","Nothing"],a:0,w:"Time and volume at the new price."},
   {q:"Price wicks above VAH, then closes back inside. What is it?",o:["Rejection","Acceptance","A BOS","A gap"],a:0,w:"A quick return."},
   {q:"After a rejection above VAH, where might price rotate?",o:["Back towards the POC","Always to a new high","Nowhere","To the previous week\u2019s open"],a:0,w:"Rotation through value."}]},
 "an7-sessions":{t:"New York, London and Asia sessions",min:6,body:[
  "Futures trade nearly 24 hours, but activity follows the world\u2019s trading centres. The Asia session (roughly 6 p.m. to 3 a.m. New York time) is usually quiet for US index futures, with narrow ranges and low volume. London (roughly 3 a.m. to 8 a.m. New York time) brings more volume and often the first real move. The New York session, especially from the 9:30 a.m. open, usually has the most volume.",
  "Session highs and lows are liquidity levels (Module 6). A New York trader often watches the Asia high and low and the London high and low: price commonly sweeps one of them before the main move of the day.",
  "Combining profile with key levels: mark the previous session\u2019s POC, VAH and VAL, the Asia and London highs and lows, and your 4H levels and zones. Where several line up, you have a strong area of interest. Where none do, you are likely mid-range."],
  so:"Asia is usually quiet, London brings the first move, New York the most volume. Session highs and lows are liquidity; combine them with profile and 4H levels.",
  quiz:[{q:"Which session usually has the most volume in US index futures?",o:["New York","Asia","None","It is always equal"],a:0,w:"Especially from the 9:30 open."},
   {q:"Why does a New York trader watch the Asia high and low?",o:["They are liquidity levels often swept before the main move","They predict the close","They are always broken","They set the spread"],a:0,w:"Session extremes attract stops."},
   {q:"A 4H demand zone, the previous VAL and the London low all sit at 5,040. What is it?",o:["A strong area of interest, with several kinds of evidence","Mid-range","Meaningless","A guaranteed bounce"],a:0,w:"Confluence of evidence, never a guarantee."}]},
 "an8-context":{t:"Context and the area of interest",min:6,body:[
  "The Course 3 entry model is a sequence of evidence. It begins before any entry chart: higher-timeframe context from your top-down analysis (Module 2) gives a bias, and an area of interest (AOI) gives a place. An AOI is a strong zone or level, ideally several aligned: a 4H or 1H zone on a key level, near a profile level, beyond a pool of liquidity.",
  "Then comes the hardest step: waiting for price to arrive. Most of the time price is not at your AOI, and the model says do nothing. Trades taken away from the AOI are mid-range trades, whatever the 3-minute chart looks like.",
  "Write the AOI and the bias down before the session. If price arrives, you look for the rest of the sequence. If it does not, there is no trade, and that is the model working."],
  so:"Bias from the higher timeframe, an area of interest from zones and levels, then wait for price to arrive. No arrival, no trade.",
  quiz:[{q:"What comes first in the entry model?",o:["Higher-timeframe context and bias","A 1-minute entry signal","The target","The confirmation candle"],a:0,w:"Context before detail."},
   {q:"What is an area of interest?",o:["A strong zone or level where you will look for a setup","Any price on the chart","The middle of a range","A news headline"],a:0,w:"A planned place."},
   {q:"Price never reaches your AOI today. What does the model say?",o:["No trade","Trade somewhere else on the chart","Move the AOI to the current price","Double up tomorrow"],a:0,w:"Waiting is part of the model."}]},
 "an8-confirm":{t:"Sweep, CHoCH, lower-timeframe zone and retest",min:7,body:[
  "When price reaches the AOI, the model looks for the lower-timeframe sequence. For a long: price sweeps some sell-side liquidity into the AOI (Module 6). Then the 5m or 3m chart makes a CHoCH: a close above its last lower high. That is the first evidence that buyers are stepping in.",
  "The move that made the CHoCH started from a small base. That base is the lower-timeframe (LTF) demand zone: draw it with proximal and distal lines, exactly as in Module 4. A later BOS above the next high adds more evidence but is not required.",
  "Then wait for a retest: price pulls back into the LTF zone. The retest gives a location close to the invalidation, so the stop can be small. If price closes below the LTF zone and the sweep low, the idea is invalidated."],
  so:"At the AOI: sweep, then a lower-timeframe CHoCH, then mark the LTF zone the CHoCH came from, then wait for a retest of it.",
  quiz:[{q:"After a sweep into the AOI, what is the next piece of evidence for a long?",o:["A lower-timeframe CHoCH upward","A 4H BOS","The target being hit","A gap"],a:0,w:"The first sign buyers stepped in."},
   {q:"What is the lower-timeframe demand zone?",o:["The small base the CHoCH move started from","The top of the rally","The AOI itself","Any red candle"],a:0,w:"Drawn as in Module 4."},
   {q:"Why wait for a retest of the LTF zone?",o:["It gives a location close to invalidation, so the stop is small","It guarantees a win","It removes the need for a stop","It is faster"],a:0,w:"Better location, smaller risk."}]},
 "an8-candle":{t:"Confirmation candles",min:5,body:[
  "The last piece of evidence is a confirmation candle in the LTF zone. For a long, a valid confirmation candle closes upward, in the upper part of its own range, and above the previous candle\u2019s high. Two common examples: a bullish engulfing candle, and a candle with a long lower wick that closes near its high.",
  "Not valid: a doji (no decision), a small candle closing in the middle of its range, or a candle that closes below the LTF zone (that is invalidation, not confirmation). For a short, everything is mirrored.",
  "The confirmation candle exists so you act on what the market has done, not on what you hope it will do. Entering before it is anticipation (Module 6)."],
  so:"A valid long confirmation closes up, near its high, above the previous candle\u2019s high, inside the LTF zone. Dojis and weak closes do not count.",
  quiz:[{q:"Which is a valid long confirmation candle?",o:["A bullish candle closing near its high, above the previous high","A doji","A bearish candle closing below the zone","A small candle closing mid-range"],a:0,w:"Direction, strength and a break of the prior high."},
   {q:"A candle closes below the LTF zone and the sweep low. What is it?",o:["Invalidation","Confirmation","A retest","A BOS up"],a:0,w:"The idea is wrong."},
   {q:"Why wait for the confirmation candle?",o:["To act on what the market has done, not on hope","To get a worse price","Because brokers require it","It never matters"],a:0,w:"Evidence, not anticipation."}]},
 "an8-trade":{t:"Invalidation, stop, target and the full sequence",min:6,body:[
  "Entry is at the confirmation candle\u2019s close. The stop goes one tick beyond the more extreme of the sweep\u2019s low and the LTF zone\u2019s distal line: below that price, the idea is invalid. Size comes from Course 2: contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down.",
  "The target goes at the next significant opposing level or pool of liquidity: a 1H swing high, equal highs, or the previous session high. If that target is less than 2R away, there is not enough room, and the trade is skipped (Module 9).",
  "The whole long sequence: 4H bias and context; AOI; wait for arrival; sweep; CHoCH; LTF zone; retest; confirmation candle; entry, stop, target. A short mirrors every step. Each step must be seen, in order. Skipping steps turns the model into guesswork."],
  so:"Enter on the confirmation close, stop one tick beyond the sweep or zone, target the next opposing liquidity, and skip anything under 2R.",
  quiz:[{q:"Where does the stop go for a long in this model?",o:["One tick below the lower of the sweep low and the LTF zone\u2019s distal line","At a round number","At the confirmation candle\u2019s open","No stop"],a:0,w:"Beyond the invalidation."},
   {q:"The nearest opposing liquidity is 1.4R away. What does the model say?",o:["Skip: not enough room","Take it anyway","Double the size","Move the stop closer"],a:0,w:"At least 2R."},
   {q:"How does the short version of the model work?",o:["Every step is mirrored","It is a completely different model","Shorts need no confirmation","Shorts need no stop"],a:0,w:"Same sequence, opposite direction."}]}
});
Object.assign(LABINFO,{
 "vp-build":{t:"Construct a volume profile",brief:"The synthetic session from Module 6. Add each candle\u2019s volume to the profile and watch it grow beside the chart.",goal:"Build the whole profile and answer the question."},
 "vp-label":{t:"Label POC, VAH and VAL",brief:"The finished profile with three lines drawn on it. Name each line, then answer two questions about the profile.",goal:"Answer all 5."},
 "vp-range":{t:"Choose the profile range",brief:"A fixed range profile measures only the candles you pick. Anchor it twice, then compare.",goal:"Set both ranges and answer the question."},
 "vp-sess":{t:"Compare session profiles",brief:"One synthetic day split into Asia, London and New York sessions, each with its own profile.",goal:"Answer all 4."},
 "vp-react":{t:"Value-area reactions",brief:"Five situations at the previous session\u2019s value area. Decide what each reaction suggests.",goal:"Answer all 5."},
 "em-order":{t:"Assemble the entry sequence",brief:"The ten steps of the long entry model are shuffled. Put them in order using the Up and Down buttons.",goal:"Put all 10 in order."},
 "em-cand":{t:"Valid confirmation candles",brief:"Six candles in a lower-timeframe demand zone. Decide which are valid long confirmations.",goal:"Judge all 6."},
 "em-ltf":{t:"Mark the lower-timeframe zone",brief:"A synthetic 3-minute chart after a sweep and a CHoCH. Choose the correct lower-timeframe demand zone, then set its lines.",goal:"Answer both."},
 "em-build":{t:"Build long and short trades",brief:"Two complete synthetic setups, one long and one short. Work out the entry, stop, risk, target and reward-to-risk for each.",goal:"Complete both trades."},
 "em-ant":{t:"Confirmation versus anticipation",brief:"Six entries at an area of interest. Decide whether each waited for the model\u2019s evidence.",goal:"Judge all 6."},
 "em-replay":{t:"Replay full setups",brief:"Three synthetic 3-minute replays, one candle at a time: a long, a short, and one more. Wait, or enter when the whole sequence is complete. Graded on decisions, not outcomes.",goal:"Make the right decision on all 3."}
});

/* ---------- Course 3 round 5: modules 9 and 10 ---------- */
Object.assign(LESSONS,{
 "an9-align":{t:"Trend alignment, higher-timeframe levels and the 200 EMA",min:7,body:[
  "Confluence means several independent pieces of evidence pointing the same way at the same place. The first piece is trend alignment: is the 4H trend, the 1H trend and the entry-timeframe signal all in one direction? A long with all three rising has more support than a long against a falling 4H.",
  "Higher-timeframe levels are the second piece: a 4H key level, a 1H swing, the previous day\u2019s high or low. Many traders also watch the 200-period exponential moving average (200 EMA) on the 1H or 4H chart. Price above a rising 200 EMA is one more sign of an uptrend; price near it is one more possible area of interest.",
  "Evidence is only useful if each piece is different. Three moving averages that all say \u201cuptrend\u201d are one idea counted three times. A trend, a level and a sweep are three different ideas."],
  so:"Confluence is several different pieces of evidence agreeing. Check trend alignment across timeframes, then higher-timeframe levels such as a 4H level or the 200 EMA.",
  quiz:[{q:"What is confluence?",o:["Several different pieces of evidence agreeing at one place","Using as many indicators as possible","A guarantee","A type of order"],a:0,w:"Independent evidence, together."},
   {q:"The 4H and 1H are falling, but the 3m shows a long signal. Is the trend aligned?",o:["No: it is against the higher timeframes","Yes","It does not matter"],a:0,w:"Alignment means all in one direction."},
   {q:"Why do three moving averages pointing up not count as three pieces of evidence?",o:["They are all the same idea: the trend","They always disagree","Moving averages are banned"],a:0,w:"Count different ideas, not copies."}]},
 "an9-zones":{t:"Zone and profile alignment, sweeps and session timing",min:6,body:[
  "The third and fourth pieces are location: a fresh, high-quality zone (Module 5) and a volume profile level such as the previous VAL or POC (Module 7). When a demand zone, a VAL and a 4H level all sit within a few points, the area is stronger than any one of them alone.",
  "The fifth is liquidity: did price sweep a pool of stops (equal lows, the Asia low, the previous day\u2019s low) into the area before turning (Module 6)? A sweep into a strong zone is a classic high-quality pattern.",
  "Timing matters too. For US index futures, the most volume and the cleanest moves usually come in the first hours of the New York session. A perfect-looking setup at 1 p.m., in the quiet middle of the day, deserves more caution."],
  so:"Location evidence: a fresh zone, a profile level, a key level together. Liquidity: a sweep into the area. Timing: the active New York hours.",
  quiz:[{q:"A demand zone, yesterday\u2019s VAL and a 4H level all sit at 5,040. What is that?",o:["Strong location confluence","Three conflicting signals","Mid-range"],a:0,w:"Several kinds of location evidence together."},
   {q:"Which adds liquidity evidence to a long at a demand zone?",o:["A sweep of equal lows into the zone","A 200 EMA above price","A doji"],a:0,w:"Stops taken first."},
   {q:"When do US index futures usually move most cleanly?",o:["The first hours of the New York session","Midday","The Asia session"],a:0,w:"Most volume."}]},
 "an9-events":{t:"Economic events and the ORB inside higher-timeframe zones",min:6,body:[
  "Scheduled economic releases, such as jobs reports, inflation data or central bank decisions, can move prices sharply in seconds, ignore levels completely and cause slippage. Many plans have a simple filter: no new trades from 15 minutes before a high-impact release to 15 minutes after. Check the economic calendar before every session.",
  "The ORB setup from Course 2 can be combined with Course 3 context. An opening range breakout that runs out of a 4H demand zone, in the direction of the 4H trend, has more evidence behind it than one that breaks straight into a 4H supply zone.",
  "Filters are not evidence for a trade; they are reasons not to trade. Room to the next level (at least 2R) and no news nearby are filters. A setup can have plenty of confluence and still be skipped because it fails a filter."],
  so:"Check the economic calendar and avoid trading around high-impact releases. An ORB is stronger out of a higher-timeframe zone. Filters can veto any setup.",
  quiz:[{q:"A high-impact release is due in 5 minutes. Your setup looks perfect. What does a typical filter say?",o:["Do not enter","Enter with double size","Remove the stop"],a:0,w:"Filters veto."},
   {q:"Which ORB has more evidence?",o:["A long breakout out of a 4H demand zone in a 4H uptrend","A long breakout into a 4H supply zone","They are the same"],a:0,w:"Context helps the ORB."},
   {q:"Is \u201cat least 2R to the next level\u201d evidence or a filter?",o:["A filter","Evidence","Neither"],a:0,w:"It can only veto."}]},
 "an9-conflict":{t:"Trend-following versus countertrend, and conflicting evidence",min:6,body:[
  "A trend-following trade goes with the higher-timeframe trend: buying a pullback in an uptrend. A countertrend trade goes against it: buying in a downtrend, hoping for a reversal. Countertrend trades can work, but they start with one big piece of evidence against them, so most plans demand more confluence, a smaller size or a closer target for them, or skip them entirely.",
  "Conflicting evidence is normal. A zone may be fresh but sit under a falling 200 EMA; a sweep may happen during midday. The question is not \u201cis everything perfect?\u201d but \u201cdoes the evidence for outweigh the evidence against, by the standard I wrote down?\u201d",
  "That is why you write your own confluence matrix in advance: which evidence counts, how much, and what minimum is required. Deciding before the session protects you from talking yourself into a trade."],
  so:"Countertrend trades start with evidence against them, so most plans demand more. Weigh conflicting evidence against a standard you wrote in advance.",
  quiz:[{q:"Buying in a 4H downtrend is\u2026",o:["Countertrend","Trend-following","Neutral"],a:0,w:"Against the higher timeframe."},
   {q:"How do many plans treat countertrend setups?",o:["They demand more evidence, smaller size or skip them","They double size","They ignore stops"],a:0,w:"They start a step behind."},
   {q:"Why write a confluence matrix before the session?",o:["So you cannot talk yourself into a trade in the moment","It is required by law","To trade more"],a:0,w:"Decide calmly, in advance."}]},
 "an10-stops":{t:"Structure-based stops and targets at significant levels",min:6,body:[
  "A structure-based stop goes beyond the price that proves the idea wrong: one tick past the sweep low, the zone\u2019s distal line, or the last swing. A fixed-distance stop (say, always 4 points) ignores structure and is often either too tight, so normal noise hits it, or wider than it needs to be.",
  "Targets work the same way. Aim for the next significant opposing level: a swing high or low, equal highs or lows, the previous day\u2019s high or low, a profile level, or a higher-timeframe zone. Price often reacts there, so it is a sensible place to take profit.",
  "Size always follows the stop: contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down. A wider structure stop means fewer contracts, so the dollar risk stays the same."],
  so:"Put the stop beyond the structure that proves you wrong, and the target at the next significant opposing level. Size follows the stop.",
  quiz:[{q:"Where does a structure-based stop go for a long?",o:["One tick below the low that proves the idea wrong","Always 4 points below entry","At the target"],a:0,w:"Beyond the invalidation."},
   {q:"Why target the next significant opposing level?",o:["Price often reacts there","It is always 10 points away","It guarantees a fill"],a:0,w:"Reactions happen at levels."},
   {q:"The structure stop is wider than usual. What happens to size?",o:["Fewer contracts, so the dollar risk is unchanged","More contracts","Size does not change"],a:0,w:"Size follows the stop."}]},
 "an10-partials":{t:"Partials, break-even and trailing stops",min:7,body:[
  "Taking a partial means closing part of a position early, for example half at +1R, and leaving the rest running to a further target. Moving the stop to break-even means moving it to the entry price, so the rest of the trade can no longer lose (apart from costs and slippage).",
  "Both make results smoother: fewer full losses, but also smaller full wins. Half at +1R and half at +3R averages +2R, not +3R. A trade moved to break-even is often stopped out at zero before it reaches the target.",
  "A trailing stop follows price: for example, it stays 1R below the highest high since entry and never moves down. It has no fixed target; it lets strong trends run, but gives back part of every move before it exits, and in choppy prices it exits early."],
  so:"Partials and break-even stops cut full losses and full wins. Trailing stops let trends run but give some back, and exit early in chop.",
  quiz:[{q:"Half at +1R, half at +3R. What is the result?",o:["+2R","+3R","+4R","+1R"],a:0,w:"(1 + 3) \u00f7 2."},
   {q:"What does moving the stop to break-even do?",o:["The rest of the trade can no longer lose, apart from costs","It removes the stop","It doubles the target"],a:0,w:"The stop is at entry."},
   {q:"When does a trailing stop struggle?",o:["In choppy prices","In strong trends","Never"],a:0,w:"Chop hits it early."}]},
 "an10-exits":{t:"Fixed versus dynamic exits, and testing management rules",min:6,body:[
  "A fixed exit is decided before entry: a target at 2R, or at a level. A dynamic exit changes with the trade: a trailing stop, or exiting on a CHoCH against you. Fixed exits are simple and easy to test. Dynamic exits can capture more in trends but need clear rules, or they become guesses made in the moment.",
  "No management method is best on every chart. A fixed 3R target wins big in a trend and never fills in chop; a break-even stop saves a reversal but cuts some winners. The only way to choose is to test methods on the same trades, as you did with backtesting in Course 2.",
  "Change one rule at a time and compare on identical prices, over many trades. Three trades can only show how methods differ, never which is better."],
  so:"Fixed exits are planned in advance; dynamic ones follow the trade by rules. Compare methods on the same trades, many of them, one rule change at a time.",
  quiz:[{q:"Which is a dynamic exit?",o:["A trailing stop","A target at 2R","A stop at the sweep low"],a:0,w:"It moves with the trade."},
   {q:"How should you compare two management methods?",o:["On the same trades, many of them","On different weeks","By how a trade felt"],a:0,w:"Identical prices, large sample."},
   {q:"Three trades show method A beating method B. What can you conclude?",o:["Very little: the sample is far too small","A is better","B is broken"],a:0,w:"Small samples mislead."}]},
 "an10-expo":{t:"Scaling, correlated positions and exposure",min:6,body:[
  "Exposure is the total amount you could lose across everything open at once. Two positions in markets that move together, such as MES (S&P 500) and MNQ (Nasdaq 100), are close to one bigger bet. If each risks $100, the combined risk is close to $200 on one idea.",
  "Scaling in means adding to a winning position. A safe version adds only after the first part is in profit and moves the first part\u2019s stop so total open risk never exceeds the per-trade limit. Adding to a losing position (averaging down) increases risk on an idea that is already going wrong, and most plans forbid it.",
  "Set limits for exposure as well as per trade: for example, at most $150 of open risk across all positions, and treat correlated markets as one position."],
  so:"Exposure is total open risk. Correlated positions are one bigger bet. Scale in only with winners and within limits; never average down.",
  quiz:[{q:"Long MES risking $100 and long MNQ risking $100. What is the real exposure?",o:["Close to $200 on one idea","$100","Zero, they cancel"],a:0,w:"They move together."},
   {q:"What is averaging down?",o:["Adding to a losing position","Adding to a winner","Lowering the target"],a:0,w:"Most plans forbid it."},
   {q:"Safe scaling in keeps\u2026",o:["Total open risk within the per-trade limit","Adding at every candle","No stop on the added part"],a:0,w:"Risk stays capped."}]}
});
Object.assign(LABINFO,{
 "cf-matrix":{t:"Personal confluence matrix",brief:"Decide which evidence counts and how much, and the minimum score you need. Then apply your own matrix to three setups.",goal:"Save a matrix and decide all 3 setups by it."},
 "cf-compare":{t:"Compare scenarios",brief:"Three pairs of setups. Choose the one with stronger evidence in each pair.",goal:"Answer all 3."},
 "cf-conflict":{t:"Spot conflicting signals",brief:"Each setup lists four pieces of evidence. Find the one that points the other way.",goal:"Answer all 4."},
 "cf-rubric":{t:"Setup-quality rubric",brief:"Score three hypothetical setups on five points, then grade them.",goal:"Score all 15 boxes correctly."},
 "cf-room":{t:"Reject trades with no room to the next level",brief:"Four setups. Work out how many R lie between entry and the next opposing level, then decide.",goal:"Calculate and decide all 4."},
 "mg-sim":{t:"Manage simulated trades",brief:"Two synthetic trades, revealed one 15-minute candle at a time. Follow the written plan: take half and move the stop at +1R.",goal:"Manage both trades by the plan."},
 "mg-part":{t:"Partial-profit outcomes",brief:"Work out the result in R of four ways a trade can be split.",goal:"Calculate all 4."},
 "mg-trail":{t:"Fixed versus trailing exits",brief:"The same entry on three synthetic price paths, exited with a fixed 2R target and with a trailing stop.",goal:"Answer all 3."},
 "mg-expo":{t:"Spot excess combined exposure",brief:"Five combinations of open positions, judged against a written exposure rule.",goal:"Judge all 5."},
 "mg-cmp":{t:"Compare methods on identical prices",brief:"Run five management methods on the same three synthetic price paths and compare the results.",goal:"Fill the table and answer the questions."}
});

/* ---------- Course 3 round 6: modules 11 and 12 ---------- */
Object.assign(LESSONS,{
 "an11-cond":{t:"Preferred conditions, instruments and sessions",min:6,body:[
  "A trading system is a written set of rules that decides, ahead of time, what you trade, when, how and how much. It starts with conditions: the market states in which your setup has worked when tested. Some traders only trade clear trends; others only trade ranges; few setups work equally well in both.",
  "Choose a small number of instruments and learn them well: for example, MES alone, or MES and MNQ (treated as one position, Module 10). Each instrument has its own typical range, speed and volatility around news.",
  "Choose sessions too. A setup tested in the first two hours of New York may behave very differently at midday or in Asia. Your system should say, for each session, whether you trade, trade at reduced size, only watch and mark levels, or do not trade at all."],
  so:"A system starts with conditions, a few instruments learned well, and clear rules for each session.",
  quiz:[{q:"What is a trading system?",o:["A written set of rules deciding what, when, how and how much","A feeling about the market","A piece of software that guarantees profit"],a:0,w:"Decided ahead of time."},
   {q:"Why limit yourself to a few instruments?",o:["To learn each one\u2019s behaviour well","Because others are illegal","To trade more"],a:0,w:"Depth beats breadth."},
   {q:"Your setup was tested only in the New York morning. What should your system say about midday?",o:["Treat it differently, for example watch only, until it is tested","Trade it the same","Double the size"],a:0,w:"Untested conditions need their own rules."}]},
 "an11-setup":{t:"A repeatable setup and required versus optional confluences",min:6,body:[
  "A repeatable setup is described so precisely that two people reading your rules would take the same trades. \u201cBuy at good demand\u201d is not repeatable. \u201cBuy at a fresh 1H demand zone on a 4H key level, after a sweep, a 3m CHoCH, a retest and a valid confirmation candle\u201d is.",
  "Separate required confluences from optional ones. Required ones must all be present, or there is no trade: for example, 4H alignment, the full entry sequence, and at least 2R of room. Optional ones add to a score, and may change size: a profile level, the 200 EMA, an ideal session time.",
  "Too many required items and you will almost never trade; too few and the setup stops being specific. Your confluence matrix from Module 9 is a good starting point."],
  so:"Write the setup so precisely that someone else would take the same trades. Required confluences decide whether; optional ones add to the score.",
  quiz:[{q:"Which is a repeatable setup description?",o:["Long at a fresh 1H demand zone after a sweep, CHoCH, retest and confirmation","Buy when it looks good","Buy low, sell high"],a:0,w:"Specific enough to repeat."},
   {q:"A required confluence is missing. What happens?",o:["No trade","Trade at full size","Trade anyway if the others are strong"],a:0,w:"Required means required."},
   {q:"What can optional confluences change?",o:["The score, and possibly the size","Whether you need a stop","The rules after the trade"],a:0,w:"They add evidence."}]},
 "an11-test":{t:"Trend and range rules, backtesting and forward testing",min:7,body:[
  "Many systems keep two playbooks. A trend playbook trades with the 4H trend: pullbacks into zones after a BOS, with targets at the next swing beyond the trend. A range playbook trades between clear range edges: buying near the low and selling near the high, with targets at the opposite edge, and no trades in the middle. Some rules, such as the entry sequence and stop placement, belong to both.",
  "Backtesting (Course 2) applies your rules to past charts. Forward testing applies them to new charts as they happen, in a simulator, without changing the rules. A system should pass both: a backtest shows it might work; a forward test checks that it still works on data it has never seen.",
  "When testing changes, change one variable at a time. If you change the target and the stop together, you cannot know which change caused the difference."],
  so:"Keep separate trend and range playbooks. Backtest on past charts, then forward test on new ones without changing rules, and change one variable at a time.",
  quiz:[{q:"Where does a range playbook usually target?",o:["The opposite edge of the range","The next trend swing","Nowhere"],a:0,w:"Edge to edge."},
   {q:"What is forward testing?",o:["Applying unchanged rules to new data as it happens, in simulation","Changing rules every day","Testing on last year\u2019s charts"],a:0,w:"New, unseen data."},
   {q:"You changed the target and the stop together and results improved. What do you know?",o:["Not which change helped","That both changes helped","That the system is finished"],a:0,w:"One variable at a time."}]},
 "an11-review":{t:"Avoiding overfitting, and performance review",min:7,body:[
  "Overfitting means tuning rules so closely to past data that they describe that data\u2019s noise, not a real pattern. A sign of it: you tried twenty settings and kept the best one on the same data. The best of many tries almost always looks good by luck, and usually disappoints on new data.",
  "Protect against it: keep rules simple and few; decide them for a reason before testing; test on a large sample; and confirm on separate data you did not use to choose the rules.",
  "Review performance regularly with the same measures each time: number of trades, win rate, average win and loss, expectancy, profit factor (gross wins \u00f7 gross losses), maximum drawdown and rule breaks. Judge the system on many trades, and judge yourself on rule-following."],
  so:"Overfitting tunes rules to past noise. Keep rules simple, decide them for reasons, and confirm on new data. Review the same measures every time.",
  quiz:[{q:"You tested 20 settings and kept the best on the same data. What is the risk?",o:["Overfitting: it may only look good by luck","None","It is guaranteed to work"],a:0,w:"Best-of-many looks good by chance."},
   {q:"What is profit factor?",o:["Gross wins \u00f7 gross losses","Win rate \u00d7 2","Total trades \u00f7 wins"],a:0,w:"Above 1 means wins outweigh losses."},
   {q:"What should you judge yourself on, trade by trade?",o:["Following the rules","Profit on each trade","How exciting it was"],a:0,w:"Process over outcome."}]},
 "an12-analysis":{t:"Capstone: from the 4H chart to the area of interest",min:6,body:[
  "The capstone puts the whole course into one routine. Start on the 4H chart: trend direction, key levels and higher-timeframe zones. Your plan trades with the trend, so the 4H trend sets which side you may trade today.",
  "Next, conditions and location: is the 1H trending or ranging? Where are the fresh, high-quality zones, the profile levels and the pools of liquidity (equal highs or lows, session highs and lows)? Mark one or two areas of interest, not ten.",
  "Then check room and the calendar. If the next opposing level is less than 2R from the likely entry, or a high-impact release is due near the likely entry time, the plan already says no, before any entry chart is opened."],
  so:"4H trend sets the side; mark one or two areas of interest; check room and the calendar before looking for an entry.",
  quiz:[{q:"The 4H trend is down and your plan is trend-following only. Which side may you trade?",o:["Shorts only","Longs only","Both"],a:0,w:"The 4H sets the side."},
   {q:"How many areas of interest should you mark?",o:["One or two","As many as possible","None"],a:0,w:"Focus."},
   {q:"A release is due at the likely entry time. When does the plan say no?",o:["Before you even open the entry chart","Only after you enter","Never"],a:0,w:"Filters first."}]},
 "an12-execute":{t:"Capstone: confirm, execute or reject, manage and review",min:6,body:[
  "If price reaches the area of interest, run the entry model: sweep, CHoCH, lower-timeframe zone, retest, confirmation candle. Enter only on the confirmation close. Then size: contracts = risk limit \u00f7 (stop points \u00d7 point value), rounded down; zero means no trade.",
  "Rejecting is a decision, not a failure. An invalidated area, a countertrend pattern, no room or a news filter all mean the correct action is to do nothing, and a capstone graded on decisions rewards that.",
  "After every session, review: did I follow every rule? Record trades and no-trades in your journal, and update your performance dashboard each week. In this course you are graded on decisions, sizing and rules, never on profit."],
  so:"Execute only on the full sequence with the right size; reject everything else calmly; review every session against your rules.",
  quiz:[{q:"When do you enter?",o:["On the confirmation candle\u2019s close","When price first touches the area","When the CHoCH starts"],a:0,w:"After the full sequence."},
   {q:"Is rejecting a trade a failure?",o:["No: it is a decision the plan rewards","Yes","Only on Fridays"],a:0,w:"Doing nothing is often correct."},
   {q:"What is graded in this capstone?",o:["Decisions, sizing and rules","Profit","Speed"],a:0,w:"Never profit."}]}
});
Object.assign(LABINFO,{
 "sy-flow":{t:"Trading-system flowchart",brief:"Put the seven checks of a trading system in order, then trace four situations through the flowchart.",goal:"Order the checks and trace all 4."},
 "sy-play":{t:"Trend and range playbooks",brief:"Sort nine rules into the trend playbook, the range playbook, or both.",goal:"Sort all 9."},
 "sy-sess":{t:"Session-specific rules",brief:"Write a rule for each session, then apply your own rules to four situations.",goal:"Save your rules and apply them."},
 "sy-var":{t:"Test one variable at a time",brief:"Six ways to test a change to a system. Decide which are fair tests.",goal:"Answer all 6."},
 "sy-report":{t:"Strategy evaluation report",brief:"A synthetic log of 40 trades from one system. Calculate its key measures, then judge what they can and cannot tell you.",goal:"Calculate all 4 and answer the questions."},
 "cp-play":{t:"Personal trading playbook",brief:"Write your own advanced playbook in seven sections, using what you saved in earlier modules. Download it with a pre-trade checklist, a performance dashboard and a journal.",goal:"Complete all 7 sections."},
 "cp-exam":{t:"Final assessment: unseen scenarios",brief:"Six synthetic scenarios you have not seen. For each, analyse the context, then replay the 3-minute chart and execute or reject. 3 points each, graded on decisions, sizing and rules, never profit. 80% passes.",goal:"Score at least 80%."}
});

/* ---------- Bonus course round 1: modules 1 and 2 ---------- */
Object.assign(LESSONS,{
 "bx1-types":{t:"Account types, and cash versus margin",min:6,body:[
  "A brokerage account is an account at a firm that buys and sells investments for you. The main types in the US are: an individual taxable account (any adult, no special tax treatment); joint accounts (shared by two adults); retirement accounts such as a traditional or Roth IRA (tax benefits, with rules about contributions and withdrawals); and custodial accounts (UTMA or UGMA), where an adult manages the account for a minor until the minor reaches the age set by their state.",
  "A cash account lets you buy only with money you have deposited. US stock trades settle one business day after the trade (T+1), so money from a sale is not fully yours to move until it settles. A margin account lets you borrow from the broker against your investments. Borrowing magnifies gains and losses, charges interest, and can force sales at the worst time.",
  "For beginners and long-term investors, a cash account is usually the right start. Margin, options and futures permissions are separate approvals that brokers grant only after asking about experience, income and goals."],
  so:"Individual, joint, retirement and custodial accounts serve different people. Cash accounts use only your money; margin borrows, magnifying gains and losses.",
  quiz:[{q:"A 15-year-old wants to start investing with a parent. Which account fits?",o:["A custodial account managed by the parent","An individual margin account","A joint account with a friend"],a:0,w:"An adult manages it until the minor comes of age."},
   {q:"What does a margin account let you do?",o:["Borrow from the broker against your investments","Avoid all fees","Never lose money"],a:0,w:"Borrowing magnifies both gains and losses."},
   {q:"US stock trades settle\u2026",o:["One business day after the trade (T+1)","Instantly","After a month"],a:0,w:"T+1 since 2024."}]},
 "bx1-reg":{t:"Regulated platforms and the limits of account protection",min:7,body:[
  "In the US, firms that handle stocks and ETFs for customers must register with the SEC and be members of FINRA. Firms that handle futures must register with the CFTC and be members of the NFA. You can check a firm and its people yourself, for free: FINRA BrokerCheck for securities firms, and NFA BASIC for futures firms. If a platform is not listed, treat it as unregulated.",
  "SIPC protects customers of member securities firms if the firm itself fails: up to $500,000 per customer, including up to $250,000 in cash. It does not protect you from investment losses when prices fall, and it does not cover futures accounts. Futures firms must instead keep customer money in segregated accounts, separate from the firm\u2019s own money.",
  "Unregulated or offshore platforms may offer huge leverage, deposit bonuses or crypto-only deposits. If something goes wrong there, you may have no regulator to complain to and no protection at all."],
  so:"Check every firm on FINRA BrokerCheck or NFA BASIC. SIPC covers a failed firm, not market losses, and not futures. Unregulated platforms offer no protection.",
  quiz:[{q:"Where can you check a US securities broker\u2019s registration?",o:["FINRA BrokerCheck","The broker\u2019s own adverts","A social media group"],a:0,w:"Free and independent."},
   {q:"Does SIPC protect you when your shares fall in price?",o:["No: it covers a failed firm, not market losses","Yes, fully","Yes, up to half"],a:0,w:"Market risk is always yours."},
   {q:"An offshore platform not listed with any US regulator offers 100x leverage. What is the main risk?",o:["No regulator and no protection if something goes wrong","Too little leverage","High commissions"],a:0,w:"Unregulated means unprotected."}]},
 "bx1-open":{t:"Identity checks, funding, withdrawals and permissions",min:6,body:[
  "Opening a real account requires identity checks (often called KYC, know your customer): your legal name, date of birth, address, a government ID and, in the US, a tax number. You must normally be 18 or older to open an account in your own name. These details go only to a regulated firm\u2019s own secure application, never to a person who messages you, and never into a practice tool like this one.",
  "Funding usually comes from a bank account in your own name. Bank transfers (ACH) often take one to three business days; wires are faster but usually cost a fee. Withdrawals go back to an account in your name. A request to send money from someone else\u2019s account, or to a personal wallet, is a warning sign.",
  "Trading permissions are separate approvals: margin, options (often in levels) and futures. A broker asks about your experience and finances before granting them. Asking only for the permissions you need keeps mistakes smaller."],
  so:"Real accounts need identity checks and an adult account holder. Fund from and withdraw to your own bank account. Ask only for the permissions you need.",
  quiz:[{q:"Who should receive your ID and tax number?",o:["Only a regulated firm\u2019s own secure application","Anyone who messages you about an account","A practice website"],a:0,w:"Never share them elsewhere."},
   {q:"Someone offers to fund your account from their bank. What is it?",o:["A warning sign","A normal favour","Required by law"],a:0,w:"Funds should come from your own account."},
   {q:"You only plan to buy ETFs. Which permissions do you need?",o:["None beyond a cash account","Margin, options and futures","Options level 4"],a:0,w:"Keep it minimal."}]},
 "bx1-safe":{t:"Account security and fees",min:6,body:[
  "Protect every financial account with a unique, long password and two-factor authentication (2FA), preferably an authenticator app or a security key rather than text messages. Nobody from a real broker will ask for your password or a 2FA code. Log in only by typing the address yourself or using the official app, never through a link in a message.",
  "Fees add up. Common ones: commissions per trade or per contract; exchange and regulatory fees; market data subscriptions; margin interest; inactivity fees when your balance is small; and transfer-out fees when you move to another broker. A \u201c$0 commission\u201d broker can still be expensive for your situation.",
  "Before choosing, write down how you will actually use the account (trades per month, data you need, likely balance) and add up a year of fees for each option."],
  so:"Use unique passwords and app-based 2FA; never share codes. Add up a year of all fees for how you will really use the account.",
  quiz:[{q:"Someone claiming to be your broker asks for your 2FA code. What do you do?",o:["Refuse: real brokers never ask for it","Send it quickly","Send half of it"],a:0,w:"Codes are yours alone."},
   {q:"Which is usually the safest 2FA?",o:["An authenticator app or security key","Text messages","No 2FA"],a:0,w:"Harder to intercept."},
   {q:"Why can a $0-commission broker still cost more?",o:["Data, inactivity and other fees","It cannot","Because commissions are hidden in prices"],a:0,w:"Add up every fee."}]},
 "bx1-scam":{t:"Recognising brokerage and trading scams",min:6,body:[
  "Common scam signs: guaranteed or very high returns; pressure to act now; an \u201caccount manager\u201d who trades for you; deposits only in crypto or gift cards; deposit bonuses that lock your money; a platform that shows big profits but charges a \u201cfee\u201d or \u201ctax\u201d before you can withdraw; and contact that starts on social media or a messaging app.",
  "Impersonation scams copy the names and logos of real firms. Check the firm on BrokerCheck or NFA BASIC, and contact it only through details you find yourself on its official website.",
  "If you suspect a scam, stop sending money, keep records, and report it: in the US to the SEC, the CFTC, FINRA or the FTC, and to your bank if money has left your account. Being careful is not rude."],
  so:"Guarantees, pressure, crypto-only deposits, account managers and withdrawal fees are warning signs. Verify firms yourself, and report suspected scams.",
  quiz:[{q:"A platform shows you a big profit but asks for a \u201cwithdrawal tax\u201d first. What is it?",o:["A classic scam sign","Normal","A government rule"],a:0,w:"Real brokers do not hold profits for ransom."},
   {q:"A new contact on a messaging app offers to manage your trades for guaranteed returns. What do you do?",o:["Decline and report it","Accept","Send a small test deposit"],a:0,w:"Guarantees are a red flag."},
   {q:"How should you contact a firm you want to check?",o:["Through details you find yourself on its official website","Through the link in the message","By replying to the sender"],a:0,w:"Avoid impersonators."}]},
 "bx2-chart":{t:"Charting platforms, layouts and watchlists",min:6,body:[
  "A charting platform displays prices, charts and tools. Some come with your broker; others are separate products that can connect to a broker. Either way, the basics are the same: a symbol menu, a timeframe menu, indicator and drawing tools, and an area for orders.",
  "A layout is how the screen is arranged: for example, one large chart, or two charts side by side showing a higher and a lower timeframe for top-down analysis. A clean layout shows only what your plan uses.",
  "A watchlist is a short list of instruments you follow. Keep it small: a few instruments you know well are easier to watch and less tempting than fifty."],
  so:"Every platform has symbols, timeframes, tools and orders. Arrange a clean layout, and keep a short watchlist.",
  quiz:[{q:"Why use two charts side by side?",o:["To see a higher and a lower timeframe together","To trade twice as much","It is required"],a:0,w:"Top-down analysis at a glance."},
   {q:"What makes a good watchlist?",o:["A few instruments you know well","Every market available","Whatever is trending online"],a:0,w:"Small and familiar."},
   {q:"What should a layout show?",o:["Only what your plan uses","Every indicator","News feeds only"],a:0,w:"Clean beats cluttered."}]},
 "bx2-tools":{t:"Drawing tools, indicators, timeframes and alerts",min:6,body:[
  "Drawing tools let you mark levels and zones on the chart; most platforms save them per instrument, so they are there next session. Mark only the levels your plan uses, and delete old ones.",
  "Indicators are calculations drawn on the chart, such as moving averages or volume. Add only the few your plan uses: more indicators rarely mean more information, because most are calculated from the same prices.",
  "Alerts notify you when price reaches a level, so you do not have to stare at the screen. A good routine: mark your areas of interest before the session, set alerts on them, and look closely only when an alert fires."],
  so:"Draw and save only the levels you use; add only the indicators your plan uses; set alerts on your areas of interest instead of watching every candle.",
  quiz:[{q:"Why set price alerts?",o:["So you are notified at your levels without watching every candle","To place trades automatically","To predict price"],a:0,w:"Patience made easier."},
   {q:"You add 12 indicators. What usually happens?",o:["Clutter: most repeat the same price information","Much better decisions","Guaranteed signals"],a:0,w:"Keep it simple."},
   {q:"Where do drawn levels usually stay?",o:["Saved on that instrument\u2019s chart","They vanish each minute","On every chart at once"],a:0,w:"Per instrument."}]},
 "bx2-paper":{t:"Paper trading, broker connections and data",min:6,body:[
  "Paper trading (simulated trading) uses pretend money with real or replayed prices. It is how every practical activity in this academy works. Simulated fills are usually kinder than real ones: no waiting in line at your price, less slippage, and no fear. Treat a good paper record as a first step, not proof.",
  "When a platform connects to a real broker, you sign in through the broker\u2019s own official login, never by giving your password to anyone else. Many platforms show a SIM or LIVE account selector: check it before every order, because the same buttons send real orders in a live account.",
  "Market data can be delayed (often by 10 to 15 minutes) or real-time. Real-time futures data usually costs a monthly exchange fee. Never trade from delayed data, and check which you are seeing."],
  so:"Paper trading is practice with kinder fills. Check SIM versus LIVE before every order, sign in only through official logins, and know whether your data is delayed.",
  quiz:[{q:"Why are paper-trading results often better than live results?",o:["Simulated fills are kinder: less slippage, no queue, no fear","Paper trading uses better charts","They are not"],a:0,w:"A first step, not proof."},
   {q:"What should you check before every order?",o:["Whether the account selector says SIM or LIVE","The weather","Nothing"],a:0,w:"Same buttons, real money."},
   {q:"Your data is delayed by 15 minutes. Should you day trade from it?",o:["No","Yes","Only on Mondays"],a:0,w:"Delayed data is not the current price."}]}
});
Object.assign(LABINFO,{
 "bx-cmp":{t:"Compare hypothetical brokers",brief:"Three made-up brokers with different rules and fees. Check which can be considered, then add up a year of fees for one learner\u2019s situation.",goal:"Answer all the questions."},
 "bx-app":{t:"Simulated account application",brief:"Walk through an account application for made-up people. Choices only: never type real personal details into practice tools.",goal:"Complete every step correctly."},
 "bx-fund":{t:"Fund a demo account",brief:"A demo account with pretend money. Start a deposit, wait for it to settle, then answer two questions.",goal:"Fund the account and answer both."},
 "bx-scam":{t:"Spot suspicious offers",brief:"Seven messages and offers. Decide which are warning signs.",goal:"Judge all 7."},
 "bx-check":{t:"Broker-selection checklist",brief:"Choose the items that belong on a checklist for choosing a broker, then download it.",goal:"Build the checklist."},
 "ws-setup":{t:"Simulated chart workspace",brief:"A practice charting platform with synthetic instruments. Set up a symbol, a timeframe and a two-chart layout.",goal:"Complete all 3 tasks and the question."},
 "ws-ind":{t:"Add indicators",brief:"Turn on a 20 EMA, a 200 EMA and volume, then read what they show.",goal:"Complete the tasks and answer the questions."},
 "ws-wl":{t:"Create a watchlist",brief:"Build a short watchlist of three synthetic instruments, then compare them.",goal:"Build the watchlist and answer the question."},
 "ws-draw":{t:"Draw and save levels",brief:"Mark the highest high and lowest low on the chart, by tapping the chart or typing a price, then save them.",goal:"Draw and save both levels."},
 "ws-paper":{t:"Paper trades",brief:"Place a simulated bracket order on a synthetic replay, step through the candles, then work out the result after commissions.",goal:"Complete a paper trade and calculate the result."},
 "ws-alert":{t:"Price alerts",brief:"Set an alert at the recent high on a synthetic replay, then step forward until it fires.",goal:"Set the alert and see it fire."}
});

/* ---------- Bonus course round 2: modules 3 and 4 ---------- */
Object.assign(LESSONS,{
 "bx3-what":{t:"What retail prop firms are, and their account types",min:7,body:[
  "A retail proprietary trading firm (prop firm) sells evaluations: you pay a fee to trade an account under strict rules, and if you reach a profit target without breaking a rule, you may be offered a \u201cfunded\u201d account and a share of its profits. You must be an adult to take part.",
  "Read the account types carefully. An evaluation is a test, usually in a simulated account. Many \u201cfunded\u201d accounts are also simulated: your trades may not reach a real market at all, and payouts come from the firm\u2019s own money. Only some firms move traders to accounts that trade live with the firm\u2019s capital.",
  "This matters because the firm\u2019s income can come largely from evaluation fees, and many traders fail evaluations. Retail prop firms are generally not regulated like brokers, so the protections from Module 1 may not apply."],
  so:"A retail prop firm sells rule-based evaluations. Many evaluation and funded accounts are simulated, payouts come from the firm, and firms are generally not regulated like brokers.",
  quiz:[{q:"What do you usually pay a retail prop firm for?",o:["An evaluation with strict rules","A bank account","A broker licence"],a:0,w:"You buy a test."},
   {q:"Is a \u201cfunded\u201d account always trading real money in a real market?",o:["No: many are simulated","Yes, always","Only on weekends"],a:0,w:"Read the terms."},
   {q:"Who can take part in real prop firm evaluations?",o:["Adults","Anyone, any age","Only students"],a:0,w:"Minors can learn the ideas in simulation only."}]},
 "bx3-rules":{t:"Profit targets, drawdowns, daily limits and consistency rules",min:8,body:[
  "A profit target is how much you must make to pass, for example $3,000 on a $50,000 evaluation. A daily loss limit closes trading for the day (or fails the account) if you lose more than a set amount in one day.",
  "The maximum drawdown sets how far the balance may fall. A static drawdown is a fixed floor: on a $50,000 account with a $2,000 static drawdown, the floor stays at $48,000. A trailing drawdown follows your highest balance upwards: after you reach $51,900, a $2,000 trailing drawdown moves the floor to $49,900. Many trailing drawdowns stop rising once the floor reaches the starting balance. Some trail at the end of each day; others trail with every tick of open profit, which is stricter still.",
  "Consistency rules limit how much of your profit can come from one day, for example no single day above 40% of total profit, before a payout is allowed. Other common rules: no trading around major news, a maximum number of contracts, and being flat by a set time."],
  so:"Targets, daily limits and drawdowns set the test. A trailing drawdown follows your peak upwards, so gains can shrink your room. Consistency and news rules can block payouts.",
  quiz:[{q:"$50,000 account, $2,000 trailing drawdown, highest balance $51,900. Where is the floor?",o:["$49,900","$48,000","$50,000"],a:0,w:"51,900 \u2212 2,000."},
   {q:"Which drawdown never moves?",o:["Static","Trailing","Neither"],a:0,w:"A fixed floor."},
   {q:"Total profit $3,000, best day $1,500. Rule: no day above 40%. Is a payout allowed?",o:["Not yet: the best day is 50%","Yes"],a:0,w:"1,500 \u00f7 3,000 = 50%."}]},
 "bx3-money":{t:"Payouts, fees, termination and counterparty risk",min:7,body:[
  "Costs add up: monthly or one-time evaluation fees, reset fees after a failure, activation fees for a funded account, and sometimes data fees. A trader who needs three attempts pays three times. Work out the total, and the profit you would need just to break even after the profit split.",
  "Payouts have their own rules: minimum trading days, minimum balances, consistency checks, and maximum amounts per payout. Accounts can be closed for breaking any rule, and firms can usually change rules or refuse payouts under their terms.",
  "Counterparty risk is the risk that the other side of the deal cannot or will not pay: the firm may change its rules, run out of money or shut down. Read the terms, check the firm\u2019s history, and never pay more in fees than you could afford to lose entirely."],
  so:"Add up fees across realistic attempts, and the profit needed to break even. Payout rules and counterparty risk mean money shown on screen is not money in your bank.",
  quiz:[{q:"Fee $150 a month; you pass in month 3. What did the evaluation cost?",o:["$450","$150","$0"],a:0,w:"Three months."},
   {q:"What is counterparty risk here?",o:["The firm may not or cannot pay","Price moving against you","High commissions"],a:0,w:"The other side of the deal."},
   {q:"How much should you spend on fees?",o:["No more than you could afford to lose entirely","As much as needed","Whatever a coach suggests"],a:0,w:"Assume fees are gone."}]},
 "bx3-real":{t:"Why a $25,000 account is not $25,000 of usable risk",min:6,body:[
  "The account size is a label, not money you can lose. On a $25,000 evaluation with a $1,500 drawdown, you can lose at most $1,500 in total before the account closes, and perhaps $500 in a day. That is the real risk budget.",
  "Size every trade from the drawdown and the daily limit, not from the account label. If you risk $500 per trade on a $1,500 drawdown, three losses in a row end the evaluation. Risking $125 per trade gives you twelve.",
  "Your own limits should sit inside the firm\u2019s: a personal daily stop below the firm\u2019s daily limit, a small risk per trade, and a maximum number of attempts and fees you will pay. The trading itself is the same as in Course 2: the same setup, the same rules, the same journal."],
  so:"Your real risk budget is the drawdown and daily limit, not the account size. Size from them, keep your own limits inside the firm\u2019s, and cap attempts and fees.",
  quiz:[{q:"$25,000 evaluation, $1,500 drawdown. How much can you lose in total?",o:["$1,500","$25,000","$12,500"],a:0,w:"The drawdown is the budget."},
   {q:"Risking $500 per trade on a $1,500 drawdown means\u2026",o:["Three losses in a row end it","You can never fail","Twelve losses are allowed"],a:0,w:"1,500 \u00f7 500."},
   {q:"Where should your personal daily stop sit?",o:["Below the firm\u2019s daily limit","Above it","Nowhere"],a:0,w:"Inside the firm\u2019s rules."}]},
 "bx4-goal":{t:"Goals, account type and building a portfolio",min:7,body:[
  "An investing plan starts with the goal and its time horizon: retirement in 30 years, a house deposit in 5, or an emergency fund you might need tomorrow. The horizon decides how much short-term risk you can accept.",
  "The account follows the goal: a retirement account such as a Roth IRA for long-term retirement saving; a taxable brokerage account for medium-term goals; a savings account for an emergency fund, which needs safety and quick access more than growth.",
  "The portfolio follows both. Long horizons can hold more stocks, which have grown most over long periods but can fall sharply. Shorter horizons hold more bonds and cash. Research the funds you use (what they hold, their costs) and write down why your mix suits your goal: \u201cit went up last year\u201d is not a reason."],
  so:"Goal and time horizon choose the account and the mix. Long horizons can hold more stocks; short horizons and emergency funds need safety. Write down your reasons.",
  quiz:[{q:"Which suits an emergency fund?",o:["Mostly cash in a savings account","100% stocks","A retirement account"],a:0,w:"Safe and easy to reach."},
   {q:"Why can a 30-year goal hold more stocks?",o:["There is time to recover from falls","Stocks never fall","It is required"],a:0,w:"Time horizon."},
   {q:"Which is a good reason for a portfolio mix?",o:["It matches my time horizon and risk tolerance","It went up last year","A friend said so"],a:0,w:"Goal-based reasons."}]},
 "bx4-markets":{t:"Contributions, monitoring and different markets",min:7,body:[
  "Regular contributions, such as the same amount every month, buy more shares when prices are low and fewer when they are high. Monitor the portfolio on a schedule (for example once a quarter), not every hour.",
  "Every kind of market tests the plan. In a recession and crash, stocks can fall by half, and selling after the fall locks in the loss. In a bull market, it is tempting to put everything into stocks just as they are expensive. In high inflation, cash and bonds can lose buying power even when their balances rise. In a flat market, years can pass with little progress.",
  "History cannot tell you what comes next. A plan written in advance, with reasons, is what helps you act calmly in all four."],
  so:"Contribute regularly and check on a schedule. Crashes tempt you to sell, bull markets to chase, inflation erodes cash, and flat markets test patience: follow the written plan.",
  quiz:[{q:"What do regular contributions do when prices fall?",o:["Buy more shares for the same money","Stop working","Lose everything"],a:0,w:"Lower prices, more shares."},
   {q:"Selling everything after a 40% fall usually\u2026",o:["Locks in the loss and can miss the recovery","Guarantees safety forever","Is required"],a:0,w:"Panic selling hurts."},
   {q:"In high inflation, a cash balance that grows 3% while prices rise 9% has\u2026",o:["Lost buying power","Gained buying power","Stayed the same"],a:0,w:"Real value fell."}]},
 "bx4-rebal":{t:"Rebalancing and explaining decisions",min:6,body:[
  "Over time, the parts of a portfolio drift: after a strong year for stocks, a 60% stock target might become 68%. Rebalancing means selling some of what grew and buying what lagged, to return to the target. It keeps risk where you planned it.",
  "A simple rule: check once a year, and rebalance when any part has drifted more than 5 percentage points from its target. Contributions can also be directed to whatever is below target.",
  "Write a one-line reason for every decision. \u201cFollowing my plan: rebalanced because stocks drifted to 68%\u201d is a good reason. \u201cPrices fell and I was scared\u201d is a feeling, and worth noticing before you act on it."],
  so:"Rebalance back to your target when drift passes about 5 points. Write a reason for each decision, and notice when the reason is a feeling.",
  quiz:[{q:"Target 60% stocks; now 68%. With a 5-point rule, what do you do?",o:["Rebalance: sell some stocks, buy bonds or cash","Buy more stocks","Nothing ever"],a:0,w:"8 points of drift."},
   {q:"What does rebalancing keep in check?",o:["Risk, relative to your plan","Taxes only","Nothing"],a:0,w:"Back to target."},
   {q:"Which is a plan-based reason?",o:["Rebalanced because stocks drifted past 5 points","I was scared","Everyone was buying"],a:0,w:"Process, not feelings."}]}
});
Object.assign(LABINFO,{
 "pf-cmp":{t:"Compare hypothetical rules",brief:"Three made-up prop firms with different rules and fees. Compare their terms.",goal:"Answer all the questions."},
 "pf-trail":{t:"Simulate a trailing drawdown",brief:"Twelve days of hypothetical results on a $50,000 evaluation. Step through them and watch a trailing floor and a static floor.",goal:"Step through and answer the questions."},
 "pf-avail":{t:"Calculate available risk",brief:"A $25,000 evaluation part-way through. Work out how much you can really risk.",goal:"Calculate all 5."},
 "pf-cost":{t:"Total evaluation costs",brief:"Two learners, two hypothetical firms, several attempts. Add up the real cost and the profit needed to break even.",goal:"Calculate all 4."},
 "pf-viol":{t:"Spot rule violations",brief:"Seven situations judged against a hypothetical firm\u2019s rules.",goal:"Judge all 7."},
 "pf-plan":{t:"Evaluation plan",brief:"Write your own limits for a hypothetical evaluation, inside the firm\u2019s rules, with a cap on attempts and fees.",goal:"Complete the plan."},
 "iv-sim":{t:"Virtual-money investing simulator",brief:"Set a goal, an account and a portfolio, then manage it year by year through four real historical eras, with virtual money. Graded on following your plan, not on returns.",goal:"Follow your plan in at least 80% of decisions."}
});

/* ---------- Bonus course round 3: modules 5 and 6 ---------- */
Object.assign(LESSONS,{
 "bx5-setup":{t:"Instruments, sessions, timeframes and levels",min:6,body:[
  "Before a simulator session, decide what you will practise, exactly as you would with real money: which instrument, which session, which timeframe, and which setup from your plan. Practising everything at once teaches nothing.",
  "Then prepare the chart before the first candle: mark the key levels, zones and structure you can already see, and, for an ORB plan, wait for the opening range to form. The simulator in this module shows only candles that have already closed, just like real time.",
  "The simulator offers two kinds of data, always labelled: synthetic intraday futures sessions (made up, with no edge built in) and historical daily prices for one real stock, with the dates hidden until the end so you cannot remember what happened next."],
  so:"Decide what you will practise before the session, prepare levels before the first candle, and know whether the data is synthetic or historical.",
  quiz:[{q:"What should you decide before a simulator session?",o:["Instrument, session, timeframe and setup","Nothing: just click","Only the profit goal"],a:0,w:"Practise one thing on purpose."},
   {q:"Why does the simulator hide future candles?",o:["So you decide with the same information as in real time","To make it harder for no reason","It does not"],a:0,w:"No hindsight."},
   {q:"Why are the historical dates hidden until the end?",o:["So you cannot remember what happened next","Because they are made up","To save space"],a:0,w:"The data is real; the dates are hidden."}]},
 "bx5-orders":{t:"Indicators, orders, sizing and management",min:7,body:[
  "Use only the indicators your plan uses. Then size before you click: size = risk limit \u00f7 (stop distance \u00d7 point value), rounded down, and remember that costs add to every loss and subtract from every win.",
  "The simulator\u2019s orders work like real ones. A market order fills at the next price available, with slippage. A limit order fills only if price trades to your limit. A bracket attaches a stop and a target. Moving the stop to break-even or closing early are management decisions, and your plan should say when you make them.",
  "Costs are charged on every order: a hypothetical commission and slippage. A strategy that only works with zero costs does not work."],
  so:"Size from your stop and risk limit, use the order types as you would for real, follow your management rules, and count every cost.",
  quiz:[{q:"Risk limit $100, MES ($5 a point), 6-point stop. How many contracts?",o:["3","4","2"],a:0,w:"100 \u00f7 30 = 3.3, rounded down."},
   {q:"When does a buy limit order fill?",o:["Only if price trades down to your limit","Always, at once","At the day\u2019s high"],a:0,w:"Price must reach it."},
   {q:"A strategy is profitable only with zero costs. Is it worth trading?",o:["No: real trading always has costs","Yes","Only in simulation"],a:0,w:"Costs are real."}]},
 "bx5-review":{t:"Recording and reviewing trades",min:6,body:[
  "Record every trade straight away: the setup, side, size, entry, stop, exit, costs, result in dollars and in R, and whether you followed every rule. Record no-trade sessions too: a correct skip is a good decision.",
  "Review on a schedule, not after every trade. Look at the numbers (win rate, average R, net result after costs) and, more importantly, at rule-following. A losing trade that followed the rules is fine; a winning trade that broke them is a problem, because it teaches the wrong lesson.",
  "End each review with one specific change to practise next time, for example \u201cwait for the confirmation close\u201d or \u201cnever move a stop further away\u201d."],
  so:"Record every trade and no-trade at once. Review on a schedule, judge rule-following first, and choose one specific thing to improve.",
  quiz:[{q:"A winning trade broke your rules. How should you see it?",o:["As a problem: it teaches the wrong lesson","As a success","It does not matter"],a:0,w:"Process over outcome."},
   {q:"Should no-trade sessions be recorded?",o:["Yes","No"],a:0,w:"Skipping correctly is a decision."},
   {q:"What should a review end with?",o:["One specific change to practise","A bigger position size","Nothing"],a:0,w:"Small, specific improvements."}]},
 "bx6-fin":{t:"Financial readiness and a knowledge check",min:7,body:[
  "Before any real money, check the foundations: an emergency fund (often 3 to 6 months of essential expenses) in savings; no high-interest debt such as credit card balances, which costs more than investing usually earns; and a clear separation between money for long-term investing and any money for trading.",
  "Trading money must be risk capital: money you could lose entirely without it affecting bills, savings, education or your emergency fund. Most day traders lose money, so plan as if this money could be gone.",
  "Check your knowledge honestly: can you explain your plan, your account, your costs and your worst case to someone else? The assessments in this academy are one check; your own written explanation is another."],
  so:"Emergency fund first, no high-interest debt, and trade only with money you could lose entirely. Check that you can explain your plan, costs and worst case.",
  quiz:[{q:"Which should usually come before investing?",o:["An emergency fund and paying off high-interest debt","Buying the newest stock","A margin account"],a:0,w:"Foundations first."},
   {q:"What is risk capital?",o:["Money you could lose entirely without harming your needs","Your rent money","Your emergency fund"],a:0,w:"Only money you can lose."},
   {q:"How can you check your knowledge?",o:["Explain your plan, costs and worst case to someone else","Count your indicators","Watch more videos only"],a:0,w:"Explaining shows understanding."}]},
 "bx6-rules":{t:"Goals, risk limits, account choice and written rules",min:6,body:[
  "Write your goals with time horizons, and your limits in numbers: how much you will invest each month; for trading, the maximum risk per trade (for example 1%), a daily loss limit, and a maximum total loss after which you stop and return to simulation.",
  "Choose the account to match: a retirement or taxable account for investing; for adults who trade, a regulated broker (checked on BrokerCheck or NFA BASIC) with only the permissions your plan needs.",
  "Your written rules are the plans you built in this academy: the investment plan from Course 1, the ORB plan from Course 2 and the advanced playbook from Course 3. Real money should follow a written, tested plan, never a feeling."],
  so:"Write goals and numeric limits, including a maximum total loss that sends you back to simulation. Match the account to the goal, and follow written plans only.",
  quiz:[{q:"Which is a numeric limit?",o:["Risk at most 1% per trade","Trade carefully","Be smart"],a:0,w:"Numbers can be checked."},
   {q:"What should happen if you reach your maximum total loss?",o:["Stop and return to simulation","Double the size to win it back","Change brokers"],a:0,w:"A written stop."},
   {q:"What should real money follow?",o:["A written, tested plan","A tip","A feeling"],a:0,w:"Plans, not feelings."}]},
 "bx6-practice":{t:"Practice requirements, review and continuing education",min:6,body:[
  "Set practice requirements before real money, and make them about behaviour, not profit: for example, at least 50 journaled simulated trades, at least 90% of them following every rule, and at least two months of weekly reviews.",
  "Even then, simulation results are kinder than real ones (Bonus Module 2). Meeting your requirements means you are ready to consider a very small start, not that you will profit.",
  "Keep learning on a schedule: monthly reviews of your journal, one topic to study each month, and a yearly review of your whole plan. Markets change, and so do you."],
  so:"Make practice requirements about rule-following, not profit. Meeting them means ready to consider a very small start, not a promise. Keep a learning schedule.",
  quiz:[{q:"Which is a good practice requirement?",o:["50 journaled trades with 90% rule-following","Make $1,000 in simulation","Practise until bored"],a:0,w:"Behaviour, not profit."},
   {q:"You meet every requirement. What does that mean?",o:["You may consider a very small start; profit is not promised","You will profit","You can use large size"],a:0,w:"No guarantees."},
   {q:"How often should the whole plan be reviewed?",o:["At least yearly","Never","Only after losses"],a:0,w:"Plans need updates."}]},
 "bx6-wait":{t:"When to wait, and rules for minors",min:6,body:[
  "Good reasons to delay or avoid real money: no emergency fund; high-interest debt; money you may need soon; pressure from someone else; not understanding what you would buy; breaking your rules in simulation; or using trading to recover losses or to cope with stress. Waiting is a decision, and often the right one.",
  "For minors (under 18 in most US states), the path is different. Investing is possible through a custodial account (UTMA or UGMA) managed by a parent or guardian, or a custodial Roth IRA if the minor has earned income. Day trading, futures, margin, options and prop firm evaluations are not available to minors.",
  "In this academy, every practical activity is simulated, for every age. A minor\u2019s trading plan is a practice plan: keep simulating, keep journaling, and revisit the plan as an adult."],
  so:"Wait when foundations are missing, under pressure, or when rules break in simulation. Minors invest only through adult-managed custodial accounts and keep all trading in simulation.",
  quiz:[{q:"Someone pressures you to open an account today. What should you do?",o:["Wait: pressure is a reason to delay","Open it at once","Borrow money to start"],a:0,w:"Never rush."},
   {q:"How can a 16-year-old start investing?",o:["Through a custodial account managed by a parent or guardian","A margin account in their own name","A prop firm evaluation"],a:0,w:"Adult-managed."},
   {q:"What is a minor\u2019s trading plan in this academy?",o:["A practice plan, in simulation only","A plan for real futures","Not allowed at all"],a:0,w:"Simulation only."}]}
});
Object.assign(LABINFO,{
 "ts-sim":{t:"Trading simulator",brief:"Practise with synthetic intraday futures or historical daily stock prices, one candle at a time, with commissions and slippage and no future candles shown. Every trade goes into your journal.",goal:"Journal at least 3 trades or sessions, then complete a review."},
 "rd-inv":{t:"Investing readiness plan",brief:"Check your foundations, goals, account and practice, and write the conditions that would make you wait. Download your plan.",goal:"Complete every section."},
 "rd-trd":{t:"Trading readiness plan",brief:"Check risk capital, knowledge, written rules and practice requirements, using your results from this academy, and write your stop and wait conditions. Download your plan.",goal:"Complete every section."}
});

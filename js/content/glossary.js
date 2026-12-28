/* Financial dictionary. Every lesson links the terms it uses here.
 t: term as written in lessons (matched case-insensitively), d: plain-language definition,
 a: other spellings to match, s: a related term id to explore next. */
const GLOSSARY=[
 {t:'Asset',d:'Something you own that has value or can earn money, such as cash, shares, a house or a business.'},
 {t:'Liability',a:['liabilities'],d:'Something you owe, such as a loan, a credit card balance or a mortgage.'},
 {t:'Equity',d:'What is left for the owners after everything owed is paid: assets minus liabilities. Also used to mean shares in a company.'},
 {t:'Wealth',d:'Everything you own minus everything you owe. Income is money coming in; wealth is what you keep and build.'},
 {t:'Compounding',a:['compound growth','compounded'],d:'Earning returns on your earlier returns, so growth speeds up over time, like a snowball rolling downhill.'},
 {t:'Rule of 72',d:'A shortcut: divide 72 by a yearly growth rate to estimate how many years money takes to double. At 8% a year, about 9 years.'},
 {t:'Time value of money',d:'The idea that money today is worth more than the same amount later, because today\u2019s money can be invested and grow.'},
 {t:'Inflation',d:'Prices across the economy rising over time, so each dollar buys a little less.'},
 {t:'Purchasing power',d:'How much your money can actually buy. Inflation lowers it.'},
 {t:'Nominal return',a:['nominal'],d:'Your return before taking inflation into account: the raw percentage your money grew.'},
 {t:'Real return',a:['real terms'],d:'Your return after inflation. Roughly the nominal return minus the inflation rate.'},
 {t:'Interest rate',a:['interest rates'],d:'The price of borrowing money, shown as a yearly percentage. Savers earn it; borrowers pay it.'},
 {t:'Central bank',a:['central banks'],d:'The public institution that sets a country\u2019s short-term interest rate and manages its money supply. In the US it is the Federal Reserve.'},
 {t:'Policy rate',d:'The short-term interest rate a central bank sets. Other rates, such as loans and savings, tend to follow it.'},
 {t:'Bond',a:['bonds'],d:'A loan you make to a government or company. They pay you interest and return your money at a set date.'},
 {t:'Coupon',a:['coupons'],d:'The fixed interest a bond pays each year, set when the bond is created.'},
 {t:'Yield',d:'The return an investment pays as a percentage of its price. When a bond\u2019s price falls, its yield rises.'},
 {t:'Market',d:'Any place or system where buyers and sellers meet and agree on prices.'},
 {t:'Supply',d:'How much of something sellers are willing to offer at each price. Higher prices usually bring more supply.'},
 {t:'Demand',d:'How much of something buyers want at each price. Lower prices usually bring more demand.'},
 {t:'Equilibrium',d:'The price where the amount buyers want equals the amount sellers offer, so the market clears.'},
 {t:'Surplus',d:'More offered than buyers want at the current price. Unsold goods pile up and prices tend to fall.'},
 {t:'Shortage',a:['shortages'],d:'Buyers want more than is offered at the current price. Prices tend to rise.'},
 {t:'Exchange',a:['stock exchange'],d:'An organised marketplace where shares and other investments are bought and sold under set rules.'},
 {t:'Broker',a:['brokers'],d:'A firm that places your buy and sell orders on an exchange and holds your account.'},
 {t:'Bid',a:['bids'],d:'The highest price a buyer is currently willing to pay.'},
 {t:'Ask',a:['asks'],d:'The lowest price a seller is currently willing to accept.'},
 {t:'Spread',d:'The gap between the best bid and the best ask. It is a hidden cost each time you trade.'},
 {t:'Market order',d:'An order to buy or sell right now at the best price available. Fast, but the price is not guaranteed.'},
 {t:'Limit order',d:'An order to buy or sell only at your chosen price or better. The price is controlled, but it may never fill.'},
 {t:'Liquidity',d:'How easily you can buy or sell without moving the price. Busy markets are liquid; quiet ones are not.'},
 {t:'Income statement',d:'A company report showing revenue, costs and profit over a period, such as a quarter or a year.'},
 {t:'Balance sheet',d:'A snapshot of what a company owns, owes and what is left for owners, on one date.'},
 {t:'Cash flow statement',d:'A report of the cash that actually came in and went out of a company over a period.'},
 {t:'Revenue',d:'All the money a company brings in from sales, before any costs.'},
 {t:'Profit',a:['net profit'],d:'What is left from revenue after costs. Also called earnings or net income.'},
 {t:'Gross margin',d:'The share of each sale left after the direct cost of making the product: (revenue minus cost of goods) divided by revenue.'},
 {t:'Operating margin',d:'The share of each sale left after both product costs and running costs, such as wages and rent.'},
 {t:'Earnings per share',a:['EPS'],d:'A company\u2019s profit divided by its number of shares: how much profit each share earned.'},
 {t:'P/E ratio',a:['price-to-earnings ratio','P/E'],d:'Share price divided by earnings per share: how many years of today\u2019s profit investors are paying for.'},
 {t:'Market capitalisation',a:['market cap','market capitalization'],d:'Share price times the number of shares: the market\u2019s price tag for the whole company.'},
 {t:'Index',a:['indices','indexes'],d:'A basket of investments tracked together to summarise a market, such as the S&P 500.'},
 {t:'S&P 500',d:'An index of about 500 large US companies, weighted by size. Often what people mean by \u201cthe market\u201d.'},
 {t:'Index fund',a:['index funds'],d:'A fund that buys everything in an index to match its return at a low cost, rather than trying to beat it.'},
 {t:'ETF',a:['exchange-traded fund'],d:'Exchange-traded fund: a basket of investments that trades on an exchange like a single share.'},
 {t:'Mutual fund',d:'A pooled fund managed by professionals, bought and sold once a day at its end-of-day price.'},
 {t:'Expense ratio',d:'The yearly fee a fund charges, as a percentage of what you hold in it.'},
 {t:'Dividend',a:['dividends'],d:'A share of a company\u2019s profit paid out in cash to its shareholders.'},
 {t:'Share',a:['shares','stock'],d:'A small unit of ownership in a company.'},
 {t:'Ticker symbol',a:['ticker'],d:'The short code for an investment on an exchange, such as AAPL for Apple.'},
 {t:'Risk',d:'The chance that results differ from what you expect, including losing money.'},
 {t:'Volatility',d:'How much an investment\u2019s price swings up and down around its average.'},
 {t:'Drawdown',d:'The fall from a peak to a later low, usually shown as a percentage.'},
 {t:'Time horizon',d:'How long until you need the money. Longer horizons can usually ride out bigger falls.'},
 {t:'Diversification',d:'Spreading money across investments that do not all move together, so one bad result cannot sink everything.'},
 {t:'Correlation',a:['low correlation'],d:'How closely two investments move together. Low correlation means they often move independently.'},
 {t:'Asset allocation',d:'How you split money between types of investment, such as stocks, bonds and cash.'},
 {t:'Rebalancing',d:'Buying and selling to bring a portfolio back to its target mix after markets move it.'},
 {t:'Loss aversion',d:'The tendency for a loss to feel about twice as painful as an equal gain feels good.'},
 {t:'Herding',d:'Following what the crowd is doing instead of your own research.'},
 {t:'Overconfidence',d:'Believing your knowledge or predictions are better than they are, which often leads to trading too much.'},
 {t:'FOMO',a:['fear of missing out'],d:'Fear of missing out: the urge to jump in because others seem to be making money.'},
 {t:'Dollar-cost averaging',d:'Investing a fixed amount on a regular schedule, whatever the price, so you buy more when prices are low.'},
 {t:'Candlestick',a:['candle','candles','candlesticks'],d:'A chart mark showing one period\u2019s open, high, low and close. The thick body spans open to close; thin wicks reach the high and low.'},
 {t:'OHLC',a:['open, high, low and close'],d:'Open, high, low, close: the four prices that describe one period of trading.'},
 {t:'Wick',a:['wicks','shadow'],d:'The thin line above or below a candle\u2019s body, showing the highest and lowest prices reached.'},
 {t:'Bullish',a:['bull'],d:'Buyers in control and prices rising. Think of buyers winning a tug-of-war.'},
 {t:'Bearish',a:['bear'],d:'Sellers in control and prices falling.'},
 {t:'Bull market',d:'A long stretch of rising prices, often defined as a rise of 20% or more from a low.'},
 {t:'Bear market',d:'A long stretch of falling prices, often defined as a fall of 20% or more from a high.'},
 {t:'Volume',d:'How many shares or contracts changed hands in a period. Spikes often mark big news.'},
 {t:'Uptrend',d:'Price climbing in a staircase of higher highs and higher lows.'},
 {t:'Downtrend',d:'Price falling in a staircase of lower highs and lower lows.'},
 {t:'Sideways market',a:['sideways'],d:'Price moving between a floor and a ceiling with no lasting direction.'},
 {t:'Higher high',a:['HH','higher highs'],d:'A peak above the previous peak. A building block of an uptrend.'},
 {t:'Higher low',a:['HL','higher lows'],d:'A dip that stops above the previous dip. A building block of an uptrend.'},
 {t:'Lower high',a:['LH','lower highs'],d:'A rally that peaks below the previous peak. Often the first warning that an uptrend is tiring.'},
 {t:'Lower low',a:['LL','lower lows'],d:'A dip below the previous low. A building block of a downtrend.'},
 {t:'Support',d:'A price area where buyers have stepped in again and again, acting like a floor.'},
 {t:'Resistance',d:'A price area where sellers have stepped in again and again, acting like a ceiling.'},
 {t:'Moving average',a:['moving averages'],d:'The average closing price over a set number of recent days, redrawn each day to smooth out noise.'},
 {t:'Golden cross',d:'When a faster moving average, often the 50-day, crosses above a slower one, often the 200-day.'},
 {t:'Death cross',d:'When a faster moving average crosses below a slower one.'},
 {t:'Trendline',a:['trend line'],d:'A line drawn through swing lows (or highs) to show the direction and slope of a trend.'},
 {t:'Stop-loss',a:['stop'],d:'A pre-set exit that sells if price reaches a level, to cap the loss you accept. It cannot guarantee the exact exit price.'},
 {t:'Swing high',a:['swing highs'],d:'A peak with lower prices on both sides.'},
 {t:'Swing low',a:['swing lows'],d:'A dip with higher prices on both sides.'},
 {t:'Break of structure',a:['BOS'],d:'Price moving past the last swing high or low in the direction of the trend, confirming it continues.'},
 {t:'Change of character',a:['CHoCH'],d:'The first break of structure against the trend, an early sign it may be changing.'},
 {t:'Opening range',a:['ORB','opening range breakout'],d:'The high and low of the first minutes of a session. In this academy, 9:30 to 9:45 a.m. Eastern Time.'},
 {t:'Futures',a:['futures contract'],d:'A contract to buy or sell something at a set price on a future date. Small price moves can mean large gains or losses.'},
 {t:'Options',d:'Contracts giving the right, but not the duty, to buy or sell at a set price before a date.'},
 {t:'Derivative',a:['derivatives'],d:'A contract whose value comes from something else, such as a share or an index. You do not own the underlying thing.'},
 {t:'Commodity',a:['commodities'],d:'A raw material traded in bulk, such as oil, gold or wheat.'},
 {t:'Foreign exchange',a:['forex'],d:'The market for swapping one currency for another.'},
 {t:'REIT',a:['real estate investment trust'],d:'Real estate investment trust: a company that owns property and pays most of its income to shareholders.'},
 {t:'Cryptocurrency',a:['crypto'],d:'A digital asset recorded on a blockchain. Prices can swing very sharply.'},
 {t:'401(k)',a:['403(b)'],d:'A US workplace retirement account. You contribute from your pay, often with an employer match.'},
 {t:'IRA',a:['Roth IRA','traditional IRA'],d:'Individual retirement account. Traditional IRAs may cut tax now; Roth IRAs are taxed now but can be tax-free later.'},
 {t:'Employer match',a:['employer matching'],d:'Money your employer adds to your retirement account when you contribute, up to a limit.'},
 {t:'Vesting',d:'The schedule for when employer contributions become fully yours.'},
 {t:'Leverage',a:['margin account'],d:'Using borrowed money or contracts to control a bigger position than your cash. It magnifies gains and losses.'},
 {t:'Position sizing',d:'Choosing how many shares or contracts to trade so that a loss at your stop stays within your risk limit.'},
 {t:'Risk-to-reward ratio',a:['risk-to-reward','R-multiple'],d:'How much you could gain compared with how much you risk. Risking $100 to make $200 is 1:2, or 2R.'}
];
GLOSSARY.forEach(g=>g.id=g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));

/* "Explain it more simply": a plainer telling of each lesson, at about a sixth-grade level. */
const SIMPLE={
 'markets-0':'Imagine a lemonade stand on a hot day. Lots of people want lemonade, so the seller can charge more, and other kids decide to open stands too. The higher price is a message: \u201cmake more, people want this.\u201d That is all a price signal is.',
 'markets-1':'Buyers want things cheap; sellers want them dear. The price ends up where they meet. If something suddenly gets popular, more buyers show up and the price climbs. If it suddenly gets easier to make, more sellers show up and the price drops.',
 'markets-2':'At a stock exchange, buyers shout the most they will pay (the bid) and sellers shout the least they will take (the ask). The small gap between them is the spread. If you are in a hurry, you pay the gap. If you can wait, you name your price and hope someone accepts.',
 'money-0':'Put $100 in and earn 10%: now you have $110. Next year you earn 10% on $110, not just on $100. Your earnings start earning too. Give it enough years and this snowball does most of the work.',
 'money-1':'If your money grows 4% but prices grow 6%, you can buy less than before, even though you have more dollars. Always ask: did my money grow faster than prices?',
 'money-2':'The central bank sets how expensive it is to borrow. When borrowing is expensive, people spend less, so prices calm down. Old bonds paying low interest look worse when new ones pay more, so their prices drop.',
 'reading-0':'A company keeps three report cards. One shows what it earned this year. One shows what it owns and owes today. One shows the actual cash that came in and went out. Profit can look good on paper while cash is running low, so read them together.',
 'reading-1':'Margin is how many cents a company keeps from each dollar of sales. P/E is how many years of today\u2019s profit you are paying for when you buy a share. A high P/E means people expect the company to grow.',
 'reading-2':'An index is a shopping basket of many companies. When the news says \u201cthe market rose,\u201d it usually means one basket. Bigger companies take up more room in the basket, so they move it more.',
 'risk-0':'Investments that can grow a lot can also fall a lot. If you need the money soon, a big fall could hurt you. If you will not need it for 20 years, you have time to wait for a recovery.',
 'risk-1':'Do not put all your eggs in one basket. If you own many different things, one bad egg cannot spoil the whole meal. It will not stop everything falling in a crash, but it protects you from one company sinking you.',
 'risk-2':'When prices drop, your brain screams \u201cget out!\u201d That feeling often shows up at the worst time. Setting simple rules ahead of time, such as investing the same amount every month, means your plan makes the decision, not your mood.'
};

/* Phase 2 additions */
GLOSSARY.push(
 {t:'Income',d:'Money coming in, such as pay from a job, over a period of time.'},
 {t:'Net worth',d:'Everything you own minus everything you owe. It can be negative, for example when student loans are bigger than savings.'},
 {t:'Emergency fund',d:'Savings set aside for surprises, usually enough to cover a few months of essential costs such as rent, food and bills.'},
 {t:'Timeframe',a:['timeframes'],d:'How much time each candle or bar on a chart covers: one minute, one day, one week and so on.'},
 {t:'Line chart',d:'A chart that joins one price per period, usually the closing price, into a single line.'},
 {t:'Bar chart',d:'A price chart that shows the open, high, low and close of each period as a vertical bar with small ticks.'},
 {t:'Doji',d:'A candle where the open and close are almost equal, so it has almost no body. Neither buyers nor sellers won the period.'},
 {t:'Stock split',a:['split','splits'],d:'When a company turns each share into several cheaper shares. The total value you own does not change.'},
 {t:'Adjusted price',a:['adjusted prices'],d:'Historical prices rescaled so that splits and dividends do not show up as false jumps or crashes on a chart.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv1-wealth':'Income is the money that comes in each month. Wealth is what you have left and have built up. Make a list of what you own and a list of what you owe. Take the second away from the first: that number is your net worth.',
 'inv1-saving':'Savings are like a sturdy piggy bank: safe, ready, but slow. Investing is like planting a tree: it can grow a lot, but some years it loses leaves. Keep money for surprises in the piggy bank first. Only plant money you will not need for a long time.',
 'inv1-risk':'Things that can grow a lot can also shrink a lot. Giving your money many years helps, but nothing is promised. If someone says you are guaranteed to get rich, walk away.',
 'inv7-axes':'Time goes along the bottom, left to right. Price goes up the side. Higher means more expensive. Before you look at the shape, read the labels: what is it, and how much time does each mark cover?',
 'inv7-candles':'Each candle is one day of a story. The fat part shows where the day started and ended. The thin lines show how high and how low it went. Hollow means it ended higher than it started; solid red means it ended lower.',
 'inv7-timeframes':'Zoom out, and five daily candles squash into one weekly candle. Zoom out more, and you see the whole year. Volume bars at the bottom show how busy each day was. And a sudden drop might just be a split, where one share became two smaller shares.'
});

/* Phase 2 round 2 additions */
GLOSSARY.push(
 {t:'Cash equivalent',a:['cash equivalents'],d:'Very safe, easy-to-reach places for money, such as savings accounts, money market funds and Treasury bills.'},
 {t:'Treasury bill',a:['Treasury bills'],d:'A short-term loan to the US government, repaid within a year.'},
 {t:'Money market fund',a:['money market funds'],d:'A fund that holds very short, very safe loans. Its value barely moves, and it pays a small amount of interest.'},
 {t:'Underlying asset',a:['underlying'],d:'The thing whose price a derivative contract is based on, such as a stock, an index, oil or a currency.'},
 {t:'Brokerage account',a:['taxable brokerage account','taxable account'],d:'An investment account with no special tax benefits. You can withdraw at any time, and you pay tax on dividends and gains.'},
 {t:'Tax-advantaged account',a:['tax-advantaged'],d:'An account, such as an IRA, 401(k) or HSA, that gives tax benefits in return for rules on how and when you can withdraw.'},
 {t:'Custodial account',a:['custodial accounts'],d:'An account an adult opens and manages for someone under 18. The money belongs to the young person.'},
 {t:'Settlement fund',d:'Where cash sits inside an investment account before it is invested. Money can wait here for years if no one chooses investments.'},
 {t:'HSA',a:['health savings account'],d:'Health savings account: a tax-advantaged account for people with certain high-deductible health plans, used for medical costs.'},
 {t:'Pension',d:'A retirement income an employer promises to pay each month, usually based on your salary and years of work.'},
 {t:'Rollover',d:'In retirement savings: moving money from an old plan into a new plan or an IRA, without cashing out. In futures trading: switching from a contract that is about to expire to the next contract month.'},
 {t:'Early withdrawal penalty',d:'An extra charge, on top of tax, for taking money out of a retirement account too early, generally before age 59\u00bd.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv3-own':'You can do three things with money. Buy a piece of a business (a stock): it can grow a lot or shrink a lot. Lend it to someone (a bond): they pay you interest and give it back later. Or park it somewhere safe (cash): steady, but slow.',
 'inv3-funds':'A fund is a basket with many investments inside. Buy one share and you own a tiny bit of everything in the basket. An index fund just copies a list, like the S&P 500, and charges a small fee. A REIT is a basket of buildings that pays you part of the rent.',
 'inv3-other':'Gold, oil and wheat are raw materials. Currencies are money from different countries. Crypto is digital money on the internet. None of them pays you anything while you wait, and their prices can jump around a lot.',
 'inv3-deriv':'A derivative is a deal about something else\u2019s price. Futures are promises to buy or sell later. Options are the choice to buy or sell later. A small amount of money controls a big deal, so you can win or lose fast.',
 'inv4-accounts':'An account is a box. Investments are what you put in the box. Putting money in the box does not invest it: you still have to choose what to buy. If you are under 18, an adult opens a special box for you.',
 'inv4-iras':'Every account asks: pay tax now, or pay tax later? Traditional: no tax now, tax later. Roth: tax now, no tax later. If you think your tax rate will go up, paying now is usually better.',
 'inv4-work':'Your job may offer a retirement plan. If you save some of your pay, your employer may add extra money: that is the match. Some of that extra money only becomes yours after you have worked there a while.'
});

/* Phase 2 round 3 additions */
GLOSSARY.push(
 {t:'IPO',a:['initial public offering'],d:'Initial public offering: when a company sells shares to the public for the first time, to raise money.'},
 {t:'Retail investor',a:['retail investors'],d:'An individual person investing their own money, usually in small amounts.'},
 {t:'Institutional investor',a:['institutional investors','institutions'],d:'An organisation, such as a pension fund, insurer or mutual fund, that invests large pools of other people\u2019s money.'},
 {t:'Market maker',a:['market makers'],d:'A firm that constantly offers to buy and sell, so trades can happen quickly. It earns the spread.'},
 {t:'SEC',a:['Securities and Exchange Commission'],d:'The Securities and Exchange Commission: the US regulator that writes and enforces rules for investment markets.'},
 {t:'Correction',d:'A fall of roughly 10% to 20% from a recent high. Smaller than a bear market.'},
 {t:'Large-cap',a:['small-cap','mid-cap'],d:'A way of sizing companies by market cap. Large-cap is often over $10 billion; small-cap is often under $2 billion.'},
 {t:'Slippage',d:'When an order fills at a worse price than expected, often because the order was bigger than the buyers or sellers waiting at the best price.'},
 {t:'Order book',d:'The live list of buy orders (bids) and sell orders (asks) waiting at each price.'},
 {t:'Fractional share',a:['fractional shares'],d:'A piece of one share, such as 0.2 of a share, bought with a dollar amount instead of a whole number of shares.'},
 {t:'Dividend yield',d:'The yearly dividend divided by the share price. A $2 dividend on a $50 share is a 4% yield.'},
 {t:'Growth company',a:['growth companies','growth stock'],d:'A company expected to grow sales and profits quickly. It usually reinvests profits instead of paying large dividends.'},
 {t:'Value company',a:['value companies','value stock'],d:'An established company whose shares look cheap compared with what it earns.'},
 {t:'Sector',a:['sectors'],d:'A group of companies that do similar things, such as technology, health care or energy.'},
 {t:'Holdings',d:'The list of investments a fund owns, and how much of the fund each one makes up.'},
 {t:'Overlap',d:'When two funds own many of the same investments, so owning both adds less diversification than it seems.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv2-why':'Markets let people with spare money help businesses that need money, and let people sell their investments to someone else. Lots of players take part: regular people, giant funds, firms that always buy and sell, brokers, companies and the referees who make the rules.',
 'inv2-bull':'A bull market is a long climb. A bear market is a long fall of 20% or more. Both feel like they will last forever. Neither does.',
 'inv2-cap':'To know how big a company is, multiply its share price by how many shares there are. A pricey share does not mean a big company. Liquidity means how easy it is to buy or sell without pushing the price around.',
 'inv5-tickers':'Every stock has a short nickname, like AAPL for Apple. Use it so you buy the right thing. You can even buy a slice of one share. Stocks trade on weekdays from 9:30 to 4:00 New York time.',
 'inv5-kinds':'Growth companies are racing to get bigger. Value companies are steady and look cheap. Some companies share profits with you as dividends. And companies are sorted into groups, like tech or health, that behave differently.',
 'inv5-funds':'Look inside a fund before you buy: what does it own, and how much does it charge each year? Two funds with different names can own the same companies, so you might own the same thing twice.'
});

/* Phase 2 round 4 additions */
GLOSSARY.push(
 {t:'Business model',d:'The way a company turns what it does into money: selling products, subscriptions, fees, advertising and so on.'},
 {t:'Competitive advantage',a:['moat'],d:'Something that makes it hard for rivals to take a company\u2019s customers or profits, such as a strong brand or lower costs.'},
 {t:'Network effect',d:'When a product becomes more useful the more people use it, like a messaging app.'},
 {t:'Switching costs',d:'The time, money or hassle of moving from one product or service to a rival, which keeps customers from leaving.'},
 {t:'Earnings report',a:['earnings reports'],d:'A company\u2019s quarterly announcement of its revenue, profit and earnings per share.'},
 {t:'Guidance',d:'What a company\u2019s managers say they expect for the coming months, such as sales or profit forecasts.'},
 {t:'Interest coverage',d:'Operating profit divided by yearly interest: how many times a company could pay its interest bill.'},
 {t:'Earnings yield',d:'Earnings per share divided by share price: the P/E ratio flipped over. A P/E of 20 is a 5% earnings yield.'},
 {t:'Margin of safety',d:'Paying a price well below your estimate of what something is worth, to leave room for being wrong.'},
 {t:'Pullback',a:['pullbacks'],d:'A short fall in price inside a larger trend, before the trend continues.'},
 {t:'Area of interest',a:['areas of interest'],d:'A price area where the market reacted before, worth watching. It describes the past and is not a prediction.'},
 {t:'Lagging signal',a:['lagging signals','lagging'],d:'A signal that appears after a move has already started, because it is based on past prices.'},
 {t:'GDP',a:['gross domestic product'],d:'Gross domestic product: the total value of everything an economy produces.'},
 {t:'CPI',a:['Consumer Price Index'],d:'Consumer Price Index: a measure of how the prices of everyday goods and services change, used to track inflation.'},
 {t:'Unemployment rate',d:'The share of people who want a job but cannot find one.'},
 {t:'Jobs report',d:'A monthly government report on how many jobs were added or lost, and the unemployment rate.'},
 {t:'Recession',a:['recessions'],d:'A significant, lasting fall in economic activity, with falling output and rising unemployment.'},
 {t:'Economic cycle',a:['economic cycles'],d:'The repeating pattern of expansion, peak, contraction and trough that economies go through.'},
 {t:'Sector rotation',d:'Investors moving money between sectors as the economic cycle changes.'},
 {t:'Earnings season',d:'The few weeks after each quarter ends when most public companies report their results.'},
 {t:'Market sentiment',a:['sentiment'],d:'The overall mood of investors, from fearful to greedy.'},
 {t:'Economic calendar',d:'A schedule of upcoming economic data releases and central bank decisions, with forecasts and actual results.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv6-model':'First ask: who pays this company, and for what? Then ask: why can\u2019t a rival just steal those customers? That reason is its moat. Moats can dry up, so keep checking.',
 'inv6-debt':'Borrowing is fine until a company can\u2019t pay the interest. Check whether profits cover interest many times over. And remember, a good report only lifts the price if it beats what people expected.',
 'inv6-value':'P/E tells you how many dollars you pay for each $1 of yearly profit. Compare it with similar companies. Then only pay a price that leaves room for you being wrong.',
 'inv8-trend':'An uptrend is a staircase going up: each step higher than the last. A downtrend is a staircase going down. Small steps back are normal. A step that fails to reach the last high is an early warning.',
 'inv8-levels':'Support is a floor where price has bounced before. Resistance is a ceiling where it has stopped before. Floors and ceilings can break, so treat them as places to watch, not promises.',
 'inv8-ma':'A moving average is the average price of the last 50 or 200 days. It smooths out the bumps. Because it looks backwards, it always reacts after price has moved.',
 'inv8-limits':'Look at the long-term chart first, then zoom in. Patterns look obvious afterwards but are hard to spot as they happen. Use charts to describe, not to predict.',
 'inv9-data':'GDP is how much stuff the country makes. CPI is how fast prices go up. The jobs report is how many people found work. Investors watch all three.',
 'inv9-cycle':'The economy goes up and down like a wave: growing, getting too hot, shrinking, then bottoming out. Different companies do better at different parts of the wave.',
 'inv9-expect':'Markets care about surprises. If everyone already expected the news, the price may hardly move. If the news is a surprise, it can move a lot, sometimes in an odd direction.'
});

/* Phase 2 round 5 additions */
GLOSSARY.push(
 {t:'Concentration risk',d:'Having too much money riding on one company, industry or country, so one bad outcome hurts a lot.'},
 {t:'Target-date fund',a:['target-date funds'],d:'A single fund for people retiring around a set year. It slowly shifts from stocks towards bonds as that year gets closer.'},
 {t:'Glide path',d:'The planned schedule a target-date fund follows as it moves from stocks towards bonds over time.'},
 {t:'Lump sum',d:'A large amount of money received or invested all at once, such as an inheritance or a bonus.'},
 {t:'Total return',d:'The full gain or loss on an investment: price change plus dividends or interest, as a percentage of what you started with.'},
 {t:'Benchmark',a:['benchmarks'],d:'A fair yardstick, usually an index, used to judge how well an investment or portfolio has done.'},
 {t:'Capital gain',a:['capital gains'],d:'The profit from selling an investment for more than you paid. It can be taxed in a taxable account.'},
 {t:'Panic selling',d:'Selling investments in a rush because of fear during a fall, often locking in losses.'},
 {t:'Beneficiary',a:['beneficiaries'],d:'The person you name to receive an account if you die.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv10-goals':'Start with what the money is for, how much you need and when. Then make sure no single company, or single country, can wreck the plan if it goes badly.',
 'inv10-dca':'Putting in the same amount every month means you buy more when prices are low. A target-date fund does the mixing for you and slowly gets safer as your retirement year gets closer.',
 'inv11-perf':'To see how you really did, add the dividends to the price change. Then compare with a fair yardstick, like an index, over years, not days.',
 'inv11-rebal':'If one part of your mix grows a lot, you end up taking more risk than you planned. Rebalancing puts the mix back. Watch out for fees and taxes when you do it.',
 'inv11-review':'Check your plan once or twice a year, using a short list. Change it when your life changes, not when the news is scary.'
});

/* Phase 2 round 6 additions */
GLOSSARY.push(
 {t:'Investment plan',a:['investment plans'],d:'A short written plan that says what you are investing for, how much risk you will take, what you will hold, and what you will do when markets fall.'},
 {t:'Risk capacity',d:'How much risk your situation can afford, based on how soon you need the money, your emergency fund and how steady your income is.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'inv12-plan':'Write down three things: what the money is for and when, how much risk you can take (go with the safer of what you feel and what you can afford), and which account it goes in.',
 'inv12-keep':'Then write down what you will own and why, how much you will add and when, and what you will do if prices drop a lot. Deciding now makes the hard days easier.'
});

/* Course 2 round 1 additions */
GLOSSARY.push(
 {t:'Day trading',a:['day trader','day traders'],d:'Opening and closing every position within the same day, so nothing is held overnight.'},
 {t:'Swing trading',a:['swing trader','swing traders'],d:'Holding a trade for a few days to a few weeks to catch one move in price.'},
 {t:'Scalping',a:['scalper','scalpers'],d:'Very short trades lasting seconds to minutes, aiming for very small price moves.'},
 {t:'Going long',a:['long position','long positions'],d:'Buying first and selling later. It profits if the price rises.'},
 {t:'Going short',a:['short position','short positions','short selling','short seller'],d:'Selling first and buying back later. It profits if the price falls, and the possible loss has no fixed ceiling.'},
 {t:'P&L',a:['profit and loss'],d:'Profit and loss: the money made or lost on a trade, after costs.'},
 {t:'Trading session',a:['trading sessions'],d:'The hours when a major market centre, such as Tokyo, London or New York, is most active.'},
 {t:'Margin',d:'In futures, the deposit a broker holds so you can control a contract worth much more. Losses come out of it.'},
 {t:'Liquidation',d:'When a broker closes your positions automatically because losses have used up too much of your margin.'},
 {t:'Tick',a:['ticks','tick size'],d:'The smallest price step a futures contract can move. For ES it is 0.25 points.'},
 {t:'Tick value',d:'How much money one tick is worth on one contract. For ES it is $12.50.'},
 {t:'Point value',d:'How much money a full one-point move is worth on one contract. For ES it is $50.'},
 {t:'Contract specifications',a:['contract specs'],d:'The official rules of a futures contract: what it tracks, its size, tick size, hours and expiry dates.'},
 {t:'Micro contract',a:['micro contracts','micros'],d:'A futures contract one tenth the size of the standard or E-mini version, such as MES or MNQ.'},
 {t:'E-mini',d:'A popular size of stock index futures contract, such as ES (S&P 500) or NQ (Nasdaq-100).'},
 {t:'Commission',a:['commissions'],d:'A fee a broker charges for each trade, often per contract and each way.'},
 {t:'Expiration',a:['expiry'],d:'The date a futures contract ends. Stock index futures expire in March, June, September and December.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr1-styles':'Investors buy and hold for years. Traders try to make money from shorter price moves. Day traders finish every trade the same day.',
 'tr1-longshort':'Long means buy low, sell high. Short means sell high first, then buy back lower. Your profit or loss is the gap between the two prices, times how much you traded, minus fees.',
 'tr1-sessions':'Markets are busiest when big cities like London and New York are open, especially at 9:30 a.m. in New York. Quiet hours can be jumpy and hard to trade.',
 'tr1-reality':'Leverage lets a small deposit control a big trade, so losses get big fast. Most day traders lose money. Here, everything is practice with pretend money.',
 'tr2-instr':'A stock is a piece of a company. Forex is trading one currency for another. A futures contract is a standard deal on things like an index or gold, with an end date.',
 'tr2-ticks':'A tick is the smallest step a price can take. Each contract has a set dollar value per tick. Count the ticks, multiply by the value, and you know the profit or loss.',
 'tr2-micro':'Micro contracts are one tenth the size of the bigger ones. They let you take small, sensible risks. If even one micro is too big, skip the trade.',
 'tr2-roll':'Futures have end dates, so traders switch to the next one. Every trade costs fees. A stop can slip in a fast market, so it is not a promise.'
});

/* Course 2 round 2 additions */
GLOSSARY.push(
 {t:'Momentum candle',a:['momentum candles'],d:'A candle with a large body and small wicks, closing near its high or low. One side was clearly in control.'},
 {t:'Rejection candle',a:['rejection candles'],d:'A candle with a long wick and a small body. The prices at the end of the wick were tried and pushed back.'},
 {t:'Consolidation',d:'A period where price moves sideways in a tight area with small, overlapping candles.'},
 {t:'Breakout',a:['breakouts','breakout candle'],d:'When price moves out of a range or past a level. A confirmed breakout has a candle closing beyond the level.'},
 {t:'Market structure',d:'The pattern of swing highs and lows that shows whether a market is trending up, trending down or ranging.'},
 {t:'Range',a:['ranging market','ranging'],d:'A market moving sideways between a roughly flat ceiling and floor.'},
 {t:'Retest',a:['retests'],d:'When price comes back to a level it has just broken, to see whether it now holds from the other side.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr3-form':'A candle keeps changing until its time is up. Only then do you know where it closed. Many rules wait for that close.',
 'tr3-moves':'A big body means one side pushed hard. A long wick means a price was tried and pushed back. A tiny body means nobody won.',
 'tr3-break':'Sideways, squeezed price is called consolidation. A real breakout closes outside the area. A wick poking out and coming back is just a test.',
 'tr3-context':'A candle means more at an important price than in the middle of nowhere. Shapes alone do not predict anything.',
 'tr4-swings':'Prices move in waves. Peaks are swing highs and dips are swing lows. Peaks and dips stepping up means an uptrend.',
 'tr4-trend':'A trend climbs or falls in steps. A range goes sideways between a ceiling and a floor. Breakout rules struggle in messy sideways markets.',
 'tr4-bos':'Closing past the last peak in an uptrend means the trend continues. Closing below the last dip is the first warning it might be turning.',
 'tr4-sr':'Old peaks and dips become levels people watch. A real break closes past the level and then holds when price comes back to it.'
});

/* Course 2 round 3 additions */
GLOSSARY.push(
 {t:'ORH',a:['opening range high'],d:'Opening range high: the highest price, including wicks, from 9:30 to 9:45 a.m. ET.'},
 {t:'ORL',a:['opening range low'],d:'Opening range low: the lowest price, including wicks, from 9:30 to 9:45 a.m. ET.'},
 {t:'Midpoint',a:['range midpoint'],d:'The price halfway between the opening range high and low.'},
 {t:'Failed breakout',a:['failed breakouts'],d:'A close beyond a range followed by a close back inside it.'},
 {t:'Range expansion',d:'Price moving well beyond the opening range after a breakout.'},
 {t:'Confirmation candle',a:['confirmation close'],d:'In a breakout-and-retest entry, the candle after a retest that closes away from the level in the breakout direction.'},
 {t:'Premature entry',a:['premature entries'],d:'Entering before all the conditions in the plan are met, such as before 9:45 or before a candle closes.'},
 {t:'Chasing',d:'Entering after a planned signal has passed, far from the planned price.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr5-what':'The opening range is the highest and lowest price in the first 15 minutes after 9:30 a.m. in New York. The open is busy, so those two prices matter for the rest of the morning.',
 'tr5-levels':'Look at the three 5-minute candles from 9:30 to 9:45. The top of the highest wick is the ORH, the bottom of the lowest wick is the ORL, and halfway between is the midpoint.',
 'tr5-breaks':'A breakout is a candle closing outside the range. If price comes back to the line and bounces, the breakout held. If it closes back inside, it failed.',
 'tr5-expand':'Some days the range is wide and some days narrow. Wide ranges can mean wide stops. Other time windows work differently and need their own testing.',
 'tr6-wait':'Do nothing until 9:45. Let a closed candle outside the range tell you the direction. Jumping in early means trading without proof.',
 'tr6-confirm':'You can buy on the first close outside the range, or wait for price to come back, hold the line and close away again. Waiting gives a closer stop but misses some moves.',
 'tr6-place':'Buy at the confirmation close. Put the stop just past the retest. The target is twice the risk away. Write all three down first.',
 'tr6-invalid':'No full set of steps, no trade. Stop too big, big news coming, too late in the morning: no trade. If you miss it, let it go.'
});

/* Course 2 round 4 additions */
GLOSSARY.push(
 {t:'Confluence',a:['confluences'],d:'A separate piece of evidence that agrees with a setup, such as the bigger trend or a key level.'},
 {t:'Directional bias',d:'The side a trader leans towards before a setup forms, based on the bigger picture. A filter, not a trade.'},
 {t:'Higher timeframe',a:['higher-timeframe'],d:'A longer chart, such as 1-hour or daily, used to see the bigger trend behind a short-term setup.'},
 {t:'EMA',a:['exponential moving average','200 EMA'],d:'An average of recent closing prices that gives more weight to the newest ones. The 200 EMA is a slow version many traders watch.'},
 {t:'VWAP',a:['volume-weighted average price'],d:'The average price paid so far today, weighted by volume. It resets at each open.'},
 {t:'Previous day high',a:['PDH','previous day\u2019s high','PDL','previous day\u2019s low'],d:'Yesterday\u2019s highest (PDH) and lowest (PDL) prices: levels many traders mark each morning.'},
 {t:'Overnight range',a:['overnight high','overnight low'],d:'For futures, the high and low traded between the previous close and today\u2019s 9:30 a.m. open.'},
 {t:'Opening gap',a:['opening gaps'],d:'When the market opens well above or below the previous close.'},
 {t:'Supply zone',a:['supply zones','demand zone','demand zones'],d:'An area where price previously turned down sharply (supply) or up sharply (demand), suggesting sellers or buyers waited there.'},
 {t:'Indicator overload',d:'Using so many indicators that the chart is cluttered and they mostly repeat the same information.'},
 {t:'Risk per trade',d:'The most you will lose on one trade if it hits its stop, often 0.5% to 1% of the account.'},
 {t:'Expectancy',d:'The average result per trade in R: win rate times average win, minus loss rate times average loss.'},
 {t:'Win rate',d:'The share of trades that make money. It means little without the size of wins and losses.'},
 {t:'Daily loss limit',a:['daily loss limits'],d:'The loss after which you stop trading for the rest of the day, no matter what.'},
 {t:'Maximum drawdown',a:['max drawdown'],d:'The biggest fall from a high point to a later low over a period.'},
 {t:'Losing streak',a:['losing streaks'],d:'Several losing trades in a row. Normal for every strategy, which is why risk per trade is kept small.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr7-conf':'A confluence is another clue that agrees with your trade. If the bigger chart is going the same way, that is a good sign. It still is not a promise.',
 'tr7-ind':'VWAP is today\u2019s average price. The 200 EMA is a slow average line. Price above them helps buyers; below helps sellers. High volume means lots of people joined the move.',
 'tr7-levels':'Mark yesterday\u2019s high and low and the overnight high and low. If one of them sits between your entry and your target, the trade may not have room.',
 'tr7-filter':'Don\u2019t trade just before big news. If the clues disagree, wait. Use a few tools well instead of lots of tools badly.',
 'tr8-risk':'Decide how much you are willing to lose first, often 1% or less. Stop distance times the value per point tells you what one contract risks.',
 'tr8-size':'Divide what you can lose by what one contract risks, and round down. If that gives zero, skip the trade.',
 'tr8-rr':'R is one unit of risk. Winning 2R means making twice what you risked. Bigger wins mean you can lose more often and still break even.',
 'tr8-limits':'Have a daily limit and stop when you hit it. Everyone has losing streaks. Stops can slip in fast markets.'
});

/* Course 2 round 5 additions */
GLOSSARY.push(
 {t:'Stop order',a:['stop orders','buy stop','sell stop'],d:'An order that waits until price reaches a trigger, then becomes a market order. It can fill past the trigger in a fast move.'},
 {t:'Stop-limit order',a:['stop-limit'],d:'An order that becomes a limit order at its trigger. It controls price but may not fill at all.'},
 {t:'Bracket order',a:['bracket orders'],d:'An entry sent together with a stop-loss and a take-profit, so the trade is protected as soon as it fills.'},
 {t:'OCO',a:['one cancels the other'],d:'One cancels the other: two linked orders where filling one cancels the other automatically.'},
 {t:'Partial profit',a:['partial profits','partials'],d:'Closing part of a position at a first target while the rest stays open.'},
 {t:'Break-even stop',a:['break-even stops','stop to break-even'],d:'A stop moved to the entry price, so the trade can no longer become a full loss.'},
 {t:'Trailing stop',a:['trailing stops'],d:'A stop moved behind price as the trade moves in your favour, by a rule set in advance.'},
 {t:'Fill price',a:['fill prices'],d:'When an order is executed. The fill price is the price you actually got.'},
 {t:'Revenge trading',d:'Trading to win back a loss straight away, often bigger and faster than the plan allows.'},
 {t:'Overtrading',d:'Taking more trades than the plan allows, often low-quality ones.'},
 {t:'Confirmation bias',d:'Noticing only the evidence that agrees with what you already think.'},
 {t:'Recency bias',d:'Giving too much weight to the last few results.'},
 {t:'Choppy market',a:['choppy markets','chop'],d:'A market swinging back and forth in a tight area, with breakouts that keep failing.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr9-orders':'A market order buys or sells right now. A limit order waits for your price or better. A stop order waits for a price and then buys or sells at whatever is available.',
 'tr9-bracket':'A bracket sends the entry, the stop and the target all at once. When one exit happens, the other is cancelled for you.',
 'tr9-manage':'After you enter, you can take some profit early, move the stop to your entry price, or move it along behind price. Decide which before the trade starts.',
 'tr9-alone':'Once the trade is set up, let it work. Never move the stop further away. Only change things the plan says you can.',
 'tr10-emotion':'Wanting to jump in late, being scared after a loss, and trying to win money back fast are all normal feelings. The plan stops them from making the decisions.',
 'tr10-over':'Don\u2019t take extra trades out of boredom. Stay out when the market is messy or big news is coming.',
 'tr10-bias':'We tend to see only what agrees with us, and to trust the last few results too much. A loss that followed the rules is still a good trade.',
 'tr10-stop':'Decide before the day starts when you will stop. When a rule says stop, stop. A day with no trades can be a good day.'
});

/* Course 2 round 6 additions */
GLOSSARY.push(
 {t:'Backtesting',a:['backtest','backtests'],d:'Applying exact rules to past charts and recording every trade they would have taken.'},
 {t:'Forward testing',a:['forward test'],d:'Applying the same rules to new charts as they happen, in a simulator or on paper.'},
 {t:'Look-ahead bias',d:'Using information in a test that you could not have had at the time, which makes results look better than reality.'},
 {t:'Sample size',d:'How many trades or days a result is based on. Small samples can be produced by chance alone.'},
 {t:'Overfitting',d:'Tuning rules until they fit past data so closely that they fail on new data.'},
 {t:'Profit factor',d:'The total of all winning trades divided by the total of all losing trades.'},
 {t:'Trading journal',a:['journal','journaling'],d:'A record of every trade and no-trade decision, including whether rules were followed and how you felt.'},
 {t:'Trading plan',a:['trading plans'],d:'A written set of rules for what, when and how you trade, how you size and protect trades, and when you stop.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'tr11-test':'Test your rules on old charts by showing one candle at a time, then on new charts as they happen. Never use what you could not have known then.',
 'tr11-sample':'A few trades prove nothing. You need lots, from different kinds of days. Even then, the past is not a promise.',
 'tr11-stats':'Count how often you win, how big wins and losses are, and the average result per trade. Profit factor is wins divided by losses.',
 'tr11-journal':'Write down every trade and every day you chose not to trade, whether you followed the rules, and how you felt. Look for patterns each week.',
 'tr12-plan1':'Write down what you trade, when, the exact steps for getting in, and your short checklist of clues.',
 'tr12-plan2':'Write down how much you risk, where the stop and target go, when you stop for the day, what you may do during a trade, and when you review.'
});

/* Course 3 round 1 additions */
GLOSSARY.push(
 {t:'External structure',a:['major swing','major swings'],d:'The major swing highs and lows that start and end each large move, used to judge the overall trend.'},
 {t:'Internal structure',a:['minor swing','minor swings'],d:'The smaller swings inside one larger move. Useful detail, but not a trend change on its own.'},
 {t:'Impulse move',a:['impulse moves','impulse'],d:'A fast leg in the direction of the trend, with large candles and little overlap.'},
 {t:'Corrective move',a:['corrective moves'],d:'A slower, overlapping leg against the trend.'},
 {t:'Displacement',d:'A forceful run of large candles showing one side overwhelmed the other.'},
 {t:'Invalidation',a:['invalidation point'],d:'The price that would prove an idea wrong. Stops belong just beyond it.'},
 {t:'Multi-timeframe analysis',d:'Reading the same market on several timeframes, each with its own job.'},
 {t:'Top-down analysis',d:'Starting on the highest timeframe and working down to the entry timeframe.'},
 {t:'Fractal',a:['fractal behaviour'],d:'The same shapes, such as trends, pullbacks and ranges, appearing on every timeframe.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an1-layers':'Big swings tell you the trend. Small swings happen inside them. A small dip is not the trend changing.',
 'an1-impulse':'Moves with the trend are fast. Moves against it are slow and messy. A sudden fast move against the trend is a warning.',
 'an1-breaks':'Closing past the last swing with the trend is a BOS. The first close the other way is a CHoCH, a warning. Count closes, not wicks.',
 'an1-invalid':'Every idea has a price that proves it wrong. Put your stop just past it. Swings that would not change your idea are noise.',
 'an2-why':'Big candles show the big picture. Small candles show the detail. A dip on a big chart looks like a drop on a small chart.',
 'an2-frame':'Use the 4-hour chart for direction, the 1-hour to refine, the 15-minute to watch, and the 5- or 3-minute to confirm. Give each one job.',
 'an2-topdown':'Start on the biggest chart and work down. You end up with a lean, bullish or bearish, not a promise.',
 'an2-conflict':'If a small chart goes against a big one, it is usually a dip: wait. If something important breaks on the big chart, step aside.'
});

/* Course 3 round 2 additions */
GLOSSARY.push(
 {t:'Key level',a:['key levels'],d:'A price with strong evidence that it matters: a major swing, repeated reactions, or a flip.'},
 {t:'Support and resistance flip',a:['s/r flip','role reversal'],d:'When a broken level changes role: old resistance holds as support, or old support holds as resistance.'},
 {t:'Range high',a:['range low','range boundaries','range boundary'],d:'The ceiling (range high) and floor (range low) of a sideways market.'},
 {t:'Mid-range',d:'The middle of a range, where there is no nearby level to define risk. A poor location.'},
 {t:'Imbalance',a:['imbalances'],d:'A stretch of price where one side overwhelmed the other, shown by large one-directional candles.'},
 {t:'Base',a:['bases'],d:'The pause of small candles before an impulsive departure. Zones are drawn on the base.'},
 {t:'Impulsive departure',a:['impulsive departures'],d:'The fast, forceful move away from a base that makes it a zone.'},
 {t:'Proximal line',d:'The edge of a zone nearest to current price: the highest body of a demand base, or the lowest body of a supply base.'},
 {t:'Distal line',d:'The far edge of a zone: the lowest wick of a demand base, or the highest wick of a supply base.'},
 {t:'Rally-base-rally',a:['rbr'],d:'Rise, pause, rise: a continuation demand zone.'},
 {t:'Drop-base-drop',a:['dbd'],d:'Fall, pause, fall: a continuation supply zone.'},
 {t:'Drop-base-rally',a:['dbr'],d:'Fall, pause, strong rally: a reversal demand zone.'},
 {t:'Rally-base-drop',a:['rbd'],d:'Rise, pause, strong drop: a reversal supply zone.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an3-key':'The important lines come from the 4-hour chart. Look for big turning points and prices where the market turned more than once. Treat each one as a small area.',
 'an3-flip':'When a broken ceiling later holds as a floor, that line matters. Delete lines price ignored. Keep only a few.',
 'an3-range':'In a sideways market, buy near the floor or sell near the ceiling. Avoid the middle.',
 'an3-refine':'Zoom in to the 15-minute chart to see exactly where price turned. That gives a tighter area and a clearer stop.',
 'an4-zones':'A zone is where price paused and then shot away. Demand zones are where buyers won; supply zones are where sellers won.',
 'an4-forms':'There are four shapes: rise-pause-rise, fall-pause-fall, fall-pause-rise and rise-pause-fall. Draw the zone around the pause.',
 'an4-imb':'The move away must be fast and strong. A slow drift away does not make a zone.',
 'an4-limits':'Lines show where price turned; zones show where moves started. The best areas are both. Zones often fail, so always wait for confirmation.'
});

/* Course 3 round 3 additions */
GLOSSARY.push(
 {t:'Buy-side liquidity',d:'Orders waiting above highs: the stops of short traders and the buy orders of breakout traders.'},
 {t:'Sell-side liquidity',d:'Orders waiting below lows: the stops of long traders and the sell orders of breakout traders.'},
 {t:'Equal highs',a:['equal lows'],d:'Two or more swing highs (or lows) at almost the same price. Obvious places for stops, so pools of liquidity.'},
 {t:'Liquidity sweep',a:['sweep','sweeps','stop hunt'],d:'A move just beyond a liquidity level that fills the stops there and then reverses back inside.'},
 {t:'Fresh zone',a:['fresh zones'],d:'A zone price has not returned to since it formed.'},
 {t:'Tested zone',a:['tested zones'],d:'A zone price has already revisited. Each test tends to weaken it.'},
 {t:'Nested zone',a:['refined zone','nested zones'],d:'A smaller zone inside a wider one, usually the last small base before the departure.'},
 {t:'Anticipation',d:'Entering before the market has shown the confirmation your plan requires.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an5-fresh':'A zone price has not come back to yet is fresh. Each time price comes back, the zone usually gets weaker.',
 'an5-strength':'Good zones have a short pause and a fast, strong move away. If a zone is too wide for your stop, do not trade it.',
 'an5-context':'Zones are better when the move away broke a big swing and the 4-hour chart agrees. A close past the far edge ends the zone.',
 'an5-refine':'Inside a wide zone there is often a small one just before the move. It allows a smaller stop, but is easier to break. Trade only a few zones.',
 'an6-what':'Liquidity means orders waiting to be filled. Many stop orders sit just above highs and just below lows.',
 'an6-pools':'Two highs or lows at the same price, and yesterday\u2019s high and low, are places where many stops wait.',
 'an6-sweep':'A sweep pokes past a level and comes back. A real breakout closes past it and keeps going. Wait for the candles to close.',
 'an6-confirm':'After a sweep, wait for the small chart to break its last swing the other way before you act. Buying on the sweep itself is guessing.'
});

/* Course 3 round 4 additions */
GLOSSARY.push(
 {t:'Volume profile',a:['volume profiles'],d:'Volume shown by price instead of by time: horizontal bars showing how much traded at each price.'},
 {t:'Fixed range volume profile',a:['frvp'],d:'A volume profile measured only over the candles you choose.'},
 {t:'Point of control',a:['poc'],d:'The price with the most volume in a profile.'},
 {t:'Value area',a:['value areas'],d:'The band of prices around the point of control holding about 70% of the volume.'},
 {t:'Value area high',a:['vah'],d:'The top of the value area.'},
 {t:'Value area low',a:['val'],d:'The bottom of the value area.'},
 {t:'High-volume node',a:['high-volume nodes','hvn','hvns'],d:'A price with heavy trading. Price tends to slow down and chop there.'},
 {t:'Low-volume node',a:['low-volume nodes','lvn','lvns'],d:'A price with little trading. Price tends to move through it quickly.'},
 {t:'Acceptance',d:'Price spending time and trading volume beyond the previous value area, suggesting value is moving.'},
 {t:'Rejection',d:'Price moving beyond a level or value area and quickly returning inside.'},
 {t:'Bullish engulfing',a:['bearish engulfing','engulfing'],d:'A candle whose body covers the whole body of the previous candle, closing in the opposite direction.'},
 {t:'Lower-timeframe zone',a:['ltf zone','ltf demand zone','ltf supply zone'],d:'The small base on the entry timeframe that a CHoCH move started from.'},
 {t:'Entry model',d:'A fixed sequence of evidence that must all appear, in order, before a trade is taken.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an7-profile':'A volume profile shows how much was traded at each price, as bars on the side of the chart. You choose which candles it measures.',
 'an7-value':'The POC is the busiest price. The value area holds most of the trading. Busy prices slow price down; quiet prices let it move fast.',
 'an7-accept':'If price stays outside the busy area and keeps trading there, things may be moving. If it pokes out and comes straight back, it often heads back to the middle.',
 'an7-sessions':'Asia is usually quiet, London starts moving, New York is busiest. The highs and lows of each session are places where stops wait.',
 'an8-context':'First decide the direction from the big chart and mark your area. Then wait. If price never comes to your area, there is no trade.',
 'an8-confirm':'At your area, look for a sweep, then a small-chart break the other way. Mark the small zone that move came from and wait for price to come back to it.',
 'an8-candle':'The last clue is a strong candle closing in your direction, above the last candle\u2019s high. A doji or weak candle does not count.',
 'an8-trade':'Enter on that candle\u2019s close. Put the stop just past the sweep. Aim at the next pool of stops. If that is less than 2R away, skip it.'
});

/* Course 3 round 5 additions */
GLOSSARY.push(
 {t:'Countertrend trade',a:['countertrend','countertrend trades'],d:'A trade against the higher-timeframe trend, such as buying in a downtrend.'},
 {t:'Trend-following trade',a:['trend-following','trend-following trades'],d:'A trade in the direction of the higher-timeframe trend, such as buying a pullback in an uptrend.'},
 {t:'Structure-based stop',a:['structure-based stops','structure stop'],d:'A stop placed just beyond the price that proves the trade idea wrong, such as a swing or sweep low.'},
 {t:'Dynamic exit',a:['dynamic exits'],d:'An exit that changes during the trade by rule, such as a trailing stop.'},
 {t:'Exposure',a:['combined exposure','open risk'],d:'The total amount you could lose across all open positions at once.'},
 {t:'Scaling in',a:['scale in'],d:'Adding to a position that is already in profit, while keeping total risk within limits.'},
 {t:'Averaging down',d:'Adding to a losing position. It increases risk on an idea that is already going wrong.'},
 {t:'Confluence matrix',d:'A written list of the evidence you count, how much each is worth, and the minimum score you need to trade.'},
 {t:'High-impact release',a:['high-impact releases','high-impact news'],d:'A scheduled economic report, such as jobs or inflation data, that can move prices sharply.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an9-align':'Look for different clues that agree: the big charts trending the same way, and an important level. Copies of the same clue only count once.',
 'an9-zones':'A good place has several things lined up: a fresh zone, a busy-price level, a key level. Even better if stops were swept there, early in the New York day.',
 'an9-events':'Check the news calendar. Do not trade right around big reports. Some rules, like needing 2R of room, can cancel any trade.',
 'an9-conflict':'Trading against the big trend starts with a clue against you. Clues often disagree, so write your rules down before the day starts.',
 'an10-stops':'Put the stop where your idea is proven wrong, and the target at the next important level. A wider stop means fewer contracts.',
 'an10-partials':'Taking half early and moving the stop to entry means fewer big losses but smaller big wins. A trailing stop follows price up.',
 'an10-exits':'Planned exits are simple. Moving exits need rules. Test them on the same trades, lots of them, before choosing.',
 'an10-expo':'Count all your open risk together. Markets that move together are one bet. Only add to winners, never to losers.'
});

/* Course 3 round 6 additions */
GLOSSARY.push(
 {t:'Trading system',a:['trading systems'],d:'A written set of rules that decides in advance what you trade, when, how and how much.'},
 {t:'Playbook',a:['playbooks','trend playbook','range playbook'],d:'A written set of rules for one kind of market condition, such as trends or ranges.'},
 {t:'Required confluence',a:['required confluences'],d:'Evidence that must be present for a trade to be allowed at all.'},
 {t:'Optional confluence',a:['optional confluences'],d:'Evidence that adds to a setup\u2019s score but is not required.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'an11-cond':'A system is your rules written down. Pick when your setup works, a few markets to learn well, and a rule for each part of the day.',
 'an11-setup':'Describe your setup so clearly that someone else would take the same trades. Some clues must be there; others just help.',
 'an11-test':'Have rules for trends and rules for ranges. Test on old charts, then on new ones without changing rules. Change one thing at a time.',
 'an11-review':'If you keep tweaking rules until old results look great, they may only be lucky. Keep rules simple and check them on new data.',
 'an12-analysis':'Start with the big chart to choose a side. Mark one or two areas. Check room and the news before anything else.',
 'an12-execute':'Enter only when every step is done, with the right size. Saying no is often the right answer. Review every day.'
});

/* Bonus course round 1 additions */
GLOSSARY.push(
 {t:'Individual account',a:['individual accounts','individual taxable account'],d:'A brokerage account owned by one adult, with no special tax treatment.'},
 {t:'Joint account',a:['joint accounts'],d:'A brokerage account shared by two adults.'},
 {t:'UTMA and UGMA',a:['utma','ugma'],d:'US laws under which an adult manages a custodial account for a minor until the age set by their state.'},
 {t:'Cash account',a:['cash accounts'],d:'An account where you can buy only with money you have deposited; no borrowing.'},
 {t:'Settlement',a:['t+1'],d:'When a trade is finalised and money and shares actually change hands. US stocks settle one business day after the trade (T+1).'},
 {t:'SIPC',d:'The Securities Investor Protection Corporation. It protects customers of failed member securities firms, up to $500,000 including $250,000 in cash. It does not cover market losses or futures.'},
 {t:'FINRA',a:['brokercheck','finra brokercheck'],d:'The organisation that oversees US securities brokers. Its free BrokerCheck tool lets you look up firms and brokers.'},
 {t:'CFTC',a:['commodity futures trading commission'],d:'The US government regulator for futures markets.'},
 {t:'NFA',a:['nfa basic','national futures association'],d:'The organisation that oversees US futures firms. Its free NFA BASIC tool lets you look up firms.'},
 {t:'Segregated funds',a:['segregated accounts'],d:'Customer money a futures firm must keep separate from its own money.'},
 {t:'KYC',a:['know your customer'],d:'Identity checks a regulated firm must carry out before opening an account.'},
 {t:'ACH transfer',a:['ach','ach transfers'],d:'A US bank-to-bank transfer, usually free and taking one to three business days.'},
 {t:'Wire transfer',a:['wire transfers'],d:'A fast bank transfer, usually same day, that often carries a fee.'},
 {t:'Trading permissions',a:['trading permission'],d:'Separate approvals a broker grants for margin, options and futures, after asking about experience and finances.'},
 {t:'Two-factor authentication',a:['2fa'],d:'A second check, such as a code from an authenticator app, needed as well as your password to log in.'},
 {t:'Phishing',d:'Fake messages or websites designed to steal passwords or codes, often copying real firms.'},
 {t:'Inactivity fee',a:['inactivity fees'],d:'A fee some brokers charge when an account has few trades or a small balance.'},
 {t:'Transfer-out fee',a:['transfer-out fees'],d:'A fee charged for moving your account to another broker.'},
 {t:'Paper trading',a:['paper trade','paper trades','paper-trading'],d:'Practising trades with pretend money on real or replayed prices.'},
 {t:'Watchlist',a:['watchlists'],d:'A short list of instruments you follow on your platform.'},
 {t:'Price alert',a:['price alerts'],d:'A notification that fires when price reaches a level you set.'},
 {t:'Delayed data',a:['delayed market data'],d:'Prices shown 10 to 15 minutes late, often free. Not suitable for day trading.'},
 {t:'Real-time data',a:['real-time market data'],d:'Prices shown as they happen, usually for a monthly exchange fee.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'bx1-types':'There are accounts for one adult, two adults, retirement, and for kids (run by an adult). A cash account uses only your own money. Margin means borrowing.',
 'bx1-reg':'Check that a broker is on the official lists. SIPC helps if the firm fails, not if prices fall. Unlisted platforms give you no protection.',
 'bx1-open':'Opening an account means proving who you are, to the firm only. Money comes from and goes back to your own bank. Ask only for what you need.',
 'bx1-safe':'Use a strong, unique password and an app for codes. Never share codes. Add up every fee before choosing.',
 'bx1-scam':'Promises of sure profits, rush, crypto-only deposits or fees to get your money out mean scam. Check firms yourself.',
 'bx2-chart':'A platform shows charts, tools and orders. Keep the screen simple and the watchlist short.',
 'bx2-tools':'Draw only the lines you use, add only a few indicators, and let alerts tell you when price arrives.',
 'bx2-paper':'Practice money is easier than real money. Always check if you are in SIM or LIVE, and whether prices are delayed.'
});

/* Bonus course round 2 additions */
GLOSSARY.push(
 {t:'Prop firm',a:['prop firms','proprietary trading firm','proprietary trading firms','retail prop firm'],d:'A company that sells rule-based trading evaluations and may share profits from accounts it funds. Many evaluation and funded accounts are simulated.'},
 {t:'Funded account',a:['funded accounts'],d:'A prop firm account offered after passing an evaluation. Often simulated, with payouts from the firm\u2019s own money.'},
 {t:'Profit target',a:['profit targets'],d:'The profit you must reach to pass an evaluation.'},
 {t:'Trailing drawdown',a:['trailing drawdowns'],d:'A loss limit whose floor follows your highest balance upwards, so gains can reduce your room.'},
 {t:'Static drawdown',a:['static drawdowns'],d:'A loss limit with a fixed floor that never moves.'},
 {t:'Consistency rule',a:['consistency rules'],d:'A rule limiting how much of your total profit may come from a single day.'},
 {t:'Profit split',d:'The share of profits a prop firm pays you, for example 80%.'},
 {t:'Counterparty risk',d:'The risk that the other side of a deal cannot or will not pay what it owes.'},
 {t:'Risk tolerance',d:'How much loss and ups and downs you can accept, financially and emotionally.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'bx3-what':'A prop firm sells you a test. Pass it and you may trade their account for a share of profits. Many of these accounts are pretend, and the firms are not checked like brokers.',
 'bx3-rules':'You must hit a profit goal without losing too much in a day or overall. A trailing limit moves up as you win, so you have less room.',
 'bx3-money':'Add up all the fees for the tries you will likely need. The firm might change rules or not pay.',
 'bx3-real':'A "$25,000 account" might only let you lose $1,500. Plan your trades around that number.',
 'bx4-goal':'Your goal and how soon you need the money decide where to save it and how much to put in stocks.',
 'bx4-markets':'Keep adding money on a schedule. Markets crash, boom, lose value to rising prices, or go nowhere. Stick to your plan.',
 'bx4-rebal':'When your mix drifts too far, put it back. Write down why you made each choice.'
});

/* Bonus course round 3 additions */
GLOSSARY.push(
 {t:'Risk capital',d:'Money you could lose entirely without harming bills, savings, education or your emergency fund.'},
 {t:'High-interest debt',d:'Debt such as credit card balances, whose interest usually costs more than investing earns.'},
 {t:'Readiness plan',a:['readiness plans'],d:'A written check of your foundations, knowledge, rules and practice, including the conditions that would make you wait.'}
);
GLOSSARY.forEach(g=>g.id=g.id||g.t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''));
Object.assign(SIMPLE,{
 'bx5-setup':'Pick one thing to practise, mark your levels first, and know if the prices are made up or real.',
 'bx5-orders':'Work out your size from your stop. Use orders the real way. Every order costs a little.',
 'bx5-review':'Write down every trade, and days with no trade. Check if you followed your rules, then pick one thing to improve.',
 'bx6-fin':'Have savings for emergencies and no costly debt first. Only trade money you could lose completely.',
 'bx6-rules':'Write your goals and limits as numbers, and follow your written plans.',
 'bx6-practice':'Practise until you follow your rules almost every time. Even then, real money is harder.',
 'bx6-wait':'It is fine to wait. Under 18, invest only with a parent through a custodial account, and keep trading pretend.'
});

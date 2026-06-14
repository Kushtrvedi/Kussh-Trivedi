export interface RescueQuestion {
  id: string;
  category: 'cashflow' | 'defense' | 'baskets' | 'ownership' | 'strategy';
  question: string;
  answer: string;
  example: string;
}

export const RESCUE_QUESTIONS: RescueQuestion[] = [
  // CATEGORY 1: Daily Cashflow & Basics (Income, Expenses, Savings) - 1 to 20
  {
    id: 'Q1',
    category: 'cashflow',
    question: 'Why do we need to track expenses if we already have a high income?',
    answer: 'A big bucket with a leaky hole at the bottom will still empty out if you stop pouring. High income does not protect you from spending more than you earn.',
    example: 'A famous actor earning ₹10 Lakhs a month but spending ₹11 Lakhs on luxury rents goes broke, while an office assistant earning ₹30,000 who spends ₹20,000 builds long-term security.'
  },
  {
    id: 'Q2',
    category: 'cashflow',
    question: 'Is spending on tea/coffee or eating out considered a "need" if it makes me happy?',
    answer: 'No, food is a need, but dining at premium cafes is a "want". Needs keep you alive and safe; wants make life more enjoyable but can be cut if your budget is strained.',
    example: 'Buying raw vegetables to cook is a need. Spending ₹300 on a designer coffee daily is a want.'
  },
  {
    id: 'Q3',
    category: 'cashflow',
    question: 'What is the absolute simplest budget rule for beginners?',
    answer: 'The simplest rule is the "Pay Yourself First" rule: whenever money comes in, set aside some portion (like 10% or 20%) immediately for savings, and spend only what is left.',
    example: 'If your allowance or salary is ₹20,000, immediately move ₹3,000 to a separate savings envelope, and treat your total salary as ₹17,000.'
  },
  {
    id: 'Q4',
    category: 'cashflow',
    question: 'Why do adults say "Savings are static"? Doesn\'t cash in my bank stay safe?',
    answer: 'It stays safe from physical loss, but it loses buying power over time because items get more expensive (inflation). A static bank balance behaves like block ice melting in a freezer.',
    example: 'If ₹100 buys 10 loaves of bread today, in 10 years, that same ₹100 note may only buy 5 loaves of bread.'
  },
  {
    id: 'Q5',
    category: 'cashflow',
    question: 'What is the main difference between passive and active income?',
    answer: 'Active income is when you exchange your direct hours for a paycheck. Passive income is when something you own (like rented property or investments) earns money for you even while you sleep.',
    example: 'Active: Earning ₹500 an hour tutoring students. Passive: Receiving ₹5,000 rent from a shop you own.'
  },
  {
    id: 'Q6',
    category: 'cashflow',
    question: 'How do I know if I am living beyond my means?',
    answer: 'If you regularly depend on credit cards, look to family for borrow-safety, or feel high internal anxiety at the end of the month, your expenses are higher than your inflows.',
    example: 'Having to borrow money from a friend to pay your rent even though you had a full paycheck two weeks ago.'
  },
  {
    id: 'Q7',
    category: 'cashflow',
    question: 'Is it okay to have zero savings if I am very young and my parents pay for food?',
    answer: 'It is highly risky. Building saving habits early is like practicing weights; it trains your decision reflexes before the stakes get higher in adult life.',
    example: 'Starting with saving just ₹100 a month builds the strong mental muscle to save thousands later.'
  },
  {
    id: 'Q8',
    category: 'cashflow',
    question: 'Why do peer-pressure expenses destroy student budgets so easily?',
    answer: 'Because students try to fit in by spending money they don\'t yet have, to buy things they don\'t need, to impress classmates they don\'t even like.',
    example: 'Splurging on ₹8,000 sneakers because everyone in the club wore them, then having to skip meals.'
  },
  {
    id: 'Q9',
    category: 'cashflow',
    question: 'Should I treat my bonus check or high-performing months as my permanent salary?',
    answer: 'Never. Treat irregular bonuses as safety windfalls. Always base your lifestyle expenses on your baseline regular income only.',
    example: 'If your base salary is ₹40,000 but you got a ₹30,000 one-time festival bonus, do not sign a higher apartment rent contract based on ₹70,000.'
  },
  {
    id: 'Q10',
    category: 'cashflow',
    question: 'Is rent a good expense or a bad expense?',
    answer: 'It is a necessary, productive expense because it gives you shelter and physical energy. However, renting a place that consumes more than 40% of your paycheck is a dangerous budget drag.',
    example: 'Renting a cozy flat for ₹12,000 is healthy. Renting a premium penthouse for ₹35,000 on a ₹50,000 salary is a trap.'
  },
  {
    id: 'Q11',
    category: 'cashflow',
    question: 'Why does money cause so much emotional arguments in roommate agreements?',
    answer: 'Because everyone has different personal money safety styles. Clear, upfront house rules about splitting utility overheads prevent emotional fallout.',
    example: 'Signing a written pact on how internet, milk, and gas bills are split on the first moving day.'
  },
  {
    id: 'Q12',
    category: 'cashflow',
    question: 'What is "lifestyle creep"?',
    answer: 'As soon as people earn more, they immediately upgrade their cars, phones, and dinners. Despite earning triple, they remain in the same "stressed paycheck to paycheck" state.',
    example: 'Getting a ₹10,000 raise and immediately signing up for a ₹10,000 gym and premium TV subscription.'
  },
  {
    id: 'Q13',
    category: 'cashflow',
    question: 'Is building a budget restrictive or does it offer freedom?',
    answer: 'It actually gives you massive freedom! A budget doesn\'t say "don\'t spend", it tells your funds exactly where to go so you can buy items without guilt or panic.',
    example: 'Setting aside ₹2,000 for movies guilt-free because your rent and insurance premiums are already paid.'
  },
  {
    id: 'Q14',
    category: 'cashflow',
    question: 'Why is financial anxiety so strong during first job shifts?',
    answer: 'Because the safety cushion is often zero. If you do not carry a liquidity safety cushion, any payroll delay creates catastrophic panic.',
    example: 'Having no cash while waiting 45 days for your first corporate payroll to clear.'
  },
  {
    id: 'Q15',
    category: 'cashflow',
    question: 'How does personal bookkeeping help if I have small money amounts?',
    answer: 'It highlights hidden leaks. Small ₹50 treats or micro-purchases on screens feel invisible, but aggregate into thousands by month-end.',
    example: 'Scribbling down expenses and discovering ₹3,000 was minor App subscriptions you forgot to close.'
  },
  {
    id: 'Q16',
    category: 'cashflow',
    question: 'What is the "opportunity cost" of a waste purchase?',
    answer: 'It is the alternative value that same cash could have generated if placed in a compound garden.',
    example: 'Spending ₹10,000 on an unused fitness gear means you lost the ₹10,000 seed and its potential decades of growth.'
  },
  {
    id: 'Q17',
    category: 'cashflow',
    question: 'What constitutes professional fuel?',
    answer: 'Income is the absolute professional fuel. It is the limited initial force you apply to fund defenses and asset machines.',
    example: 'Treating your first basic salary like rocket fuel that must be spent carefully to launch stable satellites.'
  },
  {
    id: 'Q18',
    category: 'cashflow',
    question: 'Should I keep checking apps for daily cash balances?',
    answer: 'Yes, tracking builds visual feedback. It makes you feel the visceral impact of your outflows instead of pretending they aren\'t happening.',
    example: 'Checking your safe pool balance twice a week to verify your safety threshold is intact.'
  },
  {
    id: 'Q19',
    category: 'cashflow',
    question: 'How do subscriptions act as "drain valves"?',
    answer: 'They automatically pull small fixed cash streams indefinitely. They act like minor leaks in a wood barrel that slowly dry out your reserve.',
    example: 'Four automatic streaming charges of ₹199 each pull ₹800 monthly without your active consent.'
  },
  {
    id: 'Q20',
    category: 'cashflow',
    question: 'What is "delayed gratification"?',
    answer: 'The mental superpower of waiting on a temporary want today so you can secure a massive permanent stability tomorrow.',
    example: 'Using a working old phone for one more year to avoid taking costly installments, keeping your cash for real asset building.'
  },

  // CATEGORY 2: Defensive Shields (Emergency Funds, Insurance, Gold) - 21 to 40
  {
    id: 'Q21',
    category: 'defense',
    question: 'What actually qualifies as a real emergency?',
    answer: 'A temporary financial event that is both urgent and absolutely necessary, such as a major illness, job loss, or a broken window in monsoon.',
    example: 'A broken screen on your laptop that you need to pass college is an emergency. A flash sale on luxury jackets is NOT.'
  },
  {
    id: 'Q22',
    category: 'defense',
    question: 'Why can\'t I use a credit card as my sole emergency fund?',
    answer: 'Because credit card companies require payment next month with heavy interest (often 40%+ yearly). Borrowing during a crisis turns a minor emergency into a nested debt mountain.',
    example: 'Using a credit card to pay ₹20,000 for car repair, then paying high fees next month because you still don\'t have savings.'
  },
  {
    id: 'Q23',
    category: 'defense',
    question: 'If I have insurance, why do I still need an emergency cash pool?',
    answer: 'Because insurance takes time to verify, has processing delays, or requires you to pay a minor "deductible / copay" first before their big check arrives.',
    example: 'Hospital bills are ₹1,00,000. Insurance covers ₹90,000 but you need ₹10,000 immediately in cash at the admission page.'
  },
  {
    id: 'Q24',
    category: 'defense',
    question: 'What does "copay" or "deductible" actually mean in simple words?',
    answer: 'It is the minor initial sharing portion of any bill that YOU must pay from your pocket before the insurance company steps in to pay the rest.',
    example: 'In a ₹50,000 clinic claim, a 10% copay means you pay ₹5,000, and the policy covers the remaining ₹45,000.'
  },
  {
    id: 'Q25',
    category: 'defense',
    question: 'Why do we pay "premiums" if nothing bad happens?',
    answer: 'A premium is a small fee you pay to transfer massive catastrophic risk to a giant pool. If you don\'t make a claim, your premium buys absolute peace of mind during those 365 days.',
    example: 'Paying ₹5,000 a year for crash insurance. If you don\'t crash, you lost ₹5,000 but slept stress-free knowing a ₹2,00,000 loss was fully blocked.'
  },
  {
    id: 'Q26',
    category: 'defense',
    question: 'Is health insurance better than life insurance?',
    answer: 'They defend different positions. Health insurance keeps you from going broke while you are alive but sick. Life insurance supports your family if you pass away.',
    example: 'If a young student gets dengue, health insurance handles the bed fees. A student does not usually need life insurance yet unless others rely on their income.'
  },
  {
    id: 'Q27',
    category: 'defense',
    question: 'Why do families in India buy physical gold?',
    answer: 'Gold is a physical asset that cannot be printed by any country. When paper currencies drop in buying value or world markets panic, gold stays valuable and is highly liquid.',
    example: 'During major global market crashes, stock values can drop by 40%, but gold historically holds or increases in absolute value.'
  },
  {
    id: 'Q28',
    category: 'defense',
    question: 'Can I use digital gold or gold mutual funds instead of buying physical gold bars?',
    answer: 'Yes! Digital gold forms are safer because they avoid the risks of theft at home, don\'t require safe locker rental fees, and can be converted to cash instantly at your screen.',
    example: 'Buying ₹1,000 of gold mutual funds on an app instead of trekking to a local jeweler to buy a tiny gold grain.'
  },
  {
    id: 'Q29',
    category: 'defense',
    question: 'How many months of basic survival costs should reside in an emergency fund?',
    answer: 'For a typical young adult, 3 to 6 months of absolute survival expenses (rent, simple meals, electricity, core medicine) is the safe standard.',
    example: 'If your monthly survival needs are ₹15,000, your gold-defense emergency balance should hold between ₹45,000 and ₹90,000.'
  },
  {
    id: 'Q30',
    category: 'defense',
    question: 'Where should I store my emergency cash so it holds speed but doesn\'t get spent?',
    answer: 'Keep it in a separate, basic bank savings account with NO credit card attached, or in high-safety liquid schemes. It must be accessible in 5 minutes but out of daily impulse-spending sight.',
    example: 'Opening an account at a secondary post bank specifically for safety reserves.'
  },
  {
    id: 'Q31',
    category: 'defense',
    question: 'What is "liquidity" in simple language?',
    answer: 'How fast you can convert an asset into spendable paper cash without losing its original value.',
    example: 'Cash in hand is perfectly liquid (100% speed). A three-bedroom house takes 6 months to sell (extremely low liquidity).'
  },
  {
    id: 'Q32',
    category: 'defense',
    question: 'Is insurance a waste if I am highly healthy?',
    answer: 'No. Shocks do not call ahead or inspect your current fitness level. Accidents and pandemics happen completely by random surprise.',
    example: 'A fit runner getting hit by a runaway scooter needs immediate trauma funding despite having perfect cholesterol scores.'
  },
  {
    id: 'Q33',
    category: 'defense',
    question: 'Why does investing money before building a defensive cushion feel so dangerous?',
    answer: 'Because if a surprise health shock strikes, you will be forced to sell your solid long-term investments at a terrible loss to pay for it.',
    example: 'Having to sell your stock portfolio during a market dip to pay for hospital discharge fees.'
  },
  {
    id: 'Q34',
    category: 'defense',
    question: 'Does gold pay you monthly dividends or interest?',
    answer: 'No, gold is static. It yields zero active growth or rental flow. It only guards your wealth; it does not compound it.',
    example: 'A gold chain sits in a dark box for 20 years. It is still the exact same chain; it has not generated baby chains.'
  },
  {
    id: 'Q35',
    category: 'defense',
    question: 'What is the "sovereign gold bond"?',
    answer: 'A high-safety government-backed gold paper that tracks gold metal prices and pays an extra tiny interest yearly. Excellent for medium-term safety.',
    example: 'Investing in SGBs gets you gold gains plus 2.5% simple cash payout from the central treasury.'
  },
  {
    id: 'Q36',
    category: 'defense',
    question: 'Why do insurance premiums increase as we grow older?',
    answer: 'Because our physical shells face a higher statistical chance of health shocks as the years pile up.',
    example: 'A 20-year-old pays ₹6,000 for a medical policy. A 60-year-old pays ₹30,000 because their organ wear is statistically higher.'
  },
  {
    id: 'Q37',
    category: 'defense',
    question: 'What is "exclusion clause" in insurance contracts?',
    answer: 'The fine-print list of illnesses or situations that the policy refuses to cover.',
    example: 'Many simple medical policies exclude cosmetic look-surgeries from their compensation matrix.'
  },
  {
    id: 'Q38',
    category: 'defense',
    question: 'Can I invest my emergency fund in the stock market?',
    answer: 'Absolutely not! If the market drops 30% on the exact week you face a family shock, your safety net is severely shredded.',
    example: 'Having ₹50,000 emergency funds melt into ₹35,000 stock value right when your medical landlord demands dues.'
  },
  {
    id: 'Q39',
    category: 'defense',
    question: 'What is a "rider" in insurance?',
    answer: 'A modular add-on paper you can buy to enhance your basic coverage for specialized issues.',
    example: 'Adding a "Critical Illness Rider" to secure an instant ₹5 Lakh lump sum if severe sickness is diagnosed.'
  },
  {
    id: 'Q40',
    category: 'defense',
    question: 'What does "cash cushion" represent conceptually?',
    answer: 'The physical size of your liquid reserve. It translates directly to how many months you can confidently withstand dry periods.',
    example: 'A ₹1,00,000 cash pool grants you huge psychological peace during job transition struggles.'
  },

  // CATEGORY 3: Collective Baskets (Mutual Funds & Broad Indices) - 41 to 60
  {
    id: 'Q41',
    category: 'baskets',
    question: 'What is a mutual fund in the simplest visual analogy?',
    answer: 'Imagine buying a full lunch buffet. Instead of buying a whole truckload of carrots, apples, and wheat yourself to make food, 100 people place cash together and a manager buys a diverse lunch buffet for everyone.',
    example: 'Instead of buying ₹5,000 stocks in 50 separate companies (which you can\'t afford), you buy flat ₹500 units of a mutual fund that owns tiny slices of all 50 companies.'
  },
  {
    id: 'Q42',
    category: 'baskets',
    question: 'Who is the "Fund Manager" and why do we trust them?',
    answer: 'A highly trained corporate financial operator. They are paid to study balance sheets, monitor competitors, and steer the collective basket. However, you should check their history, not just trust their formal suit.',
    example: 'The manager decides to drop a weakening electronics brand and split that money among two growing farm brands in the basket.'
  },
  {
    id: 'Q43',
    category: 'baskets',
    question: 'What is an "Index Fund" and is it different from normal mutual funds?',
    answer: 'An index fund tracks the biggest companies in a market automatically without a manager trying to be clever. It is cheaper to own because there is no human picker fee, and it simply mirrors the country\'s overall growth.',
    example: 'An Index Fund tracks the "Nifty 50" (the top 50 massive brands of India like Tata, Reliance, and HDFC).'
  },
  {
    id: 'Q44',
    category: 'baskets',
    question: 'What is an "Expense Ratio" and why does it drag down performance?',
    answer: 'The yearly management tax the fund house extracts from your investment basket to pay for salaries and ads. Always seek a low ratio, as even 1% eats massive compounding over 25 years.',
    example: 'Fund A takes 1.5% commission fees. Fund B takes 0.1% fees. Over decades, Fund B leaves you with ₹3 Lakhs more cash for the exact same market performance.'
  },
  {
    id: 'Q45',
    category: 'baskets',
    question: 'What does "NAV" (Net Asset Value) represent on mutual fund pages?',
    answer: 'The absolute raw price of one share unit of the collective basket on that day.',
    example: 'If a fund NAV is ₹50 and you invest ₹1,000, you are handed exactly 20 share units of the collective basket.'
  },
  {
    id: 'Q46',
    category: 'baskets',
    question: 'Is a high NAV fund better than a low NAV fund?',
    answer: 'No, it represents zero difference in growth speed. NAV is simply mathematical divisions; what matters is the performance of the companies inside the basket.',
    example: 'Owning 10 units worth ₹100 is identical to owning 100 units worth ₹10. Both represent ₹1,000 value.'
  },
  {
    id: 'Q47',
    category: 'baskets',
    question: 'What is "SIP" (Systematic Investment Plan) and does it guarantee profits?',
    answer: 'A mechanism that automatically invests a set small sum (like ₹500) into a fund every month. It doesn\'t guarantee profits, but it smooths out market price swings (rupee cost averaging).',
    example: 'Your account transfers ₹1,000 every 5th of the month, buying more fund units when prices are down and fewer units when prices are high.'
  },
  {
    id: 'Q48',
    category: 'baskets',
    question: 'Why are index funds highly recommended for zero-knowledge beginners?',
    answer: 'Because most professional active managers fail to beat the top index average over long tracks. It saves you research labor and provides simple market-average gains.',
    example: 'Instead of trying to find the best micro-stock, you simply buy the top 50 national companies at once.'
  },
  {
    id: 'Q49',
    category: 'baskets',
    question: 'Can a mutual fund go bankrupt or drop to absolute zero?',
    answer: 'Practically never, unless all 100 giant companies in the basket shut of business at once. Individual companies inside can crumble, but they represent a minor portion of the total fund weight.',
    example: 'If 1 company in a 100-company folder collapses, the fund value experiences a minor 1% dent, which is easily absorbed.'
  },
  {
    id: 'Q50',
    category: 'baskets',
    question: 'What is "Compound Interest" in simple words?',
    answer: 'When your investment adds new gains, and those new gains start producing their own gains. It acts like a snowball rolling down a clean snow field.',
    example: 'Investing ₹10,000 earning 10%. Year 2 you earn interest on ₹11,000. Year 3 you earn on ₹12,100, which spirals into major capital over generations.'
  },
  {
    id: 'Q51',
    category: 'baskets',
    question: 'What is a "Debt Mutual Fund"?',
    answer: 'A fund that lens your cash to stable corporations and government bodies for simple fixed interest instead of buying ownership shares.',
    example: 'Investing in a fund that holds government bonds yielding stable interest.'
  },
  {
    id: 'Q52',
    category: 'baskets',
    question: 'What is "Equity Mutual Fund"?',
    answer: 'A fund that uses pool assets to acquire active ownership stakes in commercial enterprises.',
    example: 'Investing in a diversified fund holding 60 different industrial stocks.'
  },
  {
    id: 'Q53',
    category: 'baskets',
    question: 'What is the "Sip pause option"?',
    answer: 'A control that lets you stop automated cash sweeps temporarily when you face urgent budget emergencies.',
    example: 'Pausing your ₹2,000 monthly SIP during a sudden 3-month family medical emergency'
  },
  {
    id: 'Q54',
    category: 'baskets',
    question: 'Explain "rupee cost averaging" using grocery shopping.',
    answer: 'If you shop for onions with a fixed ₹100 bill weekly, you get more kilos when prices are down and fewer kilos when prices spike.',
    example: 'A static monthly cash draft automatically buys more units of index baskets during market crashes.'
  },
  {
    id: 'Q55',
    category: 'baskets',
    question: 'What is "Exit Load"?',
    answer: 'A minor penalty fee some fund boxes charge if you withdraw your money too early (e.g., within 12 months).',
    example: 'Paying a 1% exit fee if you withdraw your savings only 3 months after buying the fund units.'
  },
  {
    id: 'Q56',
    category: 'baskets',
    question: 'Why does SEBI regulate mutual funds so strictly?',
    answer: 'To protect small investors. SEBI forces fund boxes to state every stock they own publicly on schedules to prevent fraud.',
    example: 'A fund house is legally blocked from secretly investing your cash in the CEO\'s cousin\'s restaurant.'
  },
  {
    id: 'Q57',
    category: 'baskets',
    question: 'What is the difference between "Direct Plan" and "Regular Plan"?',
    answer: 'Direct plans have lower fees because you buy straight from the fund company. Regular plans include hidden commission cuts paid to an agent.',
    example: 'Switching to direct plan cuts out 1% yearly brokerage fees, keeping thousands inside your compound garden.'
  },
  {
    id: 'Q58',
    category: 'baskets',
    question: 'Are dividend payouts better than growth plans in funds?',
    answer: 'Growth plans are usually superior of wealth building because they compound all profits inside the asset rather than draining them out as tax-heavy cash checks.',
    example: 'Allowing profits to automatically reinvest in more company shares instead of taking pocket change.'
  },
  {
    id: 'Q59',
    category: 'baskets',
    question: 'What is CAGR in performance tracking?',
    answer: 'The average annual growth rate of an investment over a multi-year road, smoothing out year-to-year volatility.',
    example: 'A fund stating 12% CAGR means it grew at that average pace over 5 years, despite swinging wild in year 2.'
  },
  {
    id: 'Q60',
    category: 'baskets',
    question: 'Can I redeem mutual funds during holidays?',
    answer: 'You can submit the request anytime, but the transaction converts to cash based on the next opening day market closing price.',
    example: 'Clicking sell on Sunday means your capital settles on Monday evening\'s verified asset price index.'
  },

  // CATEGORY 4: Enterprise Ownership (Stocks & Demat/Trading Platforms) - 61 to 80
  {
    id: 'Q61',
    category: 'ownership',
    question: 'What is a stock in simple classroom terms?',
    answer: 'A stock is a real certificate of fractional ownership. If a car company has 100 total shares and you buy 1 share, you literally own 1% of the car factories, the tool machinery, and their earnings.',
    example: 'Owning stock in a soda brand means you own a fraction of their manufacturing trucks. When they sell bottles, a slice of those profits belongs to you.'
  },
  {
    id: 'Q62',
    category: 'ownership',
    question: 'Why do stock prices fluctuate up and down every second?',
    answer: 'Because of live auction dynamics. It represents a giant electronic crowd bidding on what a share is worth. If more actors desire to buy than sell, the price goes up. If bad news hits, prices drop as actors panic-sell.',
    example: 'A stock trading at ₹120. If they announce record profits, more buyers bid higher, driving the price up to ₹135.'
  },
  {
    id: 'Q63',
    category: 'ownership',
    question: 'Can I lose all my money by buying one stock?',
    answer: 'Yes, if that single company files for total bankruptcy or shuts down due to massive corporate scams. This is why placing all your survival cash in one company is highly dangerous.',
    example: 'Commiting all your savings to a single local tech company that shuts down overnight because their code turns out to be fake.'
  },
  {
    id: 'Q64',
    category: 'ownership',
    question: 'What is a "Demat Account" in simple words?',
    answer: 'Think of it as a secure digital safety deposit locker, but instead of physical jewelry, it holds your digital certificates of stock and mutual fund ownership.',
    example: 'Your Demat locker is registered under national repositories (like NSDL/CDSL) so your assets remain safe even if your app provider goes down.'
  },
  {
    id: 'Q65',
    category: 'ownership',
    question: 'How do index platforms or broker apps make money on "free" trades?',
    answer: 'They make money by charging tiny maintenance fees, minor processing costs, or charging for premium tools and short-term debt lending.',
    example: 'An app charging zero commission for simple investments, but taking ₹20 for active derivatives trading.'
  },
  {
    id: 'Q66',
    category: 'ownership',
    question: 'What is a stock market dividend?',
    answer: 'A slice of the company operating profits paid out directly to shareholders in cold cash as a thank you for owning their stock.',
    example: 'A company pays ₹5 dividend per share. If you own 100 shares, ₹500 cash gets deposited straight into your bank account.'
  },
  {
    id: 'Q67',
    category: 'ownership',
    question: 'What does "Market Capitalization" (Market Cap) mean?',
    answer: 'The total market value of a company\'s overall shares. It represents the absolute price tag to buy 100% of the brand.',
    example: 'A company with 1 Crore shares trading at ₹10 each has a Market Cap of ₹10 Crores.'
  },
  {
    id: 'Q68',
    category: 'ownership',
    question: 'What is the main difference between Large-Cap, Mid-Cap, and Small-Cap stocks?',
    answer: 'Large-Cap represents massive stable giants (safe but grow slow). Small-Cap represents tiny, young companies (can grow extremely fast but carry a major risk of absolute collapse).',
    example: 'Large-Cap: A 100-year-old bank. Small-Cap: A young 3-year-old drone delivery startup.'
  },
  {
    id: 'Q69',
    category: 'ownership',
    question: 'What is an "IPO" (Initial Public Offering)?',
    answer: 'The first time a private company invites the general public to buy ownership shares on the open exchange to raise business fuel.',
    example: 'A restaurant chain lists its shares on the exchange so anyone can buy a piece of their new kitchens.'
  },
  {
    id: 'Q70',
    category: 'ownership',
    question: 'Explain the "P/E Ratio" (Price-to-Earnings Ratio) simply.',
    answer: 'The price you are paying to buy ₹1 of the company\'s net earnings. It highlights if a stock is cheap or extremely expensive relative to actual performance.',
    example: 'If P/E is 20, you are paying ₹20 for every ₹1 of profit the business generates annually.'
  },
  {
    id: 'Q71',
    category: 'ownership',
    question: 'Why do companies issue shares on the stock exchange?',
    answer: 'To raise massive cash from millions of buyers without having to take high-interest bank loans.',
    example: 'An auto giant selling 10% of its shares to the public to fund a new electric scooter plant.'
  },
  {
    id: 'Q72',
    category: 'ownership',
    question: 'What is "debt-to-equity ratio" and why should I check it?',
    answer: 'The ratio of what a company owes (leverage) to what it actually owns. High numbers indicate extreme vulnerability during slow economic winters.',
    example: 'A brand with ₹10 Crores debt but only ₹2 Crores equity is hyper-vulnerable to sudden interest hikes.'
  },
  {
    id: 'Q73',
    category: 'ownership',
    question: 'What is a "promoter" in a corporation?',
    answer: 'The original founders of the business who steer the main corporate strategy.',
    example: 'A company where the founders own 60% of outstanding shares has highly motivated, skin-in-the-game leaders.'
  },
  {
    id: 'Q74',
    category: 'ownership',
    question: 'What is "insider trading"?',
    answer: 'The illegal act of buying or selling stocks using top-secret, non-public company details to make guaranteed personal profits.',
    example: 'A secretary buying shares secretly because they saw boardroom documents about a new medical merger.'
  },
  {
    id: 'Q75',
    category: 'ownership',
    question: 'What is a stock split?',
    answer: 'A mathematical division that splits 1 high-priced share into multiple cheaper shares without changing the overall business value.',
    example: 'A ₹1,000 share splitting into two ₹500 units so smaller retail buyers can afford to buy slices.'
  },
  {
    id: 'Q76',
    category: 'ownership',
    question: 'What does "Bear Market" mean?',
    answer: 'A long period of general pessimism where stock prices across the market drop by 20% or more.',
    example: 'Global supply chain panic causes stock boards to show red declines for 8 months in a row.'
  },
  {
    id: 'Q77',
    category: 'ownership',
    question: 'What does "Bull Market" mean?',
    answer: 'A period of high economic optimism where stock market indexes rise upward over months.',
    example: 'Excellent monsoon crops and cheap fuel prices boost corporate earnings and investor enthusiasm.'
  },
  {
    id: 'Q78',
    category: 'ownership',
    question: 'What is the "dividend yield"?',
    answer: 'The percentage of raw cash payout you get relative to the current market stock price.',
    example: 'A stock priced at ₹100 paying ₹4 dividend annual provides a 4% dividend yield.'
  },
  {
    id: 'Q79',
    category: 'ownership',
    question: 'What are "Audited Financials"?',
    answer: 'Corporate scorecards that are vetted by external, licensed accounting professionals to certify that numbers aren\'t cooked.',
    example: 'Checking the balance sheet index for sign-offs from trusted auditing boards before investing'
  },
  {
    id: 'Q80',
    category: 'ownership',
    question: 'How do interest rates affect stock prices?',
    answer: 'When interest rates rise, borrowing gets expensive for companies, and bank deposits look more attractive, which usually draws cash away from stock boards.',
    example: 'Central banks raise rates to 8%, causing major funds to move capital from tech stocks to safe government bonds.'
  },

  // CATEGORY 5: Strategic Frameworks (Portfolio, Diversification, Risk/Return, Scaling) - 81 to 100
  {
    id: 'Q81',
    category: 'strategy',
    question: 'What is a "Portfolio" in the simplest visual analogy?',
    answer: 'A portfolio is simply your total bag of collective assets. It is the combination of your cash jars, gold coins, index shares, and insurance paper shields.',
    example: 'Your portfolio might hold 20% Cash, 15% Insurance, 15% Gold, 35% Mutual Funds, and 15% Stocks.'
  },
  {
    id: 'Q82',
    category: 'strategy',
    question: 'What are "asset classes"?',
    answer: 'The broad distinct buckets of things you can own, each behave completely differently during economic storms.',
    example: 'Realty, Gold, Stocks, Cash, and Bonds are five major separate asset classes.'
  },
  {
    id: 'Q83',
    category: 'strategy',
    question: 'Why does "Diversification" decrease risk without lowering performance?',
    answer: 'Because different assets thrive in different times. When one engine faces headwinds, another engine flies. It ensures your survival when unexpected localized crises strike.',
    example: 'When stocks drop during global panics, your gold-defense holding keeps stable values, keeping your overall ship afloat.'
  },
  {
    id: 'Q84',
    category: 'strategy',
    question: 'What does "Risk and Return" trade-off mean?',
    answer: 'The natural law of finance: if you want high compounding speed, you must accept short-term volatility and pain. High potential returns always track high risks of capital disruption.',
    example: 'Safe bank savings yield 4% guaranteed. A small-venture index could yield 20% or melt entirely to zero.'
  },
  {
    id: 'Q85',
    category: 'strategy',
    question: 'What is "Asset Allocation" and why does it matter?',
    answer: 'The critical strategic blueprint of how you divide your limited capital fuel among defenses and asset creators based on your age and safety score.',
    example: 'A student carrying major family dependencies allocates 40% to defensive shields; an independent single graduate allocates 80% to growth boards.'
  },
  {
    id: 'Q86',
    category: 'strategy',
    question: 'What does "rebalancing" a portfolio actually mean?',
    answer: 'Restoring your original balance recipe. If stocks boom and grow into a larger portion than you planned, you sell some stock gains and buy defensive gold to secure stability.',
    example: 'If your target was 50% stocks and 50% gold, but a stock boom turns it into 70/30, you sell 20% stock gains to buy gold, keeping the original safety blueprint.'
  },
  {
    id: 'Q87',
    category: 'strategy',
    question: 'What is "Inflation" and how does it act as a silent tax?',
    answer: 'The general rise in overall living costs. Inflation silently steals the buying speed of static cash held outside compound engines.',
    example: 'A movie ticket costing ₹100 in 2010 costing ₹300 today. The cash note did not change, but its buying muscle melted.'
  },
  {
    id: 'Q88',
    category: 'strategy',
    question: 'What is "volatility" and should I panic when stock values swing?',
    answer: 'No! Volatility is simply stock prices bouncing on screens like sea waves. It is not a real loss unless you click the "Sell" button during a low tide.',
    example: 'Your portfolio drops ₹5,000 on Monday due to a rumor, then climbs ₹6,500 on Wednesday. That is volatility.'
  },
  {
    id: 'Q89',
    category: 'strategy',
    question: 'What is the "Rule of 72" in simple math?',
    answer: 'A simple shortcut to estimate how many years it takes for your money to double: divide 72 by your expected yearly interest rate.',
    example: 'Investing at a 12% compound rate doubles your cash in exactly 6 years (72 / 12 = 6).'
  },
  {
    id: 'Q90',
    category: 'strategy',
    question: 'How do emotional biases affect financial decision making?',
    answer: 'Humans are hardwired of survival, leading to: Greed (buying peak prices because of FOMO) and Fear (selling low during panic waves). Institutional platforms build systems to override these emotions.',
    example: 'Seeing an ad for high stock price curves and buying instantly, only for values to normalize on Tuesday.'
  },
  {
    id: 'Q91',
    category: 'strategy',
    question: 'What is FOMO in stock trading?',
    answer: 'Fear of Missing Out. It triggers amateur buyers to invest in overvalued products simply because online boards are bragging about gains.',
    example: 'Buying a meme cryptoverse coin at high prices because social feeds are celebrating it.'
  },
  {
    id: 'Q92',
    category: 'strategy',
    question: 'What is "paper wealth" vs "real wealth"?',
    answer: 'Paper wealth is the estimated market value shown on live screens. Real wealth is the actual cash in hand or highly defensive liquid land resources.',
    example: 'Having ₹2 Lakhs on a fluctuating app screen that you cannot spend until you exit the market platform.'
  },
  {
    id: 'Q93',
    category: 'strategy',
    question: 'Explain "Time Horizon" simply.',
    answer: 'The total number of seasons or years you can leave your money compounding before you absolutely need to spend it.',
    example: 'Saving for a wedding in 6 months is a short horizon. Saving for retirement in 30 years is a long horizon.'
  },
  {
    id: 'Q94',
    category: 'strategy',
    question: 'Should a 15-year-old student buy high-yield crypto or penny stocks?',
    answer: 'No. They should build secure foundational defenses first. Speculating on highly volatile products before understanding cash flows leads to total capital ruins.',
    example: 'A student losing their entire ₹5,000 allowance on a fraudulent coin forum.'
  },
  {
    id: 'Q95',
    category: 'strategy',
    question: 'What is a "liquid margin"?',
    answer: 'The physical percentage of your portfolio that can be converted to spendable paper cash in under 30 seconds.',
    example: 'Having 30% of your net worth in cash savings accounts translates to high protective speed.'
  },
  {
    id: 'Q96',
    category: 'strategy',
    question: 'Explain "debt trap" simply.',
    answer: 'When a user takes a high-interest credit card loan to pay off a previous loan, entering a spiral where interest fees devour their entire paycheck.',
    example: 'Acquiring monthly dues of ₹15,000 on a salary of ₹18,000 due to compounded late penalties.'
  },
  {
    id: 'Q97',
    category: 'strategy',
    question: 'Why does financial transparency protect partners?',
    answer: 'It aligns team goals, exposes hidden drain valves, and builds absolute trust before allocating assets.',
    example: 'Disclosing existing student credit card liabilities before sharing a college flat.'
  },
  {
    id: 'Q98',
    category: 'strategy',
    question: 'What represents robust defense?',
    answer: 'The combination of healthy savings pools, emergency funds, and medical insurance certificates.',
    example: 'Entering a major economic slowdown with 6 months of cash reserves and a valid medical certificate.'
  },
  {
    id: 'Q99',
    category: 'strategy',
    question: 'What is "solvency"?',
    answer: 'The absolute state of having more assets than liabilities. It is the core mathematical test of financial survival.',
    example: 'A firm with ₹5 Lakhs in equipment and ₹2 Lakhs in debts is solvent. A firm with ₹2 Lakhs in assets and ₹5 Lakhs in debt is insolvent.'
  },
  {
    id: 'Q100',
    category: 'strategy',
    question: 'What is the "Owner Mindset" in three words?',
    answer: 'Focus on Profit.',
    example: 'Instead of obsessing over momentary green and red ticker charts on your phone, you ask if the company actually manufactures valuable products and manages its expenses.'
  }
];

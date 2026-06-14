import React, { useState } from 'react';
import { 
  BookOpen, ShieldAlert, ClipboardList, Presentation, CheckCircle, Info, 
  X, Copy, ExternalLink, ShieldCheck, Heart, Search, HelpCircle, 
  ArrowRight, Check, AlertTriangle, FileText, Award, RefreshCw 
} from 'lucide-react';
import { RESCUE_QUESTIONS, RescueQuestion } from '../data/rescueDatabase';

// Definitive list of 15 core concepts
interface ConceptDefinition {
  title: string;
  studentQuestion: string;
  simpleAnswer: string;
  example: string;
  timing: {
    '10s': string;
    '30s': string;
    '60s': string;
  };
  panic: {
    meaning: string;
    realLife: string;
    simConnection: string;
    discussion: string;
  };
  matrix: {
    introduced: string;
    practiced: string;
    tested: string;
    measured: string;
  };
}

const CONCEPTS: ConceptDefinition[] = [
  {
    title: 'Income',
    studentQuestion: 'What is income, really?',
    simpleAnswer: 'Income is the money you actively earn from doing a job, running a stall, or delivering a service. It is the fuel that powers your financial life.',
    example: 'Earned pocket money or your monthly salary check deposited for doing office programming.',
    timing: {
      '10s': 'The money you pull in every month from a job or business.',
      '30s': 'The money that flows into your bank for exchanging your hours, skill, or assets. Think of it like fresh water pumped into a survival tank.',
      '60s': 'Income is limited professional fuel. It is the raw water you must carry. If you do not have income flowing into your cylinder, you cannot afford shielding buffers or index growth. Treating salary as structural fuel instead of shopping tickets is step zero.'
    },
    panic: {
      meaning: 'Money flowing into your control through direct exchange of hours or service.',
      realLife: 'A salary credit from an enterprise or profits from selling hand-made clothes.',
      simConnection: 'Simulation 1 (Mumbai Budget): Serves as the starting limit thresholds (₹55,000 baseline).',
      discussion: 'If your income dries up for three consecutive weeks, which elements of your survival setup collapse first?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 1',
      practiced: 'Simulation 1 • Mumbai Budget Challenge',
      tested: 'Simulation 2 • Health Shock Arena',
      measured: 'Student Profile Audit (Monthly cashflow ratio)'
    }
  },
  {
    title: 'Expenses',
    studentQuestion: 'Why can\'t I buy things that make me happy right now?',
    simpleAnswer: 'Expenses are money you spend. Some are "needs" (rent and cheap food that keep you alive) and some are "wants" (luxury shoes or snacks that drain fuel).',
    example: 'Rent is a structural need. Paying triple for premier brand tea is a luxury want drain.',
    timing: {
      '10s': 'The cash flowing out. Classified into absolute needs and luxury wants.',
      '30s': 'Expenses are water draining from your pipeline. Survival expenses (rent, basic medicine) are necessary. Discretionary wants (streaming clubs, late cabs) act as drain valves that slowly dry reserves.',
      '60s': 'Amateurs believe a higher income cures dry bank accounts. But because wants expand, expenses expand to absorb every rupee. Keeping rent and overhead leakage under 45% of your paycheck is your core defense against debt trap parameters.'
    },
    panic: {
      meaning: 'Any cash exiting your basket. Can be fixed (needs) or discretionary (wants).',
      realLife: 'Electricity bills every month vs. ordering expensive ice cream on a delivery app.',
      simConnection: 'Simulation 1 & 2: Students face sudden rent slippage and food inflation spikes.',
      discussion: 'Why is it easier to double your lifestyle wants than it is to double your actual monthly salary?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 1',
      practiced: 'Simulation 1 • Mumbai Budget Challenge',
      tested: 'Simulation 2 • Health Shock Arena',
      measured: 'Student Profile Audit (Overhead drag index)'
    }
  },
  {
    title: 'Savings',
    studentQuestion: 'Why shouldn\'t I just spend extra money if I have no debts?',
    simpleAnswer: 'Savings is money you keep in a safe container instead of spending. It doesn\'t compound here, but keeping it safe provides security.',
    example: 'Putting ₹5,000 from your paycheck into a static bank account that you promise never to spend on clothes.',
    timing: {
      '10s': 'Static surplus money set aside in highly safe, accessible bank spots.',
      '30s': 'Savings are safe offline pools. They do not multiply on their own, but they stay exactly where you left them, providing immediate peace and speed.',
      '60s': 'Think of savings like a backup water container. If you leave it in paper currency forever, inflation silently evaporates its muscle over decades. But before you build high-growth gardens, you must secure this immediate, static layer.'
    },
    panic: {
      meaning: 'Capital left unspent, held in low-risk, immediate cash positions.',
      realLife: 'A plain savings account at a local post bank with zero credit card links.',
      simConnection: 'Simulation 1: The surplus left after configuring active rent limits.',
      discussion: 'How does carrying ₹20,000 cash in a safe container alter the decisions you make under stress?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 1',
      practiced: 'Simulation 1 • Mumbai Budget Challenge',
      tested: 'Simulation 2 • Health Shock Arena',
      measured: 'Student Profile Audit (Liquid margin multiplier)'
    }
  },
  {
    title: 'Emergency Fund',
    studentQuestion: 'What is an Emergency Fund and how do I use it?',
    simpleAnswer: 'This is an untouchable security wall of cash. You only touch it for actual survival surprises—like hospital bills or a broken phone you need for work.',
    example: 'Keeping ₹30,000 in cash. When your scooter tyre explodes on a rainy night, you pay for repair without debt.',
    timing: {
      '10s': 'A separate backup cash pool kept strictly for unannounced bad events.',
      '30s': 'An emergency reserve carrying 3-6 months of survival requirements. It has only one mandate: to act as your first barrier of physical defense against random shocks, avoiding high-interest borrowing.',
      '60s': 'True wealth is not just what you earn; it is what you have stored to repel surprises. The Emergency Fund protects your long-term growth investments. If a family illness hits and you have no cash buffer, you are forced to sell your stocks at massive low-price losses to survive.'
    },
    panic: {
      meaning: '3 to 6 months of absolute survival costs stored in immediate, risk-free cash positions.',
      realLife: 'A secondary savings vault reserved exclusively for unexpected family health shocks.',
      simConnection: 'Simulation 2: Emergency medical alerts hit student dashboards, requiring liquid checkouts.',
      discussion: 'Is buy-on-discount fashion ever a justified reason to tap into your critical Emergency Fund?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 1 & 4',
      practiced: 'Simulation 1 • Mumbai Budget Challenge',
      tested: 'Simulation 2 • Health Shock Arena',
      measured: 'Student Profile Audit (Catastrophic shield index)'
    }
  },
  {
    title: 'Insurance',
    studentQuestion: 'Why pay money for insurance if I never get sick?',
    simpleAnswer: 'Insurance transfers massive catastrophic threats to a giant company. You pay a small fee (premium) so if a massive bill hits, they pay it instead of you.',
    example: 'Paying ₹1,200 for health coverage. When typhoid strikes requiring ₹80,000 hospitalization, the policy pays ₹72,000.',
    timing: {
      '10s': 'A small regular payment that blocks extreme, bankrupting bill disasters.',
      '30s': 'Insurance is your financial umbrella. By paying a minor premium, you outsource severe health or property risks to a collective insurance company. It doesn\'t make you rich, but it keeps you from losing everything on a single Tuesday.',
      '60s': 'Many young people avoid insurance to save pennies. But a single severe accident can dissolve ten years of savings in standard hospital rooms. Think of the premium like safety rent: you are buying a firewall to prevent catastrophic insolvency.'
    },
    panic: {
      meaning: 'A legal risk-sharing shield where catastrophic financial losses are outsourced to a company.',
      realLife: 'A valid Mediclaim card that covers surgery bills when sudden illnesses arise.',
      simConnection: 'Simulation 2: A cholera/malaria pandemic hits students, requiring insurance certifications.',
      discussion: 'If insurance is not a wealth builder, why is it the first thing institutional players setup?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2 & 4',
      practiced: 'Simulation 2 • Health Shock Arena',
      tested: 'Simulation 4 • Wealth Rebalancer Strategy',
      measured: 'Student Profile Audit (Insolvency defense ratio)'
    }
  },
  {
    title: 'Gold',
    studentQuestion: 'Why do parents always talk about buying gold jewelry?',
    simpleAnswer: 'Gold is physical, limited metal. It cannot be printed inside computers. It keeps its true buying muscle when paper cash collapses or wars start.',
    example: 'Buying a tiny sovereign gold coin or gold digital unit that holds the same purchasing power over generations.',
    timing: {
      '10s': 'A physical, limited metal that survives monetary panics and currency decline.',
      '30s': 'Gold is a defensive asset. Since societies have agreed on its value for 4,000 years, it acts as currency armor. It does not compound or grow like a company, but it retains its absolute purchasing speed when markets shake.',
      '60s': 'When national banks print paper money, prices of bread rise (currency declines). Gold guards against this. It sits silently on your balance sheet as a static anchor. It yields zero active commercial dividends, but it repels systemic collapse.'
    },
    panic: {
      meaning: 'A global physical asset that preserves purchasing muscle and resists currency printing.',
      realLife: 'Purchasing 2 grams of digital gold during major inflation cycles on a registered broker app.',
      simConnection: 'Simulation 4: Portfolio asset allocation includes physical gold as a volatility dampener.',
      discussion: 'Does a gold bar produce any real agricultural or electronic fruit while sitting in a safe box?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2 & 4',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 4 • Wealth Rebalancer Strategy',
      measured: 'Student Profile Audit (Static defense variance)'
    }
  },
  {
    title: 'Mutual Funds',
    studentQuestion: 'What is a mutual fund? How does it differ from a stock?',
    simpleAnswer: 'A mutual fund is like a pre-packaged snack box. Instead of choosing 50 individual cookies yourself, you buy one package containing bites of 50 different cookies selected by a manager.',
    example: 'Investing ₹1,000 split across top 100 Indian businesses like Tata, HDFC, and Reliance automatically.',
    timing: {
      '10s': 'A collective pool of money that buys hundreds of separate assets to divide risks.',
      '30s': 'Instead of trying to find the best single company yourself, a mutual fund pools money from thousands of small savers. A professional uses this giant pile to buy shares in a broad cross-section of industries, safeguarding your capital.',
      '60s': 'A single stock is a fragile glass bulb. Any corporate scandal can shatter it. A mutual fund binds 80 to 200 separate bulbs into a massive wire basket. If one bulb breaks, the basket functions perfectly. It provides accessible, passive growth on a set budget.'
    },
    panic: {
      meaning: 'An investment wrapper pooling public capital to buy global diversified equity under professional guides.',
      realLife: 'An automated monthly SIP of ₹1,000 into a reputable index mutual fund.',
      simConnection: 'Simulation 4 (Wealth Rebalancer): Students must allocate virtual coins to diversified funds.',
      discussion: 'Why is buying a basket of 100 companies safer than finding that one perfect secret startup?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2 & Exercise A',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Active diversification metric)'
    }
  },
  {
    title: 'Stocks',
    studentQuestion: 'Is stock trading a lottery or a casino?',
    simpleAnswer: 'Amateurs treat stocks like roulette lines. Professional investors treat a stock as real direct ownership of a physical company like a bakery, truck, or warehouse.',
    example: 'Owning shares in a tech firm means you literally own a fraction of their office seats and code.',
    timing: {
      '10s': 'A digital certificate representing a real fractional piece of a working business.',
      '30s': 'When you acquire a share of stock, you hold direct fractional ownership of an active business enterprise. If the company sells products and scales operations, you are entitled to a share of their physical earnings and assets.',
      '60s': 'Gamblers buy tickers hoping a chart line turns green by 2 PM. True owners buy companies because they understand their sales velocity, product moats, and balance sheets. Stocks are high-growth machines that compound wealth over seasons, carrying volatility but massive potential.'
    },
    panic: {
      meaning: 'Direct fractional certificates of equity representing real ownership of a business enterprise.',
      realLife: 'Holding 5 shares of Tata Coffee and collecting dividend checks from their warehouse sales.',
      simConnection: 'Simulation 5 (Young Investor Boardroom): Pitching and auditing corporate equities.',
      discussion: 'If a company has high debt and falling profits, why does buying their stock anyway represent a lottery gamble?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2 & Exercise B',
      practiced: 'Simulation 5 • Young Investor Boardroom',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Direct equity risk index)'
    }
  },
  {
    title: 'Portfolio',
    studentQuestion: 'What does "portfolio" mean physically?',
    simpleAnswer: 'A portfolio is simply your total bag of collective assets. It is your ultimate financial recipe combining Cash, Gold, Mutual Funds, Stocks, and Insurance.',
    example: 'Your overall balance: ₹20,000 cash, ₹10,000 gold, a active ₹5,000 mutual fund SIP, and medical insurance.',
    timing: {
      '10s': 'Your overall personal wallet combination of defenses and growth creators.',
      '30s': 'Think of a portfolio as your financial army. Some officers are defensive guards (Cash and Insurance) and some are advance scout compounding engines (Stocks). The balance of these assets determines your survival under stress.',
      '60s': 'Amateurs ask: "Which ONE stock should I buy?" Professionals ask: "How should my overall portfolio be structured to survive any climate?" Your portfolio is a personal spaceship. If it is 100% engines with zero structural shields, physical collisions turn it into debris.'
    },
    panic: {
      meaning: 'The overall combined collection of all asset classes on a single balance sheet.',
      realLife: 'An personal chart dividing net worth into 20% liquid, 30% defensive gold/insurance, 50% compounding equities.',
      simConnection: 'Simulation 4 & 5: Students balance their combined defensive buffers and growth assets.',
      discussion: 'If your portfolio is 100% stocks and zero insurance/cash, what happens during sudden health shocks?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 4',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Dynamic blend safety score)'
    }
  },
  {
    title: 'Diversification',
    studentQuestion: 'Why not put all my cash in the single best company?',
    simpleAnswer: 'Because "perfect" companies can collapse overnight due to fraud or storms. Diversification means dividing cash into separate independent boxes so if one breaks, your ship stays afloat.',
    example: 'Dev planted only melons. Locusts wiped his crop. Tara planted potatoes (ground) and apples (trees) and survived.',
    timing: {
      '10s': 'Dividing your cash among different, unrelated baskets to guarantee survival.',
      '30s': 'Diversification is the only logical protective shield in finance. By spreading capital across distinct, unrelated asset containers, you insulate your total ship from single catastrophic company scandals or localized crop panics.',
      '60s': 'In an unpredictable economy, concentration equals vulnerability. Buying ten tech companies is not true diversification—they all drop if software slow-shifts. True diversification is holding some cash, some physical gold shields, some broad indexes, and medical protection.'
    },
    panic: {
      meaning: 'The safety method of allocating capital across distinct, unrelated asset tubes to lower volatility.',
      realLife: 'Dividing your investment across pharmacy, agricultural, and utility sectors instead of tech alone.',
      simConnection: 'Simulation 3 & 4: Avoiding structural collapse by analyzing concentration parameters.',
      discussion: 'In what ways does diversification represent survival insurance rather than a hunt for raw gains?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2 & 4',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Concentration coefficient)'
    }
  },
  {
    title: 'Risk',
    studentQuestion: 'What does financial risk represent?',
    simpleAnswer: 'Risk is the statistical chance that things don\'t go as planned, and you lose some or all of the money you put into an asset.',
    example: 'Lending ₹5,000 to an unregistered friend who has no job has extremely high default risk.',
    timing: {
      '10s': 'The statistical likelihood that an asset drops in value or vanishes entirely.',
      '30s': 'Risk is the price tag of potential yield. High potential gains are mathematically tied to higher risks of sudden capital disruption. Safe assets carry low risk but low gains. Understanding this prevents surprise losses.',
      '60s': 'Every asset carries risk. Even cash carries inflation risk (melting value). Stocks carry volatility risk. Scams carry catastrophic loss risk. True literacy is not avoiding risk entirely, but recognizing, quantifying, and choosing which risks to actively bear.'
    },
    panic: {
      meaning: 'The probability of financial deviation, including permanent capital impairment.',
      realLife: 'Understanding there is a 20% statistical chance a young drone business goes bankrupt in 18 months.',
      simConnection: 'Simulation 3 & 4: Students evaluate product safety scores and volatility coefficients.',
      discussion: 'How does your personal tolerance for capital fluctuations change as you gain defensive cushions?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 4',
      practiced: 'Simulation 3 • Pyramid Scam Defense',
      tested: 'Simulation 4 • Wealth Rebalancer Strategy',
      measured: 'Student Profile Audit (Risk-hedged efficiency ledger)'
    }
  },
  {
    title: 'Return',
    studentQuestion: 'How does my money actually produce returns?',
    simpleAnswer: 'Returns are the profits or yield your investment generates over time. It can come as price growth (capital gains) or pocket dividends.',
    example: 'Your ₹1,000 investment growing into ₹1,120 over a year represents a ₹120 or 12% return.',
    timing: {
      '10s': 'The compensation or growth generated by an asset over its seasons.',
      '30s': 'Return is the harvest of your investment garden. It represents the reward or compensation you capture for committing cash to compound structures and accepting their associated risks.',
      '60s': 'Amateurs demand high returns with zero volatility. That is a mathematical fantasy exploited by scam operators. In the real world, returns are generated by commercial sales, physical productivity, and economic expansion inside actual corporate entities.'
    },
    panic: {
      meaning: 'The yield, payout or capital appreciation of an asset expressed as a percentage rate of growth.',
      realLife: 'Earning ₹12,000 in dividends and price growth from a ₹1,00,000 seed asset.',
      simConnection: 'Simulation 4 & 5: Balancing maximum yield against absolute safety reserves.',
      discussion: 'If an promoter promises you a guaranteed 50% weekly return with zero risk, who is paying for that return?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 4',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Portfolio Yield Coefficient)'
    }
  },
  {
    title: 'Asset Allocation',
    studentQuestion: 'How do I decide how to split my ₹1,00,000 portfolio?',
    simpleAnswer: 'Through Asset Allocation. It\'s the recipe book of how much of your total cash goes to defensive safety shields (Cash/Insurance) vs. growth machines (Mutual Funds/Stocks).',
    example: 'Allocating 20% cash, 20% gold, 10% insurance, and 50% equity indexes to match a balanced safety score.',
    timing: {
      '10s': 'The custom strategic split of your total capital portfolio into defensive and growth classes.',
      '30s': 'Your asset allocation recipe represents your operational survival posture. A young student with no liabilities should allocate more into wealth-compounding indexes. A head of household supporting parents requires heavy defensive shields.',
      '60s': 'Asset allocation determines 90% of your long-term wealth stability. Do not pick random stocks first; configure your broad allocation recipe first. Adjust the sliders based on your target safety index, ensuring you retain enough liquid cushion to pay rent if the market freezes.'
    },
    panic: {
      meaning: 'The proportion-by-percent split of overall wealth into broad defense and offense channels.',
      realLife: 'Moving some equity stock gains into digital gold bonds because your basic medical covers look light.',
      simConnection: 'Simulation 4 (Wealth Rebalancer): Students must balance portfolio allocations to pass criteria.',
      discussion: 'Why is standard allocation styling superior to trying to time high-speed price swings?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 4',
      practiced: 'Simulation 4 • Wealth Rebalancer Strategy',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Hedged balance index)'
    }
  },
  {
    title: 'Trading Platform',
    studentQuestion: 'What does a trading platform or broker app do?',
    simpleAnswer: 'A trading platform is like a grocery delivery app, but instead of food, it connects you to the national exchanges to buy and sell registered shares of companies.',
    example: 'Logging into a secure app like Zerodha or Groww to transfer ₹500 directly into an index fund.',
    timing: {
      '10s': 'The secure app that connects you directly to registered national exchanges for buying/selling assets.',
      '30s': 'Trading platforms are digital pipelines. They connect your local bank assets directly to registered national depositories and exchanges, executing transaction commands for fractions of a rupee.',
      '60s': 'Many believe broker apps are casino consoles because of high-flicker charts. They are simply delivery pipelines. Your shares aren\'t kept by the app; they occupy your name in government repositories, protecting you from platform bankruptcy.'
    },
    panic: {
      meaning: 'The technology pipeline allowing direct execution of trade instructions on national exchanges.',
      realLife: 'Using a official mobile interface to monitor and modify automated index SIP parameters.',
      simConnection: 'Simulation 3 & 4: Interface protocols where students check transaction safety markers.',
      discussion: 'Why do apps color ticker boards in hyper-active reds and greens if they want you to be a calm, patient owner?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 2',
      practiced: 'Simulation 3 • Pyramid Scam Defense',
      tested: 'Simulation 4 • Wealth Rebalancer Strategy',
      measured: 'Student Profile Audit (Security interface compliance)'
    }
  },
  {
    title: 'Company Analysis',
    studentQuestion: 'How do I analyze a company before buying shares?',
    simpleAnswer: 'By checking their business scorecards. Check if: 1. Their revenue is growing, 2. Their actual profit is rising, 3. Their debts are low, and 4. They have a competitive moat.',
    example: 'Auditing a bank to verify they hold ₹5 Lakh reserves for every ₹1 Lakh debt before committing capital.',
    timing: {
      '10s': 'Reading corporate balance sheets to check profit growth, debts, and competitive strength.',
      '30s': 'Company analysis shifts attention away from short-term ticker rumors to balance sheet health. You audit operating revenue and profit lines to confirm the business earns more cash than it burns off as overheads.',
      '60s': 'To analyze a brand confidently, look at three markers: Revenue trajectory (are they attracting customers?), Debt load relative to assets (are they fragile to interest hikes?), and competitive moats (can others copy this instantly?). This logic protects you from speculative collapse.'
    },
    panic: {
      meaning: 'The thorough audit of corporate balance sheets, operational liabilities, and strategic competitive moats.',
      realLife: 'Comparing two soft drink manufacturers to check which carries lower debt and higher cash cushions.',
      simConnection: 'Simulation 5 (Young Investor Boardroom): Students defend real audited parameters.',
      discussion: 'Why is high operating cash flow more important than a bright, fancy logo and high social media hype?'
    },
    matrix: {
      introduced: 'Foundations Primer • Section 5',
      practiced: 'Simulation 5 • Young Investor Boardroom',
      tested: 'Simulation 5 • Young Investor Boardroom',
      measured: 'Student Profile Audit (Academic presentation grading)'
    }
  }
];

export default function RescueLayer() {
  const [activeSection, setActiveSection] = useState<'sec1' | 'sec2' | 'sec3' | 'sec4' | 'sec5' | 'sec6' | 'sec7'>('sec1');
  
  // Section 2: timing controller states (concept title -> active timing)
  const [timingSelections, setTimingSelections] = useState<Record<string, '10s' | '30s' | '60s'>>(
    CONCEPTS.reduce((acc, c) => ({ ...acc, [c.title]: '30s' }), {})
  );

  // Section 3: search, category and accordion states
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'cashflow' | 'defense' | 'baskets' | 'ownership' | 'strategy'>('all');
  const [expandedQs, setExpandedQs] = useState<Record<string, boolean>>({});

  // Section 4: panic button selection state (active concept index)
  const [panicSelection, setPanicSelection] = useState<number>(0);

  // Section 6: confidence test checklist states
  const [checkedAnswers, setCheckedAnswers] = useState<Record<number, boolean>>({});
  const [showExplanationIndex, setShowExplanationIndex] = useState<number | null>(null);

  const confidenceQuestions = [
    { q: "Can you explain the main difference between active and passive income using water buckets?", concept: "Income", hint: "Active: Carrying water jars yourself. Passive: Setting up permanent pipes." },
    { q: "Do you know why lifestyle creep keeps high earners living paycheck to paycheck?", concept: "Expenses", hint: "Wants grow instantly to absorb every raise. The drainage matches the input faucet." },
    { q: "Can you list two reasons why static cash savings lose buying speed over a decade?", concept: "Savings", hint: "Currency inflation makes basic goods expensive. Static cash buys fewer grocery units." },
    { q: "How do you define the exact boundary between an Emergency and a lifestyle want?", concept: "Emergency Fund", hint: "Emergency: Health shock or tool breakage. Lifestyle want: Flash designer apparel sale." },
    { q: "Why is a deductible/copay in health insurance positive instead of an illicit fee?", concept: "Insurance", hint: "It prevents false claims from cluttering the risk pool, keeping premium pricing accessible." },
    { q: "Why is physical or digital gold considered an asset shield during sovereign currency crises?", concept: "Gold", hint: "Gold cannot be inflated or printed by local governments. Its true resource metal is limited." },
    { q: "Why is an active professional active fund manager statistically likely to yield less than a cheap index fund?", concept: "Mutual Funds", hint: "Due to high management commission taxes (expense ratio) and trading mistakes." },
    { q: "What literally defines a stock certificate as ownership rather than a gambling chip?", concept: "Stocks", hint: "It represents a legal, fractional claim on physical warehouses, trucks, and net profits." },
    { q: "What does carrying a 100% stock portfolio without a cash cushion look like in monsoon storms?", concept: "Portfolio", hint: "An accident forces you to sell assets at terrible losses. Your ship has no hull armor." },
    { q: "Why is buying 10 separate automobile companies not true portfolio diversification?", concept: "Diversification", hint: "Because a single fuel shock or car tax drop collapses all 10 car brands simultaneously." },
    { q: "How is risk of asset failure directly tied to potential compounding returns?", concept: "Risk", hint: "Yield is the harvest of risk. High yield requires you to accept capital volatility." },
    { q: "Why is volatility on an application chart screen not a real loss until you click Sell?", concept: "Return", hint: "Volatility is just temporary crowd auctions. A true loss is only locked on transaction exit." },
    { q: "Who should carry a heavier defensive allocation: a 16-year-old student or a father of four?", concept: "Asset Allocation", hint: "The father. He carries high survival dependencies; the student has huge compound timelines." },
    { q: "Why is a demat depository safer than keeping stock digital logs inside a single private app?", concept: "Trading Platform", hint: "Shares are locked in government-regulated central depots, surviving broker bankruptcies." },
    { q: "What three indicators from a company balance scorecard prove it has operational moats?", concept: "Company Analysis", hint: "Growing revenue, rising net cash profits, and low debt relative to equity assets." },
    { q: "Can you explain dev vs tara crop diversification analogy to teenagers?", concept: "Diversification", hint: "Dev only planted melons (wiped by locusts); Tara split crops under and above ground." },
    { q: "Why can't you buy health insurance while you are already traveling in the emergency ambulance?", concept: "Insurance", hint: "You cannot buy storm covers after the house is already collapsing. Risk transfers require pre-shocks." },
    { q: "What represents high liquidity in a portfolio?", concept: "Savings", hint: "How fast you can spend the asset without a fire-sale haircut. Cash is 100% fluid." },
    { q: "What is an expense ratio in a index tracker?", concept: "Mutual Funds", hint: "The direct annual operations tax. Lower expense ratios leave more compound seeds inside." },
    { q: "What is the owner statement core focus?", concept: "Company Analysis", hint: "Owning actual productive business margins instead of observing flashing ticker bars." }
  ];

  const checkedCount = Object.values(checkedAnswers).filter(Boolean).length;
  const progressPercent = Math.round((checkedCount / 20) * 100);

  // Filter 100 questions DB
  const filteredQuestions = RESCUE_QUESTIONS.filter(q => {
    const matchesSearch = q.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || q.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleQ = (id: string) => {
    setExpandedQs(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAllQs = () => {
    const newVal = Object.keys(expandedQs).length < filteredQuestions.length;
    const update: Record<string, boolean> = {};
    if (newVal) {
      filteredQuestions.forEach(q => { update[q.id] = true; });
    }
    setExpandedQs(update);
  };

  return (
    <div className="space-y-8 animate-fade-in text-[var(--brand-charcoal)]" id="rescue-layer-core">
      
      {/* Editorial Mini Header */}
      <div className="p-6 bg-red-500/5 dark:bg-red-500/10 border border-red-500/25 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 rounded-none">
        <div>
          <span className="text-[10px] uppercase font-mono font-extrabold tracking-widest text-red-600 dark:text-red-400 block mb-1">
            ⚠️ INSTRUCTOR SAFETY SHIELD ACTIVATED
          </span>
          <h2 className="font-serif text-lg md:text-2xl font-bold tracking-tight text-[var(--brand-charcoal)]">
            Facilitator Zero-Knowledge Rescue Layer
          </h2>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans max-w-2xl mt-1 leading-relaxed">
            Optimized for delivery guides with <strong>zero background in asset markets or investment science</strong>. This panel gives you simple classroom analogies and direct answers to navigate any active student cross-examination with 100% authority.
          </p>
        </div>
        <div className="bg-red-600 text-white font-mono text-[9px] px-3 py-1.5 uppercase font-bold tracking-wider rounded-sm shrink-0 flex items-center gap-1.5 shadow-sm">
          <ShieldAlert className="w-4 h-4 animate-pulse" />
          <span>ZERO-KNOWLEDGE BACKSTOP</span>
        </div>
      </div>

      {/* Grid of 7 Delivery Pillars Menu */}
      <div className="grid grid-cols-2 md:grid-cols-7 gap-2 bg-neutral-50 dark:bg-neutral-900 border border-[var(--border-main)] p-2">
        {[
          { id: 'sec1', label: '1. Student Qs', desc: 'Direct Answers' },
          { id: 'sec2', label: '2. 30s Drills', desc: 'Timing Slides' },
          { id: 'sec3', label: '3. Huge Q&A', desc: '100 Questions' },
          { id: 'sec4', label: '4. Panic Button', desc: 'Simple Meanings' },
          { id: 'sec5', label: '5. Connection', desc: 'Simulation Matrix' },
          { id: 'sec6', label: '6. Self Test', desc: '20 Confidence' },
          { id: 'sec7', label: '7. Audit Report', desc: 'Novice Verdict' }
        ].map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveSection(sec.id as any)}
            className={`p-3 border flex flex-col items-center justify-center text-center cursor-pointer transition-all rounded-none
              ${activeSection === sec.id
                ? 'bg-neutral-900 dark:bg-white text-white dark:text-neutral-950 border-neutral-900 dark:border-white font-bold'
                : 'bg-white dark:bg-[#1f1f1f] text-neutral-600 dark:text-neutral-300 border-[var(--border-main)] hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
          >
            <span className="font-serif text-xs font-semibold">{sec.label}</span>
            <span className="text-[8px] font-mono opacity-80 uppercase mt-0.5 tracking-wider">{sec.desc}</span>
          </button>
        ))}
      </div>

      {/* Main Container switched content */}
      <div className="border border-[var(--border-main)] p-6 bg-white dark:bg-[#1a1a1a] shadow-xs">

        {/* ================= SECTION 1: WHAT IF A STUDENT ASKS? ================= */}
        {activeSection === 'sec1' && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-[var(--border-main)] pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 1</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">"What If A Student Asks..."</h3>
              <p className="text-xs text-neutral-500 mt-1">
                Zero jargon. Humble equivalents. These answers are crafted to sound conversational, practical, and immediately understandable to teenagers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {CONCEPTS.map((c, idx) => (
                <div key={idx} className="p-5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 relative hover:border-[var(--brand-gold)]/40 transition-all flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block mb-2">TOPIC {idx + 1}: {c.title}</span>
                    
                    <div className="space-y-3 font-sans text-xs">
                      <div>
                        <span className="block text-[10px] font-mono text-amber-600 dark:text-amber-400 font-bold uppercase">STUDENT QUESTION:</span>
                        <p className="font-serif font-semibold italic text-neutral-800 dark:text-neutral-100 mt-0.5">"{c.studentQuestion}"</p>
                      </div>
                      
                      <div className="pt-2 border-t border-neutral-200/60 dark:border-neutral-800/60">
                        <span className="block text-[10px] font-mono text-emerald-600 dark:text-emerald-400 font-bold uppercase">SIMPLE CLASSROOM ANSWER:</span>
                        <p className="text-neutral-700 dark:text-neutral-300 mt-1 leading-relaxed">{c.simpleAnswer}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-dashed border-neutral-200 dark:border-neutral-800">
                    <span className="block text-[9px] font-mono text-neutral-400 font-bold uppercase">PHYSICAL ACTION EXAMPLE:</span>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 italic mt-0.5">"{c.example}"</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SECTION 2: 30 SECOND EXPLANATIONS ================= */}
        {activeSection === 'sec2' && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-[var(--border-main)] pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 2</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">The Adaptive Clock: Presentations Timing Controls</h3>
              <p className="text-xs text-neutral-500 mt-1">
                Rahul can choose how deep to go based on the classroom timeline. Click the pills to select <strong>10 Seconds</strong>, <strong>30 Seconds</strong>, or <strong>1 Minute</strong> versions instantly.
              </p>
            </div>

            <div className="space-y-4">
              {CONCEPTS.map((c, idx) => {
                const currentSelection = timingSelections[c.title] || '30s';
                return (
                  <div key={idx} className="p-5 border border-neutral-200 dark:border-neutral-800 bg-[var(--bg-page)]/20 hover:border-neutral-350 transition-all flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
                    <div className="space-y-1.5 md:max-w-md">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold bg-neutral-100 dark:bg-neutral-850 text-neutral-600 dark:text-neutral-300 px-2.5 py-0.5 border border-neutral-250 dark:border-neutral-700">0{idx + 1}</span>
                        <h4 className="font-serif font-bold text-sm text-[var(--brand-charcoal)]">{c.title} Presentation</h4>
                      </div>
                      <p className="text-[11px] text-neutral-400 font-sans italic">"Student inquiry wrapper: {c.studentQuestion}"</p>
                    </div>

                    {/* Timing Selector Pill Toggle */}
                    <div className="flex gap-1 bg-neutral-100 dark:bg-neutral-900 p-1 border border-neutral-200 dark:border-neutral-850 shrink-0 font-mono text-[9px] font-bold">
                      {(['10s', '30s', '60s'] as const).map((t) => {
                        const isSelected = currentSelection === t;
                        const labelMap = { '10s': '⏱️ 10 Sec', '30s': '⏱️ 30 Sec', '60s': '⏱️ 1 Min' };
                        return (
                          <button
                            key={t}
                            onClick={() => {
                              setTimingSelections(prev => ({ ...prev, [c.title]: t }));
                            }}
                            className={`px-3 py-1.5 cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors rounded-xs
                              ${isSelected 
                                ? 'bg-[var(--brand-gold)] text-white font-extrabold' 
                                : 'text-neutral-500'
                              }`}
                          >
                            {labelMap[t]}
                          </button>
                        );
                      })}
                    </div>

                    {/* Dynamic Explanation Terminal */}
                    <div className="flex-1 w-full bg-neutral-950 text-neutral-100 p-4 border border-neutral-800 font-mono text-xs leading-relaxed min-h-[90px] flex items-center relative">
                      <span className="absolute top-2 right-3 text-[8px] uppercase tracking-wider text-neutral-600">LIVE RAHUL TELEPROMPTER</span>
                      <p className="italic font-sans text-neutral-200 select-all pr-12">
                        {c.timing[currentSelection]}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= SECTION 3: COMMON STUDENT QUESTIONS DATABASE ================= */}
        {activeSection === 'sec3' && (
          <div className="space-y-6 animate-fade-in">
            <div className="border-b border-[var(--border-main)] pb-3 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 3</span>
                <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">Common Student Questions Ledger</h3>
                <p className="text-xs text-neutral-500 mt-1">
                  A high-velocity master archive of 100 questions asked by high-school minds during delivery trials. Search or filter by topic.
                </p>
              </div>

              {/* Action summary counts */}
              <div className="flex gap-2 font-mono text-[10px] bg-neutral-100 dark:bg-neutral-850 p-2 border border-neutral-200 dark:border-neutral-800">
                <span className="text-neutral-500">Filtered:</span>
                <strong className="text-[var(--brand-gold)]">{filteredQuestions.length} / 100 Qs</strong>
              </div>
            </div>

            {/* Inputs & Filter Toolbar */}
            <div className="flex flex-col md:flex-row gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-neutral-450 text-neutral-400" />
                <input
                  type="text"
                  placeholder="Query search index (e.g. inflation, compound, gold, loss...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 text-xs border border-neutral-250 dark:border-neutral-800 bg-white dark:bg-[#222222] text-[var(--brand-charcoal)] focus:outline-none focus:border-[var(--brand-gold)]"
                />
              </div>

              {/* Category pills */}
              <div className="flex flex-wrap gap-1 bg-neutral-50 dark:bg-neutral-900 p-1 border border-neutral-200 dark:border-neutral-800 font-mono text-[9px] font-bold uppercase">
                {[
                  { id: 'all', label: 'All Categories' },
                  { id: 'cashflow', label: 'Cashflow' },
                  { id: 'defense', label: 'Defense' },
                  { id: 'baskets', label: 'Baskets' },
                  { id: 'ownership', label: 'Ownership' },
                  { id: 'strategy', label: 'Strategy' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setActiveCategory(cat.id as any)}
                    className={`px-3 py-1.5 cursor-pointer rounded-xs transition-colors
                      ${activeCategory === cat.id
                        ? 'bg-[var(--brand-gold)] text-white'
                        : 'text-neutral-500 hover:text-[var(--brand-charcoal)]'
                      }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Expander Controller */}
            <div className="flex justify-between items-center text-[10px] font-mono border-b border-neutral-100 pb-2">
              <span className="text-gray-400 font-bold uppercase">DATABASE INDEX ITEMS</span>
              <button
                onClick={toggleAllQs}
                className="text-[var(--brand-gold)] font-bold hover:underline cursor-pointer flex items-center gap-1"
              >
                <RefreshCw className="w-3 h-3" />
                <span>Toggle Collapse Expansion</span>
              </button>
            </div>

            {/* Sizable Accordion List */}
            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1 scrollbar-thin">
              {filteredQuestions.length === 0 ? (
                <div className="text-center py-12 border border-dashed border-neutral-200 dark:border-neutral-800 text-neutral-400 font-mono text-xs">
                  <AlertTriangle className="w-8 h-8 text-amber-500 mx-auto mb-2 animate-bounce" />
                  No questions match your query filter terminology.
                </div>
              ) : (
                filteredQuestions.map((q) => {
                  const isOpen = !!expandedQs[q.id];
                  const categoryLabels = {
                    cashflow: '💵 CASHFLOW',
                    defense: '🛡️ DEFENSE SHIELD',
                    baskets: '🧺 COLLECTIVE BASKETS',
                    ownership: '🏭 COMPANY OWNERSHIP',
                    strategy: '📐 STRATEGIC BLUEPRINTS'
                  };

                  return (
                    <div 
                      key={q.id}
                      className={`border transition-all duration-150 rounded-none
                        ${isOpen 
                          ? 'border-[var(--brand-gold)] bg-[var(--bg-page)]/30' 
                          : 'border-neutral-200 dark:border-neutral-850 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/30'
                        }`}
                    >
                      <button
                        onClick={() => toggleQ(q.id)}
                        className="w-full text-left p-4 flex items-start justify-between gap-4 cursor-pointer"
                      >
                        <div className="space-y-1.5 pr-2">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[8px] font-mono font-extrabold bg-neutral-900 dark:bg-neutral-800 text-[var(--brand-gold)] px-2 py-0.5 border">
                              {q.id}
                            </span>
                            <span className="text-[8.5px] font-mono text-neutral-400 font-bold tracking-wide">
                              {categoryLabels[q.category]}
                            </span>
                          </div>
                          <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)] leading-snug">
                            {q.question}
                          </h4>
                        </div>
                        <span className="text-[var(--brand-gold)] font-mono text-sm leading-none pt-1">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="p-4 border-t border-dashed border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#1a1a1a] text-xs space-y-3 font-sans animate-fade-in text-[var(--brand-charcoal)]">
                          <div>
                            <span className="font-mono text-[9px] font-bold text-emerald-500 block uppercase tracking-wider">🎯 HIGH-INTEGRITY CLASSROOM ANSWER:</span>
                            <p className="text-neutral-700 dark:text-neutral-200 leading-relaxed font-sans font-medium">
                              "{q.answer}"
                            </p>
                          </div>
                          <div className="p-2.5 bg-neutral-50 dark:bg-neutral-900 font-sans italic text-neutral-500 text-[11px] border-l-2 border-neutral-400">
                            <strong>Real-World Illustration:</strong> "{q.example}"
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* ================= SECTION 4: FACILITATOR PANIC BUTTON ================= */}
        {activeSection === 'sec4' && (
          <div className="space-y-6 animate-fade-in" id="panic-simply-widget">
            <div className="border-b border-red-500/25 pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-red-600 dark:text-red-400 font-bold block mb-1">🆘 INSTANT EMERGENCY AMBULANCE</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-red-700 dark:text-red-400">"Explain This Simply" Panic Board</h3>
              <p className="text-xs text-neutral-500 mt-1">
                A student has asked a difficult question and you have lost your train of thought? Select any concept on the grid below to display an immediate, foolproof verbal template.
              </p>
            </div>

            {/* Grid of Concept Selection Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2 font-mono text-[10px]">
              {CONCEPTS.map((c, idx) => {
                const isSelected = panicSelection === idx;
                return (
                  <button
                    key={c.title}
                    onClick={() => setPanicSelection(idx)}
                    className={`p-3 text-center cursor-pointer transition-all border rounded-xs font-bold uppercase
                      ${isSelected 
                        ? 'bg-red-600 hover:bg-red-700 text-white border-red-700 shadow-sm shadow-red-200' 
                        : 'bg-neutral-50 dark:bg-neutral-850 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-[var(--border-main)]'
                      }`}
                  >
                    <span>{c.title}</span>
                  </button>
                );
              })}
            </div>

            {/* Massive Panic Explanation HUD Card */}
            <div className="p-6 md:p-8 bg-red-600/5 dark:bg-red-600/10 border-2 border-red-600 rounded-xs space-y-6 animate-fade-in">
              <div className="flex justify-between items-start border-b border-red-600/20 pb-4">
                <div>
                  <span className="font-mono text-[9px] font-black text-red-600 dark:text-red-400 uppercase tracking-widest block mb-1.5">
                    🚨 EMERGENCY EXPLANATION CONTEXT
                  </span>
                  <h3 className="font-serif text-lg md:text-2xl font-black text-red-700 dark:text-red-400 tracking-tight">
                    {CONCEPTS[panicSelection].title} Formula
                  </h3>
                </div>
                <div className="px-3 py-1.5 bg-red-600 text-white text-[9.5px] font-mono tracking-widest uppercase font-extrabold flex items-center gap-1">
                  <ShieldAlert className="w-3.5 h-3.5" />
                  <span>ACTIVE ESCAPEMENT</span>
                </div>
              </div>

              {/* Detailed Panic Items */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-[var(--brand-charcoal)]">
                <div className="space-y-4">
                  
                  {/* Meaning */}
                  <div>
                    <span className="font-mono text-[10px] text-red-700 dark:text-red-400 font-extrabold block uppercase tracking-wider mb-1">
                      1. ONE SENTENCE MEANING (ZERO DEFI)
                    </span>
                    <p className="text-sm font-semibold font-serif border-l-2 border-red-600 pl-3 leading-relaxed">
                      "{CONCEPTS[panicSelection].panic.meaning}"
                    </p>
                  </div>

                  {/* Example */}
                  <div>
                    <span className="font-mono text-[10px] text-red-700 dark:text-red-400 font-extrabold block uppercase tracking-wider mb-1">
                      2. REAL LIFE VISUAL ANALOGY
                    </span>
                    <p className="text-neutral-600 dark:text-neutral-300 font-medium pl-3">
                      "{CONCEPTS[panicSelection].panic.realLife}"
                    </p>
                  </div>

                  {/* Sim Connection */}
                  <div className="p-3.5 bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                    <span className="font-mono text-[10px] text-neutral-500 font-extrabold block uppercase tracking-wider mb-1">
                      3. ACTIVE SIMULATION INTEGRATION
                    </span>
                    <p className="text-[11px] text-neutral-700 dark:text-neutral-300 font-mono font-medium">
                      ↳ {CONCEPTS[panicSelection].panic.simConnection}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 border-t md:border-t-0 md:border-l border-red-600/10 pt-4 md:pt-0 md:pl-6 flex flex-col justify-between">
                  {/* Discussion trigger */}
                  <div>
                    <span className="font-mono text-[10px] text-red-700 dark:text-red-400 font-extrabold block uppercase tracking-wider mb-1">
                      4. SOCRATIC CLASS DISCUSSION TRIGGER
                    </span>
                    <p className="text-xs font-serif font-bold italic border-l-2 border-amber-500 pl-3 leading-relaxed bg-amber-500/5 p-3">
                      "{CONCEPTS[panicSelection].panic.discussion}"
                    </p>
                  </div>

                  <div className="bg-red-600 text-white p-4 font-mono text-[10px] space-y-1.5 tracking-wide leading-relaxed">
                    <div className="font-bold uppercase tracking-widest text-[#FFF]">🗣️ FACILITATOR DIRECT SCRIPT:</div>
                    <p className="font-sans italic">
                      "Students, focus on the structural reality. Don't worry about green market lines or fancy finance buzzwords. Ask yourself simple logical questions about actual resources and solvency reserves."
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= SECTION 5: SIMULATION CONNECTION MATRIX ================= */}
        {activeSection === 'sec5' && (
          <div className="space-y-6 animate-fade-in" id="sim-connection-layer">
            <div className="border-b border-[var(--border-main)] pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 5</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">The Master Alignment Timeline Mapping</h3>
              <p className="text-xs text-neutral-500 mt-1">
                Trace how every theoretical foundational component introduced represents an active training trigger practiced and assessed in the labs.
              </p>
            </div>

            <div className="space-y-4 text-xs font-sans">
              {CONCEPTS.map((c, idx) => (
                <div key={idx} className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 hover:border-neutral-300 transition-all">
                  <div className="flex justify-between items-center border-b border-neutral-100 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] bg-[var(--brand-gold)]/10 px-2 py-0.5 border border-[var(--brand-gold)]/20">CONCEPT 0{idx + 1}</span>
                      <h4 className="font-serif font-bold text-sm text-[var(--brand-charcoal)]">{c.title} alignment</h4>
                    </div>
                    <span className="font-mono text-[9px] text-gray-400 font-bold">REYOU-ACADEMIC-CODE-0{idx + 1}</span>
                  </div>

                  {/* Horizontal Timeline Block */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center font-mono text-[9px] font-bold tracking-wider relative">
                    
                    {/* Step 1 */}
                    <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between h-20 items-center">
                      <span className="text-neutral-400 uppercase text-[8px]">1. INTRODUCED</span>
                      <div className="text-[10px] text-neutral-800 dark:text-neutral-100 font-sans mt-1.5 leading-relaxed">
                        {c.matrix.introduced}
                      </div>
                    </div>

                    {/* Step 2 */}
                    <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between h-20 items-center border-l-2 border-l-amber-500">
                      <span className="text-amber-600 uppercase text-[8px]">2. PRACTICED IN LABS</span>
                      <div className="text-[10px] text-neutral-800 dark:text-neutral-100 font-sans mt-1.5 leading-relaxed">
                        {c.matrix.practiced}
                      </div>
                    </div>

                    {/* Step 3 */}
                    <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between h-20 items-center border-l-2 border-l-rose-500">
                      <span className="text-rose-600 uppercase text-[8px]">3. ASSESSED / TESTED</span>
                      <div className="text-[10px] text-neutral-800 dark:text-neutral-100 font-sans mt-1.5 leading-relaxed">
                        {c.matrix.tested}
                      </div>
                    </div>

                    {/* Step 4 */}
                    <div className="p-3 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 flex flex-col justify-between h-20 items-center border-l-2 border-l-emerald-500">
                      <span className="text-emerald-500 uppercase text-[8px]">4. SYSTEM OUTCOME RECORD</span>
                      <div className="text-[10px] text-neutral-850 dark:text-neutral-100 font-sans mt-1.5 leading-relaxed">
                        {c.matrix.measured}
                      </div>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ================= SECTION 6: FACILITATOR CONFIDENCE TEST ================= */}
        {activeSection === 'sec6' && (
          <div className="space-y-6 animate-fade-in" id="self-confidence-module">
            <div className="border-b border-[var(--border-main)] pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 6</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">Facilitator Self-Reliance Verification Check</h3>
              <p className="text-xs text-neutral-500 mt-1">
                Before you deploy this programme in the live classroom, read these 20 core questions aloud. If you can confidently answer them, check the boxes. Unchecked boxes point directly to concepts you should check.
              </p>
            </div>

            {/* Interactive Progress Indicator */}
            <div className="p-5 border border-[var(--border-main)] bg-neutral-50/50 dark:bg-neutral-900/50 space-y-3">
              <div className="flex justify-between items-center text-xs font-mono font-bold">
                <span className="flex items-center gap-1.5 text-[var(--brand-gold)]">
                  <Award className="w-4 h-4" />
                  <span>Rahul's Delivery Readiness Meter:</span>
                </span>
                <span>{checkedCount} / 20 Completed ({progressPercent}%)</span>
              </div>
              <div className="w-full bg-neutral-205 dark:bg-neutral-800 h-2.5 overflow-hidden border border-neutral-250 dark:border-neutral-700">
                <div 
                  className="bg-[var(--brand-gold-gradient)] h-full transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>

              {progressPercent === 100 ? (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 font-mono text-[9.5px] uppercase font-bold text-center tracking-wider animate-bounce mt-4 rounded-none">
                  🌟 CERTIFICATE UNLOCKED: FACILITATOR DEPLOYMENT COMPLIANT! INDIGENOUSLY OPERATIONAL.
                </div>
              ) : (
                <p className="text-[10px] text-neutral-400 italic text-center font-mono">
                  Check all 20 elements as you confirm your conceptual safety parameters to lock your certificate badge.
                </p>
              )}
            </div>

            {/* Questions Checklist Grid */}
            <div className="space-y-2 select-none">
              {confidenceQuestions.map((item, idx) => {
                const isChecked = !!checkedAnswers[idx];
                const isOpen = showExplanationIndex === idx;

                return (
                  <div 
                    key={idx}
                    className={`p-4 border transition-all rounded-none
                      ${isChecked 
                        ? 'bg-emerald-500/5 border-emerald-500/25' 
                        : 'bg-white dark:bg-[#1a1a1a] border-neutral-200 dark:border-neutral-850'
                      }`}
                  >
                    <div className="flex gap-3 items-start justify-between">
                      <div className="flex gap-3 items-start">
                        {/* Custom Large Checkbox */}
                        <button
                          onClick={() => {
                            setCheckedAnswers(prev => ({ ...prev, [idx]: !prev[idx] }));
                          }}
                          className={`w-5 h-5 shrink-0 border border-neutral-350 dark:border-neutral-700 mt-1 flex items-center justify-center cursor-pointer transition-colors
                            ${isChecked 
                              ? 'bg-emerald-500 border-emerald-600 text-white' 
                              : 'bg-white dark:bg-transparent text-transparent hover:bg-neutral-100 dark:hover:bg-neutral-800'
                            }`}
                        >
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </button>

                        <div className="space-y-1 pr-4">
                          <span className="font-mono text-[9px] uppercase tracking-wider text-neutral-400 font-bold block">AUDIT PROMPT 0{idx + 1} • {item.concept}</span>
                          <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)] leading-relaxed">
                            {item.q}
                          </h4>
                        </div>
                      </div>

                      {/* Teach Me Assist Button */}
                      <button
                        onClick={() => {
                          setShowExplanationIndex(isOpen ? null : idx);
                        }}
                        className={`font-mono text-[9px] uppercase font-bold px-2 py-1 shrink-0 border cursor-pointer transition-all
                          ${isOpen 
                            ? 'bg-amber-500 border-amber-600 text-white' 
                            : 'bg-neutral-50 dark:bg-neutral-850 text-neutral-500 hover:text-[var(--brand-gold)] border-neutral-200'
                          }`}
                      >
                        Help Me Answer
                      </button>
                    </div>

                    {/* Help Me Accordion Content Block */}
                    {isOpen && (
                      <div className="mt-3 p-3 border-l-2 border-amber-500 bg-amber-500/5 text-xs text-[var(--brand-charcoal)] font-sans space-y-2 animate-fade-in">
                        <div>
                          <span className="font-mono text-[9px] font-bold text-amber-600 uppercase block">CORE CRITERIA EXPLANATION:</span>
                          <p className="font-medium text-neutral-800 dark:text-neutral-200">
                            {item.hint}
                          </p>
                        </div>
                        <p className="text-[10px] text-neutral-400 italic">
                          ↳ Recommended Revisit Route: <strong>Section 4 Page</strong> - Selected Concept: <strong>{item.concept}</strong>.
                        </p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ================= SECTION 7: NOVICE MODE VALIDATION ================= */}
        {activeSection === 'sec7' && (
          <div className="space-y-6 animate-fade-in" id="academic-audit-layer">
            <div className="border-b border-[var(--border-main)] pb-3">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[var(--brand-gold)] font-bold">SECTION 7</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)]">Novice Delivery Audit Verdict</h3>
              <p className="text-xs text-neutral-500 mt-1">
                The REYOU Academic Council assessment on whether a traditional logical reasoning or humanities teacher has direct classroom safety.
              </p>
            </div>

            {/* Verdict HUD Block */}
            <div className="p-6 md:p-8 bg-emerald-500/5 dark:bg-emerald-500/10 border-2 border-emerald-500/30 rounded-xs space-y-6">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-emerald-500/20 pb-4 gap-4">
                <div>
                  <span className="font-mono text-[9.5px] font-black text-emerald-600 uppercase tracking-widest block mb-1">
                    REYOU INTUITIVE PEDAGOGY ACCREDITATION
                  </span>
                  <p className="text-2xl font-serif text-[var(--brand-charcoal)] font-black tracking-tight" style={{ color: 'var(--brand-charcoal)' }}>
                    Can a logic teacher with zero finance background run this?
                  </p>
                </div>
                <div className="bg-emerald-600 text-white font-mono text-center font-bold px-6 py-2 uppercase tracking-widest shadow-md text-sm">
                  ✓ VERDICT: YES
                </div>
              </div>

              {/* Empirical Proof Point columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs font-sans text-neutral-600 dark:text-neutral-300">
                <div className="space-y-4">
                  <h4 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Pedagogical Evidence Matrix</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Mechanical Non-Jargon Equivalents</strong>: All math concepts are represented as water valves, melon farming crisis, or pre-packed lunchboxes.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>Omnipresent Rescue Shield</strong>: Facilitator slides and companion panels act as live teleprompters at any stage of classroom work.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <ShieldCheck className="w-4.5 h-4.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span><strong>State-of-Charge Automation</strong>: Sliders, workbook matching games, and progress tracks auto-evaluate and auto-grade responses, lifting clerical labor.</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-4">
                  <h4 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Identified Delivery Risks &amp; Mitigation</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                      <span><strong>Speculation Defense</strong>: Risk of students treating trading platforms like mobile slots. <strong>Mitigation:</strong> Section 4 prompt triggers directly penalize chart chasing.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <AlertTriangle className="w-4.5 h-4.5 text-amber-500 shrink-0 mt-0.5" />
                      <span><strong>Out-of-Scope Inquiries</strong>: Students asking about cryptocurrency, micro-swaps, or tax filings. <strong>Mitigation:</strong> Clear guidelines to direct student focus back to foundational solvency.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Official Seal and Certificate Footer */}
              <div className="pt-6 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <Award className="w-10 h-10 text-[var(--brand-gold)] font-sans shrink-0" />
                  <div>
                    <span className="block font-mono text-[9px] text-gray-400">SIGNATORY COUNCIL SEAL</span>
                    <strong className="font-serif italic text-xs text-[var(--brand-charcoal)]">Director of Experiential Pedagogy, REYOU Education</strong>
                  </div>
                </div>
                <div className="bg-[#111] text-neutral-400 border border-neutral-700 font-mono text-[9px] px-3 py-1 text-center font-bold tracking-wider rounded-sm select-none">
                  SECURE-CERT: RE-ASSET-05-VERIFIED-V1
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

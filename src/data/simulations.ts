import { Team, Student, StudentRole } from '../types';

export interface ScamInfo {
  id: string;
  title: string;
  type: string;
  description: string;
  guaranteedReturn: string;
  pitch: string;
  redFlags: string[];
  explanation: string;
}

export interface BusinessInfo {
  id: string;
  name: string;
  industry: string;
  founder: string;
  pitch: string;
  strengths: string[];
  weaknesses: string[];
  metrics: {
    revenue: string;
    profitMargin: string;
    debt: string;
    growthRate: string;
  };
  overview: {
    name: string;
    industry: string;
    businessModel: string;
    marketPosition: string;
  };
  history: {
    foundingStory: string;
    growthJourney: string;
    milestones: string[];
  };
  financialSnapshot: {
    revenueTrend: string;
    profitabilityTrend: string;
    debtPosition: string;
    growthIndicators: string[];
  };
  leadership: {
    founder: string;
    ceo: string;
    keyExecutives: string[];
  };
  marketConditions: {
    competitors: string[];
    industryRisks: string[];
    futureOpportunities: string[];
  };
  investorDocuments: {
    miniAnnualReport: string;
    companySummary: string;
    riskAnalysis: string;
    marketOutlook: string;
  };
}

export const INITIAL_SCAMS: ScamInfo[] = [
  {
    id: 'scam-01',
    title: 'ArbitrageAlgo VIP Wealth',
    type: 'Ponzi / High-Yield Investment Program (HYIP)',
    description: 'A close contact sends you a link to a proprietary algorithm claiming 2% daily returns through cross-border digital index arbitrage. High priority for elite club members only.',
    guaranteedReturn: '60% monthly return guaranteed',
    pitch: 'Our patented quantum AI server tracks mispricings across decentralized indices. The system cannot lose. Guaranteed principal safety backed by digital reserves. Get 10% commission on every peer you refer.',
    redFlags: [
      'Daily guaranteed high returns (no market can promise risk-free constant gains)',
      'Ref-link commission structures typical of pyramidal referral setups',
      'Extremely complex buzzwords (Quantum AI arbitrage) with zero verified audit trails',
      'Unregistered, unlicensed entity operating purely on private invite chats'
    ],
    explanation: 'This is a textbook Ponzi scheme. High, guaranteed short-term yields are unsustainable. Returns are paid to older members using funds deposited by new referrals.'
  },
  {
    id: 'scam-02',
    title: 'Global Agri-Wealth Trust',
    type: 'Agricultural Micro-Crowdfunding',
    description: 'An advertisement on social media offering fractional ownership of vanilla and sandalwood plantations in Southeast Asia with biological insurance cards.',
    guaranteedReturn: '24% fixed annual returns',
    pitch: 'Secure your future. Sandalwood matures predictably over 3 years. We offer legal biological safety cards and notarized ownership deeds. Zero correlation to equity market volatility. Buy a unit of ₹25,000 today.',
    redFlags: [
      'Biological investments have natural agricultural risks (drought, crop disease) that prevent rigid high "fixed" yield commitments',
      'No prospectus registered with capital market regulators (SEBI / RBI / SEC)',
      'Notarized deeds do not substitute for actual financial regulation safety',
      'Pre-mature biological liquidation clauses are highly restrictive'
    ],
    explanation: 'Unregulated fractional crowdfunding representing itself as "guaranteed fixed yield" typically hides high illiquidity risks, crop failure risks, or is an outright exit scam.'
  },
  {
    id: 'scam-03',
    title: 'LuxReself Package Task',
    type: 'Social Task Scams',
    description: 'A message on Telegram from a recruiter claiming to represent an international luxury import house. You earn ₹3,000/day by liking and ranking luxury items with zero experience.',
    guaranteedReturn: '₹3,000 - ₹8,000 daily wage',
    pitch: 'Establish digital traffic for top-tier apparel brands. Try 3 tasks for free, and secure your payout immediately. Then, upgrade to Premium Merchant tier by sending a small security deposit of ₹5,000, which pays out ₹20,000 on completion.',
    redFlags: [
      'Paying money to get access to simple digital tasks (job-access fees are a major red flag)',
      'Recruitment conducted through anonymous messaging apps with zero corporate email domains',
      'Absurdly high wages for clicking buttons or liking online links',
      'Urgency tactics combined with small introductory "free" payouts to build cheap trust'
    ],
    explanation: 'Task scammers give a small initial payout to entice you into transferring larger deposits for "premium" tiers, after which they lock your capital and disappear.'
  }
];

export const INITIAL_BUSINESSES: BusinessInfo[] = [
  {
    id: 'biz-01',
    name: 'EcoGrid Tech Solutions',
    industry: 'Neighborhood Energy Storage',
    founder: 'Sanjana Nair, PhD',
    pitch: 'EcoGrid manufactures modular localized sodium-ion battery units for housing societies to store off-peak electricity and discharge it during peak tariff hours, lowering electricity bills by up to 35%.',
    strengths: [
      'Sodium-ion chemistry offers high safety, zero thermal runaway, and eliminates dependence on scarce lithium imports.',
      'A robust B2B contracting structure creates highly predictable, recurring annual maintenance and network-share revenue streams.',
      'Active commercial contracts with 4 major residential gated communities in Mumbai with documented performance metrics.'
    ],
    weaknesses: [
      'Extremely capital-intensive initial manufacturing layout setup and assembly tooling.',
      'Historically prolonged sales cycles, requiring consensus voting from residential housing boards and co-operative regulatory bodies.',
      'Incumbent global legacy energy utilities are piloting competing cell chemistry variants.'
    ],
    metrics: {
      revenue: '₹42,00,000 (Last Fiscal Year)',
      profitMargin: '12% net profit',
      debt: '₹15,00,000 term loan at 11.5% interest rate',
      growthRate: '45% Year-over-Year'
    },
    overview: {
      name: 'EcoGrid Tech Solutions Private Limited',
      industry: 'Decentralized Clean Energy Storage and Smart-Grid Systems',
      businessModel: 'Direct hardware lease plus recurring energy-arbitrage savings commission contracts with residential societies.',
      marketPosition: 'Leading Indian hardware pioneer in non-lithium residential energy, with an estimated 4% early market penetration in Mumbai metropolitan test complexes.'
    },
    history: {
      foundingStory: 'Founded in late 2023 by Dr. Sanjana Nair, a former Senior Researcher at CSIR, after developing a stable aqueous sodium-ion formulation that avoids the safety pitfalls of traditional lithium cells in small urban basements.',
      growthJourney: 'Bootstrapped initially with research grants and seed funds, EcoGrid went from laboratory bench tests to installing its first 50 kWh pilot battery bank block in Chembur by mid-2024. Active sales pipelines expanded significantly in 2025.',
      milestones: [
        'December 2023: Patented localized aqueous electrolyte chemistry.',
        'August 2024: Deployed first pilot cell showing 98% charge-discharge efficiency.',
        'January 2025: Secured commercial clearance certifying safety inside mixed-use residential zones.'
      ]
    },
    financialSnapshot: {
      revenueTrend: 'Consistently upward. ₹8 Lakhs (FY23), ₹18 Lakhs (FY24), and reached ₹42 Lakhs in FY25 as production lines became optimized.',
      profitabilityTrend: 'Operating at low net-profit margins (12%) due to high initial depreciation on state-of-the-art anode molding tooling. Expected to scale margin to 18% with raw chemical volume buying cards.',
      debtPosition: '₹15 Lakhs structured commercial bank term loan, secured against factory machinery. Debt-to-Equity is maintained at a secure 0.35 ratio.',
      growthIndicators: [
        '33% month-on-month pipeline enlargement for society retrofits.',
        'Average customer lifetime contract period exceeds standard 7-year projections.'
      ]
    },
    leadership: {
      founder: 'Sanjana Nair, PhD (Materials Science, IIT Bombay)',
      ceo: 'Sanjana Nair, PhD',
      keyExecutives: [
        'Anirudh Shastry (COO, former Supply Lead at Exide Industries)',
        'Preeti Saxena (VP Finance, Chartered Accountant, ex-Yes Bank Infrastructure lending officer)'
      ]
    },
    marketConditions: {
      competitors: [
        'Adani Electricity Smart Grid Initiative (Large incumbent utility)',
        'Faradion Ltd (Global sodium-ion cell licensing company)',
        'Unregulated local diesel generator rental providers'
      ],
      industryRisks: [
        'Fast drops in lithium battery prices might compress the cost-benefit arbitrage of sodium units.',
        'Complex local civic municipal approvals could freeze installations mid-phase.'
      ],
      futureOpportunities: [
        'Expansion to solar-microgrid integration in Tier-2 commercial warehouse spaces.',
        'Qualifying for union government clean-tech carbon tax incentive credits.'
      ]
    },
    investorDocuments: {
      miniAnnualReport: 'EcoGrid Tech is positioned as a highly stable, infrastructure-backed hardware company. FY25 total revenues were ₹42,00,000, up from ₹18,00,000. Operating cash flow remains positive at +₹4,50,000. Balance sheet carries ₹15,00,000 long-term debt backed by specialized physical testing machinery.',
      companySummary: 'A hardware-meets-infrastructure venture tackling urban load shedding and premium peak power tariffs. Utilizes cheap, widely available sodium compounds instead of geopolitically sensitive lithium. Safe, non-flammable, and highly predictable 10-year hardware lifespans.',
      riskAnalysis: 'High capital-expenditure barrier. Sales dependency on conservative co-operative housing committees represents a systematic bottleneck. Regulatory shifts in commercial battery installations inside residential zones represent a moderate regulatory risk profile.',
      marketOutlook: 'The demand for battery energy storage systems globally is growing at 28% compounded annually. In India, urban housing clusters are seeing power tariffs increase by 8-12% annually, heightening the urgency for smart peak-shaving solutions like EcoGrid.'
    }
  },
  {
    id: 'biz-02',
    name: 'KwikHeal Logistics',
    industry: 'Drone-Assisted Diagnostic Logistics',
    founder: 'Rohan Deshmukh',
    pitch: 'KwikHeal operates custom temperature-stabilized payload drones connecting outlying rural diagnostic clinics to Tier-1 path-labs, reducing sample delivery times from 8 hours of road travel to 45 minutes.',
    strengths: [
      'Drastically preserves clinical bio-sample viability, elevating patient outcome metrics for time-sensitive tests.',
      'Custom proprietary thermal-stabilized payload box with real-time temperature tracking and automated seals.',
      'Strict legal aviation compliance certificates with pre-approved rural drone flight corridors.'
    ],
    weaknesses: [
      'High operating cash burn rate driven by specialized pilot fees, drone maintenance, and expensive telemetry.',
      'Vulnerability to sudden monsoon wind patterns, severe dust storms, and birds of prey.',
      'Extremely high liability insurance premium cards required to operate over populated geographic corridors.'
    ],
    metrics: {
      revenue: '₹68,00,000 (Last Fiscal Year)',
      profitMargin: '-28% net operating loss',
      debt: 'Zero debt (Fully funded via institutional angels and founder cash equity)',
      growthRate: '120% Transaction Growth Year-over-Year'
    },
    overview: {
      name: 'KwikHeal Diagnostic Logistics Private Limited',
      industry: 'Specialized Autonomous Healthcare Logistics & Air Transport Systems',
      businessModel: 'Fixed retainer service fees per month plus variable per-kilometer flight transit fees paid by clinics.',
      marketPosition: 'Pioneer medical drone network provider in Western Maharashtra, serving 14 diagnostic outposts.'
    },
    history: {
      foundingStory: 'Founded in mid-2022 by Rohan Deshmukh, an aerospace engineer and drone pilot enthusiast whose family experienced delayed pathology results during a rural health outbreak. Deshmukh designed a light, reliable sample container that mounts to standard hexacopters.',
      growthJourney: 'Completed first successful demonstration corridor of 35 km in late 2022. Secured early strategic partnerships with major diagnostic conglomerates in early 2024 to network regional town clinics back to main city processing path-labs.',
      milestones: [
        'June 2022: Incorporated and received experimental micro-flight permission.',
        'March 2024: Carried over 5,000 bio-samples with zero mechanical failures.',
        'September 2025: Extended range payload container patented nationally.'
      ]
    },
    financialSnapshot: {
      revenueTrend: 'Steep upward trajectory. ₹12 Lakhs (FY23), ₹35 Lakhs (FY24), scaling directly to ₹68 Lakhs in FY25 due to a major path-conglomerate commercial pilot agreement.',
      profitabilityTrend: 'Operating loss persists (-28%). The high cost of drone hulls, cell packs, and maintaining local landing pad technicians overrides current unit margins.',
      debtPosition: 'Operates with zero formal interest-bearing bank debt. Relies strictly on equity and structured flexible venture debt notes from strategic healthcare funds.',
      growthIndicators: [
        '14 new clinic accounts added over past two quarters alone.',
        'Successful flight routes expanded from 3 to 14 corridors.'
      ]
    },
    leadership: {
      founder: 'Rohan Deshmukh (BTech Aerospace Engineering, IIT Kanpur)',
      ceo: 'Rohan Deshmukh',
      keyExecutives: [
        'Dr. Vineet Malhotra (Chief Medical Advisor, former Principal Virologist at Metropolis Labs)',
        'Neha Chawla (Head of Operations & Air Regulations, former Air-traffic Controller at AAI)'
      ]
    },
    marketConditions: {
      competitors: [
        'TCS AirMed Logistics (Emerging corporate subsidiary)',
        'Traditional temperature-controlled road courier vans (Cheaper but much slower)',
        'Zipline (Global giant eyeing potential entry into India)'
      ],
      industryRisks: [
        'Civil Aviation safety rules changes could abruptly suspend flight licenses.',
        'Local public concerns regarding drone noise or privacy in rural communities.'
      ],
      futureOpportunities: [
        'Branching out to transport immediate emergency donor blood bags and snake anti-venom.',
        'Licensing proprietary thermal container technology to global drone operators.'
      ]
    },
    investorDocuments: {
      miniAnnualReport: 'KwikHeal presents high-growth but high-capital loss matrices. FY25 revenue stands at ₹68,00,000 showing 120% YoY top-line expansion, but with a net operating loss of ₹19,04,000 (-28%). Balance sheet is healthy with ₹45,000,000 in liquid cash equivalents remaining from seed funding, and zero debt liabilities.',
      companySummary: 'A fast-growing medical technology logistics startup utilizing automated, medium-range autonomous aircraft to bridge rural healthcare deserts. Delivers vital biopsies and test samples in under an hour, maintaining an unbroken, certified cold chain.',
      riskAnalysis: 'Substantial high cash burn rate. Business is highly sensitive to pilot salaries and expensive equipment failure. Severe weather conditions can ground the fleet for weeks during peak monsoons, choking revenues.',
      marketOutlook: 'The worldwide market for healthcare-drones is expected to exceed ₹40,000 Crores by 2030, registering a massive CAGR of 31%. Regulatory sandboxing by governments across South Asia is acting as a strong wind in the sector\'s sails.'
    }
  },
  {
    id: 'biz-03',
    name: 'UrbanSprout Farms',
    industry: 'Urban Leafy Greens Hydroponics',
    founder: 'Arya Sen',
    pitch: 'UrbanSprout configures hyper-efficient hydroponics vertical rack facilities inside unused urban warehouses, delivering hyper-fresh, zero-pesticide kale, Swiss chard, and microgreens to upscale venues in under 2 hours of harvest.',
    strengths: [
      'Consumes 90% less fresh water and 95% less land compared to traditional ground-soil farming.',
      'Exceptional high customer retention rate averaging 85% repeating contracts from gourmet restaurants and retail chains.',
      'Completely predictable, year-round harvest schedules, insulating revenue entirely from drought and climate instability.'
    ],
    weaknesses: [
      'Very high utility dependency; electricity tariffs for grow-spectrum LED lamps represent massive recurring operational costs.',
      'Highly restricted space footprint; urban core warehouse rents are prohibitively expensive for bulk horizontal expansion.',
      'Premium specialty products constitute a luxury niche, making mass-market retail cost-matching difficult.'
    ],
    metrics: {
      revenue: '₹28,00,000 (Last Fiscal Year)',
      profitMargin: '22% net profit margins',
      debt: '₹5,00,000 personal loan at 10% interest rate',
      growthRate: '20% Year-over-Year'
    },
    overview: {
      name: 'UrbanSprout Agrotech Private Limited',
      industry: 'Precision Controlled-Environment Agriculture (CEA) & Indoor Hydroponics',
      businessModel: 'B2B subscription sales delivering freshly harvested specialty produce to upscale restaurants, hotel chains, and select direct-to-consumer organic boxes.',
      marketPosition: 'Niche local specialist, representing the premier organic supplier to top-tier fine-dining establishments across Bengaluru.'
    },
    history: {
      foundingStory: 'Founded in Bengaluru in 2023 by former software developer Arya Sen, who sought to solve the high logistical carbon footprint and chemical contamination of leafy greens. Sen customized automated nutrient-delivery sensors inside a converted 2,500 sq ft warehouse.',
      growthJourney: 'Began with just 2 vertical racks. Successfully expanded to 10 automated racks in FY24 by funding expansion with customer cash flows. The company achieved immediate operating profit in early 2024 due to high direct sales margins.',
      milestones: [
        'June 2023: Deployed first custom closed-loop automated nutrient pump system.',
        'February 2024: Signed master supply agreement with 3 leading luxury hotel kitchens.',
        'October 2025: Achieved 100% zero-pesticide certificate from agricultural boards.'
      ]
    },
    financialSnapshot: {
      revenueTrend: 'Steady, highly linear growth. ₹11 Lakhs (FY23), ₹21 Lakhs (FY24), reaching ₹28 Lakhs in FY25. Volume is constrained strictly by facility physical capacity.',
      profitabilityTrend: 'Stable and high. Net profit margins remained at a healthy, positive 22% due to direct farm-to-chef delivery which bypasses central wholesale middlemen fees.',
      debtPosition: 'Comfortable balance sheet carrying only ₹5,00,000 in personal soft loans utilized to double the LED illumination grid in mid-2024.',
      growthIndicators: [
        'Gourmet restaurant waitlist currently stands at 16 regional establishments.',
        'Average yield output per square foot has optimized by 14% via custom automated watering.'
      ]
    },
    leadership: {
      founder: 'Arya Sen (former Systems Architect at Infosys, horticulturist)',
      ceo: 'Arya Sen',
      keyExecutives: [
        'Madan Gopal (Lead Agronomist, MSc in Hydroponics, Punjab Agricultural University)',
        'Ramesh Kumar (Logistics & Distribution Lead, former warehouse manager at BigBasket)'
      ]
    },
    marketConditions: {
      competitors: [
        'Standard rural soil-grown regional distributors (Much cheaper, but carry pesticide residues and long decay timelines)',
        'Nature\'s Basket Organic Imported Brands (Very expensive air-freighted options)'
      ],
      industryRisks: [
        'Sharp rises in urban industrial power grids could immediately erode margins.',
        'Crop contamination due to water-borne pathogens inside closed loop piping could wipe out an entire season\'s crop.'
      ],
      futureOpportunities: [
        'Setting up in-store living vertical shelf-displays inside high-end supermarkets.',
        'Expanding product catalog from leafy greens to medicinal herbs and dwarf strawberries.'
      ]
    },
    investorDocuments: {
      miniAnnualReport: 'UrbanSprout Farms showcases excellent capital efficiency and early sustainability. Total revenue for FY25 stood at ₹28,00,000, bringing a clean net profit of ₹6,16,000 (22% margin). Operating cash flow was ₹7,20,000. Retained earnings are being channeled to secure a second warehouse lease.',
      companySummary: 'A modular, high-yield indoor farming business producing pure organic specialty greens. Delivers maximum nutrient content with zero pesticide use, harvesting and delivering produce within two hours, using precision automated sensor technology.',
      riskAnalysis: 'Highly localized footprint limit. Business is constrained by warehouse expansion space. Sudden mechanical failure in pumps or electricity backups could cause rapid crop death within 36 hours.',
      marketOutlook: 'The organic greens and pesticide-free produce market in metropolitan hubs is expanding at 18% Compounds annually. Premium fine dining spending shows strong resilience against broader market economic cool-downs.'
    }
  },
  {
    id: 'biz-04',
    name: 'BioKnit Textile Labs',
    industry: 'Biodegradable Mycelium Fabrics',
    founder: 'Dr. Kabir Banerjee & Aisha Rahman',
    pitch: 'BioKnit grows sustainable, high-strength eco-circular fabrics from agricultural crop waste and fungal mycelium organisms to supply premium leather-alternative apparel brands, completely eliminating toxic cattle farming and chemical tanning.',
    strengths: [
      'Produces a 100% water-resistant, ultra-durable leather alternative that biodegrades within 45 days in soil.',
      'Raw input cost is near-zero, utilizing local sugarcane bagasse and rice straws as organic growth substrate.',
      'Secured non-binding design letters-of-intent with 3 major luxury global European fashion houses.'
    ],
    weaknesses: [
      'Fungal development requires exact, sensitive micro-climatic control, risking batch contamination.',
      'Scaling from batch pilot tubs to large continuous industrial textile roll output remains technologically unproven.',
      'Slight organic earthy scent requires expensive treatment to match baseline luxury consumer sensory tests.'
    ],
    metrics: {
      revenue: '₹18,00,000 (Last Fiscal Year)',
      profitMargin: '-5% net margin (near break-even)',
      debt: '₹2,00,000 small business grant note',
      growthRate: '80% Year-over-Year research sales'
    },
    overview: {
      name: 'BioKnit Material Sciences Private Limited',
      industry: 'Agri-waste Upcycling & Bio-materials Technology',
      businessModel: 'B2B supply of raw cured mycelium leather rolls to brand manufacturers under licensing plus raw direct sales.',
      marketPosition: 'Leading Indian academic spin-off in bio-fabricated luxury textiles, holding 2 active international patents.'
    },
    history: {
      foundingStory: 'Formed in late 2023 as an academic research spin-off from IISc Bangalore by Dr. Kabir Banerjee (Mycology specialist) and Aisha Rahman (Fashion designer). They developed a proprietary incubation method that co-opts local regional farmers\' crop residues to grow tough, fibrous cellular sheets inside custom dark racks.',
      growthJourney: 'Conducted lab trials in 2024 to refine durability and dye-absorption. Established a pilot incubation bio-assembly workshop on the outskirts of Bangalore in early 2025, generating initial revenues by selling limited-edition mycelium straps, cardholders, and bespoke prototype sheets to artisan designers.',
      milestones: [
        'October 2023: Successfully grew first 1mx1m structural bio-sheet with high tensile strength.',
        'July 2024: Patented bagasse nutrient-substrate recipe.',
        'November 2025: Awarded National Cleantech Innovation grant.'
      ]
    },
    financialSnapshot: {
      revenueTrend: 'Emerging nicely. ₹4 Lakhs (FY24), scaling to ₹18 Lakhs in FY25 as leather-alternative prototype commissions from global brands materialized.',
      profitabilityTrend: 'Operating at a minor net loss (-5% margin). Research and development tooling and high sterility air locks absorb operational cash flows, though raw inputs are near free.',
      debtPosition: 'Extremely clean debt profile. Only carries a ₹2,00,000 favorable interest-free technology grant from the department of biotechnology, repayable upon reaching ₹50 Lakhs scale.',
      growthIndicators: [
        'Luxury apparel developers pipeline is highly active with 18 international inquiries.',
        'Sourced bagged crop residue contracts at guaranteed sub-market fixed rates.'
      ]
    },
    leadership: {
      founder: 'Dr. Kabir Banerjee (PhD Microbiology, IISc) & Aisha Rahman (MDes, NID)',
      ceo: 'Aisha Rahman',
      keyExecutives: [
        'Dr. Kabir Banerjee (Chief Scientist & Bio-process director)',
        'Vikramaditya Rao (VP Industrial Scaling, ex-VP Operations at Arvind Mills)'
      ]
    },
    marketConditions: {
      competitors: [
        'Traditional livestock petroleum-plastic (PVC) faux leathers (Extremely toxic, but highly scalable and cheap)',
        'Bolt Threads / MycoWorks (US-based global bio-material pioneers with massive venture capital reserves)'
      ],
      industryRisks: [
        'Any unexpected structural breakdown in bio-growth room sterility can halt output streams instantly.',
        'Risk of consumer pushback if texture and tactile feelings cannot mimic legacy premium leather feel perfectly.'
      ],
      futureOpportunities: [
        'Licensing the bio-growth formulation to commercial apparel manufacturers worldwide.',
        'Developing structural mycelium packaging to replace toxic polystyrene packing blocks.'
      ]
    },
    investorDocuments: {
      miniAnnualReport: 'BioKnit is in its crucial scaling infant stage. FY25 revenues reached ₹18,00,000 with a minimal net loss of ₹90,000. Balance sheet is free of commercial bank loans. Cash position stands at ₹12,00,000. Capital expenditure is expected to rise as industrial textile processing machines are installed.',
      companySummary: 'A cutting-edge material sciences startup converting agricultural crop waste into high-value, cruelty-free, fully biodegradable luxury leather alternatives using advanced mushroom mycelium growth techniques.',
      riskAnalysis: 'Scale-up engineering risk. While growing mycelium in small research trays is highly optimized, doing so in continuous 100-meter textile rolls requires expensive pressurized bioreactors which are capital-intensive.',
      marketOutlook: 'The global market for sustainable alternative textiles is forecasted to reach ₹3,50,000 Crores by 2030, driven by aggressive net-zero rules and ESG mandates across European and American luxury brands.'
    }
  },
  {
    id: 'biz-05',
    name: 'IndusAqua Desal',
    industry: 'Solar Decentralized Desalination',
    founder: 'Karan Malhotra & Fatima Al_Zahra',
    pitch: 'IndusAqua manufactures localized, automated solar-powered brackish and sea-water desalination systems. These units provide 10,000 liters of pure drinking water daily to coastal villages and resorts without grid electricity or high diesel operating fuel costs.',
    strengths: [
      'Lowers liquid water production costs by 65% compared to commercial tanker trucks and heavy diesel pumps.',
      'Unique low-pressure reverse osmosis design powered entirely by standard photovoltaic panels and water-level gravity.',
      'Installed 12 active billing units across resort strips and village co-operatives in semi-arid Gujarat.'
    ],
    weaknesses: [
      'High initial setup costs for coastal salt-resilient metallurgy casing structures.',
      'Requires semi-annual toxic brine discharge disposal oversight to protect local coastal shore ecology.',
      'Slow payment collection cycles with remote village rural co-operatives.'
    ],
    metrics: {
      revenue: '₹55,00,000 (Last Fiscal Year)',
      profitMargin: '18% net profit margin',
      debt: '₹8,00,000 state-subsidized agricultural loan',
      growthRate: '35% Year-over-Year system sales'
    },
    overview: {
      name: 'IndusAqua Purification Systems Private Limited',
      industry: 'Decentralized Water Treatment Infrastructure & Renewable Energy Utilities',
      businessModel: 'Direct sales of modular solar water purifiers to coastal hotels/resorts and Water-as-a-Service (WaaS) volumetric contracts with rural government bodies.',
      marketPosition: 'Leading direct solar mechanical desal provider in Gujarat and Rajasthan co-ops, serving over 15,000 residents.'
    },
    history: {
      foundingStory: 'Founded in early 2023 by ex-Navy Commander Karan Malhotra and water-chemistry engineer Fatima Al-Zahra after seeing extreme drinking-water tankers price hikes in arid coastal outposts. They designed a rugged, anti-corrosive system that runs on low voltage and does not require complex electronic grid interfaces.',
      growthJourney: 'Successfully tested first unit in dry Kutch in 2023. Secured structured CSR social funding in late 2024 to install drinking units. Expanded to coastal eco-resorts in 2025, which cross-subsidize cheaper rural deployments.',
      milestones: [
        'March 2023: Completed Kutch pilot proving operations in high salinity.',
        'June 2024: Achieved military-grade certification for salt-corrosion resistance.',
        'October 2025: Surpassed 15 million liters of clean domestic water produced.'
      ]
    },
    financialSnapshot: {
      revenueTrend: 'Comfortably scaling. ₹15 Lakhs (FY23), ₹38 Lakhs (FY24), reaching ₹55 Lakhs in FY25 due to coastal resort contracts.',
      profitabilityTrend: 'Operating at solid, predictable profit (18% net margin) since water service contracts generate continuous high-margin recurring cash flows with near-zero operating costs.',
      debtPosition: 'Holds ₹8,00,000 in low-interest (4% interest card) state irrigation cooperative loans, backed by state agricultural equipment schemes.',
      growthIndicators: [
        'Water-as-a-Service recurring contracts growing at 25% quarter-on-quarter.',
        'Replacement filter-cartridges represent a high-margin secondary recurring revenue stream.'
      ]
    },
    leadership: {
      founder: 'Cor. Karan Malhotra (Mechanical Engineering, ex-Indian Navy) & Fatima Al-Zahra (MTech Environmental Water Tech, NIT Trichy)',
      ceo: 'Karan Malhotra',
      keyExecutives: [
        'Fatima Al-Zahra (Director of Water Technologies & System Quality)',
        'Siddharth Nair (Head of Customer Service and Rural Relations, former UNICEF coordinator)'
      ]
    },
    marketConditions: {
      competitors: [
        'Commercial fresh-water truck tankers (Expensive, carbon-intensive, and unreliable during floods)',
        'Standard large grid-tied high-pressure multi-megawatt RO plants (Require heavy capital and dedicated electrical grid systems)',
        'Boiling water with high quantities of expensive local firewood/gas'
      ],
      industryRisks: [
        'Sudden, prolonged heavy cloud cover over winter weeks can lower water output volumes.',
        'Complex village politics and government payment defaults represent a chronic collection bottleneck.'
      ],
      futureOpportunities: [
        'Adding solar micro-irrigation attachments to support rural high-value cash crops.',
        'Partnering with regional state tourism ministries to mandate eco-desal systems for beaches.'
      ]
    },
    investorDocuments: {
      miniAnnualReport: 'IndusAqua is a solid, cash-positive social-infrastructure play. Total revenues reached ₹55,00,000 in FY25 with a clean, realized net profit of ₹9,90,000. Balance sheet is strong, carrying ₹8,00,000 subsidized concession loans and over ₹18,00,000 in operational bank balances.',
      companySummary: 'A dual-impact commercial and environmental venture providing localized, solar-powered reverse osmosis water purifiers. IndusAqua targets the severe clean water crisis in dry, arid regions, replacing costly diesel-powered tankers with non-polluting sun-fueled purification nodes.',
      riskAnalysis: 'High capital outlay for rural communities requires reliance on subsidies or CSR sponsorships, meaning extended purchase cycles. Ecological governance regarding brackish brine discharge requires strict regulatory monitoring.',
      marketOutlook: 'The global drinking water treatment market is valued at over ₹25,00,000 Crores, and decentralized off-grid solar water desalination stands as the fastest growing sub-sector due to severe climate changes and depleting national underground aquifers.'
    }
  }
];

export const NAMES_CHUNKS = [
  ['Aarav Mehta', 'Ananya Iyer', 'Ishaan Sharma', 'Meera Rao', 'Kabir Patel'], // Team Alpha (APS001 - APS005)
  ['Riya Sen', 'Aditya Joshi', 'Diya Nair', 'Aryan Gupta', 'Sanah Verma'],        // Team Beta (APS006 - APS010)
  ['Vihaan Kulkarni', 'Sneha Reddy', 'Dhruv Singhal', 'Tara Deshpande', 'Arjun Saxena'], // Team Gamma (APS011 - APS015)
  ['Rohan Bhatia', 'Mira Bannerjee', 'Siddharth Roy', 'Zara Zaidi', 'Nikhil Saxena'],  // Team Delta (APS016 - APS020)
  ['Devansh Trivedi', 'Kriti Menon', 'Yash Gaikwad', 'Shreya Ghoshal', 'Sanjay Nair'], // Team Epsilon (APS021 - APS025)
  ['Tanvi Hegde', 'Raghav Goel', 'Pooja Hegde', 'Pranav Mishra', 'Avani Dixit'],       // Team Zeta (APS026 - APS030)
  ['Vivaan Chandra', 'Alia Bhattacharya', 'Karan Johar', 'Nisha Pillai', 'Rishabh Shetty'], // Team Eta (APS031 - APS035)
  ['Sia Kapoor', 'Varun Dhawan', 'Nehal Jain', 'Akash Das', 'Gayatri Iyer'],          // Team Theta (APS036 - APS040)
  ['Rudra Pratap', 'Simran Kaur', 'Gurpreet Singh', 'Amrita Pritam', 'Harsh Vardhan'],  // Team Iota (APS041 - APS045)
  ['Jaspreet Kaur', 'Manpreet Cheema', 'Navjot Singh', 'Kiran Bedi', 'Kuldeep Yadav'] // Team Kappa (APS046 - APS050)
];

export const TEAM_NAMES = [
  'Team Alpha',
  'Team Beta',
  'Team Gamma',
  'Team Delta',
  'Team Epsilon',
  'Team Zeta',
  'Team Eta',
  'Team Theta',
  'Team Iota',
  'Team Kappa'
];

export const ROLES_LIST: StudentRole[] = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];

export function generatePreconfiguredTeams(): Team[] {
  return TEAM_NAMES.map((name, index) => {
    const students: Student[] = NAMES_CHUNKS[index].map((studentName, sIndex) => {
      // Rotate roles so we get exactly 1 of each role
      const role = ROLES_LIST[sIndex % ROLES_LIST.length];
      const seqNo = index * 5 + sIndex + 1;
      const rollNumber = `APS${seqNo.toString().padStart(3, '0')}`;
      const emailName = studentName.toLowerCase().replace(/\s+/g, '');
      return {
        id: `student-${index}-${sIndex}`,
        name: studentName,
        role: role,
        rollNumber: rollNumber,
        studentEmail: `${emailName}@school.edu`,
        parentEmail: `parent.${emailName}@gmail.com`,
        studentClass: 'Grade 12',
        studentSection: 'A',
        attendanceStatus: 'Absent',
        isLoggedIn: false,
        participationScore: 80 + Math.floor(Math.random() * 16), // initial high base
        confidenceScore: 70 + Math.floor(Math.random() * 20),
        engagementScore: 75 + Math.floor(Math.random() * 18),
        decisionsMade: 0,
        reflections: []
      };
    });

    return {
      id: `team-${index}`,
      name: name,
      students: students,
      currentSimulationId: 'sim-01',
      allocation: {
        housing: 15000,
        food: 10000,
        transport: 5000,
        family: 5000,
        entertainment: 5000,
        emergency: 5000,
        savings: 3000,
        investments: 2000
      },
      crisisHandled: false,
      crisisRefundChoice: null,
      scamEvaluations: {},
      wealthAllocation: {
        emergencyFund: 200000,
        insurance: 150000,
        gold: 150000,
        mutualFunds: 300000,
        stocks: 200000
      },
      businessEvaluations: {},
      workbook: {
        sim1: {
          budgetPlan: '',
          savingsDecision: '',
          emergencyDecision: '',
          rDifficult: '',
          rSurprised: '',
          rChange: ''
        },
        sim2: {
          crisisResponse: '',
          revisedBudget: '',
          recoveryPlan: '',
          rOverlooked: '',
          rAdapt: ''
        },
        sim3: {
          scamEval: '',
          redFlags: [],
          riskNotes: '',
          rIdentify: '',
          rMiss: ''
        },
        sim4: {
          allocationNotes: '',
          diversificationAnalysis: '',
          riskNotes: '',
          rChoice: '',
          rWrong: ''
        },
        sim5: {
          companyAnalysisNotes: '',
          investmentReasoning: '',
          portfolioDefenseNotes: '',
          rInvest: '',
          rAvoid: '',
          rMatter: ''
        }
      }
    };
  });
}

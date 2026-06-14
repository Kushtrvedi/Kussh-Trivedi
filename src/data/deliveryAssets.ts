export interface ResourceTopic {
  id: string;
  title: string;
  subtitle: string;
  sections: {
    heading: string;
    content: string | string[];
    script?: string;
    points?: string[];
  }[];
}

// 1. COMPLETE STUDENT WORKBOOK SYSTEM
export const STUDENT_WORKBOOKS: ResourceTopic[] = [
  {
    id: "workbook-salary",
    title: "Simulation 01 — First Salary Challenge Workbook",
    subtitle: "Unit outline and interactive worksheets for Simulation Block 01",
    sections: [
      {
        heading: "1. Allocation Sheet (₹55,000 Baseline Earnings)",
        content: "Complete the physical ledger of account distributions representing immediate take-home pay under rigid financial guidelines.",
        points: [
          "Mandatory Housing Allocations: Choose between Zone A Shared Dorm (₹10,000), Zone B Studio Flat (₹15,000), or Zone C Family Flat (₹22,000). Set your selection floor.",
          "Essential Utilities and Groceries: Establish physical outlays from the options provided (Basic Meal Plan: ₹8,000, Premium Diet: ₹12,000).",
          "Metro Direct Commute Pass: Select transit tickets commensurate with job distance (Zone-Pass: ₹4,000, Multi-Zone Pass: ₹6,000)."
        ]
      },
      {
        heading: "2. Budget Planner & Outlay Control",
        content: "Map out discretionary allowances under extreme cash parameters, ensuring total allocations equal exactly ₹55,000 with zero unallocated balance.",
        points: [
          "Discretionary Entertainment limits: Allocate funds towards personal enjoyment from the designated categories (Leisure Plan: ₹2,000 to ₹6,500).",
          "Emergency Cash Allocation: Define the immediate liquidity shield (Recommended Minimum: ₹5,000) to protect against unexpected shocks.",
          "Hometown Family Support: Reserve required regional remittances to help dependents (Standard Plan: ₹5,000)."
        ]
      },
      {
        heading: "3. Decision Rationale Analysis",
        content: "Document the tactical rationale behind your team allocation structures before locking down files on the digital ledger.",
        points: [
          "Justify Rent Choice: Document the team's balance between comfortable commutes and budget preservation.",
          "Explain Emergency Reserve Cut: Explain the calculations that supported your choice of emergency reserve funding.",
          "Analyze Discretionary Tradeoffs: Detail the exact family/lifestyle trade-offs made to keep your team budget in balance."
        ]
      },
      {
        heading: "4. Reflection Worksheet & Growth Prompts",
        content: "Reflective study companion questions for team consensus and individual self-audit.",
        points: [
          "Tension Analysis: What structural tension did your team observe between choosing premium rent versus protecting reserve liquid cash?",
          "Idle Capital Check: Outline why unassigned or leftover capital on your budget ledger represents poor operational management.",
          "Present-Bias Definition: Define present-bias in your own words, referencing your team's discussion of the entertainment allowance."
        ]
      }
    ]
  },
  {
    id: "workbook-life-happens",
    title: "Simulation 02 — Life Happens Workbook",
    subtitle: "Consequence analysis, recovery planners, and shock worksheets for Simulation Block 02",
    sections: [
      {
        heading: "1. Crisis Event Sheet (Appendectomy Shock Evaluation)",
        content: "Dissecting sudden life events. Simulation Block 2 triggers a mandatory ₹15,000 medical co-pay expense caused by an emergency medical situation. Students evaluate if their active cash buffers from Simulation 1 can absorb this shock.",
        points: [
          "Emergency Fund Check: Assess if your Simulation 1 reserve is greater than or equal to ₹15,000.",
          "Deficit Audit: Calculate the precise capital deficit if your active emergency reserve falls below the required threshold.",
          "Dynamic Loan Trigger: Note that an under-funded shock automatically triggers a high-interest credit loan of the deficit amount."
        ]
      },
      {
        heading: "2. Recovery Plan & Outlay Restructuring",
        content: "Formulate a systematic recovery strategy to return the team ledger back to healthy metrics and absorb long-term financial drag.",
        points: [
          "Cost Containment Check: Identify and eliminate non-essential expenses like premium streaming, leisure dining, and excess travel.",
          "Targeted Debt Repayment: Prioritize paying down the high-interest loan before interest compounds further.",
          "Reserve Restoration targets: Design a process to return your emergency reserve back to a safe ₹10,000 balance."
        ]
      },
      {
        heading: "3. Revised Budget & Dynamic Debt Tracker",
        content: "Rebuild your monthly allocation spreadsheet under the pressure of interest compounding and reduced discretionary funds.",
        points: [
          "Loan Installment Allocations: Create an express line item to repay debt principal and service recurring interest charges.",
          "Rebalanced Outlays: Document the specific budget cuts required across other categories to accommodate debt payments.",
          "New Savings Floor: Adjust savings targets to reflect your post-crisis financial constraints."
        ]
      },
      {
        heading: "4. Reflection Sheet & Structural Lessons",
        content: "Analytical questions to help students learn from financial crises.",
        points: [
          "Risk Overlooking: What risk did your team completely overlook during the initial budgeting in Simulation 1?",
          "Adaptation Dynamics: How did your team adapt to the immediate stress of the emergency?",
          "Strategic Prevention: What specific programmatic changes will you enforce to protect against future lifecycle shocks?"
        ]
      }
    ]
  },
  {
    id: "workbook-scam-detection",
    title: "Simulation 03 — Scam Detection Lab Workbook",
    subtitle: "Fraud auditing sheets, checklists, and SEBI directives for Simulation Block 03",
    sections: [
      {
        heading: "1. Scam Analysis Sheet (Pitch Audits)",
        content: "Analysis of three real-world algorithmic and social media scams targeted at retail investors. Students audit these pitches utilizing financial forensics rather than speculative guessing.",
        points: [
          "A. ArbitrageAlgo VIP: Auditing claims of 2% guaranteed daily returns using a secret proprietary neural net pool.",
          "B. Global Agri-Wealth Trust: Solicits fixed 24% annual returns secured against fractional coconut plantation deeds in faraway regions.",
          "C. Telegram 'LuxReself' Tasks: Offers high payout multipliers for simple likes and positive reviews on retail platform listings."
        ]
      },
      {
        heading: "2. Red Flag Checklist & SEBI Directives",
        content: "Apply official SEBI regulatory screening rules to evaluate the legality and legitimacy of investment pitches.",
        points: [
          "Guaranteed High Yields: Any offer of high, risk-free guaranteed returns on volatile assets is a clear warning sign.",
          "Unregulated referral structures: Referral systems that prioritize recruitment bonuses over real commercial volumes.",
          "Missing registration licenses: Verify if the offering entity carries certified registration with SEBI, RBI, or local financial authorities.",
          "Audit Trail Void: No transparent financial statements, ledger validation, or accredited trustees."
        ]
      },
      {
        heading: "3. Evidence Collection Sheet",
        content: "Document specific evidence from the pitches to build a regulatory compliance case against suspicious actors.",
        points: [
          "Record Specific Bait Quotes: Note down high-yield promises, recruitment bonuses, or high-pressure language.",
          "Assess Legal Status: Document the offering entity's lack of regulatory registrations and verifiable office addresses.",
          "Evaluate Transfer Methods: Identify high-risk payment channels like private chat transfers or unauthorized gateways."
        ]
      },
      {
        heading: "4. Final Verdict & Regulatory Filing",
        content: "Submit a formal compliance decision to report or decline the fraudulent pitches, defending your team's stance.",
        points: [
          "Issue Compliance Resolutions: Clearly document your decision to 'Decline & Report Scam' on the ledger.",
          "Write Defense Statements: Articulate the legal and logical arguments justifying your team's fraud classification.",
          "Review Compliance Score: Track how your team's decisions align with official regulatory guidelines."
        ]
      }
    ]
  },
  {
    id: "workbook-wealth",
    title: "Simulation 04 — ₹10 Lakh Wealth Creation Challenge Workbook",
    subtitle: "Asset allocation, hedging, and risk analysis sheets for Simulation Block 04",
    sections: [
      {
        heading: "1. Asset Allocation Sheet (₹10 Lakh Portfolio)",
        content: "Distribute your pooled capital across five core financial classes to optimize long-term growth and preservation.",
        points: [
          "Base Emergency Reserves: Maintain cash liquidity for immediate safety.",
          "Defensive Term Insurance: Secure a liability cushion to cover severe health or life contingencies.",
          "Sovereign Gold: Protect against inflation using a high-integrity tangible hedge.",
          "Index Mutual Funds: Allocate capital to low-cost broad index pools for steady compounding.",
          "Direct Equities: Identify high-growth individual stock options to capture potential market upside."
        ]
      },
      {
        heading: "2. Diversification Review & Correlation Check",
        content: "Evaluate how your portfolio assets interact under different market conditions, identifying potential vulnerabilities.",
        points: [
          "Gold Hedge Ratio: Ensure gold holds at least 10% representation to serve as a reliable safe-haven during equity downturns.",
          "Insurance Adequacy: Verify that your term health insurance complies with minimum coverage requirements to prevent cash-drain.",
          "Equity Speculative Cap: Verify that direct equities make up no more than 35% of the total portfolio value."
        ]
      },
      {
        heading: "3. Risk Analysis Worksheet & Compound Projections",
        content: "Model the long-term compounding of your portfolio over 5-year, 10-year, and 15-year horizons, tracking performance through inflation loops.",
        points: [
          "Compound growth models: Project index performance at a steady 12% annual rate.",
          "Inflation Impact Analysis: Calculate how rising consumer prices erode the purchasing power of idle, non-growing cash reserves.",
          "Scenario stress testing: Simulate how sudden market drops impact your active capital base."
        ]
      },
      {
        heading: "4. Reflection Questions & Strategy Log",
        content: "Document your team's strategic decisions and defense arguments prior to the classroom presentation rounds.",
        points: [
          "Explain Allocation Percentages: Outline the strategic reasons behind your chosen asset division ratio.",
          "Identify Portfolio Risks: Identify the macroeconomic risks that present a direct hazard to your portfolio.",
          "Review Diversification Lessons: Detail the key lessons your team learned about balancing risk and growth."
        ]
      }
    ]
  },
  {
    id: "workbook-young-investor",
    title: "Simulation 05 — Young Investor Challenge Workbook",
    subtitle: "Company due diligence, evaluations, and courtroom presentation sheets for Simulation Block 05",
    sections: [
      {
        heading: "1. Company Analysis Template (7-Pillar Scorecard)",
        content: "Formulate a due diligence profile for each of the five fictional companies, assessing their commercial viability and financial health.",
        points: [
          "Analyze the Business Model: Evaluate how the startup generates core value and check its underlying unit economics.",
          "Assess Financial Trends: Trace historical revenue, profitability trends, and outstanding debt obligations.",
          "Evaluate Moats and Management: Identify the company's competitive advantages and assess the experience of its leadership team."
        ]
      },
      {
        heading: "2. Invest / Hold / Avoid Sheet",
        content: "Issue and defend a formal investment stance for each startup, backing your decisions with audited balance-sheet metrics.",
        points: [
          "Issue Investment Decisions: Mark each startup as 'Invest', 'Hold', or 'Avoid' on the ledger.",
          "Document Financial Support: Identify specific balance-sheet evidence and growth figures that back your group's decision.",
          "Assess Risk Exposures: Detail the operational weaknesses or market bottlenecks associated with each business."
        ]
      },
      {
        heading: "3. Evidence Notes & Research Log",
        content: "Compile your research and analytical notes to prepare your team for intense cross-examination.",
        points: [
          "Record Key Metrics: Keep track of annual revenues, profit margins, and debt-to-equity ratios.",
          "Audit Disclosures: Note any regulatory concerns, litigation risks, or customer concentration risks.",
          "Structure Defense Arguments: Organize logical, data-backed reasons to support your investment stances."
        ]
      },
      {
        heading: "4. Investment Defense Worksheet (Defense Companion)",
        content: "Organize your presentation arguments and prepare answers for the boardroom cross-examination rounds.",
        points: [
          "Summarize Team Portfolio: Deliver a clear, data-driven defense of your team's capital structure.",
          "Prepare for Boardroom Questions: Develop explanations for why your team chose to back or avoid specific firms.",
          "Anticipate Peer Critiques: Frame solid responses to challenge objections from opposing Strategy and Risk Leads."
        ]
      }
    ]
  }
];

// 2. COMPLETE FACILITATOR HANDBOOK (SOP SYSTEM)
export const FACILITATOR_SOPS: ResourceTopic[] = [
  {
    id: "sop-before",
    title: "SOP-01: Before Session Procedures",
    subtitle: "Faculty checklist to execute 60 minutes prior to session",
    sections: [
      {
        heading: "1. Hardware & Terminal Calibration",
        content: "Ensure the computer lab terminals are powered on with stable network access. Clear browser cache and verify that the simulation dev URL load-times are nominal before students arrive.",
        points: [
          "Terminal Resolution: Check that screen resolutions are scaled for full data visibility.",
          "Browser Check: Chrome, Edge, and Safari are pre-certified for the student client application.",
          "Master Projector: Project the Facilitator Control Board onto the primary presentation screen."
        ]
      },
      {
        heading: "2. Participant Roster & Cohort Assignment",
        content: "Retrieve the student attendance sheet. Divide the class into five diverse, multi-role teams representing distinct operational cohorts.",
        points: [
          "Assign Functional Roles: Ensure each cohort includes a Team Lead, Strategy Lead, Risk Lead, Communication Lead, and Reflection Lead.",
          "Physical Role indicators: Hand out physical role cards or badges to establish student responsibilities from the start."
        ]
      },
      {
        heading: "3. Simulation Parameter Initialization",
        content: "Verify that default numbers are correct on the dashboard and ensure the database sandbox starts with pristine metrics.",
        points: [
          "Timer Stage Calibration: Check that the clock default is set to 20 minutes for Simulation block 1.",
          "Tension Base Level: Confirm that the initial sandbox tension is set to 'Normal' before starting."
        ]
      }
    ]
  },
  {
    id: "sop-during",
    title: "SOP-02: During Session Orchestration",
    subtitle: "Step-by-step facilitator guide to maintain narrative tension and high engagement",
    sections: [
      {
        heading: "1. Phase 1: Interactive Briefing (0 - 10 mins)",
        content: "Deliver the introductory overview. Present the core objectives, review the student workbook requirements, and establish the real-world scenario.",
        points: [
          "Highlight Roles: Prompt students to run their terminals from the perspective of their assigned roles.",
          "Deliver Hook: Use the script prompts to immerse the classroom in the current scenario."
        ]
      },
      {
        heading: "2. Phase 2: Active Team Calibration (10 - 25 mins)",
        content: "Instructors monitor team progress. Walk around the lab, review the digital ledger transactions, and prompt teams to record structured reasoning in their workbooks.",
        points: [
          "Monitor Ledger Balances: Ensure that no team leaves unallocated or leftover funds on the board.",
          "Log Live Observations: Use the 'Capture Note' form to record qualitative behaviors for student growth cards."
        ]
      },
      {
        heading: "3. Phase 3: Crisis Shock & Decision Locks (25 - 40 mins)",
        content: "Trigger active emergency events. Project the crisis scenario rules on the main board and guide students as they respond to sudden developments.",
        points: [
          "Advance stage on Facilitator panel.",
          "Observe Composure: Watch how student leadership roles handle the sudden stress.",
          "Lock Stances: Ensure teams submit all resolved stances to the digital ledger before the countdown expires."
        ]
      }
    ]
  },
  {
    id: "sop-after",
    title: "SOP-03: After Session Actions",
    subtitle: "Facilitator checklist for the final 15 minutes of evaluation and dispatch",
    sections: [
      {
        heading: "1. Leadership Presentation Debrief",
        content: "Facilitators command the boardroom. Call upon Team Communication Leads to present their decisions, prompting other teams to question their choices.",
        points: [
          "Time Limit: 2 minutes per team presentation.",
          "Debate Framework: Challenge teams on their emergency allocations, defensive gold, or stock selections."
        ]
      },
      {
        heading: "2. Evaluation Auditing & Performance Locks",
        content: "Open the evaluation panel on the instructor dashboard. Verify student attendance logs and evaluate workbook responses.",
        points: [
          "Assess Reflection Quality: Ensure teams have completed their workbook responses.",
          "Generate Official Brief: Log final behavior scores."
        ]
      },
      {
        heading: "3. Credentials and Parent Reports Dispatch",
        content: "Finalize parent and principal growth sheets on the Reporting tab. Print and hand out verified REYOU Digital Credentials to students.",
        points: [
          "Dispatch Parent Growth Summary.",
          "Display Institutional Brief to School Principal or Observer.",
          "Export CSV Ledger for school board records."
        ]
      }
    ]
  },
  {
    id: "sop-classroom",
    title: "SOP-04: Classroom Management & Reflection Facilitation",
    subtitle: "Techniques to navigate cohort conflict and lead deep reflection circles",
    sections: [
      {
        heading: "1. Resolving Consensus Deadlocks",
        content: "When team consensus stalls, use structured role priorities to resolve disagreements and make a clean decision.",
        points: [
          "Rule 1: If budget allocation debates continue past 5 minutes, grant the Team Lead absolute casting authority to finalize the budget.",
          "Rule 2: If the disagreement centers on capital investments, the Strategy Lead holds casting authority.",
          "Rule 3: If the debate is over insurance levels or liquidity limits, the Risk Lead has final decision-making power."
        ]
      },
      {
        heading: "2. Mitigating Classroom Disruptions",
        content: "Keep classroom activities focused and professional by directing off-task behavior back toward core objectives.",
        points: [
          "Rule A: Address unconstructive peer critiques by directing students back to the data-backed criteria of the scoring rubrics.",
          "Rule B: Refocus disengaged individuals by calling on them to defend specific ledger positions during team presentations."
        ]
      },
      {
        heading: "3. Reflection Circle Facilitation",
        content: "Lead reflection circles to help students transition from hands-on simulation experiences to long-term key concepts.",
        points: [
          "Pillar A: Avoid general questions; instead, prompt students to discuss specific, challenging tradeoffs they encountered.",
          "Pillar B: Guide students to connect sandbox experiences (like loan interests) with real-world credit behaviors."
        ]
      }
    ]
  },
  {
    id: "sop-intervention",
    title: "SOP-05: Classroom Discussion Prompts & Interactive Interventions",
    subtitle: "Syllabus intervention scripts to guide struggling cohorts",
    sections: [
      {
        heading: "1. For Teams Suffering from Severe Cash Deficits",
        content: "Diagnostic trigger: A cohort experiences high-interest loan charges because they underfunded their emergency reserves.",
        script: "Facilitator Prompt: 'Team Lead, audit your budget. Your emergency reserve was inadequate, which triggered an expensive loan. To get your cash flow back on track, what non-essential expenses can you cut this round? Work with your Cost and Strategy Leads to map out a clear recovery plan.'"
      },
      {
        heading: "2. For Teams with Excess Idle Capital",
        content: "Diagnostic trigger: A cohort leaves substantial unallocated capital on their ledger, missing potential growth.",
        script: "Facilitator Prompt: 'Strategy Lead, look at your ledger. Leaving substantial funds idle limits your compounding potential. Analyze your allocations. How can you deploy this capital to build protective gold hedges or capture steady indexing returns? Balance is key.'"
      },
      {
        heading: "3. For Teams with Speculative Stock Overconcentration",
        content: "Diagnostic trigger: A cohort allocates more than 35% of their investment pool to high-risk direct equities.",
        script: "Facilitator Prompt: 'Risk Lead, look at your portfolio distribution. Allocating more than 35% to high-risk stocks leaves you vulnerable to major market corrections. How can you use Gold hedges and use liquid reserves to protect your principal?'"
      },
      {
        heading: "4. For Teams Failing Scams Due Diligence Checks",
        content: "Diagnostic trigger: A cohort selects 'Accept & Invest' on high-yield fraudulent schemes.",
        script: "Facilitator Prompt: 'Audit Team, review SEBI regulations. This scheme guarantees a 2% daily yield but lacks official registration. What warning signs did you overlook? Analyze their referrals and look for third-party audits before proceeding.'"
      }
    ]
  },
  {
    id: "sop-difficult-questions",
    title: "SOP-06: Difficult Questions & Technical Explanation Guides",
    subtitle: "Definitive answers to tough student queries regarding market realities and regulated entities",
    sections: [
      {
        heading: "Question 1: 'If a bank offers 7% savings, why not put 100% of my capital there for absolute safety?'",
        content: "Explanation Grid: Explain inflation, real rate of return, and purchasing power drag.",
        script: "Facilitator Answer: 'Absolute nominal safety can disguise real economic losses. At a 7% interest rate, a 6% inflation rate leaves your real purchasing power growth at a marginal 1%. To build real, long-term wealth, some portion of capital must go into index mutual funds to compound above inflation, balanced by protective gold or reserves to manage risk.'"
      },
      {
        heading: "Question 2: 'Why can't private investment groups guarantee fixed 24% annual returns if they invest in high-growth startups?'",
        content: "Explanation Grid: Explain start-up survival rates, equity risk, and SEBI/RBI regulations.",
        script: "Facilitator Answer: 'Startups operate in highly volatile markets; their revenues and survival rates are always uncertain. Promises of high, risk-free 'fixed' returns on equity-style assets violate core financial realities. Regulation strictly bans guaranteeing equity returns because there is always risk. Legitimate startups raise equity capital with transparent risk disclosures, never through guaranteed fixed-yield promises.'"
      },
      {
        heading: "Question 3: 'What makes term insurance vastly superior to endowment plans offering small cash back perks?'",
        content: "Explanation Grid: Define the separation of risk protection from wealth compounding.",
        script: "Facilitator Answer: 'Endowment plans combine insurance protection with wealth compounding, but often deliver high fees and low yields. Term insurance focuses entirely on risk protection, providing maximum safety during worst-case events for a low premium. This approach leaves the rest of your capital free to generate higher returns inside low-cost index mutual funds.'"
      }
    ]
  },
  {
    id: "sop-escalation",
    title: "SOP-07: Real-time Escalation Procedures",
    subtitle: "High-pressure scenario scripts for facilitators to manage cohort-wide disruptions",
    sections: [
      {
        heading: "1. Escalation: Shift to Urgent Status",
        content: "Trigger: Facilitator adjusts the classroom tension level from 'Normal' to 'Urgent'. The timer speeds up by 15%, representing changing market conditions.",
        script: "Facilitator Script: 'Attention, investors. Market volatility is increasing. The central bank is raising interest rates, and consumer credit lines are tightening. Your decision time has decreased. Strategy Leads, coordinate with your Risk Leads to lock in your defensive allocations immediately!'"
      },
      {
        heading: "2. Escalation: Shift to Critical Status",
        content: "Trigger: Facilitator adjusts the classroom tension level to 'Critical'. The timer is reduced by 35% and active interest rates rise to 28% on unhedged debt.",
        script: "Facilitator Script: 'CRITICAL ALERT! Volatility has surged. A major regional logistics storm has disrupted supply chains. Consumer inflation is rising rapidly. Unhedged portfolios are experiencing drawdowns. You have a limited window to submit your defensive allocation updates. Run your stress tests, protect your balance sheets, and lock in your stances now!'"
      }
    ]
  }
];

// 3. COMPANY ANALYSIS FRAMEWORK (7 STAGES OF DUE DILIGENCE)
export const COMPANY_FRAMEWORK: ResourceTopic = {
  id: "company-framework",
  title: "Company Analysis Framework",
  subtitle: "7-Stage Corporate Due Diligence Methodology",
  sections: [
    {
      heading: "Stage 1: Business Model Viability",
      content: "Students analyze how the startup generates core value. They evaluate the unit economics, B2B contract structures, and service delivery channels rather than relying on high-level elevator pitches.",
      points: [
        "EcoGrid model: Direct lease contracts and utility savings-commissions with residential societies.",
        "KwikHeal model: Pay-per-flight diagnostics logistics connecting rural clinics with labs.",
        "UrbanSprout model: Urban vertical hydroponics lease agreements supplying premium restaurants."
      ]
    },
    {
      heading: "Stage 2: Revenue Progression & Quality",
      content: "Evaluating the velocity and consistency of core top-line growth. Students analyze the percentage of revenue that is recurring contract revenue versus one-time transactional sales.",
      points: [
        "Rising Revenue: EcoGrid growing from ₹8 Lakhs (FY23) to ₹42 Lakhs (FY25).",
        "High Quality: EcoGrid's average B2B contract duration exceeds 7 years to secure cash flow.",
        "KwikHeal growth: Rapidly expanded transaction revenue to ₹68 Lakhs in FY25."
      ]
    },
    {
      heading: "Stage 3: Profitability & Cash Burn Rate",
      content: "Distinguishing between top-line revenue and net operational earnings. Evaluating how much runway remains compared to the startup's monthly cash burn rate.",
      points: [
        "EcoGrid status: Safe 12% net profit margin, with high initial depreciation on state-of-the-art anode molding tooling.",
        "KwikHeal status: Fast transaction growth but running at a -28% net operating loss due to high drone telemetry and operator costs."
      ]
    },
    {
      heading: "Stage 4: Debt Liabilities & Leverage Health",
      content: "Auditing balance-sheet leverage. Evaluates how much of the startup's growth is funded by debt, and tracks the cost of servicing that debt compared to active revenues.",
      points: [
        "EcoGrid Debt: Secure Debt-to-Equity ratio of 0.35 with a ₹15 Lakhs bank loan.",
        "KwikHeal Debt: Zero debt. Fully funded via institutional seed capital, which keeps leverage low but increases dilution pressures.",
        "UrbanSprout Debt: Favorable low-debt setup with a small personal soft loan of ₹5 Lakhs."
      ]
    },
    {
      heading: "Stage 5: Competitive Advantage (Moat)",
      content: "Identifying protected advantages that shield the startup from large industry incumbents.",
      points: [
        "EcoGrid Moat: Proprietary sodium cell patent registrations and commercial zonings.",
        "KwikHeal Moat: Exclusive rural aviation corridors and customized thermal payload designs.",
        "BioKnit Moat: Material patents on agricultural upcycling of mushroom mycelium sheets."
      ]
    },
    {
      heading: "Stage 6: Industry Risks & Market Obstacles",
      content: "Highlighting key environmental, regulatory, and financial risks that could disrupt operations.",
      points: [
        "Regulatory Obstacles: Slow local co-operative housing board votes represent scale bottlenecks.",
        "Aviation Risks: Changes in civil flight path clearances or strict noise regulations.",
        "Operational Vulnerabilities: Sudden crop pathogen outbreaks inside indoor vertical systems."
      ]
    },
    {
      heading: "Stage 7: Resolution & Final Stance (Invest / Hold / Avoid)",
      content: "Students use their corporate scorecard to issue a definitive investment resolution.",
      points: [
        "INVEST Strategy: Back hardware-infrastructure leaders with stable revenue, clear moats, and low leverage.",
        "HOLD Strategy: Maintain early positions in rapid-growth logistics firms while waiting for profitability to stabilize.",
        "AVOID Strategy: Decline speculative ventures with high cash burn rates and unhedged operational liabilities."
      ]
    }
  ]
};

// 4. YOUNG INVESTOR COMPETITION SYSTEM
export const COMPETITION_SYSTEM: ResourceTopic = {
  id: "competition-system",
  title: "Young Investor Competition System",
  subtitle: "Rules, Guidelines, Scoring Rubrics, and Tournament Framework",
  sections: [
    {
      heading: "1. Tournament Round & Rules",
      content: "The Young Investor Tournament runs across 4 distinct phases designed to challenge students' analytical and presentation skills.",
      points: [
        "Phase 1: Portfolio Construction: Teams allocate safe diversification ratios using ₹10 Lakhs of pooled capital.",
        "Phase 2: Corporate Due Diligence Checklist: Teams review pitch briefs and audit corporate accounts.",
        "Phase 3: Macroeconomic Event Shocks: Teams adapt their financial models to sudden regulatory or weather setbacks.",
        "Phase 4: Oral Boardroom Presentation & Peer Defence: Teams defend their positions and cross-examine competitors."
      ]
    },
    {
      heading: "2. Strategic Portfolio Construction Rules",
      content: "The competition enforces realistic diversification limits, preventing teams from chasing speculative gains without proper safety buffers.",
      points: [
        "Speculative Cap: Direct equities cannot exceed 35% of the total ₹10 Lakh wealth pool.",
        "Insurance Floor: Term health insurance must carry a minimum allocation of ₹1,0,000.",
        "Liquid Safeguard: Minimum of ₹50,000 must remain in liquid emergency reserves."
      ]
    },
    {
      heading: "3. Market Event Engine Scenarios",
      content: "The engine simulates realistic economic events during Phase 3, changing the performance of different asset classes.",
      points: [
        "Event A: Clean Energy Subsidy: EcoGrid battery units receive a 20% performance boost.",
        "Event B: High Monsoon Headwinds: Regional drone diagnostic logistics are grounded for 45 days, dropping logistics valuations by 12%."
      ]
    },
    {
      heading: "4. Multi-Role Evaluation Rubrics",
      content: "Evaluations assess overall team performance, grading analytical reasoning, risk mitigation, and debate resilience.",
      points: [
        "Analytical Reasoning (40% Weight): Quality and depth of company balance-sheet and business model analyses.",
        "Risk Mitigation (30% Weight): Adequacy of emergency reserves, insurance levels, and gold inflation hedges.",
        "Strategic Oration (20% Weight): Clarity and impact of oral arguments during boardroom presentation rounds.",
        "Debate Resilience (10% Weight): Ability to answer peer questions and defend positions under cross-examination."
      ]
    },
    {
      heading: "5. Boardroom Defense & Peer Cross-Examination Formats",
      content: "Specific question lines and formats designed to evaluate students during oral defense presentations.",
      points: [
        "Format Guidelines: Each cohort has 3 minutes to present their portfolio strategy and 2 minutes to answer audience questions.",
        "Analytical Challenge: Explain why your team chose to back or avoid specific high-burn logistics startups.",
        "Hedging Analysis: Describe how your sovereign gold hedges protected your capital during simulated recessions.",
        "Risk Evaluation: Justify your chosen insurance levels against unexpected public liability events."
      ]
    },
    {
      heading: "6. Recognition & Award Categories",
      content: "Award categories designed to recognize outstanding performance across key operational areas.",
      points: [
        "Sovereign Capital Defense Award: Awarded to the cohort demonstrating outstanding risk management and defensive portfolio design.",
        "Prudential Audit Merit Award: Awarded to the team showing the deepest research and accuracy during company due diligence.",
        "Boardroom Resolution Award: Awarded to the cohort showing exceptional clarity and composure during oral cross-examination."
      ]
    }
  ]
};

// 4b. MASTER YOUNG INVESTOR COMPETITION RULEBOOK
export const YOUNG_INVESTOR_COMPETITION_RULEBOOK: ResourceTopic[] = [
  {
    id: "rb-philosophy",
    title: "SECTION 1 — Competition Philosophy",
    subtitle: "Focus on evidence-based investing, strategic calculation, and risk deterrence",
    sections: [
      {
        heading: "Investment vs. Speculation",
        content: "REYOU Education draws a strict boundary between analytical value creation and speculative gambling. Lucky guesses are penalized; thorough, research-backed logic is rewarded.",
        points: [
          "Speculator: Operates on noise, gut feelings, and online hype. Seeks short-term gains.",
          "Investor: Evaluates audited balance sheets, unit economics, and cash runways."
        ]
      },
      {
        heading: "Reasoning over Luck",
        content: "We celebrate execution discipline. An Avoid or Hold stance with rich, clean data is scored significantly higher than an 'Invest' choice based on empty speculation.",
        points: [
          "Pillars of Capital Defense: Liquid buffers, hedges, and regulatory scrutiny.",
          "Curriculum Integration: Promotes lifelong habits of analytical finance and fraud resilience."
        ]
      }
    ]
  },
  {
    id: "rb-eligibility",
    title: "SECTION 2 — Eligibility and Parameters",
    subtitle: "Target cohort definitions, equipment parameters, and responsibilities",
    sections: [
      {
        heading: "Squad Demographics",
        content: "Designed strictly for Academy leaving cohorts (Grades 11 and 12). Demands functional numeracy and the capacity to coordinate balance sheet structures.",
        points: [
          "Structure: Exactly 10 teams of up to 5 students each (50-student lab setup).",
          "Rules: Dynamic peer discussions are required to lock down digital portfolio ledgers."
        ]
      },
      {
        heading: "School & Facilitator Commitments",
        content: "Host institutions must provide high-speed internet terminals with refreshed browser caches. Facilitators maintain strict neutrality and keep the timer.",
        points: [
          "Zero financial tipping: Facilitators do not advise or comment on asset growth.",
          "Strict chronometer limits: Module blocks close automatically on the clock."
        ]
      }
    ]
  },
  {
    id: "rb-team",
    title: "SECTION 3 — Dynamic Team Roles & Vetoes",
    subtitle: "Assigned team duties, decision responsibilities, and override bounds",
    sections: [
      {
        heading: "The Specialist Domain Leads",
        content: "Every team of 10 must designate specialized roles to focus on different aspects of risk and allocation.",
        points: [
          "Team Lead: Manages timeline and overrides deadlocked choices when the timer is low.",
          "Strategy Lead: Directs asset purchases, stock filters, and portfolio ratios.",
          "Risk Lead: Controls minimum liquidity caps (₹50k), insurance coverage, and gold hedges.",
          "Communication Lead: Owns slide structures and delivers oral defenses in the boardroom.",
          "Reflection Lead: Audits alignment between digital actions and physical workbook entries."
        ]
      }
    ]
  },
  {
    id: "rb-format",
    title: "SECTION 4 — Competition Format & Rounds",
    subtitle: "Rounds 1 to 5: Operational objectives, timing boundaries, and deliverables",
    sections: [
      {
        heading: "Round 1: First Salary Challenge (12 Mins)",
        content: "Construct a zero-based budget using a ₹55,000 monthly take-home salary, coordinating rent packages against a liquid defense cushion.",
        points: [
          "Materials: Rent lists, budget sliders, and Simulation 1 sheets.",
          "Deliverable: Balanced budget ledger showing matching rationales."
        ]
      },
      {
        heading: "Round 2: Fraud & Scam Detection Lab (12 Mins)",
        content: "Perform forensic audits on three online investment pitches using compliance checklists.",
        points: [
          "Materials: Case cards, fraud red flags, and regulatory compliance rules.",
          "Deliverable: Accurate 'Invest' or 'Report' filings with documented red flags."
        ]
      },
      {
        heading: "Round 3: ₹10 Lakh Portfolio Block (14 Mins)",
        content: "Distribute a ₹10 Lakh capital pool under rising inflation and sudden market shocks.",
        points: [
          "Materials: Stock indicators, reserve sliders, gold indices, and inflation charts.",
          "Deliverable: Diversified portfolio with equity capped at 35% and reserves above ₹50,000."
        ]
      },
      {
        heading: "Round 4: Corporate Due Diligence Audit (12 Mins)",
        content: "Enforce a 7-stage analytical audit across 5 startup listings to separate economic performance from marketing buzzwords.",
        points: [
          "Materials: Startup profiles, cash runways, and economic indicators.",
          "Deliverable: Standard stances (Invest, Hold, or Avoid) listed in workbooks."
        ]
      },
      {
        heading: "Round 5: Boardroom Presentation & Audit (15 Mins)",
        content: "Deliver oral pitches defending choices before the facilitator and peer audience under cross-examination.",
        points: [
          "Materials: Core portfolios, peer review boards, and scoring guidelines.",
          "Deliverable: 3-minute pitch and 2-minute cross-examination defense."
        ]
      }
    ]
  },
  {
    id: "rb-framework",
    title: "SECTION 5 — Company Evaluation Framework",
    subtitle: "7-Stage corporate audit to replace speculative hype with strict financial data",
    sections: [
      {
        heading: "The Seven Due Diligence Pillars",
        content: "Students judge corporation options using verifiable business performance indicators rather than brand names.",
        points: [
          "1. Business Model: Verify how the firm creates sustainable customer value.",
          "2. Revenue Growth Quality: Check if sales show stable progress or erratic spikes.",
          "3. Profitability Bounds: Track EBITDA paths and operating cash burn rates.",
          "4. Leverage Status: Audit debt-to-equity proportions relative to free cash inflow.",
          "5. Competitive Moat: Identify protective advantages (e.g., source code, licenses).",
          "6. Corporate Governance: Verify reporting transparency and founder equity.",
          "7. Market Risks: Track single-client exposure, regulatory shifts, and technical liabilities."
        ]
      }
    ]
  },
  {
    id: "rb-decision",
    title: "SECTION 6 — Investment Decision Framework",
    subtitle: "Evidence requirements for INVEST, HOLD, and AVOID resolutions",
    sections: [
      {
        heading: "INVEST Resolution parameters",
        content: "Commit team capital to listings with durable business structures and clean balance sheets.",
        points: [
          "Required Evidence: Minimum 24 months of cash runway and positive operating profits."
        ]
      },
      {
        heading: "HOLD Resolution parameters",
        content: "Sustain existing holdings without adding new funds. Used for high-priced or transitioning firms.",
        points: [
          "Required Evidence: Solid sales progress but rich, unstable market valuations."
        ]
      },
      {
        heading: "AVOID Resolution parameters",
        content: "Reject of the business asset completely to protect portfolio capital.",
        points: [
          "Required Evidence: High burn with under 6 months runway, weak moats, or legal non-compliance."
        ]
      }
    ]
  },
  {
    id: "rb-boardroom-rules",
    title: "SECTION 7 — Boardroom Defense Rules",
    subtitle: "Operational guidelines, questioning standards, and presentation protocols",
    sections: [
      {
        heading: "Presentation Timing & Procedures",
        content: "Strict chronometer schedules are enforced. Non-compliance results in point penalties.",
        points: [
          "Presentation block: Exactly 3 minutes for the Communication Lead to pitch.",
          "Cross-examination: Exactly 2 minutes for peer questions and direct answers."
        ]
      },
      {
        heading: "Professional Decorum Rules",
        content: "Peer challenge questions must focus strictly on financial metrics. Defensive or aggressive behavior is penalized.",
        points: [
          "Data-driven responses: Every claim must match a recorded workbook figure.",
          "Protocol integrity: Slang and interrupting and talking over peers are forbidden."
        ]
      }
    ]
  },
  {
    id: "rb-judging-guide",
    title: "SECTION 8 — Facilitator Judging Guide",
    subtitle: "Evaluating team performance using professional capability bands",
    sections: [
      {
        heading: "Capability-Based Evaluations",
        content: "The system does not issue numerical scores or alphabet-based grades. Teams are assessed using qualitative performance indicators:",
        points: [
          "1. Developing Band: Shows weak reserve floors, speculative startup selections, and raw, intuitive presentations.",
          "2. Proficient Band: Balances risk with growth, maintains proper liquid cash buffers, and shows clear, logical defenses.",
          "3. Distinguished Band: Demonstrates deep analytical research, strong cash and gold hedges, and confident, evidence-based boardroom answers."
        ]
      }
    ]
  },
  {
    id: "rb-recognition",
    title: "SECTION 9 — Recognition Categories",
    subtitle: "Recognizing and celebrating group mastery across five core parameters",
    sections: [
      {
        heading: "Mastery Awards",
        content: "Instead of standard rank-based awards, the tournament provides physical plaques across five functional areas:",
        points: [
          "Strongest Analytical Team: Deepest research and cash runway accuracy.",
          "Best Risk Awareness & Capital Defense: Solid risk-hedging and cash buffers.",
          "Best Evidence-Based Decisions: Clean links between numbers and written rationales.",
          "Strongest Investment Thesis: Confident, coherent oar defense scripts.",
          "Most Balanced Portfolio: Consistent portfolio balance across inflation and shocks."
        ]
      }
    ]
  },
  {
    id: "rb-disqualification",
    title: "SECTION 10 — Disqualification & Violations",
    subtitle: "Maintaining academic integrity and focusing on evidence-based logic",
    sections: [
      {
        heading: "Key Infractions",
        content: "Immediate regulatory penalties are issued for the following procedural violations:",
        points: [
          "Speculative assertion: Offering hyped growth claims without balance sheet metrics.",
          "Data fabrication: Falsifying cash runways or profit margins in the workbook.",
          "Blank rationales: Setting asset transactions without logging written rationales.",
          "Disruptive behavior: Talking over peers or showing poor boardroom conduct."
        ]
      }
    ]
  },
  {
    id: "rb-operations",
    title: "SECTION 11 — Competition Day Operations",
    subtitle: "Minute-by-minute computer laboratory session playbook for 50 students",
    sections: [
      {
        heading: "Active Delivery Schedule",
        content: "Execute every block on time to maintain focus and academic discipline. Keep lecture times below 10%.",
        points: [
          "00:00 - 08:00 (08 Mins): Group welcome, team mapping, and role distribution.",
          "08:00 - 20:00 (12 Mins): Round 1 - Salary budget coordination on computer screens.",
          "20:00 - 32:00 (12 Mins): Round 2 - Fraud & Scam Analysis forensic audits.",
          "32:00 - 46:00 (14 Mins): Round 3 - ₹10 Lakh portfolio building under inflation and shock events.",
          "46:00 - 58:00 (12 Mins): Round 4 - Startup due diligence checklists.",
          "58:00 - 75:00 (17 Mins): Round 5 - Boardroom defenses and audience Q&A.",
          "75:00 - 85:00 (10 Mins): Team Reflection Circle (using the five core reflection questions).",
          "85:00 - 90:00 (05 Mins): Final certificate presentations and digital report dispatch."
        ]
      }
    ]
  },
  {
    id: "rb-scripts",
    title: "SECTION 12 — Facilitator Operation Scripts",
    subtitle: "Strict verbal prompts to manage the room and timeline",
    sections: [
      {
        heading: "Opening Script",
        content: "Kick off the simulation by setting a serious, professional, and institutional tone.",
        script: "Facilitator Prompt: 'Graduates, welcome to the REYOU Education Young Investor Challenge. Today, this computer laboratory is no longer a classroom—it is an active investment committee room. You will make real decisions, manage real consequences, and defend your choices under pressure. You are not here to guess or play with luck. You are here to think like professional allocators. Arrange yourselves into your 10 teams, designate your 5 specialist leads, and secure your physical workbooks. Your career starts now.'"
      },
      {
        heading: "Round 3 Portfolio Script",
        content: "Transition teams from basic budgeting into strategic, multi-asset portfolio management.",
        script: "Facilitator Prompt: 'Your initial budget is complete, and you have audited the red flags of social media scams. Now, the stakes are rising. Your investment committee has been handed ₹10 Lakhs of pooled capital to allocate under rising inflation. Strategy Leads, keep your stock picks below the 35% cap. Risk Leads, secure your liquid reserve floor and lock in your term insurance. If you leave your capital idle, inflation will eat away at its purchasing power. Begin your allocations now.'"
      },
      {
        heading: "Round 5 Boardroom Script",
        content: "Coordinate the oral presentation block and cross-examination.",
        script: "Facilitator Prompt: 'The auditing phase is closed. The boardroom is officially open. Communication Leads, you have exactly 3 minutes to present your portfolio design and startup investment stances. Peer audience members, listen closely to identify risk gaps. Challenge presenting teams on their cash buffers and check if their arguments are backed by facts. Let we begin with Team 1.'"
      },
      {
        heading: "Closing Ceremony Script",
        content: "Recognize student progress and emphasize long-term financial capability.",
        script: "Facilitator Prompt: 'Investment committees, the tournament is complete. Today, you did not play with luck or place speculative bets. You navigated market event shocks, audited company balance sheets, and defended your choices with data. The certificates you are receiving today recognize real, practical capability. Take these habits and rules with you to protect and build your financial future. The session is complete.'"
      }
    ]
  },
  {
    id: "rb-certificates",
    title: "SECTION 13 — Certificate & Competency Mapping",
    subtitle: "Identifying core operational competencies for non-graded student incentives",
    sections: [
      {
        heading: "Compiling Competency Logs",
        content: "Connect classroom performance awards with actual, demonstrable financial intelligence metrics:",
        points: [
          "Strongest Analytical Team: Certified in cash runway audits and steady margin checking.",
          "Best Risk Awareness: Certified in asset protection under market event shocks and hedging.",
          "Best Evidence-Based Decisions: Certified in zero-unallocated budget balances.",
          "Strongest Investment Thesis: Certified in clear, data-backed oral boardroom defenses.",
          "Most Balanced Portfolio: Certified in balanced multi-class asset diversification."
        ]
      }
    ]
  },
  {
    id: "rb-faq",
    title: "SECTION 14 — Tournament & Competition FAQ",
    subtitle: "Clear answers for common student, parent, and teacher questions",
    sections: [
      {
        heading: "Student and Parent FAQs",
        content: "Standard operational queries about limits and career development:",
        points: [
          "Q: Can we invest all ₹10 Lakhs in high-growth direct stocks?\nA: No. Rules enforce a strict 35% cap to prevent speculative portfolio concentration.",
          "Q: Does this encourage student trading or speculation?\nA: No. It is designed to expose trading risks and promote emergency cash reserves and hedging.",
          "Q: How does this help career alignment?\nA: It models corporate finance and investment committee roles, teaching students to defend choices using real data."
        ]
      }
    ]
  },
  {
    id: "rb-manifesto",
    title: "SECTION 15 — The Competition Manifesto",
    subtitle: "Rulebook closing statement and core operational rules",
    sections: [
      {
        heading: "The Professional Stance",
        content: "Preparation, structured asset buffers, and deep analysis are key. Leave guessing and prediction to speculators.",
        script: "The goal is not to predict the future. The goal is to learn how investors think. We do not evaluate students on how much simulated money they made through luck. We celebrate how they analyzed data, protected reserves, managed crises, and communicated their reasoning."
      }
    ]
  }
];

// 5. MASTER 20-SECTION FACILITATOR HANDBOOK
export const COMPLETE_FACILITATOR_HANDBOOK: ResourceTopic[] = [
  {
    id: "hb-welcome",
    title: "SECTION 1 — Welcome to REYOU Education",

    subtitle: "Core philosophy, mission statements, and pedagogical foundations",
    sections: [
      {
        heading: "What is REYOU Education?",
        content: "REYOU Education is an institutional-grade experiential learning ecosystem designed to develop practical capability, risk awareness, and critical judgment. We do not teach financial formulas on a chalkboard; instead, we build immersive environments where student decisions carry weight and consequences manifest immediately.",
        points: [
          "No lectures or gamification features.",
          "High-contrast psychological realism.",
          "Focus on decision-making, consequence management, and oral defenses."
        ]
      },
      {
        heading: "Programme Mission",
        content: "To bridge the gap between abstract school mathematics and real-world cash management. By transforming a computer lab into an active execution center, we prepare Grade 12 students to step onto their career paths with high-contrast cognitive defense mechanisms.",
        points: [
          "Target Student Base: APS Grade 12 students (50-student cohort template).",
          "Objective: Equip leaving students with protective rules and structural budget controls."
        ]
      },
      {
        heading: "Learning Philosophy & Outcomes",
        content: "Our system operates on a five-part flywheel: Decision -> Consequence -> Verbal Debate -> Reflection -> Cognitive Judgment. This experiential loop alters bad lifestyle/budgeting habits far more effectively than standard lecture formats or alphabetical grades.",
        points: [
          "Primary Outcome: True, non-graded personal capability.",
          "Secondary Outcome: Resilience against micro-scams and over-leveraged debt facilities."
        ]
      }
    ]
  },
  {
    id: "hb-role",
    title: "SECTION 2 — Facilitator Role & Mindset",
    subtitle: "Guidelines to guide discussions without giving financial advice or answers",
    sections: [
      {
        heading: "What a Facilitator Does",
        content: "A facilitator coordinates classroom flow, holds the chronological boundaries of the simulation, observes cohort behavior, and challenges student thinking using rigorous, data-driven prompts.",
        points: [
          "Direct student leads to execute their specific domain roles.",
          "Record behavior and consensus indicators for the Principal report."
        ]
      },
      {
        heading: "What a Facilitator Does Not Do",
        content: "You are not a financial advisor, a lecturer, or a savior. You must not tell students which house to choose, which stocks to purchase, or how to avoid crisis co-pays. Let them fail in the simulator so they can succeed in life.",
        points: [
          "Never issue stock tips or market predictions.",
          "Do not interrupt active team arguments to correct numeric errors."
        ]
      },
      {
        heading: "How to Guide Without Giving Answers",
        content: "Use questions as shields. If a student asks how to escape credit interest, reply: 'What specific expense can your team delete from your budget tomorrow to free up repayment cash?'",
        script: "Facilitator Prompt: 'I see your team is running into a severe co-pay debt loop. Risk Lead, which lifestyle selection on your current layout is draining your reserves? Open your workbook and calculate your options.'"
      }
    ]
  },
  {
    id: "hb-overview",
    title: "SECTION 3 — Programme Chronology (90 mins)",
    subtitle: "Exact step-by-step timeline and minute allocations for the APS computer lab",
    sections: [
      {
        heading: "90-Minute Cron Breakdown",
        content: "Strict adherence to the countdown ensures professional classroom focus. Every block must execute on schedule.",
        points: [
          "00:00 - 08:00 (08 Mins): Welcome, team grouping, and role card distribution.",
          "08:00 - 20:00 (12 Mins): Simulation 01 - First Salary Challenge budget construction.",
          "20:00 - 32:00 (12 Mins): Simulation 02 - Life Happens co-pay shock & loan evaluation.",
          "32:00 - 44:00 (12 Mins): Simulation 03 - Scam Detection Lab audits.",
          "44:00 - 58:00 (14 Mins): Simulation 04 - ₹10 Lakh Wealth Creation allocations.",
          "58:00 - 70:00 (12 Mins): Simulation 05 - Young Investor corporate due diligence.",
          "70:00 - 80:00 (10 Mins): Boardroom peer defense presentations.",
          "80:00 - 87:00 (07 Mins): Structured Reflection Circle (the five questions).",
          "87:00 - 90:00 (03 Mins): Certificates and online reporting dispatch."
        ]
      }
    ]
  },
  {
    id: "hb-setup",
    title: "SECTION 4 — Classroom Setup & Pre-flight Checklist",
    subtitle: "Setting up computer laboratory layout and team assignments for 50 students",
    sections: [
      {
        heading: "Physical Lab Organization",
        content: "Organize the lab into 10 distinct team desks. Arrange chairs around central monitors to encourage intense team planning instead of separate work.",
        points: [
          "Cohort Count: 10 teams of exactly 5 students apiece.",
          "Projection Set: Whiteboard must project the Facilitator Dashboard Live Clock."
        ]
      },
      {
        heading: "Pre-Class Technical Calibration Checklist",
        content: "Execute these hard checkpoints 30 minutes before students enter the lab to ensure clean performance:",
        points: [
          "Hard refresh browser (Ctrl + F5) on all 50 student terminals.",
          "Verify the launch URL is loaded and responsive on every screen.",
          "Check that physical student workbooks are distributed on desks.",
          "Confirm the class roster is registered in the Facilitator console."
        ]
      }
    ]
  },
  {
    id: "hb-team",
    title: "SECTION 5 — Dynamic Team Structure",
    subtitle: "Deconstructing functional roles, responsibilities, and decision limits",
    sections: [
      {
        heading: "The Five Core Specialists",
        content: "Each team must select specialist leads to own and veto different areas of the balance sheet:",
        points: [
          "Team Lead: Manages timeline and holds final veto over deadlock decisions.",
          "Strategy Lead: Directs budget rent, mutual funds, and direct stock outlays.",
          "Risk Lead: Controls liquid reserves, emergency thresholds, and gold hedging.",
          "Communication Lead: Handles final rationales and presents boardroom slides.",
          "Reflection Lead: Completes paper workbooks and verifies shared agreements."
        ]
      },
      {
        heading: "Handling Team Deadlocks",
        content: "Use official domain veto limits to resolve heated classroom arguments instantly:",
        points: [
          "Housing debate: Strategy Lead makes the final, unchallengeable call.",
          "Safety limits: Risk Lead has final veto power on insurance and reserve levels.",
          "Timeline delay: Team Lead can overwrite input values to lock in positions before the timer hits zero."
        ]
      }
    ]
  },
  {
    id: "hb-sim1",
    title: "SECTION 6 — Sim 1: First Salary Challenge",
    subtitle: "Teaching zero-based budgeting on a ₹55,000 baseline take-home",
    sections: [
      {
        heading: "Purpose & Outcomes",
        content: "Teaches zero-based budgeting, where every single rupee is strategic. Students learn about trade-offs between comfortable rent options and building initial liquid cash flow.",
        points: [
          "Primary Challenge: Balance comfortable commutes with essential savings.",
          "Budget Error: Unallocated money will block workbook progress."
        ]
      },
      {
        heading: "Facilitator Coaching Prompts & Expected Mistakes",
        content: "Students frequently spend too much on expensive Zone A flats and luxury diets, saving nothing for emergency reserves. Use these prompts to challenge their choices:",
        script: "Facilitator Briefing: 'Graduates, your first salary of ₹55,000 is open. Every single rupee must be assigned on your balance sheets. If you overspend on entertainment or ignore reserves, you will pay the price when life strikes.'"
      }
    ]
  },
  {
    id: "hb-sim2",
    title: "SECTION 7 — Sim 2: Life Happens Crisis",
    subtitle: "Managing a sudden ₹15,000 co-pay shock under compounding debt stress",
    sections: [
      {
        heading: "Appendix Co-Pay Emergency",
        content: "The engine triggers a sudden ₹15,000 appendectomy expense. If a cohort saved less than ₹15,000, they are forced to take a high-interest 24% loan.",
        points: [
          "Over-leveraged teams suffer recurring debt servicing costs.",
          "Students learn the protective value of liquid cash flow buffers."
        ]
      },
      {
        heading: "Managing Financial Crises",
        content: "Guide struggling cohorts to immediately strip out entertainment codes and downgrade diets to pay down debt principal and free up cash flow.",
        script: "Facilitator Script: 'Look at your dashboard. Volatility is rising. Unhedged cohorts are facing expensive debt payments. Restructure your budget, cut out discretionary costs, and pay off that loan before interest compounds!'"
      }
    ]
  },
  {
    id: "hb-sim3",
    title: "SECTION 8 — Sim 3: Scam Detection Lab",
    subtitle: "Forensic audits of social media financial scams using SEBI screeners",
    sections: [
      {
        heading: "Pitch Forensic Analysis",
        content: "Students analyze 3 common online investment scams: daily trading arbitrage, agricultural fractional trusts, and rating tasks fraud.",
        points: [
          "Red Flag 1: High, guaranteed returns on volatile assets.",
          "Red Flag 2: Focus on referral networks rather than products.",
          "Red Flag 3: Unregistered structures without SEBI/RBI compliance certificates."
        ]
      },
      {
        heading: "Auditing Steps",
        content: "Direct teams to use the SEBI screening checks inside their workbook to document compliance and report suspicious actors.",
        script: "Facilitator Script: 'Fraud forensic mode is active. Examine the pitches on your screen. Do not be seduced by complex vocabulary. Find the red flags and submit your formal verdict: Invest, or Report to SEBI!'"
      }
    ]
  },
  {
    id: "hb-sim4",
    title: "SECTION 9 — Sim 4: ₹10 Lakh Wealth Challenge",
    subtitle: "Strategic multi-class asset correlation under rising inflation",
    sections: [
      {
        heading: "Asset Allocation Strategy",
        content: "Students distribute ₹10 Lakhs across five classes: reserves, term health insurance, gold hedges, index funds, and direct equities.",
        points: [
          "Defensive limit: Direct equities are capped at 35% of portfolio value.",
          "Safety floor: Term insurance must hold a minimum allocation of ₹1,00,000.",
          "Inflation hedge: Sovereign Gold protects principal during market corrections."
        ]
      },
      {
        heading: "Diversification Debrief Checks",
        content: "Challenge teams who keep all their wealth in direct stocks or maintain excessive idle cash reserves:",
        script: "Facilitator Script: 'Macro volatility is increasing. Inflation is rising at 6%. If you leave your wealth in idle cash, its purchasing power fades. If you over-invest in equities, a correction will wipe out your savings. Strategy Leads, find the right balance.'"
      }
    ]
  },
  {
    id: "hb-sim5",
    title: "SECTION 10 — Sim 5: Young Investor Challenge",
    subtitle: "7-pillar due diligence of startup offerings to replace hype with data",
    sections: [
      {
        heading: "7-Stage Corporate Assessment",
        content: "Teams analyze 5 startup options using business models, revenue quality, net profits, leverage, competitive moats, market risks, and compliance status.",
        points: [
          "Analyze revenue progression: Is growth steady or highly volatile?",
          "Check runway: Assess current burn rates and cash limits.",
          "Audit competitive moats: Do they possess core patents or custom assets?"
        ]
      },
      {
        heading: "Rejecting Tech Hype",
        content: "Prevent teams of students from investing based on attractive buzzwords (e.g., 'neural nets'). Focus their attention back on underlying balance-sheet and unit economics metrics.",
        script: "Facilitator Script: 'Boardroom leads, startup data is open. Do not invest based on clever marketing or buzzwords. Review their balance sheets, analyze their cash burn rates, and document your stances: Invest, Hold, or Avoid.'"
      }
    ]
  },
  {
    id: "hb-boardroom",
    title: "SECTION 11 — Boardroom peer defenses",
    subtitle: "Rounds for the Communication Lead to present strategies under peer audit",
    sections: [
      {
        heading: "Presentations Coordination",
        content: "Each team's Communication Lead has 3 minutes to present their portfolio and investment stances, followed by 2 minutes of peer questions.",
        points: [
          "No casual summaries or generic statements.",
          "All assertions must be supported by balance-sheet data.",
          "Other groups must ask questions challenging the presenting team's risk coverage."
        ]
      },
      {
        heading: "Cross-Examination Frameworks",
        content: "Guide audience leads to challenge presenting cohorts on their defense structures, emergency reserves, and gold hedges:",
        script: "Facilitator Query: 'Team 4, your direct stock allocations exceed 30%, but you have no gold hedges. Risk Lead, defend your strategy against a sudden market downturn.'"
      }
    ]
  },
  {
    id: "hb-reflection",
    title: "SECTION 12 — Facilitating Reflection Circles",
    subtitle: "Five questions to help students connect sandbox events to real life",
    sections: [
      {
        heading: "The Reflection Checklist",
        content: "Do not let students deliver superficial comments. Guide reflection circles using the five structured prompts:",
        points: [
          "1. What Happened? (Identify the core decision and simulation results.)",
          "2. Why Did It Happen? (Identify budgeting mistakes or risk blindspots.)",
          "3. Does This Happen in Real Life? (Discuss how co-pays and debts compound in families.)",
          "4. What Would You Change? (State how to restructure allocations for safety.)",
          "5. What Will You Do Differently? (Set concrete financial rules for your first salary.)"
        ]
      },
      {
        heading: "Syllabus Example",
        content: "Trace how co-pay co-debt loops inside the simulation map to credit traps in real-world households, reinforcing protective cash saving habits.",
        script: "Facilitator Prompt: 'Reflect on Simulation 2. When that medical co-pay struck, why did some teams collapse into high-interest debt loops while others stayed secure? Think about how this mirrors real family cash emergencies.'"
      }
    ]
  },
  {
    id: "hb-management",
    title: "SECTION 13 — Classroom Management Plans",
    subtitle: "Practical action plans for quiet cohorts, heated debates, and technical lag",
    sections: [
      {
        heading: "Managing Disengaged Teams",
        content: "Assign specific sub-tasks based on student roles to increase participation:",
        points: [
          "Direct the Strategy Lead to take over terminal inputs.",
          "Command the Communication Lead to draft write-ups under Team Lead oversight.",
          "Direct the Risk Lead to verify the reserve levels."
        ]
      },
      {
        heading: "Handling Volatility & Lag",
        content: "When web connections stall, keep the cohort focused. Instruct them to use paper workbooks to analyze and calculate ratios manually."
      }
    ]
  },
  {
    id: "hb-observations",
    title: "SECTION 14 — Faculty Observation Logs",
    subtitle: "Guidelines to capture qualitative metrics across key capability domains",
    sections: [
      {
        heading: "How to Track Performance Indicators",
        content: "Capture behavior indicators instead of taking standard, Alphabet-based test scores during rounds:",
        points: [
          "Communication: Use of logical data to defend decisions.",
          "Collaboration: Team consensus during balance-sheet updates.",
          "Risk Awareness: Proactive hedging and maintaining reserve floors.",
          "Reflection: Depth and quality of workbook logs."
        ]
      }
    ]
  },
  {
    id: "hb-reporting",
    title: "SECTION 15 — Reporting and Growth Summaries",
    subtitle: "Documenting experiential analytics for school principals and parents",
    sections: [
      {
        heading: "Guidance for Parent Reports",
        content: "Share behavioral capability summaries instead of simple grades. Celebrate how students managed risks and balanced budgets under pressure.",
        points: [
          "Avoid simply stating: 'Student got a 75% score.'",
          "Format reports as: 'Student defended their team's cash flows under pressure.'"
        ]
      },
      {
        heading: "Principal Reporting Metrics",
        content: "Provide school administrators with class competency outlines. Highlight how much unhedged debt dropped and scam detection rates improved."
      }
    ]
  },
  {
    id: "hb-certificates",
    title: "SECTION 16 — Capability Certificate System",
    subtitle: "Maintaining non-graded learning incentives using physical recognitions",
    sections: [
      {
        heading: "Recognition Criteria",
        content: "Issue certificates only after checking these three items:",
        points: [
          "Physical workbook worksheets are completed with clear rationales.",
          "Students took an active part in boardroom peer discussions.",
          "Teams completed reflection logs."
        ]
      },
      {
        heading: "Presenting Certificates",
        content: "Hand out certificates, stating that this represents hands-on financial analysis, logic, and capability in life.",
        script: "Facilitator Script: 'This certificate represents completed hours of real portfolio construction and boardroom defense. Carry these capabilities with you to secure your future!'"
      }
    ]
  },
  {
    id: "hb-faq",
    title: "SECTION 17 — Facilitator FAQ System",
    subtitle: "Authoritative answers for standard student, parent, and principal queries",
    sections: [
      {
        heading: "Common Student FAQs",
        content: "Q: 'Why can't we keep extra cash on the ledger unallocated?'\nA: 'Idle cash loses purchasing power to inflation. If you don't assign a duty to every rupee, you will spend it on transient options.'",
        points: [
          "Q: 'Why did our startup stocks drop if sales grew?'",
          "A: 'Growth requires cash flow. High cash burn rates and excessive debt can bankrupt growing businesses.'"
        ]
      },
      {
        heading: "Common Principal FAQs",
        content: "Q: 'How does this align with academic standards?'\nA: 'Directly aligned with national mathematical core competencies and international OECD financial capability outcomes.'"
      }
    ]
  },
  {
    id: "hb-checklists",
    title: "SECTION 18 — Action Checklists",
    subtitle: "Lists for pre-class prep, active simulation coaching, and post-session dispatch",
    sections: [
      {
        heading: "Before Session Controls (60 Mins Prior)",
        content: "Verify computer laboratory hardware and browser settings to ensure a smooth session.",
        points: [
          "Clean cache and load the landing site on all 50 desks.",
          "Open physical Student Workbooks to page 1 on each desk.",
          "Check classroom audio and microphone levels."
        ]
      },
      {
        heading: "Post-Session Tasks (15 Mins After)",
        content: "Clean laboratory, audit student workbooks, generate and hand out printed certificates, and dispatch parent reports."
      }
    ]
  },
  {
    id: "hb-success",
    title: "SECTION 19 — Success Indicators Scorecard",
    subtitle: "Key results indicating a successful session across all stakeholders",
    sections: [
      {
        heading: "Measuring Success",
        content: "A successful session is marked by high engagement and data-driven analysis from students.",
        points: [
          "Students: Shift spending from entertainment to repay debt principal.",
          "Facilitator: Restrict lecturing to less than 10% of total classroom time.",
          "Principals: Observe quiet, focused team analysis across the laboratory."
        ]
      }
    ]
  },
  {
    id: "hb-manifesto",
    title: "SECTION 20 — The Facilitator Manifesto",
    subtitle: "Core rules for running experiential simulation classes",
    sections: [
      {
        heading: "Our Core Manifesto",
        content: "The facilitator creates experiences. Students learn through Decision, Consequence, Discussion, Reflection, and Judgment.",
        points: [
          "Do not lecture.",
          "Do not provide direct answers.",
          "Let students suffer simulation failure.",
          "The goal is not perfect metrics; it is better critical thinking."
        ]
      }
    ]
  }
];

// FOUNDER OPERATOR MANUAL (17 SECTIONS)
export const FOUNDER_OPERATOR_MANUAL: ResourceTopic[] = [
  {
    id: "fm-intro",
    title: "SECTION 1 — What is REYOU Education?",
    subtitle: "Core purpose, value proposition, and problems solved",
    sections: [
      {
        heading: "A True Experiential Learning Engine",
        content: "REYOU Education is an institutional-grade experiential simulation environment, not a gaming playground or trivia quiz app. We put high school students inside active, realistic decision rooms to manage real financial consequences.",
        points: [
          "Problem: General school curricula teach theoretical equations that students forget, or speculative stock trading that resembles gambling.",
          "Schools: Purchase REYOU because it builds and verifies actual protective and analytical capabilities under pressure.",
          "Students: Love the professional adult environment and role-playing boardroom dynamics.",
          "Parents: Appreciate the real household budgeting and fraud-compliance skills developed.",
          "Principals: Approve the seamless lab mapping, non-graded scoring, and parent reporting formats."
        ]
      }
    ]
  },
  {
    id: "fm-map",
    title: "SECTION 2 — The Complete System Map",
    subtitle: "Visual hierarchy and page purposes",
    sections: [
      {
        heading: "Visual Page Hierarchy",
        content: "Every page in the REYOU system has a clean role and target audience within our serious academic blueprint:",
        points: [
          "Home Page: The primary landing and registration page for incoming institutions and parents.",
          "Programmes Page: Outlines active syllabuses from basic cash controls to startup equity analysis.",
          "Simulation Preview: Allows teachers and principals to preview active screens without logins.",
          "Student Hub: The collaborative workspace where team leads log entries and verify ratios.",
          "Simulation Lab: Accesses active simulation screens with sliders and database profiles.",
          "Facilitator Console: Monitors classroom clocks, student debt trends, and logs behavioral observations.",
          "Growth Reports: Displays non-graded qualitative capability indices.",
          "Certification Hub: Generates and issues official capability plaques."
        ]
      }
    ]
  },
  {
    id: "fm-student",
    title: "SECTION 3 — The Complete Student Journey",
    subtitle: "Step-by-step from lab entry to team defense and graduation",
    sections: [
      {
        heading: "The 10-Step Student Path",
        content: "Every student cohort moves systematically through this progression during a REYOU class:",
        points: [
          "1. Enter Computer Laboratory: Students gather and sit in 5 tables of exactly 10 members.",
          "2. Pick Lead Cards: Cohorts self-assign role cards specifying unique tactical vetoes.",
          "3. Simulation 1: Rebalance a ₹55k take-home salary on the budget ledger.",
          "4. Simulation 2: Absorb sudden medical copay shocks and manage high-interest debt cycles.",
          "5. Simulation 3: Audit online investment pitches using compliance checklists.",
          "6. Simulation 4: Diversify ₹10 Lakhs of pooled wealth under inflation limits (35% equity cap).",
          "7. Simulation 5: Formulate Invest/Avoid stances across 5 startups using 7 key pillars.",
          "8. Boardroom Presentation: Deliver a 3-minute pitch followed by 2 minutes of peer cross-examination.",
          "9. Reflection Circle: Complete a five-question debrief session around the whiteboard.",
          "10. Certificate Graduation: Receive non-graded capability plaques verifying operations."
        ]
      }
    ]
  },
  {
    id: "fm-facilitator",
    title: "SECTION 4 — The Complete Facilitator Journey",
    subtitle: "Responsibilities before, during, and after class operations",
    sections: [
      {
        heading: "Coaching without Direct Lecturing",
        content: "A facilitator is the orchestrator of timing and debate. Here is their routine:",
        points: [
          "Before Class: Verify internet speed, clear terminal caches, layout workbooks and cards.",
          "During Class: Launch countdown, monitor student debt, and log behavioral observations in real-time.",
          "After Class: Finalize capability assessments on the console and export summaries for school records."
        ]
      }
    ]
  },
  {
    id: "fm-principal",
    title: "SECTION 5 — The Complete Principal Journey",
    subtitle: "How administrators evaluate student progress and institutional value",
    sections: [
      {
        heading: "Verifiable Behavioral Metrics",
        content: "Principals bypass grades, looking at group capability indicators to justify program success:",
        points: [
          "Class Capability Index: Percentage of students reaching 'Distinguished' analytical performance.",
          "Debt Control Rate: Verification of classroom cohorts minimizing high-interest debt traps.",
          "Scam Avoidance Performance: Forensic audit accuracy checking SEBI or business license rules."
        ]
      }
    ]
  },
  {
    id: "fm-pilot",
    title: "SECTION 6 — The Complete APS Pilot Journey",
    subtitle: "Minute-by-minute computer laboratory delivery schedule",
    sections: [
      {
        heading: "Operational Timing Blueprint",
        content: "The 90-minute APS classroom template runs on strict timing parameters:",
        points: [
          "00:00 - 08:00 (08 Mins): Orientation, group framing, and role distribution.",
          "08:00 - 20:00 (12 Mins): Sim 1 - First Salary Budget ledger calculations.",
          "20:00 - 32:00 (12 Mins): Sim 2 - Life Happens crisis copay triggers and debt loops.",
          "32:00 - 44:00 (12 Mins): Sim 3 - Scam Detection forensic checklists and compliance audits.",
          "44:00 - 58:00 (14 Mins) : Sim 4 - ₹10 Lakh multi-class portfolio allocation under inflation.",
          "58:00 - 70:00 (12 Mins): Sim 5 - Young Investor startup assessments and stance determinations.",
          "70:00 - 80:00 (10 Mins): Round 5 - Boardroom defenses and peer cross-examinations.",
          "80:00 - 87:00 (07 Mins): Facilitated Team Reflection Circles (the 5 core debrief prompts).",
          "87:00 - 90:00 (03 Mins): Issuing non-graded certificates and logging final dispatches."
        ]
      }
    ]
  },
  {
    id: "fm-simlab",
    title: "SECTION 7 — Simulation Lab Explained",
    subtitle: "Purpose, student decisions, mistakes, and real-world connections of Sim 1-5",
    sections: [
      {
        heading: "Sim 1 & Sim 2 (Budget Controls vs Shock Events)",
        content: "Sim 1 focuses on zero-based allocation on ₹55k income. Sim 2 fires a sudden ₹15k appendix surgery, hitting safety reserves.",
        points: [
          "Expected Mistake: Spending all income on expensive flats, leaving zero liquid reserves.",
          "Coaching prompt: 'If an emergency happens tomorrow, how will your table cover the deductible?'",
          "Real-World Link: Securing personal cash buffers to bypass compounding credit loops."
        ]
      },
      {
        heading: "Sim 3, Sim 4 & Sim 5 (Scams, Portfolios, and Due Diligence)",
        content: "Sim 3 audits fake pitches. Sim 4 manages ₹10 Lakh asset diversification. Sim 5 evaluates corporate records.",
        points: [
          "Expected Mistake: Buying hype on coins/startups without checking licenses or runways.",
          "Coaching prompt: 'Show me the licensing. Is this SEBI compliant?'",
          "Real-World Link: Investing based on verified economic performance rather than internet marketing."
        ]
      }
    ]
  },
  {
    id: "fm-studenthub",
    title: "SECTION 8 — Student Hub Explained",
    subtitle: "Role-based specialist duties and software constraints",
    sections: [
      {
        heading: "Team Lead (The Coordinator)",
        content: "Holds overall timeline vetoes and handles executive overrides."
      },
      {
        heading: "Strategy Lead (The Allocator)",
        content: "Drives asset parameters, stock sliders, and startup due diligence."
      },
      {
        heading: "Risk Lead (The Capital Defender)",
        content: "Guards reserves, health insurance levels, and gold hedges."
      },
      {
        heading: "Communication Lead (The Presenter)",
        content: "Owns slide structures and delivers oral defenses."
      },
      {
        heading: "Reflection Lead (The Auditing Officer)",
        content: "Audits written rationals matching digital ledger movements."
      }
    ]
  },
  {
    id: "fm-console",
    title: "SECTION 9 — Facilitator Console Explained",
    subtitle: "Operational guide to command modules visible to the instructor",
    sections: [
      {
        heading: "Pilot Command Center & Logger",
        content: "Monitors active timers, locking student screens during presentations.",
        points: [
          "Observation Notes: Text inputs to log collaborative behaviors.",
          "Simulation Insights: Real-time graphs showing team cash and debt metrics.",
          "Delivery Assets: Print-ready workbooks, rules, and certificates."
        ]
      }
    ]
  },
  {
    id: "fm-reporting",
    title: "SECTION 10 — Reporting System Explained",
    subtitle: "Designing parent and principal feedback channels",
    sections: [
      {
        heading: "Behavioral Progress Logging",
        content: "REYOU completely replaces standard marks, communicating capability progress:",
        points: [
          "Developing Band: Low cash cushions, emotional defenses, and speculative choices.",
          "Proficient Band: Satisfactory reserve levels, core diligence, and clear defenses.",
          "Distinguished Band: Strong cash and gold hedges, full due diligence, and analytical answers."
        ]
      }
    ]
  },
  {
    id: "fm-workbook",
    title: "SECTION 11 — Workbook Explained",
    subtitle: "Physical worksheets and checking procedures",
    sections: [
      {
        heading: "Ensuring Written Alignment",
        content: "The physical student workbook is the core mathematical anchor. Facilitators should verify that student groups do not change sliders on computer screens before logging written rationales."
      }
    ]
  },
  {
    id: "fm-handbook",
    title: "SECTION 12 — Facilitator Handbook Explained",
    subtitle: "Comprehensive 20-section operations companion",
    sections: [
      {
        heading: "Syllabus Compliance Standards",
        content: "Contains operational SOPs, transition scripts, crisis tips, and standard FAQs.",
        points: [
          "Onboarding: Allows schools to deploy non-specialist teachers with clean instructional scripts."
        ]
      }
    ]
  },
  {
    id: "fm-rulebook",
    title: "SECTION 13 — Young Investor Competition Rulebook Explained",
    subtitle: "Tournament guidelines and award certifications",
    sections: [
      {
        heading: "Channeling Energy Into Analytical Rigor",
        content: "Governs formal tournament days, enforcing a strict 35% equity cap to prevent reckless speculation.",
        points: [
          "Defenses: 3-minute oral presentations and 2-minute audience questions.",
          "Honors: Five non-graded awards recognizing analytical rigor and capital defense."
        ]
      }
    ]
  },
  {
    id: "fm-completeness",
    title: "SECTION 14 — What is Actually Complete?",
    subtitle: "Transparent readiness scorecard",
    sections: [
      {
        heading: "100% Deployed Assets",
        content: "The entire digital platform, simulations 1–5, the parent report system, student workbooks, facilitator manuals, and competition rulebooks are fully functional and ready for classroom use."
      }
    ]
  },
  {
    id: "fm-deployment",
    title: "SECTION 15 — How a New School Deploys REYOU",
    subtitle: "The 6-Step school activation pipeline",
    sections: [
      {
        heading: "Institutional Delivery Path",
        content: "Onboarding school clients effectively follows these structured stages:",
        points: [
          "1. School Inquiry: Sharing general program details.",
          "2. Principal Meeting: Presenting physical workbooks and report layouts to secure buy-in.",
          "3. Laboratory Tech-Audit: Verifying terminal caching and connectivity.",
          "4. Facilitator Training: Reviewing handbook prompts and scripts.",
          "5. Classroom Session: Active running of the 90-minute boardroom challenge.",
          "6. Certificates & Dispatch: Generating team plaques and parent capability summaries."
        ]
      }
    ]
  },
  {
    id: "fm-quickstart",
    title: "SECTION 16 — Founder Quick Start Guide",
    subtitle: "Kush's pre-flight operational instructions for tomorrow's pilot",
    sections: [
      {
        heading: "Pre-Class Checklist",
        content: "When walk in the door at APS, complete these steps instantly:",
        points: [
          "1. Boot up all 50 student screens and open the Student Hub.",
          "2. Place printed workbooks and role cards on desks.",
          "3. Launch the Facilitator Console on the classroom projector.",
          "4. Launch the clock, announce the boardroom guidelines, and start Simulation 1."
        ]
      }
    ]
  },
  {
    id: "fm-onepage",
    title: "SECTION 17 — REYOU Education in One Page",
    subtitle: "The ultimate short elevator summary",
    sections: [
      {
        heading: "REYOU in Retentis",
        content: "REYOU Education is an premium financial learning simulation platform that converts standard theoretical lectures into realistic, data-driven decision rooms. We protect and build practical financial protection and investment capacity in high school leaving cohorts.",
        points: [
          "Philosophy: Evidence-based investing, systematic due diligence, and risk deterrence.",
          "Output: Active budgets, scam audits, multi-class portfolios, and courtroom defenses.",
          "Recognition: Peer capability certificates verified by qualitative evaluations."
        ]
      }
    ]
  }
];



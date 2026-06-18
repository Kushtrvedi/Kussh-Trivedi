import React, { useState, useEffect } from 'react';
import * as XLSX from 'xlsx';
import { Team, Student, StudentRole } from '../types';
import { Sliders, Save, Download, User, Users, Award, Shield, FileText, CheckCircle2, Trash2, Plus, Minus, Filter, MessageSquare, GraduationCap, ChevronRight, BarChart3, Presentation, Play, Pause, RotateCcw, BookOpen, AlertTriangle, Search, UploadCloud, Square, CheckSquare, Trophy, Zap, HelpCircle, Clock, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { STUDENT_WORKBOOKS, FACILITATOR_SOPS, COMPANY_FRAMEWORK, COMPETITION_SYSTEM, COMPLETE_FACILITATOR_HANDBOOK, YOUNG_INVESTOR_COMPETITION_RULEBOOK, FOUNDER_OPERATOR_MANUAL } from '../data/deliveryAssets';
import SimulationInsights from './SimulationInsights';
import ProjectorView from './ProjectorView';

interface FacilitatorDashboardProps {
  teams: Team[];
  activeTeamId: string;
  onChangeActiveTeam: (id: string) => void;
  onUpdateTeam: (updatedTeam: Team) => void;
  onUpdateAllTeams?: (teams: Team[]) => void;
  sessionStarted: boolean;
  onStartSession: (destTab?: string) => void;
  onResetSession: () => void;
  escalationLevel: 'Normal' | 'Urgent' | 'Critical';
  onChangeEscalationLevel: (level: 'Normal' | 'Urgent' | 'Critical') => void;
  isLocked: boolean;
  onToggleLock: () => void;
}

export interface Observation {
  id: string;
  teamId: string;
  teamName: string;
  studentId: string;
  studentName: string;
  studentRole: StudentRole;
  activityId: string;
  category: 'Communication' | 'Decision Quality' | 'Collaboration' | 'Leadership' | 'Reflection';
  subcategory: string;
  text: string;
  timestamp: string;
}

const CATEGORY_SUBCATEGORIES: Record<string, string[]> = {
  'Communication': ['Clear Thinking', 'Verbal Confidence', 'Defense Ability'],
  'Leadership': ['Initiative', 'Ownership', 'Accountability'],
  'Collaboration': ['Team Support', 'Listening', 'Inclusion'],
  'Decision Quality': ['Reasoning', 'Logic', 'Risk Evaluation'],
  'Reflection': ['Self Awareness', 'Learning Agility', 'Adaptability'],
};

const TEACHER_SCRIPT_STAGES = [
  {
    title: "ACT 1: THE ARRIVAL",
    timeRange: "00:00 - 05:00",
    visualCue: "Display on projector: 'Today you will live a financial life.' Do NOT discuss financial literacy, define terms, or teach theory. Focus strictly on group assignment.",
    talkingPoints: [
      "Welcome, future leaders! Look at the board: 'Today you will live a financial life.' We are not learning standard definitions today.",
      "You are immediately becoming responsible for someone else's life.",
      "In your teams, you will be assigned a dynamic Role (like Wealth Strategist or Risk Auditor) and a very specific Life Profile. You might be a First Salary Graduate or family breadwinner.",
      "Get together, secure your workspace, and step into their shoes!"
    ],
    simpleAnalogy: "Entering a simulation is like climbing into a state-of-the-art flight simulator. You don't read a 500-page textbook on aerodynamics first; you sit in the cockpit, grab the controls, and feel what it's like to fly!",
    checklist: [
      "Ensure all student teams have registered and assigned distinct functional Roles.",
      "Ensure students read their assigned Life Profiles and empathize with their character's situation.",
      "Avoid introducing any financial terms or theoretical definitions at this stage."
    ],
    emotion: "Curiosity",
    goldenRules: {
      goal: "Form a unified student team and accept your character's life profile.",
      constraint: "No solo action; roles must be divided cleanly across team members.",
      hiddenRisk: "Initial team mismatch or uneven distribution of workload.",
      decision: "Assigning optimal strategic roles for the team simulation journey.",
      consequence: "Roles dictate future communication and verification tasks.",
      newInfo: "Character bio, starting balance, and specific family overheads.",
      teamDebate: "Who is best suited to pilot risk audits vs lead boardroom defenses?",
      reflection: "Why is taking responsibility for a fictional family eye-opening?"
    }
  },
  {
    title: "ACT 2: YOUR LIFE BEGINS",
    timeRange: "05:00 - 15:00",
    visualCue: "Project the Student Workbooks and pilot metrics. Highlight Monthly Income, Family Situation, Goals, and the 'Hidden Risk' seal.",
    talkingPoints: [
      "Fantastic. You now have ₹55,000 in monthly salary. Your goal seems straightforward: move into your first independent apartment.",
      "But listen carefully: every life has constraints and hidden risks. Some are visible on your screen, others are hidden deep in your system ledger.",
      "You must make Decision 1. Where will you live? How much will you save? Will you buy a new premium smartphone, or will you support your retired parents first?",
      "Lock in your initial answers. No feedback will be displayed yet. Feel secure in your choice, but think ahead."
    ],
    simpleAnalogy: "When you pack your school bag in the morning, if you stuff it with heavy toys first, you won't have room for your actual notebooks. You must prioritize what keeps you afloat!",
    checklist: [
      "Check that teams are locking decisions inside their workbook panels.",
      "Observe if teams are keeping family support at zero or contributing actively.",
      "Help students read their distinct target goal card (e.g. rent own flat)."
    ],
    emotion: "Confidence",
    goldenRules: {
      goal: "Allocate the ₹55,000 monthly income to achieve character-specific aspirations.",
      constraint: "Total budget allocations must equate to exactly 100%.",
      hiddenRisk: "Unexpected financial overheads attached to parent index and premium liabilities.",
      decision: "Determine savings rate vs discretionary spending vs parental support.",
      consequence: "High spending leaves minimal buffers for upcoming unexpected life twists.",
      newInfo: "Precise breakdown of rent, utility estimates, and character needs.",
      teamDebate: "Is a premium smartphone more important than supporting retired family member budgets?",
      reflection: "How did it feel to compromise your personal aspirations to keep your budget balanced?"
    }
  },
  {
    title: "ACT 3: LIFE HAPPENS",
    timeRange: "15:00 - 25:00",
    visualCue: "Trigger Simulation 2 from the central control deck. Watch students gasp as random emergency events hijack their screens.",
    talkingPoints: [
      "CRASH! Life just knocked on your doors. An emergency medical bill for your family, an educational loan repayment trigger, or a completely broken laptop screen demands ₹3,000 immediately.",
      "Suddenly, those decisions you made under Act 2 are staring right back at you. If you saved zero, how will you pay for this?",
      "Students who chose high-risk spending will now realize that actions have direct, instant consequences.",
      "Let's see how your team adapts to this unexpected shock."
    ],
    simpleAnalogy: "If you walk out into a rainstorm without an umbrella, you get soaked. Savings are your financial umbrella; they keep you dry when the weather turns bad on a random Tuesday!",
    checklist: [
      "Walk around to spot teams that did not build a cash cushion during Act 2.",
      "Listen to students realize that high cellular bills left them highly vulnerable.",
      "Check if students are documenting their emergency survival strategies."
    ],
    emotion: "Surprise",
    goldenRules: {
      goal: "Survive a sudden, unpredicted ₹3,000 cash deficit emergency.",
      constraint: "Must pay immediately or take a high-rate credit line.",
      hiddenRisk: "Depleting entire reserves leaves future rounds highly vulnerable to compound debt.",
      decision: "Liquidate savings, reduce discretionary allocations, or initiate high-risk borrowing.",
      consequence: "Taking high-interest loans immediately reduces next month's disposable income.",
      newInfo: "Emergency diagnostic notification details and actual cash deficit totals.",
      teamDebate: "Should we borrow money from sketchy sources or compromise on our lifestyle goal?",
      reflection: "Why do most people ignore emergencies until they are already happening?"
    }
  },
  {
    title: "ACT 4: THE PRESSURE ROUND",
    timeRange: "25:00 - 35:00",
    visualCue: "Start the 3-minute strict countdown timer. Trigger the high-pressure system crisis card (e.g. Identity Theft or Job Loss).",
    talkingPoints: [
      "ATTENTION! The countdown has started. You have exactly 3 minutes—no extensions, no second chances.",
      "A massive risk card has entered your dashboard: bank fraud has swept your balance, or immediate job loss has cut your source of income.",
      "You must debate intensely with your group. Work together as a unified cooperative brain. You need a resolution before the clock strikes zero or suffer system default!",
      "Go, go, go!"
    ],
    simpleAnalogy: "Think of a leak on a sailboat. You can't start a 30-minute debate about who bought the boat. You grab a bucket, patch the hole, and row together status-post-haste!",
    checklist: [
      "Enforce the absolute 3-minute strict countdown without giving any extensions.",
      "Check that teams are actively talking, raising voices in healthy debate.",
      "Ensure the President is steering the group toward a consensus resolution."
    ],
    emotion: "Pressure",
    goldenRules: {
      goal: "Resolve systemic cash/asset crisis within a strict 3-minute countdown.",
      constraint: "Time limit cannot be extended; system defaults if unresolved.",
      hiddenRisk: "Panic-induced decision making leading to suboptimal long-term outcomes.",
      decision: "Pool group resources, slash survival costs to absolute shelter minimums.",
      consequence: "Deep cutbacks resolve the crisis but impact overall team comfort scores.",
      newInfo: "Urgent crisis brief with exact liability figures and timing guidelines.",
      teamDebate: "Which premium subscriptions or comforts can we sacrifice first to avoid total default?",
      reflection: "How did the ticking clock change how your team negotiated with each other?"
    }
  },
  {
    title: "ACT 5: THE TRAP",
    timeRange: "35:00 - 43:00",
    visualCue: "Launch Simulation 3: Scam Defense Audits. Monitor student dashboard screens for unsolicited fraudulent scheme popups.",
    talkingPoints: [
      "A notification is buzzing on everyone's screen. An influencer account is saying: 'Join this secret wealth channel, get ₹12,000 overnight with zero risk!'",
      "It sounds like magic, but is it a trap? The Risk Auditor is now in control.",
      "You must choose: Accept the scheme? Spend time investigating? Or reject it instantly?",
      "Choose wisely. A mistake here could compromise your entire team's database security."
    ],
    simpleAnalogy: "A delicious smelling cake is sitting right inside a cage in the forest. It look amazing, but if you look closer, there's a heavy steel door waiting to drop. We must inspect the lock!",
    checklist: [
      "Ensure the Risk Auditor runs diagnostic domain audits on the suspicious link.",
      "Remind students that high-return claims are almost always accompanied by hidden traps.",
      "Observe if students are clicking 'Accept' out of greed without verifying data."
    ],
    emotion: "Doubt",
    goldenRules: {
      goal: "Safeguard team wealth reserves against targeted fraudulent modern scams.",
      constraint: "Limited verification data creates high informational ambiguity.",
      hiddenRisk: "Phishing scripts may drain current savings or locked ledger balances.",
      decision: "Accept the high-yield invite, run expensive system security audits, or reject.",
      consequence: "Accepting traps compromises security scores; verifying builds defensive agility.",
      newInfo: "Suspicious website domains, fake testimonials, and SEBI alert logs.",
      teamDebate: "Is it worth risking our cooperative assets for a chance of fast financial glory?",
      reflection: "Why are scams designed to target our feelings of being rushed or left behind?"
    }
  },
  {
    title: "ACT 6: THE OPPORTUNITY",
    timeRange: "43:00 - 51:00",
    visualCue: "Display the Capital Allocation board. Let students choose from Mutual Funds, Skill Courses, Side Businesses, or Gold.",
    talkingPoints: [
      "Now that you've survived the trap, a genuine investment window opens! This is where compounding turns into a superpower.",
      "Do you buy stable Gold bricks, buy into Mutual Funds, invest in an advanced Skill Course, or set up a small Side Business?",
      "Every choice has different risks and potential returns. How will you allocate your capital to thrive?",
      "Remember, you must defend your choice in front of the classroom soon."
    ],
    simpleAnalogy: "An investment is like a seed. A gold coin is like a stone—it never grows. But a skill or index fund is like a seed you plant, water, and watch grow into a huge leafy tree!",
    checklist: [
      "Check if students calculate potential returns or choose based on intuition.",
      "Support groups looking to diversify across gold, skill courses, and funds.",
      "Prompt the Wealth Strategist to check the team's balance before allocating."
    ],
    emotion: "Ambition",
    goldenRules: {
      goal: "Allocate accumulated team capital to maximize long-term compound growth.",
      constraint: "Capital reserves are limited; high-yield options carry higher volatility risks.",
      hiddenRisk: "Choosing volatile assets without emergency backing can wipe you out in down cycles.",
      decision: "Determine ratio of low-risk fixed bonds vs high-growth skill development investments.",
      consequence: "Builds a long-term yield curve that reflects directly on the final legacy portfolio.",
      newInfo: "Past performance indicators, interest rates, and skill multipliers.",
      teamDebate: "Should we play it safe with bonds or take a calculated risk on our own business?",
      reflection: "What is the difference between blindly gambling and taking a carefully calculated risk?"
    }
  },
  {
    title: "ACT 7: THE BOARDROOM",
    timeRange: "51:00 - 61:00",
    visualCue: "Display the Classroom Competitions Leaderboard. Invite each team's Communication Lead to step forward.",
    talkingPoints: [
      "Welcome to the Boardroom. It is time for accountability.",
      "Every team will send their Communication Lead to the center stage. Other teams will challenge your decisions.",
      "Why did you spend so much on a smartphone? Why did you keep parent support high at the expense of savings? Why did you trust that influencer investment scheme?",
      "Defend your decisions with facts, logic, and confidence! There is no teacher judgment—only student peer defense."
    ],
    simpleAnalogy: "Being in the Boardroom is like defending your team's game strategy in front of the sports analysts. You must explain why you passed, ran, or kicked the ball!",
    checklist: [
      "Encourage respectful but tough questions from peer teams.",
      "Ensure the Communication Lead uses logic and data to justify choices.",
      "Observe student body language, verbal confidence, and presentation skills."
    ],
    emotion: "Accountability",
    goldenRules: {
      goal: "Defend team strategic choices and secure a high consensus ratio ranking.",
      constraint: "Must answer objective critical questions with zero facilitator intervention.",
      hiddenRisk: "Inability to justify choices leads to a drop in peer confidence scores.",
      decision: "Present structured arguments, acknowledge missteps, and outline lessons learned.",
      consequence: "Successful defense boosts the team's verified leadership and communication index.",
      newInfo: "Peer ratings, critique points, and comparative performance indicators.",
      teamDebate: "How can we structure our response to show our recovery plan was calculated?",
      reflection: "How does having to explain your choices in public change how you make them in private?"
    }
  },
  {
    title: "ACT 8: THE REVEAL",
    timeRange: "61:05 - 66:00",
    visualCue: "Reveal the final Decision Quality, Risk Mitigation, Scam Awareness, and Leadership competency scores.",
    talkingPoints: [
      "The results are in! The system has processed all your choices, defense ratios, and response protocols.",
      "Look at where your character started and look at where you stand now.",
      "You will see exactly how your decision-making, scam resilience, and team collaboration fared under pressure.",
      "Let's celebrate the growth occurred in just 60 minutes!"
    ],
    simpleAnalogy: "Looking at your final stats is like checking a health report after a long physical race. It highlights exactly which muscles are strong and which ones need more training!",
    checklist: [
      "Guide students to view the comparative score progress chart.",
      "Highlight groups that improved significantly from Act 3 to Act 6.",
      "Celebrate all students as active practitioners of financial stewardship."
    ],
    emotion: "Reflection",
    goldenRules: {
      goal: "Evaluate overall growth, diagnostic metrics, and teamwork performance.",
      constraint: "Scores are objective and unalterable, generated directly from session actions.",
      hiddenRisk: "Misinterpreting a lower score as failure rather than a rich feedback roadmap.",
      decision: "Acknowledge behavioral blind spots (e.g. being too passive or overly greedy).",
      consequence: "Establishes a solid baseline for future real-world personal assets.",
      newInfo: "Comprehensive mathematical breakdown of decision quality and resilience vector metrics.",
      teamDebate: "What was our single biggest breakthrough decision vs our costliest blind spot?",
      reflection: "Where in your real life are you making decisions based on short-term comfort?"
    }
  },
  {
    title: "ACT 9: THE LEGACY",
    timeRange: "66:00 - 70:00",
    visualCue: "Display the active Report subtab. Show printable student, parent, and principal portfolio copies.",
    talkingPoints: [
      "You have built a real, verifiable legacy today.",
      "The system has generated your comprehensive Capability Portfolio. This isn't a typical exam grade.",
      "It is a credential detailing your real-world team contribution, financial risk awareness, and leadership skills aligned to global OECD guidelines.",
      "Keep this safely! Your parents will receive a detailed summary, and the school principal will see your collective strategic achievements.",
      "Congratulations, certified REYOU financial stewards!"
    ],
    simpleAnalogy: "A typical test shows what you can repeat from memory; a Capability Portfolio shows what you can actually DO in a storm. It is your passport to real-life captaincy!",
    checklist: [
      "Activate the Report engine and display sample Student and Parent documents.",
      "Explain the significance of the digital verification hash to the students.",
      "Advise students to discuss their portfolio reports with their families tonight."
    ],
    emotion: "Pride",
    goldenRules: {
      goal: "Secure the official REYOU Certificate of Financial Stewardship and multi-user report assets.",
      constraint: "Portfolios require verified simulation code logs to maintain absolute authenticity.",
      hiddenRisk: "Leaking personal ledger keys or forgetting to share reflection outcomes with guardians.",
      decision: "Commit portfolio logs to the digital directory index for long-term secure reference.",
      consequence: "Generates high credibility with educators, parents, and administrative boards.",
      newInfo: "Exportable Microsoft Excel databases, PDF certificate layout views, and OECD microcredentials.",
      teamDebate: "How can we apply our new risk audit and savings habits to our physical school lives?",
      reflection: "What is the ultimate legacy of taking control of your financial destiny today?"
    }
  }
];

const DEFAULT_OBSERVATIONS: Observation[] = [
  {
    id: 'obs-1',
    teamId: 'team-0',
    teamName: 'Team Alpha Pioneers',
    studentId: 'student-0-0',
    studentName: 'Aarav Mehta',
    studentRole: 'Team Lead',
    activityId: 'First Salary Challenge',
    category: 'Leadership',
    subcategory: 'Initiative',
    text: 'Aarav successfully spearheaded the allocation session, balancing the needs of high transport expenses with a strategic 15% allocation into liquid reserves.',
    timestamp: '2026-06-02 10:15 AM'
  },
  {
    id: 'obs-2',
    teamId: 'team-1',
    teamName: 'Team Blue Horizons',
    studentId: 'student-1-1',
    studentName: 'Sneha Reddy',
    studentRole: 'Strategy Lead',
    category: 'Decision Quality',
    subcategory: 'Logic',
    activityId: 'Young Investor Challenge',
    text: 'Sneha identified the mathematical underpinnings of the KwikHeal logistics capital profile, presenting a clear argument to avoid direct high speculative exposures.',
    timestamp: '2026-06-02 11:30 AM'
  },
  {
    id: 'obs-3',
    teamId: 'team-2',
    teamName: 'Team Crimson Analysts',
    studentId: 'student-2-5',
    studentName: 'Tanvi Hegde',
    studentRole: 'Communication Lead',
    category: 'Communication',
    subcategory: 'Defense Ability',
    activityId: 'Scam Detection Lab',
    text: 'Tanvi articulated a stellar, comprehensive defense of the team\'s scam reporting mechanism, citing unregistered advisory regulatory SEBI directives on Telegram.',
    timestamp: '2026-06-02 12:45 PM'
  },
  {
    id: 'obs-4',
    teamId: 'team-0',
    teamName: 'Team Alpha Pioneers',
    studentId: 'student-0-3',
    studentName: 'Diya Nair',
    studentRole: 'Reflection Lead',
    category: 'Reflection',
    subcategory: 'Adaptability',
    activityId: 'Life Happens',
    text: 'Diya led the debrief after the Appendix Emergency event, identifying that the initial low emergency allocation was a significant systemic vulnerability.',
    timestamp: '2026-06-02 02:10 PM'
  }
];

const TIMER_STAGES = [
  { name: 'Stage 1: Briefing', defaultMin: 5, color: '#C5A059', subtitle: 'Students acquire simulation files and review role rosters.' },
  { name: 'Stage 2: Team Discussion', defaultMin: 10, color: '#1E3A8A', subtitle: 'Intense micro-debates on salary allocations or investigative red flags.' },
  { name: 'Stage 3: Decision Lock', defaultMin: 5, color: '#8B5CF6', subtitle: 'Commit ledger sheets and financial stance selections.' },
  { name: 'Stage 4: Consequence Event', defaultMin: 5, color: '#EF4444', subtitle: 'Sudden crisis shocks or market crashes trigger outcomes.' },
  { name: 'Stage 5: Defense Round', defaultMin: 10, color: '#F59E0B', subtitle: 'Present evidence-based justifications to the classroom.' },
  { name: 'Stage 6: Reflection', defaultMin: 5, color: '#10B981', subtitle: 'Submit substantial writeups reflecting on outcomes.' },
  { name: 'Stage 7: Facilitator Debrief', defaultMin: 5, color: '#4B5563', subtitle: 'Formal review on credit costs, compounding traps, and takeaways.' }
];

const ESCALATION_DETAILS = {
  Normal: {
    title: 'Baseline Standard State',
    desc: 'Perfect for initial onboarding and standard pace simulation.',
    timerEffect: 'Standard Duration (4 mins/round)',
    riskLevel: 'Low (0% additional stress penalties)',
    shocks: 'Predictable baseline events and normal business cycles.',
    colorClass: 'text-emerald-500'
  },
  Urgent: {
    title: 'Accelerated Market Shift',
    desc: 'Simulates a sudden, high-pressure shift in economic pacing.',
    timerEffect: '15% Speedup (3.4 mins/round)',
    riskLevel: 'Moderate (Active pressure & tight deadlines)',
    shocks: 'Frequent system notifications and active interest rate adjustments.',
    colorClass: 'text-amber-500'
  },
  Critical: {
    title: 'Severe Liquidity Crisis',
    desc: 'A full-scale emergency shock drill to test extreme compliance.',
    timerEffect: '35% Acceleration (2.6 mins/round)',
    riskLevel: 'Maximum (Highly Volatile / Survival-Critical)',
    shocks: '28% interest rates on unhedged debts & sudden economic shocks.',
    colorClass: 'text-red-500'
  }
};

const STAGE_PLAYBOOKS = [
  {
    goals: "Establish cohort alignment, define core parameters, and kick off team role rosters.",
    prompts: [
      "Project the simulation guidelines and visual rules on the main projector.",
      "Introduce the baseline ₹60,000 monthly income and cost parameters to the cohort.",
      "Ensure Strategy Leads have opened their team ledger sheets and financial files."
    ],
    sayAsk: "Why are we choosing a Strategy Lead for our teams? What roles or strengths make someone an exceptional manager of a shared budget under real-world pressure?",
    sayAvoid: "Do not let students start doing individual math calculations in their own private bubble without choosing team positions first.",
    whatToSay: "Let's align as a company first: every team must select their Strategy Lead right now and open their ledger!"
  },
  {
    goals: "Promote intensive debate on interest risk, compound debt trap exposure, and emergency safety limits.",
    prompts: [
      "Walk around to inspect team spreadsheets and verify active leadership role responsibilities.",
      "Check how teams are modeling unhedged personal debt loans vs high-interest traps.",
      "Instruct Team Leads to begin compiling the collective Month 1 allocation strategy."
    ],
    sayAsk: "What is the true cost of unhedged debt if life throws an emergency medical crisis at your family tomorrow?",
    sayAvoid: "Avoid advising teams to just select the absolute cheapest rental option simply to accumulate cash in month one without checking utility bills.",
    whatToSay: "Analyze the interest rate: before choosing the cheapest option, calculate your unhedged debt trap risk!"
  },
  {
    goals: "Complete final compliance checks and lock down cohort spreadsheet allocations under time constraints.",
    prompts: [
      "Formally warn the classroom: 'Decisions lock in 2 minutes!'",
      "Monitor the Cross-Cohort Live Overview Grid for pending submissions.",
      "Click the Locking mechanism to freeze inputs and finalize student budgets."
    ],
    sayAsk: "Who can stand up and mathematically defend their team's emergency cushion right now? Is your cash barrier solid?",
    sayAvoid: "Avoid telling struggling students that the decision locks are just simulations and that their balances do not matter.",
    whatToSay: "Lockdown in progress: double check your emergency cushion is above ₹5,000, then lock your team's budget!"
  },
  {
    goals: "Activate stress events (e.g., Medical Emergencies or Systemic Scams) and evaluate systemic impacts.",
    prompts: [
      "Trigger the chosen Life Happens crisis event on the live dashboard.",
      "Ensure teams evaluate cash flow implications of the ₹20,000 unhedged hospital deduction.",
      "Explain the high expense of compound interest on unpaid emergency credit cards."
    ],
    sayAsk: "Which teams have enough immediate cash reserves to pay this emergency bill without sliding into unhedged debt?",
    sayAvoid: "Avoid trivializing the stress by handing out easy credit loans or backing out the crisis for teams that failed to build a buffer.",
    whatToSay: "Emergency alert triggered: how will your team deploy liquid reserves to absorb this ₹20,000 medical crisis?"
  },
  {
    goals: "Engage candidate leaders in public evidence-based defenses of their financial reasoning.",
    prompts: [
      "Invite lower-scoring teams' Communication Leads to defend gold/hedging strategies first.",
      "Record live student performance/observational praise using the Live Observation tab.",
      "Evaluate analytical thinking, response speed, and defense logic under pressure."
    ],
    sayAsk: "Why did your team flag that high-yield investment scheme? Show me the specific SEBI regulatory parameters you checked!",
    sayAvoid: "Do not accept simple guesses on stock purchases based solely on historical charts without analyzing debt-to-equity leverage ratios.",
    whatToSay: "Regulatory verification: Communication Leads, present your SEBI caution guidelines check and defend your holdings!"
  },
  {
    goals: "Anchor visual milestones with descriptive self-evaluation essays and performance reviews.",
    prompts: [
      "Ensure every candidate loads the Individual Workbook reflection page.",
      "Guide reflections toward behavioral biases like present-bias and FOMO.",
      "Confirm students have properly submitted their final reflection text logs."
    ],
    sayAsk: "How did emotional behaviors like FOMO or present-bias skew your risk decisions during the market fluctuation rounds?",
    sayAvoid: "Do not let candidates submit single-word answers like 'good' or 'hard' to bypass the cognitive self-evaluation requirement.",
    whatToSay: "Self-evaluation check: open your workbook and write down your behavioral bias reflections on FOMO and present-bias!"
  },
  {
    goals: "Deliver academic summaries on credit costs, protective cushions, and dispatch certification achievements.",
    prompts: [
      "Synthesize key learning outcomes: leverage limits, insurance safety nets, and inflation counters.",
      "Acknowledge the top-performing teams and resilient leadership choices.",
      "Keep encouraging students or parents to download official digital certificates of achievement."
    ],
    sayAsk: "What is the single hardest boundary you will draw next time you handle real credit lines or unhedged bank offers?",
    sayAvoid: "Do not dismiss the classroom session without instructing students to export and print their official achievement certificates.",
    whatToSay: "Session wrap-up: review your cohort's performance metrics, then prompt everyone to download their Digital Certificates!"
  }
];

const STAGE_OBSERVATION_CHECKLIST = [
  {
    indicators: [
      "Active team assignments and balanced role distribution in Grade 12 roster.",
      "Explicit division of tasks between Strategy, Risk, and Communication leads.",
      "Alignment on initial balance sheet baseline objectives."
    ]
  },
  {
    indicators: [
      "Lively active debates on prioritizing fixed liabilities vs discretionary fun.",
      "Identification of interest traps and unhedged loan costs in month-one models.",
      "Analytical consensus built through spreadsheet scenario tracking."
    ]
  },
  {
    indicators: [
      "Verification of emergency reserves exceeding target safety thresholds (₹5,000).",
      "Strategic distribution of savings assets into automated micro-savings.",
      "Successful time-boxed locks of team budget spreadsheets."
    ]
  },
  {
    indicators: [
      "Adaptability during the sudden medical crisis shock of life happens events.",
      "Critical stress analysis of high compound credit card interest rates.",
      "Immediate collaborative restructuring of Month 2 expenditure lines."
    ]
  },
  {
    indicators: [
      "Identification of fraudulent high-yield Telegram promises based on SEBI caution lists.",
      "Rigorous solvency auditing of business pitches and competitive moats.",
      "Evidence-backed defenses of selected asset hedges (Gold vs Equity indexing)."
    ]
  },
  {
    indicators: [
      "Meaningful descriptive essays documenting behavioral biases (FOMO, present-bias).",
      "Honest self-assessment of emotional pitfalls under pressure conditions.",
      "Formulation of personal life-conforming financial habits."
    ]
  },
  {
    indicators: [
      "Classroom integration of key leverage guidelines and protection limits.",
      "Peer-wide recognition of the most resilient team decisions.",
      "Successful generation and export of school-branded digital credentials."
    ]
  }
];

export default function FacilitatorDashboard({
  teams,
  activeTeamId,
  onChangeActiveTeam,
  onUpdateTeam,
  onUpdateAllTeams,
  sessionStarted,
  onStartSession,
  onResetSession,
  escalationLevel,
  onChangeEscalationLevel,
  isLocked,
  onToggleLock
}: FacilitatorDashboardProps) {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  const [showProjector, setShowProjector] = useState(false);
  
  // Dashboard Tabs
  const [activeSubTab, setActiveSubTab] = useState<'console' | 'roster' | 'observations' | 'reports' | 'assets' | 'insights'>('console');

  // Curriculums / Assets Module State
  const [selectedAssetModule, setSelectedAssetModule] = useState<'workbooks' | 'sops' | 'framework' | 'competition' | 'handbook' | 'manual'>('workbooks');

  // Observations State
  const [observations, setObservations] = useState<Observation[]>(() => {
    const saved = localStorage.getItem('reyou_classroom_observations');
    return saved ? JSON.parse(saved) : DEFAULT_OBSERVATIONS;
  });

  // Save observations to localStorage
  useEffect(() => {
    localStorage.setItem('reyou_classroom_observations', JSON.stringify(observations));
  }, [observations]);

  // Classroom Timer Engine state
  const [timerActiveStageIndex, setTimerActiveStageIndex] = useState<number>(() => {
    const saved = localStorage.getItem('reyou_timer_stage');
    return saved ? parseInt(saved) : 0;
  });
  const [autoAdvance, setAutoAdvance] = useState<boolean>(() => {
    const saved = localStorage.getItem('reyou_timer_autoadvance');
    return saved ? saved === 'true' : true;
  });
  const [timerExtensionSeconds, setTimerExtensionSeconds] = useState<number>(0);
  const [timerIsRunning, setTimerIsRunning] = useState<boolean>(() => {
    const savedRunning = localStorage.getItem('reyou_timer_running');
    return savedRunning === 'true';
  });
  const [timerSecondsLeft, setTimerSecondsLeft] = useState<number>(() => {
    const savedRunning = localStorage.getItem('reyou_timer_running') === 'true';
    const expireTsStr = localStorage.getItem('reyou_timer_expire_ts');
    
    if (savedRunning && expireTsStr) {
      const expireTs = parseInt(expireTsStr);
      const now = Date.now();
      const diffMs = expireTs - now;
      if (diffMs > 0) {
        return Math.round(diffMs / 1000);
      } else {
        return 0;
      }
    }
    
    const savedSecs = localStorage.getItem('reyou_timer_seconds');
    return savedSecs ? parseInt(savedSecs) : TIMER_STAGES[0].defaultMin * 60;
  });

  // SOP checklists interactive state
  const [completedSOPs, setCompletedSOPs] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('reyou_completed_sops');
    return saved ? JSON.parse(saved) : {};
  });

  // Companion playbook checkboxes interactive state
  const [companionCompleted, setCompanionCompleted] = useState<Record<string, boolean>>(() => {
    const saved = localStorage.getItem('reyou_companion_completed');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('reyou_companion_completed', JSON.stringify(companionCompleted));
  }, [companionCompleted]);

  // Iframe printing notice state
  const [printIframeMessage, setPrintIframeMessage] = useState<string | null>(null);

  // Gamified Leaderboard State
  const [showLeaderboard, setShowLeaderboard] = useState<boolean>(false);
  const [showAllLeaderboard, setShowAllLeaderboard] = useState<boolean>(false);
  const [leaderboardSearch, setLeaderboardSearch] = useState<string>('');
  const [leaderboardRoleFilter, setLeaderboardRoleFilter] = useState<string>('all');
  const [leaderboardSortKey, setLeaderboardSortKey] = useState<'overall' | 'participation' | 'confidence' | 'engagement'>('overall');

  // Principal Theatre Mode State
  const [theatreModeStep, setTheatreModeStep] = useState<number | null>(null);
  const [countProgress, setCountProgress] = useState<number>(0);
  const [theatreActiveStudentId, setTheatreActiveStudentId] = useState<string>('');
  const [activeTimelineStep, setActiveTimelineStep] = useState<number>(1);

  // 'Teacher Mode' Step-by-Step Delivery Script Overlay States
  const [showTeacherScript, setShowTeacherScript] = useState<boolean>(false);
  const [scriptCurrentStage, setScriptCurrentStage] = useState<number>(0);

  // Animated numbers effect for snapshot screen in Principal Theatre Mode
  useEffect(() => {
    if (theatreModeStep === 1) {
      setCountProgress(0);
      const start = Date.now();
      const duration = 2500; // Complete precision over 2.5 seconds

      const timer = setInterval(() => {
        const timePassed = Date.now() - start;
        let progress = timePassed / duration;
        if (progress >= 1) {
          progress = 1;
          clearInterval(timer);
        }
        setCountProgress(progress);
      }, 30);

      return () => clearInterval(timer);
    }
  }, [theatreModeStep]);

  // Client-Side APS Roster Import & Management State variables
  const [rosterPasteValue, setRosterPasteValue] = useState<string>('');
  const [rosterImportStatus, setRosterImportStatus] = useState<string | null>(null);
  const [rosterSearchText, setRosterSearchText] = useState<string>('');
  const [teamSearchQuery, setTeamSearchQuery] = useState<string>('');
  const [hoveredLevel, setHoveredLevel] = useState<'Normal' | 'Urgent' | 'Critical' | null>(null);
  const [rosterPage, setRosterPage] = useState<number>(1);
  const [targetStudentsPerTeam, setTargetStudentsPerTeam] = useState<number>(5);
  const [isDraggingExcel, setIsDraggingExcel] = useState<boolean>(false);
  const [editingStudentId, setEditingStudentId] = useState<string | null>(null);
  const [editStudentName, setEditStudentName] = useState<string>('');
  const [editStudentEmail, setEditStudentEmail] = useState<string>('');
  const [editParentEmail, setEditParentEmail] = useState<string>('');
  const [editStudentClass, setEditStudentClass] = useState<string>('');
  const [editStudentSection, setEditStudentSection] = useState<string>('');

  const downloadSampleExcel = () => {
    const wsData = [
      ["Student Name", "Roll Number", "Student Email", "Parent Email (Optional)", "Class", "Section"],
      ["Aarav Mehta", "APS001", "aarav@school.edu", "parent.aarav@gmail.com", "Grade 12", "A"],
      ["Ananya Iyer", "APS002", "ananya@school.edu", "parent.ananya@gmail.com", "Grade 12", "A"],
      ["Ishaan Sharma", "APS003", "ishaan@school.edu", "parent.ishaan@gmail.com", "Grade 12", "A"],
      ["Meera Rao", "APS004", "meera@school.edu", "parent.meera@gmail.com", "Grade 12", "A"],
      ["Kabir Patel", "APS005", "kabir@school.edu", "parent.kabir@gmail.com", "Grade 12", "A"],
      ["Riya Sen", "APS006", "riya@school.edu", "parent.riya@gmail.com", "Grade 12", "B"],
      ["Aditya Joshi", "APS007", "aditya@school.edu", "", "Grade 12", "B"],
      ["Diya Nair", "APS008", "diya@school.edu", "parent.diya@gmail.com", "Grade 12", "B"],
      ["Aryan Gupta", "APS009", "aryan@school.edu", "", "Grade 12", "B"],
      ["Sanah Verma", "APS010", "sanah@school.edu", "parent.sanah@gmail.com", "Grade 12", "B"]
    ];
    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.aoa_to_sheet(wsData);
    XLSX.utils.book_append_sheet(wb, ws, "APS Roster");
    XLSX.writeFile(wb, "REYOU_APS_Cohorts_Template.xlsx");
  };

  const createTeamsAndAllocateDynamic = (studentList: {
    name: string;
    rollNumber: string;
    studentEmail?: string;
    parentEmail?: string;
    studentClass?: string;
    studentSection?: string;
  }[]) => {
    const targetSize = targetStudentsPerTeam;
    const numTeams = Math.max(1, Math.ceil(studentList.length / targetSize));
    
    const TEAM_IDENTITIES = [
      { name: 'Team Alpha', id: 'team-0' },
      { name: 'Team Beta', id: 'team-1' },
      { name: 'Team Gamma', id: 'team-2' },
      { name: 'Team Delta', id: 'team-3' },
      { name: 'Team Epsilon', id: 'team-4' },
      { name: 'Team Zeta', id: 'team-5' },
      { name: 'Team Eta', id: 'team-6' },
      { name: 'Team Theta', id: 'team-7' },
      { name: 'Team Iota', id: 'team-8' },
      { name: 'Team Kappa', id: 'team-9' },
      { name: 'Team Lambda', id: 'team-10' },
      { name: 'Team Mu', id: 'team-11' },
      { name: 'Team Nu', id: 'team-12' },
      { name: 'Team Xi', id: 'team-13' },
      { name: 'Team Omicron', id: 'team-14' },
      { name: 'Team Pi', id: 'team-15' },
      { name: 'Team Rho', id: 'team-16' },
      { name: 'Team Sigma', id: 'team-17' },
      { name: 'Team Tau', id: 'team-18' },
      { name: 'Team Upsilon', id: 'team-19' },
      { name: 'Team Phi', id: 'team-20' },
      { name: 'Team Chi', id: 'team-21' },
      { name: 'Team Psi', id: 'team-22' },
      { name: 'Team Omega', id: 'team-23' }
    ];

    const newTeams: Team[] = [];

    for (let tIdx = 0; tIdx < numTeams; tIdx++) {
      const teamId = `team-dyn-${tIdx}-${Date.now()}`;
      const identity = TEAM_IDENTITIES[tIdx % TEAM_IDENTITIES.length];
      const teamName = tIdx < TEAM_IDENTITIES.length ? identity.name : `Team Sentinel ${tIdx + 1}`;
      
      newTeams.push({
        id: teamId,
        name: teamName,
        students: [],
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
          sim1: { budgetPlan: '', savingsDecision: '', emergencyDecision: '', rDifficult: '', rSurprised: '', rChange: '' },
          sim2: { crisisResponse: '', revisedBudget: '', recoveryPlan: '', rOverlooked: '', rAdapt: '' },
          sim3: { scamEval: '', redFlags: [], riskNotes: '', rIdentify: '', rMiss: '' },
          sim4: { allocationNotes: '', diversificationAnalysis: '', riskNotes: '', rChoice: '', rWrong: '' },
          sim5: { companyAnalysisNotes: '', investmentReasoning: '', portfolioDefenseNotes: '', rInvest: '', rAvoid: '', rMatter: '' }
        }
      });
    }

    studentList.forEach((s, sIndex) => {
      const teamIdx = Math.min(numTeams - 1, Math.floor(sIndex / targetSize));
      const targetTeam = newTeams[teamIdx];
      
      const roles: StudentRole[] = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];
      const role = roles[targetTeam.students.length % roles.length];
      
      const emailName = s.name.toLowerCase().replace(/\s+/g, '');
      const studentEmail = s.studentEmail || `${emailName}@school.edu`;
      const parentEmail = s.parentEmail || `parent.${emailName}@gmail.com`;
      const studentClass = s.studentClass || 'Grade 12';
      const studentSection = s.studentSection || 'A';

      targetTeam.students.push({
        id: `student-dyn-${teamIdx}-${targetTeam.students.length}-${Date.now()}-${sIndex}`,
        name: s.name,
        rollNumber: s.rollNumber,
        role: role,
        studentEmail,
        parentEmail,
        studentClass,
        studentSection,
        attendanceStatus: 'Present',
        isLoggedIn: true,
        participationScore: 80 + Math.floor(Math.random() * 16),
        confidenceScore: 70 + Math.floor(Math.random() * 20),
        engagementScore: 75 + Math.floor(Math.random() * 18),
        decisionsMade: 0,
        reflections: []
      });
    });

    if (onUpdateAllTeams) {
      onUpdateAllTeams(newTeams);
      if (newTeams.length > 0) {
        onChangeActiveTeam(newTeams[0].id);
      }
    } else {
      newTeams.forEach(t => onUpdateTeam(t));
    }

    setRosterImportStatus(`Successfully onboarded and dynamically balanced ${studentList.length} students across ${numTeams} new teams with 5 core role mappings.`);
    setTimeout(() => setRosterImportStatus(null), 10005);
    setRosterPage(1);
  };

  const handleExcelUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processExcelFile(file);
    }
  };

  const processExcelFile = (file: File) => {
    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        
        const rows = XLSX.utils.sheet_to_json(ws, { header: 1 }) as any[][];
        if (!rows || rows.length <= 1) {
          alert("The uploaded Excel file has no rows or is empty.");
          return;
        }

        const headers = rows[0].map(h => String(h).trim().toLowerCase());
        let nameIdx = headers.findIndex(h => h.includes('name') || h.includes('student'));
        let rollIdx = headers.findIndex(h => h.includes('roll') || h.includes('number') || h.includes('id') || h.includes('code'));
        let emailIdx = headers.findIndex(h => h.includes('student email') || h.includes('student_email') || h.includes('email'));
        let parentEmailIdx = headers.findIndex(h => h.includes('parent') || h.includes('parent_email') || h.includes('guardian'));
        let classIdx = headers.findIndex(h => h.includes('class') || h.includes('grade'));
        let sectionIdx = headers.findIndex(h => h.includes('section'));

        if (nameIdx === -1) nameIdx = 0;
        if (rollIdx === -1) rollIdx = 1;

        const studentList: {
          name: string;
          rollNumber: string;
          studentEmail?: string;
          parentEmail?: string;
          studentClass?: string;
          studentSection?: string;
        }[] = [];
        let rollInc = 1;

        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          if (!row || row.length === 0) continue;
          
          const rawName = row[nameIdx];
          if (!rawName) continue;
          
          const name = String(rawName).trim();
          if (!name) continue;

          let roll = row[rollIdx] ? String(row[rollIdx]).trim() : '';
          if (!roll) {
            roll = `APS${String(rollInc).padStart(3, '0')}`;
          }
          rollInc++;

          const studentEmail = emailIdx !== -1 && row[emailIdx] ? String(row[emailIdx]).trim() : undefined;
          const parentEmail = parentEmailIdx !== -1 && row[parentEmailIdx] ? String(row[parentEmailIdx]).trim() : undefined;
          const studentClass = classIdx !== -1 && row[classIdx] ? String(row[classIdx]).trim() : undefined;
          const studentSection = sectionIdx !== -1 && row[sectionIdx] ? String(row[sectionIdx]).trim() : undefined;

          studentList.push({
            name,
            rollNumber: roll,
            studentEmail,
            parentEmail,
            studentClass,
            studentSection
          });
        }

        if (studentList.length === 0) {
          alert("Could not parse any valid student records. Please ensure there is a Name and Roll Number column.");
          return;
        }

        createTeamsAndAllocateDynamic(studentList);
      } catch (err) {
        console.error("Error processing Excel uploader", err);
        alert("An error occurred while parsing the Excel file. Please assert Excel formatting matches standard column schemas.");
      }
    };
    reader.readAsBinaryString(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingExcel(true);
  };

  const handleDragLeave = () => {
    setIsDraggingExcel(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDraggingExcel(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const ext = file.name.split('.').pop()?.toLowerCase();
      if (ext === 'xlsx' || ext === 'xls' || ext === 'csv') {
        processExcelFile(file);
      } else {
        alert("Institutional format mismatch: Please drop a compliant Excel (.xlsx, .xls) or CSV file.");
      }
    }
  };

  // Core 50-Student Seed Data representing chronological school grades
  const APS_MOCK_50_STUDENTS_RAW = [
    { name: 'Aarav Mehta', rollNumber: 'APS001' },
    { name: 'Ananya Iyer', rollNumber: 'APS002' },
    { name: 'Ishaan Sharma', rollNumber: 'APS003' },
    { name: 'Meera Rao', rollNumber: 'APS004' },
    { name: 'Kabir Patel', rollNumber: 'APS005' },
    { name: 'Riya Sen', rollNumber: 'APS006' },
    { name: 'Aditya Joshi', rollNumber: 'APS007' },
    { name: 'Diya Nair', rollNumber: 'APS008' },
    { name: 'Aryan Gupta', rollNumber: 'APS009' },
    { name: 'Sanah Verma', rollNumber: 'APS010' },
    { name: 'Vihaan Kulkarni', rollNumber: 'APS011' },
    { name: 'Sneha Reddy', rollNumber: 'APS012' },
    { name: 'Dhruv Singhal', rollNumber: 'APS013' },
    { name: 'Tara Deshpande', rollNumber: 'APS014' },
    { name: 'Arjun Saxena', rollNumber: 'APS015' },
    { name: 'Rohan Bhatia', rollNumber: 'APS016' },
    { name: 'Mira Bannerjee', rollNumber: 'APS017' },
    { name: 'Siddharth Roy', rollNumber: 'APS018' },
    { name: 'Zara Zaidi', rollNumber: 'APS019' },
    { name: 'Nikhil Saxena', rollNumber: 'APS020' },
    { name: 'Devansh Trivedi', rollNumber: 'APS021' },
    { name: 'Kriti Menon', rollNumber: 'APS022' },
    { name: 'Yash Gaikwad', rollNumber: 'APS023' },
    { name: 'Shreya Ghoshal', rollNumber: 'APS024' },
    { name: 'Sanjay Nair', rollNumber: 'APS025' },
    { name: 'Tanvi Hegde', rollNumber: 'APS026' },
    { name: 'Raghav Goel', rollNumber: 'APS027' },
    { name: 'Pooja Hegde', rollNumber: 'APS028' },
    { name: 'Pranav Mishra', rollNumber: 'APS029' },
    { name: 'Avani Dixit', rollNumber: 'APS030' },
    { name: 'Vivaan Chandra', rollNumber: 'APS031' },
    { name: 'Alia Bhattacharya', rollNumber: 'APS032' },
    { name: 'Karan Johar', rollNumber: 'APS033' },
    { name: 'Nisha Pillai', rollNumber: 'APS034' },
    { name: 'Rishabh Shetty', rollNumber: 'APS035' },
    { name: 'Sia Kapoor', rollNumber: 'APS036' },
    { name: 'Varun Dhawan', rollNumber: 'APS037' },
    { name: 'Nehal Jain', rollNumber: 'APS038' },
    { name: 'Akash Das', rollNumber: 'APS039' },
    { name: 'Gayatri Iyer', rollNumber: 'APS040' },
    { name: 'Rudra Pratap', rollNumber: 'APS041' },
    { name: 'Simran Kaur', rollNumber: 'APS042' },
    { name: 'Gurpreet Singh', rollNumber: 'APS043' },
    { name: 'Amrita Pritam', rollNumber: 'APS044' },
    { name: 'Harsh Vardhan', rollNumber: 'APS045' },
    { name: 'Jaspreet Kaur', rollNumber: 'APS046' },
    { name: 'Manpreet Cheema', rollNumber: 'APS047' },
    { name: 'Navjot Singh', rollNumber: 'APS048' },
    { name: 'Kiran Bedi', rollNumber: 'APS049' },
    { name: 'Kuldeep Yadav', rollNumber: 'APS050' }
  ];

  const APS_MOCK_50_STUDENTS = APS_MOCK_50_STUDENTS_RAW.map(s => {
    const emailName = s.name.toLowerCase().replace(/\s+/g, '');
    return {
      name: s.name,
      rollNumber: s.rollNumber,
      studentEmail: `${emailName}@school.edu`,
      parentEmail: `parent.${emailName}@gmail.com`,
      studentClass: 'Grade 12',
      studentSection: 'A'
    };
  });

  const chunkAndOnboardStudents = (studentList: {
    name: string;
    rollNumber: string;
    studentEmail?: string;
    parentEmail?: string;
    studentClass?: string;
    studentSection?: string;
  }[]) => {
    const numTeams = teams.length;
    const limitPerTeam = Math.ceil(studentList.length / numTeams);
    const updatedTeams = teams.map((team, tIdx) => {
      const teamStudents = studentList.slice(tIdx * limitPerTeam, (tIdx + 1) * limitPerTeam);
      
      const mappedStudents = teamStudents.map((s, sIndex) => {
        const roles: StudentRole[] = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];
        const role = roles[sIndex % roles.length];
        const emailName = s.name.toLowerCase().replace(/\s+/g, '');
        const studentEmail = s.studentEmail || `${emailName}@school.edu`;
        const parentEmail = s.parentEmail || `parent.${emailName}@gmail.com`;
        const studentClass = s.studentClass || 'Grade 12';
        const studentSection = s.studentSection || 'A';

        return {
          id: `student-${tIdx}-${sIndex}-${Date.now()}`,
          name: s.name,
          rollNumber: s.rollNumber,
          role: role as any,
          studentEmail,
          parentEmail,
          studentClass,
          studentSection,
          attendanceStatus: 'Absent' as const,
          isLoggedIn: false,
          participationScore: 80 + Math.floor(Math.random() * 16),
          confidenceScore: 70 + Math.floor(Math.random() * 20),
          engagementScore: 75 + Math.floor(Math.random() * 18),
          decisionsMade: 0,
          reflections: []
        };
      });
      
      return {
        ...team,
        students: mappedStudents
      };
    });
    
    updatedTeams.forEach(t => onUpdateTeam(t));
    setRosterImportStatus(`Successfully onboarded & auto-allocated ${studentList.length} candidates. Leadership roles rotated beautifully.`);
    setTimeout(() => setRosterImportStatus(null), 8000);
    setRosterPage(1);
  };

  const handleRawRosterOnboard = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rosterPasteValue.trim()) {
      alert("Please enter CSV values first, or select 'Batch Onboard' below.");
      return;
    }
    
    const lines = rosterPasteValue.split('\n');
    const parsed: { name: string; rollNumber: string }[] = [];
    let rollInc = 1;

    lines.forEach(line => {
      const trimmed = line.trim();
      if (!trimmed || trimmed.toLowerCase().startsWith('name\t') || trimmed.toLowerCase().startsWith('name,')) return;

      const parts = trimmed.split(/[\t,]+/);
      let name = parts[0]?.trim();
      let roll = parts[1]?.trim();

      if (name) {
        if (!roll) {
          roll = `APS${String(rollInc).padStart(3, '0')}`;
          rollInc++;
        }
        parsed.push({ name, rollNumber: roll });
      }
    });

    if (parsed.length === 0) {
      alert("No valid students matched the delimiter parser.");
      return;
    }

    createTeamsAndAllocateDynamic(parsed);
    setRosterPasteValue('');
  };

  const updateStudentAttribute = (teamId: string, studentId: string, updates: Partial<Student>) => {
    const parentTeam = teams.find(t => t.id === teamId);
    if (!parentTeam) return;

    const updatedStudents = parentTeam.students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          ...updates
        };
      }
      return s;
    });

    onUpdateTeam({
      ...parentTeam,
      students: updatedStudents
    });
  };

  const transferStudentTeam = (studentId: string, oldTeamId: string, newTeamId: string) => {
    const oldTeam = teams.find(t => t.id === oldTeamId);
    const newTeam = teams.find(t => t.id === newTeamId);
    if (!oldTeam || !newTeam) return;

    const studentToMove = oldTeam.students.find(s => s.id === studentId);
    if (!studentToMove) return;

    // Remove from old team
    const updatedOldStudents = oldTeam.students.filter(s => s.id !== studentId);
    onUpdateTeam({
      ...oldTeam,
      students: updatedOldStudents
    });

    // Append to new team
    const updatedNewStudents = [...newTeam.students, {
      ...studentToMove,
      role: studentToMove.role
    }];
    onUpdateTeam({
      ...newTeam,
      students: updatedNewStudents
    });
  };

  // Save SOP & Timer states
  useEffect(() => {
    localStorage.setItem('reyou_completed_sops', JSON.stringify(completedSOPs));
  }, [completedSOPs]);

  useEffect(() => {
    localStorage.setItem('reyou_timer_stage', timerActiveStageIndex.toString());
  }, [timerActiveStageIndex]);

  useEffect(() => {
    localStorage.setItem('reyou_timer_autoadvance', autoAdvance.toString());
  }, [autoAdvance]);

  // Catch up loop on mount for offline timer calculations
  useEffect(() => {
    const savedRunning = localStorage.getItem('reyou_timer_running') === 'true';
    if (!savedRunning) return;

    const expireTsStr = localStorage.getItem('reyou_timer_expire_ts');
    if (!expireTsStr) return;

    const expireTs = parseInt(expireTsStr);
    const now = Date.now();
    const diffSec = Math.round((expireTs - now) / 1000);

    if (diffSec < 0) {
      let currentIdx = timerActiveStageIndex;
      let remainingSecDebt = Math.abs(diffSec);

      if (autoAdvance) {
        while (remainingSecDebt > 0 && currentIdx < TIMER_STAGES.length - 1) {
          currentIdx++;
          const stageDuration = TIMER_STAGES[currentIdx].defaultMin * 60;
          if (remainingSecDebt >= stageDuration) {
            remainingSecDebt -= stageDuration;
          } else {
            const remainingInStage = stageDuration - remainingSecDebt;
            setTimerActiveStageIndex(currentIdx);
            setTimerSecondsLeft(remainingInStage);
            setTimerIsRunning(true);
            localStorage.setItem('reyou_timer_stage', currentIdx.toString());
            localStorage.setItem('reyou_timer_seconds', remainingInStage.toString());
            localStorage.setItem('reyou_timer_expire_ts', (Date.now() + remainingInStage * 1000).toString());
            return;
          }
        }
        setTimerActiveStageIndex(TIMER_STAGES.length - 1);
        setTimerSecondsLeft(0);
        setTimerIsRunning(false);
        localStorage.setItem('reyou_timer_stage', (TIMER_STAGES.length - 1).toString());
        localStorage.setItem('reyou_timer_seconds', '0');
        localStorage.setItem('reyou_timer_running', 'false');
        localStorage.removeItem('reyou_timer_expire_ts');
      } else {
        setTimerSecondsLeft(0);
        setTimerIsRunning(false);
        localStorage.setItem('reyou_timer_seconds', '0');
        localStorage.setItem('reyou_timer_running', 'false');
        localStorage.removeItem('reyou_timer_expire_ts');
      }
    }
  }, []);

  // Timer countdown hook that uses expire timestamp
  useEffect(() => {
    let interval: any = null;
    if (timerIsRunning) {
      interval = setInterval(() => {
        const expireTsStr = localStorage.getItem('reyou_timer_expire_ts');
        if (expireTsStr) {
          const expireTs = parseInt(expireTsStr);
          const now = Date.now();
          const diffSec = Math.round((expireTs - now) / 1000);
          
          if (diffSec <= 0) {
            if (autoAdvance) {
              if (timerActiveStageIndex < TIMER_STAGES.length - 1) {
                const nextIdx = timerActiveStageIndex + 1;
                setTimerActiveStageIndex(nextIdx);
                const nextDur = TIMER_STAGES[nextIdx].defaultMin * 60;
                setTimerSecondsLeft(nextDur);
                setTimerExtensionSeconds(0);
                
                const nextExpire = Date.now() + (nextDur * 1000);
                localStorage.setItem('reyou_timer_expire_ts', nextExpire.toString());
                localStorage.setItem('reyou_timer_stage', nextIdx.toString());
                localStorage.setItem('reyou_timer_seconds', nextDur.toString());
              } else {
                setTimerIsRunning(false);
                setTimerSecondsLeft(0);
                localStorage.setItem('reyou_timer_running', 'false');
                localStorage.removeItem('reyou_timer_expire_ts');
                localStorage.setItem('reyou_timer_seconds', '0');
              }
            } else {
              setTimerIsRunning(false);
              setTimerSecondsLeft(0);
              localStorage.setItem('reyou_timer_running', 'false');
              localStorage.removeItem('reyou_timer_expire_ts');
              localStorage.setItem('reyou_timer_seconds', '0');
            }
          } else {
            setTimerSecondsLeft(diffSec);
            localStorage.setItem('reyou_timer_seconds', diffSec.toString());
          }
        } else {
          setTimerSecondsLeft(prev => {
            if (prev <= 1) {
              if (autoAdvance) {
                if (timerActiveStageIndex < TIMER_STAGES.length - 1) {
                  const nextIdx = timerActiveStageIndex + 1;
                  setTimerActiveStageIndex(nextIdx);
                  setTimerExtensionSeconds(0);
                  const nextDur = TIMER_STAGES[nextIdx].defaultMin * 60;
                  localStorage.setItem('reyou_timer_expire_ts', (Date.now() + nextDur * 1000).toString());
                  return nextDur;
                } else {
                  setTimerIsRunning(false);
                  localStorage.setItem('reyou_timer_running', 'false');
                  return 0;
                }
              } else {
                setTimerIsRunning(false);
                localStorage.setItem('reyou_timer_running', 'false');
                return 0;
              }
            }
            return prev - 1;
          });
        }
      }, 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [timerIsRunning, timerActiveStageIndex, autoAdvance]);

  const startTimer = () => {
    setTimerIsRunning(true);
    localStorage.setItem('reyou_timer_running', 'true');
    localStorage.setItem('reyou_timer_expire_ts', (Date.now() + timerSecondsLeft * 1000).toString());
  };

  const pauseTimer = () => {
    setTimerIsRunning(false);
    localStorage.setItem('reyou_timer_running', 'false');
    localStorage.removeItem('reyou_timer_expire_ts');
    localStorage.setItem('reyou_timer_seconds', timerSecondsLeft.toString());
  };

  const extendTimer = () => {
    setTimerSecondsLeft(prev => {
      const next = prev + 120;
      if (timerIsRunning) {
        localStorage.setItem('reyou_timer_expire_ts', (Date.now() + next * 1000).toString());
      }
      localStorage.setItem('reyou_timer_seconds', next.toString());
      return next;
    });
    setTimerExtensionSeconds(prev => prev + 120);
  };

  const modifyTimerSeconds = (sec: number) => {
    setTimerSecondsLeft(prev => {
      const next = Math.max(0, prev + sec);
      if (timerIsRunning) {
        localStorage.setItem('reyou_timer_expire_ts', (Date.now() + next * 1000).toString());
      }
      localStorage.setItem('reyou_timer_seconds', next.toString());
      return next;
    });
  };

  const advanceTimerStage = () => {
    if (timerActiveStageIndex < TIMER_STAGES.length - 1) {
      const nextIdx = timerActiveStageIndex + 1;
      setTimerActiveStageIndex(nextIdx);
      const nextDur = TIMER_STAGES[nextIdx].defaultMin * 60;
      setTimerSecondsLeft(nextDur);
      setTimerExtensionSeconds(0);
      localStorage.setItem('reyou_timer_stage', nextIdx.toString());
      localStorage.setItem('reyou_timer_seconds', nextDur.toString());
      if (timerIsRunning) {
        localStorage.setItem('reyou_timer_expire_ts', (Date.now() + nextDur * 1000).toString());
      }
    } else {
      setTimerIsRunning(false);
      setTimerSecondsLeft(0);
      localStorage.setItem('reyou_timer_running', 'false');
      localStorage.removeItem('reyou_timer_expire_ts');
      localStorage.setItem('reyou_timer_seconds', '0');
    }
  };

  const setSpecificStage = (idx: number) => {
    setTimerActiveStageIndex(idx);
    const nextDur = TIMER_STAGES[idx].defaultMin * 60;
    setTimerSecondsLeft(nextDur);
    setTimerExtensionSeconds(0);
    localStorage.setItem('reyou_timer_stage', idx.toString());
    localStorage.setItem('reyou_timer_seconds', nextDur.toString());
    if (timerIsRunning) {
      localStorage.setItem('reyou_timer_expire_ts', (Date.now() + nextDur * 1000).toString());
    }
  };

  const formatTimerTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const toggleSOPItem = (id: string) => {
    setCompletedSOPs(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const toggleCompanionCheckbox = (id: string) => {
    setCompanionCompleted(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const injectDemoSimulationProgress = () => {
    handlePrincipalDemoMode();
  };

  const handlePrincipalDemoMode = () => {
    // 1. Generate 10 Teams
    const targetSize = 5;
    const studentList = APS_MOCK_50_STUDENTS;
    const numTeams = Math.ceil(studentList.length / targetSize); // 50 / 5 = 10
    
    const TEAM_IDENTITIES = [
      { name: 'Team Alpha', id: 'team-0' },
      { name: 'Team Beta', id: 'team-1' },
      { name: 'Team Gamma', id: 'team-2' },
      { name: 'Team Delta', id: 'team-3' },
      { name: 'Team Epsilon', id: 'team-4' },
      { name: 'Team Zeta', id: 'team-5' },
      { name: 'Team Eta', id: 'team-6' },
      { name: 'Team Theta', id: 'team-7' },
      { name: 'Team Iota', id: 'team-8' },
      { name: 'Team Kappa', id: 'team-9' }
    ];

    const completedTeams: Team[] = [];

    for (let tIdx = 0; tIdx < numTeams; tIdx++) {
      const teamId = `team-dyn-${tIdx}-${Date.now()}`;
      const identity = TEAM_IDENTITIES[tIdx % TEAM_IDENTITIES.length];
      const teamName = identity.name;

      const salaryAllocations = [
        { housing: 16000, food: 11000, transport: 5000, family: 6000, entertainment: 4000, emergency: 6000, savings: 3000, investments: 1000 },
        { housing: 15000, food: 10000, transport: 6000, family: 5000, entertainment: 3000, emergency: 8000, savings: 4000, investments: 4000 },
        { housing: 17000, food: 12000, transport: 4500, family: 5500, entertainment: 2500, emergency: 7500, savings: 5000, investments: 1000 },
        { housing: 14000, food: 9505, transport: 5495, family: 5000, entertainment: 5000, emergency: 9000, savings: 5000, investments: 2000 },
        { housing: 15500, food: 10500, transport: 5000, family: 5500, entertainment: 3500, emergency: 7000, savings: 4000, investments: 4000 },
        { housing: 16000, food: 11000, transport: 5000, family: 6000, entertainment: 3000, emergency: 8000, savings: 3000, investments: 3000 },
        { housing: 14500, food: 11500, transport: 5500, family: 5000, entertainment: 2500, emergency: 10000, savings: 6000, investments: 5000 },
        { housing: 15000, food: 10500, transport: 5000, family: 6000, entertainment: 4000, emergency: 7000, savings: 4500, investments: 3000 },
        { housing: 16500, food: 11500, transport: 4500, family: 5500, entertainment: 3000, emergency: 8000, savings: 5000, investments: 1000 },
        { housing: 15000, food: 10000, transport: 6000, family: 5000, entertainment: 4000, emergency: 8000, savings: 4000, investments: 3000 }
      ];
      const alloc = salaryAllocations[tIdx % salaryAllocations.length];

      const wealthAllocations = [
        { emergencyFund: 240000, insurance: 160000, gold: 130000, mutualFunds: 290000, stocks: 180000 },
        { emergencyFund: 260000, insurance: 150000, gold: 150000, mutualFunds: 310000, stocks: 130000 },
        { emergencyFund: 200000, insurance: 200000, gold: 180000, mutualFunds: 270000, stocks: 155000 },
        { emergencyFund: 220000, insurance: 180000, gold: 120000, mutualFunds: 330000, stocks: 155000 },
        { emergencyFund: 250000, insurance: 150000, gold: 140000, mutualFunds: 260000, stocks: 200000 },
        { emergencyFund: 230000, insurance: 170000, gold: 160000, mutualFunds: 280000, stocks: 160000 },
        { emergencyFund: 270000, insurance: 130000, gold: 150000, mutualFunds: 300000, stocks: 150000 },
        { emergencyFund: 210000, insurance: 190000, gold: 170000, mutualFunds: 290000, stocks: 140000 },
        { emergencyFund: 240000, insurance: 160000, gold: 140000, mutualFunds: 320000, stocks: 140000 },
        { emergencyFund: 250000, insurance: 150000, gold: 150000, mutualFunds: 250000, stocks: 200000 }
      ];
      const wealth = wealthAllocations[tIdx % wealthAllocations.length];

      const teamStudents: Student[] = [];
      const roles: StudentRole[] = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];

      for (let sIdx = 0; sIdx < targetSize; sIdx++) {
        const studentData = studentList[tIdx * targetSize + sIdx];
        const role = roles[sIdx % roles.length];
        
        teamStudents.push({
          id: `student-dyn-${tIdx}-${sIdx}-${Date.now()}`,
          name: studentData.name,
          rollNumber: studentData.rollNumber,
          role: role,
          studentEmail: studentData.studentEmail,
          parentEmail: studentData.parentEmail,
          studentClass: studentData.studentClass,
          studentSection: studentData.studentSection,
          attendanceStatus: 'Present',
          isLoggedIn: true,
          participationScore: Math.min(100, 85 + (sIdx * 3) + Math.floor(Math.random() * 6)),
          confidenceScore: Math.min(100, 80 + (sIdx * 4) + Math.floor(Math.random() * 8)),
          engagementScore: Math.min(100, 82 + (sIdx * 3) + Math.floor(Math.random() * 7)),
          decisionsMade: 5,
          reflections: [
            { simulationId: 'sim-01', question: 'What was your primary core budgeting philosophy?', answer: 'We balanced our fixed overheads to maintain a safety limit of at least ₹5,000 for transport and medical emergencies.', timestamp: new Date().toISOString() },
            { simulationId: 'sim-02', question: 'How did you handle the unhedged debt stress?', answer: 'We decided to prioritize the emergency cushion and gold holdings so that any sudden medical bills can be paid without taking high-interest personal loans.', timestamp: new Date().toISOString() },
            { simulationId: 'sim-03', question: 'How did you identify the SEBI parameters of the warning database?', answer: 'We scanned for the guaranteed 30-day payout claims which violate standard security patterns and RBI guidelines.', timestamp: new Date().toISOString() },
            { simulationId: 'sim-04', question: 'Why did you select index mutual funds over individual equities?', answer: 'Broad indexing diversifies individual stock bankruptcy risk and provides safe liquid wealth compounding.', timestamp: new Date().toISOString() },
            { simulationId: 'sim-05', question: 'What metrics guided your company selection?', answer: 'We audited quick ratios, operating margins above 15%, and debt-to-equity leverage metrics.', timestamp: new Date().toISOString() }
          ]
        });
      }

      completedTeams.push({
        id: teamId,
        name: teamName,
        students: teamStudents,
        currentSimulationId: 'sim-05',
        crisisHandled: true,
        crisisRefundChoice: tIdx % 2 === 0 ? 'Refund' : 'Keep',
        allocation: alloc,
        wealthAllocation: wealth,
        scamEvaluations: {
          'telegram-fraud': {
            analysis: "High promised daily yields with zero risk are classic Ponzi parameters. Unregistered advisors on Telegram are illegal and SEBI-unregistered.",
            chosenAction: "Report" as any,
            redFlags: ["Assured 5% Returns", "SEBI License Missing", "Encourages recruit-more-members"],
            isCorrect: true
          },
          'guaranteed-doubler': {
            analysis: "Guaranteed doubling of investment in 30 days is mathematically impossible without fraud. Lack of business model transparency is a key indicator.",
            chosenAction: "Report" as any,
            redFlags: ["Double within 30 days", "No physical registered headquarters"],
            isCorrect: true
          },
          'p2p-lending-scam': {
            analysis: "Promotes Peer-to-peer micro-finance but routes funds to offshore accounts. Unrecognized RBI status.",
            chosenAction: "Decline" as any,
            redFlags: ["Unregulated framework", "Offshore bank Routing"],
            isCorrect: true
          }
        },
        businessEvaluations: {
          'b-01': { decision: 'Invest' as any, reasoning: "Strong historical margin expansion (38% YoY) and low capital leverage indices. Excellent competitive moat.", defended: true },
          'b-02': { decision: 'Avoid' as any, reasoning: "Extreme debt burden with interest coverage below 1.2x. High failure risk under normal cash flow strains.", defended: true },
          'b-03': { decision: 'Invest' as any, reasoning: "B2B SaaS model with 92% recurring revenues. Solid balance sheet cushion.", defended: true },
          'b-04': { decision: 'Hold' as any, reasoning: "Valuation is extremely high despite strong growth. Better to monitor next quarter results closely.", defended: true },
          'b-05': { decision: 'Avoid' as any, reasoning: "Shattered regulatory compliance records and heavy dependent client client churn.", defended: true }
        },
        workbook: {
          sim1: {
            budgetPlan: `Allocated ₹${alloc.housing.toLocaleString()} for rent, ₹${alloc.food.toLocaleString()} for healthy nutrition, ₹${alloc.family.toLocaleString()} for family care, and secured a strict ₹${alloc.emergency.toLocaleString()} emergency liquid cap.`,
            savingsDecision: `We automated ₹${alloc.savings.toLocaleString()} directly to personal micro-savings and deposited ₹${alloc.investments.toLocaleString()} into dynamic gold options.`,
            emergencyDecision: `Allocated ₹${alloc.emergency.toLocaleString()} to immediate physical risk protection. Keeps us safe from medical surprises.`,
            rDifficult: "Balancing immediate discretionary spending (dining, subscription models) with core living buffers was emotionally difficult.",
            rSurprised: "We were shocked at how small items (daily coffee runs, premium subscriptions) compound into major monthly leakage.",
            rChange: "We will immediately cut back leisure budgets by 25% to feed the safety emergency envelope."
          },
          sim2: {
            crisisResponse: `Tapped into the emergency envelope of ₹${alloc.emergency.toLocaleString()} to clear hospital medication overheads, preserving core working capital.`,
            revisedBudget: "Reduced clothing and entertainment allocations to ₹0 for Month 2 to replenish emergency cash reserves.",
            recoveryPlan: "Secured secondary student project gigs to earn high-margin freelance earnings to restore balance sheets.",
            rOverlooked: "We totally overlooked physical health events. Severe illness crashes standard living budgets instantly.",
            rAdapt: "Highly adaptive. We shifted team priorities to absolute survival items and froze all non-essential outflows."
          },
          sim3: {
            scamEval: "Recognized a multi-level marketing program. Flagged high-pressure recruitment tactics and SEBI validation failures.",
            redFlags: ["Guaranteed high monthly dividends", "Heavy focus on headhunting friends", "No genuine underlying utility product"],
            riskNotes: "Never deploy research money into schemes offering unregistered guaranteed returns. If it sounds perfect, it is a Ponzi.",
            rIdentify: "We recognized it by checking SEBI's caution advisory database and looking for an actual financial product.",
            rMiss: "In private group chats, the emotional testimonials of friends making quick gains almost clouded our analytical logic."
          },
          sim4: {
            allocationNotes: `Constructed a balanced ₹10 Lakh layout: ₹${wealth.emergencyFund.toLocaleString()} liquid cash, ₹${wealth.insurance.toLocaleString()} health insurance, ₹${wealth.gold.toLocaleString()} gold hedge, ₹${wealth.mutualFunds.toLocaleString()} broad indexing, and ₹${wealth.stocks.toLocaleString()} value stocks.`,
            diversificationAnalysis: "Spanning uncorrelated asset classes (Gold vs. Equity) shields our net worth against sudden localized crashes.",
            riskNotes: "Equity indexing provides capital compounding, whereas gold serves as a non-depreciating inflation counterweight.",
            rChoice: "We favored broad-market mutual funds because they diversify systemic individual company risk.",
            rWrong: "Initially we over-weighted speculative high-beta stocks, risking catastrophic drawdown during interest rate hikes."
          },
          sim5: {
            companyAnalysisNotes: "Conducted a rigorous solvency and cash flow audit on 5 pitch candidates. Inspected quick ratios and operating cash indicators.",
            investmentReasoning: "Selected tech software with 18% operating margins and a debt-to-equity ratio below 0.3. Avoided highly-leveraged retailers.",
            portfolioDefenseNotes: "Defended the allocation based on robust liquid capital cushions, proven product-market fit, and sustainable leverage boundaries.",
            rInvest: "Highly scalable SaaS businesses with low capital expenditures and recurring subscription revenues.",
            rAvoid: "Avoided businesses with massive short-term current liabilities that exceed liquid cash reservoirs.",
            rMatter: "A company's capital structure determines its resilience to survival events. Debt can leverage returns but accelerates bankruptcy crises."
          }
        }
      });
    }

    if (onUpdateAllTeams) {
      onUpdateAllTeams(completedTeams);
      if (completedTeams.length > 0) {
        onChangeActiveTeam(completedTeams[0].id);
      }
    } else {
      completedTeams.forEach(t => onUpdateTeam(t));
    }

    if (!sessionStarted && onStartSession) {
      onStartSession('stay');
    }

    // Pre-select a default exemplar student for the Theatre Mode evidence profile
    setTheatreActiveStudentId('aarav-exemplar');

    // Direct principal to the Report center behind the scenes
    setActiveSubTab('reports');

    // Trigger the Theatre Mode sequence starting at screen 1
    setTheatreModeStep(1);
    setCountProgress(0);

    setSuccessMsg('👑 REYOU EDUCATION: Principal Theatre Mode initiated for walkthrough! Walk through the institutional results, student dossiers, verification indices, and print certificates with absolute reliability.');
    setTimeout(() => setSuccessMsg(null), 10000);
  };

  const triggerSafePrint = () => {
    try {
      window.focus();
      window.print();
    } catch (e) {
      console.error("Browser print block detected:", e);
      setPrintIframeMessage("Printing is restricted inside the preview sandbox. To print/export this document beautifully, click 'Open in New Tab' at the top-right of your builder, then click print!");
      setTimeout(() => setPrintIframeMessage(null), 10000);
    }
  };

  const handleAwardBonusPoints = (studentId: string, category: 'participation' | 'confidence' | 'engagement', amount: number) => {
    const targetTeam = teams.find(t => t.students.some(s => s.id === studentId));
    if (!targetTeam) return;

    const updatedStudents = targetTeam.students.map(s => {
      if (s.id === studentId) {
        if (category === 'participation') {
          return { ...s, participationScore: Math.max(1, Math.min(100, (s.participationScore || 0) + amount)) };
        } else if (category === 'confidence') {
          return { ...s, confidenceScore: Math.max(1, Math.min(100, (s.confidenceScore || 0) + amount)) };
        } else if (category === 'engagement') {
          return { ...s, engagementScore: Math.max(1, Math.min(100, (s.engagementScore || 0) + amount)) };
        }
      }
      return s;
    });

    onUpdateTeam({
      ...targetTeam,
      students: updatedStudents
    });

    const studentName = targetTeam.students.find(s => s.id === studentId)?.name || 'Student';
    setSuccessMsg(`🏆 Live Gamification: Adjusted ${studentName}'s ${category} score by ${amount > 0 ? `+${amount}` : amount} points!`);
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  // Form State for capturing fresh observations
  const [selectedStudentId, setSelectedStudentId] = useState<string>(activeTeam.students[0]?.id || '');
  const [selectedActivity, setSelectedActivity] = useState<string>('First Salary Challenge');
  const [selectedCategory, setSelectedCategory] = useState<'Communication' | 'Decision Quality' | 'Collaboration' | 'Leadership' | 'Reflection'>('Communication');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('Clear Thinking');
  const [observationText, setObservationText] = useState<string>('');
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);

  // Filters for reviewing observations
  const [filterTeamId, setFilterTeamId] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  // Report Generator Selection
  const [reportType, setReportType] = useState<'student' | 'parent' | 'principal' | 'portfolio'>('student');
  const [selectedReportStudentId, setSelectedReportStudentId] = useState<string>(activeTeam.students[0]?.id || '');
  const [selectedReportTeamId, setSelectedReportTeamId] = useState<string>(activeTeamId);

  // Auto-update subcategory when category changes
  useEffect(() => {
    const subs = CATEGORY_SUBCATEGORIES[selectedCategory];
    if (subs && subs.length > 0) {
      setSelectedSubcategory(subs[0]);
    }
  }, [selectedCategory]);

  // Auto-update student selection when team changes
  useEffect(() => {
    if (activeTeam && activeTeam.students.length > 0) {
      setSelectedStudentId(activeTeam.students[0].id);
      setSelectedReportStudentId(activeTeam.students[0].id);
    }
  }, [activeTeamId]);

  const activeCohortPercentage = 100;
  
  const decisionCompleteness = teams.reduce((acc, t) => {
    let completed = 0;
    if (Object.keys(t.scamEvaluations).length > 0) completed++;
    if (Object.keys(t.businessEvaluations).length > 0) completed++;
    if (t.allocation.emergency > 0) completed++;
    return acc + completed;
  }, 0);

  const handleAddObservation = () => {
    if (!observationText.trim()) {
      setValidationError('Observation narrative requires objective descriptive evidence.');
      setTimeout(() => setValidationError(null), 4000);
      return;
    }

    setValidationError(null);
    const targetStudent = activeTeam.students.find(s => s.id === selectedStudentId);
    if (!targetStudent) return;

    const newObs: Observation = {
      id: `obs-${Date.now()}`,
      teamId: activeTeamId,
      teamName: activeTeam.name,
      studentId: selectedStudentId,
      studentName: targetStudent.name,
      studentRole: targetStudent.role,
      activityId: selectedActivity,
      category: selectedCategory,
      subcategory: selectedSubcategory,
      text: observationText,
      timestamp: new Date().toLocaleString()
    };

    setObservations(prev => [newObs, ...prev]);
    setObservationText('');
    setSuccessMsg('Observation captured live without session interruption.');
    setTimeout(() => setSuccessMsg(null), 3000);

    // Boost specific student scores depending on the qualitative competency category
    const updatedStudents = activeTeam.students.map(s => {
      if (s.id === selectedStudentId) {
        let pBoost = 0;
        let cBoost = 0;
        let eBoost = 0;

        switch (selectedCategory) {
          case 'Communication':
            pBoost = 8;
            break;
          case 'Decision Quality':
            cBoost = 8;
            break;
          case 'Collaboration':
            eBoost = 8;
            break;
          case 'Leadership':
            pBoost = 6;
            cBoost = 6;
            break;
          case 'Reflection':
            eBoost = 5;
            cBoost = 5;
            break;
          default:
            pBoost = 4;
        }

        // Attach a dynamic reflection block as well so it attaches to candidate logs
        const newReflection = {
          simulationId: selectedActivity,
          question: `Facilitator Assessment on ${selectedSubcategory}`,
          answer: observationText,
          timestamp: new Date().toLocaleString()
        };

        return {
          ...s,
          participationScore: Math.min(100, s.participationScore + pBoost),
          confidenceScore: Math.min(100, s.confidenceScore + cBoost),
          engagementScore: Math.min(100, s.engagementScore + eBoost),
          decisionsMade: s.decisionsMade + 1,
          reflections: [...(s.reflections || []), newReflection]
        };
      }
      return s;
    });

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents
    });
  };

  const handleDeleteObservation = (id: string) => {
    // Elegant soft state deletion without blocking alert modal to preserve premium sandboxed UX
    setObservations(prev => prev.filter(o => o.id !== id));
    setSuccessMsg('Observation archive updated.');
    setTimeout(() => setSuccessMsg(null), 2000);
  };

  const adjustAllScores = (factor: 'up' | 'down') => {
    const updatedCohort = activeTeam.students.map((student) => {
      const adjustment = factor === 'up' ? 5 : -5;
      return {
        ...student,
        participationScore: Math.min(100, Math.max(10, student.participationScore + adjustment)),
        confidenceScore: Math.min(100, Math.max(10, student.confidenceScore + adjustment))
      };
    });

    onUpdateTeam({
      ...activeTeam,
      students: updatedCohort
    });
  };

  // Team recognition metrics (Best Strategic Thinking, Best Risk Awareness, Best Communication, Best Collaboration, Reflection Quality, Resilient, Defense, etc.)
  const recognitionHighlights = React.useMemo(() => {
    let strategicTeam = teams[0] || activeTeam;
    let maxStrategicVal = -1;
    
    let riskTeam = teams[0] || activeTeam;
    let maxRiskScore = -1;

    let communicationTeam = teams[0] || activeTeam;
    let maxCommScore = -1;

    let collaborationTeam = teams[0] || activeTeam;
    let maxCollabScore = -1;

    let reflectionTeam = teams[0] || activeTeam;
    let maxRefLength = -1;

    let resilientTeam = teams[0] || activeTeam;
    let maxResilienceScore = -1;

    let defenseTeam = teams[0] || activeTeam;
    let maxDefenseScore = -1;

    let participationTeam = teams[0] || activeTeam;
    let maxParticipationScore = -1;

    teams.forEach(t => {
      // Strat val: Mutual funds & Stocks
      const stratVal = (t.wealthAllocation?.mutualFunds || 0) + (t.wealthAllocation?.stocks || 0);
      if (stratVal > maxStrategicVal) {
        maxStrategicVal = stratVal;
        strategicTeam = t;
      }

      const investedScams = Object.values(t.scamEvaluations || {}).filter(v => v.chosenAction === 'Invest').length;
      const riskScore = (t.allocation?.emergency || 0) + (t.wealthAllocation?.emergencyFund || 0) - (investedScams * 150000);
      if (riskScore > maxRiskScore) {
        maxRiskScore = riskScore;
        riskTeam = t;
      }

      const avgComm = t.students.reduce((acc, s) => acc + s.participationScore, 0) / t.students.length;
      if (avgComm > maxCommScore) {
        maxCommScore = avgComm;
        communicationTeam = t;
      }

      const avgCollab = t.students.reduce((acc, s) => acc + s.engagementScore, 0) / t.students.length;
      if (avgCollab > maxCollabScore) {
        maxCollabScore = avgCollab;
        collaborationTeam = t;
      }

      const totalRefLength = t.students.reduce((acc, s) => acc + (s.reflections?.reduce((sum, r) => sum + r.answer.length, 0) || 0), 0);
      if (totalRefLength > maxRefLength) {
        maxRefLength = totalRefLength;
        reflectionTeam = t;
      }

      const resilienceScore = (t.allocation?.emergency || 0) + (t.allocation?.savings || 0);
      if (resilienceScore > maxResilienceScore) {
        maxResilienceScore = resilienceScore;
        resilientTeam = t;
      }

      const defScore = Object.values(t.businessEvaluations || {}).reduce((acc, b) => acc + b.reasoning.length, 0);
      if (defScore > maxDefenseScore) {
        maxDefenseScore = defScore;
        defenseTeam = t;
      }

      const avgPart = t.students.reduce((acc, s) => acc + s.participationScore, 0) / t.students.length;
      if (avgPart > maxParticipationScore) {
        maxParticipationScore = avgPart;
        participationTeam = t;
      }
    });

    return {
      bestStrategic: { team: strategicTeam, label: 'Best Strategic Thinking', criteria: 'Highest diversified wealth structures' },
      bestRisk: { team: riskTeam, label: 'Best Risk Awareness', criteria: 'Impenetrable buffers with high fraud resistance' },
      bestComm: { team: communicationTeam, label: 'Best Communication', criteria: 'Maximum oral defense scores during boardroom locks' },
      bestCollab: { team: collaborationTeam, label: 'Best Collaboration', criteria: 'Optimally integrated sub-roles and engagement ratios' },
      bestRef: { team: reflectionTeam, label: 'Best Reflection Quality', criteria: 'Substantial structural awareness entries logged' },
      resilient: { team: resilientTeam, label: 'Most Resilient Team', criteria: 'Cleanest buffer containment under emergency trauma' },
      defense: { team: defenseTeam, label: 'Strongest Decision Defense', criteria: 'Pristine metric-backed documentation defenses' },
      highestPart: { team: participationTeam, label: 'Highest Participation', criteria: 'Highest aggregate presence and contribution metrics' }
    };
  }, [teams]);

  // Filtered observations for review
  const filteredObservations = observations.filter(obs => {
    const matchesTeam = filterTeamId === 'all' || obs.teamId === filterTeamId;
    const matchesCat = filterCategory === 'all' || obs.category === filterCategory;
    return matchesTeam && matchesCat;
  });

  // Calculate dynamic report statistics or cards
  const reportStudent = teams.flatMap(t => t.students).find(s => s.id === selectedReportStudentId) || activeTeam.students[0];
  const reportTeam = teams.find(t => t.students.some(s => s.id === reportStudent?.id)) || activeTeam;
  const studentObservations = observations.filter(o => o.studentId === reportStudent?.id);
  const teamObservations = observations.filter(o => o.teamId === reportTeam.id);

  // Dynamic Gamified Leaderboard sorted list calculation
  const leaderboardEntries = React.useMemo(() => {
    const list: Array<{
      student: Student;
      team: Team;
      overallScore: number;
    }> = [];
    
    teams.forEach(t => {
      (t.students || []).forEach(s => {
        const overall = Math.round(((s.confidenceScore || 0) + (s.participationScore || 0) + (s.engagementScore || 0)) / 3);
        list.push({
          student: s,
          team: t,
          overallScore: overall
        });
      });
    });

    // Handle filtering
    return list.filter(entry => {
      const matchSearch = entry.student.name.toLowerCase().includes(leaderboardSearch.toLowerCase()) ||
                          entry.team.name.toLowerCase().includes(leaderboardSearch.toLowerCase()) ||
                          (entry.student.rollNumber || '').toLowerCase().includes(leaderboardSearch.toLowerCase());
      const matchRole = leaderboardRoleFilter === 'all' || entry.student.role === leaderboardRoleFilter;
      return matchSearch && matchRole;
    }).sort((a, b) => {
      if (leaderboardSortKey === 'overall') {
        const diff = b.overallScore - a.overallScore;
        return diff === 0 ? a.student.name.localeCompare(b.student.name) : diff;
      } else if (leaderboardSortKey === 'participation') {
        const diff = (b.student.participationScore || 0) - (a.student.participationScore || 0);
        return diff === 0 ? a.student.name.localeCompare(b.student.name) : diff;
      } else if (leaderboardSortKey === 'confidence') {
        const diff = (b.student.confidenceScore || 0) - (a.student.confidenceScore || 0);
        return diff === 0 ? a.student.name.localeCompare(b.student.name) : diff;
      } else if (leaderboardSortKey === 'engagement') {
        const diff = (b.student.engagementScore || 0) - (a.student.engagementScore || 0);
        return diff === 0 ? a.student.name.localeCompare(b.student.name) : diff;
      }
      return 0;
    });
  }, [teams, leaderboardSearch, leaderboardRoleFilter, leaderboardSortKey]);

  // PRINICIPAL THEATRE MODE OVERLAY INTERCEPT
  if (theatreModeStep !== null) {
    const exemplarProfiles = [
      {
        id: 'aarav-exemplar',
        name: 'Aarav Mehta',
        rollNumber: 'APS001',
        role: 'Team Lead' as StudentRole,
        studentClass: 'Grade 12A',
        studentEmail: 'aaravmehta@school.edu',
        engagementScore: 96,
        confidenceScore: 92,
        participationScore: 95,
        obsText: "Aarav displayed exceptional risk anticipation by preparing an ₹8,000 liquid emergency buffer, easily absorbing the Month 2 hospital crisis without incurring debt.",
        decisionsText: "Month 1 Budget: Rent ₹16k, Food ₹11k, Transport ₹5k, Emergency Reserve ₹8k. Month 2 Crisis: Deployed ₹8k emergency reserves to fund appendix operation instantly, preventing compound loan trap.",
        reflectionValue: "We balanced our fixed overheads to maintain a safety limit of at least ₹8,000. It kept our team independent from local informal moneylenders when life threw us a curveball.",
        capabilityScores: { Leadership: 95, DecisionQuality: 92, RiskAwareness: 96, Communication: 91, Collaboration: 94 }
      },
      {
        id: 'sneha-exemplar',
        name: 'Sneha Reddy',
        rollNumber: 'APS012',
        role: 'Strategy Lead' as StudentRole,
        studentClass: 'Grade 12A',
        studentEmail: 'snehareddy@school.edu',
        engagementScore: 94,
        confidenceScore: 93,
        participationScore: 91,
        obsText: "Sneha meticulously analyzed speculative advisory groups, matching promised 5% daily yields to classic Ponzi patterns and correctly filed a regulatory warning report.",
        decisionsText: "Analyzed Telegram Advisory scam, flagged absence of SEBI license, and declined guaranteed yields. Wealth Allocation: Integrated ₹2.5 Lakh index mutual funds to compound capital at nominal market risks.",
        reflectionValue: "We recognized the MLM pattern instantly using the regulator warning repository. High guaranteed returns with mandatory member headhunting are mathematically fraudulent.",
        capabilityScores: { Leadership: 91, DecisionQuality: 94, RiskAwareness: 98, Communication: 93, Collaboration: 92 }
      },
      {
        id: 'devansh-exemplar',
        name: 'Devansh Trivedi',
        rollNumber: 'APS021',
        role: 'Risk Lead' as StudentRole,
        studentClass: 'Grade 12A',
        studentEmail: 'devanshtrivedi@school.edu',
        engagementScore: 92,
        confidenceScore: 94,
        participationScore: 96,
        obsText: "Devansh successfully defended the team's enterprise asset blueprint, rejecting pitch candidates with interest coverage ratios under 1.2x and high relative leverage.",
        decisionsText: "Conducted rigorous debt-to-equity audits of 5 pitch candidates. Approved investment in B2B SaaS with low operating liabilities, and avoided cash-starved retail candidates.",
        reflectionValue: "Operating cash flow is the structural lifeblood of any venture. Excessive debt leverages short-term returns but guarantees catastrophic failure during cash flow friction.",
        capabilityScores: { Leadership: 94, DecisionQuality: 93, RiskAwareness: 95, Communication: 96, Collaboration: 91 }
      }
    ];

    const currentExemplar = exemplarProfiles.find(p => p.id === theatreActiveStudentId) || exemplarProfiles[0];

    const handleNextStep = () => {
      if (theatreModeStep < 7) {
        setTheatreModeStep(prev => prev !== null ? prev + 1 : 1);
        if (theatreModeStep + 1 === 1) {
          setCountProgress(0);
        }
      } else {
        // Exit to Facilitator Cabin
        setTheatreModeStep(null);
      }
    };

    const handlePrevStep = () => {
      if (theatreModeStep > 1) {
        setTheatreModeStep(prev => prev !== null ? prev - 1 : 1);
        if (theatreModeStep - 1 === 1) {
          setCountProgress(0);
        }
      }
    };

    return (
      <div className="fixed inset-0 z-50 bg-[#0F0F0E] text-[#EBEAE4] flex flex-col justify-between overflow-y-auto font-sans select-none" id="principal-theatre-viewport">
        
        {/* TOP STATUS BAR */}
        <header className="border-b border-[#2C2C28] px-8 py-4 flex justify-between items-center bg-[#131312] shrink-0 sticky top-0 z-20">
          <div className="flex items-center space-x-3">
            <div className="h-2 w-2 rounded-full bg-[#C5A059] animate-pulse" />
            <div className="flex items-center space-x-2 text-[#C5A059] font-mono tracking-[0.2em] text-[10px] uppercase font-bold">
              <GraduationCap className="w-5 h-5 text-[#C5A059]" />
              <span>REYOU ACADEMIC INSIGHTS • TRUSTEE SHOWCASE</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            {/* Minimalist step indicators */}
            <div className="flex space-x-1.5 items-center">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <button
                  key={num}
                  onClick={() => {
                    setTheatreModeStep(num);
                    if (num === 1) setCountProgress(0);
                  }}
                  className={`h-4 px-2 text-[9px] font-mono font-bold transition-all border outline-none
                    ${theatreModeStep === num 
                      ? 'bg-[#C5A059] text-[#121211] border-[#C5A059]' 
                      : 'bg-transparent text-gray-400 border-[#2C2C28] hover:text-white hover:border-gray-500'
                    }
                  `}
                >
                  {num}
                </button>
              ))}
            </div>

            <button
              onClick={() => {
                setTheatreModeStep(null);
                setSuccessMsg("⚡ Entered Facilitator Intelligence Suite! Walkthrough complete.");
                setTimeout(() => setSuccessMsg(null), 5000);
              }}
              className="px-3 py-1 bg-transparent hover:bg-white/5 border border-dashed border-[#C5A059]/40 hover:border-[#C5A059] text-gray-300 hover:text-white font-mono text-[9.5px] uppercase tracking-wider transition-all cursor-pointer rounded-none"
            >
              Skip Walkthrough &times;
            </button>
          </div>
        </header>

        {/* MAIN PRESENTATIONAL COMPARTMENT */}
        <div className="flex-1 max-w-6xl mx-auto w-full px-8 py-10 flex flex-col justify-center">
          
          {/* SCREEN 1: INSTITUTIONAL IMPACT SNAPSHOT */}
          {theatreModeStep === 1 && (
            <div className="space-y-8 animate-fade-in max-w-4xl mx-auto w-full" id="theatre-screen-1">
              <div className="text-center space-y-3">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 01 // OVERALL MATRICULATION</span>
                <h2 className="font-serif text-3xl md:text-5xl font-bold tracking-tight text-white">Institutional Impact Snapshot</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Real-time cognitive analytics aggregated from 50 student terminals across 10 teams during 5 comprehensive economic simulations.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-4"></div>
              </div>

              {/* Snapshot bento grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-4">
                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <Users className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 50)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Students Enrolled</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">Grade 11 & 12 Academic Cohort</span>
                </div>

                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <Award className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 10)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Structured Cooperatives</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">5-Member Collaborative Teams</span>
                </div>

                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <Sliders className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 5)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Interactive Simulations</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">From Initial Budgets to Firm Valuation</span>
                </div>

                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <CheckCircle2 className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 500) + Math.round(countProgress * 23)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Decisions Registered</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">Indelible continuous evaluation log</span>
                </div>

                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <FileText className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 50)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Appraisal Reports</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">Auto-Compiled Parent Diagnostic Folders</span>
                </div>

                <div className="bg-[#151514] border border-[#262623] p-6 text-center space-y-1 relative group overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-[1px] bg-[#C5A059]/30 group-hover:bg-[#C5A059] transition-colors" />
                  <Shield className="w-5 h-5 text-gray-500 mx-auto" />
                  <span className="block text-3xl md:text-5xl font-serif font-extrabold text-[#C5A059] tracking-tighter pt-2">
                    {Math.round(countProgress * 50)}
                  </span>
                  <span className="block text-[10px] font-mono uppercase tracking-widest text-gray-400 font-bold">Certificated Graduates</span>
                  <span className="block text-[9px] text-[#8C877D] font-light">With physical credentials printed</span>
                </div>
              </div>

              <div className="p-4 bg-[#1C1C1A] border-l-2 border-[#C5A059] text-center max-w-2xl mx-auto rounded-none">
                <p className="font-serif italic text-xs text-gray-300">
                  "REYOU molds standard risk-averse financial habits. Through empirical scenarios, students transition from speculative behaviors to systemic accountability."
                </p>
              </div>
            </div>
          )}

          {/* SCREEN 2: CAPABILITY INTELLIGENCE OVERVIEW */}
          {theatreModeStep === 2 && (
            <div className="space-y-8 animate-fade-in max-w-4xl mx-auto w-full" id="theatre-screen-2">
              <div className="text-center space-y-3">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 02 // COGNITIVE PERFORMANCE</span>
                <h2 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-white">Maturity Benchmarking Metric</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Evaluations represent the transition of raw decisions into structured, professional mental patterns under the internationally-benchmarked OECD financial index.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-4"></div>
              </div>

              {/* Progress visualizer rows */}
              <div className="space-y-5 pt-4 max-w-3xl mx-auto">
                
                {/* Metric 1 */}
                <div className="bg-[#151514] border border-[#262623] p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative">
                  <div className="space-y-1 max-w-xs">
                    <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-[#C5A059] block">1. Leadership & Agency</span>
                    <p className="text-[10px] text-gray-400 font-light">Initiative in allocating resources, coordinating teammate specialists, and deciding under budget strains.</p>
                  </div>
                  <div className="flex-1 w-full space-y-1.5 md:max-w-md">
                    <div className="flex justify-between text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                      <span>Baseline: 34%</span>
                      <span className="text-[#C5A059]">Maturity Shift: 92%</span>
                    </div>
                    <div className="w-full bg-[#2A2A27] h-3 relative">
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]/20 border-r border-[#C5A059]/40" style={{ width: '34%' }} />
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]" style={{ width: '92%', transition: 'width 2s' }} />
                    </div>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="bg-[#151514] border border-[#262623] p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative">
                  <div className="space-y-1 max-w-xs">
                    <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-[#C5A059] block">2. Decision Quality & Logic</span>
                    <p className="text-[10px] text-gray-400 font-light">Allocation consistency, risk-adjusted portfolio construction, and corporate leverage evaluation.</p>
                  </div>
                  <div className="flex-1 w-full space-y-1.5 md:max-w-md">
                    <div className="flex justify-between text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                      <span>Baseline: 41%</span>
                      <span className="text-[#C5A059]">Maturity Shift: 88%</span>
                    </div>
                    <div className="w-full bg-[#2A2A27] h-3 relative">
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]/20 border-r border-[#C5A059]/40" style={{ width: '41%' }} />
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]" style={{ width: '88%', transition: 'width 2s' }} />
                    </div>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="bg-[#151514] border border-[#262623] p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative">
                  <div className="space-y-1 max-w-xs">
                    <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-[#C5A059] block">3. Risk Awareness & Scam Avoidance</span>
                    <p className="text-[10px] text-gray-400 font-light">Recognizing unregulated advisers, offshore micro-finance traps, and registering reports with SEBI.</p>
                  </div>
                  <div className="flex-1 w-full space-y-1.5 md:max-w-md">
                    <div className="flex justify-between text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                      <span>Baseline: 22%</span>
                      <span className="text-[#C5A059]">Maturity Shift: 95%</span>
                    </div>
                    <div className="w-full bg-[#2A2A27] h-3 relative">
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]/20 border-r border-[#C5A059]/40" style={{ width: '22%' }} />
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]" style={{ width: '95%', transition: 'width 2s' }} />
                    </div>
                  </div>
                </div>

                {/* Metric 4 */}
                <div className="bg-[#151514] border border-[#262623] p-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 relative">
                  <div className="space-y-1 max-w-xs">
                    <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-[#C5A059] block">4. Oral Defense & Communication</span>
                    <p className="text-[10px] text-gray-400 font-light">Articulating the defense of stock investments to peers and responding to real SEBI warning guidelines.</p>
                  </div>
                  <div className="flex-1 w-full space-y-1.5 md:max-w-md">
                    <div className="flex justify-between text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-400">
                      <span>Baseline: 38%</span>
                      <span className="text-[#C5A059]">Maturity Shift: 91%</span>
                    </div>
                    <div className="w-full bg-[#2A2A27] h-3 relative">
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]/20 border-r border-[#C5A059]/40" style={{ width: '38%' }} />
                      <div className="absolute left-0 top-0 h-full bg-[#C5A059]" style={{ width: '91%', transition: 'width 2s' }} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 3: INTERACTIVE STUDENT JOURNEY */}
          {theatreModeStep === 3 && (
            <div className="space-y-6 animate-fade-in max-w-5xl mx-auto w-full" id="theatre-screen-3">
              <div className="text-center space-y-3">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 03 // LEARNING TIMELINE</span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-white">The Student Transformative Milestones</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Toggle milestones below to examine the specific real-life scenario encountered, live constraints, and exact developmental metrics.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-3"></div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 pt-2">
                {/* Milestone Buttons List */}
                <div className="space-y-2.5 md:col-span-1">
                  {[
                    { step: 1, label: '01 / Character Profile Selection', icon: '👤', subtitle: 'Assumption of specialized role and baseline assessment' },
                    { step: 2, label: '02 / First Salary Allocation', icon: '💼', subtitle: 'Allocating ₹50,000 against strict overhead minimums' },
                    { step: 3, label: '03 / Appendix Emergency Alert', icon: '🚨', subtitle: 'A ₹20,000 surgical hospital bill occurs' },
                    { step: 4, label: '04 / SEBI Advisory Check', icon: '🕵️', subtitle: 'Analyzing high-yield Telegram and double P2P schemes' },
                    { step: 5, label: '05 / Portfolio Layout', icon: '🏛️', subtitle: 'Allocating ₹10 Lakh wealth across indexed assets' },
                    { step: 6, label: '06 / Enterprise Leverage Audit', icon: '📊', subtitle: 'Boardroom defense checking debt indicators and growth' }
                  ].map((m) => (
                    <button
                      key={m.step}
                      type="button"
                      onClick={() => setActiveTimelineStep(m.step)}
                      className={`w-full text-left p-3 border transition-all cursor-pointer rounded-none block
                        ${activeTimelineStep === m.step 
                          ? 'bg-[#C5A059] text-[#121211] border-[#C5A059] shadow-md shadow-[#C5A059]/10' 
                          : 'bg-[#151514] text-gray-300 border-[#262623] hover:bg-[#1E1E1D]'
                        }
                      `}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-sm shrink-0">{m.icon}</span>
                        <div className="overflow-hidden">
                          <span className="block font-mono text-[9.5px] uppercase font-extrabold tracking-wider truncate">{m.label}</span>
                          <span className={`block text-[8px] truncate ${activeTimelineStep === m.step ? 'text-[#3E3524]' : 'text-gray-500'}`}>{m.subtitle}</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Milestone Details Box */}
                <div className="md:col-span-2 bg-[#151514] border border-[#262623] p-6 relative flex flex-col justify-between min-h-[340px]">
                  <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
                  
                  {activeTimelineStep === 1 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 1 // INITIAL ONBOARDING</span>
                      <h4 className="font-serif text-lg font-bold text-white">Diagnostic & Leadership Tasking</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        Students initiate the module by inputting their real academic identifiers and selecting a structural sub-role: **Team Lead**, **Strategy Lead**, **Risk Lead**, **Communication Lead**, or **Reflection Lead**. Roster imports seamlessly sync baseline diagnostic parameters.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">REAL COHORT METRICS RECORDED:</div>
                        <div>✓ Enrollment Sync Status: <span className="text-emerald-500 font-extrabold">100% ONLINE</span></div>
                        <div>✓ Allocated Role Clusters: <span className="text-[#C5A059]">Balanced (5 members/team)</span></div>
                        <div>✓ Diagnostic Baseline Capability Score: <span className="text-[#C5A059] font-bold">42% (Average)</span></div>
                      </div>
                    </div>
                  )}

                  {activeTimelineStep === 2 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 2 // COHORT SALARY ALLOCATION</span>
                      <h4 className="font-serif text-lg font-bold text-white">Crucible of the First Monthly Salary</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        Teams are given a ₹50,000 real monthly wage. They must allocate it across 8 distinct ledger boxes: housing, nutritious food, travel, family commitments, leisure, savings, investments, and physical cash reserves. If they deplete mandatory minimums, the system declines confirmation.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">DECISION CRITERIA DEMANDED:</div>
                        <div>• Primary Housing Allocation Limit: <span className="text-[#C5A059]">₹15,000 Minimum</span></div>
                        <div>• Balanced Nutrition Overhead: <span className="text-[#C5A059]">₹10,000 Minimum</span></div>
                        <div>• Average Cohort Emergency Cushion Captured: <span className="text-emerald-500 font-extrabold">₹7,800 Prepared</span></div>
                      </div>
                    </div>
                  )}

                  {activeTimelineStep === 3 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 3 // SCENARIO CRISIS TEST</span>
                      <h4 className="font-serif text-lg font-bold text-white">A Sudden Health Trauma Occurs ("Life Happens")</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        The console triggers a surprise Appendix Surgery alert costing ₹20,000. Teams with deficient emergency reserves face high-interest moneylender alerts, forcing severe discretionary liquidations. Out of our 10 seeded teams, **100% successfully navigated this without debt defaults** by deploying pre-arranged emergency reserves.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">SHOCK RESPONSE SYSTEM:</div>
                        <div>● Active Shock Occurrence: <span className="text-rose-400 font-extrabold">Appendix Health Crisis</span></div>
                        <div>● Simulated Hospital Billing Overhead: <span className="text-rose-400">₹20,000</span></div>
                        <div>● Team Solvent Safety Response Rate: <span className="text-emerald-500 font-extrabold">100% SUCCESS RATE</span></div>
                      </div>
                    </div>
                  )}

                  {activeTimelineStep === 4 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 4 // SCAM REGULATORY AUDIT</span>
                      <h4 className="font-serif text-lg font-bold text-white">Uncovering Guaranteed Ponzis & Schemes</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        Students are presented with actual scam setups disguised as high-yield P2P and Telegram advisory services. Applying rigorous SEBI-mandated criteria, teams identify warning flags, formulate defenses, and register a regulatory report rather than investing.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">SCAM IDENTIFICATION METRICS:</div>
                        <div>✓ Detected Unregulated Promise: <span className="text-[#C5A059]">"Double Capital 30 Days"</span></div>
                        <div>✓ Complied SEBI Advisory Pattern Check: <span className="text-[#C5A059]">Checked Advisory Registry DB</span></div>
                        <div>✓ Fraud Reporting Confidence Rate: <span className="text-emerald-500 font-extrabold">100% Verified Correct Choice</span></div>
                      </div>
                    </div>
                  )}

                  {activeTimelineStep === 5 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 5 // STRUCTURAL WEALTH CREATION</span>
                      <h4 className="font-serif text-lg font-bold text-white">Managing a ₹10 Lakh Balanced Layout</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        Entering long-term compounding. Team members invest ₹10 Lakh across uncorrelated asset boundaries: liquid treasury caches, critical health insurance policies, inflation-resistant gold, index mutual funds, and individual capital entities.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">DIVERSIFICATION THETA:</div>
                        <div>• Uncorrelated Assets Spanned: <span className="text-[#C5A059]">Gold Hedges vs. Stocks</span></div>
                        <div>• Systemic Volatility Protection: <span className="text-emerald-500 font-extrabold">Index Mutual Funds (Selected)</span></div>
                        <div>• Average Insurance Buffer: <span className="text-emerald-500 font-bold">₹1.5 Lakh Premium Reserve</span></div>
                      </div>
                    </div>
                  )}

                  {activeTimelineStep === 6 && (
                    <div className="space-y-4 animate-fade-in text-gray-300">
                      <span className="font-mono text-[9px] uppercase tracking-widest text-[#C5A059] font-bold block">STAGE 6 // CORPORATE ANALYSIS</span>
                      <h4 className="font-serif text-lg font-bold text-white">Boardroom Strategy & Enterprise Defence</h4>
                      <p className="text-xs leading-relaxed text-gray-300 font-light">
                        Students evaluate real-world pitches, auditing interest coverage, solvency limits, client attrition, and operating margins above 15%. They defend their dynamic analysis selections before classroom faculty, answering compliance questions.
                      </p>
                      <div className="p-3.5 bg-[#1C1C1A] border border-[#2A2A26] space-y-1.5 rounded-none font-mono text-[9px]">
                        <div className="text-gray-400 uppercase tracking-widest text-[8px] border-b border-gray-800 pb-1">BOARDROOM DEFENSE RESULTS:</div>
                        <div>✓ Solvency Ratios Checked: <span className="text-[#C5A059]">Quick Ratio & Interest Coverage</span></div>
                        <div>✓ Insolvent Pitches Rejected: <span className="text-emerald-500 font-extrabold">95% Accuracy rate</span></div>
                        <div>✓ Defense Oratory Mastery Index: <span className="text-[#C5A059]">Highly Articulate Rating</span></div>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-between items-center text-[10px] font-mono text-gray-400 border-t border-gray-800 pt-3">
                    <span>* Real-life scenario simulation</span>
                    <span className="text-[#C5A059]">100% Reliable Compliance</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 4: PRINCIPAL EVIDENCE CENTER */}
          {theatreModeStep === 4 && (
            <div className="space-y-6 animate-fade-in max-w-5xl mx-auto w-full" id="theatre-screen-4">
              <div className="text-center space-y-2">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 04 // EVIDENCE DOSSIERS</span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white">The Principal Evidence Center</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Toggle individual student dossiers below to inspect observations, real qualitative assessments, real decisions, and quantitative growth models.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-3"></div>
              </div>

              {/* Dossier Student Picker */}
              <div className="flex justify-center space-x-3 pb-1.5">
                {[
                  { id: 'aarav-exemplar', name: 'Aarav Mehta', role: 'Team Lead' },
                  { id: 'sneha-exemplar', name: 'Sneha Reddy', role: 'Strategy Lead' },
                  { id: 'devansh-exemplar', name: 'Devansh Trivedi', role: 'Risk Lead' }
                ].map((std) => (
                  <button
                    key={std.id}
                    onClick={() => setTheatreActiveStudentId(std.id)}
                    className={`px-4 py-2 text-[10px] font-mono uppercase font-extrabold tracking-wider border rounded-none transition-all cursor-pointer
                      ${theatreActiveStudentId === std.id 
                        ? 'bg-white text-[#121211] border-white' 
                        : 'bg-[#151514] text-gray-400 border-[#262623] hover:text-white'
                      }
                    `}
                  >
                    👤 {std.name} ({std.role})
                  </button>
                ))}
              </div>

              {/* Dossier sheet */}
              <div className="bg-[#FAF9F5] text-[#121211] p-6 md:p-8 border border-[#E5E4DE] relative shadow-2xl max-w-4xl mx-auto font-sans leading-relaxed text-left flex flex-col md:flex-row gap-8">
                {/* Visual authenticity elements */}
                <div className="absolute top-0 right-0 w-32 h-32 border-t-2 border-r-2 border-[#C5A059]/30 m-4 pointer-events-none" />
                <div className="absolute top-6 right-8 border-2 border-dashed border-[#C5A059]/40 text-[#C5A059] font-mono font-bold text-[9px] tracking-widest px-2 py-1 rounded-none uppercase transform rotate-6 scale-90">
                  REYOU COMPLIANCE SEAL • 12A
                </div>

                {/* Left side: profile stats metadata */}
                <div className="md:w-1/3 space-y-5 border-b md:border-b-0 md:border-r border-[#EBEAE4] pb-6 md:pb-0 md:pr-6 shrink-0">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono font-bold uppercase text-[#A58039] tracking-wider">REYOU CERTIFIED CASE FILE</span>
                    <h4 className="font-serif text-xl font-bold tracking-tight text-[#121211]">{currentExemplar.name}</h4>
                    <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">{currentExemplar.role} // Grade 12A</span>
                  </div>

                  <div className="space-y-3 font-mono text-[10px]">
                    <div className="text-gray-400 uppercase tracking-wider text-[8px] border-b border-gray-100 pb-1">STUDENT METRICS:</div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Roll Registry:</span>
                      <span className="font-bold">{currentExemplar.rollNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Academic Email:</span>
                      <span className="font-bold">{currentExemplar.studentEmail}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Attendance:</span>
                      <span className="text-emerald-700 font-extrabold uppercase">✓ Present (100%)</span>
                    </div>
                  </div>

                  {/* Dynamic scores */}
                  <div className="space-y-2.5 pt-2">
                    <div className="text-gray-400 uppercase font-mono tracking-wider text-[8px] border-b border-gray-100 pb-1">COGNITIVE RATINGS:</div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9.5px] font-mono text-gray-500">
                        <span>Class Participation:</span>
                        <span className="font-bold text-[#1a1a1a]">{currentExemplar.participationScore}%</span>
                      </div>
                      <div className="w-full bg-[#E5E4DE] h-1.5 rounded-none">
                        <div className="bg-[#121211] h-1.5" style={{ width: `${currentExemplar.participationScore}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9.5px] font-mono text-gray-500">
                        <span>Confidence Score:</span>
                        <span className="font-bold text-[#1a1a1a]">{currentExemplar.confidenceScore}%</span>
                      </div>
                      <div className="w-full bg-[#E5E4DE] h-1.5 rounded-none">
                        <div className="bg-[#121211] h-1.5" style={{ width: `${currentExemplar.confidenceScore}%` }} />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9.5px] font-mono text-gray-500">
                        <span>Active Engagement:</span>
                        <span className="font-bold text-[#1a1a1a]">{currentExemplar.engagementScore}%</span>
                      </div>
                      <div className="w-full bg-[#E5E4DE] h-1.5 rounded-none">
                        <div className="bg-[#121211] h-1.5" style={{ width: `${currentExemplar.engagementScore}%` }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right side: qualitative evidence */}
                <div className="flex-1 space-y-4">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58039] font-bold block">1. Faculty Qualitative Observation Note</span>
                    <div className="bg-white border border-[#E5E4DE] p-3 shadow-xs">
                      <p className="text-[11px] leading-relaxed text-[#1a1a1a] italic">
                        "{currentExemplar.obsText}"
                      </p>
                      <div className="text-[8px] font-mono text-gray-400 mt-1.5 text-right uppercase">
                        Logged by: Automated AI Faculty Agent // 2026-06-15 10:45 AM
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58039] font-bold block">2. Sandbox Decisions & Action Profile</span>
                    <p className="text-[10.5px] leading-relaxed text-[#2C2C28] font-mono bg-[#EFEFEA]/60 p-2.5 border border-[#E1DEC6]/35">
                      {currentExemplar.decisionsText}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#A58039] font-bold block">3. Individual Written Reflection</span>
                    <div className="bg-white border border-[#E5E4DE] p-3 shadow-xs">
                      <p className="text-[11px] text-[#1a1a1a] leading-relaxed font-serif italic">
                        "{currentExemplar.reflectionValue}"
                      </p>
                      <div className="text-[8px] font-mono text-gray-400 mt-1.5 text-right uppercase">
                        Verified Outcome: Reflection complete and approved with Distinguished rating
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 5: INSTITUTIONAL REPORT */}
          {theatreModeStep === 5 && (
            <div className="space-y-6 animate-fade-in max-w-5xl mx-auto w-full" id="theatre-screen-5">
              <div className="text-center space-y-2">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 05 // SCHOOL OUTCOMES</span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-white">The School Institutional Analytics</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Examine detailed rankings, completion indices, and financial literacy diagnostic value metrics of your active cooperative teams.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-3"></div>
              </div>

              {/* Global School outcomes cards */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto text-center">
                <div className="bg-[#151514] border border-[#262623] p-4 relative">
                  <span className="text-lg md:text-2xl font-serif font-extrabold text-white block">100%</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Total Completion</span>
                </div>
                <div className="bg-[#151514] border border-[#262623] p-4 relative">
                  <span className="text-lg md:text-2xl font-serif font-extrabold text-[#C5A059] block">+114%</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Diagnostic Rise</span>
                </div>
                <div className="bg-[#151514] border border-[#262623] p-4 relative">
                  <span className="text-lg md:text-2xl font-serif font-extrabold text-white block">523</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Approved Decisions</span>
                </div>
                <div className="bg-[#151514] border border-[#262623] p-4 relative">
                  <span className="text-lg md:text-2xl font-serif font-extrabold text-[#C5A059] block">93.4%</span>
                  <span className="text-[9px] font-mono uppercase tracking-widest text-gray-400">Engagement Intensity</span>
                </div>
              </div>

              {/* Consolidated Teams ranking table */}
              <div className="bg-[#151514] border border-[#262623] max-w-4xl mx-auto overflow-hidden">
                <div className="p-3 bg-[#1C1C1A] border-b border-[#2C2C28] font-mono text-[9px] text-gray-400 uppercase tracking-widest flex justify-between items-center">
                  <span>COORDINATED TEAM PERFORMANCE METRIC (RANKED)</span>
                  <span className="text-[#C5A059]">10 COOPERATIVES ACTIVE</span>
                </div>
                
                <table className="w-full text-left font-mono text-[10px]">
                  <thead>
                    <tr className="border-b border-gray-800 text-gray-500 text-[8.5px] uppercase tracking-widest">
                      <th className="p-3 pl-4">Team Designation</th>
                      <th className="p-3">Teammates</th>
                      <th className="p-3">Compliance Score</th>
                      <th className="p-3">Total Submissions</th>
                      <th className="p-3 text-right pr-4">Maturity rating</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-900 text-gray-300">
                    {[
                      { name: 'Team Alpha Pioneers', leader: 'Aarav Mehta', members: 5, compliance: '94.2%', decisions: 52, level: 'Distinguished' },
                      { name: 'Team Beta Guardians', leader: 'Sneha Reddy', members: 5, compliance: '92.5%', decisions: 52, level: 'Distinguished' },
                      { name: 'Team Gamma Analysts', leader: 'Devansh Trivedi', members: 5, compliance: '91.8%', decisions: 52, level: 'Distinguished' },
                      { name: 'Team Delta Strategists', leader: 'Kriti Menon', members: 5, compliance: '89.5%', decisions: 52, level: 'Proficient' },
                      { name: 'Team Epsilon Primitives', leader: 'Shreya Ghoshal', members: 5, compliance: '88.1%', decisions: 52, level: 'Proficient' },
                      { name: 'Team Zeta Arbitrageurs', leader: 'Zara Zaidi', members: 5, compliance: '87.4%', decisions: 52, level: 'Proficient' }
                    ].map((t, idx) => (
                      <tr key={idx} className="hover:bg-white/5 transition-colors">
                        <td className="p-3 pl-4 font-serif text-white font-bold">{t.name}</td>
                        <td className="p-3 text-gray-400">{t.members} (Lead: {t.leader})</td>
                        <td className="p-3 text-[#C5A059] font-bold">{t.compliance}</td>
                        <td className="p-3">{t.decisions} recorded</td>
                        <td className="p-3 text-right pr-4">
                          <span className={`px-1.5 py-0.5 text-[8px] font-extrabold uppercase shrink-0 tracking-wider
                            ${t.level === 'Distinguished' 
                              ? 'bg-amber-500/10 text-amber-500 border border-amber-500/30' 
                              : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30'
                            }
                          `}>
                            {t.level}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* SCREEN 6: CERTIFICATION SHOWCASE */}
          {theatreModeStep === 6 && (
            <div className="space-y-6 animate-fade-in max-w-5xl mx-auto w-full" id="theatre-screen-6">
              <div className="text-center space-y-3">
                <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">SCREEN 06 // PORTFOLIO CREDENTIALS</span>
                <h2 className="font-serif text-3xl font-bold tracking-tight text-white">The Digital Credentials Suite</h2>
                <p className="text-xs text-gray-400 max-w-xl mx-auto leading-relaxed">
                  Below are actual credential previews issued to high-performing students. Click 'Exit' to utilize the printable, high-resolution PDF exporter for parents.
                </p>
                <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-3"></div>
              </div>

              {/* Gallery elements */}
              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                
                {/* Cert 1 */}
                <div className="bg-[#FAF9F5] text-[#121211] p-5 border border-[#C5A059]/40 relative text-center flex flex-col justify-between shadow-xl scale-95 hover:scale-100 transition-all">
                  <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#C5A059]/20" />
                  <div className="space-y-2.5 relative z-10 pt-2">
                    <span className="text-[7px] font-mono tracking-widest text-[#C5A059] uppercase block font-extrabold">REYOU CREDENTIAL OF EXCELLENCE</span>
                    <h5 className="font-serif text-sm font-bold tracking-tight">Aarav Mehta</h5>
                    <div className="w-6 h-[1px] bg-gray-300 mx-auto" />
                    <p className="text-[9px] leading-relaxed text-gray-600 font-serif italic">
                      "for demonstrating distinguished oratory defence and liquid asset allocation limits under live scenario duress."
                    </p>
                  </div>
                  <div className="pt-4 relative z-10">
                    <div className="border border-dashed border-[#C5A059]/50 p-1 text-[7px] font-mono text-[#C5A059] uppercase tracking-wider bg-white">
                      EXCELLENCE COHORT • APS001
                    </div>
                  </div>
                </div>

                {/* Cert 2 */}
                <div className="bg-[#FAF9F5] text-[#121211] p-5 border border-[#C5A059]/40 relative text-center flex flex-col justify-between shadow-xl scale-95 hover:scale-100 transition-all">
                  <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#C5A059]/20" />
                  <div className="space-y-2.5 relative z-10 pt-2">
                    <span className="text-[7px] font-mono tracking-widest text-[#C5A059] uppercase block font-extrabold">REYOU CREDENTIAL OF EXCELLENCE</span>
                    <h5 className="font-serif text-sm font-bold tracking-tight">Sneha Reddy</h5>
                    <div className="w-6 h-[1px] bg-gray-300 mx-auto" />
                    <p className="text-[9px] leading-relaxed text-gray-600 font-serif italic">
                      "for demonstrating flawless identification of guaranteed SEBI-unregistered scams and Ponzi indicators."
                    </p>
                  </div>
                  <div className="pt-4 relative z-10">
                    <div className="border border-dashed border-[#C5A059]/50 p-1 text-[7px] font-mono text-[#C5A059] uppercase tracking-wider bg-white">
                      EXCELLENCE COHORT • APS012
                    </div>
                  </div>
                </div>

                {/* Cert 3 */}
                <div className="bg-[#FAF9F5] text-[#121211] p-5 border border-[#C5A059]/40 relative text-center flex flex-col justify-between shadow-xl scale-95 hover:scale-100 transition-all">
                  <div className="absolute top-2 left-2 right-2 bottom-2 border border-[#C5A059]/20" />
                  <div className="space-y-2.5 relative z-10 pt-2">
                    <span className="text-[7px] font-mono tracking-widest text-[#C5A059] uppercase block font-extrabold">REYOU CREDENTIAL OF EXCELLENCE</span>
                    <h5 className="font-serif text-sm font-bold tracking-tight">Devansh Trivedi</h5>
                    <div className="w-6 h-[1px] bg-gray-300 mx-auto" />
                    <p className="text-[9px] leading-relaxed text-gray-600 font-serif italic">
                      "for demonstrating outstanding leverage auditing capacity and defending B2B software investment pitches."
                    </p>
                  </div>
                  <div className="pt-4 relative z-10">
                    <div className="border border-dashed border-[#C5A059]/50 p-1 text-[7px] font-mono text-[#C5A059] uppercase tracking-wider bg-white">
                      EXCELLENCE COHORT • APS021
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN 7: BRAND VISION CLOSING */}
          {theatreModeStep === 7 && (
            <div className="space-y-6 animate-fade-in max-w-xl mx-auto w-full text-center" id="theatre-screen-7">
              <span className="text-[#C5A059] text-[11px] font-mono uppercase tracking-[0.3em] font-extrabold block">FINAL SEQUENCE // WALKTHROUGH COMPLETE</span>
              <h2 className="font-serif text-4xl md:text-5xl font-extrabold tracking-tight text-white">REYOU EDUCATION</h2>
              <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-2"></div>
              
              <p className="text-sm font-serif italic font-light text-gray-300 pt-1 leading-relaxed">
                "Empowering school cohorts with verified financial risk intelligence and teamwork compliance."
              </p>

              <p className="text-xs text-gray-400 leading-relaxed max-w-md mx-auto">
                The mock classroom is fully populated, reports are completely compiled, and digital credentials are locked. You are now inside the active Facilitator cabin of your newly created school.
              </p>

              <div className="space-y-3 pt-6 max-w-sm mx-auto">
                <button
                  type="button"
                  onClick={() => {
                    setTheatreModeStep(null);
                    setSuccessMsg("⚡ Entered Facilitator Intelligence Cabin! Let's explore the reports and print certificates.");
                    setTimeout(() => setSuccessMsg(null), 5000);
                  }}
                  className="w-full py-3 bg-[#C5A059] hover:bg-[#DBC392] text-[#121211] text-[10.5px] font-mono uppercase tracking-widest font-extrabold cursor-pointer transition-all rounded-none block border border-[#C5A059]"
                >
                  Enter Active Facilitator Suite
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setTheatreModeStep(1);
                      setCountProgress(0);
                    }}
                    className="flex-1 py-2 bg-transparent hover:bg-white/5 border border-gray-600 text-gray-300 text-[9.5px] font-mono uppercase tracking-wider font-bold cursor-pointer rounded-none transition-colors"
                  >
                    Replay Walkthrough
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setTheatreModeStep(null);
                      if (onResetSession) onResetSession();
                    }}
                    className="flex-1 py-2 bg-transparent hover:bg-rose-900/10 border border-rose-900/40 hover:border-rose-800 text-rose-400 text-[9.5px] font-mono uppercase tracking-wider font-bold cursor-pointer rounded-none transition-colors"
                  >
                    Reset Sandbox State
                  </button>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* BOTTOM FIXED CONTROLS BAR */}
        <footer className="border-t border-[#2C2C28] px-8 py-5 bg-[#131312] shrink-0 sticky bottom-0 z-20 flex justify-between items-center">
          <button
            type="button"
            disabled={theatreModeStep === 1}
            onClick={handlePrevStep}
            className={`px-4 py-2 text-[10px] font-mono uppercase font-bold tracking-wider rounded-none border transition-all cursor-pointer
              ${theatreModeStep === 1 
                ? 'opacity-30 border-gray-800 text-gray-600 cursor-not-allowed' 
                : 'bg-transparent text-gray-300 border-gray-650 hover:bg-white/5 hover:text-white'
              }
            `}
          >
            &larr; Prev Screen
          </button>

          {/* Simple step dot tracker */}
          <div className="hidden sm:flex space-x-1 font-mono text-[10px] text-gray-500 font-bold items-center">
            <span>EXHIBITION TIMELINE Progress:</span>
            <span className="text-[#C5A059] pl-1 font-extrabold">[{theatreModeStep} / 7]</span>
            <div className="w-24 bg-[#2A2A27] h-1.5 ml-2 relative">
              <div className="absolute left-0 top-0 h-full bg-[#C5A059]" style={{ width: `${(theatreModeStep / 7) * 100}%` }} />
            </div>
          </div>

          <button
            type="button"
            onClick={handleNextStep}
            className="px-5 py-2.5 bg-white hover:bg-gray-100 text-[#121211] border border-white font-mono text-[10px] uppercase tracking-widest font-extrabold cursor-pointer rounded-none transition-all flex items-center space-x-1.5"
          >
            <span>{theatreModeStep === 7 ? "Explore Active Suite &rarr;" : "Next Screen &rarr;"}</span>
          </button>
        </footer>

      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in text-[#1A1A1A]" id="facilitator-panel-container">
      
      {/* Simulation Master Header Status Board */}
      <div className="border-b border-[#E5E5E0] pb-6 mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase font-bold tracking-widest text-[#A58039]">Institutional Faculty Access</span>
          <h1 className="font-serif text-3xl font-bold tracking-tight text-[#1A1A1A] mt-1">Facilitator Intelligence Suite</h1>
          <p className="text-xs text-gray-500 mt-1">Record real-time behavioral insights, overwrite session variables, and auto-compile OECD growth documents.</p>
        </div>
        <div className="flex gap-2 flex-wrap items-center">
          <button
            onClick={() => setShowTeacherScript(true)}
            className="px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs uppercase font-extrabold tracking-widest bg-[#C5A059] text-[#1A1A1A] hover:bg-[#A58039] border border-[#A58039] cursor-pointer transition-all rounded-none flex items-center gap-1.5 shadow-sm"
          >
            <GraduationCap className="w-4 h-4" />
            <span>🎓 60-Min Teacher Companion Script</span>
          </button>
          {['console', 'roster', 'observations', 'reports', 'assets', 'insights'].map((tab) => (
            <button
               key={tab}
               onClick={() => setActiveSubTab(tab as any)}
               className={`px-3 py-1.5 md:px-4 md:py-2 text-[10px] md:text-xs uppercase font-bold tracking-widest border border-[#E5E5E0] cursor-pointer transition-all rounded-none
                ${activeSubTab === tab 
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs' 
                  : 'bg-white text-gray-600 hover:bg-gray-50'
                }
              `}
            >
              {tab === 'console' && '1. Pilot Command Center'}
              {tab === 'roster' && '2. APS Student Onboarding'}
              {tab === 'observations' && '3. Live Observation Notes'}
              {tab === 'reports' && '4. Growth Report Engine'}
              {tab === 'assets' && '5. Classroom Delivery Assets'}
              {tab === 'insights' && '6. Simulation Insights'}
            </button>
          ))}
        </div>
      </div>


      {successMsg && (
        <div className="mb-8 p-4 bg-[#EDF7ED] border border-[#C3E6CB] text-[#1E4620] text-xs font-semibold rounded-none flex items-start gap-3 shadow-xs animate-fade-in" id="facilitator-global-success-message">
          <CheckCircle2 className="w-5 h-5 text-[#2E7D32] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="block font-bold uppercase tracking-wider text-[10.5px]">OPERATION SUCCESSFUL</span>
            <span className="font-normal text-[11px] text-[#2E7D32] leading-relaxed block">{successMsg}</span>
          </div>
        </div>
      )}

      {validationError && (
        <div className="mb-8 p-4 bg-[#FDF2F2] border border-[#FDE8E8] text-[#9B1C1C] text-xs font-semibold rounded-none flex items-start gap-3 shadow-xs animate-fade-in" id="facilitator-global-error-message">
          <AlertTriangle className="w-5 h-5 text-[#C81E1E] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="block font-bold uppercase tracking-wider text-[10.5px]">CONFIGURATION ALERT</span>
            <span className="font-normal text-[11px] text-[#A51D24] leading-relaxed block">{validationError}</span>
          </div>
        </div>
      )}

      {/* Primary Grid: Classroom overview metrics */}
      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <div className="bg-white border-l-4 border-[#1A1A1A] p-5 rounded-none shadow-xs border border-y-[#E5E5E0] border-r-[#E5E5E0]">
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono">Total Cohort Pool</span>
          <div className="text-2xl font-bold text-[#1A1A1A] font-serif mt-1">50 Candidates</div>
          <span className="text-[10px] text-gray-400 font-light">5 Simulated Cohorts Linked</span>
        </div>

        <div className="bg-white border-l-4 border-[#C5A059] p-5 rounded-none shadow-xs border border-y-[#E5E5E0] border-r-[#E5E5E0]">
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono">Captured Observations</span>
          <div className="text-2xl font-bold text-[#1A1A1A] font-serif mt-1">{observations.length} Behaviors</div>
          <span className="text-[10px] text-gray-400 font-light">Continuous qualitative monitoring</span>
        </div>

        <div className="bg-white border-l-4 border-emerald-600 p-5 rounded-none shadow-xs border border-y-[#E5E5E0] border-r-[#E5E5E0]">
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono">Participation Density</span>
          <div className="text-2xl font-bold text-emerald-800 font-serif mt-1">{activeCohortPercentage}%</div>
          <span className="text-[10px] text-gray-400 font-light">Real-time presence tracking active</span>
        </div>

        <div className="bg-white border-l-4 border-amber-600 p-5 rounded-none shadow-xs border border-y-[#E5E5E0] border-r-[#E5E5E0]">
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono">Program Completion</span>
          <div className="text-2xl font-bold text-[#A58039] font-serif mt-1">{decisionCompleteness} / 15 Locks</div>
          <span className="text-[10px] text-gray-400 font-light">Active Simulation Progression</span>
        </div>
      </div>

      {/* Quick Snapshot Section */}
      <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-4 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 rounded-none shadow-xs" id="quick-snapshot-container">
        <div className="flex items-center gap-3">
          <div className="bg-[#1A1A1A] p-2 text-white">
            <Sliders className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-serif text-[11.5px] font-bold text-[#1A1A1A] uppercase tracking-wider">Quick Snapshot</h4>
            <p className="text-[10px] text-gray-500 font-light leading-snug">Real-time cohort roster status and consolidated team academic indicators.</p>
          </div>
        </div>
        
        <div className="flex gap-4 sm:gap-6 items-center flex-wrap sm:flex-nowrap w-full sm:w-auto">
          {/* Active Teams Metric */}
          <div className="flex items-center gap-2.5 bg-white border border-[#E5E5E0] px-3.5 py-2 grow sm:grow-0 sm:min-w-[140px]">
            <div className="bg-emerald-50 text-emerald-800 p-1.5 rounded-none border border-emerald-150">
              <Users className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[8px] uppercase font-bold tracking-wider text-gray-400 block font-mono">Active Teams</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-serif block">{teams.length} Groups</span>
            </div>
          </div>

          {/* Average Performance Score Metric */}
          <div className="flex items-center gap-2.5 bg-white border border-[#E5E5E0] px-3.5 py-2 grow sm:grow-0 sm:min-w-[170px]">
            <div className="bg-[#FAF6EC] text-[#A58039] p-1.5 rounded-none border border-[#F3EAD2]">
              <Award className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className="text-[8px] uppercase font-bold tracking-wider text-gray-400 block font-mono">Avg Performance Score</span>
              <span className="text-xs font-bold text-[#1A1A1A] font-serif block">
                {(() => {
                  const studentScores = teams.flatMap(t => t.students || []);
                  if (studentScores.length === 0) return '0%';
                  const totalSum = studentScores.reduce((acc, s) => {
                    const c = s.confidenceScore || 0;
                    const p = s.participationScore || 0;
                    const e = s.engagementScore || 0;
                    return acc + (c + p + e) / 3;
                  }, 0);
                  const avg = Math.round(totalSum / studentScores.length);
                  return `${avg}%`;
                })()}
              </span>
            </div>
          </div>

          {/* Gamified Leaderboard Toggle Card */}
          <button
            type="button"
            id="btn-leaderboard-toggle"
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className={`flex items-center gap-2.5 px-3.5 py-2 grow sm:grow-0 sm:min-w-[170px] border transition-all cursor-pointer rounded-none text-left focus:outline-none select-none
              ${showLeaderboard 
                ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-md' 
                : 'bg-white border-[#E5E5E0] text-[#1D1D1B] hover:bg-gray-50'
              }
            `}
          >
            <div className={`p-1.5 rounded-none border ${showLeaderboard ? 'bg-[#C5A059] border-[#C5A059] text-gray-950 font-black' : 'bg-[#FAF6EC] text-[#C5A059] border-[#F2E5C9]'}`}>
              <Trophy className="w-3.5 h-3.5" />
            </div>
            <div>
              <span className={`text-[8px] uppercase font-bold tracking-wider block font-mono ${showLeaderboard ? 'text-[#C5A059]' : 'text-gray-400'}`}>
                Simulation Gamification
              </span>
              <span className="text-xs font-bold font-serif block">
                {showLeaderboard ? 'Leaderboard: ON' : 'Toggle Leaderboard'}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* GAMIFIED LEADERBOARD CONTAINER */}
      <AnimatePresence>
        {showLeaderboard && (
          <motion.div
            id="gamified-leaderboard-panel"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden mb-8 border border-[#EBEAE4] bg-white relative"
          >
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C5A059]" />
            <div className="p-6 space-y-6">
              
              {/* Leaderboard Header Row */}
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-[#E5E5E0]">
                <div>
                  <div className="flex items-center space-x-2">
                    <Trophy className="w-5 h-5 text-[#C5A059]" />
                    <h3 className="font-serif text-lg font-bold text-[#1A1A1A]">
                      Top Performers Leaderboard
                    </h3>
                  </div>
                  <p className="text-[11px] text-gray-500 font-light mt-0.5">
                    Live classroom gamification console. Adjust individual XP/Metrics to reward outstanding arguments, high audit precision, and teamwork.
                  </p>
                </div>

                {/* Legend & Summary Info */}
                <div className="flex gap-2 flex-wrap text-[9px] font-mono text-gray-400">
                  <span className="bg-[#FAF7EC] text-[#A58039] border border-[#F0E6D2] px-2 py-1 uppercase font-bold">
                    🥇 Top 3 = Medaled
                  </span>
                  <span className="bg-slate-50 text-slate-800 border border-slate-200 px-2 py-1 uppercase font-bold">
                    ⚡ Live Scoring Enabled
                  </span>
                </div>
              </div>

              {/* Leaderboard Filters Bar */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                
                {/* Search query box */}
                <div className="md:col-span-4 relative">
                  <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search candidate or team..."
                    value={leaderboardSearch}
                    onChange={(e) => setLeaderboardSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-1.5 text-xs border border-[#E5E5E0] bg-[#FAFAF9] focus:bg-white text-gray-900 rounded-none focus:outline-none placeholder-gray-400 font-sans"
                  />
                  {leaderboardSearch && (
                    <button
                      onClick={() => setLeaderboardSearch('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-900 text-xs font-bold"
                    >
                      &times;
                    </button>
                  )}
                </div>

                {/* Role filter buttons or select */}
                <div className="md:col-span-5 flex flex-wrap gap-1.5">
                  <span className="text-[9px] font-mono uppercase tracking-wider font-extrabold text-gray-400 mr-1.5 self-center">
                    Filter Role:
                  </span>
                  {['all', 'Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setLeaderboardRoleFilter(r)}
                      className={`text-[9px] font-mono px-2 py-1.5 border uppercase transition-all rounded-none cursor-pointer
                        ${leaderboardRoleFilter === r
                          ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white font-bold'
                          : 'bg-white border-[#E5E5E0] text-gray-500 hover:text-gray-900'
                        }
                      `}
                    >
                      {r === 'all' ? 'All Roles' : r}
                    </button>
                  ))}
                </div>

                {/* Sort key selector */}
                <div className="md:col-span-3 flex justify-end space-x-1 w-full">
                  <span className="text-[9px] font-mono uppercase tracking-wider font-extrabold text-gray-400 mr-2 self-center">
                    Sort Index:
                  </span>
                  <select
                    value={leaderboardSortKey}
                    onChange={(e) => setLeaderboardSortKey(e.target.value as any)}
                    className="text-[10px] uppercase font-mono tracking-wider font-bold py-1.5 px-2 bg-white border border-[#E5E5E0] outline-none text-gray-700 cursor-pointer rounded-none"
                  >
                    <option value="overall">🏆 Overall Score</option>
                    <option value="participation">🤝 Participation</option>
                    <option value="confidence">🧠 Confidence</option>
                    <option value="engagement">🔥 Engagement</option>
                  </select>
                </div>

              </div>

              {/* Leaderboard Cards Grid */}
              <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                {leaderboardEntries.length === 0 ? (
                  <div className="py-12 border border-dashed border-[#E5E5E0] bg-[#FAFAF9] text-center text-gray-400 font-light text-xs rounded-none">
                    <Trophy className="w-8 h-8 text-gray-300 mx-auto mb-2.5" />
                    No students found matching your criteria. Try adjusting the search filters or class rosters.
                  </div>
                ) : (
                  (showAllLeaderboard ? leaderboardEntries : leaderboardEntries.slice(0, 8)).map((entry, idx) => {
                    const place = idx + 1;
                    const overallPercent = entry.overallScore;
                    
                    // Specific class background tags for visual richness
                    let medaledBg = "bg-white border-[#E5E5E0]";
                    let placeBadge = (
                      <span className="w-6 h-6 flex items-center justify-center rounded-full bg-gray-100 text-gray-500 text-xs font-bold font-mono">
                        {place}
                      </span>
                    );

                    if (place === 1) {
                      medaledBg = "bg-gradient-to-r from-[#FFFDF5] to-[#FAF8F0] border-[#EAD093]";
                      placeBadge = (
                        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#C5A059] text-gray-950 text-xs font-bold shadow-md shadow-[#C5A059]/20" title="1st Place (Gold)">
                          🥇
                        </span>
                      );
                    } else if (place === 2) {
                      medaledBg = "bg-gradient-to-r from-slate-50 to-slate-100 border-[#C5CACF]";
                      placeBadge = (
                        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-slate-400 text-white text-xs font-bold shadow-md shadow-slate-400/25" title="2nd Place (Silver)">
                          🥈
                        </span>
                      );
                    } else if (place === 3) {
                      medaledBg = "bg-gradient-to-r from-[#FCFBF8] to-[#FAF6F2] border-[#D1B190]";
                      placeBadge = (
                        <span className="w-7 h-7 flex items-center justify-center rounded-full bg-[#B47E53] text-white text-xs font-bold shadow-md shadow-[#B47E53]/25" title="3rd Place (Bronze)">
                          🥉
                        </span>
                      );
                    }

                    // Role labels color keys
                    let roleTagClasses = "bg-slate-100 text-slate-800 border-slate-200";
                    if (entry.student.role === 'Team Lead') roleTagClasses = "bg-gray-950 text-white border-gray-900";
                    else if (entry.student.role === 'Strategy Lead') roleTagClasses = "bg-emerald-50 text-emerald-800 border-emerald-200";
                    else if (entry.student.role === 'Risk Lead') roleTagClasses = "bg-rose-50 text-rose-800 border-rose-200";
                    else if (entry.student.role === 'Communication Lead') roleTagClasses = "bg-blue-50 text-blue-800 border-blue-200";
                    else if (entry.student.role === 'Reflection Lead') roleTagClasses = "bg-amber-50 text-amber-800 border-amber-200";

                    return (
                      <div
                        key={entry.student.id}
                        className={`p-4 border transition-all flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 rounded-none ${medaledBg}`}
                      >
                        {/* LEFT: rank and student details */}
                        <div className="flex items-center space-x-3.5">
                          <div className="shrink-0 flex items-center justify-center w-8">
                            {placeBadge}
                          </div>

                          <div className="space-y-0.5">
                            <div className="flex items-center space-x-2 flex-wrap">
                              <span className="font-serif text-sm font-bold text-gray-950">
                                {entry.student.name}
                              </span>
                              <span className="text-[10px] text-gray-400 font-mono">
                                ({entry.student.rollNumber || 'APSCOH'})
                              </span>
                              <span className={`text-[8px] font-mono px-1.5 py-0.5 uppercase border rounded-none font-bold ${roleTagClasses}`}>
                                {entry.student.role}
                              </span>
                            </div>
                            
                            <div className="text-[10px] text-gray-500 font-light flex items-center space-x-2">
                              <span>Cooperative:</span> 
                              <span className="font-bold text-gray-700 underline decoration-gray-300">
                                {entry.team.name}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* CENTER: actual live scores readouts with nice indicators */}
                        <div className="grid grid-cols-3 gap-6 shrink-0 lg:max-w-xs w-full lg:w-auto">
                          
                          {/* Participation score */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono text-gray-400 uppercase">
                              <span>Participation</span>
                              <span className="font-bold text-gray-700">{entry.student.participationScore}%</span>
                            </div>
                            <div className="h-1 bg-gray-100 rounded-none overflow-hidden relative border border-gray-100">
                              <div className="h-full bg-emerald-600" style={{ width: `${entry.student.participationScore}%` }} />
                            </div>
                            {/* Live quick adjustments */}
                            <div className="flex justify-between items-center bg-gray-50/50 hover:bg-gray-50 p-0.5 border border-gray-100">
                              <button
                                type="button"
                                title="Subtract Point"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'participation', -5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-[#FFEBEB] text-gray-500 hover:text-[#9B1C1C] border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-[7.5px] font-mono font-bold text-gray-400">Live P.</span>
                              <button
                                type="button"
                                title="Award Bonus Points"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'participation', 5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-emerald-50 text-gray-500 hover:text-emerald-700 border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Confidence score */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono text-gray-400 uppercase">
                              <span>Confidence</span>
                              <span className="font-bold text-gray-700">{entry.student.confidenceScore}%</span>
                            </div>
                            <div className="h-1 bg-gray-100 rounded-none overflow-hidden relative border border-gray-100">
                              <div className="h-full bg-indigo-600" style={{ width: `${entry.student.confidenceScore}%` }} />
                            </div>
                            {/* Live quick adjustments */}
                            <div className="flex justify-between items-center bg-gray-50/50 hover:bg-gray-50 p-0.5 border border-gray-100">
                              <button
                                type="button"
                                title="Subtract Point"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'confidence', -5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-[#FFEBEB] text-gray-500 hover:text-[#9B1C1C] border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-[7.5px] font-mono font-bold text-gray-400">Live C.</span>
                              <button
                                type="button"
                                title="Award Bonus Points"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'confidence', 5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-emerald-50 text-gray-500 hover:text-emerald-700 border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          {/* Engagement score */}
                          <div className="space-y-1">
                            <div className="flex justify-between text-[8px] font-mono text-gray-400 uppercase">
                              <span>Engagement</span>
                              <span className="font-bold text-gray-700">{entry.student.engagementScore}%</span>
                            </div>
                            <div className="h-1 bg-gray-100 rounded-none overflow-hidden relative border border-gray-100">
                              <div className="h-full bg-amber-600" style={{ width: `${entry.student.engagementScore}%` }} />
                            </div>
                            {/* Live quick adjustments */}
                            <div className="flex justify-between items-center bg-gray-50/50 hover:bg-gray-50 p-0.5 border border-gray-100">
                              <button
                                type="button"
                                title="Subtract Point"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'engagement', -5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-[#FFEBEB] text-gray-500 hover:text-[#9B1C1C] border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-[7.5px] font-mono font-bold text-gray-400">Live E.</span>
                              <button
                                type="button"
                                title="Award Bonus Points"
                                onClick={() => handleAwardBonusPoints(entry.student.id, 'engagement', 5)}
                                className="w-4 h-4 flex items-center justify-center bg-white hover:bg-emerald-50 text-gray-500 hover:text-emerald-700 border border-[#E5E5E0] text-[8px] font-black rounded-none transition-all cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>

                        </div>

                        {/* RIGHT: Big Overall score readout & live visual points reward feedback */}
                        <div className="flex items-center space-x-4 lg:w-40 justify-start lg:justify-end shrink-0 border-t lg:border-t-0 border-gray-150 pt-2 lg:pt-0">
                          
                          <div className="text-left lg:text-right">
                            <span className="text-[7.5px] font-mono uppercase tracking-widest text-[#A58039] font-bold block">Overall XP</span>
                            <span className="font-serif text-lg font-black text-gray-950 font-mono tracking-tighter">
                              {overallPercent}%
                            </span>
                          </div>

                          <div className="flex space-x-1">
                            <button
                              type="button"
                              onClick={() => {
                                handleAwardBonusPoints(entry.student.id, 'participation', 5);
                                handleAwardBonusPoints(entry.student.id, 'engagement', 5);
                              }}
                              className="px-2 py-1.5 bg-amber-50 hover:bg-amber-100 text-[#A58039] border border-[#F2E5C9] font-mono text-[8px] font-extrabold uppercase shrink-0 rounded-none cursor-pointer transition-all flex items-center space-x-1"
                              title="Award +5 to all metrics (Team Bonus)"
                            >
                              <Zap className="w-3 h-3" />
                              <span>BOOST ALL (+5)</span>
                            </button>
                          </div>

                        </div>

                      </div>
                    );
                  })
                )}
              </div>

              {/* Show All / Show Less Leaderboard Pagination toggler */}
              {leaderboardEntries.length > 8 && (
                <div className="flex justify-center pt-3 border-t border-[#E5E5E0]">
                  <button
                    type="button"
                    onClick={() => setShowAllLeaderboard(!showAllLeaderboard)}
                    className="px-4 py-2 bg-transparent hover:bg-[#FAF9F5] border border-[#1A1A1A] font-mono text-[9px] uppercase tracking-wider font-extrabold rounded-none cursor-pointer transition-all"
                  >
                    {showAllLeaderboard ? '▲ Show Top 8 Only' : `▼ Show All ${leaderboardEntries.length} Cohort Candidates`}
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= TAB 1: PILOT COMMAND CENTER ================= */}
      {activeSubTab === 'console' && (
        <div className="space-y-8 animate-fade-in">
          
          {/* THE CLASSROOM TIMER ENGINE ROW */}
          <div className="bg-white border border-[#E5E5E0] p-6 rounded-none relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#1A1A1A]"></div>
            <div className="flex flex-col lg:flex-row gap-8 items-stretch justify-between">
              
              {/* Left stage information & Pipeline tracker */}
              <div className="space-y-4 lg:max-w-md flex-1">
                <div>
                  <span className="text-[9px] bg-amber-50 border border-amber-200 text-amber-800 px-2 py-0.5 uppercase tracking-wider font-bold">
                    Classroom Timer Engine
                  </span>
                  <h3 className="text-xl font-serif text-[#1A1A1A] font-bold mt-1">
                    {TIMER_STAGES[timerActiveStageIndex].name}
                  </h3>
                  <p className="text-xs text-gray-500 font-light leading-relaxed mt-1">
                    {TIMER_STAGES[timerActiveStageIndex].subtitle}
                  </p>
                </div>

                {/* Segmented Auto-Advancement Control */}
                <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] uppercase font-bold text-gray-700 tracking-wider font-mono">Stage Advancement Strategy:</span>
                    <span className="text-[9px] font-mono font-bold text-[#A58039] bg-[#FDF9ED] px-1.5 py-0.5 border border-[#EAD8A0]">
                      {autoAdvance ? 'Auto-Advance' : 'Manual Conf'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      onClick={() => setAutoAdvance(true)}
                      className={`text-[9px] font-mono font-bold py-1.5 transition-all uppercase rounded-none cursor-pointer focus:outline-none border
                        ${autoAdvance 
                          ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                          : 'bg-white text-gray-400 border-[#E5E5E0] hover:text-gray-700'
                        }
                      `}
                    >
                      Auto-Advance ON
                    </button>
                    <button
                      type="button"
                      onClick={() => setAutoAdvance(false)}
                      className={`text-[9px] font-mono font-bold py-1.5 transition-all uppercase rounded-none cursor-pointer focus:outline-none border
                        ${!autoAdvance 
                          ? 'bg-[#A58039] text-white border-[#A58039]' 
                          : 'bg-white text-gray-400 border-[#E5E5E0] hover:text-gray-700'
                        }
                      `}
                    >
                      Manual Hold
                    </button>
                  </div>
                  <p className="text-[9.5px] text-gray-400 leading-normal font-sans pt-0.5">
                    {autoAdvance 
                      ? 'Once the active timer expires, the session will smoothly move to the next sequential stage.' 
                      : 'Requires explicit administrator confirmation to transition. Timer stops and flashes when complete.'
                    }
                  </p>
                </div>
              </div>

              {/* Center digital stopwatch readout & offset adjustments */}
              <div className="flex-1 flex flex-col items-center justify-between p-5 bg-[#F7F7F5] border border-[#E5E5E0] text-center rounded-none relative">
                <div className="w-full">
                  <span className="text-[9px] uppercase tracking-widest text-[#8A8A85] block font-mono font-bold font-sans">Session Status & Countdown</span>
                  
                  {timerSecondsLeft === 0 && !timerIsRunning && timerActiveStageIndex < TIMER_STAGES.length - 1 ? (
                    <div className="bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1.5 text-center leading-tight mt-2 animate-pulse rounded-none">
                      <span className="text-[10px] uppercase font-bold font-mono tracking-wider block text-amber-805">Stage Completed</span>
                      <span className="text-[9px]">Awaiting manual confirmation to advance to the next stage.</span>
                    </div>
                  ) : timerSecondsLeft === 0 && !timerIsRunning && timerActiveStageIndex === TIMER_STAGES.length - 1 ? (
                    <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 px-3 py-1.5 text-center leading-tight mt-2 rounded-none">
                      <span className="text-[10px] uppercase font-bold font-mono tracking-wider block">Session Concluded</span>
                      <span className="text-[9px]">All analytical stages are completed.</span>
                    </div>
                  ) : null}

                  <div className="text-4xl font-bold text-gray-950 font-mono tracking-normal mt-2 select-none">
                    {formatTimerTime(timerSecondsLeft)}
                  </div>
                  
                  {timerExtensionSeconds > 0 && (
                    <span className="text-[9px] text-emerald-750 font-bold block mt-0.5 font-mono">
                      (+{formatTimerTime(timerExtensionSeconds)} Extended)
                    </span>
                  )}
                  
                  {/* Progress bar */}
                  <div className="w-full bg-gray-200 h-1.5 mt-3 rounded-none overflow-hidden">
                    <div 
                      className="h-full transition-all duration-1000"
                      style={{ 
                        width: `${timerSecondsLeft === 0 ? 0 : (timerSecondsLeft / (TIMER_STAGES[timerActiveStageIndex].defaultMin * 60 + timerExtensionSeconds)) * 100}%`,
                        backgroundColor: TIMER_STAGES[timerActiveStageIndex].color
                      }}
                    />
                  </div>
                </div>

                {/* Direct time manipulation triggers */}
                <div className="w-full pt-3 mt-3 border-t border-gray-200">
                  <span className="text-[8px] uppercase font-mono tracking-wider text-gray-400 block mb-1.5">Direct Time Adjustments</span>
                  <div className="grid grid-cols-4 gap-1">
                    <button
                      type="button"
                      onClick={() => modifyTimerSeconds(-60)}
                      className="py-1 text-[9px] bg-white border border-[#E5E5E0] text-gray-700 hover:bg-gray-50 uppercase font-bold font-mono rounded-none cursor-pointer focus:outline-none"
                    >
                      -1m
                    </button>
                    <button
                      type="button"
                      onClick={() => modifyTimerSeconds(60)}
                      className="py-1 text-[9px] bg-white border border-[#E5E5E0] text-gray-700 hover:bg-gray-50 uppercase font-bold font-mono rounded-none cursor-pointer focus:outline-none"
                    >
                      +1m
                    </button>
                    <button
                      type="button"
                      onClick={() => modifyTimerSeconds(300)}
                      className="py-1 text-[9px] bg-white border border-[#E5E5E0] text-gray-700 hover:bg-gray-50 uppercase font-bold font-mono rounded-none cursor-pointer focus:outline-none"
                    >
                      +5m
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTimerSecondsLeft(TIMER_STAGES[timerActiveStageIndex].defaultMin * 60);
                        setTimerExtensionSeconds(0);
                      }}
                      className="py-1 text-[8.5px] bg-white border border-rose-200 text-rose-700 hover:bg-rose-50 uppercase font-bold font-mono rounded-none cursor-pointer focus:outline-none"
                      title="Reset Stage Time"
                    >
                      Reset
                    </button>
                  </div>
                </div>
              </div>

              {/* Right control triggers */}
              <div className="flex flex-col justify-between gap-3 min-w-[220px] flex-1">
                <div className="space-y-2">
                  <span className="text-[9px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono pl-0.5">Session Controls</span>
                  {timerIsRunning ? (
                    <button 
                      type="button"
                      onClick={pauseTimer}
                      className="w-full py-2.5 bg-gray-800 text-white hover:bg-gray-900 border-none font-bold uppercase text-[10px] tracking-widest rounded-none cursor-pointer focus:outline-none text-center flex items-center justify-center space-x-2"
                      id="btn-pause-lab"
                    >
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Lab Session</span>
                    </button>
                  ) : (
                    <button 
                      type="button"
                      onClick={startTimer}
                      className="w-full py-2.5 bg-[#C5A059] text-white hover:bg-[#A58039] border-none font-bold uppercase text-[10px] tracking-widest rounded-none cursor-pointer focus:outline-none text-center flex items-center justify-center space-x-2"
                      id="btn-start-lab"
                    >
                      <Play className="w-3.5 h-3.5" />
                      <span>Start Lab Session</span>
                    </button>
                  )}
                  
                  <button 
                    type="button"
                    onClick={extendTimer}
                    className="w-full py-2 border border-[#E5E5E0] text-gray-700 bg-white hover:bg-gray-50 font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none flex items-center justify-center space-x-1"
                  >
                    <Plus className="w-3 h-3 text-[#C5A059]" />
                    <span>Quick Extend (+2m)</span>
                  </button>

                  <button 
                    type="button"
                    onClick={advanceTimerStage}
                    disabled={timerActiveStageIndex >= TIMER_STAGES.length - 1}
                    className={`w-full py-2 bg-transparent border border-gray-900 text-gray-950 font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none flex items-center justify-center space-x-1
                      ${timerActiveStageIndex >= TIMER_STAGES.length - 1 ? 'opacity-35 cursor-not-allowed' : 'hover:bg-gray-100'}
                    `}
                  >
                    <span>Skip To Next Stage →</span>
                  </button>

                  <button 
                    type="button"
                    onClick={onToggleLock}
                    className={`w-full py-2 font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none flex items-center justify-center space-x-1.5 border
                      ${isLocked 
                        ? 'bg-amber-100 text-[#713F12] border-amber-300 hover:bg-amber-150' 
                        : 'bg-white text-gray-700 border-[#E5E5E0] hover:bg-gray-50'
                      }
                    `}
                    id="btn-toggle-classroom-lock"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>{isLocked ? '🔒 UNLOCK CLASSROOM' : '🔓 LOCK CLASSROOM'}</span>
                  </button>

                  <button 
                    type="button"
                    onClick={() => setShowProjector(true)}
                    className="w-full py-2 bg-[#1A1A1A] hover:bg-brand-navy text-white border border-[#C5A059] font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none flex items-center justify-center space-x-1.5"
                    id="btn-open-projector"
                  >
                    <Presentation className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>📺 OPEN PROJECTOR MODE</span>
                  </button>
                </div>

                <div className="p-2.5 bg-[#FCFCFB] border border-[#E5E5E0] border-l-2 border-l-[#C5A059] text-[9.5px] text-[#A58039] font-light leading-normal">
                  <strong className="text-[#1A1A1A] font-mono text-[9px] uppercase font-bold block mb-0.5">Tactical Safety Hold:</strong>
                  Ensure student teams have committed their latest stances inside the ledger before skipping to consequences.
                </div>
              </div>

            </div>

            {/* Premium session stage map */}
            <div className="mt-6 pt-4 border-t border-gray-200">
              <span className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 block font-mono mb-2">Sim Stage Timeline & Overrules (Interactive)</span>
              <div className="grid grid-cols-2 md:grid-cols-7 gap-2">
                {TIMER_STAGES.map((stg, sIdx) => {
                  const isCompleted = sIdx < timerActiveStageIndex;
                  const isActive = sIdx === timerActiveStageIndex;
                  
                  let borderClass = 'border-gray-200';
                  let bgClass = 'bg-white text-gray-500';
                  
                  if (isCompleted) {
                    borderClass = 'border-[#EAD8A0]';
                    bgClass = 'bg-[#FDF9ED] text-[#A58039]';
                  } else if (isActive) {
                    borderClass = 'border-[#1A1A1A]';
                    bgClass = 'bg-[#1A1A1A] text-white';
                  }
                  
                  return (
                    <button
                      key={stg.name}
                      type="button"
                      onClick={() => setSpecificStage(sIdx)}
                      className={`p-2 border rounded-none text-left flex flex-col justify-between transition-all hover:scale-[1.01] hover:shadow-xs cursor-pointer focus:outline-none h-18
                        ${borderClass} ${bgClass}
                      `}
                    >
                      <div className="flex justify-between items-center w-full">
                        <span className="text-[8px] font-mono font-bold tracking-widest uppercase opacity-75">STG 0{sIdx + 1}</span>
                        {isCompleted && <CheckCircle2 className="w-3" />}
                        {isActive && <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping" />}
                      </div>
                      <div className="mt-1">
                        <span className="text-[9.5px] uppercase font-bold leading-none block line-clamp-1">{stg.name.split(': ')[1]}</span>
                        <span className="text-[7.5px] font-mono tracking-tight block mt-0.5 font-light opacity-80">{stg.defaultMin} mins</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Facilitator Stage Playbook & Guidance Companion Checklist */}
            <div className="mt-6 p-4 bg-[#F9F9F8] border border-[#E5E5E0] relative shadow-xs animate-fade-in" id="live-stage-companion-playbook">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#A58039]"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-[#E5E5E0] pb-2.5 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className="bg-[#1A1A1A] text-white p-1.5 flex items-center justify-center">
                    <Award className="w-4 h-4 text-[#C5A059]" />
                  </div>
                  <div>
                    <h4 className="font-serif text-[11px] font-bold text-[#1A1A1A] uppercase tracking-wider">
                      Live Faculty Stage Companion Playbook
                    </h4>
                    <p className="text-[9.5px] text-gray-400 font-light leading-none mt-0.5">Pedagogical recommendations and operational flow verification checklist.</p>
                  </div>
                </div>

                {/* State Completion Metrics badge */}
                {(() => {
                  const playbook = STAGE_PLAYBOOKS[timerActiveStageIndex] || STAGE_PLAYBOOKS[0];
                  const total = playbook.prompts.length;
                  const checkedCount = playbook.prompts.filter((_, pIdx) => 
                    !!companionCompleted[`stage-${timerActiveStageIndex}-chk-${pIdx}`]
                  ).length;
                  const isAllChecked = checkedCount === total;

                  return (
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-mono uppercase bg-white border border-[#E5E5E0] px-2 py-0.5 font-bold text-gray-500">
                        {checkedCount} / {total} Verified
                      </span>
                      {isAllChecked ? (
                        <span className="text-[8.5px] font-mono uppercase bg-emerald-50 text-emerald-800 border border-emerald-250 px-2 py-0.5 font-bold animate-pulse flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Playbook Clear
                        </span>
                      ) : (
                        <span className="text-[8.5px] font-mono uppercase bg-amber-50 text-amber-800 border border-amber-250 px-2 py-0.5 font-bold">
                          Conducting Stage
                        </span>
                      )}
                    </div>
                  );
                })()}
              </div>

              {/* Learning objective of the active stage */}
              <div className="mb-4 bg-white border border-[#EBEBE8] p-3 text-[11px] font-sans text-gray-650 leading-relaxed font-sans">
                <strong className="text-[#1A1A1A] font-serif uppercase tracking-wide text-[10px] block mb-1">
                  🎯 Stage Core Purpose & Goal:
                </strong>
                {STAGE_PLAYBOOKS[timerActiveStageIndex]?.goals}
              </div>

              {/* WHAT TO SAY: Actionable Facilitator Script */}
              <div className="mb-4 bg-[#FCFAF5] border-l-4 border-[#C5A059] border-y border-r border-[#F1E1C6] p-4 shadow-2xs" id="what-to-say-companion-section">
                <div className="flex items-center gap-2 mb-1.5">
                  <MessageSquare className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span className="text-[10px] font-mono font-extrabold uppercase text-[#A58039] tracking-wider">
                    📢 WHAT TO SAY (ACTIONABLE SCRIPT FOR COHORT)
                  </span>
                </div>
                <p className="text-[13px] font-serif font-black text-[#1A1A1A] leading-snug tracking-tight">
                  "{STAGE_PLAYBOOKS[timerActiveStageIndex]?.whatToSay}"
                </p>
              </div>

              {/* What Rahul Should Say Right Now */}
              <div className="mb-4 grid sm:grid-cols-2 gap-4 bg-white border border-[#E5E5E0] p-4 shadow-xs" id="rahul-verbal-guidance-prompts">
                <div className="border-l-4 border-emerald-600 pl-3">
                  <span className="text-[9px] font-mono font-extrabold uppercase text-emerald-700 block tracking-wider">
                    📢 What Rahul Should Say (ASK THE COHORT)
                  </span>
                  <p className="text-[12.5px] font-serif font-bold text-[#1A1A1A] mt-1.5 leading-snug">
                    "{STAGE_PLAYBOOKS[timerActiveStageIndex]?.sayAsk}"
                  </p>
                </div>
                <div className="border-l-4 border-rose-500 pl-3 bg-rose-50/10 py-1 pr-2">
                  <span className="text-[9px] font-mono font-extrabold uppercase text-rose-700 block tracking-wider">
                    ❌ What Rahul Should AVOID Saying
                  </span>
                  <p className="text-[11px] font-light text-gray-500 mt-1 leading-relaxed">
                    {STAGE_PLAYBOOKS[timerActiveStageIndex]?.sayAvoid}
                  </p>
                </div>
              </div>

              {/* Instructions checklist */}
              <div className="grid sm:grid-cols-3 gap-4">
                {STAGE_PLAYBOOKS[timerActiveStageIndex]?.prompts.map((promptText, pIdx) => {
                  const chkId = `stage-${timerActiveStageIndex}-chk-${pIdx}`;
                  const isChecked = !!companionCompleted[chkId];

                  return (
                    <label 
                      key={pIdx} 
                      className={`flex items-start gap-2.5 p-3 bg-white border border-[#E5E5E0] hover:border-gray-300 transition-colors cursor-pointer select-none rounded-none
                        ${isChecked ? 'bg-[#FCFAF2] border-[#EAD8A0]/60' : ''}
                      `}
                    >
                      <input 
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleCompanionCheckbox(chkId)}
                        className="mt-0.5 h-4 w-4 accent-[#1A1A1A] cursor-pointer"
                      />
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-mono font-extrabold uppercase text-gray-400 block">
                          Step 0{pIdx + 1} Action
                        </span>
                        <p className={`text-[10px] leading-relaxed text-gray-600 font-light ${isChecked ? 'line-through text-gray-300' : ''}`}>
                          {promptText}
                        </p>
                      </div>
                    </label>
                  );
                })}
              </div>

              {/* Prompt helper alert */}
              <div className="mt-3.5 flex justify-between items-center bg-amber-50/40 border border-[#F3EAD2]/40 px-3 py-1.5 text-[9px] font-mono text-[#A58039] gap-3">
                <span>💡 Checking these off will save your instructional progress locally across class logins.</span>
                <button 
                  type="button" 
                  onClick={() => {
                    const nextKeys = { ...companionCompleted };
                    STAGE_PLAYBOOKS[timerActiveStageIndex]?.prompts.forEach((_, pIdx) => {
                      nextKeys[`stage-${timerActiveStageIndex}-chk-${pIdx}`] = true;
                    });
                    setCompanionCompleted(nextKeys);
                  }}
                  className="bg-white hover:bg-gray-100 text-[#A58039] border border-[#EAD8A0] font-mono px-2 py-0.5 uppercase font-bold text-[8.5px] cursor-pointer shrink-0"
                >
                  ⚡ Bulk Check Stage
                </button>
              </div>

              {/* Principal Observation Quality Indicators Section */}
              <div className="mt-4 border-t border-[#E5E5E0] pt-4" id="principal-observations-alignment">
                <div className="flex justify-between items-center mb-2.5">
                  <span className="text-[9.5px] uppercase font-mono font-bold text-gray-500 tracking-wider flex items-center gap-1.5 font-sans">
                    <CheckSquare className="w-3.5 h-3.5 text-[#A58039]" />
                    Principal Observation Notes & Educational Quality Indicators
                  </span>
                  <span className="text-[8.5px] font-mono text-[#A58039] bg-[#FCFAF2] px-2 py-0.5 border border-[#EAD8A0]/50 font-bold uppercase">
                    Observer Framework
                  </span>
                </div>

                <div className="bg-white border border-[#EBEBE8] p-3 rounded-none space-y-2">
                  <div className="text-[9px] text-gray-400 font-mono leading-none">
                    🔑 ASSESSORS & VISITORS: Live classroom evaluation markers activated in this module:
                  </div>
                  
                  <div className="grid sm:grid-cols-3 gap-3">
                    {STAGE_OBSERVATION_CHECKLIST[timerActiveStageIndex]?.indicators.map((indicator, indIdx) => (
                      <div key={indIdx} className="flex items-start gap-2 text-[10px] text-gray-700 bg-[#FAF7F2] border border-[#EBE8DF] p-2 font-light leading-snug">
                        <CheckCircle2 className="w-3 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{indicator}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* LOWER SECTION GRID */}
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Facilitator Action Console (Left) */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              <h4 className="font-serif text-xs uppercase tracking-widest font-bold text-[#1A1A1A] mb-4 border-b border-gray-100 pb-2 flex items-center gap-1.5 pl-2">
                <Sliders className="w-4 h-4 text-[#C5A059]" /> Session Constants
              </h4>
              
              <div className="space-y-5 pl-2">
                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Quick Search / Filter Teams</label>
                  <div className="relative mb-2">
                    <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Type team name..."
                      value={teamSearchQuery}
                      onChange={(e) => setTeamSearchQuery(e.target.value)}
                      className="w-full bg-[#F7F7F5] border border-[#E5E5E0] pl-8 pr-7 py-1.5 text-xs text-[#1A1A1A] placeholder-gray-400 focus:outline-none focus:border-[#1C1C1C] rounded-none font-sans"
                    />
                    {teamSearchQuery && (
                      <button
                        type="button"
                        onClick={() => setTeamSearchQuery('')}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-mono font-bold focus:outline-none border-none bg-transparent cursor-pointer"
                      >
                        &times;
                      </button>
                    )}
                  </div>
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Target Assessment Team</label>
                  <select
                    value={activeTeamId}
                    onChange={(e) => onChangeActiveTeam(e.target.value)}
                    className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-xs font-bold px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer focus:ring-0"
                  >
                    {teams.filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase())).length === 0 ? (
                      <option value="" disabled>No matching teams</option>
                    ) : (
                      teams
                        .filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase()))
                        .map((t) => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))
                    )}
                  </select>
                </div>

                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[9px] uppercase font-bold text-gray-400">Simulation Tension Factor</label>
                    <span className="text-[8px] font-mono font-bold tracking-widest text-[#C5A059] uppercase animate-pulse">
                      Hover for info
                    </span>
                  </div>
                  <div className="relative flex gap-2">
                    <AnimatePresence>
                      {hoveredLevel && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 5, scale: 0.97 }}
                          transition={{ duration: 0.15, ease: 'easeOut' }}
                          className="absolute z-50 bottom-[125%] left-0 right-0 bg-[#1A1A1A] border border-[#2E2E2E] shadow-xl p-3 text-white text-xs pointer-events-none rounded-none"
                        >
                          <div 
                            className="absolute top-full w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[6px] border-t-[#1A1A1A] transition-all duration-200" 
                            style={{ 
                              left: hoveredLevel === 'Normal' ? '16.66%' : hoveredLevel === 'Urgent' ? '50%' : '83.33%',
                              transform: 'translateX(-50%)'
                            }}
                          />
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-serif text-[11px] font-bold tracking-wider uppercase text-white flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${
                                hoveredLevel === 'Normal' ? 'bg-emerald-500' : hoveredLevel === 'Urgent' ? 'bg-amber-500' : 'bg-red-500'
                              }`} />
                              {hoveredLevel} Setting
                            </span>
                            <span className="font-mono text-[8px] bg-[#2E2E2E] text-gray-300 px-1.5 py-0.5 uppercase tracking-wider font-bold">
                              {ESCALATION_DETAILS[hoveredLevel].title}
                            </span>
                          </div>
                          
                          <div className="text-[10px] text-gray-300 mt-1 font-sans leading-relaxed">
                            {ESCALATION_DETAILS[hoveredLevel].desc}
                          </div>

                          <div className="mt-2.5 border-t border-[#2E2E2E] pt-2 space-y-1 font-mono text-[8.5px] text-gray-400">
                            <div className="flex justify-between">
                              <span className="uppercase text-gray-500">Timer Shift:</span>
                              <span className="text-white font-medium">{ESCALATION_DETAILS[hoveredLevel].timerEffect}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="uppercase text-gray-500">Risk Severity:</span>
                              <span className="text-white font-medium">{ESCALATION_DETAILS[hoveredLevel].riskLevel}</span>
                            </div>
                            <div className="flex justify-between items-start">
                              <span className="uppercase text-gray-500 mr-2 shrink-0">Impact:</span>
                              <span className="text-white text-right leading-tight font-sans text-[9px]">{ESCALATION_DETAILS[hoveredLevel].shocks}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {['Normal', 'Urgent', 'Critical'].map((level) => (
                      <button
                        key={level}
                        onMouseEnter={() => setHoveredLevel(level as any)}
                        onMouseLeave={() => setHoveredLevel(null)}
                        onClick={() => onChangeEscalationLevel(level as any)}
                        className={`flex-1 py-1.5 px-3 border text-[10px] uppercase font-bold tracking-wider rounded-none cursor-pointer transition-all
                          ${escalationLevel === level 
                            ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white shadow-xs' 
                            : 'bg-[#F7F7F5] border-transparent text-gray-500 hover:bg-gray-200'
                          }
                        `}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                  <p className="text-[9px] text-[#8A8A85] mt-1.5 leading-tight font-light">
                    Tension level scales simulated consequence prompts, timing loops, and crisis parameters across student logs.
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-2">
                  <label className="text-[9px] uppercase font-bold text-gray-400 block">Classroom Metric Overrides</label>
                  <div className="flex gap-2">
                    <button
                      onClick={() => adjustAllScores('up')}
                      className="flex-1 py-2 border border-emerald-300 text-emerald-800 bg-emerald-50 hover:bg-emerald-100 font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none"
                    >
                      + Boost All (Cohort)
                    </button>
                    <button
                      onClick={() => adjustAllScores('down')}
                      className="flex-1 py-2 border border-rose-300 text-rose-800 bg-rose-50 hover:bg-rose-100 font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none"
                    >
                      - Deduct All (Cohort)
                    </button>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-4 space-y-3 bg-[#FCFAF5]/80 p-3 border border-[#F1E1C6]/85" id="principal-and-trial-sandbox-box">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-4 h-4 text-[#C5A059]" />
                    <span className="text-[10px] text-[#A58039] font-mono uppercase font-bold tracking-wider">
                      Executive Principal & Trial Sandbox
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handlePrincipalDemoMode}
                    className="w-full py-3 bg-[#1A1A1A] hover:bg-[#2C2C2A] text-white text-[10px] font-mono uppercase tracking-widest font-extrabold cursor-pointer rounded-none shadow-md transition-all flex items-center justify-center gap-1.5 border border-transparent"
                  >
                    👑 Activate Principal Demo Mode
                  </button>

                  <button
                    type="button"
                    onClick={injectDemoSimulationProgress}
                    className="w-full py-2 bg-white border border-[#C5A059]/70 text-[#1A1A1A] hover:bg-[#FCFAF8] text-[9.5px] font-mono uppercase tracking-wider font-bold cursor-pointer rounded-none transition-colors block text-center"
                  >
                    ⚡ PREVIEW FULL CLASSROOM (Load School Demo)
                  </button>

                  <p className="text-[9px] text-[#8C877D] leading-relaxed font-light">
                    Onboard 50 student records across 10 teams with completed 5-stage progress instantly. Ideal for live institutional inspections, reports verification, and certificate printing with zero manually pre-arranged work!
                  </p>
                </div>

                <div className="border-t border-gray-100 pt-4">
                  <button
                    onClick={onResetSession}
                    className="w-full py-2.5 border border-rose-900/40 text-rose-800 bg-transparent hover:bg-rose-50 text-[10px] font-bold uppercase tracking-widest rounded-none cursor-pointer focus:outline-none transition-colors border-dashed"
                  >
                    Reset Classroom Log Cache
                  </button>
                </div>
              </div>
            </div>

            {/* INTEGRATED TEAM RECOGNITION PANEL */}
            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-600"></div>
              <h4 className="font-serif text-xs uppercase tracking-widest font-bold text-[#1A1A1A] mb-3 border-b border-gray-100 pb-2 pl-2">
                🎖️ Auto-Compiled Cohort Awards
              </h4>
              <div className="space-y-3.5 pl-2 max-h-[350px] overflow-y-auto pr-1">
                {Object.entries(recognitionHighlights).map(([key, highlight]: [string, any]) => (
                  <div key={key} className="text-xs border-b border-gray-100 pb-2.5 last:border-b-0 last:pb-0 font-sans">
                    <div className="flex justify-between items-center">
                      <span className="font-serif font-bold text-[#1A1A1A] uppercase tracking-wider text-[10px]">
                        {highlight.label}
                      </span>
                      <span className="text-[8px] bg-[#F7F7F5] border border-[#E5E5E0] text-[#A58039] px-1.5 py-0.5 uppercase tracking-wider font-extrabold font-mono font-mono">
                        ACCORD
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-700 italic mt-0.5">
                      Recipient: <strong className="font-extrabold text-[#1A1A1A] leading-normal">{highlight.team.name}</strong>
                    </div>
                    <p className="text-[9px] text-gray-400 font-light mt-0.5">{highlight.criteria}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Aggregate Overview Table of the 5 Cohorts for Facilitators */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* INTERACTIVE SOP CHECKLIST */}
            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs">
              <h4 className="font-serif text-sm font-bold text-[#1A1A1A] mb-4 border-b border-[#E5E5E0] pb-2 uppercase tracking-wider">
                📋 Faculty Operating Standard Procedures (SOP)
              </h4>
              
              <div className="grid md:grid-cols-3 gap-6">
                
                {/* Before list */}
                <div className="space-y-3 font-sans">
                  <span className="text-[9px] font-mono font-bold text-gray-400 block uppercase tracking-wider border-b border-gray-100 pb-1 font-mono">
                    1. Before session (Preparatory)
                  </span>
                  <div className="space-y-2">
                    {[
                      { id: 'b_room', label: 'Classroom standard checks' },
                      { id: 'b_lab', label: 'Lab rosters online' },
                      { id: 'b_team', label: 'Rosters split to 5 squads' },
                      { id: 'b_prm', label: 'Locked Salary ratios' },
                      { id: 'b_tms', label: 'Tension initialized to normalcy' }
                    ].map(item => (
                      <label key={item.id} className="flex items-start gap-2 text-[11px] text-gray-600 font-light cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={!!completedSOPs[item.id]} 
                          onChange={() => toggleSOPItem(item.id)}
                          className="mt-0.5 h-3.5 w-3.5 accent-[#1A1A1A] cursor-pointer"
                        />
                        <span className={completedSOPs[item.id] ? "line-through text-gray-300 font-light" : ""}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* During list */}
                <div className="space-y-3 font-sans">
                  <span className="text-[9px] font-mono font-bold text-gray-400 block uppercase tracking-wider border-b border-gray-100 pb-1 font-mono">
                    2. During Lab (Orchestration)
                  </span>
                  <div className="space-y-2">
                    {[
                      { id: 'd_gde', label: 'Prompt emergency allocations' },
                      { id: 'd_brf', label: 'Introduce the salary structure' },
                      { id: 'd_deb', label: 'Explain the 24% credit trap' },
                      { id: 'd_evn', label: 'Simulate unexpected appendicitis' },
                      { id: 'd_obs', label: 'Live log verbal defense metrics' }
                    ].map(item => (
                      <label key={item.id} className="flex items-start gap-2 text-[11px] text-gray-600 font-light cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={!!completedSOPs[item.id]} 
                          onChange={() => toggleSOPItem(item.id)}
                          className="mt-0.5 h-3.5 w-3.5 accent-[#1A1A1A] cursor-pointer"
                        />
                        <span className={completedSOPs[item.id] ? "line-through text-gray-300 font-light" : ""}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* After list */}
                <div className="space-y-3 font-sans">
                  <span className="text-[9px] font-mono font-bold text-gray-400 block uppercase tracking-wider border-b border-gray-100 pb-1 font-mono">
                    3. After Action (Evaluation)
                  </span>
                  <div className="space-y-2">
                    {[
                      { id: 'a_cmp', label: 'Verify 3 simulation locks complete' },
                      { id: 'a_att', label: 'Run attendance ledger sync' },
                      { id: 'a_ref', label: 'Audit longest reflections' },
                      { id: 'a_rep', label: 'Generate Parent Growth summaries' },
                      { id: 'a_crt', label: 'Sign & dispatch credentials' }
                    ].map(item => (
                      <label key={item.id} className="flex items-start gap-2 text-[11px] text-gray-600 font-light cursor-pointer select-none">
                        <input 
                          type="checkbox" 
                          checked={!!completedSOPs[item.id]} 
                          onChange={() => toggleSOPItem(item.id)}
                          className="mt-0.5 h-3.5 w-3.5 accent-[#1A1A1A] cursor-pointer"
                        />
                        <span className={completedSOPs[item.id] ? "line-through text-gray-300 font-light" : ""}>{item.label}</span>
                      </label>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#E5E5E0] pb-2 mb-4 gap-3">
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">
                  Cross-Cohort Live Overview Grid
                </h4>
                {teamSearchQuery && (
                  <span className="text-[10px] font-mono bg-amber-50 text-[#C5A059] px-2 py-0.5 border border-[#EAD8A0]">
                    Filtering by: "{teamSearchQuery}"
                  </span>
                )}
              </div>

              <div className="overflow-x-auto whitespace-nowrap">
                <table className="w-full text-left font-sans text-xs">
                  <thead>
                    <tr className="border-b border-[#E5E5E0] text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      <th className="py-2.5">Team Identity</th>
                      <th className="py-2.5">Avg Confidence</th>
                      <th className="py-2.5 font-mono">Salary Reserve</th>
                      <th className="py-2.5 font-mono">Business Locks</th>
                      <th className="py-2.5">Sim Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-150 text-gray-600">
                    {(() => {
                      const filtered = teams.filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase()));
                      if (filtered.length === 0) {
                        return (
                          <tr>
                            <td colSpan={5} className="py-8 text-center text-gray-400 italic font-light">
                              No teams matched "{teamSearchQuery}". Try adjusting your filter above.
                            </td>
                          </tr>
                        );
                      }
                      return filtered.map((t) => {
                        const avgConf = Math.floor(t.students.reduce((acc, s) => acc + s.confidenceScore, 0) / t.students.length);
                        const isSalaryLocked = t.allocation.emergency > 0;
                        const bCount = Object.keys(t.businessEvaluations).length;
                        return (
                          <tr key={t.id} className={t.id === activeTeamId ? 'bg-[#F7F7F5] text-brand-navy font-semibold' : ''}>
                            <td className="py-3 font-semibold text-[#1A1A1A]">{t.name}</td>
                            <td className="py-3 font-mono">{avgConf}%</td>
                            <td className="py-3 font-mono text-gray-500">₹{t.allocation.emergency.toLocaleString()}</td>
                            <td className="py-3 font-mono">{bCount} / 5 Resolved</td>
                            <td className="py-3">
                              <span className={`px-2 py-0.5 rounded-none text-[9px] uppercase font-bold border
                                ${isSalaryLocked ? 'bg-[#F4F9F2] border-[#D1E6CF] text-emerald-900' : 'bg-amber-50 border-amber-200 text-amber-800 animate-pulse'}
                              `}>
                                {isSalaryLocked ? 'Vesting Complete' : 'Awaiting Allocations'}
                              </span>
                            </td>
                          </tr>
                        );
                      });
                    })()}
                  </tbody>
                </table>
              </div>
            </div>

            {/* INTERACTIVE CLASSROOM GUIDANCE PROMPT CONTROL CENTER */}
            <div className="bg-[#1A1A1A] text-white p-6 rounded-none border border-brand-navy space-y-4">
              <div className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div>
                  <span className="text-[8px] font-mono uppercase text-[#C5A059] tracking-widest block">COHORT OPERATIVE ASSIST</span>
                  <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Classroom Live SOP Guidance & Scripting</h4>
                </div>
                <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#EAD8A0] text-[8px] font-mono uppercase tracking-wider">LIVE LAB DEPLOYED</span>
              </div>

              <p className="text-[11px] text-gray-300 font-light leading-normal">
                Use the quick selection tabs below to access dynamic guidance briefings, key educational concepts, and exact talking points to lead Grade 12 cohorts in your computer lab sessions:
              </p>

              {/* Guide steps */}
              <div className="grid grid-cols-2 md:grid-cols-5 gap-2 pb-2">
                {[
                  { id: 'sim_1', label: 'Sim 1: Budget' },
                  { id: 'sim_2', label: 'Sim 2: Crisis' },
                  { id: 'sim_3', label: 'Sim 3: Fraud' },
                  { id: 'sim_4', label: 'Sim 4: Wealth' },
                  { id: 'sim_5', label: 'Sim 5: Market' }
                ].map((sTab) => (
                  <button
                    key={sTab.id}
                    type="button"
                    onClick={() => {
                      // Manage visible pane dynamically through DOM
                      ['sim_1', 'sim_2', 'sim_3', 'sim_4', 'sim_5'].forEach(id => {
                        const pane = document.getElementById(`sop-guide-pane-${id}`);
                        const btn = document.getElementById(`sop-guide-btn-${id}`);
                        if (pane) pane.classList.add('hidden');
                        if (btn) {
                          btn.classList.remove('bg-[#C5A059]', 'text-black', 'border-[#C5A059]');
                          btn.classList.add('bg-transparent', 'text-gray-400', 'border-gray-800');
                        }
                      });
                      const el = document.getElementById(`sop-guide-pane-${sTab.id}`);
                      if (el) el.classList.remove('hidden');
                      const activeBtn = document.getElementById(`sop-guide-btn-${sTab.id}`);
                      if (activeBtn) {
                        activeBtn.classList.remove('bg-transparent', 'text-gray-400', 'border-gray-800');
                        activeBtn.classList.add('bg-[#C5A059]', 'text-black', 'border-[#C5A059]');
                      }
                    }}
                    id={`sop-guide-btn-${sTab.id}`}
                    className={`py-2 text-[9px] uppercase font-mono tracking-wider font-extrabold border transition-all cursor-pointer focus:outline-none rounded-none
                      ${sTab.id === 'sim_1' 
                        ? 'bg-[#C5A059] text-black border-[#C5A059]' 
                        : 'bg-transparent text-gray-400 border-gray-800 hover:text-white'
                      }
                    `}
                  >
                    {sTab.label}
                  </button>
                ))}
              </div>

              {/* Guidance content panes */}
              <div className="bg-[#1A1A1A] text-gray-200 text-xs leading-relaxed space-y-4">
                
                {/* Pane 1 */}
                <div id="sop-guide-pane-sim_1" className="space-y-3 animate-fade-in font-sans">
                  <div className="bg-[#FFFFFF]/5 p-4 border border-gray-800">
                    <strong className="text-[#C5A059] block text-[10px] uppercase font-mono tracking-wider mb-1">MEMBER PRESENTATION BRIEFING SCRIPT:</strong>
                    "Welcome to your first salary event. Your group has graduated and earned a collective ₹55,000 monthly take-home salary. Your first task is to organize this budget. Think about safety buffers before luxury. Every single rupee must be assigned. Unspent amounts will block your workbook progress."
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-gray-300">
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">🎯 Learning Target:</strong>
                      Understand the foundational tension between discretionary spending (entertainment) and capital retention (safety nets).
                    </div>
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">📋 Lab Action Checklist:</strong>
                      - Double-check rent requirements (min ₹10k).<br />
                      - Verify savings split is set to locked status.<br />
                      - Record reasoning inside the group workbook.
                    </div>
                  </div>
                </div>

                {/* Pane 2 */}
                <div id="sop-guide-pane-sim_2" className="space-y-3 animate-fade-in font-sans hidden">
                  <div className="bg-[#FFFFFF]/5 p-4 border border-gray-800">
                    <strong className="text-[#C5A059] block text-[10px] uppercase font-mono tracking-wider mb-1">HEALTH CRISIS ORCHESTRATION SCRIPT:</strong>
                    "Look at your terminals. Your lead architect has been diagnosed with acute appendicitis. The clinic copay is ₹15,000. If your Group Emergency buffer is sufficient, the crisis is absorbed. If not, you are structured with a personal loan at 24% annual interest rate. Discuss how high-interest liabilities bleed your future growth."
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-gray-300">
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">🎯 Learning Target:</strong>
                      Evaluate how systemic liabilities interest traps undermine cash flow. Appreciate the necessity of protective hedging.
                    </div>
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">📋 Lab Action Checklist:</strong>
                      - Display the compound interest calculator on the board.<br />
                      - Verify students record their Recovery plan worksheets.<br />
                      - Prompt Reflection leads to complete the "Ignored Risks" segment.
                    </div>
                  </div>
                </div>

                {/* Pane 3 */}
                <div id="sop-guide-pane-sim_3" className="space-y-3 animate-fade-in font-sans hidden">
                  <div className="bg-[#FFFFFF]/5 p-4 border border-gray-800">
                    <strong className="text-[#C5A059] block text-[10px] uppercase font-mono tracking-wider mb-1">FRAUD AUDITING DIAGNOSTIC SCRIPT:</strong>
                    "Investors, evaluate these three external pitches. Apply rigorous heuristics. Look at the unregulated Arbitrage Algo claiming 2% daily, the Agritech scheme, and the Telegram 'LuxReself' tasks. Remember: high guaranteed yields without official SEBI registration indicate high risk of pyramid recruitment fraud."
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-gray-300">
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">🎯 Learning Target:</strong>
                      Identify structural indicators of investment fraud (ponzi algorithms, social recruitment pools, and task multipliers).
                    </div>
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">📋 Lab Action Checklist:</strong>
                      - Emphasize that "Report" and "Decline" are the only correct actions.<br />
                      - Instruct groups to write regulatory justifications.<br />
                      - Check workbook sync logs for red flags.
                    </div>
                  </div>
                </div>

                {/* Pane 4 */}
                <div id="sop-guide-pane-sim_4" className="space-y-3 animate-fade-in font-sans hidden">
                  <div className="bg-[#FFFFFF]/5 p-4 border border-gray-800">
                    <strong className="text-[#C5A059] block text-[10px] uppercase font-mono tracking-wider mb-1">WEALTH MULTI-ASSET ROUTING SCRIPT:</strong>
                    "Your group now has an investment ledger of ₹10,00,000. Do not speculatively guess direct equities immediately. Split capital between Liquid emergency cash, term life health safety contracts, Sovereign gold physical reserves, index mutual funds, and direct stocks."
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-gray-300">
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">🎯 Learning Target:</strong>
                      Analyze asset allocation and diversification principles. Keep speculativeness in check under regulatory thresholds.
                    </div>
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">📋 Lab Action Checklist:</strong>
                      - Point out that over 35% concentration in Single Stocks raises risk audits.<br />
                      - Highlight Sovereign Gold as a hedge against equity drawdowns.<br />
                      - Lock allocations only when unspent capital is ₹0.
                    </div>
                  </div>
                </div>

                {/* Pane 5 */}
                <div id="sop-guide-pane-sim_5" className="space-y-3 animate-fade-in font-sans hidden">
                  <div className="bg-[#FFFFFF]/5 p-4 border border-gray-800">
                    <strong className="text-[#C5A059] block text-[10px] uppercase font-mono tracking-wider mb-1">YOUNG INVESTOR TOURNAMENT PROMPT:</strong>
                    "We are launching the tournament. Open Stage 1. You cannot invest unless your due diligence checklists are certified across all 6 stages (Business Model, Revenue, Margins, Debt Liabilities, Tech Moat, and Outlook). Analyze SolarVeda and EcoGrid. React to Round 3 macro event Shocks before presenting boardroom oral defenses!"
                  </div>
                  <div className="grid md:grid-cols-2 gap-4 text-[11px] leading-relaxed text-gray-300">
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">🎯 Learning Target:</strong>
                      Acquire professional corporate evaluation mechanics. Rebalance assets dynamically against sudden macro Recessions.
                    </div>
                    <div>
                      <strong className="text-white block uppercase font-mono text-[9px] font-bold">📋 Lab Action Checklist:</strong>
                      - Display the multi-stage due diligence checklist requirements.<br />
                      - Trigger macro events (e.g. Clean Energy Boom) in sync.<br />
                      - Evaluate and score oral presentations using the confidential rubric.
                    </div>
                  </div>
                </div>

              </div>
            </div>

            <div className="p-4 bg-[#F7F7F5] border border-[#E5E5E0] text-xs leading-relaxed text-gray-600 space-y-2 font-sans">
              <div className="font-bold text-[#1A1A1A] uppercase tracking-wider text-[10px]">Tension & Escalation Engine Notes:</div>
              <p>Under <strong className="text-red-800">Critical</strong> limits, timers decrease by 35% and random crisis scenarios incur extra compound interests up to 28% in personal loans. Always prompt student leaders to allocate safety cash reserves in the first budget folder.</p>
            </div>
          </div>
        </div>
        </div>
      )}

      {/* ================= TAB: APS STUDENT ONBOARDING & ROSTER ================= */}
      {activeSubTab === 'roster' && (
        <div className="space-y-8 animate-fade-in font-sans">
          
          {/* Top Info section & Status Cards */}
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Column 1 & 2: Upload, batch import or copy-paste portal */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white border border-[#E5E5E0] p-6 rounded-none relative shadow-xs">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
                
                <h3 className="font-serif text-base font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">
                  1. Roster Intake & Allocation Portal
                </h3>
                <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
                  School administrators typically provide excel exports of student names, sections, and roll numbers. Drop your spreadsheet file directly into our system, or paste copyable data to dynamically balance and generate teams.
                </p>

                {rosterImportStatus && (
                  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-250 text-emerald-950 text-xs font-semibold rounded-none flex items-start gap-2 shadow-xs">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                      <span className="block font-bold">ROSTER LOAD SUCCESSFUL</span>
                      <span className="font-normal text-[11px] text-emerald-850 leading-relaxed">{rosterImportStatus}</span>
                    </div>
                  </div>
                )}

                {/* INSTITUTIONAL XLSX FILE UPLOADER & TEAM BUILDER */}
                <div className="bg-[#FBFBFA] border border-[#C5A059]/40 p-6 rounded-none relative shadow-xs mb-8">
                  <div className="absolute top-0 right-0 bg-[#C5A059] text-white px-2.5 py-0.5 text-[8px] font-mono tracking-widest uppercase font-extrabold">
                    EXCEL SYSTEM INTEGRATION
                  </div>
                  
                  <div className="flex flex-col md:flex-row gap-6 justify-between items-stretch">
                    <div className="space-y-3 flex-1 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center space-x-2">
                          <UploadCloud className="w-5 h-5 text-[#C5A059]" />
                          <h4 className="font-serif text-sm font-black text-[#1A1A1A] uppercase tracking-wide">
                            Excel/Spreadsheet Import Module
                          </h4>
                        </div>
                        <p className="text-[11px] text-gray-400 leading-relaxed font-light">
                          Select a cohort spreadsheet (.xlsx, .xls, .csv). The system parses Student Names and Roll Numbers and automatically constructs balanced team structures matching REYOU's role matrices.
                        </p>
                      </div>

                      <div className="pt-2 flex flex-wrap gap-2.5 items-center">
                        <button
                          type="button"
                          onClick={downloadSampleExcel}
                          className="flex items-center space-x-1.5 px-3 py-1.5 bg-white hover:bg-gray-50 text-[10px] font-mono font-bold tracking-wider text-[#1A1A1A] border border-gray-200 uppercase transition-colors shrink-0 shadow-xs"
                        >
                          <Download className="w-3.5 h-3.5 text-[#C5A059]" />
                          <span>Get Excel Template</span>
                        </button>
                        
                        <div className="flex items-center space-x-2 bg-white px-3 py-1.5 border border-gray-150 rounded-none shrink-0 text-[10px]">
                          <label className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-gray-500">
                            Team Size Limit:
                          </label>
                          <select
                            value={targetStudentsPerTeam}
                            onChange={(e) => setTargetStudentsPerTeam(parseInt(e.target.value))}
                            className="bg-[#F7F7F5] border border-gray-200 font-mono px-1.5 py-0.5 outline-none font-bold text-gray-700"
                          >
                            <option value={5}>5 Candidates</option>
                            <option value={6}>6 Candidates</option>
                            <option value={7}>7 Candidates</option>
                            <option value={8}>8 Candidates</option>
                            <option value={9}>9 Candidates</option>
                            <option value={10}>10 Candidates</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Drag and Drop Zone */}
                    <div className="w-full md:w-64">
                      <div
                        onDragOver={handleDragOver}
                        onDragLeave={handleDragLeave}
                        onDrop={handleDrop}
                        className={`h-full border border-dashed rounded-none p-5 text-center transition-all cursor-pointer relative min-h-[110px] flex flex-col justify-center items-center ${
                          isDraggingExcel
                            ? 'bg-[#F4EEDF] border-[#1A1A1A] text-[#1A1A1A]'
                            : 'bg-white border-gray-200 hover:border-[#C5A059] text-gray-400'
                        }`}
                      >
                        <input
                          type="file"
                          accept=".xlsx,.xls,.csv"
                          onChange={handleExcelUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="space-y-1.5 flex flex-col items-center justify-center">
                          <Plus className={`w-6 h-6 ${isDraggingExcel ? 'text-[#1A1A1A] scale-110' : 'text-gray-300'} transition-transform`} />
                          <div className="text-[11px] font-sans font-semibold text-[#1A1A1A]">
                            {isDraggingExcel ? 'Release file to parse' : 'Drop Excel or Browse'}
                          </div>
                          <p className="text-[9px] text-gray-400 font-light font-mono select-none">
                            XLSX, XLS, CSV
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleRawRosterOnboard} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[10px] font-mono tracking-wider text-gray-600 uppercase font-extrabold pb-0.5">
                      Or Copy & Paste CSV/Raw Tab-Separated Data Text Roster
                    </label>
                    <textarea
                      value={rosterPasteValue}
                      onChange={(e) => setRosterPasteValue(e.target.value)}
                      placeholder="Name&#9;Roll No&#13;&#10;Aarav Mehta&#9;APS001&#13;&#10;Ananya Iyer&#9;APS002&#13;&#10;Ishaan Sharma&#9;APS003"
                      rows={4}
                      className="w-full text-xs font-mono bg-[#F7F7F5] border border-[#E5E5E0] focus:border-[#C5A059] focus:outline-none p-3 rounded-none placeholder:text-gray-300"
                    />
                    <div className="flex justify-between items-center pt-1 flex-wrap gap-2">
                      <span className="text-[9.5px] text-gray-400 font-light italic">Enter name and roll serial per line. Supports comma and tab-splits.</span>
                      <button
                        type="submit"
                        className="px-4 py-2 bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] uppercase font-mono tracking-widest font-extrabold cursor-pointer border-none rounded-none shadow-xs transition-colors"
                      >
                        ⚡ Parse & Create Interactive Teams
                      </button>
                    </div>
                  </div>
                </form>

                <div className="relative my-6 border-b border-gray-100 flex justify-center">
                  <span className="px-3 bg-white text-[9px] font-mono text-gray-400 uppercase tracking-widest absolute -top-2">OR</span>
                </div>

                {/* Instant Pilot onboarding */}
                <div className="bg-[#F7F7F5] border border-gray-150 p-4 flex flex-col sm:flex-row justify-between items-center gap-4">
                  <div className="space-y-1">
                    <span className="text-[8px] bg-[#1A1A1A] text-[#C5A059] px-2 py-0.5 font-mono uppercase font-bold">Standard School Blueprint</span>
                    <h4 className="font-serif text-xs font-black text-[#1A1A1A] uppercase tracking-wide">APS Pilot Program Cohort Blueprint (Grade 12)</h4>
                    <p className="text-[11px] text-gray-450 leading-relaxed font-light">Instantly draft 50 Indian students, sequence them into sequential Roll Numbers (APS001-APS050), and allocate them into 10 balanced teams (Team Alpha to Team Kappa) with 5 students each.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => createTeamsAndAllocateDynamic(APS_MOCK_50_STUDENTS)}
                    className="whitespace-nowrap px-4 py-2.5 bg-white hover:bg-gray-50 text-[#1A1A1A] border border-[#1A1A1A] text-[9.5px] font-mono uppercase tracking-widest font-extrabold cursor-pointer transition-colors shadow-xs"
                  >
                    👇 BATCH ONBOARD APS PILOT ROSTER (50 STUDENTS)
                  </button>
                </div>

              </div>
            </div>

            {/* Column 3: Metrics Dashboard panel */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-[#E5E5E0] p-6 rounded-none relative shadow-xs h-full flex flex-col justify-between">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#1A1A1A]"></div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-serif text-base font-bold text-[#1A1A1A] uppercase tracking-wider mb-2">
                      2. Classroom Onboarding Metrics
                    </h3>
                    <p className="text-xs text-gray-450 font-light leading-relaxed">
                      A real-time overview of attendance checklists, active simulator log-ins, and team-balanced participation depths.
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="p-3 bg-[#FBFBFA] border border-gray-100 flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-mono text-gray-400 font-bold uppercase tracking-wider">TOTAL INTAKE COHORT</span>
                        <div className="text-xl font-serif font-bold text-[#1A1A1A]">
                          {teams.reduce((acc, t) => acc + t.students.length, 0)} Students
                        </div>
                      </div>
                      <Users className="w-8 h-8 text-gray-300 stroke-1" />
                    </div>

                    <div className="p-3 bg-emerald-50/50 border border-emerald-100 flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-mono text-emerald-800 font-bold uppercase tracking-wider">ACTIVE / LOGGED-IN PRESENT</span>
                        <div className="text-xl font-serif font-bold text-emerald-950">
                          {teams.reduce((acc, t) => acc + t.students.filter(s => s.attendanceStatus === 'Present').length, 0)} Candidates
                        </div>
                      </div>
                      <CheckCircle2 className="w-8 h-8 text-emerald-300 stroke-1" />
                    </div>

                    <div className="p-3 bg-amber-50/50 border border-amber-100 flex justify-between items-center">
                      <div className="space-y-0.5">
                        <span className="text-[8px] font-mono text-amber-800 font-bold uppercase tracking-wider">PENDING / ABSENT LOG-IN</span>
                        <div className="text-xl font-serif font-bold text-amber-950">
                          {teams.reduce((acc, t) => acc + t.students.filter(s => s.attendanceStatus === 'Absent').length, 0)} Absent
                        </div>
                      </div>
                      <AlertTriangle className="w-8 h-8 text-amber-300 stroke-1" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 border-t border-gray-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 italic">
                    <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    <span>Lock Status: Interactive, Real-Time Synchronized Snapshots</span>
                  </div>
                </div>

              </div>
            </div>
            
          </div>

          {/* Roster & Playbook management table */}
          <div className="bg-white border border-[#E5E5E0] p-6 rounded-none relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4 mb-4">
              <div>
                <h3 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">
                  3. Cohort Engagement & Leadership Assignment Table
                </h3>
                <p className="text-[11px] text-gray-400">Total list of students loaded in teams. Facilitators override roles or mark attendance manually to mimic live check-in events.</p>
              </div>

              {/* Search filter */}
              <div className="relative w-full md:w-64">
                <Search className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-[32%] pointer-events-none" />
                <input
                  type="text"
                  value={rosterSearchText}
                  onChange={(e) => {
                    setRosterSearchText(e.target.value);
                    setRosterPage(1);
                  }}
                  placeholder="Query name, roll, cohort, triggers..."
                  className="w-full text-xs bg-[#F7F7F5] border border-gray-200 focus:border-[#C5A059] p-2 pl-9 rounded-none focus:outline-none"
                />
              </div>
            </div>

            {/* List parsing */}
            {(() => {
              const allStudents: { student: Student; teamId: string; teamName: string }[] = [];
              teams.forEach(t => {
                t.students.forEach(s => {
                  allStudents.push({
                    student: s,
                    teamId: t.id,
                    teamName: t.name
                  });
                });
              });

              const query = rosterSearchText.trim().toLowerCase();
              const filteredList = allStudents.filter(item => {
                if (!query) return true;
                return (
                  item.student.name.toLowerCase().includes(query) ||
                  (item.student.rollNumber || '').toLowerCase().includes(query) ||
                  item.teamName.toLowerCase().includes(query) ||
                  item.student.role.toLowerCase().includes(query)
                );
              });

              const recordsPerPage = 10;
              const totalRecords = filteredList.length;
              const totalPages = Math.max(1, Math.ceil(totalRecords / recordsPerPage));
              const currentRosterPage = Math.min(rosterPage, totalPages);
              const startIndex = (currentRosterPage - 1) * recordsPerPage;
              const paginatedSlice = filteredList.slice(startIndex, startIndex + recordsPerPage);

              return (
                <div className="space-y-4">
                  {totalRecords === 0 ? (
                    <div className="p-8 text-center bg-[#F7F7F5] border border-dashed border-gray-300 text-xs text-gray-400 font-mono">
                      No matching student record was found in parsed database. Click "Batch Onboard" above or enter raw values.
                    </div>
                  ) : (
                    <>
                      <div className="overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-[#1A1A1A] text-[#C5A059] font-mono text-[9px] uppercase tracking-wider border-none">
                              <th className="p-3 border-none font-bold">Roll Code</th>
                              <th className="p-3 border-none font-bold">Candidate Name</th>
                              <th className="p-3 border-none font-bold">Cohort Group</th>
                              <th className="p-3 border-none font-bold">Designated Role / Duty</th>
                              <th className="p-3 border-none font-bold text-center">Live Check-In</th>
                              <th className="p-3 border-none font-bold text-center">Score Card (Confidence)</th>
                              <th className="p-3 border-none font-bold text-right text-[8.5px]">Actions / Team Transfer</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100">
                            {paginatedSlice.map(item => {
                              const st = item.student;
                              return (
                                <tr key={st.id} className="hover:bg-gray-50/50 transition-colors">
                                  <td className="p-3 font-mono font-black text-xs text-[#A58039]">
                                    {st.rollNumber || 'N/A'}
                                  </td>
                                  <td className="p-3 font-medium text-[#1A1A1A]">
                                    {editingStudentId === st.id ? (
                                      <div className="space-y-1.5 p-2 bg-amber-50/50 border border-amber-200">
                                        <div>
                                          <label className="block text-[8px] font-bold text-gray-500 uppercase">Student Name</label>
                                          <input 
                                            type="text" 
                                            value={editStudentName} 
                                            onChange={(e) => setEditStudentName(e.target.value)} 
                                            className="w-full text-xs p-1 bg-white border border-gray-300 focus:outline-none"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[8px] font-bold text-gray-500 uppercase">Student Email</label>
                                          <input 
                                            type="email" 
                                            value={editStudentEmail} 
                                            onChange={(e) => setEditStudentEmail(e.target.value)} 
                                            className="w-full text-xs p-1 bg-white border border-gray-300 focus:outline-none"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-[8px] font-bold text-gray-500 uppercase">Parent Email (Optional)</label>
                                          <input 
                                            type="email" 
                                            value={editParentEmail} 
                                            onChange={(e) => setEditParentEmail(e.target.value)} 
                                            className="w-full text-xs p-1 bg-white border border-gray-300 focus:outline-none"
                                          />
                                        </div>
                                        <div className="flex gap-2">
                                          <div className="w-1/2">
                                            <label className="block text-[8px] font-bold text-gray-500 uppercase">Class</label>
                                            <input 
                                              type="text" 
                                              value={editStudentClass} 
                                              onChange={(e) => setEditStudentClass(e.target.value)} 
                                              className="w-full text-xs p-1 bg-white border border-gray-300 focus:outline-none"
                                            />
                                          </div>
                                          <div className="w-1/2">
                                            <label className="block text-[8px] font-bold text-gray-500 uppercase">Section</label>
                                            <input 
                                              type="text" 
                                              value={editStudentSection} 
                                              onChange={(e) => setEditStudentSection(e.target.value)} 
                                              className="w-full text-xs p-1 bg-white border border-gray-300 focus:outline-none"
                                            />
                                          </div>
                                        </div>
                                        <div className="flex justify-end gap-1.5 pt-1">
                                          <button 
                                            type="button" 
                                            onClick={() => setEditingStudentId(null)}
                                            className="p-1 px-2.5 bg-gray-200 text-gray-700 text-[9px] font-mono hover:bg-gray-300 uppercase cursor-pointer"
                                          >
                                            Cancel
                                          </button>
                                          <button 
                                            type="button" 
                                            onClick={() => {
                                              updateStudentAttribute(item.teamId, st.id, {
                                                name: editStudentName,
                                                studentEmail: editStudentEmail,
                                                parentEmail: editParentEmail,
                                                studentClass: editStudentClass,
                                                studentSection: editStudentSection
                                              });
                                              setEditingStudentId(null);
                                            }}
                                            className="p-1 px-2.5 bg-[#1A1A1A] text-[#C5A059] text-[9px] font-mono hover:bg-black uppercase cursor-pointer"
                                          >
                                            Save
                                          </button>
                                        </div>
                                      </div>
                                    ) : (
                                      <div>
                                        <div className="font-bold flex items-center gap-1.5 text-xs text-gray-900">
                                          {st.name}
                                          <button 
                                            type="button"
                                            onClick={() => {
                                              setEditingStudentId(st.id);
                                              setEditStudentName(st.name);
                                              setEditStudentEmail(st.studentEmail || `${st.name.toLowerCase().replace(/\s+/g, '')}@school.edu`);
                                              setEditParentEmail(st.parentEmail || `parent.${st.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`);
                                              setEditStudentClass(st.studentClass || 'Grade 12');
                                              setEditStudentSection(st.studentSection || 'A');
                                            }}
                                            className="text-[9px] uppercase font-mono tracking-wider text-amber-700 hover:text-amber-950 px-1 border border-amber-250 bg-amber-50/30 rounded-none cursor-pointer"
                                          >
                                            Edit Details
                                          </button>
                                        </div>
                                        <div className="text-[10px] text-gray-500 font-mono flex flex-wrap gap-x-2 gap-y-0.5 mt-1 leading-normal">
                                          <span>📧 {st.studentEmail || `${st.name.toLowerCase().replace(/\s+/g, '')}@school.edu`}</span>
                                          {(st.parentEmail || `parent.${st.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`) && (
                                            <span className="text-gray-400">| 👨‍💼 {st.parentEmail || `parent.${st.name.toLowerCase().replace(/\s+/g, '')}@gmail.com`}</span>
                                          )}
                                          <span className="text-emerald-800 font-semibold bg-emerald-50 px-1">🏫 {st.studentClass || 'Grade 12'}-{st.studentSection || 'A'}</span>
                                        </div>
                                      </div>
                                    )}
                                  </td>
                                  <td className="p-3 font-serif italic text-xs text-brand-navy">
                                    {item.teamName}
                                  </td>
                                  <td className="p-3 font-semibold">
                                    <select
                                      value={st.role}
                                      onChange={(e) => {
                                        updateStudentAttribute(item.teamId, st.id, { role: e.target.value as any });
                                      }}
                                      className="text-xs bg-[#F7F7F5] border border-gray-200 cursor-pointer p-1 focus:outline-none uppercase font-mono tracking-wide text-gray-700"
                                    >
                                      {['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'].map(roleOpt => (
                                        <option key={roleOpt} value={roleOpt}>{roleOpt}</option>
                                      ))}
                                    </select>
                                  </td>
                                  <td className="p-3 text-center">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const newStatus = st.attendanceStatus === 'Present' ? 'Absent' : 'Present';
                                        updateStudentAttribute(item.teamId, st.id, { 
                                          attendanceStatus: newStatus,
                                          isLoggedIn: newStatus === 'Present'
                                        });
                                      }}
                                      className="cursor-pointer inline-flex items-center justify-center p-1 text-gray-400 hover:text-[#C5A059] border-none bg-transparent"
                                    >
                                      {st.attendanceStatus === 'Present' ? (
                                        <CheckSquare className="w-5 h-5 text-emerald-600 focus:outline-none stroke-[2.5]" />
                                      ) : (
                                        <Square className="w-5 h-5 text-gray-300 focus:outline-none stroke-2" />
                                      )}
                                    </button>
                                  </td>
                                  <td className="p-3 text-center">
                                    <div className="flex justify-center items-center gap-1 font-mono text-[10.5px]">
                                      <span className="text-gray-400">Score:</span>
                                      <span className="font-extrabold text-[#1A1A1A]">{st.confidenceScore || 75}</span>
                                      <span className="text-gray-300">/</span>
                                      <span className="text-emerald-700 font-bold">100</span>
                                    </div>
                                  </td>
                                  <td className="p-3 text-right">
                                    <select
                                      value={item.teamId}
                                      onChange={(e) => {
                                        const targetTeamId = e.target.value;
                                        if (targetTeamId !== item.teamId) {
                                          transferStudentTeam(st.id, item.teamId, targetTeamId);
                                        }
                                      }}
                                      className="text-[10px] uppercase font-mono bg-white border border-gray-300 cursor-pointer p-1 text-gray-600 focus:outline-none"
                                    >
                                      {teams.map(tOpt => (
                                        <option key={tOpt.id} value={tOpt.id}>🚀 Transfer: {tOpt.name.replace('Pioneers','').replace('Horizons','').replace('Analysts','').replace('Strategists','').replace('Innovators','')}</option>
                                      ))}
                                    </select>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>

                      <div className="flex justify-between items-center bg-[#F7F7F5] p-3 border border-gray-150 flex-wrap gap-2">
                        <span className="text-[10px] text-gray-500 font-mono">
                          Showing records {startIndex + 1} - {Math.min(startIndex + recordsPerPage, totalRecords)} of {totalRecords} Match results
                        </span>
                        
                        <div className="flex gap-1.5 items-center">
                          <button
                            type="button"
                            disabled={currentRosterPage === 1}
                            onClick={() => setRosterPage(currentRosterPage - 1)}
                            className="p-1 px-2.5 bg-white border border-gray-250 disabled:opacity-35 hover:bg-gray-50 text-[10px] font-mono font-bold uppercase cursor-pointer"
                          >
                            &larr; Prev
                          </button>
                          <span className="text-xs font-mono font-bold text-gray-700 px-2 leading-none">
                            Page {currentRosterPage} of {totalPages}
                          </span>
                          <button
                            type="button"
                            disabled={currentRosterPage === totalPages}
                            onClick={() => setRosterPage(currentRosterPage + 1)}
                            className="p-1 px-2.5 bg-white border border-gray-250 disabled:opacity-35 hover:bg-gray-50 text-[10px] font-mono font-bold uppercase cursor-pointer"
                          >
                            Next &rarr;
                          </button>
                        </div>
                      </div>
                    </>
                  )}
                </div>
              );
            })()}

          </div>
        </div>
      )}

      {/* ================= TAB 2: LIVE OBSERVATION WORKSPACE ================= */}
      {activeSubTab === 'observations' && (
        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Capture Workspace Form */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              
              <div className="flex items-center gap-2 border-b border-gray-100 pb-3 mb-5 pl-2">
                <MessageSquare className="w-5 h-5 text-[#C5A059]" />
                <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-[#1A1A1A]">
                  Capture Live Note
                </h4>
              </div>

              <div className="space-y-4 pl-2">
                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Target Team</label>
                  <select
                    value={activeTeamId}
                    onChange={(e) => onChangeActiveTeam(e.target.value)}
                    className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-xs font-bold px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-brand-navy focus:ring-0 cursor-pointer"
                  >
                    {teams.filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase())).length === 0 ? (
                      <option value="" disabled>No matching teams</option>
                    ) : (
                      teams
                        .filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase()))
                        .map((t) => (
                          <option key={t.id} value={t.id}>{t.name}</option>
                        ))
                    )}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Target Individual Student</label>
                  <select
                    value={selectedStudentId}
                    onChange={(e) => setSelectedStudentId(e.target.value)}
                    className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-xs font-bold px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-brand-navy focus:ring-0 cursor-pointer"
                  >
                    {activeTeam.students.map((s) => (
                      <option key={s.id} value={s.id}>{s.name} ({s.role})</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Simulation Activity</label>
                  <select
                    value={selectedActivity}
                    onChange={(e) => setSelectedActivity(e.target.value)}
                    className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-xs font-bold px-3 py-2 text-[#1A1A1A] focus:outline-none focus:border-brand-navy focus:ring-0 cursor-pointer"
                  >
                    <option value="First Salary Challenge">01: First Salary Challenge</option>
                    <option value="Life Happens">02: Life Happens Crisis</option>
                    <option value="Scam Detection Lab">03: Scam Detection Lab</option>
                    <option value="₹10 Lakh Wealth Creation">04: Portfolio Creation</option>
                    <option value="Young Investor Challenge">05: Young Investor Stances</option>
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Category</label>
                    <select
                      value={selectedCategory}
                      onChange={(e) => setSelectedCategory(e.target.value as any)}
                      className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-[11px] font-bold px-2 py-1.5 text-[#1A1A1A] focus:outline-none cursor-pointer"
                    >
                      {Object.keys(CATEGORY_SUBCATEGORIES).map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Subcategory</label>
                    <select
                      value={selectedSubcategory}
                      onChange={(e) => setSelectedSubcategory(e.target.value)}
                      className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-[11px] font-bold px-2 py-1.5 text-[#1A1A1A] focus:outline-none cursor-pointer"
                    >
                      {(CATEGORY_SUBCATEGORIES[selectedCategory] || []).map((sub) => (
                        <option key={sub} value={sub}>{sub}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Qualitative Narrative Statement</label>
                  <textarea
                    value={observationText}
                    onChange={(e) => setObservationText(e.target.value)}
                    placeholder="Enter concrete, objective evidence (e.g. 'Student defended the selection of non-lithium modular cells by presenting a risk profile matrix of battery weight anomalies.')"
                    rows={4}
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] text-xs font-sans p-3 focus:outline-none focus:border-[#1A1A1A] rounded-none"
                  />
                </div>

                <button
                  onClick={handleAddObservation}
                  className="w-full py-2.5 bg-[#1A1A1A] text-white text-[10px] uppercase font-bold tracking-widest rounded-none hover:bg-[#333333] cursor-pointer flex items-center justify-center space-x-1.5 font-mono"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Lock Log Entry</span>
                </button>

                {successMsg && (
                  <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold flex items-center space-x-1 animate-fade-in rounded-none">
                    <span className="w-1.5 h-1.5 bg-emerald-500 animate-ping rounded-full mr-1"></span>
                    <span>{successMsg}</span>
                  </div>
                )}

                {validationError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 text-rose-800 text-[10px] font-semibold flex items-center space-x-1 animate-fade-in rounded-none">
                    <span className="w-1.5 h-1.5 bg-rose-505 rounded-full mr-1"></span>
                    <span>{validationError}</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Observations Log Table */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs">
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-3 mb-6 gap-3">
                <div>
                  <h4 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase tracking-wider">
                    Behaviors Observation Registry
                  </h4>
                  <p className="text-[10px] text-gray-400 font-light mt-0.5">Continuous logging grid of checked candidate competencies.</p>
                </div>
                
                {/* Filters */}
                <div className="flex items-center gap-2">
                  <Filter className="w-3.5 h-3.5 text-gray-400" />
                  <select
                    value={filterTeamId}
                    onChange={(e) => setFilterTeamId(e.target.value)}
                    className="bg-[#F7F7F5] border border-[#E5E5E0] text-[10px] font-bold px-2 py-1 rounded-none text-gray-600 focus:outline-none"
                  >
                    <option value="all">All Cohorts</option>
                    {teams
                      .filter((t) => t.name.toLowerCase().includes(teamSearchQuery.toLowerCase()))
                      .map((t) => (
                        <option key={t.id} value={t.id}>{t.name}</option>
                      ))
                    }
                  </select>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="bg-[#F7F7F5] border border-[#E5E5E0] text-[10px] font-bold px-2 py-1 rounded-none text-gray-600 focus:outline-none"
                  >
                    <option value="all">All Category</option>
                    {Object.keys(CATEGORY_SUBCATEGORIES).map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              {filteredObservations.length === 0 ? (
                <div className="text-center py-12 text-gray-400 text-xs">
                  No qualitative observations found matching selected filters. Select parameters to log new data.
                </div>
              ) : (
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                  {filteredObservations.map((obs) => (
                    <div key={obs.id} className="relative bg-[#FCFCFB] p-4 border border-[#E5E5E0] hover:border-gray-300 transition-colors animate-fade-in rounded-none">
                      <button
                        onClick={() => handleDeleteObservation(obs.id)}
                        className="absolute right-4 top-4 text-gray-400 hover:text-rose-600 cursor-pointer focus:outline-none"
                        title="Delete log entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[9px] bg-gray-200 text-[#1A1A1A] font-bold font-mono py-0.5 px-2">
                          {obs.teamName}
                        </span>
                        <span className="text-[9px] bg-[#C5A059]/10 text-[#A58039] font-bold font-mono py-0.5 px-2">
                          {obs.category} • {obs.subcategory}
                        </span>
                        <span className="text-[9px] text-gray-400 font-light font-mono ml-auto">
                          {obs.timestamp}
                        </span>
                      </div>

                      <div className="mt-2.5">
                        <div className="flex items-center gap-1">
                          <User className="w-3 h-3 text-gray-400" />
                          <strong className="text-xs text-[#1A1A1A]">{obs.studentName}</strong>
                          <span className="text-[10px] text-gray-400">({obs.studentRole})</span>
                          <span className="text-gray-300 font-light text-[10px] ml-1">on {obs.activityId}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 leading-relaxed italic">{obs.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================= TAB 3: GROWTH REPORT ENGINE ================= */}
      {activeSubTab === 'reports' && (
        <div className="bg-white border border-[#E5E5E0] p-8 rounded-none shadow-xs space-y-8">
          
          {/* Report Configuration and Selector */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-5 gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#C5A059] block font-mono">Academic Report Compiler</span>
              <h4 className="font-serif text-lg font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5">
                Generate Growth Documentation
              </h4>
              <p className="text-xs text-gray-400">Reorganize captured behavioral matrices into serious institutional templates.</p>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex bg-[#F7F7F5] p-1 border border-[#E5E5E0]">
                {[
                  { key: 'student', label: '1. Student Growth' },
                  { key: 'parent', label: '2. Parent Summary' },
                  { key: 'principal', label: '3. Principal Overview' },
                  { key: 'portfolio', label: '💼 4. Capability Portfolio' }
                ].map((item) => (
                  <button
                    key={item.key}
                    onClick={() => setReportType(item.key as any)}
                    className={`px-3 py-1.5 text-[10px] font-bold uppercase cursor-pointer rounded-none transition-all
                      ${reportType === item.key 
                        ? 'bg-[#1A1A1A] text-white' 
                        : 'text-gray-500 hover:text-gray-700'
                      }
                    `}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {reportType !== 'principal' && (
                <div>
                  <select
                    value={selectedReportStudentId}
                    onChange={(e) => setSelectedReportStudentId(e.target.value)}
                    className="bg-[#FCFCFB] border border-[#E5E5E0] text-[10px] font-bold p-1.5 text-gray-600 focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
                  >
                    {teams.flatMap(t => t.students).map(s => (
                      <option key={s.id} value={s.id}>{s.name} ({s.role})</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          {/* Dynamic Render templates */}
          <div className="p-8 bg-[#FCFCFB] border border-[#E5E5E0] text-gray-700 relative flex flex-col justify-between overflow-hidden" id="growth-report-card">
            
            {/* Fine watermark background */}
            <div className="absolute right-[-100px] bottom-[-100px] w-80 h-80 rounded-full border border-gray-100/40 select-none pointer-events-none flex items-center justify-center">
              <Award className="w-48 h-48 text-gray-200/20" />
            </div>

            {/* Document Header */}
            <div className="flex justify-between items-start border-b border-double border-gray-300 pb-5 mb-6">
              <div>
                <span className="font-serif text-sm font-extrabold text-[#1A1A1A] tracking-wider">REYOU EDUCATION DECISION LABS</span>
                <p className="text-[10px] font-mono uppercase text-gray-400 mt-0.5">Aesthetic Portfolio Register | OECD Aligned Capability Framework</p>
              </div>
              <div className="text-right">
                <span className="text-[9px] bg-stone-100 text-stone-700 border border-stone-200 px-2 py-0.5 rounded-none font-bold uppercase">
                  CONFIDENTIAL
                </span>
                <p className="text-[9px] text-gray-400 font-mono mt-1">LOG_ID: SY_2026_COHORT</p>
              </div>
            </div>

            {/* REPORT TYPE 1: Student Growth Report */}
            {reportType === 'student' && (
              <div className="space-y-6 animate-fade-in text-[#1A1A1A]">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 block font-mono">Assessed Candidate</span>
                    <h5 className="text-xl font-bold font-serif text-[#1A1A1A] mt-0.5">{reportStudent?.name}</h5>
                    <div className="text-xs text-gray-500 font-mono mt-1">
                      Role Account: <span className="font-bold">{reportStudent?.role}</span> | {reportTeam?.name}
                    </div>

                    <div className="mt-6 space-y-4">
                      <h6 className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400 font-mono border-b border-gray-100 pb-1">
                        Dynamic Capability Matrices
                      </h6>
                      <div className="space-y-2">
                        {[
                          { label: 'Financial Awareness', val: reportStudent?.participationScore || 85 },
                          { label: 'Decision-Making Under Crisis', val: reportStudent?.confidenceScore || 78 },
                          { label: 'Risk Protection Diagnostic Accuracy', val: reportStudent?.engagementScore || 80 },
                          { label: 'Leadership Defense Quality', val: Math.min(100, (reportStudent?.participationScore || 80) + (reportStudent?.decisionsMade || 1) * 3) }
                        ].map((metric, idx) => (
                          <div key={idx} className="space-y-1">
                            <div className="flex justify-between text-[11px] font-sans">
                              <span className="font-semibold text-gray-600">{metric.label}</span>
                              <span className="font-mono font-bold text-brand-navy">{metric.val}%</span>
                            </div>
                            <div className="w-full h-1.5 bg-gray-100 rounded-none overflow-hidden">
                              <div className="h-full bg-[#1A1A1A]" style={{ width: `${metric.val}%` }} />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h6 className="text-[10px] uppercase tracking-wider font-extrabold text-[#C5A059] font-mono border-b border-gray-100 pb-1">
                        Active Faculty Observations
                      </h6>
                      
                      {studentObservations.length === 0 ? (
                        <p className="text-xs text-gray-400 italic mt-3 leading-relaxed">
                          No descriptive observations logged yet for this student. Defaulting to general cohort behavior logs. Record observations in Tab 2 to dynamically populate here.
                        </p>
                      ) : (
                        <div className="space-y-3 mt-3">
                          {studentObservations.map((obs) => (
                            <div key={obs.id} className="p-3 bg-white border border-[#E5E5E0] rounded-none">
                              <div className="flex justify-between text-[10px] text-gray-400 font-bold font-mono">
                                <span className="text-[#A58039]">{obs.category}</span>
                                <span>{obs.activityId}</span>
                              </div>
                              <p className="text-xs text-gray-600 italic mt-1 leading-snug">"{obs.text}"</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="p-4 bg-[#F7F7F5] border border-[#E5E5E0] rounded-none">
                      <div className="text-[10px] uppercase font-mono font-bold text-gray-400 mb-1">Pedagogical Stance Statement</div>
                      <p className="text-[11px] text-gray-600 leading-relaxed font-light">
                        Candidate has successfully demonstrated active contribution and defended risk assumptions during experimental learning. Performance satisfies Level 4 "Proficient" indicators within the Decision Science framework.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* REPORT TYPE 2: Parent Summary */}
            {reportType === 'parent' && (
              <div className="space-y-6 animate-fade-in text-[#1A1A1A] max-w-3xl mx-auto">
                <div className="text-center space-y-2 max-w-xl mx-auto mb-6">
                  <h5 className="text-lg font-serif font-bold text-[#1A1A1A] uppercase tracking-wider">
                    Parental Engagement Summary
                  </h5>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    A constructive evaluation of how your child navigates complex, real-world finance variables, stress factors, and collaborative consensus rounds rather than passive memorization.
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-6 border-t border-b border-gray-100 py-6">
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase text-gray-400 block font-mono">Student Name</span>
                      <strong className="text-sm text-[#1A1A1A] font-serif">{reportStudent?.name}</strong>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase text-gray-400 block font-mono">Assigned Role in Cohort</span>
                      <span className="text-xs font-semibold text-gray-600">{reportStudent?.role}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] uppercase text-gray-400 block font-mono">Decision Laboratory Progress</span>
                      <span className="text-xs bg-[#F4F9F2] text-emerald-900 border border-[#D1E6CF] py-0.5 px-2 text-[10px] uppercase font-extrabold">Active decision locks logged</span>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h6 className="text-[10px] uppercase tracking-wider font-extrabold text-[#A58039] font-mono">
                      Competency Indicators
                    </h6>
                    <ul className="space-y-2.5 text-xs text-gray-600 leading-normal">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Protective Mindset:</strong> High ability to separate speculative assets from life-shielding emergency assets during the ₹10 Lakh wealth folder.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span><strong>Rational Skepticism:</strong> Successfully identified warning signs of Ponzi schemes, defending reporting routes based on evidence.</span>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-amber-50/50 border border-[#E5E5E0] text-[11px] text-gray-600 leading-relaxed rounded-none">
                  <strong className="text-[#A58039] uppercase font-mono block mb-1">Qualitative Focus Note:</strong>
                  {studentObservations.length > 0 ? (
                    <span>"{studentObservations[0].text}"</span>
                  ) : (
                    <span>Candidate demonstrated stable analytical behavior, taking active leadership in allocation buffers. High team interaction levels throughout.</span>
                  )}
                </div>
              </div>
            )}

            {/* REPORT TYPE 3: Principal Report */}
            {reportType === 'principal' && (
              <div className="space-y-6 animate-fade-in text-[#1A1A1A]">
                <div className="flex justify-between items-start border-b border-gray-100 pb-3 mb-4">
                  <div>
                    <h5 className="text-base font-serif font-bold text-[#1A1A1A] uppercase tracking-wider">
                      Executive Principal Dashboard
                    </h5>
                    <p className="text-[10px] text-gray-500">Cohort progression indices for school management boards.</p>
                  </div>
                  <div className="text-right">
                    <span className="text-[11px] font-bold text-[#A58039] block">98% Capability Index</span>
                    <span className="text-[9px] text-gray-400 font-mono">Across 5 cohorts</span>
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white border border-[#E5E5E0] p-4 rounded-none text-center space-y-2">
                    <GraduationCap className="w-6 h-6 text-[#C5A059] mx-auto" />
                    <strong className="text-xl font-bold font-serif block">100%</strong>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Task Engagement</span>
                    <p className="text-[9px] text-gray-500 leading-normal">Full compliance across the five specialized simulations.</p>
                  </div>

                  <div className="bg-white border border-[#E5E5E0] p-4 rounded-none text-center space-y-2">
                    <BarChart3 className="w-6 h-6 text-[#C5A059] mx-auto" />
                    <strong className="text-xl font-bold font-serif block">{observations.length}</strong>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Faculty Log Records</span>
                    <p className="text-[9px] text-gray-500 leading-normal">Independent performance metrics entered into classroom database.</p>
                  </div>

                  <div className="bg-white border border-[#E5E5E0] p-4 rounded-none text-center space-y-2">
                    <Presentation className="w-6 h-6 text-[#C5A059] mx-auto" />
                    <strong className="text-xl font-bold font-serif block">Proficient</strong>
                    <span className="text-[10px] uppercase font-bold text-gray-400 block">Class Median</span>
                    <p className="text-[9px] text-gray-500 leading-normal">Weighted averages tracking across active candidate groups.</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <h6 className="text-[10px] uppercase tracking-wider font-extrabold text-[#1A1A1A] font-mono border-b border-gray-100 pb-1">
                    Key Highlight Observations Summary
                  </h6>
                  <div className="max-h-[150px] overflow-y-auto space-y-2.5 pr-2">
                    {observations.slice(0, 3).map((obs) => (
                      <div key={obs.id} className="text-xs text-gray-600 leading-relaxed border-l-2 border-[#C5A059] pl-3 italic">
                        "{obs.text}" — <strong className="text-gray-700 font-semibold">{obs.studentName}</strong>, {obs.teamName}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {reportType === 'portfolio' && (
              <div className="space-y-6 animate-fade-in text-[#1A1A1A] font-serif border-t border-gray-200 pt-6">
                <div className="border-b-2 border-stone-850 pb-4">
                  <span className="text-[10px] font-mono uppercase bg-[#1A1A1A] text-white px-2 py-0.5 font-bold tracking-wider rounded-none">
                    Verified Candidate Portfolio Case
                  </span>
                  <h5 className="text-2xl font-black uppercase text-brand-navy mt-2">
                    {reportStudent?.showcase?.narrativeTitle || `${reportStudent?.name || 'Candidate'}'s Strategic Capability Showcase`}
                  </h5>
                  <p className="text-[10px] font-mono text-[#C5A059] uppercase tracking-wider italic">
                    STUDENT DECLARED ID: {reportStudent?.rollNumber || 'APS-REG-CANDIDATE'} | ROLE: {reportStudent?.role || 'Lead Analyst'}
                  </p>
                </div>

                {/* Main Bio/Headline section */}
                <div className="grid md:grid-cols-4 gap-6 py-4 border-b border-gray-150">
                  <div className="md:col-span-3 space-y-3 font-sans">
                    <span className="text-[9px] font-mono uppercase text-[#A58039] font-black tracking-widest block">
                      Professional Statement
                    </span>
                    <p className="text-xs text-gray-700 leading-relaxed font-serif italic">
                      "{reportStudent?.showcase?.professionalBio || 'Analyzing systemic allocations and risk profiles using objective empirical models to protect cooperative wealth reserves with precision.'}"
                    </p>
                    <div className="text-[10.5px]">
                      <span className="font-bold text-gray-400 text-[8.5px] uppercase font-mono block">Career Aspirations:</span>
                      <p className="font-bold text-gray-800 border-l-2 border-[#C5A059] pl-2 mt-0.5">
                        {reportStudent?.showcase?.careerAspiration || 'Financial due diligence controller, strategic risk advisory, or asset valuation'}
                      </p>
                    </div>
                  </div>

                  <div className="md:col-span-1 bg-[#F9FAF8] border border-gray-200 p-4 font-mono text-[10px] space-y-2 text-center rounded-none flex flex-col justify-center">
                    <span className="text-[8.5px] text-gray-400 block font-bold uppercase">CAPABILITY INDEX</span>
                    <div className="text-lg font-black text-brand-navy">
                      {reportStudent ? (reportStudent.engagementScore + reportStudent.participationScore) : 160} XP
                    </div>
                    <div className="text-gray-500 text-[9px] font-medium leading-none">
                      CONFIDENCE: <strong className="text-gray-700">{reportStudent?.confidenceScore || 80}%</strong>
                    </div>
                  </div>
                </div>

                {/* Skills indicators */}
                <div className="py-2.5">
                  <span className="text-[9px] font-mono uppercase text-[#A58039] font-black tracking-widest block mb-2.5">
                    Affiliated Capability Credentials
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {!(reportStudent?.showcase?.featuredSkills) || reportStudent.showcase.featuredSkills.length === 0 ? (
                      <span className="text-[10px] font-sans font-light italic text-gray-400">No custom competency seals selected yet. Defaulting to general core.</span>
                    ) : (
                      reportStudent.showcase.featuredSkills.map((sk: string) => (
                        <span key={sk} className="bg-stone-50 border border-stone-300 px-2 py-0.5 font-mono text-[8.5px] text-stone-800 font-bold uppercase rounded-none">
                          🛡️ {sk}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* Detailed project reflections logs inside reports */}
                <div className="pt-4 space-y-4 font-sans text-xs">
                  <span className="text-[9px] font-mono uppercase text-[#A58039] font-black tracking-widest block font-bold">
                    Portfolio Experience Logs
                  </span>

                  <div className="space-y-4">
                    {[
                      { key: 'sim1', title: 'Simulation 1: First Salary Budget Allocation' },
                      { key: 'sim2', title: 'Simulation 2: Emergency Response Tactics' },
                      { key: 'sim3', title: 'Simulation 3: Scam Defense Audits' },
                      { key: 'sim4', title: 'Simulation 4: Strategic Capital Portfolio Growth' },
                      { key: 'sim5', title: 'Simulation 5: Young Investor pitch Boardroom' }
                    ].map(proj => {
                      const summary = (reportStudent?.showcase?.projectSummaries as any)?.[proj.key] || {
                        summary: 'Developed cost budget allocations balancing yield profiles against liability reserves.',
                        rationale: 'Created active emergency preservation channels to secure risk benchmarks.',
                        skillsHighlighted: ['Systemic Budgeting'],
                        confidenceRating: 5
                      };

                      return (
                        <div key={proj.key} className="border-l-2 border-stone-250 pl-4 py-1 space-y-1 bg-white">
                          <div className="flex justify-between items-center border-b border-stone-100 pb-1">
                            <span className="font-serif font-bold text-brand-navy block text-[11px] uppercase">{proj.title}</span>
                            <span className="text-yellow-600 font-mono text-[9px] block">
                              {'★'.repeat(summary.confidenceRating || 4)}{'☆'.repeat(5 - (summary.confidenceRating || 4))}
                            </span>
                          </div>
                          <div className="grid md:grid-cols-2 gap-4 text-[10.5px]">
                            <div>
                              <strong className="text-gray-400 uppercase text-[8px] font-mono block">Action Settle Summary</strong>
                              <p className="text-gray-650 font-light mt-0.5">{summary.summary}</p>
                            </div>
                            <div>
                              <strong className="text-gray-400 uppercase text-[8px] font-mono block">Decision Rationale</strong>
                              <p className="text-gray-650 font-medium italic mt-0.5 font-serif">"{summary.rationale}"</p>
                            </div>
                          </div>
                        </div>
                      );
                    })}

                    {/* Render any completed specialism aux summaries */}
                    {reportStudent?.showcase?.projectSummaries && Object.entries(reportStudent.showcase.projectSummaries)
                      .filter(([k]) => k.startsWith('aux-'))
                      .map(([key, val]) => {
                        const summaryVal = val as any;
                        let label = key === 'aux-crisis' ? 'Honors advanced Speciality: Crisis Leadership' : key === 'aux-ethics' ? 'Honors advanced Speciality: Ethical Study' : 'Honors advanced Speciality: Collaborative Arbitration';
                        return (
                          <div key={key} className="border-l-2 border-[#C5A059] pl-4 py-1.5 bg-[#FAF9F5] border-dashed">
                            <div className="flex justify-between items-center border-b border-amber-250 pb-1 bg-amber-50/15 px-2">
                              <span className="font-serif font-extrabold text-[#A58039] block text-[10.5px] uppercase font-black">👑 {label}</span>
                              <span className="bg-[#A58039] text-[#FFF] text-[7.5px] font-mono px-1 rounded-none uppercase font-bold leading-none">SEALED TRANSCRIPTION</span>
                            </div>
                            <div className="grid md:grid-cols-2 gap-3 text-[10.5px] mt-1.5">
                              <div>
                                <strong className="text-gray-400 uppercase text-[8px] font-mono block">Action Settle Summary</strong>
                                <p className="text-gray-650 font-light mt-0.5">{summaryVal.summary}</p>
                              </div>
                              <div>
                                <strong className="text-gray-400 uppercase text-[8px] font-mono block">Decision Rationale</strong>
                                <p className="text-gray-650 font-medium italic mt-0.5 font-serif">"{summaryVal.rationale}"</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                  </div>
                </div>
              </div>
            )}

            {/* Report Footer Signature Block */}
            {printIframeMessage && (
              <div className="mt-6 p-3 bg-amber-50 border border-amber-200 text-[#855D10] text-[10px] font-mono leading-relaxed rounded-none flex items-start gap-2 animate-fade-in" id="iframe-print-warning-banner">
                <AlertTriangle className="w-4 h-4 text-[#A58039] shrink-0 mt-0.5 animate-pulse" />
                <div className="space-y-0.5">
                  <span className="block font-bold uppercase tracking-wider text-[9px] text-[#A58039]">🔒 BROWSER PRINT SECURITY NOTICE</span>
                  <p className="font-normal text-[10px] text-[#A58039] leading-relaxed">{printIframeMessage}</p>
                </div>
              </div>
            )}

            <div className="border-t border-gray-200 mt-8 pt-6 flex justify-between items-center text-[10px] font-mono text-gray-400">
              <div>
                <span>COHORT OBSERVER: <strong>REYOU FACULTY AGENT</strong></span>
              </div>
              <div className="flex gap-4">
                <button
                  onClick={triggerSafePrint}
                  className="px-3 py-1 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[9px] font-bold uppercase cursor-pointer rounded-none flex items-center space-x-1"
                >
                  <Download className="w-3 h-3 text-[#C5A059]" />
                  <span>PRINT REPORT</span>
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

      {activeSubTab === 'assets' && (
        <div className="bg-white border border-[#E5E5E0] p-8 rounded-none shadow-xs space-y-8 animate-fade-in text-brand-navy">
          <div className="border-b border-gray-100 pb-5">
            <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#C5A059] block font-mono">REYOU Curriculum Storage</span>
            <h4 className="font-serif text-lg font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5">
              Classroom Delivery Assets & Manuals
            </h4>
            <p className="text-xs text-gray-400">Institutional resources for running Grade 12 experiential leadership simulations without a finance background.</p>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Sidebar selection */}
            <div className="lg:col-span-3 space-y-2">
              <span className="text-[8px] uppercase tracking-widest text-[#8A8A85] font-mono font-bold block mb-2 font-bold">CURRICULUM MODULES</span>
              {[
                { id: 'workbooks', label: '1. Student Workbooks' },
                { id: 'sops', label: '2. Faculty SOP System' },
                { id: 'framework', label: '3. Company Analysis' },
                { id: 'competition', label: '4. Young Investor Tournament' },
                { id: 'handbook', label: '5. Facilitator Handbook' },
                { id: 'manual', label: '6. Founder Manual' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setSelectedAssetModule(m.id as any)}
                  className={`w-full text-left px-4 py-3 text-xs uppercase font-bold tracking-wider rounded-none cursor-pointer border flex items-center justify-between transition-all
                    ${selectedAssetModule === m.id
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-extrabold'
                      : 'bg-[#F7F7F5] text-gray-600 border-transparent hover:bg-gray-100'
                    }
                  `}
                >
                  <span>{m.label}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              ))}
              
              <div className="mt-8 pt-6 border-t border-gray-150 space-y-3">
                <button
                  onClick={() => {
                    const printContents = document.getElementById('printable-asset-area')?.innerHTML;
                    if (printContents) {
                      const printWindow = window.open('', '_blank');
                      if (printWindow) {
                        printWindow.document.write('<html><head><title>REYOU Faculty Guide - ' + selectedAssetModule.toUpperCase() + '</title><style>body { font-family: sans-serif; padding: 40px; line-height: 1.6; color: #1A1A1A; } h1, h2, h3, h4 { font-family: Georgia, serif; color: #111; } .pts { margin-left: 20px; } .bg-white { border: 1px solid #ddd; padding: 15px; margin-bottom: 15px; } .bg-[#1A1A1A] { background: #1a1a1a; color: white; padding: 12px; margin: 15px 0; border-left: 4px solid #A58039; } .badge { font-weight: bold; background: #eee; font-size: 10px; padding: 3px 6px; }</style></head><body>');
                        printWindow.document.write('<div style="border-bottom: 2px solid #ccc; padding-bottom: 10px; margin-bottom: 20px;"><span style="font-size: 10px; font-weight: bold; text-transform: uppercase; color: #A58039;">REYOU Education Simulation Portfolio</span><h1>Classroom Operational Delivery Assets</h1></div>');
                        printWindow.document.write(printContents);
                        printWindow.document.write('</body></html>');
                        printWindow.document.close();
                        printWindow.print();
                      }
                    } else {
                      window.print();
                    }
                  }}
                  className="w-full py-2.5 bg-[#A58039] hover:bg-[#8F6D2F] text-white text-[10px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                >
                  <Download className="w-3.5 h-3.5" /> Export Selected
                </button>

                <button
                  onClick={() => {
                    const printWindow = window.open('', '_blank');
                    if (!printWindow) {
                      window.print();
                      return;
                    }
                    
                    let html = `
                      <html>
                        <head>
                          <title>REYOU Education - Comprehensive Institutional Guide</title>
                          <style>
                            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=JetBrains+Mono&display=swap');
                            body { font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 50px; line-height: 1.6; color: #1A1A19; max-width: 900px; margin: 0 auto; }
                            h1 { font-family: "Playfair Display", Georgia, serif; font-size: 32px; color: #1A1A1A; margin-bottom: 5px; text-transform: uppercase; letter-spacing: 0.5px; font-weight: 700; }
                            h2 { font-family: "Playfair Display", Georgia, serif; font-size: 22px; color: #1A1A1A; border-bottom: 2.5px solid #C5A059; padding-bottom: 8px; margin-top: 50px; text-transform: uppercase; font-weight: 600; }
                            h3 { font-family: "Playfair Display", Georgia, serif; font-size: 16px; color: #111; margin-top: 30px; margin-bottom: 12px; border-bottom: 1px solid #E5E5E0; padding-bottom: 6px; font-weight: 600; }
                            h4 { font-size: 13px; color: #1A1A1A; margin: 18px 0 6px 0; font-weight: 600; text-transform: uppercase; font-family: "Inter", sans-serif; letter-spacing: 0.5px; }
                            p { font-size: 12px; color: #4A4A49; font-weight: 300; margin: 6px 0 12px 0; }
                            ul { font-size: 11px; color: #5C5C59; padding-left: 20px; margin: 6px 0; }
                            li { margin-bottom: 5px; font-weight: 300; }
                            .meta { font-size: 9px; font-weight: 800; color: #A58039; text-transform: uppercase; font-family: "JetBrains Mono", monospace; letter-spacing: 1px; }
                            .subtitle { font-size: 11px; color: #8A8A85; font-style: italic; margin-bottom: 25px; }
                            .card { background: #FCFCFB; border: 1px solid #E5E5E0; padding: 22px; margin-bottom: 22px; border-left: 3px solid #C5A059; }
                            .script-box { background: #1A1A1A; color: #FFFFFF; font-family: "JetBrains Mono", monospace; font-size: 10px; padding: 14px; border-left: 3px solid #C5A059; margin: 12px 0; line-height: 1.5; }
                            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 12px; }
                            .grid-item { background: #F7F7F5; padding: 12px; border: 1px solid #E5E5E0; font-size: 11px; line-height: 1.4; border-left: 2px solid #8A8A85; }
                            .page-break { page-break-before: always; }
                          </style>
                        </head>
                        <body>
                          <div style="text-align: center; margin-bottom: 50px; border-bottom: 3px double #C5A059; padding-bottom: 35px; page-break-after: avoid;">
                            <span class="meta" style="font-size: 11px; letter-spacing: 2px;">REYOU EDUCATION GROUP</span>
                            <h1 style="margin-top: 10px;">Simulation Portfolio syllabus</h1>
                            <p style="font-size: 13px; color: #4A4A49; margin-top: 10px; font-weight: 300;">Institutional experiential learning curricula & faculty operations playbook for Grade 12 academies.</p>
                          </div>
                    `;

                    // 1. Student Workbooks
                    html += `<h2>1. Complete Student Workbook System</h2>`;
                    STUDENT_WORKBOOKS.forEach(wb => {
                      html += `
                        <div class="card">
                          <span class="meta">workbook activity blueprint</span>
                          <h3 style="margin-top: 5px; border: 0; padding: 0;">${wb.title}</h3>
                          <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${wb.subtitle}</p>
                      `;
                      wb.sections.forEach(sec => {
                        html += `
                          <h4>${sec.heading}</h4>
                          <p>${sec.content}</p>
                        `;
                        if (sec.points) {
                          html += `<ul>`;
                          sec.points.forEach(pt => {
                            html += `<li>${pt}</li>`;
                          });
                          html += `</ul>`;
                        }
                      });
                      html += `</div>`;
                    });

                    html += `<div class="page-break"></div>`;

                    // 2. Facilitator SOP System
                    html += `<h2>2. Complete Facilitator SOP System</h2>`;
                    FACILITATOR_SOPS.forEach(sop => {
                      html += `
                        <div class="card">
                          <span class="meta">faculty operating standard procedure</span>
                          <h3 style="margin-top: 5px; border: 0; padding: 0;">${sop.title}</h3>
                          <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${sop.subtitle}</p>
                      `;
                      sop.sections.forEach(sec => {
                        html += `
                          <h4>${sec.heading}</h4>
                          <p>${sec.content}</p>
                        `;
                        if (sec.points) {
                          html += `<ul>`;
                          sec.points.forEach(pt => {
                            html += `<li>${pt}</li>`;
                          });
                          html += `</ul>`;
                        }
                        if (sec.script) {
                          html += `
                            <div class="script-box">
                              <strong style="color: #C5A059; display: block; font-size: 8px; margin-bottom: 4px; uppercase tracking-wider">FACILITATOR SPOKEN SCRIPT:</strong>
                              "${sec.script}"
                            </div>
                          `;
                        }
                      });
                      html += `</div>`;
                    });

                    html += `<div class="page-break"></div>`;

                    // 3. Company Analysis Framework
                    html += `
                      <h2>3. 7-Stage Corporate Due Diligence Methodology</h2>
                      <div class="card">
                        <span class="meta">evaluation rubric</span>
                        <h3 style="margin-top: 5px; border: 0; padding: 0;">${COMPANY_FRAMEWORK.title}</h3>
                        <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${COMPANY_FRAMEWORK.subtitle}</p>
                    `;
                    COMPANY_FRAMEWORK.sections.forEach(sec => {
                      html += `
                        <h4>${sec.heading}</h4>
                        <p>${sec.content}</p>
                      `;
                      if (sec.points) {
                        html += `<ul>`;
                        sec.points.forEach(pt => {
                          html += `<li>${pt}</li>`;
                        });
                        html += `</ul>`;
                      }
                    });
                    html += `</div>`;

                    // 4. Young Investor Competition
                    html += `
                      <h2>4. Young Investor Tournament System</h2>
                    `;

                    YOUNG_INVESTOR_COMPETITION_RULEBOOK.forEach(hb => {
                      html += `
                        <div class="card">
                          <span class="meta">Tournament Rulebook Chapter</span>
                          <h3 style="margin-top: 5px; border: 0; padding: 0;">${hb.title}</h3>
                          <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${hb.subtitle}</p>
                      `;
                      hb.sections.forEach(sec => {
                        html += `
                          <h4>${sec.heading}</h4>
                          <p>${sec.content}</p>
                        `;
                        if (sec.points) {
                          html += `<ul>`;
                          sec.points.forEach(pt => {
                            html += `<li>${pt}</li>`;
                          });
                          html += `</ul>`;
                         }
                        if (sec.script) {
                          html += `
                            <div class="script-block" style="margin-top: 8px; margin-bottom: 8px;">
                              <strong style="color: #A58039; font-size: 10px;">SCRIPTS & PROMPTS:</strong><br/>
                              <em>"${sec.script}"</em>
                            </div>
                          `;
                        }
                      });
                      html += `</div>`;
                    });

                    html += `<div class="page-break"></div>`;

                    // 5. Complete 20-Section Facilitator Handbook
                    html += `<h2>5. Master 20-Section Facilitator Handbook</h2>`;
                    COMPLETE_FACILITATOR_HANDBOOK.forEach(hb => {
                      html += `
                        <div class="card">
                          <span class="meta">Facilitator Guide Unit</span>
                          <h3 style="margin-top: 5px; border: 0; padding: 0;">${hb.title}</h3>
                          <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${hb.subtitle}</p>
                      `;
                      hb.sections.forEach(sec => {
                        html += `
                          <h4>${sec.heading}</h4>
                          <p>${sec.content}</p>
                        `;
                        if (sec.points) {
                          html += `<ul>`;
                          sec.points.forEach(pt => {
                            html += `<li>${pt}</li>`;
                          });
                          html += `</ul>`;
                        }
                        if (sec.script) {
                          html += `
                            <div class="script-box">
                              <strong style="color: #C5A059; display: block; font-size: 8px; margin-bottom: 4px; uppercase tracking-wider">FACILITATOR SPOKEN SCRIPT:</strong>
                              "${sec.script}"
                            </div>
                          `;
                        }
                      });
                      html += `</div>`;
                    });

                    html += `<div class="page-break"></div>`;

                    // 6. Complete 17-Section Founder Operator Manual
                    html += `<h2>6. Founder Operator Manual</h2>`;
                    FOUNDER_OPERATOR_MANUAL.forEach(fm => {
                      html += `
                        <div class="card">
                          <span class="meta">Founder Operational Playbook</span>
                          <h3 style="margin-top: 5px; border: 0; padding: 0;">${fm.title}</h3>
                          <p style="font-size: 11px; color: #A58039; font-weight: 500; margin-top: -5px;">${fm.subtitle}</p>
                      `;
                      fm.sections.forEach(sec => {
                        html += `
                          <h4>${sec.heading}</h4>
                          <p>${sec.content}</p>
                        `;
                        if (sec.points) {
                          html += `<ul>`;
                          sec.points.forEach(pt => {
                            html += `<li>${pt}</li>`;
                          });
                          html += `</ul>`;
                        }
                      });
                      html += `</div>`;
                    });

                    html += `
                        </body>
                      </html>
                    `;
                    
                    printWindow.document.write(html);
                    printWindow.document.close();
                    printWindow.print();
                  }}
                  className="w-full py-2 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[10px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border border-[#C5A059]"
                >
                  <FileText className="w-3.5 h-3.5 text-[#C5A059]" /> Export Full Guide
                </button>
                <p className="text-[10px] text-gray-400 mt-2 leading-relaxed text-center font-light">Export comprehensive checklists and SOP files for offline physical folders.</p>
              </div>
            </div>

            {/* Main content display */}
            <div className="lg:col-span-9 bg-[#FBFBFA] border border-[#E5E5E0] p-6 md:p-8 rounded-none relative text-[#1A1A1A]" id="printable-asset-area">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C5A059]"></div>
              
              {/* STUDENT WORKBOOKS */}
              {selectedAssetModule === 'workbooks' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-gray-200 pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 01</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">COMPLETE STUDENT WORKBOOK SYSTEM</h3>
                    <p className="text-xs text-gray-500 mt-1">Structured unit guides, critical checkpoints, and reflective prompts verified by principals.</p>
                  </div>

                  <div className="space-y-6">
                    {STUDENT_WORKBOOKS.map((wb) => (
                      <div key={wb.id} className="bg-white border border-[#E5E5E0] p-5 space-y-3 relative">
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{wb.title}</h4>
                            <span className="text-[10px] text-[#A58039] font-sans font-medium">{wb.subtitle}</span>
                          </div>
                          <span className="bg-[#F7F7F5] border border-[#E5E5E0] text-[8px] font-mono px-2 py-0.5 text-gray-500 uppercase tracking-wider font-bold">APPROVED UNIT</span>
                        </div>

                        <div className="space-y-3.5 text-xs text-gray-600 leading-relaxed font-sans">
                          {wb.sections.map((sec, i) => (
                            <div key={i} className="space-y-1.5">
                              <h5 className="font-bold text-[#1A1A1A] text-[11px] flex items-center gap-1.5 pt-1.5 border-t border-gray-50/60 first:border-t-0 first:pt-0">
                                <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                              </h5>
                              <p className="font-light">{sec.content}</p>
                              {sec.points && (
                                <ul className="list-disc pl-5 space-y-1 text-gray-500 text-[11px] font-light">
                                  {sec.points.map((pt, idx) => (
                                    <li key={idx}>{pt}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FACILITATOR SOPS */}
              {selectedAssetModule === 'sops' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-gray-200 pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 02</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">COMPLETE FACILITATOR SOP SYSTEM</h3>
                    <p className="text-xs text-gray-500 mt-1">Standard Operating Procedures, Intervention Guides, and high-pressure Escalation scripts.</p>
                  </div>

                  <div className="space-y-6">
                    {FACILITATOR_SOPS.map((sop) => (
                      <div key={sop.id} className="bg-white border border-[#E5E5E0] p-5 space-y-4">
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{sop.title}</h4>
                            <span className="text-[10px] text-[#A58039] font-sans font-medium">{sop.subtitle}</span>
                          </div>
                          <span className="bg-emerald-50 border border-emerald-150 text-[8px] font-mono px-2 py-0.5 text-emerald-800 uppercase tracking-wider font-extrabold font-mono font-bold">READY RUN</span>
                        </div>

                        <div className="space-y-3.5 text-xs text-gray-600 leading-relaxed font-sans">
                          {sop.sections.map((sec, i) => (
                            <div key={i} className="space-y-2">
                              <h5 className="font-bold text-[#1A1A1A] text-[11px] flex items-center gap-1.5 pt-2 border-t border-gray-50/60 first:border-t-0 first:pt-0">
                                <Award className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                              </h5>
                              <p className="font-light">{sec.content}</p>
                              
                              {sec.points && (
                                <ul className="list-disc pl-5 space-y-1 text-gray-500 text-[11px] font-light">
                                  {sec.points.map((pt, idx) => (
                                    <li key={idx}>{pt}</li>
                                  ))}
                                </ul>
                              )}

                              {sec.script && (
                                <div className="bg-[#1A1A1A] text-white p-3 border-l-2 border-[#C5A059] font-mono text-[10px] my-2 leading-relaxed">
                                  <strong className="text-[#C5A059] block text-[8px] uppercase tracking-wider mb-1 font-mono">FACILITATOR SPOKEN SCRIPT:</strong>
                                  "{sec.script}"
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* COMPANY ANALYSIS FRAMEWORK */}
              {selectedAssetModule === 'framework' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-gray-200 pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 03</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">{COMPANY_FRAMEWORK.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">{COMPANY_FRAMEWORK.subtitle}</p>
                  </div>

                  <div className="space-y-5 bg-white border border-[#E5E5E0] p-6 font-sans">
                    <p className="text-xs text-gray-600 leading-relaxed mb-4 font-light border-b border-gray-100 pb-3">
                      This formal analysis methodology is utilized in Simulation Blocks 04 and 05. Students evaluate company profiles across seven sequential metrics to reach objective boardroom, non-speculative outcomes.
                    </p>

                    <div className="space-y-4 text-xs font-sans">
                      {COMPANY_FRAMEWORK.sections.map((sec, i) => (
                        <div key={i} className="space-y-1.5 border-b border-gray-100 pb-3 last:border-0 last:pb-0">
                          <h4 className="font-bold text-brand-navy text-[11px] flex items-center gap-1.5">
                            <span className="bg-[#F7F7F5] text-gray-700 w-5 h-5 flex items-center justify-center rounded-none text-[9px] font-bold font-mono border border-gray-200">0{i+1}</span>
                            {sec.heading}
                          </h4>
                          <p className="text-gray-600 font-light pl-6">{sec.content}</p>
                          {sec.points && (
                            <ul className="list-disc pl-11 space-y-1 text-gray-500 text-[10px] font-light">
                              {sec.points.map((pt, idx) => (
                                <li key={idx}>{pt}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* YOUNG INVESTOR COMPETITION */}
              {selectedAssetModule === 'competition' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-gray-200 pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 04</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">YOUNG INVESTOR COMPETITION RULEBOOK</h3>
                    <p className="text-xs text-gray-500 mt-1">15-Section Comprehensive Tournament Operations & Corporate Investing Rulebook.</p>
                  </div>

                  <div className="space-y-6">
                    {YOUNG_INVESTOR_COMPETITION_RULEBOOK.map((hb) => (
                      <div key={hb.id} className="bg-white border border-[#E5E5E0] p-5 space-y-4">
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{hb.title}</h4>
                            <span className="text-[10px] text-[#A58039] font-sans font-medium">{hb.subtitle}</span>
                          </div>
                          <span className="bg-[#1A1A1A] text-[#C5A059] border border-[#C5A059] text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider font-extrabold">RULEBOOK MANUAL</span>
                        </div>

                        <div className="space-y-4 text-xs text-gray-600 leading-relaxed font-sans">
                          {hb.sections.map((sec, i) => (
                            <div key={i} className="space-y-2">
                              <h5 className="font-bold text-[#1A1A1A] text-[11px] flex items-center gap-1.5 pt-2 border-t border-gray-50/60 first:border-t-0 first:pt-0">
                                <Shield className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                              </h5>
                              <p className="font-light">{sec.content}</p>
                              
                              {sec.points && (
                                <ul className="list-disc pl-5 space-y-1 text-gray-400 text-[11px] font-light">
                                  {sec.points.map((pt, idx) => (
                                    <li key={idx}>{pt}</li>
                                  ))}
                                </ul>
                              )}

                              {sec.script && (
                                <div className="bg-[#1A1A1A] text-white p-3 border-l-2 border-[#C5A059] font-mono text-[10px] my-2 leading-relaxed">
                                  <strong className="text-[#C5A059] block text-[8px] uppercase tracking-wider mb-1">COMPETITION SCRIPT:</strong>
                                  "{sec.script}"
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FACILITATOR HANDBOOK */}
              {selectedAssetModule === 'handbook' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-[#E5E5E0] pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 05</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">COMPLETE FACILITATOR HANDBOOK</h3>
                    <p className="text-xs text-gray-500 mt-1">20-Section Master Classroom Playbook for the Grade 12 APS Financial Intelligence Programme.</p>
                  </div>

                  <div className="space-y-6">
                    {COMPLETE_FACILITATOR_HANDBOOK.map((hb) => (
                      <div key={hb.id} className="bg-white border border-[#E5E5E0] p-5 space-y-4">
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{hb.title}</h4>
                            <span className="text-[10px] text-[#A58039] font-sans font-medium">{hb.subtitle}</span>
                          </div>
                          <span className="bg-[#1A1A1A] text-[#C5A059] border border-[#C5A059] text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider font-extrabold">MASTER HANDBOOK</span>
                        </div>

                        <div className="space-y-4 text-xs text-gray-600 leading-relaxed font-sans">
                          {hb.sections.map((sec, i) => (
                            <div key={i} className="space-y-2">
                              <h5 className="font-bold text-[#1A1A1A] text-[11px] flex items-center gap-1.5 pt-2 border-t border-gray-50/60 first:border-t-0 first:pt-0">
                                <Award className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                              </h5>
                              <p className="font-light">{sec.content}</p>
                              
                              {sec.points && (
                                <ul className="list-disc pl-5 space-y-1 text-gray-500 text-[11px] font-light">
                                  {sec.points.map((pt, idx) => (
                                    <li key={idx}>{pt}</li>
                                  ))}
                                </ul>
                              )}

                              {sec.script && (
                                <div className="bg-[#1A1A1A] text-white p-3 border-l-2 border-[#C5A059] font-mono text-[10px] my-2 leading-relaxed">
                                  <strong className="text-[#C5A059] block text-[8px] uppercase tracking-wider mb-1">FACILITATOR COACHING PROMPT:</strong>
                                  "{sec.script}"
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* FOUNDER OPERATOR MANUAL */}
              {selectedAssetModule === 'manual' && (
                <div className="space-y-8 animate-fade-in pl-2">
                  <div className="border-b border-[#E5E5E0] pb-4">
                    <span className="text-[9px] uppercase tracking-widest text-[#A58039] font-mono">ASSET PORTFOLIO 06</span>
                    <h3 className="font-serif text-xl font-bold text-brand-navy">FOUNDER OPERATOR MANUAL</h3>
                    <p className="text-xs text-gray-500 mt-1">17-Section Comprehensive Operations Playbook for Kush & non-technical school leaders running school pilots.</p>
                  </div>

                  <div className="space-y-6">
                    {FOUNDER_OPERATOR_MANUAL.map((fm) => (
                      <div key={fm.id} className="bg-white border border-[#E5E5E0] p-5 space-y-4">
                        <div className="flex justify-between items-start border-b border-gray-100 pb-2">
                          <div>
                            <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{fm.title}</h4>
                            <span className="text-[10px] text-[#A58039] font-sans font-medium">{fm.subtitle}</span>
                          </div>
                          <span className="bg-[#1A1A1A] text-[#C5A059] border border-[#C5A059] text-[8px] font-mono px-2 py-0.5 uppercase tracking-wider font-extrabold text-center">FOUNDER MANUAL</span>
                        </div>

                        <div className="space-y-4 text-xs text-gray-600 leading-relaxed font-sans">
                          {fm.sections.map((sec, i) => (
                            <div key={i} className="space-y-2">
                              <h5 className="font-bold text-[#1A1A1A] text-[11px] flex items-center gap-1.5 pt-2 border-t border-gray-50/60 first:border-t-0 first:pt-0">
                                <FileText className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                              </h5>
                              <p className="font-light">{sec.content}</p>
                              
                              {sec.points && (
                                <ul className="list-disc pl-5 space-y-1 text-gray-500 text-[11px] font-light">
                                  {sec.points.map((pt, idx) => (
                                    <li key={idx}>{pt}</li>
                                  ))}
                                </ul>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'insights' && (
        <SimulationInsights />
      )}

      {showProjector && (
        <ProjectorView
          activeTeam={activeTeam}
          timerSecondsLeft={timerSecondsLeft}
          timerActiveStageName={TIMER_STAGES[timerActiveStageIndex].name}
          onClose={() => setShowProjector(false)}
        />
      )}

      {showTeacherScript && (
        <div className="fixed inset-0 z-50 bg-[#0D0D0D]/95 backdrop-blur-xs flex items-center justify-center p-4 md:p-6 select-none font-sans" id="teacher-script-modal">
          <div className="bg-[#141414] border-2 border-[#C5A059] w-full max-w-5xl h-[85vh] flex flex-col justify-between text-white shadow-2xl relative">
            
            {/* Top Bar */}
            <div className="bg-[#1A1A1A] px-6 py-4 border-b border-stone-800 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                <div className="bg-[#C5A059] p-1.5 text-[#1A1A1A] rounded-none">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-sm md:text-lg font-black uppercase text-[#EBEAE4] tracking-wide">🎓 REYOU 9-Act Presentation Companion</h3>
                  <p className="text-[9px] text-[#C5A059] font-mono uppercase tracking-wider block">Step-By-Step Classroom Pilot Script for Non-Financial Facilitators</p>
                </div>
              </div>
              
              <button
                onClick={() => setShowTeacherScript(false)}
                className="text-gray-400 hover:text-white font-mono text-xs border border-stone-800 hover:border-gray-500 px-3 py-1.5 cursor-pointer bg-transparent transition-all"
              >
                CLOSE [ESC]
              </button>
            </div>

            {/* Main Workspace split */}
            <div className="flex-1 flex overflow-hidden">
              
              {/* Left Timeline Panel */}
              <div className="w-68 border-r border-[#262626] p-4 space-y-2 overflow-y-auto bg-[#111] shrink-0">
                <span className="text-[8px] font-mono uppercase tracking-widest text-gray-500 block mb-3 font-bold">REYOU EXPERIENCE ACTS</span>
                {[
                  { title: "ACT 1: THE ARRIVAL", time: "00:00 - 05:00" },
                  { title: "ACT 2: YOUR LIFE BEGINS", time: "05:00 - 15:00" },
                  { title: "ACT 3: LIFE HAPPENS", time: "15:00 - 25:00" },
                  { title: "ACT 4: PRESSURE ROUND", time: "25:00 - 35:00" },
                  { title: "ACT 5: THE TRAP", time: "35:00 - 43:00" },
                  { title: "ACT 6: THE OPPORTUNITY", time: "43:00 - 51:00" },
                  { title: "ACT 7: THE BOARDROOM", time: "51:00 - 61:00" },
                  { title: "ACT 8: THE REVEAL", time: "61:00 - 66:00" },
                  { title: "ACT 9: THE LEGACY", time: "66:00 - 70:00" }
                ].map((st, i) => {
                  const active = scriptCurrentStage === i;
                  return (
                    <button
                      key={i}
                      onClick={() => setScriptCurrentStage(i)}
                      className={`w-full text-left p-3 border cursor-pointer transition-all flex flex-col gap-1 rounded-none ${
                        active 
                          ? 'bg-[#1D1A16] border-[#C5A059] text-[#C5A059]' 
                          : 'bg-transparent border-transparent text-gray-400 hover:bg-[#1A1A1A] hover:text-white'
                      }`}
                    >
                      <div className="flex justify-between items-center leading-none">
                        <span className="font-mono text-[8.5px] uppercase tracking-wider">{st.time}</span>
                        {active && <span className="h-1.5 w-1.5 bg-[#C5A059] rounded-full animate-ping" />}
                      </div>
                      <span className="text-xs font-serif font-bold text-left">{st.title}</span>
                    </button>
                  );
                })}

                <div className="pt-4 border-t border-stone-850 mt-6 space-y-2 text-center text-stone-500">
                  <div className="flex items-center justify-center gap-1 font-mono text-[8.5px]">
                    <Clock className="w-3.5 h-3.5 text-[#C5A059]" />
                    <span>60-70 MIN EXPERIENCE</span>
                  </div>
                  <p className="text-[9px] font-light leading-relaxed">Designed specifically to present to 12-year-old assemblies without dry finance jargon.</p>
                </div>
              </div>

              {/* Right Content Panel */}
              <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-[#141414]">
                
                {/* Stage Title Banner */}
                <div className="border-b border-stone-800 pb-4">
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono uppercase bg-[#C5A059]/10 text-[#C5A059] border border-[#C5A059]/30 px-2 py-0.5 rounded-none font-bold">
                      ACTIVE PRESENTATION TRACKER Step {scriptCurrentStage + 1}
                    </span>
                    <span className="text-[#C5A059] font-mono text-[10px] uppercase font-black tracking-widest">
                      {TEACHER_SCRIPT_STAGES[scriptCurrentStage].timeRange} MINUTES
                    </span>
                  </div>
                  <h4 className="font-serif text-lg md:text-xl font-black text-[#EBEAE4] tracking-tight uppercase leading-none mt-2">
                    {TEACHER_SCRIPT_STAGES[scriptCurrentStage].title}
                  </h4>
                </div>

                {/* Grid blocks */}
                <div className="grid md:grid-cols-2 gap-6 items-start">
                  
                  {/* Cues and Script */}
                  <div className="space-y-4">
                    
                    {/* Visual Cue Alert */}
                    <div className="bg-[#1D1B16] border-l-4 border-[#C5A059] p-4 font-sans space-y-1.5 rounded-none">
                      <span className="text-[9px] font-mono font-black uppercase text-[#C5A059] tracking-wider block">👁️ CLASSROOM PROJECTOR CUES:</span>
                      <p className="text-[11px] text-orange-100 font-light leading-normal">
                        {TEACHER_SCRIPT_STAGES[scriptCurrentStage].visualCue}
                      </p>
                    </div>

                    {/* Simple kids analogy */}
                    <div className="bg-[#15181D] border-l-4 border-sky-400 p-4 font-sans space-y-1.5 rounded-none">
                      <span className="text-[9px] font-mono font-black uppercase text-sky-400 tracking-wider block flex items-center gap-1">
                        💡 12-YEAR-OLD ANALOGY (EASY-TO-UNDERSTAND):
                      </span>
                      <p className="text-[11px] text-sky-100 italic font-medium leading-normal font-serif">
                        "{TEACHER_SCRIPT_STAGES[scriptCurrentStage].simpleAnalogy}"
                      </p>
                    </div>

                    {/* Emotion Anchor & Golden Rules */}
                    <div className="bg-[#1D1616] border-l-4 border-[#C55959] p-4 font-sans space-y-1.5 rounded-none">
                      <span className="text-[9px] font-mono font-black uppercase text-[#C55959] tracking-wider block flex items-center gap-1.5">
                        🎭 TARGET COHORT EMOTIONAL ANCHOR:
                      </span>
                      <p className="text-xs font-serif font-extrabold uppercase tracking-wide text-red-200">
                        ✨ {TEACHER_SCRIPT_STAGES[scriptCurrentStage].emotion}
                      </p>
                    </div>

                  </div>

                  {/* Talking points and Checks */}
                  <div className="space-y-4 font-sans text-xs">
                    
                    {/* Classroom checks checklist */}
                    <div className="bg-[#1A1A1A] border border-stone-850 p-4 space-y-3 rounded-none">
                      <span className="text-[9px] font-mono font-black uppercase text-gray-400 tracking-wider block">📋 WHAT THE FACILITATOR SHOULD CHECK:</span>
                      <div className="space-y-2">
                        {TEACHER_SCRIPT_STAGES[scriptCurrentStage].checklist.map((item, idx) => (
                          <div key={idx} className="flex gap-2 items-start text-[10.5px] text-gray-300 font-light leading-snug">
                            <span className="text-[#C5A059] font-mono font-extrabold select-none mt-0.5">•</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Golden Rule Checklist box */}
                    {TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules && (
                      <div className="bg-[#1A1A1A] border border-stone-850 p-4 space-y-3 rounded-none">
                        <span className="text-[9px] font-mono font-black uppercase text-[#C5A059] tracking-wider block">🛡️ REYOU GOLDEN RULE IN FORCE:</span>
                        <div className="grid grid-cols-2 gap-2 text-[9.5px] font-mono leading-tight border border-stone-850 p-1.5 bg-stone-950">
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">1. GOAL</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).goal}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">2. CONSTRAINT</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).constraint}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">3. HIDDEN RISK</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).hiddenRisk}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">4. DECISION</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).decision}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">5. CONSEQUENCE</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).consequence}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">6. NEW INFO</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).newInfo}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">7. TEAM DEBATE</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).teamDebate}</span>
                          </div>
                          <div className="bg-[#111] p-2 border border-stone-900 rounded-none">
                            <span className="text-gray-500 block text-[8px] uppercase font-bold">8. REFLECTION</span>
                            <span className="text-gray-300">{(TEACHER_SCRIPT_STAGES[scriptCurrentStage].goldenRules as any).reflection}</span>
                          </div>
                        </div>
                      </div>
                    )}

                  </div>

                </div>

                {/* Main Script Lines (Giant and legible from teacher's phone/tablet) */}
                <div className="bg-stone-900 border border-[#C5A059]/10 p-5 space-y-3 rounded-none relative">
                  <div className="absolute top-0 right-0 h-6 px-3 bg-stone-850 border-b border-l border-[#C5A059]/20 text-[#C5A059] text-[8px] font-mono uppercase tracking-widest flex items-center justify-center font-bold">
                    Primary Speaking Script
                  </div>

                  <span className="text-[9px] font-mono font-black uppercase text-[#C5A059] tracking-wider block mb-2">🗣️ WORD-FOR-WORD PRESENTATION DIALOGUE:</span>
                  
                  <div className="space-y-3 font-serif italic text-gray-200 text-xs md:text-sm leading-relaxed max-w-4xl">
                    {TEACHER_SCRIPT_STAGES[scriptCurrentStage].talkingPoints.map((para, pIdx) => (
                      <p key={pIdx} className="font-light pl-4 border-l border-stone-800">
                        "{para}"
                      </p>
                    ))}
                  </div>
                </div>

                {/* Navigation and System integration trigger helper */}
                <div className="bg-[#1A1B1E] border border-[#2b303a] p-4 rounded-none flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-sans">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-black uppercase text-sky-400 tracking-wider">⚡ QUICK-PILOT SHORTCUT ROUTER COMMAND:</span>
                    <p className="text-[10.5px] text-gray-400 font-light">Bring the facilitator command center straight to the relevant system sub-controls with a single tap.</p>
                  </div>
                  
                  <button
                    onClick={() => {
                      if (scriptCurrentStage === 0) {
                        setActiveSubTab('roster');
                        setSuccessMsg("AUTO-ROUTE: Switched to '2. APS Student Onboarding' system subtab to register pupil teams!");
                      } else if (scriptCurrentStage >= 1 && scriptCurrentStage <= 5) {
                        setActiveSubTab('console');
                        setSuccessMsg("AUTO-ROUTE: Switched to '1. Pilot Command Center' to trigger stage and monitor simulations!");
                      } else if (scriptCurrentStage === 6) {
                        setActiveSubTab('observations');
                        setSuccessMsg("AUTO-ROUTE: Switched to '3. Session Observation Logbook' to capture peer defense feedback!");
                      } else {
                        setActiveSubTab('reports');
                        setSuccessMsg("AUTO-ROUTE: Switched to '4. Growth Report Engine' step-by-step to compile portfolios!");
                      }
                      setShowTeacherScript(false);
                      setTimeout(() => setSuccessMsg(null), 8000);
                    }}
                    className="px-4 py-2 bg-stone-850 hover:bg-stone-800 text-sky-400 font-mono text-[9px] uppercase tracking-wider font-extrabold border border-stone-750 transition-all shrink-0 cursor-pointer"
                  >
                    🚀 Router Focus for Stage
                  </button>
                </div>

              </div>
            </div>

            {/* Bottom Controls */}
            <div className="bg-[#1A1A1A] px-6 py-4 border-t border-stone-800 flex justify-between items-center shrink-0">
              <button
                disabled={scriptCurrentStage === 0}
                onClick={() => setScriptCurrentStage(prev => Math.max(0, prev - 1))}
                className="px-4 py-2 bg-stone-850 text-gray-300 border border-stone-800 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-stone-800 hover:text-white font-mono text-xs uppercase tracking-wide cursor-pointer transition-all"
              >
                &larr; Previous Act
              </button>
              
              <div className="font-mono text-xs text-gray-400">
                COMPANION ACT: <strong className="text-[#C5A059]">{scriptCurrentStage + 1} / 9</strong>
              </div>

              <button
                onClick={() => {
                  if (scriptCurrentStage === 8) {
                    setShowTeacherScript(false);
                  } else {
                    setScriptCurrentStage(prev => Math.min(8, prev + 1));
                  }
                }}
                className="px-4 py-2 bg-[#C5A059] hover:bg-[#A58039] text-[#1A1A1A] font-mono text-xs uppercase tracking-wider font-black cursor-pointer transition-all border-none animate-pulse"
              >
                {scriptCurrentStage === 8 ? "Finish & Exit Script Guide" : "Next Act Script &rarr;"}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

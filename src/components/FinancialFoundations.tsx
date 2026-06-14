import React, { useState, useEffect } from 'react';
import { 
  BookOpen, ShieldAlert, Award, AlertCircle, RefreshCw, Layers, CheckCircle2, 
  ChevronRight, Coins, ShieldCheck, TrendingUp, HelpCircle, Save, Layout, Lock, 
  Eye, ArrowRight, UserCheck, Flame, Scale, Landmark, PieChart, Activity, 
  Check, CheckSquare, Sparkles, Book, FileText, Settings, Heart, RotateCcw,
  Presentation, CheckCircle, ClipboardList, Info, HelpCircle as HelpIcon, TrendingDown,
  X, Copy, ExternalLink
} from 'lucide-react';
import { Team, WorkbookAnswers } from '../types';
import RescueLayer from './RescueLayer';

interface FinancialFoundationsProps {
  teams: Team[];
  activeTeamId: string;
  onUpdateTeam: (updatedTeam: Team) => void;
  isLocked?: boolean;
}

const VOCAB_ITEMS = [
  { id: '1', term: 'Income', simpleMeaning: 'Money flowing in regularly', example: 'Your month-end salary envelope', correctDefId: 'A' },
  { id: '2', term: 'Expenses', simpleMeaning: 'Money leaking out for needs/wants', example: 'Paying rent, food bills, or buying tea', correctDefId: 'B' },
  { id: '3', term: 'Saving', simpleMeaning: 'Putting money aside in a safe bucket', example: 'Depositing ₹5,000 in a savings box', correctDefId: 'C' },
  { id: '4', term: 'Emergency Fund', simpleMeaning: 'A critical buffer for unexpected shocks', example: 'Keeping ₹15,000 only for sudden hospital emergencies', correctDefId: 'D' },
  { id: '5', term: 'Investing', simpleMeaning: 'Putting money to active work to compound', example: 'Owning a coconut tree that drops fruit year after year', correctDefId: 'E' },
];

const DEFINITIONS = [
  { id: 'C', text: 'Stashing surplus cash securely so that it does not leak, keeping it 100% safe but earning virtually no growth.' },
  { id: 'A', text: 'The foundational stream of incoming fuel. In the professional world, this is a fixed salary paid for skilled labor.' },
  { id: 'E', text: 'Deploying capital into commercial assets that work for you, compounding value and sharing real company profits over time.' },
  { id: 'D', text: 'An untouchable security defense line (ideally 3–6 months of survival costs) positioned to absorb immediate physical shocks.' },
  { id: 'B', text: 'The mandatory payments leaking out of your budget to cover core survival overheads and lifestyle choices.' }
];

const ASSET_CLASSES = [
  {
    name: 'Cash / Emergency Reserves',
    description: 'Ultimate immediate liquidity. Easily accessed but vulnerable to long-term purchasing decay.',
    riskSolved: 'Immediate survival shocks and physical liquidity crunch.',
    simulationUsage: 'Simulation 1 & 2: Absorbing initial billing cycles, food, medical copays, and rental parameters.',
    whyPeopleUse: 'For transactional speed and guaranteed short-term principal lock.',
    example: 'Bank account balances or paper currency envelopes.'
  },
  {
    name: 'Corporate & Gold Stocks',
    description: 'Direct fractional ownership of commercial enterprises. Maximum compounding leverage but highly volatile.',
    riskSolved: 'Long-term stagnation and capital purchasing decay.',
    simulationUsage: 'Simulation 5: Boardroom due diligence validations, analyzing growth margins, competitors, and debt structures.',
    whyPeopleUse: 'Direct structural growth aligned with economic development and commercial expansion.',
    example: 'Purchasing 100 shares of a national dairy or logistics major.'
  },
  {
    name: 'Sovereign Gold',
    description: 'Physical or digital gold. Trusted historical store of absolute value that survives currency failures.',
    riskSolved: 'Systemic currency inflation and geopolitical sovereign panic.',
    simulationUsage: 'Simulation 4: Resilient wealth allocation splits and safety net inflation hedging.',
    whyPeopleUse: 'A defensive baseline that retains buying power when paper notes face trust erosion.',
    example: 'Government-backed Sovereign Gold Bonds (SGBs) or physically vaulted bullion.'
  },
  {
    name: 'Diversified Mutual Funds',
    description: 'Pooled investment structures containing a wide basket of companies, managed by certified teams.',
    riskSolved: 'Concentration failure from single-company collapse.',
    simulationUsage: 'Simulation 4 & 5: Building core balanced compound engines with passive management frameworks.',
    whyPeopleUse: 'Instant risk division across 100 companies without needing deep daily balance sheet checking.',
    example: 'A diversified multi-cap index fund tracking top national companies.'
  },
  {
    name: 'Institutional Insurance',
    description: 'Mitigation contracts where small regular premiums insulate you from sudden catastrophic bankruptcy.',
    riskSolved: 'Crippling debt trap risks arising from un-hedged life, accident, or property crises.',
    simulationUsage: 'Simulation 2: Active Life Happens scenarios where insurance policies cover ₹2 Lakh medical crises.',
    whyPeopleUse: 'Transferring massive financial liabilities to a robust systemic insurer for peace of mind.',
    example: 'A comprehensive individual health insurance cover.'
  }
];

export default function FinancialFoundations({
  teams,
  activeTeamId,
  onUpdateTeam,
  isLocked = false
}: FinancialFoundationsProps) {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  
  // Tab control: Primer, Leader Guide, Workbook, Projection, Verification, Completion Report
  const [activeSubTab, setActiveSubTab] = useState<'student-primer' | 'facilitator' | 'workbook' | 'slide-deck' | 'alignment' | 'report' | 'rescue'>('student-primer');
  
  // Facilitator Cheat Sheet modal & tab states
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [cheatSheetActiveTab, setCheatSheetActiveTab] = useState<'concepts' | 'prompts' | 'sims'>('concepts');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };
  
  // Workbook local states
  const foundationsAnswers = activeTeam.workbook?.foundations || {
    conceptNotes: '',
    matchedCount: 0,
    portfolioAllocation: {
      cash: 200000,
      insurance: 150000,
      gold: 150000,
      mutualFunds: 300000,
      stocks: 200000
    },
    reflectionAnswer1: '',
    reflectionAnswer2: '',
    completed: false
  };

  // State for matching game
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matchedPairs, setMatchedPairs] = useState<Record<string, string>>({}); // termId -> defId
  const [matchFeedback, setMatchFeedback] = useState<string>('');

  // Slide Deck state
  const [currentSlide, setCurrentSlide] = useState(0);

  // Sync workbook allocations to local sliders
  const [alloc, setAlloc] = useState(foundationsAnswers.portfolioAllocation);

  useEffect(() => {
    setAlloc(foundationsAnswers.portfolioAllocation);
  }, [
    activeTeamId,
    foundationsAnswers.portfolioAllocation.cash,
    foundationsAnswers.portfolioAllocation.insurance,
    foundationsAnswers.portfolioAllocation.gold,
    foundationsAnswers.portfolioAllocation.mutualFunds,
    foundationsAnswers.portfolioAllocation.stocks
  ]);

  // Handle updates to active team workbook foundations
  const updateFoundationsState = (partial: Partial<typeof foundationsAnswers>) => {
    if (isLocked) return;
    
    const currentWorkbook = activeTeam.workbook || {
      sim1: { budgetPlan: '', savingsDecision: '', emergencyDecision: '', rDifficult: '', rSurprised: '', rChange: '' },
      sim2: { crisisResponse: '', revisedBudget: '', recoveryPlan: '', rOverlooked: '', rAdapt: '' },
      sim3: { scamEval: '', redFlags: [], riskNotes: '', rIdentify: '', rMiss: '' },
      sim4: { allocationNotes: '', diversificationAnalysis: '', riskNotes: '', rChoice: '', rWrong: '' },
      sim5: { companyAnalysisNotes: '', investmentReasoning: '', portfolioDefenseNotes: '', rInvest: '', rAvoid: '', rMatter: '' }
    };

    const updatedFoundations = {
      ...foundationsAnswers,
      ...partial
    };

    const updatedTeamObj = {
      ...activeTeam,
      workbook: {
        ...currentWorkbook,
        foundations: updatedFoundations
      }
    };
    onUpdateTeam(updatedTeamObj);
  };

  const handleSliderChange = (key: keyof typeof alloc, val: number) => {
    if (isLocked) return;
    const newAlloc = { ...alloc, [key]: val };
    setAlloc(newAlloc);
    updateFoundationsState({ portfolioAllocation: newAlloc });
  };

  const totalAllocated = Number(alloc.cash) + Number(alloc.insurance) + Number(alloc.gold) + Number(alloc.mutualFunds) + Number(alloc.stocks);
  const targetAllocation = 1000000;
  const allocDiff = targetAllocation - totalAllocated;

  // Real-time Portfolio Assessment Engine
  const evaluatePortfolio = () => {
    if (allocDiff !== 0) {
      return {
        status: 'Unbalanced',
        textColor: 'text-amber-500',
        borderColor: 'border-amber-400',
        bgColor: 'bg-amber-500/10',
        feedback: `Your digital ledger is unbalanced by ₹${Math.abs(allocDiff).toLocaleString()}. Adjust sliders to distribute exactly ₹10,00,000.`
      };
    }

    const { cash, insurance, gold, mutualFunds, stocks } = alloc;

    // Bad/Fragile Portfolio: Over 85% in single stocks, zero defensive buffer
    if (stocks >= 800000) {
      return {
        status: 'Fragile & Speculative (Over-Risky)',
        textColor: 'text-rose-500',
        borderColor: 'border-rose-400',
        bgColor: 'bg-rose-500/10',
        feedback: '⚠️ CRITICAL: Putting 80%+ of your net worth strictly in stocks without healthcare buffers or cash reserves creates high exposure to catastrophic insolvency during market crashes.'
      };
    }

    // Cash Drag / Under-invested Portfolio: Cash and gold hold 80%+, Zero capital growth
    if (cash >= 600000 && (mutualFunds + stocks) <= 150000) {
      return {
        status: 'Cash Drag (Over-Conservative)',
        textColor: 'text-cyan-500',
        borderColor: 'border-cyan-400',
        bgColor: 'bg-cyan-500/10',
        feedback: '⚠️ HIGH CASH DRAG: Keeping almost all your wealth under a mattress solves liquidity risk but guarantees absolute purchasing decay as price inflation slowly grinds down coin value over 10 years.'
      };
    }

    // Zero Insurance Trap
    if (insurance === 0) {
      return {
        status: 'Vulnerable (Zero-Insurance Trap)',
        textColor: 'text-amber-500',
        borderColor: 'border-amber-400',
        bgColor: 'bg-amber-500/10',
        feedback: '⚠️ SYSTEMIC RISK: You have allocated zero to institutional protection. Excellent returns in stocks can be instantly vaporized by a single hospital bill in Simulation 2.'
      };
    }

    // Balanced Institutional-Grade Portfolio
    if (cash >= 100000 && insurance >= 100000 && (mutualFunds + stocks) >= 400000) {
      return {
        status: 'Balanced (Resilient & Growth-Ready)',
        textColor: 'text-emerald-500',
        borderColor: 'border-emerald-500',
        bgColor: 'bg-emerald-500/10',
        feedback: '✨ GOLD STANDARD: You have built a resilient structure. You carry dedicated survival buffers (Cash), catastrophic shock walls (Insurance), and productive engines (Mutual Funds + Stocks) that grow over time.'
      };
    }

    return {
      status: 'Intermediate Allocation',
      textColor: 'text-neutral-500 font-sans',
      borderColor: 'border-[var(--border-main)]',
      bgColor: 'bg-neutral-500/5',
      feedback: 'Good work distributing the wealth. Try to optimize allocations: secure a medical defense layer first (Insurance/Cash) while keeping enough productive capital working (Funds/Stocks).'
    };
  };

  const assessment = evaluatePortfolio();

  // Vocab Match Game handlers
  const handleTermClick = (termId: string) => {
    setSelectedTerm(termId);
  };

  const handleDefClick = (defId: string) => {
    if (!selectedTerm) return;

    const currentItem = VOCAB_ITEMS.find(item => item.id === selectedTerm);
    if (!currentItem) return;

    if (currentItem.correctDefId === defId) {
      const updated = { ...matchedPairs, [selectedTerm]: defId };
      setMatchedPairs(updated);
      setSelectedTerm(null);
      setMatchFeedback('✨ Correct structural pairing matrix logged!');
      
      const count = Object.keys(updated).length;
      updateFoundationsState({ matchedCount: count });
    } else {
      setMatchFeedback('❌ Distorted logic. This definition represents a different structural term.');
    }
  };

  const resetMatchGame = () => {
    setMatchedPairs({});
    setMatchFeedback('');
    setSelectedTerm(null);
    updateFoundationsState({ matchedCount: 0 });
  };

  const slideDeckData = [
    {
      title: 'The Ledger of Survival: How Money Flows',
      points: [
        'Income is the fuel flowing into your system. In professional life, this represents salary paid for labor.',
        'Expenses are the leakage. Your budget must balance rent and food parameters before lifestyle expenses.',
        'Saving is locking surplus currency safely in cash. It is safe from crashes but loses buying power to inflation.',
        'Emergency Funds are untouchable survival lines, protecting you against unexpected physical events.',
        'Investing is putting cash into active commercial operations to gain productive growth as an owner.'
      ],
      script: 'Rahul says: "Imagine managing a water system. Do not leak all incoming flow on splash buckets before securing your emergency cisterns. We build cash dams and direct surplus flows to planting seeds that yield fruits."'
    },
    {
      title: 'Our Asset Armor: The 5 Tools of Leverage',
      points: [
        'Cash reserves act as immediate structural liquidity for rent and groceries.',
        'Insurance transfers heavy catastrophic bills (health/accidents) away from your pocket.',
        'Gold serves as a time-tested defense baseline keeping buying power when currencies decline.',
        'Mutual Funds scale compound growth securely by dividing risk among a group of 100+ businesses.',
        'Stocks let you capture commercial expansion directly by acquiring direct fractional equity as an owner.'
      ],
      script: 'Rahul says: "Every class of assets contains a unique biological profile of risk and speed. Stocks are the high-growth coconut trees, Cash is the immediate water jar, Insurance is the umbrella keeping physical storm damage away."'
    },
    {
      title: 'The Risk Paradox: Why Diversify?',
      points: [
        'Risk represents the statistical likelihood that a business or currency baseline breaks.',
        'Concentration Risk happens when you place 100% of your wealth in one basket (e.g. melon field vulnerability).',
        'Diversification divides assets into dynamic unrelated baskets to secure survival across extreme parameters.',
        'Returns are the yield of risk. True institutional portfolios balance defensive security against commercial compounding.'
      ],
      script: 'Rahul says: "Melon farmer Dev lost everything because locusts destroyed his single crop. Tara survived because she divided resources among underground potatoes, high apples, and carrots. Diversify to survive."'
    },
    {
      title: 'The Owner Statement: How Real Investors Think',
      points: [
        'Gamblers watch ticker lines and ask: \"Will this price chart green up by lunchtime?\"',
        'Professional owners audit corporate balance sheets and inquire: \"What actual utility does this company sell?\"',
        'Key Owner Inquiries: Is the revenue growing? Is the profit growing year-over-year?',
        'Debt Check: What liabilities is the company carrying relative to cash flow reserves?',
        'Competitive Moat: Why can\'t competitors easily copy this business model and steal profits?'
      ],
      script: 'Rahul says: "Do not buy letters on a screen. Buy real working warehouses, commercial equipment, and dedicated business management. In Simulation 5, you must defend these specific balance sheet dynamics."'
    }
  ];

  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-4 md:px-6 py-6 md:py-10 text-[var(--brand-charcoal)]" id="financial-foundations-container">
      
      {/* Editorial Header */}
      <div className="mb-8 border-b-2 border-[var(--border-main)] pb-6 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 bg-[var(--bg-card)]/50 p-6 rounded-sm">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[var(--brand-gold)] italic mb-1 block">Experiential Prep Layer (Asset #5)</span>
          <h1 className="font-serif text-2xl md:text-4xl text-[var(--brand-charcoal)] font-extrabold tracking-tight" style={{ color: 'var(--brand-charcoal)' }}>
            Financial &amp; Investor Foundations
          </h1>
          <p className="text-xs text-[var(--muted-text)] font-mono uppercase tracking-widest mt-1.5 flex items-center gap-1.5">
            <Landmark className="w-3.5 h-3.5" /> EST. DURATION: 15-20 MINS • REQUIRED PRE-REQUISITE FOR LABS
          </p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3 animate-fade-in">
          <button
            onClick={() => setIsCheatSheetOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-[var(--brand-gold-gradient)] text-white text-[10px] sm:text-xs uppercase tracking-widest font-bold shadow-sm hover:brightness-105 transition-all cursor-pointer rounded-none border border-[#c5a059]"
            id="btn-header-cheatsheet"
          >
            <ClipboardList className="w-4 h-4" />
            <span>Classroom Cheat Sheet</span>
          </button>
          
          <div className="flex items-center gap-2 font-mono text-[10px] bg-[var(--bg-page)] px-4 py-2.5 border border-[var(--border-main)] text-[var(--brand-charcoal)]">
            <Activity className="w-3.5 h-3.5 text-[var(--brand-gold)] animate-pulse" />
            <span>FACILITATOR-SAFE ONBOARDING UNIT</span>
          </div>
        </div>
      </div>

      {/* Designer Overlapping Subtabs */}
      <div className="designer-tabs-container mb-8" role="tablist" aria-label="Foundations Subtabs">
        {[
          { id: 'student-primer', label: '📖 Student Primer', icon: BookOpen },
          { id: 'facilitator', label: '🏫 Facilitator Guide', icon: ShieldAlert },
          { id: 'workbook', label: '📊 Interactive Workbook', icon: ClipboardList },
          { id: 'slide-deck', label: '📽️ Projector Slides', icon: Presentation },
          { id: 'alignment', label: '🎯 Verification Matrix', icon: CheckCircle },
          { id: 'report', label: '📊 Build Report', icon: Info },
          { id: 'rescue', label: '🆘 Instructor Rescue', icon: ShieldCheck },
        ].map((tab, index) => {
          const isActive = activeSubTab === tab.id;
          const subtabsArray = ['student-primer', 'facilitator', 'workbook', 'slide-deck', 'alignment', 'report', 'rescue'];
          return (
            <button
              key={tab.id}
              id={`btn-foundations-tab-${tab.id}`}
              onClick={() => setActiveSubTab(tab.id as any)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                  e.preventDefault();
                  const nextIndex = (index + 1) % subtabsArray.length;
                  document.getElementById(`btn-foundations-tab-${subtabsArray[nextIndex]}`)?.focus();
                } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                  e.preventDefault();
                  const prevIndex = (index - 1 + subtabsArray.length) % subtabsArray.length;
                  document.getElementById(`btn-foundations-tab-${subtabsArray[prevIndex]}`)?.focus();
                } else if (e.key === 'Home') {
                  e.preventDefault();
                  document.getElementById(`btn-foundations-tab-${subtabsArray[0]}`)?.focus();
                } else if (e.key === 'End') {
                  e.preventDefault();
                  document.getElementById(`btn-foundations-tab-${subtabsArray[subtabsArray.length - 1]}`)?.focus();
                } else if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setActiveSubTab(tab.id as any);
                }
              }}
              role="tab"
              aria-selected={isActive ? "true" : "false"}
              tabIndex={isActive ? 0 : -1}
              className={`designer-tab-button ${isActive ? 'active' : ''}`}
            >
              <tab.icon className="w-3.5 h-3.5 mr-1.5 shrink-0" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* ================= MAIN INTERACTIVE SWITCH DESK ================= */}
      <div className="bg-[var(--bg-card)] border border-[var(--border-main)] p-6 md:p-8 relative shadow-xs transition-all duration-200" style={{ background: 'var(--bg-card)' }}>
        
        {/* ================= 1. STUDENT PRIMER ================= */}
        {activeSubTab === 'student-primer' && (
          <div className="space-y-10 animate-fade-in" id="sec-primer">
            <div className="max-w-3xl border-l-4 border-[var(--brand-gold)] pl-4">
              <h2 className="font-serif text-lg md:text-xl font-bold italic text-[var(--brand-charcoal)]">The Ledger of Self-Reliance</h2>
              <p className="text-xs text-neutral-500 mt-1 leading-relaxed">
                Before entering the intense decision lab where rent, healthcare parameters, scam operators, and dynamic market events test your leadership daily, analyze these core mechanics of how capital moves.
              </p>
            </div>

            {/* Section 1: How Money Flows */}
            <div className="border-t border-[var(--border-main)] pt-8">
              <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em]">Section 01</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)] mt-1 mb-4">How Money Flows</h3>
              
              {/* Process Flow Visualizer */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 text-center my-6">
                {[
                  { name: '01. INCOME', desc: 'Money you earn from a job or business. It is the fuel that powers everything else.', style: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300' },
                  { name: '02. EXPENSES', desc: 'Money you spend on things you need (like rent & food) or things you want (like tea & clothes).', style: 'bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300' },
                  { name: '03. SAVINGS', desc: 'Money you set aside in a safe spot. It stays safe and sound, but it does not grow on its own.', style: 'bg-sky-500/10 border-sky-500/30 text-sky-700 dark:text-sky-300' },
                  { name: '04. EMERGENCY', desc: 'A backup pool of money you only touch for real surprises, like a doctor bill or a broken phone.', style: 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300' },
                  { name: '05. INVESTMENTS', desc: 'Putting your extra money to work so it grows. It\'s like planting seeds that grow into fruit trees.', style: 'bg-violet-500/10 border-violet-500/30 text-violet-700 dark:text-violet-300' }
                ].map((item, id) => (
                  <div key={item.name} className={`p-4 border rounded-none flex flex-col justify-between h-32 ${item.style}`}>
                    <span className="font-mono text-[10px] font-bold tracking-wider leading-relaxed">{item.name}</span>
                    <span className="text-[10px] opacity-95 leading-normal mt-2">{item.desc}</span>
                    {id < 4 && (
                      <span className="hidden md:block absolute right-0 top-[40%] text-[var(--brand-gold)] font-bold font-serif">&rarr;</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Pedagogy structure block */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[var(--bg-page)] border border-[var(--border-main)] p-5">
                <div className="space-y-3">
                  <div className="text-[10px] font-mono tracking-widest text-[var(--brand-gold)] font-bold">SIMPLE MEANING</div>
                  <p className="text-xs leading-normal font-sans">
                    Money operates precisely like water in a domestic system. You carry water entering the top pipes (<strong>Income</strong>), some of which drains into survival filters (<strong>Expenses</strong>). If you do not install safe storage buckets (<strong>Saving</strong>) and backup security cisterns (<strong>Emergency Fund</strong>), a single drought forces severe systemic failure. Putting the surplus water onto fertilizing agricultural assets (<strong>Investing</strong>) creates independent water-bearing systems.
                  </p>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[var(--brand-gold)] font-bold">REAL-LIFE EXPERIENCE</div>
                    <p className="text-xs leading-normal">
                      Earning a salary of ₹55,000, paying ₹12,000 rent, and maintaining a ₹15,000 medical emergency cash envelope in a kitchen drawer that you never touch for pizza.
                    </p>
                  </div>
                  <div>
                    <div className="text-[10px] font-mono tracking-widest text-[var(--brand-gold)] font-bold">WHERE WE USE IT LATER</div>
                    <p className="text-xs leading-normal font-mono text-[var(--brand-gold)]">
                      ↳ SIMULATION 1 (balancing rent, transit, and food metrics) &amp; SIMULATION 2 (managing incoming health crises with cash buffers).
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Section 2: Understanding Assets */}
            <div className="border-t border-[var(--border-main)] pt-8">
              <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em]">Section 02</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)] mt-1 mb-4">Understanding Assets</h3>
              <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
                Assets are financial tools that have distinct protective or reproductive characteristics. We do not learn terms. We analyze their specific roles:
              </p>

              <div className="space-y-4">
                {ASSET_CLASSES.map((asset) => (
                  <div key={asset.name} className="border border-[var(--border-main)] p-5 hover:border-[var(--brand-gold)]/40 transition-colors">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-[var(--brand-charcoal)]">{asset.name}</h4>
                        <p className="text-xs text-neutral-500 mt-0.5">{asset.description}</p>
                      </div>
                      <span className="bg-[var(--brand-gold)]/15 border border-[var(--brand-gold)]/20 px-2.5 py-0.5 text-[9px] font-mono font-bold text-[var(--brand-gold)] uppercase tracking-wider">
                        ASSET CLASS
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4 pt-4 border-t border-[var(--border-main)]/60 text-[11px] leading-relaxed">
                      <div>
                        <span className="block font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-wider">WHY PEOPLE USE IT</span>
                        <p className="text-neutral-600 dark:text-neutral-300 font-sans mt-0.5">{asset.whyPeopleUse}</p>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-wider">RISK MUTED</span>
                        <p className="text-neutral-600 dark:text-neutral-300 font-sans mt-0.5">{asset.riskSolved}</p>
                      </div>
                      <div>
                        <span className="block font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-wider">SIMULATION APPLICATION</span>
                        <p className="text-neutral-600 dark:text-neutral-300 font-sans mt-0.5">{asset.simulationUsage}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Understanding Risk */}
            <div className="border-t border-[var(--border-main)] pt-8">
              <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em]">Section 03</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)] mt-1 mb-4">Understanding Risk Without Formulas</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-4">
                <div className="border border-[var(--border-main)] p-5 space-y-3 bg-[var(--bg-page)]">
                  <div className="h-2 w-full bg-rose-500/20 rounded-none overflow-hidden mb-2">
                    <div className="h-full w-full bg-rose-500 transition-all duration-300" />
                  </div>
                  <h4 className="font-serif font-bold text-sm flex items-center gap-1.5 text-[var(--brand-charcoal)]">
                    <Flame className="w-4 h-4 text-rose-500" /> Concentration Risk (The Melon Field Tragedy)
                  </h4>
                  <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 font-sans">
                    Dev allocates his entire virtual portfolio to a single commercial melon field. By committing all resources to one parameter, he achieves high scale utility. However, a local locust swarm infests his crop, destroying 100% of the farm. Dev undergoes complete structural insolvency because he did not divide risk. There is no fallback asset to absorb the shock.
                  </p>
                </div>

                <div className="border border-[var(--border-main)] p-5 space-y-3 bg-[var(--bg-page)]">
                  <div className="h-2 w-full bg-emerald-500/20 rounded-none overflow-hidden mb-2">
                    <div className="h-full w-1/3 bg-emerald-500 transition-all duration-300" />
                  </div>
                  <h4 className="font-serif font-bold text-sm flex items-center gap-1.5 text-[var(--brand-charcoal)]">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" /> Diversified Safety (The Multi-Crop Resilience)
                  </h4>
                  <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 font-sans">
                    Tara divides her capital across potato rows, carrot blocks, and wheat. When the identical locust storm infests her farm, they wipe out the cabbage lines. But because potatoes grow underground and apples sit on high trees, she retains 75% of her total harvest value. She eats, stays solvent, and continues operations. Tara practiced <strong>Diversification</strong>.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 5: How Investors Think */}
            <div className="border-t border-[var(--border-main)] pt-8">
              <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em]">Section 04</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)] mt-1 mb-4">How Corporate Investors Think</h3>
              <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
                Amateurs treat businesses like lottery tickets, asking speculative queries. Professional owners analyze underlying metrics of enterprise health before validating acquisitions.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="border border-rose-500/30 p-5 bg-rose-500/5 space-y-2">
                  <span className="font-mono text-[9px] font-bold text-rose-500 uppercase tracking-widest block">• THE SPECULATOR PITFALL</span>
                  <blockquote className="font-serif text-xs italic text-rose-700 dark:text-rose-400">
                    "Will this stock go up by next Monday? I heard a YouTube content creator say this is about to double!"
                  </blockquote>
                  <p className="text-[11px] text-neutral-500 font-sans leading-normal">
                    This logic focuses strictly on price charts, emotional momentum, and herd behavior. It ignores real liabilities and solvency parameters.
                  </p>
                </div>

                <div className="border border-emerald-500/30 p-5 bg-emerald-500/5 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">• THE OWNER PARADIGM</span>
                  <blockquote className="font-serif text-xs italic text-emerald-700 dark:text-emerald-400">
                    "If the stock market shut down for five full years, would I still be proud to hold fractional equity in this actual operating enterprise?"
                  </blockquote>
                  <p className="text-[11px] text-neutral-500 font-sans leading-normal">
                    This method audits metrics: revenue trajectory, profit margins, excessive corporate debt, and real-world commercial moats against competitors.
                  </p>
                </div>
              </div>
            </div>

            {/* Section 6: How a Trading Platform Works */}
            <div className="border-t border-[var(--border-main)] pt-8">
              <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em]">Section 05</span>
              <h3 className="font-serif text-md md:text-lg font-bold text-[var(--brand-charcoal)] mt-1 mb-4">How an Institutional Trading Platform Works</h3>
              <p className="text-xs text-neutral-500 mb-6 leading-relaxed">
                Demystifying the process of digital asset accumulation. It is not an active video game; it is an registry system to declare ownership.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 text-center text-[11px]">
                {[
                  { step: '01', title: 'Open Account', desc: 'Secure identity records with a registered custodian broker.' },
                  { step: '02', title: 'Add Funds', desc: 'Deposit surplus cash you do not need for immediate rent.' },
                  { step: '03', title: 'Search Ticker', desc: 'Find certified enterprises listed on official stock exchanges.' },
                  { step: '04', title: 'Validate Value', desc: 'Enter transactional limits to capture fractional equity.' },
                  { step: '05', title: 'Track Holdings', desc: 'Audit allocation performance quarterly, ignoring day-to-day noise.' },
                  { step: '06', title: 'Rebalance Ledger', desc: 'Review weights periodically to maintain defensive resilience.' }
                ].map((s) => (
                  <div key={s.step} className="border border-[var(--border-main)] p-4 bg-[var(--bg-page)] flex flex-col justify-between h-36">
                    <span className="font-mono font-bold text-neutral-400 text-xs block">{s.step}</span>
                    <span className="font-serif font-bold text-[var(--brand-charcoal)] leading-tight mt-1">{s.title}</span>
                    <span className="text-[10px] text-neutral-500 font-sans leading-snug mt-1.5">{s.desc}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================= 2. FACILITATOR VERSION ================= */}
        {activeSubTab === 'facilitator' && (
          <div className="space-y-8 animate-fade-in" id="sec-facilitator">
            <div className="border-b border-[var(--border-main)] pb-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--brand-gold)] italic block">Facilitator Classroom Companion</span>
              <h2 className="font-serif text-xl font-bold text-[var(--brand-charcoal)] mt-1">Onboarding Safety &amp; Delivery Script</h2>
              <p className="text-xs text-neutral-500 mt-1">
                Zero financial experience required. This comprehensive system is formulated to let Rahul or any local teacher run a high-impact prep session in 10 minutes of reading.
              </p>
            </div>

            {/* Delivery Script Card */}
            <div className="bg-[var(--bg-page)] border border-[var(--border-main)] p-5 space-y-4">
              <div className="flex items-center gap-2 border-b border-[var(--border-main)]/65 pb-2">
                <Presentation className="w-4 h-4 text-[var(--brand-gold)]" />
                <span className="font-mono text-[10px] font-bold text-[var(--brand-gold)] uppercase tracking-wider">APS PILOT DELIVERY SCRIPT</span>
              </div>
              
              <div className="space-y-4 text-xs font-sans leading-relaxed">
                <div>
                  <span className="font-mono text-[10px] text-sky-600 bg-sky-50 dark:bg-sky-500/10 px-2.5 py-0.5 font-bold uppercase tracking-wide inline-block mb-1.5">INTRODUCTORY PROMPT</span>
                  <p className="italic bg-white dark:bg-[#111110] p-4 border-l-2 border-sky-400 font-serif">
                    "Welcome class. Today, before we step into the REYOU Simulation Arena, we are going to complete our Financial &amp; Investor Foundations. Think of this as receiving your flight instruments before you pilot a plane. You do not need to memorize mathematics. You just need to understand water pipes and shield dynamics. Let's analyze how capital moves."
                  </p>
                </div>

                <div>
                  <span className="font-mono text-[10px] text-violet-600 bg-violet-50 dark:bg-violet-500/10 px-2.5 py-0.5 font-bold uppercase tracking-wide inline-block mb-1.5">DISCUSSION TRIGGER (SECTION 1)</span>
                  <p className="italic bg-white dark:bg-[#111110] p-4 border-l-2 border-violet-400 font-serif">
                    "If you earned ₹50,000 next week, and immediately spent ₹48,000 on high-end clothes and gadgets because your friends are doing it, and your tooth starts hurting on Tuesday requiring a ₹10,000 dentist bill - what happens next? Share your thoughts."
                  </p>
                  <p className="text-neutral-500 text-[10px] mt-2 block font-mono pl-2">
                    🎯 EXPECTED STUDENT RESPONSE: "You get trapped in immediate emergency debt. You have to borrow, which leaks future salary. You have zero security net."
                  </p>
                </div>
              </div>
            </div>

            {/* Facilitator Safety System (Section 8) */}
            <div className="border border-rose-500/20 p-5 bg-rose-500/5 space-y-4">
              <h3 className="font-serif font-bold text-sm text-rose-800 dark:text-rose-400 flex items-center gap-1.5">
                <ShieldAlert className="w-4.5 h-4.5 text-rose-500" /> SEC-08: CLASSROOM FINANCIAL SAFETY PROTOCOLS
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
                <div className="p-4 bg-white dark:bg-[#111110] border border-rose-200">
                  <span className="font-mono text-[10px] text-emerald-600 font-bold block mb-1">👍 WHAT TO SAY (EDUCATIONAL BASELINE)</span>
                  <ul className="space-y-2 list-disc pl-4 text-neutral-600 dark:text-neutral-300">
                    <li>"Investing represents supporting working enterprises that build products."</li>
                    <li>"Different asset categories manage different vulnerabilities (Gold manages inflation, Insurance manages sudden medical crises)."</li>
                    <li>"Portfolios are balanced systems of both growth and defense."</li>
                  </ul>
                </div>

                <div className="p-4 bg-white dark:bg-[#111110] border border-rose-200">
                  <span className="font-mono text-[10px] text-rose-600 font-bold block mb-1">❌ WHAT TO NEVER SAY (COMPLIANCE RED-LINES)</span>
                  <ul className="space-y-2 list-disc pl-4 text-neutral-600 dark:text-neutral-300">
                    <li>"Buy Stock ABC today! It will grow 40% next month!" (Never pass stock advice).</li>
                    <li>"Traditional saving is stupid, put your lunch money in digital speculative tokens." (Never promote speculation).</li>
                    <li>"We can trade daily on web charts to get rich quick." (Highly hostile trigger).</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* One-Page Slices Cheat Sheet (Section 7) */}
            <div className="border border-[var(--border-main)] p-5 space-y-4">
              <span className="font-mono text-[10px] font-bold text-[var(--brand-gold)] uppercase tracking-[0.2em] block">SECTION 07: THE ONE-PAGE CHEAT SHEET</span>
              <h3 className="font-serif font-bold text-md text-[var(--brand-charcoal)]">Emergency Instructor Flashcard</h3>
              <p className="text-xs text-neutral-500 leading-normal font-sans">
                If the presentation technology goes offline, look at this table to deliver the entire onboarding module using single analogies:
              </p>

              <div className="overflow-x-auto text-[11px] font-sans">
                <table className="w-full border-collapse border border-[var(--border-main)]">
                  <thead>
                    <tr className="bg-[var(--bg-page)] text-[var(--brand-charcoal)] font-mono text-[10px] uppercase font-bold">
                      <th className="border border-[var(--border-main)] p-2.5 text-left">Target Concept</th>
                      <th className="border border-[var(--border-main)] p-2.5 text-left">Analogical Story</th>
                      <th className="border border-[var(--border-main)] p-2.5 text-left">Trigger Discussion Query</th>
                      <th className="border border-[var(--border-main)] p-2.5 text-left">Next Lab Application</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-main)] leading-relaxed text-neutral-600 dark:text-neutral-300">
                    <tr>
                      <td className="border border-[var(--border-main)] p-2.5 font-bold text-[var(--brand-charcoal)]">Money Flows</td>
                      <td className="border border-[var(--border-main)] p-2.5">Inflow water cylinders vs leakage rent valves.</td>
                      <td className="border border-[var(--border-main)] p-2.5">"Why does saving alone ensure buying decay?"</td>
                      <td className="border border-[var(--border-main)] p-2.5">SIM 1 Rent and Budget balancing constraints.</td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border-main)] p-2.5 font-bold text-[var(--brand-charcoal)]">Assets Range</td>
                      <td className="border border-[var(--border-main)] p-2.5">Different tools (Cash umbrella, Gold base).</td>
                      <td className="border border-[var(--border-main)] p-2.5">"Would you exit your house in a storm with no umbrella?"</td>
                      <td className="border border-[var(--border-main)] p-2.5">SIM 2 Insurance, Gold allocations for crises.</td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border-main)] p-2.5 font-bold text-[var(--brand-charcoal)]">Risk Division</td>
                      <td className="border border-[var(--border-main)] p-2.5">Melon farmer locust vulnerability vs Potato diversification.</td>
                      <td className="border border-[var(--border-main)] p-2.5">"What happens to Dev if his only melon box gets crushed?"</td>
                      <td className="border border-[var(--border-main)] p-2.5">SIM 3 Fraud triggers and security auditing.</td>
                    </tr>
                    <tr>
                      <td className="border border-[var(--border-main)] p-2.5 font-bold text-[var(--brand-charcoal)]">Owner Mentality</td>
                      <td className="border border-[var(--border-main)] p-2.5">fractional ownership of warehouses over stock charts.</td>
                      <td className="border border-[var(--border-main)] p-2.5">"Would you purchase 100% of the bakery on your street?"</td>
                      <td className="border border-[var(--border-main)] p-2.5">SIM 5 Boardroom direct audit reports and debt.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* ================= 3. WORKBOOK VERSION ================= */}
        {activeSubTab === 'workbook' && (
          <div className="space-y-8 animate-fade-in" id="sec-workbook">
            <div className="border-b border-[var(--border-main)] pb-4 flex justify-between items-center">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--brand-gold)] italic block">Interactive Workbook (Section 09)</span>
                <h2 className="font-serif text-xl font-bold text-[var(--brand-charcoal)] mt-1">Foundations Ledger Workbook</h2>
                <p className="text-xs text-neutral-500 mt-1">
                  Complete these interactive modules to seal your theoretical understanding before unlocking active lab parameters.
                </p>
              </div>
              <div className="bg-[var(--brand-gold)]/10 text-[var(--brand-gold)] px-3 py-1 font-mono text-[9px] border border-[var(--brand-gold)]/35">
                {foundationsAnswers.completed ? '🟢 STATUS: VERIFIED' : '🟡 STATUS: DRAFT'}
              </div>
            </div>

            {/* Matching Engine */}
            <div className="border border-[var(--border-main)] p-5 space-y-4 rounded-sm bg-[var(--bg-page)]/25">
              <span className="font-mono text-[9.5px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block">EXERCISE A: THE VOCABULARY COMPASS LOGIC</span>
              <p className="text-xs text-neutral-500 leading-normal">
                Click a <strong>Target Concept</strong> in the left column, then select the matching <strong>Theoretical Script Definition</strong> in the right column to connect the pairing.
              </p>

              {matchFeedback && (
                <div className="p-3 text-xs bg-brand-navy/5 border border-[var(--brand-gold)]/40 font-mono text-[var(--brand-gold)] rounded-none">
                  {matchFeedback}
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold block text-neutral-400 uppercase tracking-widest">Target Concept</span>
                  {VOCAB_ITEMS.map((item) => {
                    const isMatched = !!matchedPairs[item.id];
                    const isSelected = selectedTerm === item.id;
                    return (
                      <button
                        key={item.id}
                        disabled={isMatched || isLocked}
                        onClick={() => handleTermClick(item.id)}
                        className={`w-full text-left p-3 border text-xs flex justify-between items-center transition-all rounded-xs hover:border-[var(--brand-gold)]/50
                          ${isMatched 
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-800 dark:text-emerald-400 opacity-60' 
                            : isSelected 
                              ? 'border-[var(--brand-gold)] bg-[var(--brand-gold)]/10 font-bold' 
                              : 'bg-[var(--bg-card)] text-[var(--brand-charcoal)] border-[var(--border-main)]'
                          }`}
                        style={isMatched ? { background: 'rgba(16, 185, 129, 0.08)', color: '#047857' } : {}}
                      >
                        <div>
                          <span className="font-bold underline tracking-wide font-serif text-[var(--brand-charcoal)]">{item.term}</span>
                          <span className="block text-[10px] text-neutral-400 font-sans italic">{item.simpleMeaning}</span>
                        </div>
                        {isMatched ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        ) : (
                          <span className="font-mono text-[9px] text-neutral-400">&gt;&gt;</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] font-bold block text-neutral-400 uppercase tracking-widest">Theoretical script Definition</span>
                  {DEFINITIONS.map((def) => {
                    const isAlreadyMatched = Object.values(matchedPairs).includes(def.id);
                    return (
                      <button
                        key={def.id}
                        disabled={isAlreadyMatched || isLocked}
                        onClick={() => handleDefClick(def.id)}
                        className={`w-full text-left p-3 border text-2xs md:text-xs leading-normal font-sans transition-all rounded-xs hover:border-[var(--brand-gold)]/50
                          ${isAlreadyMatched 
                            ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-800 dark:text-emerald-400 opacity-60' 
                            : 'bg-[var(--bg-card)] text-[var(--brand-charcoal)] border-[var(--border-main)]'
                          }`}
                        style={isAlreadyMatched ? { background: 'rgba(16, 185, 129, 0.08)', color: '#047857' } : {}}
                      >
                        <p>{def.text}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="font-mono text-[11px] text-neutral-500">
                  ⚡ SUCCESSFUL PAIRINGS LOGGED: <strong className="text-emerald-600 font-extrabold">{foundationsAnswers.matchedCount} / 5</strong>
                </span>
                <button
                  onClick={resetMatchGame}
                  disabled={isLocked}
                  className="px-3 py-1 bg-[var(--bg-page)] text-[10px] text-neutral-600 hover:text-[var(--brand-gold)] uppercase font-mono tracking-widest border border-[var(--border-main)] cursor-pointer flex items-center gap-1.5"
                  style={{ background: 'transparent' }}
                >
                  <RotateCcw className="w-3 h-3" /> Reset Grid
                </button>
              </div>
            </div>

            {/* Portfolio Allocator Exercise */}
            <div className="border border-[var(--border-main)] p-5 space-y-4 rounded-sm bg-[var(--bg-page)]/25">
              <span className="font-mono text-[9.5px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block">EXERCISE B: ₹10,00,000 WEALTH COMPOSITION TEST</span>
              <p className="text-xs text-neutral-500 leading-normal">
                Determine the balanced allocation profile of ₹10 Lakh virtual currency before Simulation 4 starts. Distribute exactly <strong>₹10,00,000</strong> using sliders below. Real-time REYOU feedback evaluates your configuration:
              </p>

              {/* Dynamic Assessment Screen Card */}
              <div className={`p-4 border border-dashed rounded-none transition-all ${assessment.bgColor} ${assessment.borderColor} overflow-hidden`}>
                <span className="font-mono text-[9.2px] tracking-widest block font-extrabold opacity-65 mb-0.5 uppercase text-neutral-400">ALLOCATION ANALYSIS</span>
                <h4 className={`font-serif text-sm font-bold ${assessment.textColor}`}>{assessment.status}</h4>
                <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300 font-sans mt-1.5">{assessment.feedback}</p>
                
                <div className="flex flex-wrap gap-4 mt-3 pt-3 border-t border-[var(--border-main)] font-mono text-[10px] text-neutral-500">
                  <span>TOTAL WEALTH BUDGET: <strong>₹10,00,050</strong></span>
                  <span>•</span>
                  <span>ASSIGNED WEALTHEE: <strong className="text-[var(--brand-gold)]">₹{totalAllocated.toLocaleString()}</strong></span>
                  <span>•</span>
                  <span>UNALLOCATED DEFICIT: <strong className={allocDiff === 0 ? 'text-emerald-500 font-extrabold' : 'text-amber-500 font-bold'}>₹{allocDiff.toLocaleString()}</strong></span>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  { key: 'cash', label: 'Cash / Emergency reserves pool', min: 0, max: 500000, step: 25000, desc: 'Transactional speed storage' },
                  { key: 'insurance', label: 'Catastrophic health/shock premium cover', min: 0, max: 300000, step: 25000, desc: 'Medical liability insulator' },
                  { key: 'gold', label: 'Sovereign Bullion / Inflation security Gold', min: 0, max: 400000, step: 25000, desc: 'Inflation hedging hedge' },
                  { key: 'mutualFunds', label: 'Broad index / Compound investment Mutual Funds', min: 0, max: 700000, step: 25000, desc: 'Broad basket tracker' },
                  { key: 'stocks', label: 'Direct company shares ownership Stocks', min: 0, max: 1000000, step: 25000, desc: 'Corporate capital growth engine' }
                ].map((input) => (
                  <div key={input.key} className="space-y-1">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="font-serif font-bold text-[var(--brand-charcoal)]">{input.label}</span>
                        <span className="block text-[10px] text-neutral-400 font-sans italic">{input.desc}</span>
                      </div>
                      <span className="font-mono text-neutral-700 dark:text-neutral-300 font-extrabold">₹{Number(alloc[input.key as keyof typeof alloc]).toLocaleString()}</span>
                    </div>
                    <input
                      type="range"
                      min={input.min}
                      max={input.max}
                      step={input.step}
                      disabled={isLocked}
                      value={alloc[input.key as keyof typeof alloc]}
                      onChange={(e) => handleSliderChange(input.key as any, Number(e.target.value))}
                      className="w-full accent-[var(--brand-gold)]"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Reflection Answers */}
            <div className="border border-[var(--border-main)] p-5 space-y-4 rounded-sm bg-[var(--bg-page)]/25 font-sans">
              <span className="font-mono text-[9.5px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block">EXERCISE C: SELF-RELIANT INSIGHT RESPONSES</span>
              
              <div className="space-y-4 text-xs">
                <div>
                  <label className="block font-serif font-bold mb-1 text-[var(--brand-charcoal)]">
                    1. When bad scenarios arise in Simulation 2 (health shock of ₹2,00,000 for your relative), defend why keeping savings only in liquid Cash without Health Insurance coverage represents structural fragility.
                  </label>
                  <textarea
                    rows={3}
                    disabled={isLocked}
                    value={foundationsAnswers.reflectionAnswer1}
                    onChange={(e) => updateFoundationsState({ reflectionAnswer1: e.target.value })}
                    placeholder="Type your strategic rationale..."
                    className="w-full bg-[var(--bg-card)] border border-[var(--border-main)] p-3 text-xs leading-normal font-sans focus:border-[var(--brand-gold)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-serif font-bold mb-1 text-[var(--brand-charcoal)]">
                    2. In Simulation 5: Young Investor boardroom defense, explain why a business carrying massive debts relative to cash flow is vulnerable to operational collapse when interest rates parameter peaks.
                  </label>
                  <textarea
                    rows={3}
                    disabled={isLocked}
                    value={foundationsAnswers.reflectionAnswer2}
                    onChange={(e) => updateFoundationsState({ reflectionAnswer2: e.target.value })}
                    placeholder="Type your corporate due diligence check..."
                    className="w-full bg-[var(--bg-card)] border border-[var(--border-main)] p-3 text-xs leading-normal font-sans focus:border-[var(--brand-gold)] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  onClick={() => updateFoundationsState({ completed: true })}
                  disabled={isLocked || allocDiff !== 0}
                  className="px-6 py-2.5 bg-[var(--brand-gold-gradient)] hover:brightness-105 text-[var(--btn-text)] uppercase font-mono tracking-widest text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckSquare className="w-4 h-4" /> Log COMPLETED Foundations MODULE
                </button>
              </div>
            </div>

          </div>
        )}

        {/* ================= 4. CLASSROOM SLIDE VERSION ================= */}
        {activeSubTab === 'slide-deck' && (
          <div className="space-y-6 animate-fade-in" id="sec-slide-deck">
            <div className="border-b border-[var(--border-main)] pb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--brand-gold)] italic block">Interactive PowerPoint Mode</span>
                <h2 className="font-serif text-xl font-bold text-[var(--brand-charcoal)] mt-1">Foundations Presentation Slide Deck</h2>
              </div>
              <div className="flex bg-[var(--bg-page)] border border-[var(--border-main)] items-center font-mono text-[9px] uppercase font-bold tracking-widest text-[var(--brand-charcoal)]">
                <button 
                  onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                  disabled={currentSlide === 0}
                  className="px-3 py-2 border-r border-[var(--border-main)] hover:bg-[#C5A039]/10 cursor-pointer disabled:opacity-40"
                  style={{ background: 'transparent' }}
                >
                  &larr; PREV SLIDE
                </button>
                <span className="px-4 py-2">
                  SLIDE {currentSlide + 1} OF {slideDeckData.length}
                </span>
                <button 
                  onClick={() => setCurrentSlide(prev => Math.min(slideDeckData.length - 1, prev + 1))}
                  disabled={currentSlide === slideDeckData.length - 1}
                  className="px-3 py-2 border-l border-[var(--border-main)] hover:bg-[#C5A039]/10 cursor-pointer disabled:opacity-40"
                  style={{ background: 'transparent' }}
                >
                  NEXT SLIDE &rarr;
                </button>
              </div>
            </div>

            {/* Dynamic Slide Container - Styled Like Classroom Projector Screen */}
            <div className="bg-[#111111] text-white border-4 border-neutral-800 p-8 md:p-12 min-h-[360px] flex flex-col justify-between rounded-lg font-serif relative overflow-hidden shadow-2xl">
              {/* Screen grid alignment markers */}
              <div className="absolute top-2 left-2 text-[8px] font-mono opacity-50 tracking-wider">REYOU PROJECTOR SCREEN 1</div>
              <div className="absolute top-2 right-2 text-[8px] font-mono text-[var(--brand-gold)] tracking-widest font-extrabold uppercase">• LIVE STREAM OUT</div>

              <div className="space-y-6 max-w-3xl mx-auto py-4">
                <div className="border-b border-neutral-800 pb-3 flex items-center gap-2">
                  <span className="bg-[var(--brand-gold-gradient)] text-neutral-900 font-mono text-[10px] px-2 py-0.5 font-bold">SLIDE 0{currentSlide + 1}</span>
                  <h3 className="text-lg md:text-2xl font-serif text-[var(--brand-gold)] font-bold italic">
                    {slideDeckData[currentSlide].title}
                  </h3>
                </div>

                <div className="space-y-3 font-sans text-xs md:text-sm pl-4 leading-relaxed text-neutral-300">
                  {slideDeckData[currentSlide].points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <span className="text-[var(--brand-gold)] font-bold pt-1 font-serif">&sect;</span>
                      <p>{pt}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Speaker Notes Drawer on projector screen */}
              <div className="border-t border-neutral-800/80 pt-4 mt-6 text-[10px] leading-relaxed md:text-xs text-neutral-400 font-serif italic border-dashed pl-2 flex items-center gap-2.5">
                <div className="shrink-0 bg-neutral-900 border border-neutral-700 px-2 py-1 text-[8px] font-mono uppercase font-bold text-[#AE8625]">
                  SAID BY RAHUL
                </div>
                <span>{slideDeckData[currentSlide].script}</span>
              </div>
            </div>

            {/* Quick slide jumper deck */}
            <div className="grid grid-cols-4 gap-2 text-center pt-2 font-mono text-[9px] uppercase tracking-wider font-bold">
              {slideDeckData.map((slide, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`p-2.5 border rounded-sm cursor-pointer transition-colors
                    ${currentSlide === idx 
                      ? 'bg-[var(--brand-gold-gradient)] text-[var(--btn-text)] border-[var(--brand-gold)]' 
                      : 'bg-[var(--bg-page)] text-neutral-500 border-[var(--border-main)]'
                    }`}
                  style={currentSlide === idx ? { background: 'var(--brand-gold-gradient)', color: 'var(--btn-text)' } : { background: 'var(--bg-page)' }}
                >
                  SLIDE 0{idx + 1}
                </button>
              ))}
            </div>

          </div>
        )}

        {/* ================= 5. CURRICULUM VERIFICATION MATRIX ================= */}
        {activeSubTab === 'alignment' && (
          <div className="space-y-8 animate-fade-in" id="sec-alignment">
            <div className="border-b border-[var(--border-main)] pb-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[var(--brand-gold)] italic block">Section 10 Verification Core</span>
              <h2 className="font-serif text-xl font-bold text-[var(--brand-charcoal)] mt-1">Simulation &amp; Term Curriculum Mapping</h2>
              <p className="text-xs text-neutral-500 mt-1">
                A rigorous audit mapping structural concepts to where they are introduced in this Primer and executed under pressure in subsequent simulation exercises:
              </p>
            </div>

            {/* Term Alignment Grid */}
            <div className="overflow-x-auto text-[11px] font-sans">
              <table className="w-full border-collapse border border-[var(--border-main)]">
                <thead>
                  <tr className="bg-[var(--bg-page)] text-[var(--brand-charcoal)] font-mono text-[9.5px] uppercase font-bold">
                    <th className="border border-[var(--border-main)] p-3 text-left">Term / Concept</th>
                    <th className="border border-[var(--border-main)] p-3 text-left">Frictions Resolved</th>
                    <th className="border border-[var(--border-main)] p-3 text-left">Where Introduced (Asset 5)</th>
                    <th className="border border-[var(--border-main)] p-3 text-left">Active simulation Integration (1 to 5)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-main)] leading-relaxed text-neutral-600 dark:text-neutral-300">
                  {[
                    { term: 'Rent & Overheads', problem: 'Budget mismatch, structural leakage', intro: 'Section 1 Flow', sim: 'Simulation 01: Allocating housings with ₹55,000 threshold bounds.' },
                    { term: 'Emergency buffer', problem: 'sudden physical shocks & vulnerability', intro: 'Section 1 & 4 Ledger', sim: 'Simulation 01 & 02: Responding to sudden medical billing surprises.' },
                    { term: 'Insurance covers', problem: 'Severe catastrophic insolvency traps', intro: 'Section 2 & 4 Core', sim: 'Simulation 02: Deploying healthcare copay covers to insulate budgets.' },
                    { term: 'Trap Diagnostics', problem: 'Illegal financial pyramid scams', intro: 'Section 3 Storytelling', sim: 'Simulation 03: Verifying SEBI registration checks on asset targets.' },
                    { term: 'Broad index Fund', problem: 'Single company business collapse risk', intro: 'Section 2 Assets', sim: 'Simulation 04: Allocating ₹10 Lakh virtual wealth compounders.' },
                    { term: 'corporate Debt Margin', problem: 'Interest cost collapse, debt traps', intro: 'Section 5 Owner Thinking', sim: 'Simulation 05: Vetting balance sheets under Young Investor boardrooms.' },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-[var(--bg-page)]/40">
                      <td className="border border-[var(--border-main)] p-3 font-bold text-neutral-800 dark:text-gray-100 font-serif">{row.term}</td>
                      <td className="border border-[var(--border-main)] p-3 italic">{row.problem}</td>
                      <td className="border border-[var(--border-main)] p-3 font-mono text-[10px] text-[var(--brand-gold)] font-bold">{row.intro}</td>
                      <td className="border border-[var(--border-main)] p-3 text-[var(--brand-charcoal)] font-bold">{row.sim}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Learning Outcomes Summary */}
            <div className="bg-[var(--bg-page)] border border-[var(--border-main)] p-5 space-y-3">
              <span className="font-mono text-[10px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block">STUDENT OUTCOMES AUDITED MATRIX (APS VERIFICATION)</span>
              <ul className="text-xs space-y-2 font-sans pl-1">
                <li className="flex items-start gap-2 text-neutral-600 dark:text-neutral-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 uppercase pt-0.5" />
                  <span><strong>Defensive Literacy</strong>: Students explain standard protective offsets (Insurance, Gold buffers) and map them to appropriate real-world shocks.</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-600 dark:text-neutral-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 uppercase pt-0.5" />
                  <span><strong>Owner Intellect</strong>: Students shift focus away from green daily price lines to evaluating operating profit trajectory.</span>
                </li>
                <li className="flex items-start gap-2 text-neutral-600 dark:text-neutral-300">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 uppercase pt-0.5" />
                  <span><strong>Systemic Coherence</strong>: Allows seamless classroom execution where facilitators with zero financial schooling run simulations without friction.</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {/* ================= 6. BUILD COMPLETION REPORT ================= */}
        {activeSubTab === 'report' && (
          <div className="space-y-6 animate-fade-in" id="sec-report">
            <div className="border-b border-slate-200 pb-4">
              <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C5A059] italic block">REYOU Academic Council</span>
              <h2 className="font-serif text-xl font-bold text-[var(--brand-charcoal)] mt-1">Academic Audit &amp; Build Completion Report</h2>
            </div>

            <div className="border border-[var(--border-main)] p-6 space-y-6 bg-[var(--bg-page)]/25 leading-relaxed font-sans text-xs">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pb-4 border-b border-[var(--border-main)] text-[10px] font-mono">
                <div>
                  <span className="block text-gray-400">MODULE TITLE</span>
                  <strong className="text-[var(--brand-charcoal)] font-sans">FINANCIAL &amp; INVESTOR PRIMER</strong>
                </div>
                <div>
                  <span className="block text-gray-400">PEDAGOGY FOCUS</span>
                  <strong className="text-[var(--brand-charcoal)]">ZERO-DEFI FIRST, ANALOGY DRIVEN</strong>
                </div>
                <div>
                  <span className="block text-gray-400">COMPLIANCE CODE</span>
                  <strong className="text-[var(--brand-charcoal)]">RE-ASSET-05-ONBOARD</strong>
                </div>
                <div>
                  <span className="block text-gray-400">SYSTEM INTEGRATION</span>
                  <strong className="text-emerald-500">100% OPERATIONAL</strong>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Executive Summary</h4>
                <p className="text-neutral-600 dark:text-neutral-300">
                  In compliance with the charter of REYOU Education, we have formulated the **Financial &amp; Investor Foundations Primer (Asset #5)** as a non-jargon, safe, facilitator-led educational environment specifically optimized for high-school students (Ages 15-18).
                </p>
                <p className="text-neutral-600 dark:text-neutral-300">
                  This layer protects class compliance by keeping lessons entirely conceptual, mitigating risks of illicit speculation advice or market trading promotion, while granting complete intuitive preparedness for institutional frameworks in Simulations 1 through 5.
                </p>

                <h4 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Key System Assets Generated</h4>
                <ul className="list-disc pl-5 space-y-1.5 text-neutral-600 dark:text-neutral-300">
                  <li><strong>Physical Card-Folder Layouts</strong>: Unified modern component matching dark golden visual accents and responsive overlaps.</li>
                  <li><strong>Vocabulary Connection Matcher</strong>: Interactive matching sandbox tracking matches to state variables safely.</li>
                  <li><strong>₹10 Lakh Allocation Slider Deck</strong>: Real-time calculation engine with comprehensive financial vulnerabilities analysis.</li>
                  <li><strong>Projector Mode Deck</strong>: Facilitator slides with accompanying Rahul commentary notes for seamless offline backstops.</li>
                </ul>
              </div>

              <div className="pt-6 border-t border-[var(--border-main)] flex items-center justify-between">
                <div>
                  <span className="block font-mono text-[9px] text-gray-400">PREPARED BY</span>
                  <strong className="font-serif italic text-xs text-[var(--brand-charcoal)] font-sans">REYOU Academic Council Engineers</strong>
                </div>
                <div className="bg-emerald-500/10 text-emerald-600 border border-emerald-500/30 px-3 py-1 font-mono text-[10px]">
                  ✓ SIG-AUDIT: SECURE &amp; APPROVED
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= 7. ZERO-KNOWLEDGE RESCUE LAYER ================= */}
        {activeSubTab === 'rescue' && (
          <RescueLayer />
        )}

      </div>

      {/* Persistent Floating Facilitator Companion Button */}
      <div className="fixed bottom-6 right-6 z-40">
        <button
          onClick={() => setIsCheatSheetOpen(true)}
          className="flex items-center gap-2 px-4 py-3 bg-[var(--brand-gold-gradient)] text-white text-xs uppercase tracking-widest font-extrabold shadow-2xl hover:scale-105 active:scale-95 transition-all cursor-pointer border border-[#c5a059]"
          id="floating-facilitator-trigger"
          title="Open Classroom Facilitator Cheat Sheet"
        >
          <Presentation className="w-4 h-4 animate-pulse text-white" />
          <span>Facilitator Sheet</span>
        </button>
      </div>

      {/* Slide-out Facilitator Cheat Sheet Cabinet */}
      {isCheatSheetOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end" id="facilitator-cheat-sheet-modal">
          {/* Backdrop Overlay with blur */}
          <div 
            onClick={() => setIsCheatSheetOpen(false)}
            className="absolute inset-0 bg-neutral-950/80 backdrop-blur-xs transition-opacity duration-300"
          />

          {/* Drawer Panel */}
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#1a1a1a] border-l border-[var(--border-main)] shadow-2xl flex flex-col justify-between h-full z-10 animate-fade-in-right">
            
            {/* Drawer Header Container */}
            <div className="p-6 border-b border-[var(--border-main)] bg-[var(--bg-page)] flex justify-between items-start">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[var(--brand-gold)] bg-[var(--brand-gold)]/10 px-2 py-1 border border-[var(--brand-gold)]/20 rounded-none inline-block mb-1.5">
                  🛡️ CONFIDENTIAL • FACILITATOR CLASSROOM COMPANION
                </span>
                <h2 className="font-serif text-lg md:text-xl font-bold text-[var(--brand-charcoal)] tracking-tight">
                  Instructor Delivery Companion
                </h2>
                <p className="text-[11px] text-neutral-500 font-mono tracking-wide mt-1 uppercase">
                  Rahul's Safety Backstop &amp; Prompt Deck
                </p>
              </div>

              <button
                onClick={() => setIsCheatSheetOpen(false)}
                className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors border border-[var(--border-main)] rounded-none cursor-pointer flex items-center justify-center"
                title="Dismiss Cheat Sheet"
                id="btn-close-cheat-sheet"
              >
                <X className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
              </button>
            </div>

            {/* Panel Tabs Header */}
            <div className="grid grid-cols-3 border-b border-[var(--border-main)] bg-neutral-50 dark:bg-neutral-900/60 font-mono text-[10px] tracking-wider uppercase font-bold">
              {[
                { id: 'concepts', label: '📖 Core Concepts', icon: BookOpen },
                { id: 'prompts', label: '💬 Prompts Deck', icon: ClipboardList },
                { id: 'sims', label: '🔗 Sim Matrix', icon: CheckCircle }
              ].map((tab) => {
                const isActive = cheatSheetActiveTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setCheatSheetActiveTab(tab.id as any)}
                    className={`py-3.5 border-r last:border-r-0 flex items-center justify-center gap-1.5 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800/80 transition-colors
                      ${isActive 
                        ? 'border-b-2 border-b-[var(--brand-gold)] bg-white dark:bg-[#1a1a1a] text-[var(--brand-gold)] font-extrabold' 
                        : 'border-b border-b-[var(--border-main)] text-neutral-500 dark:text-neutral-400'
                      }`}
                  >
                    <tab.icon className="w-3.5 h-3.5" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scrollable Live Content Core */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
              
              {/* ================= TAB 1: CORE CONCEPTS ================= */}
              {cheatSheetActiveTab === 'concepts' && (
                <div className="space-y-4 animate-fade-in text-[var(--brand-charcoal)]">
                  <div className="max-w-xl border-l-2 border-[var(--brand-gold)] pl-3">
                    <h3 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">The Ledger of Self-Reliance Concepts</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Deliver these intuitive frameworks using real-world physical stories instead of dry math formulas.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {/* Concept 1 */}
                    <div className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5">Flow cylinders</span>
                        <span className="text-[10px] font-mono font-bold text-neutral-400">LES-01</span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)]">Income vs. Expenses (Water Pipe Analogy)</h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                        Explain that money represents water in a house plumbing setup. Incoming flow (<strong>Income</strong>) must cover survival filters (<strong>Expenses</strong>). If students spend on high-end gadgets without filling storage cisterns (<strong>Savings</strong>), the system breaks instantly on a single dry Tuesday.
                      </p>
                    </div>

                    {/* Concept 2 */}
                    <div className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] font-bold text-amber-600 uppercase tracking-widest bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5">Defensive buffer</span>
                        <span className="text-[10px] font-mono font-bold text-neutral-400">LES-02</span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)]">Cash Reserves vs. Medical Shocks</h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                        A dedicated emergency cache is an untouchable security wall. Explain that liquid savings solves physical survival shocks, but holding cash alone without <strong>Insurance certificates</strong> is extremely vulnerable during catastrophic illnesses since ₹2 Lakhs gets vaporized in seconds.
                      </p>
                    </div>

                    {/* Concept 3 */}
                    <div className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] font-bold text-violet-600 uppercase tracking-widest bg-violet-50 dark:bg-violet-500/10 px-2 py-0.5">Compounding Seeds</span>
                        <span className="text-[10px] font-mono font-bold text-neutral-400">LES-03</span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)]">Investing &amp; Enterprise Fractional Ownership</h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                        Amateurs treat the ticker board like a high-speed roulette wheel. Educate students on the owner paradigm: buying a company means owning a fractional warehouse or agricultural field that yields real commercial fruit. Let assets do the compounding work over seasons.
                      </p>
                    </div>

                    {/* Concept 4 */}
                    <div className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-mono text-[9px] font-bold text-sky-600 uppercase tracking-widest bg-sky-50 dark:bg-sky-500/10 px-2 py-0.5">Risk division</span>
                        <span className="text-[10px] font-mono font-bold text-neutral-400">LES-04</span>
                      </div>
                      <h4 className="font-serif font-bold text-xs text-[var(--brand-charcoal)]">Diversification vs. The Melon Field Crisis</h4>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-sans leading-relaxed">
                        Recall farmer Dev who committed all resource coordinates strictly to high-yield melons; the locust storm wiped out his operation. Tara divided her crops underground (carrots) and in high trees (apples) to secure survival. **Diversification represents survival insurance**, not just a search for yield.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* ================= TAB 2: PROMPTS DECK ================= */}
              {cheatSheetActiveTab === 'prompts' && (
                <div className="space-y-4 animate-fade-in text-[var(--brand-charcoal)]">
                  <div className="max-w-xl border-l-2 border-[var(--brand-gold)] pl-3">
                    <h3 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Classroom Discussion Triggers</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Read these aloud during active work inside the Foundations module or during breaks to stimulate socratic student thinking.
                    </p>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    {[
                      {
                        q: "If you earned ₹50,000 next week, immediately spent ₹48,000 on high-end lifestyle items, and your root canal hurts on Tuesday requiring ₹10,000 - what happens to your freedom?",
                        context: "Designed to trigger discussions on rent slippage and high-interest emergency borrowing traps.",
                        expected: "Expected: Students realize they will have to borrow from shady agents, leaking their next three months of salary in interest parameters."
                      },
                      {
                        q: "Why does keeping survival surplus strictly in Cash under a mattress solve immediate spending speed but lose absolute value over 10 years?",
                        context: "Designed to introduce currency inflation and why static buckets drag down purchasing power.",
                        expected: "Expected: They notice that prices of bread and milk spike, grinding down the purchasing power of paper currency."
                      },
                      {
                        q: "In Simulation 3 scam audits, if an online promoter promises 30% weekly returns on real oil wells but has no registered SEBI certificate - would you sign the transfer?",
                        context: "Binds structural rules around fraudulent entities and licensing validations.",
                        expected: "Expected: Students state that without regulatory custodian registration, they are participating in a total structural pyramid loss."
                      },
                      {
                        q: "In the Simulation 5 Boardroom Defense, why does a company carrying heavy debt Relative to Cash Flow crumble during sudden interest spikes?",
                        context: "Challenges advanced corporate investor strategies and balance sheet vulnerability.",
                        expected: "Expected: Students explain that interest fees devour the profit cylinders completely, leaving the brand vulnerable to default."
                      }
                    ].map((item, idx) => (
                      <div key={idx} className="p-4 border border-[var(--border-main)] space-y-3 bg-[var(--bg-page)]/25 hover:border-[var(--brand-gold)]/40 transition-all">
                        <div className="flex justify-between items-start gap-2">
                          <span className="font-mono text-[9px] font-bold text-[var(--brand-gold)] uppercase tracking-wider block">PROMPT QUERY 0{idx + 1}</span>
                          <button
                            onClick={() => handleCopyText(`Facilitator Prompt: "${item.q}"`, idx)}
                            className="flex items-center gap-1 px-2 py-1 bg-white dark:bg-neutral-800 border border-[var(--border-main)] text-[9px] font-mono font-bold tracking-wider uppercase text-neutral-500 hover:text-[var(--brand-gold)] cursor-pointer"
                          >
                            <Copy className="w-2.5 h-2.5" />
                            <span>{copiedIndex === idx ? 'Copied' : 'Copy'}</span>
                          </button>
                        </div>
                        
                        <p className="font-serif font-bold italic text-neutral-800 dark:text-neutral-100 border-l border-neutral-300 pl-3 py-1 bg-white dark:bg-neutral-900/40">
                          "{item.q}"
                        </p>

                        <div className="space-y-1 text-[11px] leading-relaxed">
                          <div className="font-mono text-[9px] uppercase tracking-wide text-neutral-450 text-neutral-400">DESIGN PURPOSE:</div>
                          <p className="text-neutral-500 dark:text-neutral-400 font-sans italic">{item.context}</p>
                          <div className="font-mono text-[9px] uppercase tracking-wide mt-2 text-neutral-450 text-neutral-400">🎯 GOAL RESPONSE METRIC:</div>
                          <p className="text-emerald-750 dark:text-emerald-450 text-emerald-750 font-sans font-semibold text-emerald-600 dark:text-emerald-400">{item.expected}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ================= TAB 3: SIMULATION MATRIX ================= */}
              {cheatSheetActiveTab === 'sims' && (
                <div className="space-y-4 animate-fade-in text-[var(--brand-charcoal)]">
                  <div className="max-w-xl border-l-2 border-[var(--brand-gold)] pl-3">
                    <h3 className="font-serif text-sm font-bold text-[var(--brand-charcoal)]">Simulation Lab Connection Blueprint</h3>
                    <p className="text-[11px] text-neutral-500 mt-1">
                      Map theoretical foundation components directly to active student simulations in subsequent labs.
                    </p>
                  </div>

                  <div className="space-y-3 font-sans text-xs">
                    {[
                      {
                        simId: 'Simulation 1',
                        title: 'Mumbai Budget Challenge',
                        concept: 'Income Flows & Budget Leakage (Rent overheads)',
                        instructorInsight: 'Observe groups who rent luxury flats next to central colleges. Prompt them on long-term survival drag when food costs spike.',
                        mapping: 'Prepped in Section 1 Flow & Workbook slider limits.'
                      },
                      {
                        simId: 'Simulation 2',
                        title: 'Health Shock Arena',
                        concept: 'Immediate reserves vs Insurance copays',
                        instructorInsight: 'A lightning event causes some students to face a ₹2,00,000 crisis. Verify if they carried gold or health policy shields first.',
                        mapping: 'Prepped in Section 2 & 4 Core assets.'
                      },
                      {
                        simId: 'Simulation 3',
                        title: 'Pyramid Scam Defense',
                        concept: 'SEBI compliance checks & Red-flag indicators',
                        instructorInsight: 'Ensure students do not give login keys to private callers. Warn them against un-backed double-or-nothing schemes.',
                        mapping: 'Prepped in Exercise A Logic Vocabulary matches.'
                      },
                      {
                        simId: 'Simulation 4',
                        title: 'Wealth Rebalancer Strategy',
                        concept: '₹10 Lakh asset split splits & Rebalancing',
                        instructorInsight: 'Review group allocation spreadsheets. Target those holding 0% insurance and challenge their defensive preparedness.',
                        mapping: 'Prepped in Exercise B Portfolio Sliders.'
                      },
                      {
                        simId: 'Simulation 5',
                        title: 'Young Investor Boardroom',
                        concept: 'Balance sheets, operating profit trajectories, competitor moats',
                        instructorInsight: 'As critical panel auditor, grill presenters on short-term debt ratios and cash covers. Expose speculative logic.',
                        mapping: 'Prepped in Section 4 Owner Mindset checklist.'
                      }
                    ].map((sim, idx) => (
                      <div key={idx} className="p-4 border border-[var(--border-main)] bg-[var(--bg-page)]/20 hover:border-[var(--brand-gold)]/40 transition-all rounded-xs animate-fade-in">
                        <div className="flex justify-between items-center border-b border-[var(--border-main)] pb-2 mb-2">
                          <span className="font-mono text-[10px] font-extrabold text-[var(--brand-gold)] uppercase tracking-wider">{sim.simId}: {sim.title}</span>
                          <span className="font-mono text-[9px] text-neutral-400 font-bold bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-sm">ACTIVE LINK</span>
                        </div>

                        <div className="space-y-2 leading-relaxed text-neutral-600 dark:text-neutral-400">
                          <div>
                            <span className="text-[10px] font-mono text-neutral-400 block uppercase font-bold">FOUNDATIONAL BRACKET:</span>
                            <span className="text-neutral-800 dark:text-neutral-100 font-medium font-serif">{sim.concept}</span>
                          </div>
                          <div>
                            <span className="text-[10px] font-mono text-neutral-400 block uppercase font-bold">FACILITATOR LAB INSTRUCTION:</span>
                            <p className="text-xs text-neutral-600 dark:text-neutral-300">{sim.instructorInsight}</p>
                          </div>
                          <div className="text-[10.5px] font-mono text-[var(--brand-gold)] font-semibold mt-1">
                            ↳ Mapping Target: {sim.mapping}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>

            {/* Cabinet Footer Banner */}
            <div className="p-5 border-t border-[var(--border-main)] bg-[var(--bg-page)] text-center">
              <p className="text-[10px] text-neutral-400 font-mono tracking-wider">
                REYOU EDUCATION ACADEMIC COUNCIL • ALL RIGHTS HIGHLY SECURED
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

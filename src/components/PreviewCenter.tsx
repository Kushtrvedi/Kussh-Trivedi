import React, { useState } from 'react';
import { 
  Award, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Play, 
  ArrowRight, 
  FileJson, 
  Layers, 
  Percent, 
  Search, 
  ShieldAlert, 
  BookOpen, 
  Share2, 
  Lock, 
  ChevronRight, 
  Coins, 
  Sparkles, 
  UserCheck, 
  RotateCcw,
  Zap,
  Briefcase
} from 'lucide-react';

interface ScenarioTemplate {
  name: string;
  theme: 'First Salary' | 'College Budget' | 'Family Financial Crisis' | 'New Business Opportunity' | 'Investment Decision';
  description: string;
  defaultResources: {
    monthlyIncome: number;
    savings: number;
    assets: number;
    insurance: number;
    capital: number;
  };
}

const SCENARIO_TEMPLATES: ScenarioTemplate[] = [
  {
    name: "First Salary Sandbox",
    theme: "First Salary",
    description: "Students manage the emotional impact of a first compensation check in Mumbai, balancing basic living conditions with present-bias traps.",
    defaultResources: { monthlyIncome: 55000, savings: 5000, assets: 0, insurance: 0, capital: 15000 }
  },
  {
    name: "Campus Core Budget",
    theme: "College Budget",
    description: "Navigating off-campus student accommodation, shared utility expenses, and discretionary spending pressures on a limited stipend.",
    defaultResources: { monthlyIncome: 18000, savings: 2000, assets: 0, insurance: 0, capital: 5000 }
  },
  {
    name: "Active Household Crisis",
    theme: "Family Financial Crisis",
    description: "Simulating a sudden earnings stoppage. Students audit emergency reserve liquidity periods and debt renegotiations under severe stress.",
    defaultResources: { monthlyIncome: 0, savings: 45000, assets: 150000, insurance: 100000, capital: 0 }
  },
  {
    name: "Venture Launch Opportunity",
    theme: "New Business Opportunity",
    description: "Evaluating early physical lease contracts and micro-franchise opportunities under regional supply-chain inflation.",
    defaultResources: { monthlyIncome: 120000, savings: 80000, assets: 400000, insurance: 150000, capital: 500000 }
  },
  {
    name: "Institutional Allocation Challenge",
    theme: "Investment Decision",
    description: "Due-diligence audit of direct equities, defensive gold hedges, and broad-market indexing tools using standard SEBI parameters.",
    defaultResources: { monthlyIncome: 150000, savings: 100000, assets: 1000000, insurance: 300000, capital: 1000000 }
  }
];

export default function PreviewCenter() {
  const [activeTab, setActiveTab] = useState<'previews' | 'builder'>('previews');
  
  // PREVIEW STATES
  const [activePreviewBlock, setActivePreviewBlock] = useState<1 | 2 | 3 | 4 | 5>(1);
  
  // Preview 1 states
  const [p1Allocation, setP1Allocation] = useState<'save' | 'spend' | 'reserve' | 'balanced' | null>(null);
  
  // Preview 2 states
  const [p2EmergencyMode, setP2EmergencyMode] = useState<'available' | 'missing' | null>(null);
  
  // Preview 3 states
  const [p3ClickedFlags, setP3ClickedFlags] = useState<Record<string, boolean>>({});
  
  // Preview 4 states
  const [p4AllocValues, setP4AllocValues] = useState({
    reserve: 20,
    insurance: 10,
    gold: 15,
    funds: 25,
    stocks: 30
  });
  
  // Preview 5 states
  const [p5Decision, setP5Decision] = useState<'invest' | 'hold' | 'avoid' | null>(null);

  // BUILDER STATES
  const [builderStep, setBuilderStep] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(1);
  const [customScenario, setCustomScenario] = useState({
    name: "Metropolitan Financial Crisis Unit",
    theme: "Family Financial Crisis" as ScenarioTemplate['theme'],
    description: "A sudden high-inflation scenario combined with critical medical emergency co-pay limits, written for standard Grade 12 evaluation paths.",
    resources: {
      monthlyIncome: 65000,
      savings: 12000,
      assets: 200000,
      insurance: 150000,
      capital: 50000
    },
    events: {
      medical: true,
      jobLoss: false,
      inflation: true,
      marketCrash: false,
      fraud: false,
      boom: false
    },
    decisionPoints: [
      { id: "dec-1", prompt: "How should the team restructure non-essential spending to buffer the inflation spike?", optionA: "Slash travel and entertainment by 75%", optionB: "Divert premium healthcare co-pay assets immediately" },
      { id: "dec-2", prompt: "Choose an immediate recovery source for balance sheet stabilization.", optionA: "Acquire a formal bank bridging facility (14% APR)", optionB: "Liquidate direct gold reserve assets with 5% transaction tax" }
    ],
    consequences: {
      optionA_Short: "Immediate temporary cash-flow drop, but retains strong portfolio principal safeguards.",
      optionA_Long: "Builds rigorous core resilience. Protects parent reports score targets against multi-round credit traps.",
      optionB_Short: "Instant cash release, but triggers severe risk premium penalties on future life-events.",
      optionB_Long: "Structural erosion of emergency buffer capabilities, leaving the team vulnerable to sudden rent hikes."
    },
    reflection: {
      what: "What structural choices led to our post-crisis balance sheet preservation?",
      why: "Why does unbuffered inflation directly penalize families who lack liquid gold hedges?",
      change: "Identify what precise discretionary thresholds you would shift down in the next round.",
      lesson: "How does pre-crisis defensive asset allocation protect long-term growth velocity?"
    },
    deploymentCohort: "Classroom Team 01" as 'Individual' | 'Teams' | 'Entire Cohort'
  });

  const [deploymentStatus, setDeploymentStatus] = useState<'idle' | 'launched'>('idle');

  const selectBuilderTemplate = (tpl: ScenarioTemplate) => {
    setCustomScenario(prev => ({
      ...prev,
      name: `Custom ${tpl.name}`,
      theme: tpl.theme,
      description: tpl.description,
      resources: { ...tpl.defaultResources }
    }));
  };

  const handleP4ValueChange = (category: keyof typeof p4AllocValues, val: number) => {
    setP4AllocValues(prev => {
      const updated = { ...prev, [category]: val };
      return updated;
    });
  };

  const calculateP4Total = () => {
    return p4AllocValues.reserve + p4AllocValues.insurance + p4AllocValues.gold + p4AllocValues.funds + p4AllocValues.stocks;
  };

  const getP1ConsequenceText = (style: typeof p1Allocation) => {
    switch(style) {
      case 'save':
        return "Consequence Pathway: You survive the shock financially, but high-rent constraints have caused structural quality of life penalties during study periods.";
      case 'spend':
        return "Consequence Pathway: Extreme cash deficit detected. Your balance sheet goes into overdraft, triggering immediate borrowing at a 24% annual rate. Present-bias vulnerability fully exposed.";
      case 'reserve':
        return "Consequence Pathway: Optimal resilience demonstrated. The family medical copay is completely absorbed from liquid cash, with zero damage to long-term saving potential.";
      case 'balanced':
        return "Consequence Pathway: Slight stress but manageable. Some discretionary budget cuts are required next month, but the core balance sheet avoids default.";
      default:
        return "";
    }
  };

  const getP2ConsequenceText = (mode: typeof p2EmergencyMode) => {
    if (mode === 'available') {
      return "Absorbed Pathway: The sudden medical shock (₹15,000 equivalent) is immediately paid off. Your daily take-home salaries remain free to compound on key ledger sheets.";
    } else {
      return "Deficit Spiral Pathway: Lacking liquid shields, your team is forced into a high-interest personal loan carrying a 24% compound APR. Monthly discretionary budgets are severely restricted for the remaining rounds.";
    }
  };

  const isStocksConcentrationRisk = p4AllocValues.stocks > 35;

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12 animate-fade-in text-brand-charcoal" id="preview-center-root">
      
      {/* Header Banner - institutional style */}
      <div className="border-b border-[#E5E5E0] pb-8 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-mono font-bold block mb-1">REYOU EXPERIENTIAL ARSENAL</span>
          <h1 className="font-serif text-3xl md:text-4xl font-bold tracking-tight text-[#1A1A1A]">Simulation Preview & Builder Lab</h1>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl">
            Evaluate simulation dynamics beforehand or author bespoke financial scenarios mapped directly to standard OECD risk-auditing benchmarks.
          </p>
        </div>

        {/* Tab switchers - geometric borders */}
        <div className="flex border border-[#E5E5E0] p-1 bg-[#FBFBFA]">
          <button
            onClick={() => setActiveTab('previews')}
            className={`px-4 py-2 text-[10px] uppercase tracking-wider font-bold transition-all border-none cursor-pointer rounded-none
              ${activeTab === 'previews'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-transparent text-gray-600 hover:text-black hover:bg-gray-100/50'
              }
            `}
          >
            1. Institutional Preview Center
          </button>
          <button
            onClick={() => setActiveTab('builder')}
            className={`px-4 py-2 text-[10px] uppercase tracking-wider font-bold transition-all border-none cursor-pointer rounded-none
              ${activeTab === 'builder'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-transparent text-gray-600 hover:text-black hover:bg-gray-100/50'
              }
            `}
          >
            2. Custom Scenario Builder
          </button>
        </div>
      </div>

      {activeTab === 'previews' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Simulation Sidebar list */}
          <div className="lg:col-span-4 space-y-3">
            <span className="text-[9px] uppercase tracking-widest text-[#8A8A85] font-mono font-bold block mb-3">CONVERGENT OUTLINES</span>
            
            {[
              { num: "01", title: "FIRST SALARY CHALLENGE", desc: "Basic Needs Allocation & Take-Home Ledger Safeguards" },
              { num: "02", title: "LIFE HAPPENS", desc: "Emergency Asset Buffer & Debt Compound Spirals" },
              { num: "03", title: "SCAM DETECTION LAB", desc: "Fraud Forensic Auditing & SEBI-heuristic Checks" },
              { num: "04", title: "WEALTH CREATION POOL", desc: "Defensive Asset Diversification & Concentration Drawdowns" },
              { num: "05", title: "YOUNG INVESTOR TOURNAMENT", desc: "Corporate Due Diligence & Investment Resolution Boardroom" }
            ].map((block, idx) => {
              const bNum = (idx + 1) as 1 | 2 | 3 | 4 | 5;
              const isActive = activePreviewBlock === bNum;
              return (
                <button
                  key={block.num}
                  onClick={() => {
                    setActivePreviewBlock(bNum);
                    // Reset single blocks inputs for clean interactives
                    setP1Allocation(null);
                    setP2EmergencyMode(null);
                    setP3ClickedFlags({});
                    setP5Decision(null);
                  }}
                  className={`w-full text-left p-4 rounded-none cursor-pointer border transition-all relative flex gap-4 items-start
                    ${isActive
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs'
                      : 'bg-white border-[#E5E5E0] text-[#1A1A1A] hover:bg-[#FBFBFA]'
                    }
                  `}
                >
                  {isActive && <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#C5A059]"></div>}
                  <span className={`font-mono text-xs font-bold ${isActive ? 'text-[#C5A059]' : 'text-[#8A8A85]'}`}>
                    {block.num}
                  </span>
                  <div className="space-y-1">
                    <h4 className="font-serif text-[11px] font-bold uppercase tracking-wider leading-none">{block.title}</h4>
                    <p className={`text-[10px] leading-relaxed line-clamp-2 ${isActive ? 'text-gray-300 font-light' : 'text-gray-500 font-light'}`}>
                      {block.desc}
                    </p>
                  </div>
                </button>
              );
            })}

            {/* General instruction notice */}
            <div className="bg-[#F7F7F5] border border-gray-150 p-4 space-y-2 mt-6">
              <span className="text-[8px] font-mono text-[#A58039] uppercase font-bold tracking-wider flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-[#A58039]" /> REYOU COGNITIVE ASSURANCE
              </span>
              <p className="text-[10px] text-gray-500 font-light leading-relaxed">
                The objective is not to score or win points. These previews introduce teams to structural tensions before classroom pilot sessions.
              </p>
            </div>
          </div>

          {/* RIGHT: Selected Preview Presentation Compartment */}
          <div className="lg:col-span-8 bg-white border border-[#E5E5E0] p-6 md:p-8 rounded-none shadow-xs space-y-6 relative">
            <span className="absolute top-5 right-6 text-[10px] font-semibold text-gray-300 font-mono">REYOU_PRE_0{activePreviewBlock}</span>
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[8px] font-mono font-bold uppercase text-[#C5A059] tracking-widest block">Simulation Stage Outline</span>
              <h2 className="font-serif text-xl font-bold text-[#1A1A1A] mt-1 uppercase tracking-tight">
                {activePreviewBlock === 1 && "Simulation Preview 01 — First Salary Challenge"}
                {activePreviewBlock === 2 && "Simulation Preview 02 — Life Happens"}
                {activePreviewBlock === 3 && "Simulation Preview 03 — Scam Detection Lab"}
                {activePreviewBlock === 4 && "Simulation Preview 04 — ₹10 Lakh Wealth Creation Challenge"}
                {activePreviewBlock === 5 && "Simulation Preview 05 — Young Investor Challenge"}
              </h2>
            </div>

            {/* BLOCK 1 INTERACTIVE */}
            {activePreviewBlock === 1 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-[#F7F7F5] border-l-3 border-[#C5A059] p-4 text-xs italic text-gray-700 leading-relaxed font-light">
                  "You have received your first monthly salary of <strong>₹55,000</strong>. Your teammates must allocate basic room rent, transit fuel, food, and security buffers. This interactive preview demonstrates how immediate lifestyle allocations decide tomorrow's emergency survival."
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-bold text-[#1A1A1A] block">1. Select your Team's Allocation Character:</span>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {[
                      { id: 'save', label: "Save Aggressively", desc: "Saves ₹35,000. Rents poor room (₹7,500), low diet expenses, zero comfort allowance." },
                      { id: 'spend', label: "Spend Aggressively", desc: "Saves ₹2,000. Rents luxury apartment (₹28,000), premium food utilities, high fashion." },
                      { id: 'reserve', label: "Build Emergency Reserves", desc: "Saves ₹10,000 in immediate cash, ₹10,000 index, rents moderate flat (₹14,000)." },
                      { id: 'balanced', label: "Balance Spending & Saving", desc: "Saves ₹8,000, rents clean flat (₹18,000), balanced dining & social limits." }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setP1Allocation(opt.id as any)}
                        className={`text-left p-3 border transition-all cursor-pointer rounded-none flex flex-col justify-between
                          ${p1Allocation === opt.id
                            ? 'bg-slate-50 border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                            : 'bg-white border-gray-200 hover:bg-[#FBFBFA]'
                          }
                        `}
                      >
                        <span className="font-bold text-[11px] text-[#1A1A1A]">{opt.label}</span>
                        <p className="text-[10px] text-gray-500 font-light mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {p1Allocation && (
                  <div className="bg-slate-900 text-white p-5 border-l-2 border-[#C5A059] animate-fade-in space-y-2">
                    <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">NEXT MONTH'S EMERGENCY TRIGGER</span>
                    <strong className="text-[12px] block font-serif font-light">"An emergency family hospital co-pay expense of ₹15,000 is billed."</strong>
                    <div className="text-[11px] text-gray-300 leading-relaxed font-light pt-1.5 border-t border-gray-800">
                      {getP1ConsequenceText(p1Allocation)}
                    </div>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4">
                    <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold block mb-1">Standard Academic Focus Outline</span>
                    <p className="text-[11px] text-[#1A1A1A] font-semibold">How would your team balance today's lifestyle with tomorrow's uncertainty?</p>
                    <p className="text-[10px] text-gray-500 mt-2 font-light leading-relaxed">
                      <strong>Target Learning Outcome:</strong> Understanding take-home boundaries, direct overhead costs, and shielding discretionary cash reserve limits before debt compounds.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BLOCK 2 INTERACTIVE */}
            {activePreviewBlock === 2 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-[#F7F7F5] border-l-3 border-[#C5A059] p-4 text-xs italic text-gray-700 leading-relaxed font-light">
                  "Three months after creating your budget, an unexpected medical expense occurs." 
                  Evaluating consequence pipelines teaches students that a financial shock is either absorbed seamlessly by buffers or multiplied aggressively by structural high-interest loan cycles.
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-bold text-[#1A1A1A] block">Compare Emergency Preparedness Profiles:</span>
                  <div className="grid sm:grid-cols-2 gap-4">
                    
                    {/* Buffer Available */}
                    <div 
                      onClick={() => setP2EmergencyMode('available')}
                      className={`p-4 border cursor-pointer transition-all rounded-none space-y-2 relative
                        ${p2EmergencyMode === 'available'
                          ? 'bg-[#EBF7EE] border-emerald-500 ring-1 ring-emerald-500'
                          : 'bg-white border-gray-200 hover:border-emerald-300'
                        }
                      `}
                    >
                      <div className="flex justify-between items-center pb-1 border-b border-gray-100">
                        <span className="font-bold text-[11px] uppercase tracking-wider text-emerald-800">1. Emergency Fund Available</span>
                        <span className="bg-emerald-100 text-emerald-800 text-[8px] font-mono px-2 py-0.5 rounded-none font-bold">₹15,000 Saved</span>
                      </div>
                      <p className="text-[10px] text-gray-600 font-light leading-relaxed">
                        The team limited past leisure outings to preserve liquid capital. Ready to settle the immediate bill on day one.
                      </p>
                    </div>

                    {/* Buffer Missing */}
                    <div 
                      onClick={() => setP2EmergencyMode('missing')}
                      className={`p-4 border cursor-pointer transition-all rounded-none space-y-2 relative
                        ${p2EmergencyMode === 'missing'
                          ? 'bg-[#FDF2F2] border-red-500 ring-1 ring-red-500'
                          : 'bg-white border-gray-200 hover:border-red-300'
                        }
                      `}
                    >
                      <div className="flex justify-between items-center pb-1 border-b border-gray-100">
                        <span className="font-bold text-[11px] uppercase tracking-wider text-red-800">2. Emergency Fund Missing</span>
                        <span className="bg-red-100 text-red-800 text-[8px] font-mono px-2 py-0.5 rounded-none font-bold">₹0 Saved</span>
                      </div>
                      <p className="text-[10px] text-gray-600 font-light leading-relaxed">
                        The team overpaid for immediate lifestyle flats, believing emergencies do not occur within regional timelines.
                      </p>
                    </div>

                  </div>
                </div>

                {p2EmergencyMode && (
                  <div className="bg-slate-900 text-white p-5 border-l-2 border-[#C5A059] animate-fade-in space-y-2">
                    <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">REALISTIC OUTCOME PATHWAY</span>
                    <strong className="text-[11px] font-serif block font-light text-gray-300">
                      {getP2ConsequenceText(p2EmergencyMode)}
                    </strong>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4">
                    <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold block mb-1">Standard Academic Focus Outline</span>
                    <p className="text-[11px] text-[#1A1A1A] font-semibold">What financial protections should be planned before a crisis occurs?</p>
                    <p className="text-[10px] text-gray-500 mt-2 font-light leading-relaxed">
                      <strong>Target Learning Outcome:</strong> Decoupling long-term investments from immediate liquid emergency pools. Highlighting how sudden cost shocks force high-interest debt cycles.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BLOCK 3 INTERACTIVE */}
            {activePreviewBlock === 3 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-[#F7F7F5] border-l-3 border-[#C5A059] p-4 text-xs italic text-gray-700 leading-relaxed font-light">
                  "Students audit online investment advertisements using objective financial forensics under SEBI directives, rather than guess-work." 
                  Interact below by clicking on different areas to isolate and expose active red flags.
                </div>

                <div className="bg-[#1A1A1A] text-white p-6 border-2 border-red-500 rounded-none relative overflow-hidden font-sans space-y-4">
                  <div className="absolute top-2 right-2 bg-red-600 text-white text-[8px] uppercase font-mono tracking-widest font-bold px-2 py-0.5">
                    RECRUITMENT VIP
                  </div>
                  
                  <span className="text-[#C5A059] font-mono text-[9px] block tracking-wide font-bold">INVESTMENT ADVERTISEMENT EXAMINER</span>
                  
                  {/* Flag 1 */}
                  <div 
                    onClick={() => setP3ClickedFlags(prev => ({ ...prev, flag1: true }))}
                    className={`border border-dotted p-3 cursor-pointer transition-all
                      ${p3ClickedFlags.flag1 
                        ? 'border-red-500 bg-red-950/20' 
                        : 'border-white/30 hover:border-yellow-400'
                      }
                    `}
                  >
                    <div className="flex justify-between items-center text-[10px] text-yellow-500 font-bold uppercase tracking-wider">
                      <span>✓ Fixed Yield Guarantee</span>
                      {p3ClickedFlags.flag1 && <span className="text-red-500 text-[8px] bg-red-900/40 px-1 font-mono">RED FLAG UNCOVERED</span>}
                    </div>
                    <h4 className="font-serif text-base font-bold text-white mt-1">"ArbitrageAlgo VIP Neural Pool — 2% Guaranteed Daily Returns!"</h4>
                    <p className="text-[9px] text-gray-300 font-light font-mono leading-none mt-1">Double your capital in under 50 cycles with our secret algorithmic script.</p>
                    {p3ClickedFlags.flag1 && (
                      <em className="text-[9px] text-red-300 block mt-2 leading-relaxed">
                        Red Flag Heuristic: Guaranteed return contracts on standard equity structures violate capital market physical laws. High yields require high variance.
                      </em>
                    )}
                  </div>

                  {/* Flag 2 */}
                  <div 
                    onClick={() => setP3ClickedFlags(prev => ({ ...prev, flag2: true }))}
                    className={`border border-dotted p-3 cursor-pointer transition-all
                      ${p3ClickedFlags.flag2 
                        ? 'border-red-500 bg-red-950/20' 
                        : 'border-white/30 hover:border-yellow-400'
                      }
                    `}
                  >
                    <div className="flex justify-between items-center text-[10px] text-yellow-500 font-bold uppercase tracking-wider font-mono">
                      <span>✓ Multi-Level Referral Commissions</span>
                      {p3ClickedFlags.flag2 && <span className="text-red-500 text-[8px] bg-red-900/40 px-1 font-mono">RED FLAG UNCOVERED</span>}
                    </div>
                    <p className="text-[10px] text-gray-300 mt-1">"Earn an extra 10% cash payout multiplier immediately for each peer group or business cohort you recruit into our VIP pool."</p>
                    {p3ClickedFlags.flag2 && (
                      <em className="text-[9px] text-red-300 block mt-2 leading-relaxed">
                        Red Flag Heuristic: Ponzi architecture indicator. Systems that recruit users by financing payouts from incoming capital rather than underlying transactions.
                      </em>
                    )}
                  </div>

                  {/* Flag 3 */}
                  <div 
                    onClick={() => setP3ClickedFlags(prev => ({ ...prev, flag3: true }))}
                    className={`border border-dotted p-3 cursor-pointer transition-all
                      ${p3ClickedFlags.flag3 
                        ? 'border-red-500 bg-red-950/20' 
                        : 'border-white/30 hover:border-yellow-400'
                      }
                    `}
                  >
                    <div className="flex justify-between items-center text-[10px] text-yellow-500 font-bold uppercase tracking-wider font-mono">
                      <span>✓ Regulatory Void Registration</span>
                      {p3ClickedFlags.flag3 && <span className="text-red-500 text-[8px] bg-red-900/40 px-1 font-mono">RED FLAG UNCOVERED</span>}
                    </div>
                    <p className="text-[10px] text-gray-300 mt-1">"We are completely autonomous. Our ledger runs from offshore accounts in international neutral regions to bypass local SEBI or RBI audit constraints."</p>
                    {p3ClickedFlags.flag3 && (
                      <em className="text-[9px] text-red-300 block mt-2 leading-relaxed">
                        Red Flag Heuristic: Serious lack of accredited legal structure. No SEBI registration represents high risk and legal vulnerability under local retail investor regulations.
                      </em>
                    )}
                  </div>
                </div>

                <div className="text-center font-mono text-[9px] text-gray-400">
                  {Object.keys(p3ClickedFlags).length} / 3 Red Flags Exposed. The preview ends before committing capital.
                </div>

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4">
                    <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold block mb-1">Standard Academic Focus Outline</span>
                    <p className="text-[11px] text-[#1A1A1A] font-semibold">What evidence would you require before trusting this opportunity?</p>
                    <p className="text-[10px] text-gray-500 mt-2 font-light leading-relaxed">
                      <strong>Target Learning Outcome:</strong> Exposing algorithmic scams, testing for SEBI certifications, evaluating true cash structures, and mastering defense justifications.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BLOCK 4 INTERACTIVE */}
            {activePreviewBlock === 4 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-[#F7F7F5] border-l-3 border-[#C5A059] p-4 text-xs italic text-gray-700 leading-relaxed font-light">
                  "You have <strong>₹10,00,000</strong> to allocate across multiple asset classes." This interactive preview illustrates the core concept of investment concentration risk. Adjust the sliders below to balance your distribution.
                </div>

                <div className="bg-[#F7F7F5] p-5 border border-gray-150 space-y-4 rounded-none font-sans">
                  
                  <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                    <span className="text-[10px] font-bold text-gray-700 uppercase tracking-wider">Multi-Asset Allocation Pool</span>
                    <span className={`text-xs font-mono font-bold px-2 py-0.5 rounded-none
                      ${calculateP4Total() === 100 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-red-100 text-red-800'
                      }
                    `}>
                      Total Classified: {calculateP4Total()}% / 100%
                    </span>
                  </div>

                  <div className="space-y-4">
                    {/* Reserve */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>1. Liquid Emergency Cash Buffer (Min 5%)</span>
                        <span className="font-bold">{p4AllocValues.reserve}% (₹{p4AllocValues.reserve * 10000})</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={p4AllocValues.reserve}
                        onChange={(e) => handleP4ValueChange('reserve', parseInt(e.target.value))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Insurance */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>2. Defensive Life/Medical Term Insurance</span>
                        <span className="font-bold">{p4AllocValues.insurance}% (₹{p4AllocValues.insurance * 10000})</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={p4AllocValues.insurance}
                        onChange={(e) => handleP4ValueChange('insurance', parseInt(e.target.value))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Gold */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>3. Sovereign inflation Gold Hedge</span>
                        <span className="font-bold">{p4AllocValues.gold}% (₹{p4AllocValues.gold * 10000})</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={p4AllocValues.gold}
                        onChange={(e) => handleP4ValueChange('gold', parseInt(e.target.value))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Mutual Funds */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span>4. Broad Index Mutual Mutual Funds (Low Cost)</span>
                        <span className="font-bold">{p4AllocValues.funds}% (₹{p4AllocValues.funds * 10000})</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={p4AllocValues.funds}
                        onChange={(e) => handleP4ValueChange('funds', parseInt(e.target.value))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Stocks */}
                    <div className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-red-600 font-bold">5. High-Risk Speculative Direct Equities</span>
                        <span className="font-bold text-red-600">{p4AllocValues.stocks}% (₹{p4AllocValues.stocks * 10000})</span>
                      </div>
                      <input 
                        type="range" min="0" max="100" step="5"
                        value={p4AllocValues.stocks}
                        onChange={(e) => handleP4ValueChange('stocks', parseInt(e.target.value))}
                        className="w-full accent-red-600"
                      />
                    </div>
                  </div>

                </div>

                {isStocksConcentrationRisk ? (
                  <div className="bg-red-50 border border-red-200 p-4 text-xs text-red-800 flex items-start gap-2.5 animate-pulse rounded-none">
                    <AlertTriangle className="w-5 h-5 text-red-700 shrink-0" />
                    <div>
                      <strong className="block uppercase font-mono text-[9px] tracking-wider font-bold text-red-900">CONCENTRATION RISK PENALTY DETECTED</strong>
                      Your team allocated <strong>{p4AllocValues.stocks}%</strong> to high-risk stocks (exceeding the recommended 35% safe threshold). In a simulated macroeconomic correction, your active portfolio principal would suffer an unbuffered 30% drawdown with no stable gold index cushioning.
                    </div>
                  </div>
                ) : (
                  <div className="bg-emerald-50 border border-emerald-200 p-4 text-xs text-emerald-800 flex items-start gap-2.5 rounded-none">
                    <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                    <div>
                      <strong className="block uppercase font-mono text-[9px] tracking-wider font-bold text-emerald-900">BALANCED RISK EXPOSURE PROFILE</strong>
                      Your direct equities allocation remains below the 35% crash boundary. The portfolio retains defensive gold margins and term security structures, buffering against deep drawdowns.
                    </div>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4">
                    <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold block mb-1">Standard Academic Focus Outline</span>
                    <p className="text-[11px] text-[#1A1A1A] font-semibold">What protects wealth during uncertainty?</p>
                    <p className="text-[10px] text-gray-500 mt-2 font-light leading-relaxed">
                      <strong>Target Learning Outcome:</strong> Demonstrating asset allocation mechanics, gold correlation hedges, and the risk premium of terms insurance against family cash-flow liquidation.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* BLOCK 5 INTERACTIVE */}
            {activePreviewBlock === 5 && (
              <div className="space-y-6 animate-fade-in">
                <div className="bg-[#F7F7F5] border-l-3 border-[#C5A059] p-4 text-xs italic text-gray-700 leading-relaxed font-light font-sans">
                  "Students evaluate regional corporate profiles across multiple metrics to defend a final investment thesis in front of their boardroom peers." 
                  Read this fictional startup profile and evaluate your stance.
                </div>

                {/* Company Profile Card */}
                <div className="bg-[#1A1A1A] text-white p-6 border border-[#C5A059] space-y-4 rounded-none font-sans relative">
                  <div className="flex justify-between items-start border-b border-gray-800 pb-3">
                    <div>
                      <span className="text-[9px] uppercase font-mono text-[#C5A059] tracking-wider block font-bold">STARTUP PITCH AUDIT PROFILE</span>
                      <h3 className="font-serif text-base font-bold text-white mt-0.5">KwikHeal Logistics Pvt Ltd</h3>
                    </div>
                    <span className="bg-[#C5A059] text-black text-[9px] font-mono font-bold px-2 py-0.5">Drone Medicine Logistics</span>
                  </div>

                  <div className="grid md:grid-cols-2 gap-4 text-xs">
                    <div className="bg-white/5 p-3 space-y-1">
                      <span className="text-gray-400 text-[10px] block font-mono">REVENUE PROGRESSION</span>
                      <strong className="text-white text-xs block">FY23: ₹12 Lakhs &rarr; FY25: ₹54 Lakhs</strong>
                      <span className="text-emerald-400 text-[9px] block">Annual Growth Rate: +112%</span>
                    </div>

                    <div className="bg-white/5 p-3 space-y-1">
                      <span className="text-gray-400 text-[10px] block font-mono">PROFIT TREND / CASH BURN</span>
                      <strong className="text-red-400 text-xs block">-28% Net Operating Loss</strong>
                      <span className="text-gray-400 text-[9px] block leading-none">Operational Runway: 9 Months</span>
                    </div>

                    <div className="bg-white/5 p-3 space-y-1">
                      <span className="text-gray-400 text-[10px] block font-mono">BALANCE SHEET DEBT</span>
                      <strong className="text-white text-xs block">Zero Corporate Debt</strong>
                      <span className="text-gray-400 text-[9px] block">Fully funded by institutional venture funding</span>
                    </div>

                    <div className="bg-white/5 p-3 space-y-1">
                      <span className="text-gray-400 text-[10px] block font-mono">INDUSTRY COMPOSITION</span>
                      <strong className="text-white text-xs block">Leading Rural Aviation Corridors</strong>
                      <span className="text-gray-400 text-[9px] block">Temporary geographic moat, high operator costs</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <span className="text-[10px] uppercase font-bold text-[#1A1A1A] block">2. Select your Audited Stance on KwikHeal Logistics:</span>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { id: 'invest', label: "INVEST", desc: "Back growth and geographical corridor positions." },
                      { id: 'hold', label: "HOLD", desc: "Await cash flow profitability." },
                      { id: 'avoid', label: "AVOID", desc: "Decline due to negative operating margin and high burn rate." }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setP5Decision(opt.id as any)}
                        className={`p-3 border text-center transition-all cursor-pointer rounded-none flex flex-col items-center justify-center min-h-[50px]
                          ${p5Decision === opt.id
                            ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A] font-extrabold ring-1 ring-[#1A1A1A]'
                            : 'bg-white border-gray-200 hover:bg-gray-50 text-[#1A1A1A]'
                          }
                        `}
                      >
                        <span className="text-xs tracking-wider block">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {p5Decision && (
                  <div className="bg-slate-900 text-white p-5 border-l-2 border-[#C5A059] animate-fade-in space-y-2 font-mono text-[10px]">
                    <span className="text-[8px] text-[#C5A059] uppercase block tracking-wider font-bold">REYOU CLASSROOM BOARDROOM SIMULATION NOTICE</span>
                    <strong className="text-gray-300 block font-light leading-normal">
                      The active simulation does not grade whether you invest, hold, or avoid. Your team's performance hinges on constructing robust defensive portfolio ratios to cushion future event shocks and defending your due diligence in front of peers.
                    </strong>
                  </div>
                )}

                <div className="border-t border-gray-100 pt-5 space-y-3">
                  <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4">
                    <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold block mb-1">Standard Academic Focus Outline</span>
                    <p className="text-[11px] text-[#1A1A1A] font-semibold">What evidence supports your decision?</p>
                    <p className="text-[10px] text-gray-500 mt-2 font-light leading-relaxed">
                      <strong>Target Learning Outcome:</strong> Mastering corporate due diligence evaluation metrics, assessing leverage profiles, and delivering clear investment theses during student defense rounds.
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* CUSTOM SCENARIO BUILDER FOR FACILITATORS */}
      {activeTab === 'builder' && (
        <div className="bg-white border border-[#E5E5E0] p-6 md:p-8 rounded-none shadow-xs space-y-8 animate-fade-in text-brand-navy">
          
          {/* Header */}
          <div className="border-b border-gray-100 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-mono font-bold block">FACULTY OPERATIONS CONTROL</span>
              <h2 className="font-serif text-xl font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5">
                Custom Scenario Architecture Laboratory
              </h2>
              <p className="text-xs text-gray-500">Formulate and deploy dynamic financial literacy units using standard REYOU templates.</p>
            </div>
            
            {/* Step indicators */}
            <div className="flex gap-1.5 flex-wrap">
              {[1, 2, 3, 4, 5, 6, 7].map((num) => (
                <button
                  key={num}
                  onClick={() => setBuilderStep(num as any)}
                  className={`w-7 h-7 text-xs font-mono font-bold flex items-center justify-center rounded-none border transition-all cursor-pointer
                    ${builderStep === num
                      ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A]'
                      : 'bg-[#F7F7F5] text-gray-400 border-gray-200 hover:bg-gray-100'
                    }
                  `}
                >
                  0{num}
                </button>
              ))}
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT INPUTS COLUMN (Based on steps) */}
            <div className="lg:col-span-8 space-y-6">
              
              {/* STEP 1: DEFINE SCENARIO */}
              {builderStep === 1 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 1: DEFINE SCENARIO TARGETS</strong>
                    Choose a pre-session blueprint or manually write your own scenario. Selecting a category pre-populates default resource pools.
                  </div>

                  <div className="space-y-4">
                    <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block font-mono">PRE-CONFIGURED BLUEPRINT TEMPLATES:</span>
                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-3">
                      {SCENARIO_TEMPLATES.map((tpl) => (
                        <button
                          key={tpl.name}
                          onClick={() => selectBuilderTemplate(tpl)}
                          className={`p-3 text-left border rounded-none cursor-pointer transition-all flex flex-col justify-between min-h-[110px]
                            ${customScenario.theme === tpl.theme
                              ? 'bg-slate-50 border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                              : 'bg-white border-gray-200 hover:bg-slate-50'
                            }
                          `}
                        >
                          <span className="text-[9px] uppercase tracking-wider text-[#C5A059] block font-mono font-semibold">{tpl.theme}</span>
                          <span className="font-bold text-[11px] text-[#1A1A1A] block leading-snug mt-1">{tpl.name}</span>
                          <span className="text-[9px] text-gray-400 font-light mt-1.5 line-clamp-2 leading-tight">{tpl.description}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4 pt-3">
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Unit Scenario Name</label>
                      <input
                        type="text"
                        value={customScenario.name}
                        onChange={(e) => setCustomScenario(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                        placeholder="e.g. Maharashtra Cotton Cooperatives Audit"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">REYOU Base Theme Category</label>
                      <select
                        value={customScenario.theme}
                        onChange={(e) => setCustomScenario(prev => ({ ...prev, theme: e.target.value as any }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                      >
                        <option value="First Salary">First Salary</option>
                        <option value="College Budget">College Budget</option>
                        <option value="Family Financial Crisis">Family Financial Crisis</option>
                        <option value="New Business Opportunity">New Business Opportunity</option>
                        <option value="Investment Decision">Investment Decision</option>
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Contextual Scenario Description</label>
                    <textarea
                      value={customScenario.description}
                      onChange={(e) => setCustomScenario(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                      className="w-full border border-gray-300 p-3 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059] font-light"
                      placeholder="e.g. Detailed paragraph context on corporate overhead..."
                    />
                  </div>
                </div>
              )}

              {/* STEP 2: SET STARTING RESOURCES */}
              {builderStep === 2 && (
                <div className="space-y-5 animate-fade-in font-sans">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 2: ESTABLISH STARTING RESOURCES</strong>
                    Set starting parameters. These enforce structural constraints.
                  </div>

                  <div className="space-y-5 bg-white border border-gray-200 p-5 rounded-none">
                    
                    {/* Monthly Income */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Monthly Income / Take-Home Salary (₹)</span>
                        <strong className="text-brand-navy">₹{customScenario.resources.monthlyIncome.toLocaleString()}</strong>
                      </div>
                      <input 
                        type="range" min="0" max="250000" step="5000"
                        value={customScenario.resources.monthlyIncome}
                        onChange={(e) => setCustomScenario(prev => ({ 
                          ...prev, 
                          resources: { ...prev.resources, monthlyIncome: parseInt(e.target.value) }
                        }))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Savings */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Initial Liquid Savings Reserve (₹)</span>
                        <strong className="text-brand-navy">₹{customScenario.resources.savings.toLocaleString()}</strong>
                      </div>
                      <input 
                        type="range" min="0" max="150000" step="2000"
                        value={customScenario.resources.savings}
                        onChange={(e) => setCustomScenario(prev => ({ 
                          ...prev, 
                          resources: { ...prev.resources, savings: parseInt(e.target.value) }
                        }))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Base Capital */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Investment Capital / Wealth Pool (₹)</span>
                        <strong className="text-brand-navy">₹{customScenario.resources.capital.toLocaleString()}</strong>
                      </div>
                      <input 
                        type="range" min="0" max="1500000" step="25000"
                        value={customScenario.resources.capital}
                        onChange={(e) => setCustomScenario(prev => ({ 
                          ...prev, 
                          resources: { ...prev.resources, capital: parseInt(e.target.value) }
                        }))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                    {/* Term Insurance */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-mono">
                        <span>Pre-existing Term/Health Insurance Floor (₹)</span>
                        <strong className="text-brand-navy">₹{customScenario.resources.insurance.toLocaleString()}</strong>
                      </div>
                      <input 
                        type="range" min="0" max="500000" step="10000"
                        value={customScenario.resources.insurance}
                        onChange={(e) => setCustomScenario(prev => ({ 
                          ...prev, 
                          resources: { ...prev.resources, insurance: parseInt(e.target.value) }
                        }))}
                        className="w-full accent-[#C5A059]"
                      />
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 3: CONFIGURE EVENTS */}
              {builderStep === 3 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 3: CONFIGURE LIVE MACRO SHOCKS</strong>
                    Isolate what events can suddenly target the team's balances during active evaluation round sessions.
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      { key: 'medical', title: "Medical Emergency Shock", desc: "Forces sudden ₹15,000 deduct co-payment and drains non-liquid resources." },
                      { key: 'jobLoss', title: "Job Loss / Earnings Delay", desc: "Reduces income down to zero for one turn. Tests emergency floor resilience." },
                      { key: 'inflation', title: "Severe Inflation Spike (+6%)", desc: "Forces immediate 15% increase in mandatory baseline rents and transit fuel." },
                      { key: 'marketCrash', title: "Volatile Stock Meltdown (-30%)", desc: "Induces 30% drawdown on non-hedged direct equities. Sovereign Gold offsets." },
                      { key: 'fraud', title: "VIP Algorithmic Fraud Invitation", desc: "Presents guaranteed 3% returns, penalizing teams who choose Invest." },
                      { key: 'boom', title: "General Economic Boom (+15%)", desc: "Injects +15% performance returns to balanced broad-market index mutual funds." }
                    ].map((evt) => {
                      const isActive = customScenario.events[evt.key as keyof typeof customScenario.events];
                      return (
                        <div 
                          key={evt.key}
                          onClick={() => setCustomScenario(prev => ({
                            ...prev,
                            events: { ...prev.events, [evt.key]: !isActive }
                          }))}
                          className={`p-4 border cursor-pointer transition-all rounded-none space-y-2 relative flex flex-col justify-between
                            ${isActive
                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                              : 'bg-white border-gray-200 hover:border-gray-300 text-brand-navy'
                            }
                          `}
                        >
                          <div>
                            <div className="flex justify-between items-center">
                              <span className="font-bold text-[11px] uppercase tracking-wider">{evt.title}</span>
                              <input 
                                type="checkbox" checked={isActive} readOnly 
                                className="accent-[#C5A059] rounded-none cursor-pointer" 
                              />
                            </div>
                            <p className={`text-[10px] mt-1.5 font-light leading-relaxed ${isActive ? 'text-gray-300' : 'text-gray-500'}`}>
                              {evt.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4: DEFINE INTERACTIVE DECISIONS */}
              {builderStep === 4 && (
                <div className="space-y-5 animate-fade-in font-sans">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 4: INTERACTIVE RESOLUTIONS</strong>
                    Author the critical decisions students must analyze and lock into the digital ledger to bypass crises.
                  </div>

                  {customScenario.decisionPoints.map((dp, idx) => (
                    <div key={dp.id} className="bg-white border border-gray-200 p-5 rounded-none space-y-4">
                      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
                        <span className="font-mono text-[9px] font-bold text-[#C5A059] uppercase">DECISION POINT 0{idx+1}</span>
                        <span className="text-[8px] bg-[#F7F7F5] border text-gray-400 font-mono px-2 py-0.5 rounded-none uppercase font-bold">LEDGER LOCK REQUIRED</span>
                      </div>

                      <div className="space-y-1.5">
                        <label className="text-[10px] uppercase font-bold text-gray-600 font-mono tracking-wider">Decision Prompt / Tension Question</label>
                        <input 
                          type="text"
                          value={dp.prompt}
                          onChange={(e) => {
                            const updated = [...customScenario.decisionPoints];
                            updated[idx].prompt = e.target.value;
                            setCustomScenario(prev => ({ ...prev, decisionPoints: updated }));
                          }}
                          className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                          placeholder="e.g. Choose between renting safe housing or saving capital"
                        />
                      </div>

                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[9px] uppercase font-bold text-gray-500 font-mono tracking-wider">Option A (Defensive Action)</label>
                          <input 
                            type="text"
                            value={dp.optionA}
                            onChange={(e) => {
                              const updated = [...customScenario.decisionPoints];
                              updated[idx].optionA = e.target.value;
                              setCustomScenario(prev => ({ ...prev, decisionPoints: updated }));
                            }}
                            className="w-full border border-gray-200 p-2.5 text-xs rounded-none bg-slate-50 focus:outline-none focus:border-[#C5A059]"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[9px] uppercase font-bold text-gray-500 font-mono tracking-wider">Option B (High Discretionary/Speculative)</label>
                          <input 
                            type="text"
                            value={dp.optionB}
                            onChange={(e) => {
                              const updated = [...customScenario.decisionPoints];
                              updated[idx].optionB = e.target.value;
                              setCustomScenario(prev => ({ ...prev, decisionPoints: updated }));
                            }}
                            className="w-full border border-gray-200 p-2.5 text-xs rounded-none bg-slate-50 focus:outline-none focus:border-[#C5A059]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* STEP 5: DEFINE DIRECT CONSEQUENCES */}
              {builderStep === 5 && (
                <div className="space-y-5 animate-fade-in">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 5: CONSEQUENCE PIPES</strong>
                    Write direct realistic short and long-term consequence paths. These must connect choice choices with objective stability parameters.
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    
                    {/* PATHWAY A */}
                    <div className="bg-white border border-gray-200 p-5 rounded-none space-y-4">
                      <span className="text-[9px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 uppercase border border-emerald-150">PATHWAY A (DEFENSIVE PATH)</span>
                      
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-mono text-gray-500 font-bold block">Immediate Turn Consequence</label>
                        <textarea
                          value={customScenario.consequences.optionA_Short}
                          onChange={(e) => setCustomScenario(prev => ({
                            ...prev,
                            consequences: { ...prev.consequences, optionA_Short: e.target.value }
                          }))}
                          rows={2}
                          className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059] font-light"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-mono text-gray-500 font-bold block">Defensive Stability Impact</label>
                        <textarea
                          value={customScenario.consequences.optionA_Long}
                          onChange={(e) => setCustomScenario(prev => ({
                            ...prev,
                            consequences: { ...prev.consequences, optionA_Long: e.target.value }
                          }))}
                          rows={2}
                          className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059] font-light"
                        />
                      </div>
                    </div>

                    {/* PATHWAY B */}
                    <div className="bg-white border border-gray-200 p-5 rounded-none space-y-4">
                      <span className="text-[9px] font-mono font-bold text-red-700 bg-red-50 px-2.5 py-1 uppercase border border-red-155">PATHWAY B (HIGH-RISK PATH)</span>
                      
                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-mono text-gray-500 font-bold block">Immediate Turn Consequence</label>
                        <textarea
                          value={customScenario.consequences.optionB_Short}
                          onChange={(e) => setCustomScenario(prev => ({
                            ...prev,
                            consequences: { ...prev.consequences, optionB_Short: e.target.value }
                          }))}
                          rows={2}
                          className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059] font-light"
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[9px] uppercase font-mono text-gray-500 font-bold block">Defensive Stability Impact</label>
                        <textarea
                          value={customScenario.consequences.optionB_Long}
                          onChange={(e) => setCustomScenario(prev => ({
                            ...prev,
                            consequences: { ...prev.consequences, optionB_Long: e.target.value }
                          }))}
                          rows={2}
                          className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059] font-light"
                        />
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 6: REFLECTION QUESTIONS */}
              {builderStep === 6 && (
                <div className="space-y-5 animate-fade-in font-sans">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 6: ESTABLISH THE REFLECTION ARCHITECTURE</strong>
                    REYOU education relies on objective, deep, structural review. Formulate questions for boardroom presentation periods.
                  </div>

                  <div className="bg-white border border-gray-200 p-5 space-y-4 rounded-none">
                    
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Prompt 01: What happened? (Analytical Review)</label>
                      <input 
                        type="text" 
                        value={customScenario.reflection.what}
                        onChange={(e) => setCustomScenario(prev => ({
                          ...prev,
                          reflection: { ...prev.reflection, what: e.target.value }
                        }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Prompt 02: Why did it happen? (Structural Diagnosis)</label>
                      <input 
                        type="text" 
                        value={customScenario.reflection.why}
                        onChange={(e) => setCustomScenario(prev => ({
                          ...prev,
                          reflection: { ...prev.reflection, why: e.target.value }
                        }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Prompt 03: What would you change? (Decision Auditing)</label>
                      <input 
                        type="text" 
                        value={customScenario.reflection.change}
                        onChange={(e) => setCustomScenario(prev => ({
                          ...prev,
                          reflection: { ...prev.reflection, change: e.target.value }
                        }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold text-gray-700 font-mono tracking-wider">Prompt 04: What lesson was learned? (Capability Assimilation)</label>
                      <input 
                        type="text" 
                        value={customScenario.reflection.lesson}
                        onChange={(e) => setCustomScenario(prev => ({
                          ...prev,
                          reflection: { ...prev.reflection, lesson: e.target.value }
                        }))}
                        className="w-full border border-gray-300 p-2.5 text-xs rounded-none bg-white focus:outline-none focus:border-[#C5A059]"
                      />
                    </div>

                  </div>
                </div>
              )}

              {/* STEP 7: CLASSROOM DEPLOYMENT */}
              {builderStep === 7 && (
                <div className="space-y-6 animate-fade-in">
                  <div className="bg-[#F7F7F5] border-l-2 border-[#C5A059] p-4 text-xs space-y-1.5 leading-relaxed font-light">
                    <strong className="text-[#1A1A1A] font-bold block uppercase font-mono text-[9px] tracking-wider">STEP 7: LAUNCH SESSION PARAMETERS</strong>
                    Submit the scenario configuration and target specific classroom environments or cohorts. High institutional discipline.
                  </div>

                  <div className="bg-white border border-gray-200 p-6 rounded-none space-y-5 font-sans">
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono block">PILOT COHORT CHANNEL LOCKUP:</span>
                    
                    <div className="grid sm:grid-cols-3 gap-3">
                      {[
                        { id: 'Individual', label: '1. Individual Students', desc: 'Sinks configuration to all student laptops directly.' },
                        { id: 'Teams', label: '2. Multi-Role Teams', desc: 'Divides the workspace roster into 5 multi-role student teams.' },
                        { id: 'Entire Cohort', label: '3. Full Grade 12', desc: 'Simulates institutional challenge across all campus branches.' }
                      ].map((item) => {
                        const isSel = customScenario.deploymentCohort === item.id || 
                          (item.id === 'Teams' && customScenario.deploymentCohort === 'Classroom Team 01') ||
                          (item.id === 'Entire Cohort' && customScenario.deploymentCohort === 'Entire Cohort');
                        return (
                          <div
                            key={item.id}
                            onClick={() => setCustomScenario(prev => ({ ...prev, deploymentCohort: item.id as any }))}
                            className={`p-4 border cursor-pointer rounded-none transition-all flex flex-col justify-between
                              ${isSel
                                ? 'bg-slate-950 border-[#1A1A1A] text-[#C5A059]'
                                : 'bg-slate-50 border-gray-150 hover:bg-slate-100 text-brand-navy'
                              }
                            `}
                          >
                            <span className="text-xs font-bold leading-none">{item.label}</span>
                            <p className="text-[10px] mt-2 font-light text-gray-500 leading-snug">{item.desc}</p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row gap-4 justify-between items-center">
                      <div>
                        <strong className="text-xs block text-[#1A1A1A]">Ready for Institutional Dispatch?</strong>
                        <p className="text-[10px] text-gray-400 font-light mt-0.5">Launches sandbox. This locks scenario targets for the connected student terminals.</p>
                      </div>

                      <button
                        onClick={() => {
                          setDeploymentStatus('launched');
                          setTimeout(() => {
                            setDeploymentStatus('idle');
                          }, 3200);
                        }}
                        className="py-3 px-6 bg-[#C5A059] hover:bg-[#A58039] text-black hover:text-white transition-all text-xs uppercase font-mono tracking-widest font-extrabold rounded-none border-none cursor-pointer flex items-center gap-2"
                      >
                        <Zap className="w-4 h-4" /> Dispatch Active Lab
                      </button>
                    </div>

                    {deploymentStatus === 'launched' && (
                      <div className="bg-emerald-50 border border-emerald-250 p-4 text-xs text-emerald-800 flex items-center gap-2.5 animate-bounce rounded-none">
                        <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" />
                        <div>
                          <strong>DISPATCH SUCCESSFUL:</strong> Scenario locked. Mapped parameters successfully distributed to regional terminals for cohort review.
                        </div>
                      </div>
                    )}

                  </div>
                </div>
              )}

              {/* Navigation controls underneath */}
              <div className="flex justify-between items-center border-t border-gray-100 pt-6">
                <button
                  disabled={builderStep === 1}
                  onClick={() => setBuilderStep(prev => (prev - 1) as any)}
                  className={`px-4 py-2 border text-[10px] uppercase font-mono tracking-wider font-extrabold cursor-pointer rounded-none
                    ${builderStep === 1
                      ? 'bg-transparent text-gray-300 border-gray-150 cursor-not-allowed'
                      : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                    }
                  `}
                >
                  &larr; Prev Block
                </button>

                <div className="text-[10px] text-gray-400 font-mono">
                  Stage {builderStep} of 7 — {builderStep === 1 && "Configuration Outline"}
                  {builderStep === 2 && "Resource Allocation"}
                  {builderStep === 3 && "Event Config"}
                  {builderStep === 4 && "Interactive Decisions"}
                  {builderStep === 5 && "Consequence Pipelines"}
                  {builderStep === 6 && "Reflections"}
                  {builderStep === 7 && "Launch Verification"}
                </div>

                <button
                  disabled={builderStep === 7}
                  onClick={() => setBuilderStep(prev => (prev + 1) as any)}
                  className={`px-4 py-2 text-[10px] uppercase font-mono tracking-wider font-extrabold cursor-pointer rounded-none
                    ${builderStep === 7
                      ? 'bg-transparent text-gray-300 border-gray-150 cursor-not-allowed'
                      : 'bg-[#1A1A1A] text-white border-none hover:bg-slate-800'
                    }
                  `}
                >
                  Next Block &rarr;
                </button>
              </div>

            </div>

            {/* RIGHT COLUMN: Real-time dynamic Blueprint Summary */}
            <div className="lg:col-span-4 bg-[#FBFBFA] border border-[#E5E5E0] p-6 rounded-none relative text-[#1A1A1A]">
              <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C5A059]"></div>
              
              <div className="border-b border-gray-200 pb-3 mb-4 flex justify-between items-center">
                <div>
                  <span className="text-[8px] uppercase tracking-widest text-[#A58039] font-mono block">ACTIVE MANIFEST CARD</span>
                  <h4 className="font-serif text-xs font-bold text-slate-900 uppercase">REYOU_SIM_BLUEPRINT</h4>
                </div>
                <Layers className="w-4 h-4 text-[#A58039]" />
              </div>

              {/* Live Preview Elements */}
              <div className="space-y-4 text-xs font-sans">
                
                <div className="space-y-1">
                  <span className="text-[9px] text-[#A58039] uppercase font-mono block">UNIT SCENARIO:</span>
                  <strong className="text-sm font-semibold text-slate-800 leading-tight block">{customScenario.name}</strong>
                  <span className="bg-[#1A1A1A] text-[#C5A059] text-[8px] font-mono px-2 py-0.5 mt-1 inline-block uppercase font-bold tracking-wider rounded-none">
                    {customScenario.theme} Theme Mapped
                  </span>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-gray-200">
                  <span className="text-[9px] text-[#A58039] uppercase font-mono block">RESOURCES POOL:</span>
                  <div className="grid grid-cols-2 gap-2 text-[11px] font-mono leading-none">
                    <div>
                      <span className="text-gray-400 block text-[9px]">INCOME (MO:)</span>
                      <strong className="text-slate-700">₹{customScenario.resources.monthlyIncome.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[9px]">LIQUID RESERVE:</span>
                      <strong className="text-slate-700">₹{customScenario.resources.savings.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px]">WEALTH POOL:</span>
                      <strong className="text-slate-700">₹{customScenario.resources.capital.toLocaleString()}</strong>
                    </div>
                    <div>
                      <span className="text-gray-400 block text-[10px]">TERM COVERAGE:</span>
                      <strong className="text-slate-700">₹{customScenario.resources.insurance.toLocaleString()}</strong>
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-gray-200">
                  <span className="text-[9px] text-[#A58039] uppercase font-mono block">ACTIVE SHOCKS CONFIGURED:</span>
                  <div className="flex flex-wrap gap-1">
                    {Object.entries(customScenario.events)
                      .filter(([_, active]) => active)
                      .map(([key]) => (
                        <span key={key} className="bg-red-50 text-red-700 text-[8px] font-mono px-2 py-0.5 border border-red-150 uppercase font-bold">
                          {key === 'medical' && "Hospital Copay"}
                          {key === 'jobLoss' && "Income Halt"}
                          {key === 'inflation' && "Rent Spike"}
                          {key === 'marketCrash' && "Equities Drop"}
                          {key === 'fraud' && "Algorithmic scam"}
                          {key === 'boom' && "Mutual Growth"}
                        </span>
                      ))}
                    {Object.values(customScenario.events).every(v => !v) && (
                      <span className="text-gray-400 text-[10px] italic">No active event shocks configured.</span>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-gray-200 font-light">
                  <span className="text-[9px] text-[#A58039] uppercase font-mono block">STUDENTS LEDGER STANCE:</span>
                  <div className="bg-white p-2.5 border border-gray-150 font-mono text-[9px] leading-relaxed text-gray-500">
                    <strong className="text-slate-700 font-bold block">{customScenario.decisionPoints[0].prompt}</strong>
                    <div className="mt-1 flex gap-2">
                      <span className="text-emerald-700">A: {customScenario.decisionPoints[0].optionA}</span>
                      <span className="text-red-700">B: {customScenario.decisionPoints[0].optionB}</span>
                    </div>
                  </div>
                </div>

                {/* Print / JSON download */}
                <div className="pt-4 border-t border-gray-200 space-y-2">
                  <button
                    onClick={() => {
                      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(customScenario, null, 2));
                      const downloadAnchor = document.createElement('a');
                      downloadAnchor.setAttribute("href", dataStr);
                      downloadAnchor.setAttribute("download", `reyou_custom_sim_${customScenario.theme.toLowerCase().replace(/ /g, '_')}.json`);
                      document.body.appendChild(downloadAnchor);
                      downloadAnchor.click();
                      downloadAnchor.remove();
                    }}
                    className="w-full py-2 bg-[#1A1A1A] hover:bg-slate-800 text-white text-[9px] font-mono uppercase tracking-widest font-extrabold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                  >
                    <FileJson className="w-3.5 h-3.5 text-[#C5A059]" /> Export Blueprint JSON
                  </button>
                  <p className="text-[9px] text-gray-400 text-center font-light leading-snug">Download the structured simulation configuration card for regional physical binders.</p>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

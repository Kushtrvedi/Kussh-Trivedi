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
  Briefcase,
  Users,
  Building,
  Clock,
  CheckCircle,
  TrendingUp,
  Landmark,
  ChevronLeft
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
  const [activeTab, setActiveTab] = useState<'partnerships' | 'previews' | 'builder'>('partnerships');
  
  // PARTNERSHIP ONBOARDING STATES
  const [partnerStep, setPartnerStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedSchoolProfile, setSelectedSchoolProfile] = useState<'international' | 'cbse_elite' | 'progressive_state'>('cbse_elite');
  const [partnerPilotSize, setPartnerPilotSize] = useState<number>(150);
  const [partnerFormSubmitted, setPartnerFormSubmitted] = useState<boolean>(false);
  const [partnerForm, setPartnerForm] = useState({
    name: '',
    email: '',
    schoolName: '',
    role: 'Principal',
    message: ''
  });

  // PREVIEW STATES
  const [activePreviewBlock, setActivePreviewBlock] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [previewLoopStep, setPreviewLoopStep] = useState<0 | 1 | 2 | 3 | 4 | 5>(0); // 0: Experience, 1: Discussion, 2: Decision, 3: Consequence, 4: Reflection, 5: Confidence
  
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
        <div className="flex border border-[#E5E5E0] p-1 bg-[#FBFBFA] flex-wrap gap-1">
          <button
            onClick={() => setActiveTab('partnerships')}
            className={`px-4 py-2 text-[10px] uppercase tracking-wider font-bold transition-all border-none cursor-pointer rounded-none
              ${activeTab === 'partnerships'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-transparent text-gray-600 hover:text-black hover:bg-gray-100/50'
              }
            `}
          >
            1. School Partnerships Onboarding
          </button>
          <button
            onClick={() => setActiveTab('previews')}
            className={`px-4 py-2 text-[10px] uppercase tracking-wider font-bold transition-all border-none cursor-pointer rounded-none
              ${activeTab === 'previews'
                ? 'bg-[#1A1A1A] text-white'
                : 'bg-transparent text-gray-600 hover:text-black hover:bg-gray-100/50'
              }
            `}
          >
            2. Simulation Previews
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
            3. Scenario Authoring Lab
          </button>
        </div>
      </div>

      {activeTab === 'partnerships' && (
        <div className="bg-white border border-[#E5E5E0] p-6 md:p-10 rounded-none shadow-xs space-y-8 animate-fade-in text-[#1A1A1A]">
          {/* Partnership Progress Stepper */}
          <div className="border-b border-gray-100 pb-6">
            <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-mono font-bold block mb-2">School Partnership Journey</span>
            <div className="flex justify-between items-center max-w-2xl mx-auto flex-wrap gap-4">
              {[
                { step: 1, label: "Value Proposition" },
                { step: 2, label: "Institutional Benefits" },
                { step: 3, label: "Program Timeline" },
                { step: 4, label: "Request Conversation" }
              ].map((item) => (
                <button
                  key={item.step}
                  onClick={() => setPartnerStep(item.step as any)}
                  className="flex items-center space-x-2 text-left focus:outline-none bg-transparent border-none cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-mono transition-all
                    ${partnerStep === item.step 
                      ? 'bg-[#1A1A1A] text-white ring-2 ring-[#C5A059]/30 border border-[#C5A059]' 
                      : partnerStep > item.step 
                        ? 'bg-[#C5A059] text-white' 
                        : 'border border-[#E5E5E0] text-gray-400 bg-white'
                    }
                  `}>
                    0{item.step}
                  </div>
                  <div className="hidden md:block">
                    <span className={`text-[10px] font-bold uppercase tracking-wider block leading-none
                      ${partnerStep === item.step ? 'text-[#1A1A1A]' : 'text-gray-400'}
                    `}>{item.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* STEP 1: VALUE PROPOSITION */}
          {partnerStep === 1 && (
            <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] bg-[#F7F7F5] px-3 py-1 border border-[#E5E5E0]">PEDAGOGICAL REALITY CHECK</span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mt-2">
                  Bridging the Abstract Competency Gap
                </h2>
                <p className="text-sm text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
                  Traditional classrooms prepare students to write exams. REYOU prepares them to navigate high-stakes, real-world financial consequences securely.
                </p>
              </div>

              {/* Side-by-Side Comparison */}
              <div className="grid md:grid-cols-2 gap-6 mt-8">
                {/* The Traditional Approach */}
                <div className="border border-red-100 p-6 bg-red-50/20 rounded-none relative">
                  <div className="absolute top-0 right-0 bg-red-600 text-white text-[8px] font-mono uppercase tracking-widest font-bold px-3 py-0.5">
                    Traditional Classroom
                  </div>
                  <h3 className="font-serif text-lg font-bold text-red-900 mb-4">Rote Theories</h3>
                  <ul className="space-y-3.5 text-xs text-gray-600 leading-relaxed font-light">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold mt-0.5">&times;</span>
                      <span>Passive lecturing on dry accounting equations and textbook formulas.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold mt-0.5">&times;</span>
                      <span>Zero immediate exposure to consequence feedback loops or stress situations.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500 font-bold mt-0.5">&times;</span>
                      <span>Graded exclusively on static quiz sheets, leaving core behaviors untested.</span>
                    </li>
                  </ul>
                </div>

                {/* The REYOU Experiential Archetype */}
                <div className="border border-[#C5A059] p-6 bg-[#FCFCFB] rounded-none relative">
                  <div className="absolute top-0 right-0 bg-[#C5A059] text-white text-[8px] font-mono uppercase tracking-widest font-bold px-3 py-0.5">
                    REYOU Active Framework
                  </div>
                  <h3 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4">Simulated Reality</h3>
                  <ul className="space-y-3.5 text-xs text-gray-700 leading-relaxed font-light">
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold mt-0.5 font-mono">&#10003;</span>
                      <span>Active team allocation blocks with variable salary structures.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold mt-0.5 font-mono">&#10003;</span>
                      <span>Dynamic, SEBI-mapped forensic tests with live investment shocks.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-emerald-500 font-bold mt-0.5 font-mono">&#10003;</span>
                      <span>Collaborative boardroom defense rounds, proving capability to classroom peers.</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Cognitive engagement metrics chart */}
              <div className="border border-[#E5E5E0] p-6 bg-[#FBFBFA]">
                <h4 className="font-serif text-[11px] uppercase tracking-wider text-[#1A1A1A] font-bold mb-4">
                  EVIDENCE-BASED ENGAGEMENT CURVE (REYOU VS. LECTURES)
                </h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-[10px] font-bold mb-1">
                      <span>REYOU Simulation Interaction Retention</span>
                      <span className="text-[#C5A059]">94% Retention (Continuous Active Recall)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5">
                      <div className="bg-[#C5A059] h-2.5 w-[94%]" />
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-[10px] font-bold mb-1">
                      <span>Standard Paper-Based Financial Quiz</span>
                      <span className="text-gray-400">41% Retention (Fast After-Exam Deceleration)</span>
                    </div>
                    <div className="w-full bg-gray-100 h-2.5">
                      <div className="bg-gray-400 h-2.5 w-[41%]" />
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <button
                  onClick={() => setPartnerStep(2)}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold font-mono inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all cursor-pointer rounded-none"
                >
                  Configure Institutional Benefits <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: BENEFITS & COHORT ESTIMATOR */}
          {partnerStep === 2 && (
            <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] bg-[#F7F7F5] px-3 py-1 border border-[#E5E5E0]">ADMINISTRATIVE HARMONY</span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mt-2">
                  Value Pillars for School Administrators
                </h2>
                <p className="text-sm text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
                  We handle the logistical load so your faculty can focus completely on guiding student leadership breakthroughs.
                </p>
              </div>

              {/* Three Pillars Grid */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="border border-[#E5E5E0] p-5 space-y-2 bg-[#FCFCFB]">
                  <Building className="w-6 h-6 text-[#C5A059]" />
                  <h4 className="font-serif text-sm font-bold">Zero Prep Burden</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                    Every kit arrives pre-configured. Certified facilitators deploy, moderate, and compile full reports.
                  </p>
                </div>
                <div className="border border-[#E5E5E0] p-5 space-y-2 bg-[#FCFCFB]">
                  <Award className="w-6 h-6 text-[#C5A059]" />
                  <h4 className="font-serif text-sm font-bold">Rigorous Transcripting</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                    Each participant receives a verifiable Certificate of Capability mapped directly to OECD financial units.
                  </p>
                </div>
                <div className="border border-[#E5E5E0] p-5 space-y-2 bg-[#FCFCFB]">
                  <Users className="w-6 h-6 text-[#C5A059]" />
                  <h4 className="font-serif text-sm font-bold">Parent Portal Reports</h4>
                  <p className="text-[11px] text-gray-500 leading-relaxed font-light">
                    Parents receive weekly visual progress profiles outlining student risk choices, bringing high institutional trust.
                  </p>
                </div>
              </div>

              {/* INTERACTIVE DEMOGRAPHICS ESTIMATOR */}
              <div className="border border-[#E5E5E0] p-6 md:p-8 bg-[#FBFBFA] space-y-6">
                <div>
                  <span className="text-[8px] font-mono text-[#A58039] uppercase tracking-wider font-bold block mb-1">INTERACTIVE IMPACT CALCULATOR</span>
                  <h3 className="font-serif text-base font-bold text-[#1A1A1A]">Estimate Cohort Integration Results</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-4">
                    {/* School Template Selector */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] uppercase font-bold tracking-wider text-gray-600 block">Select Institutional Profile:</label>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: 'cbse_elite', label: 'CBSE Elite' },
                          { id: 'international', label: 'IB / CIE' },
                          { id: 'progressive_state', label: 'Progressive' }
                        ].map((opt) => (
                          <button
                            key={opt.id}
                            onClick={() => setSelectedSchoolProfile(opt.id as any)}
                            className={`px-2 py-2 text-[9.5px] uppercase tracking-wider font-bold transition-all border cursor-pointer rounded-none text-center
                              ${selectedSchoolProfile === opt.id 
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                                : 'bg-white border-[#E5E5E0] text-gray-500 hover:bg-gray-50'
                              }
                            `}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Pilot Student Slider */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[10px] uppercase font-bold tracking-wider text-gray-600">
                        <span>Cohort Target Student Size:</span>
                        <span className="text-[#C5A059] font-mono">{partnerPilotSize} Students</span>
                      </div>
                      <input
                        type="range"
                        min="50"
                        max="800"
                        step="10"
                        value={partnerPilotSize}
                        onChange={(e) => setPartnerPilotSize(parseInt(e.target.value))}
                        className="w-full accent-[#C5A059] h-1.5 bg-gray-200 rounded-none cursor-pointer"
                      />
                    </div>
                  </div>

                  {/* Estimated output highlights */}
                  <div className="bg-[#1A1A1A] text-white p-6 border-l-3 border-[#C5A059] grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">REYOU LAB MODULES</span>
                      <strong className="text-xl font-serif font-bold text-white block">6 Blocks</strong>
                      <span className="text-[9px] text-gray-400">Step-by-step integrated program</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">CONFIDENCE TRANSCRIPTS</span>
                      <strong className="text-xl font-serif font-bold text-[#C5A059] block">{partnerPilotSize} Packs</strong>
                      <span className="text-[9px] text-gray-400">Verifiable credentials issued</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">TOTAL TRIAL CAPACITY</span>
                      <strong className="text-xl font-serif font-bold text-white block">{(partnerPilotSize * 1.5).toFixed(0)} Students</strong>
                      <span className="text-[9px] text-gray-400">Classroom defense rounds limit</span>
                    </div>
                    <div>
                      <span className="text-[8px] font-mono text-[#C5A059] uppercase block tracking-wider font-bold">PARENT REACH</span>
                      <strong className="text-xl font-serif font-bold text-[#C5A059] block">{partnerPilotSize * 2} Portfolios</strong>
                      <span className="text-[9px] text-gray-400">Direct active transparent reviews</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setPartnerStep(1)}
                  className="px-5 py-2.5 border border-[#E5E5E0] text-[10px] uppercase font-bold tracking-wider hover:bg-gray-50 transition-all font-mono rounded-none"
                >
                  &larr; Back
                </button>
                <button
                  onClick={() => setPartnerStep(3)}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold font-mono inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all cursor-pointer rounded-none"
                >
                  Review Program Roadmap <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: PROGRAM TIMELINE CONTAINER */}
          {partnerStep === 3 && (
            <div className="space-y-6 animate-fade-in max-w-4xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] bg-[#F7F7F5] px-3 py-1 border border-[#E5E5E0]">4-WEEK TIMELINE DEPLOYMENT</span>
                <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-neutral-900 mt-2">
                  Bespoke Interactive Integration Schedule
                </h2>
                <p className="text-sm text-gray-500 max-w-xl mx-auto font-light leading-relaxed">
                  How standard REYOU pilot packages unfold gracefully across a standard calendar season without class disruption.
                </p>
              </div>

              {/* Vertical Timeline list */}
              <div className="space-y-4">
                {[
                  {
                    week: "WEEK 1",
                    title: "Classroom Launch & Boardroom setup",
                    desc: "Student cohorts are broken down into active board segments of 5 members. Facilitator Rahul deploys initial accounts and begins salary allocation simulation cycles.",
                    badge: "120 Min Session"
                  },
                  {
                    week: "WEEK 2",
                    title: "Income Realities & Healthcare Shocks",
                    desc: "Deep-dives into discretionary budgets, emergency buffer isolation (First Salary and Life Happens simulations), creating defensive cash buffers.",
                    badge: "150 Min Session"
                  },
                  {
                    week: "WEEK 3",
                    title: "Scam Audit Labs & Portfolio Setup",
                    desc: "Uncovering online financial traps under SEBI templates and designing long-term compound systems with ₹10,00,000 mock cash assets.",
                    badge: "150 Min Session"
                  },
                  {
                    week: "WEEK 4",
                    title: "Boardroom Defence & Verified Graduation",
                    desc: "Investment defense panels deliver their strategic rationales directly in front of school principals. Verifiable certificates issued to digital wallets.",
                    badge: "120 Min Graduation"
                  }
                ].map((timeline, idx) => (
                  <div key={timeline.week} className="border border-[#E5E5E0] p-5 bg-[#FCFCFB] flex gap-4 md:gap-6 items-start">
                    <div className="text-left font-mono shrink-0">
                      <span className="text-[10px] uppercase font-bold text-[#A58039] block leading-none">{timeline.week}</span>
                      <span className="text-[9px] bg-[#F7F7F5] border border-gray-150 px-2 py-0.5 rounded-none font-bold text-gray-400 block mt-2 text-center">Step 0{idx + 1}</span>
                    </div>
                    <div className="space-y-1.5 flex-1">
                      <div className="flex justify-between items-start gap-4">
                        <h4 className="font-serif text-sm font-bold text-[#1A1A1A]">{timeline.title}</h4>
                        <span className="bg-[#1A1A1A] text-white text-[9px] font-mono uppercase px-2 tracking-wider py-0.5">{timeline.badge}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-relaxed font-light">{timeline.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setPartnerStep(2)}
                  className="px-5 py-2.5 border border-[#E5E5E0] text-[10px] uppercase font-bold tracking-wider hover:bg-gray-50 transition-all font-mono rounded-none"
                >
                  &larr; Back
                </button>
                <button
                  onClick={() => setPartnerStep(4)}
                  className="px-6 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-widest font-bold font-mono inline-flex items-center gap-2 hover:bg-[#C5A059] transition-all cursor-pointer rounded-none"
                >
                  Initiate Conversation <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: CONTACT FORM CULMINATION */}
          {partnerStep === 4 && (
            <div className="space-y-6 animate-fade-in max-w-2xl mx-auto">
              <div className="text-center space-y-2">
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] bg-[#F7F7F5] px-3 py-1 border border-[#E5E5E0]">CONVERSATION INITIATION</span>
                <h2 className="font-serif text-2xl font-bold tracking-tight text-neutral-900 mt-2">
                  Request Partner Dialogue
                </h2>
                <p className="text-xs text-gray-500 max-w-md mx-auto font-light leading-relaxed">
                  Join continuous-learning institutions across Asia. Complete the inquiry blueprint below and our leadership facilitator will arrange a custom preview session.
                </p>
              </div>

              {partnerFormSubmitted ? (
                <div className="border border-emerald-200 bg-emerald-50/20 p-8 text-center space-y-4 animate-fade-in">
                  <CheckCircle className="w-12 h-12 text-emerald-600 mx-auto" />
                  <h4 className="font-serif text-lg font-bold text-emerald-990">Conversation Scheduled Successfully</h4>
                  <p className="text-[11px] text-gray-600 max-w-sm mx-auto font-light leading-relaxed">
                    Thank you, <strong>{partnerForm.name}</strong>. Our campus relationships facilitator will contact you at <strong>{partnerForm.email}</strong> within 12 business hours to share tailored trial keys for <strong>{partnerForm.schoolName}</strong>. 
                  </p>
                  <button
                    onClick={() => {
                      setPartnerFormSubmitted(false);
                      setPartnerForm({ name: '', email: '', schoolName: '', role: 'Principal', message: '' });
                      setPartnerStep(1);
                    }}
                    className="px-4 py-2 border border-emerald-300 bg-white text-[9.5px] uppercase font-bold text-emerald-800 transition-all cursor-pointer"
                  >
                    Configure Another Cohort Inquiry
                  </button>
                </div>
              ) : (
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (partnerForm.name && partnerForm.email && partnerForm.schoolName) {
                      setPartnerFormSubmitted(true);
                    }
                  }}
                  className="space-y-4 border border-[#E5E5E0] p-6 md:p-8 bg-[#FCFCFB]"
                >
                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label className="text-[9.5px] uppercase font-bold tracking-wider text-gray-600 block">Contact Full Name:</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Dr. Ananya Sen"
                        value={partnerForm.name}
                        onChange={(e) => setPartnerForm(prev => ({ ...prev, name: e.target.value }))}
                        className="w-full text-xs p-3 border border-[#E5E5E0] bg-white text-gray-750 focus:outline-none focus:border-[#C5A059] rounded-none font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label className="text-[9.5px] uppercase font-bold tracking-wider text-gray-600 block">Institutional Email:</label>
                      <input
                        type="email"
                        required
                        placeholder="ananya.sen@school.edu.in"
                        value={partnerForm.email}
                        onChange={(e) => setPartnerForm(prev => ({ ...prev, email: e.target.value }))}
                        className="w-full text-xs p-3 border border-[#E5E5E0] bg-white text-gray-750 focus:outline-none focus:border-[#C5A059] rounded-none font-sans"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* School Name */}
                    <div className="space-y-1.5">
                      <label className="text-[9.5px] uppercase font-bold tracking-wider text-gray-600 block">Institution Name:</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g., Springdales Public School"
                        value={partnerForm.schoolName}
                        onChange={(e) => setPartnerForm(prev => ({ ...prev, schoolName: e.target.value }))}
                        className="w-full text-xs p-3 border border-[#E5E5E0] bg-white text-gray-750 focus:outline-none focus:border-[#C5A059] rounded-none"
                      />
                    </div>

                    {/* Role */}
                    <div className="space-y-1.5">
                      <label className="text-[9.5px] uppercase font-bold tracking-wider text-gray-600 block">Academic Role / Specialty:</label>
                      <select
                        value={partnerForm.role}
                        onChange={(e) => setPartnerForm(prev => ({ ...prev, role: e.target.value }))}
                        className="w-full text-xs p-3 border border-[#E5E5E0] bg-white text-gray-750 focus:outline-none focus:border-[#C5A059] rounded-none cursor-pointer"
                      >
                        <option value="Principal">School Principal / Director</option>
                        <option value="Director">Trustee / Founder</option>
                        <option value="Facilitator">Head of Commerce & Economics</option>
                        <option value="Coordinator">Life Skills Coordinator</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label className="text-[9.5px] uppercase font-bold tracking-wider text-gray-600 block">Target Cohort Scale and Message:</label>
                    <textarea
                      rows={3}
                      placeholder="e.g., We plan to pilot this for 150 Grade-11 students starting late August. Please arrange custom trial dashboard tokens."
                      value={partnerForm.message}
                      onChange={(e) => setPartnerForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full text-xs p-3 border border-[#E5E5E0] bg-white text-gray-750 focus:outline-none focus:border-[#C5A059] rounded-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full py-4 bg-[#C5A059] hover:bg-[#A58039] text-white text-[11px] font-bold uppercase tracking-widest font-mono transition-all cursor-pointer rounded-none block text-center"
                    >
                      Submit Conversation Request &rarr;
                    </button>
                  </div>
                </form>
              )}

              <div className="flex justify-between pt-4">
                <button
                  onClick={() => setPartnerStep(3)}
                  className="px-5 py-2.5 border border-[#E5E5E0] text-[10px] uppercase font-bold tracking-wider hover:bg-gray-50 transition-all font-mono rounded-none"
                >
                  &larr; Back
                </button>
              </div>
            </div>
          )}

        </div>
      )}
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

          {/* RIGHT: Selected Preview Presentation Compartment - 6-Stage Active Loop Stepper */}
          <div className="lg:col-span-8 bg-white border border-[#E5E5E0] p-6 md:p-8 rounded-none shadow-xs space-y-6 relative flex flex-col justify-between min-h-[550px]">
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

                        {/* ACTIVE PREVIEW LOOP MAP */}
            <div className="space-y-6 animate-fade-in flex flex-col justify-between min-h-[480px]">
              <div className="space-y-6">
                {/* Loop Stepper Timeline Progress Map */}
                <div className="grid grid-cols-6 gap-1 md:gap-2 items-center text-center py-2 border-b border-gray-50">
                  {['Experience', 'Discussion', 'Decision', 'Consequence', 'Reflection', 'Confidence'].map((label, idx) => {
                    const isPast = previewLoopStep > idx;
                    const isCurrent = previewLoopStep === idx;
                    return (
                      <div key={label} className="flex flex-col items-center">
                        <div className={`w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center text-[10px] font-bold font-mono transition-all duration-300
                          ${isPast ? 'bg-[#C5A059] text-white font-bold' : ''}
                          ${isCurrent ? 'bg-[#1A1A1A] text-white border border-[#C5A059] ring-2 ring-[#C5A059]/30 font-bold' : ''}
                          ${!isPast && !isCurrent ? 'border border-[#E5E5E0] text-gray-300' : ''}
                        `}>
                          {idx + 1}
                        </div>
                        <span className={`text-[8px] uppercase tracking-wider mt-1 hidden sm:inline font-mono font-bold
                          ${isCurrent ? 'text-[#C5A059]' : 'text-gray-400'}
                        `}>
                          {label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* ACTIVE LOOP CONTENT RENDERING */}
                <div className="space-y-4 min-h-[220px]">
                  {/* STAGE 0: EXPERIENCE (Narrative Trigger) */}
                  {previewLoopStep === 0 && (
                    <div className="space-y-4 animate-fade-in">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono font-bold block">1. Immediate Real-World Experience Scenario</span>
                      <div className="bg-[#FCFCFB] p-5 border-l-3 border-[#C5A059] space-y-3">
                        <p className="text-xs text-gray-700 leading-relaxed font-light italic">
                          {activePreviewBlock === 1 && "You have received your first corporate salary of ₹55,000 monthly take-home. Your teammates must allocate basic rent, food grids, social allowances, and cash cushions."}
                          {activePreviewBlock === 2 && "Three months after establishing your budget, a sudden emergency healthcare expense strikes your family ledger. Bills total ₹35,055 with immediate settlement required."}
                          {activePreviewBlock === 3 && "An online VIP crypto-arbitrage agent guarantees 'guaranteed 3.5% daily yields on capital allocations under fully anonymized security channels'."}
                          {activePreviewBlock === 4 && "Your student board manages raw mock capital of ₹10,00,000 during custom high-volatility inflation and rate hike announcements."}
                          {activePreviewBlock === 5 && "Perform a deep corporate audit stance of KwikHeal Logistics vs EcoGrid Tech Solutions, comparing current burn runways and operating flow trends."}
                        </p>
                        <div className="text-[10px] font-mono text-gray-450 uppercase tracking-widest pt-2 border-t border-gray-100 flex justify-between">
                          <span>CONTEXT: METRO MUMBAI ENVIRONMENT</span>
                          <span>SHOCK INTENSITY: LEVEL 0{activePreviewBlock}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STAGE 1: DISCUSSION (Guided dialogues Dialogue Panel) */}
                  {previewLoopStep === 1 && (
                    <div className="space-y-4 animate-fade-in">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono font-bold block">2. Guided Debate & Role Discussion</span>
                      <div className="space-y-3.5 flex flex-col">
                        {activePreviewBlock === 1 && (
                          <>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-[#1A1A1A] space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-[#A58039] block">Lead Allocator (Pratham, 21):</strong>
                              <p className="text-xs text-gray-650 font-light">"Our first salary represents our career entry. We should allocate ₹28,000 to a premium Bandra shared flat so our professional network remains elite."</p>
                            </div>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-gray-300 space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-gray-500 block">Risk Officer (Ananya, 22):</strong>
                              <p className="text-xs text-gray-650 font-light">"Wait! Spending over 50% of take-home on fixed rent leaves zero margins for cash buffers or transport emergencies. This is structural debt-trap vulnerability."</p>
                            </div>
                          </>
                        )}
                        {activePreviewBlock === 2 && (
                          <>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-[#1A1A1A] space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-[#A58039] block">Facilitator (Rahul):</strong>
                              <p className="text-xs text-gray-650 font-light">"In our simulation engine, debt does not operate in a vacuum. Unsecured finance triggers aggressive compounding that locks future margins."</p>
                            </div>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-gray-300 space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-gray-500 block">Finance Officer (Karan, 21):</strong>
                              <p className="text-xs text-gray-650 font-light">"Do we sell our compounding mutual fund positions to clear the hospital expense, or does a dedicated liquid offset cushion our investments?"</p>
                            </div>
                          </>
                        )}
                        {activePreviewBlock === 3 && (
                          <>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-[#1A1A1A] space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-[#A58039] block">Classroom Optimist:</strong>
                              <p className="text-xs text-gray-650 font-light">"Others are posting active payout screenshots on Telegram communities daily! We can initiate with just ₹5,000 and pull out our capital early."</p>
                            </div>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-gray-300 space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-gray-500 block">Audit Lead (Shreya, 22):</strong>
                              <p className="text-xs text-gray-650 font-light">"Guaranteed returns defy basic financial formulas. Under SEBI criteria, look at the anonymity of the founders and lack of registered corporate licenses."</p>
                            </div>
                          </>
                        )}
                        {activePreviewBlock === 4 && (
                          <>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-[#1A1A1A] space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-[#A58039] block">Growth Lead:</strong>
                              <p className="text-xs text-gray-650 font-light">"Stocks are in a strong expansion phase! Let's allocate 80% to technology equities. Broad diversification only dilutes returns during clean runs."</p>
                            </div>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-gray-300 space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-gray-500 block">Defensive Auditor:</strong>
                              <p className="text-xs text-gray-655 font-light">"But a single sector correction will trigger massive drawdowns. We need physical hedge classes like sovereign gold to shield our principal."</p>
                            </div>
                          </>
                        )}
                        {activePreviewBlock === 5 && (
                          <>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-[#1A1A1A] space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-[#A58039] block">Corporate Presenter:</strong>
                              <p className="text-xs text-gray-650 font-light">"KwikHeal is growing revenues at 112%, but operating burn stands at ₹6,00,000 monthly. EcoGrid delivers lower growth but retains robust self-sustaining profit reserves."</p>
                            </div>
                            <div className="bg-slate-50 p-3.5 border border-l-2 border-gray-300 space-y-1">
                              <strong className="text-[10px] uppercase font-mono text-gray-500 block">Board Auditor:</strong>
                              <p className="text-xs text-gray-650 font-light">"If market liquidity shrinks, cash-combustion companies will face immediate valuation cuts or dilutive refinancing rounds."</p>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  {/* STAGE 2: DECISION (Select binding paths) */}
                  {previewLoopStep === 2 && (
                    <div className="space-y-4 animate-fade-in font-sans">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono font-bold block">3. Commit your Tactical Simulation Decision</span>
                      
                      {/* Render specific simulation choices */}
                      {activePreviewBlock === 1 && (
                        <div className="grid sm:grid-cols-2 gap-3 pb-3">
                          {[
                            { id: 'reserve', label: "Balanced Buffer Path", desc: "Spend Rent ₹16,000; Reserve Cushion ₹15,000. Balance safety and room comfort." },
                            { id: 'spend', label: "High Rent / Present Bias", desc: "Spend Luxury Rent ₹28,000; Reserve Cushion ₹2,000. Prioritize instant comfort." }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => setP1Allocation(opt.id as any)}
                              className={`p-4 border text-left rounded-none cursor-pointer transition-all flex flex-col justify-between h-28
                                ${p1Allocation === opt.id 
                                  ? 'bg-slate-50 border-[#1A1A1A] ring-1 ring-[#1A1A1A]' 
                                  : 'bg-white border-gray-200 hover:bg-[#FBFBFA]'
                                }
                              `}
                            >
                              <span className="font-bold text-xs text-[#1A1A1A]">{opt.label}</span>
                              <p className="text-[10px] text-gray-500 mt-1 font-light leading-snug">{opt.desc}</p>
                            </button>
                          ))}
                        </div>
                      )}

                      {activePreviewBlock === 2 && (
                        <div className="grid sm:grid-cols-2 gap-3 pb-3">
                          {[
                            { id: 'available', label: "Liquid Buffer Settlement", desc: "Settle healthcare co-payment directly from pre-funded ₹40,050 emergency cache." },
                            { id: 'missing', label: "Overdraft Personal Loan", desc: "Rely on short-term unsecured card lines at 2.5% monthly compound fee." }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => setP2EmergencyMode(opt.id as any)}
                              className={`p-4 border text-left rounded-none cursor-pointer transition-all flex flex-col justify-between h-28
                                ${p2EmergencyMode === opt.id 
                                  ? 'bg-slate-50 border-[#1A1A1A] ring-1 ring-[#1A1A1A]' 
                                  : 'bg-white border-gray-200 hover:bg-[#FBFBFA]'
                                }
                              `}
                            >
                              <span className="font-bold text-xs text-[#1A1A1A]">{opt.label}</span>
                              <p className="text-[10px] text-gray-500 mt-1 font-light leading-snug">{opt.desc}</p>
                            </button>
                          ))}
                        </div>
                      )}

                      {activePreviewBlock === 3 && (
                        <div className="space-y-3 pb-3 font-sans">
                          <label className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Expose fraud flags to activate pathway:</label>
                          <div className="grid sm:grid-cols-2 gap-3">
                            {[
                              { key: 'flag1', label: "Guaranteed 3.5% Daily Yield", desc: "Audit: High-frequency compounding claims of guaranteed payouts are structurally impossible." },
                              { key: 'flag2', label: "Anonymized Deposit Addresses", desc: "Audit: Non-traceable routing bypasses certified banking rails and regulatory logs." }
                            ].map((flag) => {
                              const isClicked = p3ClickedFlags[flag.key];
                              return (
                                <button
                                  key={flag.key}
                                  onClick={() => setP3ClickedFlags(prev => ({ ...prev, [flag.key]: !prev[flag.key] }))}
                                  className={`p-3 border text-left transition-all cursor-pointer rounded-none flex items-start gap-2.5 h-24
                                    ${isClicked 
                                      ? 'bg-red-50 border-red-400 text-red-900 ring-1 ring-red-400 font-bold' 
                                      : 'bg-white border-gray-200 hover:bg-gray-50'
                                    }
                                  `}
                                >
                                  <ShieldAlert className={`w-4 h-4 shrink-0 mt-0.5 ${isClicked ? 'text-red-655' : 'text-gray-400'}`} />
                                  <div>
                                    <span className="font-bold text-[11px] block">{flag.label}</span>
                                    <span className="text-[9.5px] opacity-80 block lg:line-clamp-2 mt-0.5 leading-snug font-light">{flag.desc}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {activePreviewBlock === 4 && (
                        <div className="space-y-4 pb-3 font-sans">
                          <div className="grid grid-cols-2 gap-4 bg-gray-50 p-4 border border-[#E5E5E0]">
                            <div>
                              <label className="text-[9px] uppercase font-bold text-gray-500">Asset Class Allocation Split:</label>
                              <div className="grid grid-cols-4 gap-1.5 items-center mt-2">
                                {['reserve', 'gold', 'funds', 'stocks'].map((key) => {
                                  const labels: Record<string, string> = { reserve: 'Cash', gold: 'Gold', funds: 'Index', stocks: 'Equities' };
                                  return (
                                    <div key={key} className="text-center">
                                      <span className="text-[8px] font-mono block uppercase text-gray-400 font-semibold">{labels[key]}</span>
                                      <input
                                        type="number"
                                        min="10"
                                        max="80"
                                        step="5"
                                        value={p4AllocValues[key as keyof typeof p4AllocValues] || 25}
                                        onChange={(e) => handleP4ValueChange(key as any, parseInt(e.target.value) || 20)}
                                        className="w-full text-center border text-[11px] py-1 border-gray-300 font-mono focus:outline-none focus:border-[#C5A059]"
                                      />
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                            <div className="flex flex-col justify-center items-center bg-[#1A1A1A] text-white p-3">
                              <span className="text-[9px] font-mono text-[#C5A059] uppercase tracking-wider font-bold">TOTAL CAPITAL</span>
                              <strong className="text-base font-serif font-bold text-white tracking-wider">₹10,00,000</strong>
                              <span className="text-[8px] text-gray-400">Standard portfolio split applied</span>
                            </div>
                          </div>
                        </div>
                      )}

                      {activePreviewBlock === 5 && (
                        <div className="grid grid-cols-3 gap-3 pb-3">
                          {[
                            { id: 'invest', label: "INVEST", desc: "Allocate maximum capital to growth trendlines." },
                            { id: 'hold', label: "HOLD", desc: "Decline short term bets, hold cash positions." },
                            { id: 'avoid', label: "AVOID", desc: "Refuse allocation due to operating burn metrics." }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              onClick={() => setP5Decision(opt.id as any)}
                              className={`p-3 border text-center transition-all cursor-pointer rounded-none flex flex-col items-center justify-center min-h-[70px]
                                ${p5Decision === opt.id 
                                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-bold' 
                                  : 'bg-white border-[#E5E5E0] text-gray-605 hover:bg-gray-50'
                                }
                              `}
                            >
                              <span className="text-[10px] uppercase tracking-wider font-bold block">{opt.label}</span>
                              <span className="text-[8px] mt-1 text-gray-400 hidden md:block leading-snug">{opt.desc}</span>
                            </button>
                          ))}
                        </div>
                      )}

                      <div className="text-center py-1">
                        <p className="text-[9px] text-[#A58039] italic font-medium">Select an option above, then click 'Next Stage' to monitor the consequential reactions.</p>
                      </div>
                    </div>
                  )}

                  {/* STAGE 3: CONSEQUENCE (Variable feedback loop) */}
                  {previewLoopStep === 3 && (
                    <div className="space-y-4 animate-fade-in font-sans">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono font-bold block">4. Consequence Pathway Output</span>
                      
                      <div className="bg-neutral-900 text-white p-5 border-l-3 border-[#C5A059] space-y-3">
                        <div className="flex justify-between text-[8px] font-mono text-[#C5A059]">
                          <span>SIMULATION SYSTEM EVENT DETECTED</span>
                          <span>RESOLVENT: COMPLETE</span>
                        </div>

                        {activePreviewBlock === 1 && (
                          <div>
                            {p1Allocation === 'reserve' ? (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Balanced Buffer Pathway:</strong> Your pre-allocated family unexpected healthcare emergency buffer of ₹15,000 co-payment covers the bill seamlessly. You bypass unsecured heavy card debts!
                              </p>
                            ) : (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Overhead Overhead Overdraft:</strong> Unexpected healthcare emergency bills ₹15,000. Lacking reserves, you trigger instant personal credit lines compounding at 2.5% monthly.
                              </p>
                            )}
                          </div>
                        )}

                        {activePreviewBlock === 2 && (
                          <div>
                            {p2EmergencyMode === 'available' ? (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Resilient Buffer Settlement:</strong> The healthcare shock is cleared seamlessly. Daily compounding remains positive. No asset liquidated prematurely.
                              </p>
                            ) : (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Debt Spiral Engaged:</strong> Lacking cash offsets, you default to short term loans. Monthly repayments consume 20% of subsequent budget allowances.
                              </p>
                            )}
                          </div>
                        )}

                        {activePreviewBlock === 3 && (
                          <div>
                            {p3ClickedFlags.flag1 && p3ClickedFlags.flag2 ? (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Audited Security:</strong> Forensic red flags recognized successfully. You withheld deposits. 12 days later, the anonymous crypto arbitrage engine pulls the plug, saving ₹10,000 of cohort capital.
                              </p>
                            ) : (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Captive Capital Loss:</strong> You bypassed compliance check protocols to extract initial yields. You transfer ₹5,000; the anonymous wallet blocks communication immediately.
                              </p>
                            )}
                          </div>
                        )}

                        {activePreviewBlock === 4 && (
                          <div>
                            {p4AllocValues.stocks > 40 ? (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>High Concentration Squeeze:</strong> High market correction triggers drop. Stocks lose 24% of value. Lacking gold anchors, your total portfolio experiences ₹1,80,000 unbuffered drawdown shock.
                              </p>
                            ) : (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Diversified Asset Balance:</strong> Stock markets contract, but your sovereign gold holdings surge by 15% and cash preserves liquidity. Drawdown is capped at just 4.2%.
                              </p>
                            )}
                          </div>
                        )}

                        {activePreviewBlock === 5 && (
                          <div>
                            {p5Decision === 'avoid' ? (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Prudent Hold Stance:</strong> High macroeconomic rate hikes strike early. Institutional venture capital dries up, causing KwikHeal's operations backline to fail. Capital preserved.
                              </p>
                            ) : (
                              <p className="text-xs text-gray-300 leading-relaxed font-light">
                                <strong>Venture Downround Squeeze:</strong> Refinancing constraints hit KwikHeal. They undergo emergency 80% downround dilution or freeze core shipping lanes.
                              </p>
                            )}
                          </div>
                        )}

                        {/* Visual Graphic representation */}
                        <div className="border-t border-gray-800 pt-3 flex gap-4 items-center">
                          <span className="text-[8px] font-mono uppercase text-gray-400">Balance sheet stability:</span>
                          <div className="flex-1 bg-gray-800 h-2">
                            <div className={`h-2 transition-all duration-500
                              ${activePreviewBlock === 1 && p1Allocation === 'reserve' ? 'bg-emerald-500 w-[85%]' : ''}
                              ${activePreviewBlock === 1 && p1Allocation !== 'reserve' ? 'bg-red-500 w-[30%]' : ''}
                              ${activePreviewBlock === 2 && p2EmergencyMode === 'available' ? 'bg-emerald-500 w-[90%]' : ''}
                              ${activePreviewBlock === 2 && p2EmergencyMode !== 'available' ? 'bg-red-500 w-[35%]' : ''}
                              ${activePreviewBlock === 3 && p3ClickedFlags.flag1 && p3ClickedFlags.flag2 ? 'bg-emerald-500 w-[95%]' : ''}
                              ${activePreviewBlock === 3 && !(p3ClickedFlags.flag1 && p3ClickedFlags.flag2) ? 'bg-red-500 w-[20%]' : ''}
                              ${activePreviewBlock === 4 && p4AllocValues.stocks <= 40 ? 'bg-emerald-500 w-[80%]' : ''}
                              ${activePreviewBlock === 4 && p4AllocValues.stocks > 40 ? 'bg-red-500 w-[45%]' : ''}
                              ${activePreviewBlock === 5 && p5Decision === 'avoid' ? 'bg-emerald-500 w-[85%]' : ''}
                              ${activePreviewBlock === 5 && p5Decision !== 'avoid' ? 'bg-red-500 w-[40%]' : ''}
                            `} />
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* STAGE 4: REFLECTION (Life prompts) */}
                  {previewLoopStep === 4 && (
                    <div className="space-y-4 animate-fade-in font-sans">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono font-bold block">5. Active Classroom Discussion Reflection</span>
                      <div className="bg-[#FCFCFB] p-5 border border-l-3 border-[#C5A059] space-y-3">
                        <p className="text-xs font-bold font-serif text-[#1A1A1A] leading-relaxed">
                          {activePreviewBlock === 1 && "Why is immediate fixed overhead inflation (housing rent comfort bias) considered a direct impediment to compounding wealth?"}
                          {activePreviewBlock === 2 && "How can a student cleanly decouple emergency cash pools from high-yielding speculative asset portfolios?"}
                          {activePreviewBlock === 3 && "Which core psychological vulnerabilities make intelligent students overlook massive regulatory red flags?"}
                          {activePreviewBlock === 4 && "Why does diversification provide an absolute advantage across economic cycles?"}
                          {activePreviewBlock === 5 && "Explain the operational role of balance-sheet runway times during interest rate hikes."}
                        </p>
                        <p className="text-[11px] text-gray-500 font-light leading-relaxed font-sans font-medium">
                          Rahul prompts teams to log answers in student logbooks, proving academic rigor rather than guesswork.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* STAGE 5: CONFIDENCE (Capability Outcome Badge) */}
                  {previewLoopStep === 5 && (
                    <div className="space-y-4 animate-fade-in text-center py-6">
                      <div className="inline-flex p-3 bg-slate-50 border border-[#C5A059] rounded-none mb-4 font-bold">
                        {activePreviewBlock === 1 && <Lock className="w-8 h-8 text-[#C5A059]" />}
                        {activePreviewBlock === 2 && <ShieldCheck className="w-8 h-8 text-[#C5A059]" />}
                        {activePreviewBlock === 3 && <UserCheck className="w-8 h-8 text-[#C5A059]" />}
                        {activePreviewBlock === 4 && <Layers className="w-8 h-8 text-[#C5A059]" />}
                        {activePreviewBlock === 5 && <Award className="w-8 h-8 text-[#C5A059]" />}
                      </div>

                      <div className="max-w-md mx-auto space-y-2">
                        <span className="text-[8px] font-mono text-[#C5A059] uppercase tracking-widest font-bold block">VERIFIABLE LEARNING CONFIDENCE STATUS</span>
                        <h3 className="font-serif text-lg font-bold text-[#1A1A1A] uppercase tracking-wider">
                          {activePreviewBlock === 1 && "Take-Home Fixed Allocation Guard"}
                          {activePreviewBlock === 2 && "Defensive Emergency Buffer Shield"}
                          {activePreviewBlock === 3 && "SEBI-Heuristic Fraud Forensic Audit"}
                          {activePreviewBlock === 4 && "Dynamic Portfolio Core Broad Weighting"}
                          {activePreviewBlock === 5 && "Relational Corporate Balance Due Diligence"}
                        </h3>
                        <p className="text-[11px] text-gray-500 font-light leading-relaxed font-sans">
                          Rather than checking simple scores, REYOU certifies that cohorts have successfully answered dynamic live event shocks and explained their decisions under peer review panels.
                        </p>
                      </div>

                      <div className="pt-6 flex justify-center gap-3">
                        <button
                          onClick={() => {
                            setActiveTab('partnerships');
                            setPartnerStep(4);
                          }}
                          className="px-6 py-3 bg-[#1A1A1A] hover:bg-[#C5A059] text-white text-[10px] uppercase font-bold tracking-widest font-mono transition-all rounded-none cursor-pointer font-bold"
                        >
                          Request School Trial Dashboard &rarr;
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Stepper Navigation Buttons */}
              <div className="pt-6 border-t border-gray-150 flex justify-between items-center bg-white mt-auto">
                <button
                  disabled={previewLoopStep === 0}
                  onClick={() => setPreviewLoopStep(prev => (prev - 1) as any)}
                  className={`px-4 py-2 text-[10px] uppercase tracking-wider font-bold border transition-all rounded-none font-mono flex items-center gap-1
                    ${previewLoopStep === 0 
                      ? 'border-gray-200 text-gray-300 bg-gray-50 cursor-not-allowed' 
                      : 'border-[#E5E5E0] text-gray-655 hover:bg-gray-50 cursor-pointer'
                    }
                  `}
                >
                  <ChevronLeft className="w-3.5 h-3.5" /> Prev Stage
                </button>

                <span className="text-[9px] font-mono text-gray-450 font-semibold">STAGE {previewLoopStep + 1} OF 6</span>

                {previewLoopStep < 5 ? (
                  <button
                    onClick={() => {
                      if (previewLoopStep === 2) {
                        if (activePreviewBlock === 1 && !p1Allocation) setP1Allocation('reserve');
                        if (activePreviewBlock === 3 && !p3ClickedFlags.flag1) setP3ClickedFlags({ flag1: true, flag2: true });
                        if (activePreviewBlock === 5 && !p5Decision) setP5Decision('avoid');
                      }
                      setPreviewLoopStep(prev => (prev + 1) as any);
                    }}
                    className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#C5A059] text-white text-[10px] uppercase tracking-widest font-bold transition-all rounded-none cursor-pointer font-mono flex items-center gap-1.5"
                  >
                    Next Stage <ArrowRight className="w-3" />
                  </button>
                ) : (
                  <button
                    onClick={() => setPreviewLoopStep(0)}
                    className="px-5 py-2.5 bg-[#C5A059] text-white hover:bg-[#1A1A1A] text-[10px] uppercase tracking-widest font-bold transition-all rounded-none cursor-pointer font-mono flex items-center gap-1.5"
                  >
                    Restart Loop <RotateCcw className="w-3" />
                  </button>
                )}
              </div>
            </div>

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

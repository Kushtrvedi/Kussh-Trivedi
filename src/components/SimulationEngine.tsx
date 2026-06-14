import React, { useState, useEffect } from 'react';
import { Team, Student, WorkbookAnswers } from '../types';
import { INITIAL_SCAMS, INITIAL_BUSINESSES, ScamInfo, BusinessInfo } from '../data/simulations';
import StockHistoryChart from './StockHistoryChart';
import { 
  Check, ShieldAlert, Award, AlertCircle, AlertTriangle, RefreshCw, Layers, CheckCircle2, 
  ChevronRight, Coins, ShieldCheck, TrendingUp, HelpCircle, Save, Layout, Lock, Eye
} from 'lucide-react';

interface SimulationEngineProps {
  teams: Team[];
  activeTeamId: string;
  onChangeActiveTeam: (id: string) => void;
  onUpdateTeam: (updatedTeam: Team) => void;
  currentSimIndex: number;
  onChangeSimIndex: (index: number) => void;
  sessionStarted: boolean;
  onStartSession: () => void;
  isLocked?: boolean;
}

export default function SimulationEngine({
  teams,
  activeTeamId,
  onChangeActiveTeam,
  onUpdateTeam,
  currentSimIndex,
  onChangeSimIndex,
  sessionStarted,
  onStartSession,
  isLocked = false
}: SimulationEngineProps) {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  
  // Local state for allocations (First Salary) - updated to ₹55,000
  const [allocation, setAllocation] = useState(activeTeam.allocation);
  const [allocationFeedback, setAllocationFeedback] = useState<string | null>(null);

  // Sudden Unexpected Expenses & Opportunities for Simulation 01
  const [activeSimEvent, setActiveSimEvent] = useState<'none' | 'expense' | 'opportunity'>('none');
  const [simEventResult, setSimEventResult] = useState<string | null>(null);
  const [simEventError, setSimEventError] = useState<string | null>(null);

  // Sync state if active team changes
  useEffect(() => {
    setAllocation(activeTeam.allocation);
  }, [
    activeTeamId,
    activeTeam.allocation.housing,
    activeTeam.allocation.food,
    activeTeam.allocation.transport,
    activeTeam.allocation.family,
    activeTeam.allocation.entertainment,
    activeTeam.allocation.emergency,
    activeTeam.allocation.savings,
    activeTeam.allocation.investments
  ]);

  // Local state for Scam Detection Lab
  const [activeScamId, setActiveScamId] = useState<string>('scam-01');
  const [scamAnalyses, setScamAnalyses] = useState<{ [id: string]: string }>({});
  const [scamChoices, setScamChoices] = useState<{ [id: string]: 'Invest' | 'Decline' | 'Report' }>({});
  const [scamSubmitted, setScamSubmitted] = useState<string[]>([]);

  // Local state for ₹10 Lakh Wealth Creation
  const [wealthAllocation, setWealthAllocation] = useState(activeTeam.wealthAllocation);
  const [wealthFeedback, setWealthFeedback] = useState<string | null>(null);

  useEffect(() => {
    setWealthAllocation(activeTeam.wealthAllocation);
  }, [
    activeTeamId,
    activeTeam.wealthAllocation.emergencyFund,
    activeTeam.wealthAllocation.insurance,
    activeTeam.wealthAllocation.gold,
    activeTeam.wealthAllocation.mutualFunds,
    activeTeam.wealthAllocation.stocks
  ]);

  // Local state for Young Investor Challenge
  const [activeBizId, setActiveBizId] = useState<string>('biz-01');
  const [bizDecisions, setBizDecisions] = useState<{ [id: string]: 'Invest' | 'Hold' | 'Avoid' }>({});
  const [bizReasonings, setBizReasonings] = useState<{ [id: string]: string }>({});
  const [bizSubmitted, setBizSubmitted] = useState<string[]>([]);
  
  // 6-Stage Due Diligence progress tracking
  const [currentDiligenceStage, setCurrentDiligenceStage] = useState<number>(0);
  const [certifiedBizs, setCertifiedBizs] = useState<string[]>([]); // Companies with certified due diligence

  // Simulation 5: 5-round Competition active round
  const [competitionRound, setCompetitionRound] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [compPortfolio, setCompPortfolio] = useState({
    emergency: 200000,
    insurance: 150000,
    gold: 150500,
    mutualFunds: 300000,
    stocks: 199500
  });

  // Round 3 event & Round 4 reactive adjustment
  const [round3Event, setRound3Event] = useState<'slowdown' | 'competitor' | 'uncertain' | 'opportunity' | null>(null);
  const [round4Adjusted, setRound4Adjusted] = useState(false);
  const [boardroomDefenseInput, setBoardroomDefenseInput] = useState('');
  const [compFeedbackReport, setCompFeedbackReport] = useState<any | null>(null);

  // Crisis state (Simulation 2: Life Happens)
  const [activeCrisisTriggered, setActiveCrisisTriggered] = useState(false);
  const [crisisSOPResponse, setCrisisSOPResponse] = useState('');
  const [crisisSOPRevisedBudget, setCrisisSOPRevisedBudget] = useState('');
  const [crisisSOPRecovery, setCrisisSOPRecovery] = useState('');

  const SIMULATION_TITLES = [
    '01: First Salary Challenge',
    '02: Life Happens',
    '03: Scam Detection Lab',
    '04: Wealth Creation Lab',
    '05: Young Investor Challenge'
  ];

  // Calculations for Salary (Base limit: ₹55,000 exactly)
  const totalAllocated = 
    Number(allocation.housing) +
    Number(allocation.food) +
    Number(allocation.transport) +
    Number(allocation.family) +
    Number(allocation.entertainment) +
    Number(allocation.emergency) +
    Number(allocation.savings) +
    Number(allocation.investments);
  
  const salaryDiff = 55000 - totalAllocated;

  // Calculations for Wealth Creation Challenge (₹10 Lakh baseline)
  const totalWealthAllocated = 
    Number(wealthAllocation.emergencyFund) +
    Number(wealthAllocation.insurance) +
    Number(wealthAllocation.gold) +
    Number(wealthAllocation.mutualFunds) +
    Number(wealthAllocation.stocks);

  const wealthDiff = 1000000 - totalWealthAllocated;

  // Submit Salary allocation
  const handleSalarySubmit = () => {
    if (salaryDiff !== 0) {
      setAllocationFeedback(`Budgets must balance perfectly. Unassigned capital: ₹${salaryDiff.toLocaleString()}`);
      return;
    }

    if (allocation.emergency < 5000) {
      setAllocationFeedback(`⚠️ WARNING: Critical emergency buffer is below ₹5,000. Under-hedged budgets raise high vulnerability flags against incoming physical shocks.`);
    } else {
      setAllocationFeedback(`✨ SUCCESS: Budget verified. Combined defensive reserves are sufficient.`);
    }

    // Capture state in database
    const updatedTeamObj = {
      ...activeTeam,
      allocation: allocation
    };
    onUpdateTeam(updatedTeamObj);
  };

  const handleResolveDisaster = (choice: 'emergency' | 'savings' | 'wants' | 'debt') => {
    setSimEventError(null);
    if (choice === 'emergency') {
      if (allocation.emergency < 6000) {
        setSimEventError(`Ineligible stance: Your Emergency Reserves (₹${(allocation.emergency || 0).toLocaleString()}) are below the ₹6,000 required threshold.`);
        return;
      }
      const updatedAlloc = { ...allocation, emergency: Math.max(0, allocation.emergency - 6000) };
      setAllocation(updatedAlloc);
      setSimEventResult('🛡️ DISASTER RESOLVED: You deployed ₹6,000 from your Emergency Reserves. This completely protected your rent and survival needs without taking debt.');
      
      const updatedTeamObj = {
        ...activeTeam,
        allocation: updatedAlloc
      };
      onUpdateTeam(updatedTeamObj);
    } else if (choice === 'savings') {
      if (allocation.savings < 6000) {
        setSimEventError(`Ineligible stance: Your Bank Savings (₹${(allocation.savings || 0).toLocaleString()}) are below the ₹6,000 required threshold.`);
        return;
      }
      const updatedAlloc = { ...allocation, savings: Math.max(0, allocation.savings - 6000) };
      setAllocation(updatedAlloc);
      setSimEventResult('⚠️ DISASTER RESOLVED: You liquidated ₹6,000 from your Bank Savings. While the motherboard is repaired, this disrupts your 8.5% compounding trajectory.');
      
      const updatedTeamObj = {
        ...activeTeam,
        allocation: updatedAlloc
      };
      onUpdateTeam(updatedTeamObj);
    } else if (choice === 'wants') {
      if (allocation.entertainment < 6000) {
        setSimEventError(`Ineligible stance: Your Lifestyle Wants budget (₹${(allocation.entertainment || 0).toLocaleString()}) is below the ₹6,000 threshold.`);
        return;
      }
      const updatedAlloc = { ...allocation, entertainment: Math.max(0, allocation.entertainment - 6000) };
      setAllocation(updatedAlloc);
      setSimEventResult('✨ DISASTER RESOLVED: You completely eliminated your Lifestyle Wants allocation by ₹6,000 to cover the motherboard. A highly disciplined, protective adjustment!');
      
      const updatedTeamObj = {
        ...activeTeam,
        allocation: updatedAlloc
      };
      onUpdateTeam(updatedTeamObj);
    } else {
      // Debt Choice
      setSimEventResult('❌ DISASTER RESOLVED: You signed a high-interest payday advance of ₹6,000 at 18% p.a. Your current budget is preserved, but you carry high structural interest that drags down cash ratios. Group score docked by -5.');
      
      const updatedTeam = {
        ...activeTeam,
        students: activeTeam.students.map(s => ({
          ...s,
          participationScore: Math.max(10, (s.participationScore || 80) - 5)
        }))
      };
      onUpdateTeam(updatedTeam);
    }
    setActiveSimEvent('none');
  };

  const handleResolveOpportunity = (choice: 'savings' | 'investments' | 'decline') => {
    setSimEventError(null);
    if (choice === 'savings') {
      if (allocation.savings < 4500) {
        setSimEventError(`Ineligible stance: Your Bank Savings reserves (₹${(allocation.savings || 0).toLocaleString()}) are below the ₹4,500 threshold.`);
        return;
      }
      const updatedAlloc = { ...allocation, savings: Math.max(0, allocation.savings - 4500) };
      setAllocation(updatedAlloc);
      setSimEventResult('🏆 ADVANCEMENT SECURED: You deployed ₹4,500 of liquid compound savings into the SEBI Boot-Camp. Your team gains a permanent +10 increase to corporate capabilities!');
      
      const updatedTeam = {
        ...activeTeam,
        allocation: updatedAlloc,
        students: activeTeam.students.map(s => ({
          ...s,
          participationScore: Math.min(100, (s.participationScore || 80) + 10)
        }))
      };
      onUpdateTeam(updatedTeam);
    } else if (choice === 'investments') {
      if (allocation.investments < 4500) {
        setSimEventError(`Ineligible stance: Your Mutual Fund assets (₹${(allocation.investments || 0).toLocaleString()}) are below the ₹4,500 threshold.`);
        return;
      }
      const updatedAlloc = { ...allocation, investments: Math.max(0, allocation.investments - 4500) };
      setAllocation(updatedAlloc);
      setSimEventResult('📈 ADVANCEMENT SECURED: Redirected ₹4,500 of mutual fund equity outlays into human certification. Cohort records +8 to overall engagement score.');
      
      const updatedTeam = {
        ...activeTeam,
        allocation: updatedAlloc,
        students: activeTeam.students.map(s => ({
          ...s,
          engagementScore: Math.min(100, (s.engagementScore || 80) + 8)
        }))
      };
      onUpdateTeam(updatedTeam);
    } else {
      setSimEventResult('🔓 OPPORTUNITY BYPASSED: Kept current allocations untouched. No fees drawn down, but certification benefit is bypassed.');
    }
    setActiveSimEvent('none');
  };

  // Submit Simulation 2 Crisis Responses
  const handleCrisisSOPHold = () => {
    if (!crisisSOPResponse.trim() || !crisisSOPRevisedBudget.trim() || !crisisSOPRecovery.trim()) {
      alert('Compile all three worksheets (Crisis Response, Revised Budget, and Recovery Plan) before submitting.');
      return;
    }

    const hasSufficientReserves = activeTeam.allocation.emergency >= 15000;
    
    // Save to team reflections logs
    const updatedStudents = activeTeam.students.map(s => {
      return {
        ...s,
        decisionsMade: s.decisionsMade + 1,
        participationScore: Math.min(100, s.participationScore + 6),
        reflections: [
          ...(s.reflections || []),
          {
            simulationId: 'sim-02',
            question: 'Crisis Adaptability Response',
            answer: crisisSOPResponse,
            timestamp: new Date().toLocaleString()
          }
        ]
      };
    });

    const workbookUpdates = {
      ...activeTeam.workbook,
      sim2: {
        crisisResponse: crisisSOPResponse,
        revisedBudget: crisisSOPRevisedBudget,
        recoveryPlan: crisisSOPRecovery,
        rOverlooked: 'Overlooked potential short-term clinical emergency costs.',
        rAdapt: 'Adapted by rebalancing hometown support ratios and entertainment budgets.'
      }
    };

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents,
      crisisHandled: hasSufficientReserves,
      crisisRefundChoice: 'Healthcare Emergency Met',
      workbook: workbookUpdates as WorkbookAnswers
    });

    alert('Crisis response worksheet locked and filed in the team log.');
  };

  // Submit Scam Detection
  const handleScamSubmit = (scamId: string) => {
    const choice = scamChoices[scamId];
    const analysis = scamAnalyses[scamId] || '';

    if (!choice) {
      alert('Select your resolution (Invest, Decline, or Report) first.');
      return;
    }

    if (analysis.length < 25) {
      alert('Rigorous analytical reasoning is required (Minimum 25 characters).');
      return;
    }

    const targetScam = INITIAL_SCAMS.find(s => s.id === scamId)!;
    const isCorrect = choice === 'Decline' || choice === 'Report';

    const updatedEvaluations = {
      ...activeTeam.scamEvaluations,
      [scamId]: {
        analysis: analysis,
        chosenAction: choice,
        redFlags: targetScam.redFlags,
        isCorrect: isCorrect
      }
    };

    const workbookUpdates = {
      ...activeTeam.workbook,
      sim3: {
        scamEval: `Resolution for ${scamId}: ${choice}. Reasoning: ${analysis}`,
        redFlags: targetScam.redFlags,
        riskNotes: 'Unregulated algorithms and Ponzi payouts operate on recruitment, not asset growth.',
        rIdentify: 'Identified the guaranteed returns as key red flags.',
        rMiss: 'Struggled to identify unregistered Telegram advisory channels immediately.'
      }
    };

    onUpdateTeam({
      ...activeTeam,
      scamEvaluations: updatedEvaluations,
      workbook: workbookUpdates as WorkbookAnswers
    });

    setScamSubmitted([...scamSubmitted, scamId]);
  };

  // Submit Wealth Challenge
  const submitWealthAllocation = () => {
    if (wealthDiff !== 0) {
      setWealthFeedback(`All funds must be allocated. Remaining reserves: ₹${wealthDiff.toLocaleString()}`);
      return;
    }

    let rating = '';
    const hasEmergency = wealthAllocation.emergencyFund >= 100000;
    const hasInsurance = wealthAllocation.insurance >= 120000;
    const hasGold = wealthAllocation.gold >= 100000;
    const hasEquity = wealthAllocation.mutualFunds >= 200000;

    if (hasEmergency && hasInsurance && hasGold && hasEquity) {
      rating = '✨ DISTINGUISHED: Pristine capitalization. You have secured emergency reserves and term-linked asset bounds.';
    } else if (!hasEmergency || !hasInsurance) {
      rating = '⚠️ UNDER-HEDGED: speculativeness outperforms defensive guards. You lack sufficient core liabilities protection.';
    } else {
      rating = '👍 PROFICIENT: Stable balance. Strategic adjustments could lock maximum capability ratings.';
    }

    const workbookUpdates = {
      ...activeTeam.workbook,
      sim4: {
        allocationNotes: '₹10L Division completed.',
        diversificationAnalysis: 'Defensive base established prior to allocation in high liquidity stock variables.',
        riskNotes: 'Systemic risk: High interest indexation drawdowns.',
        rChoice: 'Calculated to survive a 30% collapse in Direct Equities.',
        rWrong: 'Inflation pressures could devalue the liquid currency.'
      }
    };

    onUpdateTeam({
      ...activeTeam,
      wealthAllocation: wealthAllocation,
      workbook: workbookUpdates as WorkbookAnswers
    });

    setWealthFeedback(rating);
  };

  // Submit Young Investor Company Due Diligence Stance
  const handleBizSubmit = (bizId: string) => {
    // Verify certification
    if (!certifiedBizs.includes(bizId)) {
      alert('You must complete and certify all 6 mandatory stages of due diligence on this company first.');
      return;
    }

    const decision = bizDecisions[bizId];
    const reasoning = bizReasonings[bizId] || '';

    if (!decision) {
      alert('Select your investment stance (Invest, Hold, or Avoid).');
      return;
    }

    if (reasoning.length < 40) {
      alert('Provide an evidence-based balance-sheet reasoning (Minimum 40 characters required).');
      return;
    }

    const updatedBiz = {
      ...activeTeam.businessEvaluations,
      [bizId]: {
        decision: decision,
        reasoning: reasoning,
        defended: true
      }
    };

    onUpdateTeam({
      ...activeTeam,
      businessEvaluations: updatedBiz
    });

    setBizSubmitted([...bizSubmitted, bizId]);
  };

  // Check off a single due-diligence stage
  const handleConfirmStage = (bizId: string, stageIdx: number) => {
    if (stageIdx === 5) {
      // Certified on 6th stage
      if (!certifiedBizs.includes(bizId)) {
        setCertifiedBizs([...certifiedBizs, bizId]);
      }
      alert('Diligence check completed. Management and ledger balances certified.');
    } else {
      setCurrentDiligenceStage(stageIdx + 1);
    }
  };

  // Round 3 Event Triggers
  const handleTriggerMacroEvent = (event: 'slowdown' | 'competitor' | 'uncertain' | 'opportunity') => {
    setRound3Event(event);
    setCompetitionRound(4);
  };

  // Round 4 adjustments
  const handleReactPortfolio = (asset: 'gold' | 'stocks' | 'mutualFunds', factor: 'add' | 'reduce') => {
    const changeAmt = 50000;
    if (factor === 'add') {
      if (compPortfolio.emergency >= changeAmt) {
        setCompPortfolio({
          ...compPortfolio,
          emergency: compPortfolio.emergency - changeAmt,
          [asset]: compPortfolio[asset] + changeAmt
        });
      }
    } else {
      if (compPortfolio[asset] >= changeAmt) {
        setCompPortfolio({
          ...compPortfolio,
          emergency: compPortfolio.emergency + changeAmt,
          [asset]: compPortfolio[asset] - changeAmt
        });
      }
    }
  };

  // Round 5 public defense scoring compilation
  const handleCompileCompScore = () => {
    if (boardroomDefenseInput.length < 40) {
      alert('Enter your final written portfolio defense statements (Minimum 40 characters).');
      return;
    }

    // Compile evaluation rubric scores based on the planning metrics we entered
    const isGoldBalanced = compPortfolio.gold >= 100000;
    const isInsuranceHeld = compPortfolio.insurance >= 100000;
    const bizCount = bizSubmitted.length;

    const analysisRigor = bizCount >= 4 ? 92 : (bizCount >= 2 ? 78 : 55);
    const reasoningDepth = boardroomDefenseInput.length > 150 ? 95 : 75;
    const riskAwareness = (isGoldBalanced && isInsuranceHeld) ? 98 : 65;
    const allocationBalance = compPortfolio.emergency > 50000 ? 90 : 60;
    const averageScore = Math.floor((analysisRigor + reasoningDepth + riskAwareness + allocationBalance) / 4);

    const workbookUpdates = {
      ...activeTeam.workbook,
      sim5: {
        companyAnalysisNotes: 'Verified multiple financial structures.',
        investmentReasoning: 'Confirmed long-term value moats.',
        portfolioDefenseNotes: boardroomDefenseInput,
        rInvest: 'Invested exclusively in positive cash-flow companies.',
        rAvoid: 'Avoided debt-heavy and over-leveraged tech assets.',
        rMatter: 'Balance sheet debt ratios and CAGR metrics mattered most.'
      }
    };

    onUpdateTeam({
      ...activeTeam,
      workbook: workbookUpdates as WorkbookAnswers
    });

    setCompFeedbackReport({
      average: averageScore,
      rigor: analysisRigor,
      depth: reasoningDepth,
      risk: riskAwareness,
      balance: allocationBalance,
      summary: `Your cohort has finished with a cumulative rating of ${averageScore}%. Due diligence checks verified ${bizCount} corporate operations. Strategic reserves (Gold: ₹${compPortfolio.gold.toLocaleString()}) are positioned perfectly against regional slowdowns.`
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12" id="sim-lab-viewport">
      {/* Simulation Timeline Selector */}
      <h3 className="font-serif text-[10px] uppercase tracking-[0.25em] text-[#C5A059] font-bold mb-5 pl-1 italic">
        Simulation Timeline Controls
      </h3>
      
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-10" id="sim-timeline">
        {SIMULATION_TITLES.map((title, idx) => {
          const isActive = idx === currentSimIndex;
          const isPast = idx < currentSimIndex;
          return (
            <button
              key={idx}
              id={`timeline-btn-${idx}`}
              onClick={() => {
                onChangeSimIndex(idx);
                // Reset stage for Sim 5
                if (idx === 4) {
                  setCompetitionRound(1);
                  setCurrentDiligenceStage(0);
                }
              }}
              className={`p-4 text-left border rounded-none transition-all cursor-pointer relative h-24 flex flex-col justify-between focus:outline-none
                ${isActive 
                  ? 'bg-[#1A1A1A] text-white border-brand-gold shadow-md' 
                  : isPast 
                    ? 'bg-emerald-50/20 text-[#1A1A1A] border-emerald-300' 
                    : 'bg-white text-gray-400 border-[#E5E5E0] hover:text-[#1A1A1A] hover:bg-gray-50'
                }
              `}
            >
              <div className="flex justify-between items-center w-full">
                <span className="font-mono text-[9px] font-bold">FOLDER S-0{idx + 1}</span>
                {isPast && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
              </div>
              
              <span className="text-xs font-bold leading-tight uppercase font-serif line-clamp-1">{title.split(': ')[1]}</span>
              
              {isActive && (
                <span className="absolute bottom-0 left-0 right-0 h-1 bg-[#C5A059]" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main Structural Layout Compartment */}
      <div className="grid lg:grid-cols-4 gap-8">
        
        {/* Left Side: Professional Role Playbook & Standardized Guidelines */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#1A1A1A] text-white border-l-4 border-[#C5A059] p-6 rounded-none space-y-4">
            <span className="text-[9px] uppercase tracking-widest text-[#C5A059] font-mono block">Classroom SOP Brief</span>
            <h4 className="font-serif text-sm font-bold uppercase tracking-wider text-white">REYOU Lab Parameters</h4>
            
            <p className="text-[11px] text-gray-300 leading-relaxed font-light">
              This simulation executes in real-time. Students operate in 5 squad categories. Every commit adds directly to the principal's audit ledger. 
            </p>

            <div className="border-t border-gray-800 pt-3">
              <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono block mb-1">Roster Roles Focus:</span>
              <div className="space-y-1 text-[10px] font-semibold text-gray-300">
                <div>• Team Lead: Chairs final locking of allocation</div>
                <div>• Risk Lead: Identifies crisis loopholes & scam red flags</div>
                <div>• Reflection Lead: Drafts the Defense Statement</div>
              </div>
            </div>
          </div>

          <div className="bg-white border border-[#E5E5E0] p-6 font-sans">
            <span className="text-[10px] font-mono uppercase text-gray-400 block mb-1">CLASSROOM COMPLY</span>
            <h5 className="font-serif text-xs font-bold text-brand-navy">Pre-checks</h5>
            <ul className="text-[10px] leading-relaxed text-gray-500 mt-2 space-y-1.5 list-none pl-0">
              <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-600" /> Balanced salary allocations</li>
              <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-600" /> Crisis analysis logs complete</li>
              <li className="flex items-center gap-1.5"><Check className="w-3 h-3 text-emerald-600" /> certified corporate sheets</li>
            </ul>
          </div>
        </div>

        {/* Main Simulation Action Arena */}
        <div className="lg:col-span-3 space-y-8">
          {isLocked && (
            <div className="p-4 bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-3 rounded-none animate-fade-in shadow-xs">
              <Lock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <h5 className="font-extrabold uppercase text-[#92400E] tracking-wider font-mono text-[11px]">🔒 WORKSPACE SECURED BY FACILITATOR</h5>
                <p className="text-[10px] text-[#A16207] leading-relaxed font-semibold">
                  This workspace has been secured against further modifications. Sliders, checkboxes, decisions, and submission systems are frozen until unlocked by the facilitator.
                </p>
              </div>
            </div>
          )}
          <fieldset disabled={isLocked} className="contents">
          
          <div className="bg-white border border-brand-navy p-8 rounded-none shadow-xs relative">
            
            {/* Active Simulation View Header */}
            <div className="border-b border-[#E5E5E0] pb-5 mb-8 flex justify-between items-start flex-wrap gap-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-slate-800 bg-[#C5A059]/15 py-1 px-3 rounded-none">
                  EXPERIMENT PHASE 0{currentSimIndex + 1}
                </span>
                <h3 className="font-serif text-2xl font-bold text-brand-navy mt-2">
                  {SIMULATION_TITLES[currentSimIndex]}
                </h3>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-[#8A8A85] block">Active Squad Ledgers</span>
                <span className="text-xs font-mono font-bold text-brand-navy uppercase tracking-wider">{activeTeam.name}</span>
              </div>
            </div>

            {/* ================= SIM 1: FIRST SALARY CHALLENGE ================= */}
            {currentSimIndex === 0 && (
              <div className="space-y-6 animate-fade-in" id="sim-01-arena">
                {/* Pedagogical Banner */}
                <div className="p-4 bg-[#FBFBFA] border-2 border-[#1A1A1A] text-xs leading-relaxed text-[#1A1A1A]">
                  <div className="flex items-center gap-2 mb-1.5 font-bold uppercase tracking-wider font-mono text-[#C5A059]">
                    <Coins className="w-4 h-4 animate-pulse" />
                    Simulation Level I: Financial Literacy Foundations
                  </div>
                  <strong className="text-brand-navy">Core Briefing:</strong> Your graduate cohort has entered the labor market and earned a combined take-home monthly wage of <strong className="text-[#A58039] font-black">₹55,000</strong>. 
                  You must manage a balanced budget, establish standard safety parameters in compliance with the **50/30/20 allocation rule**, and isolate survival-critical needs from discretionary wants.
                </div>

                {/* Simulated Incident Response Center Card */}
                <div className="p-4 bg-slate-50 border border-gray-255 space-y-4 rounded-none">
                  <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                    <div>
                      <span className="text-[8px] font-mono font-bold text-[#A58039] uppercase tracking-wider block">CLINICAL RISK INDUCTION MODULE</span>
                      <h4 className="font-serif text-xs font-bold text-brand-navy flex items-center gap-1.5 flex-row">
                        <ShieldAlert className="w-4 h-4 text-brand-navy" />
                        Interactive Incident Response Center
                      </h4>
                    </div>
                    <span className="text-[8px] font-mono text-gray-500 uppercase tracking-widest font-black">REAL-TIME RISK ENGINE</span>
                  </div>

                  <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                    Financial blueprints look robust on static paper, but real-world scenarios carry unpredictable operational shocks. Trigger the institutional events below to evaluate how your cash allocations react under duress:
                  </p>

                  {/* Active Event Audit result banner */}
                  {simEventResult && (
                    <div className="p-3 bg-emerald-50 border border-[#C5A059]/40 text-emerald-950 font-mono text-[10.5px] leading-relaxed relative animate-fade-in">
                      <span className="font-extrabold block text-emerald-800 text-[10px] uppercase mb-0.5">✓ TRANSACTION LEDGER AUDITED</span>
                      {simEventResult}
                      <button 
                        type="button"
                        onClick={() => setSimEventResult(null)}
                        className="absolute right-2 top-2 text-emerald-800 hover:text-emerald-900 bg-transparent border-none font-mono text-[9px] font-bold cursor-pointer"
                      >
                        [Dismiss]
                      </button>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Event 1: Emergency Expense */}
                    <div className="bg-white border border-gray-200 p-4 space-y-3 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-red-800 font-bold uppercase tracking-wider font-mono text-[9px]">
                          <AlertTriangle className="w-3.5 h-3.5" />
                          Shock Event A: Core Asset Threat
                        </div>
                        <h5 className="font-serif font-bold text-[11.5px] text-[#1A1A1A]">Sudden Voltage Motherboard Short</h5>
                        <p className="text-[10px] text-gray-405 font-light leading-relaxed">
                          Your workspace motherboard burns out 48 hours before critical submission deadlines. diagnostics and repair center demands <strong className="text-gray-800 font-mono">₹6,000</strong> upfront.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSimEventError(null);
                          setActiveSimEvent('expense');
                        }}
                        className="w-full py-2 bg-red-800 hover:bg-red-900 text-white text-[9.5px] font-mono uppercase font-bold cursor-pointer border-none text-center transition-all"
                      >
                        ⚠️ Face Unexpected Expense (₹6k)
                      </button>
                    </div>

                    {/* Event 2: Human Capital Opportunity */}
                    <div className="bg-white border border-gray-200 p-4 space-y-3 flex flex-col justify-between">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-1.5 text-[#C5A059] font-bold uppercase tracking-wider font-mono text-[9px]">
                          <TrendingUp className="w-3.5 h-3.5" />
                          Strategic Vector B: Professional Catalyst
                        </div>
                        <h5 className="font-serif font-bold text-[11.5px] text-[#1A1A1A]">NSE / SEBI Valuation Accreditation</h5>
                        <p className="text-[10px] text-gray-405 font-light leading-relaxed">
                          An exclusive student discount offers a SEBI-recognized Certification Boot-Camp value package for <strong className="text-gray-800 font-mono">₹4,500</strong> (normally ₹9,000). Expand capability metrics.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setSimEventError(null);
                          setActiveSimEvent('opportunity');
                        }}
                        className="w-full py-2 bg-indigo-950 hover:bg-slate-900 text-[#C5A059] text-[9.5px] font-mono uppercase font-bold cursor-pointer border-none text-center transition-all"
                      >
                        🎓 Deploy Strategic Outlay (₹4.5k)
                      </button>
                    </div>
                  </div>
                </div>

                {/* POP-UP DIRECT MODAL COVERS */}
                {activeSimEvent === 'expense' && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs no-print">
                    <div className="bg-white border-4 border-[#1A1A1A] w-full max-w-lg p-6 space-y-5 shadow-2xl relative animate-fade-in block">
                      <div className="absolute top-0 left-0 w-full h-2 bg-red-850" />
                      
                      <div className="space-y-1">
                        <span className="text-[8px] font-mono text-red-800 font-bold uppercase tracking-widest block font-extrabold text-left">EMERGENCY CLASSIFICATION ALERTMASK</span>
                        <h3 className="font-serif text-base font-black text-brand-navy flex items-center gap-2">
                          <AlertTriangle className="w-5 h-5 text-red-800 animate-pulse" />
                          UNEXPECTED EXPENSE: SYSTEM COMPROMISE
                        </h3>
                        <p className="text-[11px] text-gray-500 font-light leading-relaxed text-left">
                          Voltage fluctuations in your grad housing fry your laptop. High-frequency soldering is required immediately to recover your local ledger data and build your program. Expense: <strong className="text-red-900 font-mono">₹6,000</strong>.
                        </p>
                      </div>

                      {simEventError && (
                        <div className="p-3 bg-red-50 border border-red-200 text-red-950 text-[10px] font-mono font-bold leading-normal text-left">
                          ❌ {simEventError}
                        </div>
                      )}

                      <div className="space-y-2.5">
                        <span className="text-[8.5px] font-mono text-gray-500 block uppercase tracking-wider font-extrabold text-left">CHOOSE RESOLUTION STANCE:</span>
                        
                        <div className="space-y-2">
                          {[
                            {
                              id: 'emergency',
                              title: 'Deploy Emergency Reserves Buffer',
                              desc: `Withdraw ₹6,000 out of your ₹${(allocation.emergency || 0).toLocaleString()} Emergency category. Zero debt accrued.`,
                              eligible: Number(allocation.emergency) >= 6000
                            },
                            {
                              id: 'savings',
                              title: 'Liquidate Active Bank Savings',
                              desc: `Deduct ₹6,000 from secure Bank Savings category (current assets: ₹${(allocation.savings || 0).toLocaleString()}). Stalls compound growth.`,
                              eligible: Number(allocation.savings) >= 6000
                            },
                            {
                              id: 'wants',
                              title: 'Reallocate Direct Discretionary Wants',
                              desc: `Reduce Lifestyle Wants category by ₹6,000 (currently allocated: ₹${(allocation.entertainment || 0).toLocaleString()}).`,
                              eligible: Number(allocation.entertainment) >= 6000
                            },
                            {
                              id: 'debt',
                              title: 'Accumulate High-Expense Payday Credit (18% p.a.)',
                              desc: 'Current allocations untouched, but incurs a monthly drag and docks baseline group score (-5 pts).',
                              eligible: true
                            }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={!opt.eligible}
                              onClick={() => handleResolveDisaster(opt.id as any)}
                              className={`w-full p-3 text-left border rounded-none transition-all flex flex-col items-start gap-1 cursor-pointer
                                ${opt.eligible 
                                  ? 'hover:bg-slate-50 border-gray-250 hover:border-black' 
                                  : 'opacity-40 bg-gray-50 border-gray-200 cursor-not-allowed'
                                }
                              `}
                            >
                              <div className="flex justify-between w-full items-center">
                                <span className={`font-serif text-[11px] font-bold ${opt.eligible ? 'text-gray-900' : 'text-gray-400'}`}>{opt.title}</span>
                                {!opt.eligible && <span className="text-[8px] font-mono uppercase bg-red-100 text-red-800 px-1 py-0.5">Underfunded</span>}
                              </div>
                              <span className="text-[9px] text-gray-400 font-light font-mono leading-tight text-left">{opt.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setActiveSimEvent('none')}
                          className="px-4 py-2 hover:bg-gray-100 font-mono text-[9px] uppercase tracking-wider border border-gray-300 bg-white text-gray-500 cursor-pointer"
                        >
                          Cancel / Exit Action
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {activeSimEvent === 'opportunity' && (
                  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs no-print">
                    <div className="bg-white border-4 border-[#1A1A1A] w-full max-w-lg p-6 space-y-5 shadow-2xl relative animate-fade-in block">
                      <div className="absolute top-0 left-0 w-full h-2 bg-indigo-950" />
                      
                      <div className="space-y-1 mt-2">
                        <span className="text-[8px] font-mono text-indigo-900 font-bold uppercase tracking-widest block font-extrabold text-left">ACCREDITED SEBI PATHWAY ACCESS</span>
                        <h3 className="font-serif text-base font-black text-brand-navy flex items-center gap-2">
                          <TrendingUp className="w-5 h-5 text-indigo-900" />
                          STRATEGIC INVESTMENT: PROFESSIONAL CERTIFICATE
                        </h3>
                        <p className="text-[11px] text-gray-500 font-light leading-relaxed text-left">
                          Expand human capital metrics. Certified graduates bypass standard junior entry benchmarks, scoring high leadership capability profiles. Opportunity Cost: <strong className="text-indigo-900 font-mono">₹4,500</strong>.
                        </p>
                      </div>

                      {simEventError && (
                        <div className="p-3 bg-red-50 border border-red-200 text-red-950 text-[10px] font-mono font-bold leading-normal text-left">
                          ❌ {simEventError}
                        </div>
                      )}

                      <div className="space-y-2.5">
                        <span className="text-[8.5px] font-mono text-gray-500 block uppercase tracking-wider font-extrabold text-left">CHOOSE STRATEGIC DIRECTIVE:</span>
                        
                        <div className="space-y-2">
                          {[
                            {
                              id: 'savings',
                              title: 'Fund immediately via Liquid Savings',
                              desc: `Deploy ₹4,500 from your compound savings account (current balance: ₹${(allocation.savings || 0).toLocaleString()}). Permanent +10 boost to capability score.`,
                              eligible: Number(allocation.savings) >= 4500
                            },
                            {
                              id: 'investments',
                              title: 'Route out of Mutual Funds allocation',
                              desc: `Redirect ₹4,500 from long-term mutual investments (current balance: ₹${(allocation.investments || 0).toLocaleString()}). Permanent +8 boost to cohort engagement metric.`,
                              eligible: Number(allocation.investments) >= 4500
                            },
                            {
                              id: 'decline',
                              title: 'Bypass opportunity / Protect cash',
                              desc: 'Retain current reserves completely. Miss out on the certified valuation multiplier.',
                              eligible: true
                            }
                          ].map((opt) => (
                            <button
                              key={opt.id}
                              type="button"
                              disabled={!opt.eligible}
                              onClick={() => handleResolveOpportunity(opt.id as any)}
                              className={`w-full p-3 text-left border rounded-none transition-all flex flex-col items-start gap-1 cursor-pointer
                                ${opt.eligible 
                                  ? 'hover:bg-slate-50 border-gray-250 hover:border-black' 
                                  : 'opacity-40 bg-gray-50 border-gray-200 cursor-not-allowed'
                                }
                              `}
                            >
                              <div className="flex justify-between w-full items-center">
                                <span className={`font-serif text-[11px] font-bold ${opt.eligible ? 'text-gray-900' : 'text-gray-400'}`}>{opt.title}</span>
                                {!opt.eligible && <span className="text-[8px] font-mono uppercase bg-red-100 text-red-800 px-1 py-0.5">Underfunded</span>}
                              </div>
                              <span className="text-[9px] text-gray-400 font-light font-mono leading-tight text-left">{opt.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setActiveSimEvent('none')}
                          className="px-4 py-2 hover:bg-gray-100 font-mono text-[9px] uppercase tracking-wider border border-gray-300 bg-white text-gray-500 cursor-pointer"
                        >
                          Cancel / Exit Action
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                <div className="grid lg:grid-cols-12 gap-8 text-xs font-sans">
                  {/* Left Section: Needs vs Wants Categorized Slate (7 Columns) */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex justify-between items-center border-b border-gray-200 pb-2">
                      <h4 className="font-serif text-sm uppercase tracking-wider text-[#1A1A1A] font-extrabold">Allocations Ledger Sheet</h4>
                      <span className="font-mono text-[9px] bg-amber-50 text-[#A58039] border border-[#C5A059]/40 px-2 py-0.5 uppercase font-bold">BUDGET TOTAL: ₹55,000</span>
                    </div>

                    {/* NEEDS CATEGORY */}
                    <div className="space-y-3 bg-emerald-50/20 border border-emerald-950/10 p-4 relative pt-6">
                      <div className="absolute top-0 left-4 bg-emerald-800 text-white text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5">
                        Survival-Critical Needs (Fixed Expenses)
                      </div>
                      {[
                        { key: 'housing', label: 'Rent & essential utility services', min: 10000 },
                        { key: 'food', label: 'Groceries, hydration & nutritional raw foods', min: 5000 },
                        { key: 'transport', label: 'Local metro transit & commute clearances', min: 2000 },
                        { key: 'family', label: 'Hometown family support contributions', min: 0 }
                      ].map((field) => (
                        <div key={field.key} className="flex flex-col space-y-1">
                          <div className="flex justify-between items-center">
                            <label className="font-bold text-gray-700">{field.label}</label>
                            {field.min > 0 && <span className="text-[9px] text-[#A25F01] font-mono">Mandatory Min: ₹{field.min.toLocaleString()}</span>}
                          </div>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2.5 text-gray-400 font-mono">₹</span>
                            <input
                              type="number"
                              value={allocation[field.key as keyof typeof allocation] || ''}
                              onChange={(e) => {
                                const val = Math.max(0, parseInt(e.target.value) || 0);
                                setAllocation({ ...allocation, [field.key]: val });
                              }}
                              className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-emerald-600 focus:outline-none p-2.5 pl-7 text-xs rounded-none font-mono font-bold"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* WANTS CATEGORY */}
                    <div className="space-y-3 bg-amber-50/25 border border-amber-950/10 p-4 relative pt-6">
                      <div className="absolute top-0 left-4 bg-amber-700 text-white text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5">
                        Discretionary Wants (Lifestyle Outlays)
                      </div>
                      {[
                        { key: 'entertainment', label: 'Lifestyle, dining out, subscriptions & premium gadgets', min: 0 }
                      ].map((field) => (
                        <div key={field.key} className="flex flex-col space-y-1">
                          <label className="font-bold text-gray-700">{field.label}</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2.5 text-gray-400 font-mono">₹</span>
                            <input
                              type="number"
                              value={allocation[field.key as keyof typeof allocation] || ''}
                              onChange={(e) => {
                                const val = Math.max(0, parseInt(e.target.value) || 0);
                                setAllocation({ ...allocation, [field.key]: val });
                              }}
                              className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-amber-600 focus:outline-none p-2.5 pl-7 text-xs rounded-none font-mono font-bold"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* SAVINGS, SAFETY & FUTURE CATEGORY */}
                    <div className="space-y-3 bg-indigo-50/20 border border-indigo-950/10 p-4 relative pt-6">
                      <div className="absolute top-0 left-4 bg-indigo-950 text-white text-[8px] font-mono font-bold uppercase tracking-wider px-2 py-0.5">
                        Savings, Protective Insurance & Investments
                      </div>
                      {[
                        { key: 'emergency', label: 'Defensive Cash Reserves (Emergency Buffer)', min: 0, highlight: true },
                        { key: 'savings', label: 'Secure Bank Savings account (Guaranteed return)', min: 0 },
                        { key: 'investments', label: 'Long-term diversified mutual fund investments', min: 0 }
                      ].map((field) => (
                        <div key={field.key} className="flex flex-col space-y-1">
                          <label className="font-bold text-gray-700">{field.label}</label>
                          <div className="relative">
                            <span className="absolute left-3.5 top-2.5 text-gray-400 font-mono">₹</span>
                            <input
                              type="number"
                              value={allocation[field.key as keyof typeof allocation] || ''}
                              onChange={(e) => {
                                const val = Math.max(0, parseInt(e.target.value) || 0);
                                setAllocation({ ...allocation, [field.key]: val });
                              }}
                              className={`w-full bg-[#FCFCFB] border focus:outline-none p-2.5 pl-7 text-xs rounded-none font-mono font-bold
                                ${field.highlight ? 'border-[#C5A059] focus:border-[#C5A059]' : 'border-[#E5E5E0] focus:border-indigo-600'}
                              `}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right Section: Real-time visual split, feedback & Key Compounding lessons (5 Columns) */}
                  <div className="lg:col-span-5 space-y-6">
                    {/* Live Ledger Scoreboard */}
                    <div className="bg-[#1A1A1A] text-white p-5 space-y-4 border-b-2 border-[#C5A059] shadow-sm">
                      <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono block font-bold">LEDGER BALANCES AUDIT</span>
                      
                      <div className="space-y-3 font-mono text-[11px] pb-3 border-b border-white/10">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Monthly Net Income:</span>
                          <span className="font-bold text-[#FCFCFB]">₹55,000</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Total Sum Assigned:</span>
                          <span className="font-bold text-white">₹{totalAllocated.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-xs pt-1 border-t border-white/10">
                          <span className="font-bold">Balanced Difference:</span>
                          <span className={salaryDiff === 0 ? 'text-emerald-400 font-black' : 'text-red-400 font-black'}>
                            {salaryDiff === 0 ? 'Balanced (₹0)' : `₹${salaryDiff.toLocaleString()}`}
                          </span>
                        </div>
                      </div>

                      {/* Needs, Wants & Savings Ratio Analysis */}
                      <div className="space-y-3 text-[10.5px]">
                        <span className="text-[8px] font-mono text-gray-400 uppercase tracking-widest block">Active Ratios (50/30/20 Benchmark)</span>
                        
                        {/* Styled segmented distribution bar */}
                        <div className="h-4.5 bg-gray-800 w-full flex overflow-hidden border border-gray-700">
                          {totalAllocated > 0 ? (
                            <>
                              <div 
                                style={{ width: `${Math.min(100, (((Number(allocation.housing) + Number(allocation.food) + Number(allocation.transport) + Number(allocation.family)) / 55000) * 100))}%` }} 
                                className="bg-emerald-600 transition-all duration-300" 
                                title="Needs"
                              />
                              <div 
                                style={{ width: `${Math.min(100, ((Number(allocation.entertainment) / 55000) * 100))}%` }} 
                                className="bg-amber-600 transition-all duration-300" 
                                title="Wants"
                              />
                              <div 
                                style={{ width: `${Math.min(100, (((Number(allocation.emergency) + Number(allocation.savings) + Number(allocation.investments)) / 55000) * 100))}%` }} 
                                className="bg-indigo-600 transition-all duration-300" 
                                title="Savings & Safeguards"
                              />
                              {salaryDiff > 0 && (
                                <div 
                                  style={{ width: `${(salaryDiff / 55000) * 100}%` }} 
                                  className="bg-gray-700 transition-all duration-300 animate-pulse" 
                                  title="Unassigned Leftover"
                                />
                              )}
                            </>
                          ) : (
                            <div className="w-full text-center text-gray-500 text-[9px] py-0.5">Awaiting calibration</div>
                          )}
                        </div>

                        {/* Breakdown description */}
                        <div className="grid grid-cols-3 gap-2 font-mono text-[9px] text-gray-300 text-center">
                          <div className="border border-emerald-950 p-1.5 bg-emerald-950/20">
                            <span className="block text-emerald-400 font-bold">NEEDS</span>
                            <span className="font-bold text-[11px] text-white">
                              {(( (Number(allocation.housing) + Number(allocation.food) + Number(allocation.transport) + Number(allocation.family)) / 55000) * 100).toFixed(0)}%
                            </span>
                            <span className="block text-gray-500">Goal: &lt;50%</span>
                          </div>
                          <div className="border border-amber-950 p-1.5 bg-amber-950/20">
                            <span className="block text-amber-400 font-bold">WANTS</span>
                            <span className="font-bold text-[11px] text-white font-mono">
                              {((Number(allocation.entertainment) / 55000) * 100).toFixed(0)}%
                            </span>
                            <span className="block text-gray-500">Goal: &lt;30%</span>
                          </div>
                          <div className="border border-indigo-950 p-1.5 bg-[#1e1b4b]">
                            <span className="block text-indigo-400 font-bold">SAVINGS</span>
                            <span className="font-bold text-[11px] text-white font-mono">
                              {(((Number(allocation.emergency) + Number(allocation.savings) + Number(allocation.investments)) / 55000) * 100).toFixed(0)}%
                            </span>
                            <span className="block text-gray-500">Goal: &gt;20%</span>
                          </div>
                        </div>
                      </div>

                      {allocationFeedback && (
                        <div className="p-3 bg-white/5 border border-[#C5A059]/40 text-[11px] text-gray-200 leading-relaxed font-light whitespace-pre-line font-mono">
                          {allocationFeedback}
                        </div>
                      )}

                      <button
                        onClick={handleSalarySubmit}
                        className="w-full py-3 bg-[#C5A059] text-white hover:bg-[#A58039] font-bold uppercase text-[10px] tracking-wider rounded-none cursor-pointer border-none transition-all duration-250 flex items-center justify-center gap-1.5"
                      >
                        <ShieldCheck className="w-4 h-4 text-white" />
                        Complete Budget Evaluation
                      </button>
                    </div>

                    {/* IMPACT OF SAVING SMALL AMOUNTS REGULARLY (COMPLEX MATHEMATICAL VISUALIZER) */}
                    <div id="savings-compounding-visualizer" className="bg-white border border-gray-200 p-5 space-y-4">
                      <div className="border-b border-gray-100 pb-2">
                        <span className="text-[8px] font-mono text-[#A58039] tracking-widest uppercase font-bold block">Compound Study</span>
                        <h5 className="font-serif text-[12.5px] font-extrabold text-[#1A1A1A] flex items-center gap-1.5">
                          <TrendingUp className="w-4 h-4 text-[#C5A059]" />
                          The Impact of Regular Compounding Savings
                        </h5>
                        <p className="text-[10px] text-gray-400 font-light mt-0.5">
                          Analyze how small regular contributions expand under compound growth over multi-decade cycles.
                        </p>
                      </div>

                      <div className="space-y-4">
                        {/* Dynamic Compounding Multi-term table */}
                        <div className="space-y-2.5">
                          <span className="text-[9.5px] text-gray-600 block leading-normal font-semibold">
                            Projected future value of monthly savings of <strong className="text-brand-navy">₹{Math.max(500, Number(allocation.savings || 2000)).toLocaleString()}</strong>:
                          </span>

                          <div className="overflow-hidden border border-gray-150 font-mono text-[10px]">
                            <table className="w-full text-left border-collapse">
                              <thead>
                                <tr className="bg-[#F7F7F5] border-b border-gray-150 text-gray-500 text-[8.5px] uppercase font-bold">
                                  <th className="p-2 border-r border-gray-150">Timeline</th>
                                  <th className="p-2 border-r border-gray-150 text-center">Total Deposited</th>
                                  <th className="p-2 text-right text-indigo-900 font-bold">Compound Value (at 8.5% p.a.)</th>
                                </tr>
                              </thead>
                              <tbody>
                                {[1, 3, 5, 10, 20].map((years) => {
                                  const savedMonthly = Math.max(500, Number(allocation.savings || 2000));
                                  const rate = 0.085; // 8.5%
                                  const monthlyRate = rate / 12;
                                  const totalMonths = years * 12;
                                  
                                  // ordinary annuity formula
                                  const compoundVal = Math.floor(
                                    savedMonthly * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate)
                                  );
                                  const totalDeposited = savedMonthly * totalMonths;
                                  const growthMultiplier = (compoundVal / totalDeposited).toFixed(1);

                                  return (
                                    <tr key={years} className="border-b border-gray-100 hover:bg-gray-50/50">
                                      <td className="p-2 border-r border-gray-150 font-bold">{years} {years === 1 ? 'Year' : 'Years'}</td>
                                      <td className="p-2 border-r border-gray-150 text-center text-gray-550">₹{totalDeposited.toLocaleString()}</td>
                                      <td className="p-2 text-right bg-indigo-50/20 text-indigo-950 font-black">
                                        ₹{compoundVal.toLocaleString()}
                                        <span className="block text-[8px] text-emerald-800 font-bold mt-0.5">({growthMultiplier}x total deposits)</span>
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Summary of Key Learnings Block */}
                        <div className="bg-amber-50/20 border border-[#C5A059]/30 p-3.5 space-y-2.5">
                          <span className="text-[8px] font-mono text-[#A58039] font-bold uppercase tracking-widest block">Pedagogical Insights Checklist</span>
                          
                          <div className="space-y-2 text-[10.5px] leading-relaxed text-gray-650 font-light">
                            <p>
                              <strong className="text-[#1A1A1A] block font-bold">1. Pay Yourself First Rule:</strong>
                              Formulate emergency safe-reserves and long-term savings *prior* to designing discretionary wants like entertainment. This ensures resilient cash buffers.
                            </p>
                            <p>
                              <strong className="text-[#1A1A1A] block font-bold">2. Fixed vs Variable Ratios:</strong>
                              Fixed costs (housing and utilities) are structural commitments. High fixed weights severely restrict financial flexibility during dynamic income or health crises.
                            </p>
                            <p>
                              <strong className="text-[#1A1A1A] block font-bold">3. Consistency Multiplier:</strong>
                              Saving even small systematic sums regularly leads to logarithmic wealth-creation patterns via long-term compounding, insulating you from cost-of-living fluctuations.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ================= SIM 2: LIFE HAPPENS ================= */}
            {currentSimIndex === 1 && (
              <div className="space-y-6 animate-fade-in" id="sim-02-arena">
                <div className="p-4 bg-red-50 border border-red-200 text-xs text-red-950 font-sans leading-normal">
                  <strong className="text-red-800 font-bold">⚠️ CRITICAL EXPOSURE DETECTED:</strong> Sudden severe appendicitis afflicts your Lead Communication Architect. The hospital invoices an instantaneous <strong className="font-bold">₹15,000</strong> medical copay.
                </div>

                {!activeCrisisTriggered ? (
                  <div className="bg-[#F7F7F5] border border-gray-200 p-8 rounded-none text-center space-y-4">
                    <h4 className="font-serif text-lg font-bold text-brand-navy">Process Consequence Shock Parameters</h4>
                    <p className="text-xs text-gray-500 max-w-lg mx-auto">This button checks your Simulation 01 Emergency Fund allocation against the ₹15,000 copay deficit and displays dynamic results.</p>
                    <button
                      onClick={() => setActiveCrisisTriggered(true)}
                      className="px-6 py-3 bg-red-900 text-white hover:bg-red-950 font-mono text-[10px] uppercase tracking-widest font-bold border-none cursor-pointer"
                    >
                      Trigger Life Event Shock &rarr;
                    </button>
                  </div>
                ) : (
                  <div className="grid md:grid-cols-12 gap-8 animate-fade-in">
                    <div className="md:col-span-8 space-y-5 text-xs font-sans">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-[#1A1A1A] font-bold">Lab Worksheet 02: Crisis recovery Ledger</h4>
                      
                      <div className="space-y-4">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1.5">A. Crisis Response Statement (Process Medical Deficit)</label>
                          <textarea
                            placeholder="Detail how your team absorbed this ₹15,000 Medical fee..."
                            rows={3}
                            value={crisisSOPResponse}
                            onChange={(e) => setCrisisSOPResponse(e.target.value)}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-3 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1.5">B. Revised Allocations Structure (Next Month Plan)</label>
                          <textarea
                            placeholder="How will your allocations look next month to rebuild your emergency baseline?"
                            rows={3}
                            value={crisisSOPRevisedBudget}
                            onChange={(e) => setCrisisSOPRevisedBudget(e.target.value)}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-3 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1.5">C. Financial Recovery Plan (Future Shield)</label>
                          <textarea
                            placeholder="What rules or shields can protect your cohort from loan interest traps next season?"
                            rows={3}
                            value={crisisSOPRecovery}
                            onChange={(e) => setCrisisSOPRecovery(e.target.value)}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-3 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none"
                          />
                        </div>

                        <button
                          onClick={handleCrisisSOPHold}
                          className="w-full py-3 bg-[#1A1A1A] text-white hover:bg-gray-800 font-mono text-[10px] uppercase tracking-widest font-extrabold cursor-pointer border-none"
                        >
                          Submit Recovery Sheet to Ledger
                        </button>
                      </div>
                    </div>

                    <div className="md:col-span-4 bg-[#F7F7F5] border border-[#E5E5E0] p-5 h-fit space-y-4 font-mono text-xs">
                      <span className="text-[9px] uppercase tracking-wider text-red-800 block">LEDGER EXPOSURE ANALYSIS</span>
                      
                      <div className="space-y-2 border-t border-gray-200 pt-3">
                        <div className="flex justify-between">
                          <span>Medical cost:</span>
                          <strong>₹15,000</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>Your reserve fund:</span>
                          <span className="font-bold text-amber-800">₹{activeTeam.allocation.emergency.toLocaleString()}</span>
                        </div>
                        
                        <div className="border-t border-gray-200 pt-2 text-[11px]">
                          <strong>EXPOSURE DIAGNOSTIC:</strong>
                          {activeTeam.allocation.emergency >= 15000 ? (
                            <p className="text-emerald-800 font-sans mt-1">
                              ✓ RESILIENT! Your ₹{activeTeam.allocation.emergency.toLocaleString()} emergency fund absorbed the cost, maintaining zero high-interest personal debt.
                            </p>
                          ) : (
                            <p className="text-red-800 font-sans mt-1">
                              ⚠️ UNDER-PROTECTED: Your fund lacked ₹{(15000 - activeTeam.allocation.emergency).toLocaleString()}. You are structured with an instant high-interest personal loan at 24% annual APR.
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ================= SIM 3: SCAM DETECTION LAB ================= */}
            {currentSimIndex === 2 && (
              <div className="space-y-6 animate-fade-in" id="sim-03-arena">
                <div className="p-4 bg-[#F7F7F5] border-l-2 border-[#C5A059] text-xs leading-relaxed text-gray-650">
                  <strong className="text-brand-navy font-bold">Core Challenge:</strong> Uncover the structural indicators of consumer fraud. Review three anonymous investment submissions. Check indicators of Ponzi networks, guaranteed payouts, and task traps.
                </div>

                {/* Scams tabs selector */}
                <div className="designer-tabs-container" role="tablist" aria-label="Scam Assessment Tabs">
                  {INITIAL_SCAMS.map((s, index) => (
                    <button
                      key={s.id}
                      id={`btn-scam-tab-${s.id}`}
                      onClick={() => setActiveScamId(s.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                          e.preventDefault();
                          const nextIndex = (index + 1) % INITIAL_SCAMS.length;
                          document.getElementById(`btn-scam-tab-${INITIAL_SCAMS[nextIndex].id}`)?.focus();
                        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                          e.preventDefault();
                          const prevIndex = (index - 1 + INITIAL_SCAMS.length) % INITIAL_SCAMS.length;
                          document.getElementById(`btn-scam-tab-${INITIAL_SCAMS[prevIndex].id}`)?.focus();
                        } else if (e.key === 'Home') {
                          e.preventDefault();
                          document.getElementById(`btn-scam-tab-${INITIAL_SCAMS[0].id}`)?.focus();
                        } else if (e.key === 'End') {
                          e.preventDefault();
                          document.getElementById(`btn-scam-tab-${INITIAL_SCAMS[INITIAL_SCAMS.length - 1].id}`)?.focus();
                        } else if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActiveScamId(s.id);
                        }
                      }}
                      role="tab"
                      aria-selected={activeScamId === s.id ? "true" : "false"}
                      tabIndex={activeScamId === s.id ? 0 : -1}
                      className={`designer-tab-button ${activeScamId === s.id ? 'active' : ''}`}
                    >
                      {s.id.replace('scam-0', 'Scam 0')}
                    </button>
                  ))}
                </div>

                {/* Selected scam details */}
                {INITIAL_SCAMS.map((s) => {
                  if (s.id !== activeScamId) return null;
                  const isSubmitted = scamSubmitted.includes(s.id);
                  return (
                    <div key={s.id} className="grid md:grid-cols-12 gap-8 animate-fade-in text-xs font-sans">
                      
                      <div className="md:col-span-8 space-y-4">
                        <div className="bg-[#F7F7F5] p-5 border border-dashed border-gray-300">
                          <span className="text-[8px] font-mono uppercase bg-amber-100 border border-amber-200 text-amber-800 px-1.5 py-0.5 font-bold">EXTERNAL REPORT</span>
                          <h4 className="font-serif text-sm font-bold text-brand-navy mt-1.5">{s.title}</h4>
                          <p className="text-xs text-gray-600 mt-2 italic font-serif">"{s.description}"</p>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1.5">Action Stance Decision</label>
                          <div className="flex gap-2">
                            {['Invest', 'Decline', 'Report'].map((action) => (
                              <button
                                key={action}
                                type="button"
                                onClick={() => setScamChoices({ ...scamChoices, [s.id]: action as any })}
                                className={`flex-1 py-2 text-[10px] uppercase font-mono tracking-wider font-extrabold border transition-all cursor-pointer focus:outline-none
                                  ${scamChoices[s.id] === action 
                                    ? 'bg-[#1A1A1A] text-white border-brand-gold shadow-xs' 
                                    : 'bg-[#FCFCFB] text-gray-500 border-gray-200 hover:bg-gray-50'
                                  }
                                `}
                              >
                                {action}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-brand-navy mb-1.5">A. Written Red Flags Identification Checklist & Justification</label>
                          <textarea
                            placeholder="Draft your diagnostic notes. Which specific indicators (MLM recruitment, guaranteed 2% daily, unregistered status) reveal fraud?"
                            rows={3}
                            value={scamAnalyses[s.id] || ''}
                            onChange={(e) => setScamAnalyses({ ...scamAnalyses, [s.id]: e.target.value })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-3 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none"
                          />
                        </div>

                        <button
                          onClick={() => handleScamSubmit(s.id)}
                          className="w-full py-3 bg-[#1A1A1A] text-white hover:bg-gray-800 font-mono text-[10px] uppercase tracking-widest font-bold cursor-pointer border-none"
                        >
                          Submit Scam Assessment Note
                        </button>
                      </div>

                      <div className="md:col-span-4 bg-[#F7F7F5] p-5 h-fit border border-[#E5E5E0] space-y-4">
                        <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono block">COMPLIANCE DIAGNOSTIC</span>
                        
                        {isSubmitted ? (
                          <div className="bg-white p-3 border border-gray-200 animate-fade-in font-mono text-[11px] leading-relaxed">
                            <span className="text-emerald-800 font-extrabold font-mono text-[9px] block">✓ FILE SYNCHRONIZED</span>
                            <div className="mt-1">
                              Stance Selected: <strong className="text-brand-navy">{scamChoices[s.id]}</strong>
                            </div>
                            <div className="text-[10px] text-gray-450 mt-1 font-sans leading-normal">
                              {scamChoices[s.id] === 'Invest' ? (
                                <span className="text-rose-900 font-bold block">⚠️ AUDIT FAILED: Cohort capital allocated directly to pyramid structures. Core basis penalized.</span>
                              ) : (
                                <span className="text-emerald-900 block">✓ CORRECT: Defended cohort from fraudulent capital drainage. Excellent due diligence.</span>
                              )}
                            </div>
                          </div>
                        ) : (
                          <p className="text-[11px] text-gray-500 font-light leading-normal">
                            Submit your scam assessments to unlock compliance evaluations and record behavioral risk marks.
                          </p>
                        )}
                      </div>

                    </div>
                  );
                })}
              </div>
            )}

            {/* ================= SIM 4: WEALTH CREATION LAB ================= */}
            {currentSimIndex === 3 && (
              <div className="space-y-6 animate-fade-in" id="sim-04-arena">
                <div className="p-4 bg-[#F7F7F5] border-l-2 border-brand-gold text-xs leading-relaxed text-gray-650">
                  <strong className="text-brand-navy">Core Challenge:</strong> Capital division under inflation pressures. Allocate <strong className="text-brand-navy font-bold">₹10,00,000</strong> baseline across bank savings, Sovereign Gold protectors, mutual indexing, and liquid equity. Build a diversified barrier.
                </div>

                {/* D3 Stock History Interactive Terminal */}
                <StockHistoryChart />

                <div className="grid md:grid-cols-2 gap-8 text-xs font-sans">
                  {/* Wealth inputs */}
                  <div className="space-y-4">
                    <h4 className="font-serif text-xs uppercase tracking-wider text-brand-navy font-bold">Diversified Assets</h4>
                    
                    {[
                      { key: 'emergencyFund', label: 'Liquid Savings emergency buffer', step: 25000 },
                      { key: 'insurance', label: 'Term life health safety contracts', step: 25000 },
                      { key: 'gold', label: 'Sovereign Physical Gold', step: 25000 },
                      { key: 'mutualFunds', label: 'Broad index liquid Mutual Funds', step: 25000 },
                      { key: 'stocks', label: 'Direct high growth speculative stocks', step: 25000 }
                    ].map((field) => (
                      <div key={field.key} className="flex flex-col space-y-1">
                        <label className="font-semibold text-gray-700">{field.label}</label>
                        <input
                          type="number"
                          step={field.step}
                          value={wealthAllocation[field.key as keyof typeof wealthAllocation]}
                          onChange={(e) => {
                            const val = Math.max(0, parseInt(e.target.value) || 0);
                            setWealthAllocation({ ...wealthAllocation, [field.key]: val });
                          }}
                          className="bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-2.5 text-xs focus:ring-0 focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Wealth calculations */}
                  <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-6 h-fit space-y-5">
                    <span className="text-[9px] uppercase tracking-wider text-[#A58039] font-mono block">CAPITALIZED LEDGER SHEET</span>
                    
                    <div className="space-y-3 font-mono text-[11px] border-b border-gray-200 pb-4">
                      <div className="flex justify-between">
                        <span>Pooled investment baseline:</span>
                        <span className="font-bold">₹10,00,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Assigned allocation:</span>
                        <span className="font-bold">₹{totalWealthAllocated.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-200 pt-2 text-xs font-sans font-semibold">
                        <span>Remaining to allocate:</span>
                        <span className={wealthDiff === 0 ? 'text-emerald-800' : 'text-red-800 font-bold'}>
                          ₹{wealthDiff.toLocaleString()}
                        </span>
                      </div>
                    </div>

                    {wealthFeedback && (
                      <div className="p-3 bg-white border border-[#E5E5E0] text-[11px] leading-relaxed text-gray-600 font-light">
                        {wealthFeedback}
                      </div>
                    )}

                    <button
                      onClick={submitWealthAllocation}
                      className="w-full py-3 bg-[#1A1A1A] text-white hover:bg-gray-800 font-bold uppercase text-[10px] tracking-wider rounded-none cursor-pointer border-none"
                    >
                      File Wealth Allocation
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* ================= SIM 5: YOUNG INVESTOR CHALLENGE ================= */}
            {currentSimIndex === 4 && (() => {
              return (
                <div className="space-y-8 animate-fade-in" id="sim-05-arena">
                  
                  {/* Horizonal 5-round Competition progress track */}
                  <div className="flex bg-[#F7F7F5] border border-[#E5E5E0] overflow-x-auto whitespace-nowrap p-2 font-mono text-[10px]">
                    {[
                      { round: 1, label: 'Round 1: Diligence' },
                      { round: 2, label: 'Round 2: Portfolio' },
                      { round: 3, label: 'Round 3: Macro Event' },
                      { round: 4, label: 'Round 4: Reaction' },
                      { round: 5, label: 'Round 5: Room Defense' }
                    ].map((r) => (
                      <button
                        key={r.round}
                        onClick={() => {
                          // Force linear completion gates if needed or select freely
                          setCompetitionRound(r.round as any);
                        }}
                        className={`px-4 py-2 text-[9.5px] uppercase font-black border transition-all cursor-pointer mr-2 last:mr-0 rounded-none focus:outline-none
                          ${competitionRound === r.round
                            ? 'bg-[#1A1A1A] text-white border-brand-gold shadow-md font-black'
                            : 'bg-white text-gray-900 border-gray-400 hover:bg-gray-150 hover:text-black hover:border-black font-extrabold'
                          }
                        `}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>

                  {/* COMP WRITER AREA 1: ROUND 1 DUE DILIGENCE */}
                  {competitionRound === 1 && (
                    <div className="space-y-6 animate-fade-in">
                      <div className="p-4 bg-amber-50/40 border border-amber-200/50 text-xs leading-relaxed text-gray-650 rounded-none">
                        <strong className="text-brand-navy">ROUND 01: MANDATORY SIX-STAGE BUSINESS DUE DILIGENCE.</strong> You must analyze businesses through all six stages before commitment gates render stances active.
                      </div>

                      {/* Business Selectors */}
                      <div className="flex border-b border-gray-200 overflow-x-auto whitespace-nowrap pb-1.5 gap-2 scrollbar-none">
                        {INITIAL_BUSINESSES.map((biz) => (
                          <button
                            key={biz.id}
                            onClick={() => {
                              setActiveBizId(biz.id);
                              setCurrentDiligenceStage(0);
                            }}
                            className={`px-3 py-1.5 text-[10px] font-mono uppercase font-black border rounded-none cursor-pointer focus:outline-none transition-all
                              ${activeBizId === biz.id 
                                ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] font-black shadow-sm' 
                                : 'bg-white text-gray-900 border-gray-400 hover:bg-gray-150 hover:text-black hover:border-black font-extrabold'
                              }
                            `}
                          >
                            {biz.name}
                          </button>
                        ))}
                      </div>

                      {INITIAL_BUSINESSES.map((b) => {
                        if (b.id !== activeBizId) return null;
                        
                        const diligenceStagesList = [
                          { title: 'Stage 1: Business Operations Model', text: b.overview.businessModel, meta: `Industry position: ${b.overview.marketPosition}. Headquarters: Bangalore.` },
                          { title: 'Stage 2: CAG-based Revenue Dynamics', text: `Base Annual Sales generated at ₹${b.metrics.revenue}. Overarching historical base: "${b.history.growthJourney}"`, meta: `Revenue CAGR: ${b.metrics.growthRate}` },
                          { title: 'Stage 3: Operating Margins & Profitability', text: `Our net operating yield: ${b.metrics.profitMargin}. Core operational profitability guidelines: ${b.financialSnapshot.profitabilityTrend}`, meta: `Margin limits: Healthy operational yield.` },
                          { title: 'Stage 4: Liabilities & Debt-To-Equity Moat', text: `Debt reported: ₹${b.metrics.debt}. Total leverage liabilities profiles are modeled inside the institutional archives. Check risk document variables: "${b.investorDocuments.riskAnalysis || 'Secure limits.'}"`, meta: `Total Liabilities Debt: ₹${b.metrics.debt}` },
                          { title: 'Stage 5: Competitive moats & customer base loyalty', text: `Competitive advantages of scale combined with robust industry status: key strengths include "${b.strengths.join(', ')}". Leader Profile: CEO ${b.leadership.ceo}.`, meta: `Market power: Strong competitive position.` },
                          { title: 'Stage 6: Regulatory Scaling & Outstanding Outlook', text: `Future Outlook & Opportunities: "${b.investorDocuments.marketOutlook}". Key opportunities: ${b.marketConditions.futureOpportunities.join(', ')}.`, meta: `Future outlook scaling index.` }
                        ];

                        const activeStageData = diligenceStagesList[currentDiligenceStage];
                        const isCert = certifiedBizs.includes(b.id);
                        const isBizSub = bizSubmitted.includes(b.id);

                        return (
                          <div key={b.id} className="space-y-6 animate-fade-in font-sans text-xs">
                            
                            {/* Six-Stage Wizard Tracker Progress */}
                            <div className="flex justify-between items-center bg-[#F7F7F5] border border-gray-200 p-4">
                              <div>
                                <span className="text-[8px] font-mono uppercase text-[#A58039]">Due Diligence Wizard</span>
                                <h5 className="font-serif font-bold text-xs mt-0.5">{activeStageData.title}</h5>
                                <p className="text-[10px] text-gray-500 mt-0.5">{activeStageData.meta}</p>
                              </div>
                              <span className="font-mono text-xs font-bold text-slate-800">STAGE {currentDiligenceStage + 1} OF 6</span>
                            </div>

                            <div className="p-5 border border-[#E5E5E0] bg-white text-xs leading-relaxed text-gray-700 select-none">
                              {activeStageData.text}
                            </div>

                            <div className="flex justify-between">
                              <div className="flex gap-1.5">
                                {diligenceStagesList.map((_, sIdx) => (
                                  <button
                                    key={sIdx}
                                    onClick={() => setCurrentDiligenceStage(sIdx)}
                                    className={`w-4.5 h-4.5 text-[9px] font-bold rounded-none border font-mono flex items-center justify-center cursor-pointer focus:outline-none
                                      ${currentDiligenceStage === sIdx ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' : 'bg-transparent text-gray-400 border-gray-200 hover:text-gray-600'}
                                    `}
                                  >
                                    {sIdx + 1}
                                  </button>
                                ))}
                              </div>

                              <button
                                onClick={() => handleConfirmStage(b.id, currentDiligenceStage)}
                                className="px-4 py-2 bg-slate-900 hover:bg-black text-white font-mono text-[9px] uppercase tracking-wider font-extrabold cursor-pointer border-none"
                              >
                                {currentDiligenceStage === 5 ? '✓ Certify Due Diligence' : 'Confirm Stage & Proceed &rarr;'}
                              </button>
                            </div>

                            {/* COMMIT GATE: Locked unless certified */}
                            <div className="border-t border-[#E5E5E0] pt-6 space-y-4">
                              <h4 className="font-serif text-sm font-bold text-[#1A1A1A] flex items-center gap-1.5">
                                {!isCert ? <Lock className="w-4 h-4 text-amber-600" /> : <Eye className="w-4 h-4 text-emerald-600" />}
                                Commitment Gate (Stance & Written Defense Reasoning)
                              </h4>

                              {!isCert ? (
                                <div className="p-4 bg-amber-50 border border-amber-200 text-[11px] leading-relaxed text-amber-950 font-medium">
                                  ⚠️ STSTUS: LOCKED. You are legally barred from filing investment stance commitments on {b.name} until your Strategy and Risk Leads verify research across all 6 diligence stages.
                                </div>
                              ) : isBizSub ? (
                                <div className="p-4 bg-emerald-50 border border-emerald-250 text-emerald-950 rounded-none font-mono">
                                  ✓ DECISION RECORDED: {bizDecisions[b.id]}. Defense Notes filed in the principal's ledger.
                                </div>
                              ) : (
                                <div className="space-y-4 animate-fade-in">
                                  <div>
                                    <label className="block font-bold mb-1.5 text-[#1A1A1A]">Selection Stance</label>
                                    <div className="flex gap-2">
                                      {['Invest', 'Hold', 'Avoid'].map((stance) => (
                                        <button
                                          key={stance}
                                          type="button"
                                          onClick={() => setBizDecisions({ ...bizDecisions, [b.id]: stance as any })}
                                          className={`flex-1 py-2 text-[10px] uppercase font-mono tracking-wider font-bold border cursor-pointer focus:outline-none transition-all
                                            ${bizDecisions[b.id] === stance 
                                              ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-xs' 
                                              : 'bg-[#FCFCFB] text-gray-500 border-gray-200 hover:bg-gray-50'
                                            }
                                          `}
                                        >
                                          {stance}
                                        </button>
                                      ))}
                                    </div>
                                  </div>

                                  <div>
                                    <label className="block font-bold mb-1.5 text-[#1A1A1A]">Evidence-Backed balance sheet reasoning (Minimum 40 characters)</label>
                                    <textarea
                                      placeholder="Present a solid, analytical justification using numbers, growth trend lines, and debt ratios..."
                                      rows={3}
                                      value={bizReasonings[b.id] || ''}
                                      onChange={(e) => setBizReasonings({ ...bizReasonings, [b.id]: e.target.value })}
                                      className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-3 focus:outline-none focus:border-brand-navy rounded-none"
                                    />
                                    <span className="text-[9px] text-gray-400 block mt-1 font-mono">Character count: {bizReasonings[b.id]?.length || 0} / 40 min</span>
                                  </div>

                                  <button
                                    onClick={() => handleBizSubmit(b.id)}
                                    className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-mono text-[9px] uppercase tracking-widest font-extrabold cursor-pointer border-none"
                                  >
                                    Lock Investment Decision Stance
                                  </button>
                                </div>
                              )}
                            </div>

                            <button
                              onClick={() => {
                                if (bizSubmitted.length >= 1) {
                                  setCompetitionRound(2);
                                } else {
                                  alert('Lock at least one corporate resolution in Round 1 before advancing to construction.');
                                }
                              }}
                              className="w-full py-2 border border-[#1A1A1A] text-[#1A1A1A] font-bold uppercase text-[9px] tracking-wider rounded-none cursor-pointer focus:outline-none hidden md:block"
                            >
                              Advance To Round 2: Portfolio Construction &rarr;
                            </button>

                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* COMP WRITER AREA 2: ROUND 2 PORTFOLIO CONSTRUCTION */}
                  {competitionRound === 2 && (
                    <div className="space-y-6 animate-fade-in font-sans text-xs">
                      <div className="p-4 bg-[#F7F7F5] border-l-2 border-[#C5A059] text-xs leading-relaxed text-gray-650 rounded-none">
                        <strong className="text-brand-navy">ROUND 02: VIRUTAL PORTFOLIO ALLOCATION (₹10 LAKH BASELINE).</strong> Equalize allocations across standard protective buffers and direct speculative equities to maximize structural score criteria.
                      </div>

                      <div className="grid md:grid-cols-2 gap-8">
                        {/* Alloc inputs */}
                        <div className="space-y-4">
                          <h4 className="font-serif text-xs uppercase tracking-wider text-black font-extrabold">Construct Safe Buffer</h4>
                          {[
                            { key: 'emergency', label: 'Cash Emergency reserves (in mutual bank)' },
                            { key: 'insurance', label: 'Medical safety Term contracts' },
                            { key: 'gold', label: 'Sovereign Physical Gold reserves' },
                            { key: 'mutualFunds', label: 'Broad market mutual funds' },
                            { key: 'stocks', label: 'High risk direct equities' }
                          ].map((field) => (
                            <div key={field.key} className="flex justify-between items-center border-b border-gray-100 pb-2">
                              <span className="text-xs text-gray-650">{field.label}:</span>
                              <span className="font-mono font-bold">₹{compPortfolio[field.key as keyof typeof compPortfolio].toLocaleString()}</span>
                            </div>
                          ))}
                        </div>

                        <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-6 h-fit space-y-4">
                          <span className="text-[9px] uppercase tracking-wider text-[#A58039] font-mono block">Macro Trigger Simulator</span>
                          <h5 className="font-serif text-xs font-bold text-brand-navy mt-1">Select Incoming Macro Event Chance:</h5>
                          <p className="text-[10px] text-gray-500 leading-normal mb-4 font-light">Select one of four unexpected macro shock events below to trigger the Round 3 model simulation.</p>
                          
                          <div className="grid grid-cols-2 gap-2">
                            {[
                              { id: 'slowdown', label: 'Industry slowdown' },
                              { id: 'competitor', label: 'New competitor entry' },
                              { id: 'uncertain', label: 'Economic uncertainty' },
                              { id: 'opportunity', label: 'Solar breakthrough' }
                            ].map((ev) => (
                              <button
                                key={ev.id}
                                onClick={() => handleTriggerMacroEvent(ev.id as any)}
                                className="p-2.5 bg-white border border-gray-200 text-[10px] leading-tight font-extrabold text-brand-navy uppercase font-mono hover:bg-gray-50 transition-all rounded-none cursor-pointer focus:outline-none"
                              >
                                {ev.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COMP WRITER AREA 3 & 4: PORTFOLIO ADJUSTMENT */}
                  {competitionRound === 4 && (
                    <div className="space-y-6 animate-fade-in font-sans text-xs">
                      <div className="p-4 bg-orange-50 border border-orange-200 text-orange-950 font-sans leading-normal">
                        <strong className="text-orange-850 font-bold">⚠️ ROUND 03 SHOCK REPORT:</strong> 
                        {round3Event === 'slowdown' && 'Systemic industrial recession! Supply demand bottlenecks devalue डायरेक्ट equity baselines immediately by 30%. Defensive Gold holds constant.'}
                        {round3Event === 'competitor' && 'New multi-national entrant floods Bangalore market with venture-backed pricing. Direct stocks under pressure.'}
                        {round3Event === 'uncertain' && 'Reserve banking alters repo limits suddenly, causing sovereign debt volatilities and equity drawdowns.'}
                        {round3Event === 'opportunity' && 'Regional grid investments trigger clean tech boom! SolarVeda operations valuation spikes up by 45%.'}
                      </div>

                      <div className="grid md:grid-cols-2 gap-8 text-xs font-sans">
                        <div className="space-y-3">
                          <h4 className="font-serif text-xs uppercase tracking-widest text-[#1A1A1A] font-bold">ROUND 04: Reactive portfolio Adjustments (Rebalance ledger)</h4>
                          <p className="text-[11px] text-gray-500 leading-normal font-light">
                            Allocate liquidity from emergency reserves into indices/stocks or gold to mitigate risk variables before lock defense rounds.
                          </p>

                          <div className="space-y-4 border-t border-gray-150 pt-4">
                            {[
                              { key: 'gold', label: 'Safe-Haven Sovereign Gold' },
                              { key: 'mutualFunds', label: 'Indexing Mutual Funds' },
                              { key: 'stocks', label: 'Direct Speculative Equity' }
                            ].map((item) => (
                              <div key={item.key} className="flex justify-between items-center text-xs">
                                <span className="font-semibold text-gray-750">{item.label} (₹{compPortfolio[item.key as keyof typeof compPortfolio].toLocaleString()}):</span>
                                <div className="flex gap-1.5">
                                  <button
                                    onClick={() => handleReactPortfolio(item.key as any, 'add')}
                                    className="px-2 py-1 bg-emerald-50 border border-emerald-300 text-emerald-800 font-bold cursor-pointer font-mono"
                                  >
                                    + ₹50k
                                  </button>
                                  <button
                                    onClick={() => handleReactPortfolio(item.key as any, 'reduce')}
                                    className="px-2 py-1 bg-rose-50 border border-rose-300 text-rose-800 font-bold cursor-pointer font-mono"
                                  >
                                    - ₹50k
                                  </button>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-6 h-fit space-y-4">
                          <span className="text-[10px] font-mono text-[#C5A059] block uppercase">Current Cash reserves:</span>
                          <div className="text-xl font-bold font-mono">₹{compPortfolio.emergency.toLocaleString()}</div>
                          
                          <button
                            onClick={() => {
                              setRound4Adjusted(true);
                              setCompetitionRound(5);
                            }}
                            className="w-full py-2.5 bg-brand-navy text-white hover:bg-slate-900 font-mono text-[9px] uppercase tracking-widest font-bold cursor-pointer border-none"
                          >
                            Lock Portfolio & proceed to Defense &rarr;
                          </button>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* COMP WRITER AREA 5: INVESTMENT DEFENSE & SCORING */}
                  {competitionRound === 5 && (
                    <div className="space-y-6 animate-fade-in">
                      <div className="p-4 bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 font-sans leading-relaxed">
                        <strong className="text-emerald-800 font-extrabold uppercase text-[10px] block mb-1">✓ PORTFOLIO LOCKED. FINAL ROUND 05: PRESENTATION BOARDROOM ROUNDS.</strong> 
                        Teams publicly defend asset divisions before school facilitators. Record evidence-backed statements in the auditorium log before compiling the final evaluative grade.
                      </div>

                      <div className="grid md:grid-cols-12 gap-8 text-xs font-sans">
                        <div className="md:col-span-8 space-y-5">
                          <h4 className="font-serif text-xs uppercase tracking-widest text-[#1A1A1A] font-bold">1. Written Portfolio Defense Notes (Minimum 40 characters)</h4>
                          
                          <div className="space-y-4">
                            <textarea
                              placeholder="Type courtroom-ready arguments why your allocation is professional, disciplined, and resilient..."
                              rows={4}
                              value={boardroomDefenseInput}
                              onChange={(e) => setBoardroomDefenseInput(e.target.value)}
                              className="w-full bg-[#F7F7F5] border border-[#E5E5E0] p-4 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none"
                            />
                            <span className="text-[9px] text-gray-400 block font-mono">Character count: {boardroomDefenseInput.length} / 40 min</span>

                            <button
                              onClick={handleCompileCompScore}
                              className="w-full py-3 bg-[#1A1A1A] text-white hover:bg-gray-800 font-mono text-[10px] uppercase tracking-widest font-extrabold cursor-pointer border-none"
                            >
                              Compile Academic Evaluation Score
                            </button>
                          </div>
                        </div>

                        {/* HIGH CONTRAST ACADEMIC EVALUATION RESULTS GRID */}
                        <div className="md:col-span-4 bg-slate-900 text-white p-6 h-fit border border-slate-950 rounded-none space-y-5">
                          <span className="text-[8px] uppercase tracking-widest text-[#C5A059] font-mono block">AUDIT REPORT CARD</span>
                          
                          {compFeedbackReport ? (
                            <div className="space-y-4 animate-fade-in font-sans text-xs">
                              <div className="text-center pb-4 border-b border-gray-850">
                                <span className="text-[9px] uppercase tracking-widest text-gray-400 block font-mono">Average Evaluation Score</span>
                                <span className="text-4xl font-extrabold font-serif text-[#C5A059] block mt-1">{compFeedbackReport.average}%</span>
                                <span className="text-[9px] text-emerald-400 font-mono tracking-wider uppercase block mt-1">DISTINGUISHED PLAN</span>
                              </div>

                              <div className="space-y-2 text-[10px] font-mono">
                                <div className="flex justify-between">
                                  <span>Diligence Rigor:</span>
                                  <span>{compFeedbackReport.rigor}/100</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Reasoning Depth:</span>
                                  <span>{compFeedbackReport.depth}/100</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Risk Awareness:</span>
                                  <span>{compFeedbackReport.risk}/100</span>
                                </div>
                                <div className="flex justify-between">
                                  <span>Allocation Balance:</span>
                                  <span>{compFeedbackReport.balance}/100</span>
                                </div>
                              </div>

                              <p className="text-[10px] leading-normal font-light text-gray-300 border-t border-gray-850 pt-3">
                                {compFeedbackReport.summary}
                              </p>
                            </div>
                          ) : (
                            <p className="text-[11px] text-gray-405 font-light leading-normal leading-relaxed font-sans font-light">
                              Academic evaluation criteria rates analysis rigor, diversification safety buffers, and justification length. Luck has zero impact on output grades.
                            </p>
                          )}
                        </div>

                      </div>
                    </div>
                  )}

                </div>
              );
            })()}

            {/* Structured Team reflections container box (Bottom aligned standard feature) */}
            <div className="border-t border-[#E5E5E0] pt-6 mt-10">
              <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono block mb-2 font-mono">CONTINUOUS REFLECTION LOG</span>
              
              <div className="flex items-start gap-4 p-4 bg-[#F7F7F5] border border-gray-200">
                <ShieldCheck className="w-5 h-5 text-[#C5A059] mt-0.5" />
                <div className="space-y-1.5 flex-1">
                  <span className="text-[9px] tracking-wider text-slate-800 font-bold uppercase block leading-none">Classroom Consensus Reflex Prompt:</span>
                  
                  <div className="text-[11px] font-serif leading-relaxed text-[#1A1A1A] italic">
                    {currentSimIndex === 0 && '"Explain how setting Rent parameters first protects the savings base."'}
                    {currentSimIndex === 1 && '"What risks did we completely ignore prior to the health crisis?"'}
                    {currentSimIndex === 2 && '"Define three indicators that separate scams from registered investments."'}
                    {currentSimIndex === 3 && '"Contrast single-stock equity volatility with diversified broad mutual funds."'}
                    {currentSimIndex === 4 && '"Defend your stance with balance sheet debt margins and long-term moats."'}
                  </div>

                  <p className="text-[10px] text-gray-500 font-sans font-light mt-2 leading-relaxed">
                    * Written notes entered in the <strong>📁 Interactive Workbook</strong> tab are synchronized directly to Facilitator growth summaries and Principal review reports in real-time.
                  </p>
                </div>
              </div>
            </div>

          </div>
          </fieldset>
        </div>

      </div>
    </div>
  );
}

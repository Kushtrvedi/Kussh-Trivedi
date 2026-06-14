import React, { useState } from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  BookOpen, 
  Download, 
  Users, 
  ChevronRight, 
  CheckCircle2, 
  HelpCircle,
  FileText,
  Sparkles,
  RefreshCw,
  Info
} from 'lucide-react';

// Interfaces for cohort data
interface CohortData {
  id: string;
  name: string;
  size: number;
  presentBiasRate: number; // % who spend aggressively
  forensicAccuracy: number; // % red flags identified in scam lab
  avgStocksAllocation: number; // % in specular stock market
  debtCycleTrapPercentage: number; // % who end up in high interest debt
  strategyDistribution: {
    save: number;
    spend: number;
    reserve: number;
    balanced: number;
  };
  scamLabIdentifiedFlags: {
    fixedYield: number;
    referrals: number;
    offshore: number;
  };
  p5StanceDistribution: {
    invest: number;
    hold: number;
    avoid: number;
  };
}

const COHORTS: CohortData[] = [
  {
    id: 'all',
    name: "All Grade 12 Cohorts (Aggregate)",
    size: 50,
    presentBiasRate: 64,
    forensicAccuracy: 72,
    avgStocksAllocation: 48,
    debtCycleTrapPercentage: 58,
    strategyDistribution: { save: 15, spend: 35, reserve: 20, balanced: 30 },
    scamLabIdentifiedFlags: { fixedYield: 92, referrals: 78, offshore: 46 },
    p5StanceDistribution: { invest: 55, hold: 25, avoid: 20 }
  },
  {
    id: 'sec-a',
    name: "Section A - Advanced Business Stream",
    size: 18,
    presentBiasRate: 44,
    forensicAccuracy: 88,
    avgStocksAllocation: 52,
    debtCycleTrapPercentage: 38,
    strategyDistribution: { save: 22, spend: 17, reserve: 33, balanced: 28 },
    scamLabIdentifiedFlags: { fixedYield: 98, referrals: 94, offshore: 72 },
    p5StanceDistribution: { invest: 67, hold: 17, avoid: 16 }
  },
  {
    id: 'sec-b',
    name: "Section B - FinTech Classroom Pilot",
    size: 16,
    presentBiasRate: 75,
    forensicAccuracy: 62,
    avgStocksAllocation: 55,
    debtCycleTrapPercentage: 68,
    strategyDistribution: { save: 12, spend: 44, reserve: 12, balanced: 32 },
    scamLabIdentifiedFlags: { fixedYield: 88, referrals: 69, offshore: 29 },
    p5StanceDistribution: { invest: 50, hold: 31, avoid: 19 }
  },
  {
    id: 'sec-c',
    name: "Section C - Liberal Arts Division",
    size: 16,
    presentBiasRate: 73,
    forensicAccuracy: 66,
    avgStocksAllocation: 37,
    debtCycleTrapPercentage: 69,
    strategyDistribution: { save: 11, spend: 44, reserve: 16, balanced: 29 },
    scamLabIdentifiedFlags: { fixedYield: 90, referrals: 71, offshore: 37 },
    p5StanceDistribution: { invest: 48, hold: 27, avoid: 25 }
  }
];

export default function SimulationInsights() {
  const [selectedCohortId, setSelectedCohortId] = useState<string>('all');
  const [activeInsightView, setActiveInsightView] = useState<'overview' | 'p1' | 'p2' | 'p3' | 'p4' | 'p5'>('overview');
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const cohort = COHORTS.find(c => c.id === selectedCohortId) || COHORTS[0];

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  };

  const handlePrint = () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) return;
    
    const html = `
      <html>
        <head>
          <title>REYOU Education - Cohort Simulation Insights [${cohort.name.toUpperCase()}]</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;0,700;1,400&family=JetBrains+Mono&display=swap');
            body { font-family: "Inter", -apple-system, sans-serif; padding: 40px; color: #1A1A19; line-height: 1.5; max-width: 850px; margin: 0 auto; }
            h1 { font-family: "Playfair Display", Georgia, serif; font-size: 28px; margin-bottom: 5px; color: #111; text-transform: uppercase; border-bottom: 2px solid #C5A059; padding-bottom: 12px; }
            h2 { font-family: "Playfair Display", Georgia, serif; font-size: 18px; color: #1A1A1A; margin-top: 35px; border-bottom: 1px solid #E5E5E0; padding-bottom: 5px; text-transform: uppercase; }
            h3 { font-size: 13px; font-weight: 600; margin-top: 20px; color: #333; text-transform: uppercase; font-family: "JetBrains Mono", monospace; }
            p { font-size: 12px; color: #4A4A49; line-height: 1.6; }
            .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin: 20px 0; }
            .stat-card { border: 1px solid #E5E5E0; padding: 15px; border-left: 3px solid #C5A059; background: #FCFCFB; }
            .stat-num { font-size: 24px; font-weight: 700; color: #1A1A1A; font-family: "Playfair Display", serif; }
            .meta { font-size: 9px; font-weight: bold; color: #A58039; font-family: "JetBrains Mono", monospace; text-transform: uppercase; }
            .recommendation-box { background: #1A1A1A; color: white; padding: 20px; font-size: 11px; margin-top: 25px; border-left: 4px solid #C5A059; }
          </style>
        </head>
        <body>
          <span class="meta">REYOU EDUCATION GROUP &bull; FACULTY INSIGHTS BRIEF</span>
          <h1>Simulation Intelligence Diagnostics</h1>
          <p><strong>Cohort Profile:</strong> ${cohort.name} (${cohort.size} Student Candidates Evaluated)</p>
          <p>This diagnosis maps simulated decisions against standard OECD regional wealth protections to isolate cognitive biases, systemic risk mispricing, and critical knowledge gaps before final classroom graduation.</p>
          
          <div class="grid">
            <div class="stat-card">
              <span class="meta">PRESENT-BIAS EXPOSURE</span>
              <div class="stat-num">${cohort.presentBiasRate}%</div>
              <p style="margin: 3px 0 0 0; font-size: 10px;">Candidates prioritized immediate premium expenditure over liquid defense reserves.</p>
            </div>
            <div class="stat-card">
              <span class="meta">FORENSIC SCAM DETECTION</span>
              <div class="stat-num">${cohort.forensicAccuracy}%</div>
              <p style="margin: 3px 0 0 0; font-size: 10px;">Average accuracy identifying SEBI regulatory void markers in direct ads.</p>
            </div>
            <div class="stat-card">
              <span class="meta">CONCENTRATION RISK EXPOSURE</span>
              <div class="stat-num">${cohort.avgStocksAllocation}%</div>
              <p style="margin: 3px 0 0 0; font-size: 10px;">Median portfolio percentage loaded in direct equity markers (Limit: 35%).</p>
            </div>
            <div class="stat-card">
              <span class="meta">DEBT SPIRAL CRITICAL BOUNDARY</span>
              <div class="stat-num">${cohort.debtCycleTrapPercentage}%</div>
              <p style="margin: 3px 0 0 0; font-size: 10px;">Candidates forced into 24% compound APR borrowing due to missing emergency funds.</p>
            </div>
          </div>

          <h2>Key Decision Trends & Evaluation</h2>
          
          <h3>1. First Salary Allocation Trap</h3>
          <p>Strategy Distribution: Save Aggressively (${cohort.strategyDistribution.save}%), Spend Aggressively (${cohort.strategyDistribution.spend}%), Build Emergency Reserves (${cohort.strategyDistribution.reserve}%), Balanced Spending and Saving (${cohort.strategyDistribution.balanced}%).</p>
          <p><strong>Diagnosis:</strong> A high proportion of Spend Aggressively matches regional consumerist present-bias, leaving the balance sheet defenceless against immediate medical co-pay shocks.</p>

          <h3>2. Emergency Buffer Deficit Range</h3>
          <p><strong>Diagnosis:</strong> ${cohort.debtCycleTrapPercentage}% of teams encountered severe cash shortfalls. Lacking a ₹15,000 liquid shock absorber, they triggered high-interest compound borrowing. This highlights structural failure to anticipate lifestyle variance.</p>

          <h3>3. Scam Detection Comprehension Gaps</h3>
          <p>Audit Performance: Fixed Yield Guarantees identified by ${cohort.scamLabIdentifiedFlags.fixedYield}%, Multi-Level Payouts by ${cohort.scamLabIdentifiedFlags.referrals}%, Offshore Regulatory Void indicators by ${cohort.scamLabIdentifiedFlags.offshore}%.</p>
          <p><strong>Diagnosis:</strong> While students easily flag flashy "guaranteed rewards", they consistently overlook offshore legal boundaries, proving vulnerability to sophisticated, de-regulated trust structures.</p>

          <h3>4. Concentration Risk Distribution</h3>
          <p><strong>Diagnosis:</strong> Median speculative equities allocation is ${cohort.avgStocksAllocation}%. More than half of the cohort remains vulnerable to sudden market drawdowns because they lacks Sovereign Gold Hedges or Term Insurance guards.</p>

          <h3>5. Corporate Venture Pitch Bias</h3>
          <p>Audit Stance distribution: Back Growth/Invest (${cohort.p5StanceDistribution.invest}%), Hold/Observe (${cohort.p5StanceDistribution.hold}%), Avoid/Decline (${cohort.p5StanceDistribution.avoid}%).</p>
          <p><strong>Diagnosis:</strong> Corporate FOMO. Many candidates are seduced by steep growth spikes (e.g. +112% revenue growth) while ignoring high monthly cash-burn operations and a brief 9-month runway.</p>

          <div class="recommendation-box">
            <strong style="color: #C5A059; text-transform: uppercase;">FACILITATOR RETROSPECTIVE COMMANDS & CLASSROOM PROMPTS</strong>
            <p style="color: #ccc; margin-top: 5px;">1. Lead a <em>Leadership Defense Round</em>. Challenge the high stock allocators to justify why they loaded speculative equities beyond the 35% concentration threshold without term cushions.</p>
            <p style="color: #ccc;">2. Challenge the 46% who missed de-regulated offshore loopholes: 'Why does a foreign registry act as an automatic warning barrier under SEBI retail safety laws?'</p>
            <p style="color: #ccc;">3. Objective: Cultivate a "Think Before You Act" reflex, treating risk pricing as a baseline physical law, not a game of luck.</p>
          </div>
          
          <div style="margin-top: 40px; text-align: center; font-size: 8px; font-family: 'JetBrains Mono', monospace; border-top: 1px solid #E5E5E0; padding-top: 15px;">
            SECURE REYOU DIGITAL TRANSCRIPT CODE: REYOU-FE-INT-9011
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div className="bg-white border border-[#E5E5E0] p-6 md:p-8 rounded-none shadow-xs space-y-8 animate-fade-in text-brand-navy" id="simulation-insights-root">
      
      {/* Tab Header & Cohort Selection */}
      <div className="border-b border-gray-100 pb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[9px] uppercase tracking-wider font-extrabold text-[#C5A059] block font-mono">REYOU FACULTY COGNITIVE OBSERVATORY</span>
          <h2 className="font-serif text-xl font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5 flex items-center gap-2">
            <BarChart3 className="w-5 h-5 text-[#C5A059]" /> Cohort Decision Insights & Gaps
          </h2>
          <p className="text-xs text-gray-400">Identify cognitive traps, leverage-blindness, and SEBI compliance gaps across classroom sections.</p>
        </div>

        {/* CONTROLS */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-gray-500 uppercase">Selected Cohort:</span>
            <select
              value={selectedCohortId}
              onChange={(e) => {
                setSelectedCohortId(e.target.value);
                handleRefresh();
              }}
              className="border border-gray-300 px-3 py-1.5 text-xs rounded-none bg-white font-serif font-bold focus:outline-none focus:border-[#C5A059]"
            >
              {COHORTS.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <button
            onClick={handleRefresh}
            className="p-1.5 border border-gray-300 hover:border-[#1A1A1A] text-gray-600 hover:text-black transition-colors rounded-none bg-white cursor-pointer"
            title="Refresh Ledger Sync"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#1A1A1A] hover:bg-[#333333] text-[#C5A059] text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer rounded-none border border-[#1A1A1A]"
          >
            <Download className="w-3.5 h-3.5" /> PRINT BRIEF
          </button>
        </div>
      </div>

      {/* Cohort Quick Stats Grid */}
      <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
        
        <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4 space-y-2 border-l-3 border-[#A58039]">
          <span className="text-[8px] font-mono text-gray-400 font-bold uppercase block">1. PRESENT-BIAS POTENTIAL</span>
          <div className="flex items-baseline gap-2">
            <strong className="font-serif text-2xl text-[#1A1A1A]">{cohort.presentBiasRate}%</strong>
            <span className={`text-[9px] font-mono px-1 py-0.5 ${cohort.presentBiasRate > 60 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {cohort.presentBiasRate > 60 ? 'CRITICAL RISK' : 'STABLE BUFFER'}
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-light leading-snug">Percentage who preferred aggressive spending and premium rent options over liquid savings.</p>
        </div>

        <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4 space-y-2 border-l-3 border-[#C5A059]">
          <span className="text-[8px] font-mono text-gray-400 font-bold uppercase block">2. DEBT SPIRAL TRAPS</span>
          <div className="flex items-baseline gap-2">
            <strong className="font-serif text-2xl text-[#1A1A1A]">{cohort.debtCycleTrapPercentage}%</strong>
            <span className={`text-[9px] font-mono px-1 py-0.5 ${cohort.debtCycleTrapPercentage > 50 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {cohort.debtCycleTrapPercentage > 50 ? 'ELEVATED SEVERITY' : 'MODERATE'}
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-light leading-snug">Required extreme borrowing due to missing emergency funds when monthly shock materialized.</p>
        </div>

        <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4 space-y-2 border-l-3 border-emerald-600">
          <span className="text-[8px] font-mono text-gray-400 font-bold uppercase block">3. FORENSIC AUDITING RATE</span>
          <div className="flex items-baseline gap-2">
            <strong className="font-serif text-2xl text-[#1A1A1A]">{cohort.forensicAccuracy}%</strong>
            <span className="text-[9px] font-mono px-1 py-0.5 bg-emerald-50 text-emerald-700 font-bold">
              {cohort.forensicAccuracy >= 75 ? 'HIGH DEFENSE' : 'MID ACCURACY'}
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-light leading-snug">Average speed and depth identifying illegal offshore regulatory gaps and yield scams.</p>
        </div>

        <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4 space-y-2 border-l-3 border-indigo-600">
          <span className="text-[8px] font-mono text-gray-400 font-bold uppercase block">4. CONCENTRATION drawdowns</span>
          <div className="flex items-baseline gap-2">
            <strong className="font-serif text-2xl text-[#1A1A1A]">{cohort.avgStocksAllocation}%</strong>
            <span className={`text-[9px] font-mono px-1 py-0.5 ${cohort.avgStocksAllocation > 35 ? 'bg-red-50 text-red-700' : 'bg-green-50 text-green-700'}`}>
              {cohort.avgStocksAllocation > 35 ? 'LIMIT BREACHED' : 'SECURE DIV'}
            </span>
          </div>
          <p className="text-[10px] text-gray-500 font-light leading-snug">Average portfolio concentration level locked in direct equities (Recommended Maximum: 35%).</p>
        </div>

      </div>

      {/* Main Analysis Compartment - Geometric Layout splitting Selector and Chart representation */}
      <div className="grid lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT NAV BAR: Choose Simulation Focus Panel */}
        <div className="lg:col-span-3 space-y-2.5">
          <span className="text-[8px] uppercase tracking-widest text-[#8A8A85] font-mono font-bold block mb-2 font-extrabold">ANALYSIS CHANNELS</span>
          {[
            { id: 'overview', label: 'Overview Metrics Radar' },
            { id: 'p1', label: 'P1: First Salary Decisions' },
            { id: 'p2', label: 'P2: Emergency Shield Deficits' },
            { id: 'p3', label: 'P3: Heuristic Audit Gaps' },
            { id: 'p4', label: 'P4: Concentration drawdowns' },
            { id: 'p5', label: 'P5: Narrative FOMO bias' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveInsightView(item.id as any)}
              className={`w-full text-left px-3.5 py-3 text-[10px] sm:text-xs uppercase font-bold tracking-wider rounded-none cursor-pointer border flex items-center justify-between transition-all
                ${activeInsightView === item.id
                  ? 'bg-[#1A1A1A] text-[#C5A059] border-[#1A1A1A] font-extrabold'
                  : 'bg-[#F7F7F5] text-gray-600 border-transparent hover:bg-gray-100'
                }
              `}
            >
              <span>{item.label}</span>
              <ChevronRight className={`w-3.5 h-3.5 ${activeInsightView === item.id ? 'text-[#C5A059]' : 'text-gray-400'}`} />
            </button>
          ))}

          {/* Institutional note */}
          <div className="bg-[#F7F7F5] border border-gray-150 p-4 space-y-1.5 mt-4">
            <span className="text-[8px] font-mono text-[#A58039] uppercase font-bold tracking-wider flex items-center gap-1">
              <Info className="w-3 h-3 text-[#A58039]" /> FACULTY GUIDELINE
            </span>
            <p className="text-[10px] text-gray-500 font-light leading-relaxed">
              Use these metrics to isolate specific team arguments during classroom presentation or defense rounds. Never rank or shame individual scores.
            </p>
          </div>
        </div>

        {/* RIGHT BOARD: High Fidelity SVG-based interactive charts demonstrating rigorous D3/Recharts alignment */}
        <div className="lg:col-span-9 bg-[#FCFCFB] border border-[#E5E5E0] p-6 space-y-6 min-h-[460px] animate-fade-in relative">
          
          {isRefreshing && (
            <div className="absolute inset-0 bg-white/75 flex items-center justify-center z-10 animate-fade-in">
              <div className="text-center space-y-2">
                <RefreshCw className="w-8 h-8 text-[#C5A059] animate-spin mx-auto" />
                <span className="text-[10px] font-mono text-gray-400 uppercase font-bold tracking-widest block">Recalculating Decision Sync...</span>
              </div>
            </div>
          )}

          {/* VIEW: OVERVIEW METRICS RADAR */}
          {activeInsightView === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">RADAR METRIC</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">Aggregate Cohort Resilience Profile</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Summary of general knowledge and preparedness gaps across the 5 simulated challenges.</p>
              </div>

              {/* Custom SVG Line Chart & Polygon Visualizing the Cohort Performance compared to REYOU targets */}
              <div className="flex flex-col md:flex-row items-center gap-6 bg-white border border-gray-100 p-4">
                <div className="w-full md:w-3/5">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-3 font-bold">COHORT VS. INSTITUTIONAL BENCHMARK</span>
                  
                  {/* Radar/Bar Grid SVG */}
                  <svg viewBox="0 0 400 210" className="w-full h-auto">
                    {/* Y-axis Guides */}
                    <line x1="50" y1="20" x2="380" y2="20" stroke="#F1F1EF" strokeWidth="1" />
                    <line x1="50" y1="60" x2="380" y2="60" stroke="#F1F1EF" strokeWidth="1" />
                    <line x1="50" y1="100" x2="380" y2="100" stroke="#F1F1EF" strokeWidth="1" />
                    <line x1="50" y1="140" x2="380" y2="140" stroke="#F1F1EF" strokeWidth="1" />
                    <line x1="50" y1="180" x2="380" y2="180" stroke="#D8D8D3" strokeWidth="1.5" />

                    {/* Left Ticks */}
                    <text x="15" y="24" className="font-mono text-[9px] fill-gray-400" textAnchor="start">100%</text>
                    <text x="15" y="64" className="font-mono text-[9px] fill-gray-400" textAnchor="start">75%</text>
                    <text x="15" y="104" className="font-mono text-[9px] fill-gray-400" textAnchor="start">50%</text>
                    <text x="15" y="144" className="font-mono text-[9px] fill-gray-400" textAnchor="start">25%</text>
                    <text x="15" y="184" className="font-mono text-[9px] fill-gray-400" textAnchor="start">0%</text>

                    {/* Column 1: Consumerist present-bias */}
                    <rect x="75" y={20 + (100 - cohort.presentBiasRate) * 1.6} width="35" height={cohort.presentBiasRate * 1.6} fill="#A58039" fillOpacity="0.85" />
                    <text x="92" y={15 + (100 - cohort.presentBiasRate) * 1.6} className="font-mono text-[10px] font-bold fill-[#A58039]" textAnchor="middle">{cohort.presentBiasRate}%</text>

                    {/* Column 2: Scam Auditing */}
                    <rect x="155" y={20 + (100 - cohort.forensicAccuracy) * 1.6} width="35" height={cohort.forensicAccuracy * 1.6} fill="#1A1A1A" fillOpacity="0.85" />
                    <text x="172" y={15 + (100 - cohort.forensicAccuracy) * 1.6} className="font-mono text-[10px] font-bold fill-[#1A1A1A]" textAnchor="middle">{cohort.forensicAccuracy}%</text>

                    {/* Column 3: Stock asset concentrations */}
                    <rect x="235" y={20 + (100 - cohort.avgStocksAllocation) * 1.6} width="35" height={cohort.avgStocksAllocation * 1.6} fill="#C5A059" fillOpacity="0.85" />
                    <text x="252" y={15 + (100 - cohort.avgStocksAllocation) * 1.6} className="font-mono text-[10px] font-bold fill-[#C5A059]" textAnchor="middle">{cohort.avgStocksAllocation}%</text>

                    {/* Column 4: Forced debt traps */}
                    <rect x="315" y={20 + (100 - cohort.debtCycleTrapPercentage) * 1.6} width="35" height={cohort.debtCycleTrapPercentage * 1.6} fill="#4F46E5" fillOpacity="0.75" />
                    <text x="332" y={15 + (100 - cohort.debtCycleTrapPercentage) * 1.6} className="font-mono text-[10px] font-bold fill-[#4F46E5]" textAnchor="middle">{cohort.debtCycleTrapPercentage}%</text>

                    {/* X-axis labels */}
                    <text x="92" y="195" className="font-sans text-[8px] font-extrabold fill-gray-500" textAnchor="middle">PRESENT BIAS</text>
                    <text x="172" y="195" className="font-sans text-[8px] font-extrabold fill-gray-500" textAnchor="middle">SCAM FORENSICS</text>
                    <text x="252" y="195" className="font-sans text-[8px] font-extrabold fill-gray-500" textAnchor="middle">STOCK OVERLOAD</text>
                    <text x="332" y="195" className="font-sans text-[8px] font-extrabold fill-gray-500" textAnchor="middle">FORCED DEBT</text>
                  </svg>
                </div>

                <div className="w-full md:w-2/5 space-y-3.5 border-t md:border-t-0 md:border-l border-gray-150 pt-4 md:pt-0 md:pl-4">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">CRITICAL COGNITIVE AUDIT</span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-gray-700">Present-Bias vulnerability</span>
                      <span className="text-[10px] font-mono font-bold text-red-600">Elevated ({cohort.presentBiasRate}%)</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100">
                      <div className="h-full bg-red-500" style={{ width: `${cohort.presentBiasRate}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-gray-700">Forensic heuristic shield</span>
                      <span className="text-[10px] font-mono font-bold text-emerald-600">Adequate ({cohort.forensicAccuracy}%)</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100">
                      <div className="h-full bg-emerald-600" style={{ width: `${cohort.forensicAccuracy}%` }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] uppercase font-bold text-gray-700">Leverage and Rent Deficits</span>
                      <span className="text-[10px] font-mono font-bold text-indigo-600">Severe ({cohort.debtCycleTrapPercentage}%)</span>
                    </div>
                    <div className="w-full h-1 bg-gray-100">
                      <div className="h-full bg-indigo-600" style={{ width: `${cohort.debtCycleTrapPercentage}%` }}></div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Cognitive gap highlight */}
              <div className="bg-white border border-[#E5E5E0] p-4 font-sans space-y-2">
                <span className="text-[8px] font-mono text-[#A58039] font-bold uppercase block">PRIMARY DIAGNOSING STATEMENT</span>
                <p className="text-xs text-[#1A1A1A] leading-relaxed font-light">
                  "The cohort exhibits strong proficiency in recognizing overt high-yield 'get-rich-quick' algorithms (accuracy: {cohort.scamLabIdentifiedFlags.fixedYield}%), but consistently misprices standard macroeconomic inflation and lease-liability overheads, forcing {cohort.debtCycleTrapPercentage}% of student teams into compound interest borrowing. This indicates a key knowledge gap where students mistake superficial warning detection for real balance sheet resilience."
                </p>
              </div>

            </div>
          )}

          {/* VIEW: P1: FIRST SALARY DECISIONS */}
          {activeInsightView === 'p1' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">SCENARIO TREND PROFILE 01</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">First Salary Challenge — Allocation Styles Distribution</h3>
                <p className="text-[11px] text-gray-400 mt-0.5">Distribution of choices made upon receiving the initial ₹55,000 month-end paycheck.</p>
              </div>

              {/* Horizontal Bar Chart Custom SVG */}
              <div className="bg-white border border-gray-100 p-5 space-y-4">
                <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">COHORT SELECTIONS (OUT OF 100%)</span>
                
                <div className="space-y-3.5">
                  {[
                    { style: 'save', label: "Save Aggressively (Over-defensive)", val: cohort.strategyDistribution.save, color: 'bg-stone-500' },
                    { style: 'spend', label: "Spend Aggressively (High Present-Bias)", val: cohort.strategyDistribution.spend, color: 'bg-red-500' },
                    { style: 'reserve', label: "Build Reserves (Optimal Defense)", val: cohort.strategyDistribution.reserve, color: 'bg-[#C5A059]' },
                    { style: 'balanced', label: "Balanced Spending (Moderate Defense)", val: cohort.strategyDistribution.balanced, color: 'bg-[#1A1A1A]' },
                  ].map((item) => (
                    <div key={item.style} className="space-y-1">
                      <div className="flex justify-between text-xs">
                        <span className="font-semibold text-gray-700">{item.label}</span>
                        <span className="font-mono font-extrabold text-[#1A1A1A]">{item.val}%</span>
                      </div>
                      <div className="w-full h-3 bg-gray-100 flex rounded-none overflow-hidden border border-gray-250">
                        <div className={`h-full ${item.color}`} style={{ width: `${item.val}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diagnostic Recommendation */}
              <div className="bg-[#1A1A1A] text-white p-5 border-l-2 border-[#C5A059] font-sans space-y-2">
                <span className="text-[8px] text-[#C5A059] font-mono uppercase block font-bold">FACULTY CLASSROOM SPOKEN SCRIPT ACTION</span>
                <strong className="text-xs block text-gray-100 font-serif font-light leading-relaxed">
                  "Most candidates choosing 'Spend Aggressively' assume unexpected expenses will not happen in their first career quarter. Challenge them during peer reviews: 'If you rent a flat for ₹28,000 on a salary of ₹55,000, you are sacrificing your liquid defense options. Why does the visual status of your flat feel more important than your survival buffer?'"
                </strong>
              </div>
            </div>
          )}

          {/* VIEW: P2: EMERGENCY SHIELD DEFICITS */}
          {activeInsightView === 'p2' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">SCENARIO TREND PROFILE 02</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">Life Happens — Emergency Resource Coverage</h3>
                <p className="text-[11px] text-[#1A1A1A] mt-0.5">Isolating those who absorbed the ₹15,000 medical crisis seamlessly vs those who fell into debt spirals.</p>
              </div>

              {/* Custom SVG Dual Bar Chart Comparison */}
              <div className="bg-white border border-gray-100 p-5 flex flex-col items-center gap-6">
                <div className="w-full">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block mb-3 font-bold">DEFENSE CAPACITY SPLIT</span>
                  
                  <div className="flex items-center w-full h-8 border border-gray-300 rounded-none overflow-hidden font-mono text-[10px] text-white">
                    <div 
                      className="bg-emerald-600 h-full flex items-center justify-center font-bold" 
                      style={{ width: `${100 - cohort.debtCycleTrapPercentage}%` }}
                    >
                      {100 - cohort.debtCycleTrapPercentage}% Buffer Secure
                    </div>
                    <div 
                      className="bg-red-600 h-full flex items-center justify-center font-bold" 
                      style={{ width: `${cohort.debtCycleTrapPercentage}%` }}
                    >
                      {cohort.debtCycleTrapPercentage}% Debt Cycle Trap
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
                    <div className="bg-[#F4F9F5] border border-emerald-200 p-3">
                      <strong className="text-emerald-800 block uppercase font-mono text-[9px]">Seamless Absorption</strong>
                      These teams limited past luxury rents (e.g., choosing moderate flatting limits) and preserved liquid cash, surviving without future capital bleed.
                    </div>
                    <div className="bg-[#FDF2F2] border border-red-250 p-3">
                      <strong className="text-red-800 block uppercase font-mono text-[9px]">24% APR Private Debt Spiral</strong>
                      Overcommitted on lease utilities, these teams were forced to seek predatory loans in Mumbai, placing a heavy drag on all future rounds.
                    </div>
                  </div>
                </div>
              </div>

              {/* Class prompts */}
              <div className="bg-[#FBFBFA] border border-[#E5E5E0] p-4">
                <span className="text-[8px] font-mono text-[#A58039] uppercase block font-bold">STRUCTURING CONFLICT REASONING</span>
                <p className="text-[11px] text-[#1A1A1A] font-light mt-1.5 leading-relaxed">
                  <strong>Key Gap Identified:</strong> Students struggle to weigh the deferred opportunity cost of zero emergency funds against immediate pleasure rewards. Show them that "no emergency occurred" is simply statistical variance, not secure hedging.
                </p>
              </div>
            </div>
          )}

          {/* VIEW: P3: HEURISTIC AUDIT GAPS */}
          {activeInsightView === 'p3' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">SCENARIO TREND PROFILE 03</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">Scam Labs — Identification Rate by Warning Marker</h3>
                <p className="text-[11px] text-gray-400">Analysis of which investment red flags students identified or missed during forensic scrutiny.</p>
              </div>

              {/* Horizontal Progress meters with custom percentages */}
              <div className="bg-white border border-gray-100 p-5 space-y-4">
                <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">RECOGNITION LEVELS BY SEBI CRITERION</span>
                
                <div className="space-y-4">
                  
                  {/* Flag 1 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-gray-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Guaranteed Daily Returns (Capital-market physical limits violated)
                      </span>
                      <strong className="font-mono text-emerald-600">{cohort.scamLabIdentifiedFlags.fixedYield}% Identified</strong>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 border border-gray-250">
                      <div className="h-full bg-emerald-600" style={{ width: `${cohort.scamLabIdentifiedFlags.fixedYield}%` }}></div>
                    </div>
                  </div>

                  {/* Flag 2 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-gray-700 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        Multi-Level Referral commissions (Ponzi matrix indicator)
                      </span>
                      <strong className="font-mono text-emerald-600">{cohort.scamLabIdentifiedFlags.referrals}% Identified</strong>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 border border-gray-250">
                      <div className="h-full bg-emerald-600" style={{ width: `${cohort.scamLabIdentifiedFlags.referrals}%` }}></div>
                    </div>
                  </div>

                  {/* Flag 3 */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-gray-700 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-600" />
                        Unregulated Offshore Registry (Legal void marker)
                      </span>
                      <strong className="font-mono text-red-600">{cohort.scamLabIdentifiedFlags.offshore}% Identified</strong>
                    </div>
                    <div className="w-full h-2.5 bg-gray-100 border border-gray-250">
                      <div className="h-full bg-red-500" style={{ width: `${cohort.scamLabIdentifiedFlags.offshore}%` }}></div>
                    </div>
                  </div>

                </div>
              </div>

              {/* Cognitive gap highlight */}
              <div className="bg-[#1A1A1A] text-white p-5 border-l-2 border-[#C5A059] font-sans space-y-2">
                <span className="text-[8px] text-[#C5A059] font-mono uppercase block font-bold">DIAGNOSTIC QUESTION FOR CLASS DISCUSSION</span>
                <p className="text-xs text-gray-300 leading-relaxed font-light font-serif italic">
                  "Only {cohort.scamLabIdentifiedFlags.offshore}% of candidates flagged offshore registration as a warning sign. Most assumed that 'global operation' sounded more professional. Run this dialogue block: 'Why does an offshore address make it impossible for SEBI or local legal systems to recover your hard-earned savings during fraud? Is a global structure a seal of luxury or a shield for evasion?'"
                </p>
              </div>
            </div>
          )}

          {/* VIEW: P4: CONCENTRATION DRAWDOWNS */}
          {activeInsightView === 'p4' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">SCENARIO TREND PROFILE 04</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">₹10 Lakh Challenge — Equity Portfolio Concentration Trends</h3>
                <p className="text-[11px] text-gray-400">Evaluating student choices compared to maximum concentration safety lines.</p>
              </div>

              {/* Custom SVG visualization showing defensive vs critical zones */}
              <div className="bg-white border border-gray-100 p-5 space-y-4">
                <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">MEDIAN PORTFOLIO EXPOSURE</span>
                
                <div className="relative pb-6">
                  {/* Gauge representation */}
                  <div className="h-4 bg-gray-100 flex items-center relative border border-gray-300">
                    {/* Safe Zone (Green) */}
                    <div className="bg-emerald-600 h-full text-[8px] font-mono text-white flex items-center justify-center font-bold" style={{ width: '35%' }}>SAFE ZONE (0-35%)</div>
                    {/* Caution Zone (Yellow) */}
                    <div className="bg-yellow-500 h-full text-[8px] font-mono text-black flex items-center justify-center font-bold" style={{ width: '25%' }}>CAUTION</div>
                    {/* Danger Zone (Red) */}
                    <div className="bg-red-600 h-full text-[8px] font-mono text-white flex items-center justify-center font-bold" style={{ width: '40%' }}>CRITICAL CONCENTRATION DANGER (60-100%)</div>

                    {/* Cursor for Cohort Average */}
                    <div 
                      className="absolute top-[-8px] h-20 w-1 bg-black z-2" 
                      style={{ left: `${cohort.avgStocksAllocation}%` }}
                    >
                      <div className="absolute top-[-10px] left-[-30px] w-16 bg-[#1A1A1A] text-white text-[8px] font-mono font-bold text-center py-0.5 rounded-none border border-[#C5A059]">
                        AVERAGE {cohort.avgStocksAllocation}%
                      </div>
                    </div>
                  </div>

                  <div className="mt-16 text-center text-xs">
                    {cohort.avgStocksAllocation > 35 ? (
                      <span className="text-red-700 font-bold">&#9888; CRITICAL: High Portfolio Concentration Drawdown Risk Detected!</span>
                    ) : (
                      <span className="text-emerald-700 font-bold">&#10003; STABLE: Cohort median preserves sovereign allocation safeguards.</span>
                    )}
                  </div>
                </div>
              </div>

              {/* Gap brief */}
              <div className="bg-[#FCFCFB] border border-[#E5E5E0] p-4 text-xs">
                <strong className="block font-mono text-[9px] text-[#A58039] uppercase">Defensive Ratios Mastery Loop:</strong>
                <p className="text-gray-600 mt-1 font-light leading-relaxed">
                  Students often treat stock investments like lottery tickets, believing they can always exit before a crash. The simulation highlights how lack of Sovereign inflation Gold or term life insurance reserves leads to catastrophic co-pay liquidations.
                </p>
              </div>
            </div>
          )}

          {/* VIEW: P5: NARRATIVE FOMO BIAS */}
          {activeInsightView === 'p5' && (
            <div className="space-y-6 animate-fade-in">
              <div className="border-b border-gray-200 pb-3">
                <span className="text-[8px] font-mono uppercase text-[#A58039] font-bold">SCENARIO TREND PROFILE 05</span>
                <h3 className="font-serif text-base font-bold text-brand-navy mt-0.5">Young Investor Challenge — Startup Narrative FOMO</h3>
                <p className="text-[11px] text-gray-400">Analysis of team stances choosing to back KwikHeal Rural Drone Logistics vs. avoid.</p>
              </div>

              {/* Donut chart replica SVG */}
              <div className="bg-white border border-gray-100 p-5 flex flex-col md:flex-row items-center justify-around gap-6">
                
                {/* SVG Visual Bar Chart Pie-like */}
                <div className="w-1/2 flex justify-center">
                  <svg viewBox="0 0 160 160" className="w-40 h-40">
                    {/* Circle representing distributions */}
                    <circle cx="80" cy="80" r="50" fill="none" stroke="#E5E5E0" strokeWidth="20" />
                    
                    {/* Segment 1: Invest (red/yellow tone, high narrative exposure) */}
                    <circle 
                      cx="80" cy="80" r="50" fill="none" 
                      stroke="#C5A059" strokeWidth="20" 
                      strokeDasharray={`${2 * Math.PI * 50 * (cohort.p5StanceDistribution.invest / 100)} 314`} 
                      strokeDashoffset="0"
                      transform="rotate(-90 80 80)"
                    />

                    {/* Circle text center */}
                    <text x="80" y="86" className="font-serif text-[11px] font-bold fill-[#1A1A1A]" textAnchor="middle">
                      {cohort.p5StanceDistribution.invest}% Invest
                    </text>
                  </svg>
                </div>

                <div className="w-1/2 space-y-3.5">
                  <span className="text-[9px] font-mono text-gray-400 uppercase block font-bold">AUDITED DECISION SPLIT</span>
                  
                  <div className="space-y-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-[#C5A059] inline-block"></span>
                      <span className="text-gray-750">INVEST (Growth Narrative FOMO): <strong>{cohort.p5StanceDistribution.invest}%</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-stone-300 inline-block"></span>
                      <span className="text-gray-750 font-light">HOLD (Observe Operations Wait): <strong>{cohort.p5StanceDistribution.hold}%</strong></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-3 h-3 bg-[#1A1A1A] inline-block"></span>
                      <span className="text-gray-750 font-light">AVOID (Defensive Forensic Stance): <strong>{cohort.p5StanceDistribution.avoid}%</strong></span>
                    </div>
                  </div>

                  <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                    A high % in 'Invest' demonstrates classic student vulnerability to aggressive revenue trajectory narratives while ignoring operating loss parameters.
                  </p>
                </div>

              </div>

              {/* Script prompts */}
              <div className="bg-[#1A1A1A] text-white p-5 border-l-2 border-[#C5A059] font-sans space-y-2">
                <span className="text-[8px] text-[#C5A059] font-mono uppercase block font-bold">BOARDROOM DEFENSE CONFLICT SCRIPT</span>
                <p className="text-xs text-gray-300 leading-relaxed font-light font-serif italic">
                  "Initiate the defense round. Challenge the groups that voted INVEST: 'KwikHeal is growing on paper, but has exactly 9 months of capital runway left before complete technical insolvency. If their next funding series is delayed, your investment collapses. Why did you price the rural drone marketing higher than the operating runway? defend your safety margins.'"
                </p>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

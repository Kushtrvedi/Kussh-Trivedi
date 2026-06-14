import React, { useEffect, useState } from 'react';
import { Team } from '../types';
import { Clock, Shield, Award, Users, TrendingUp, AlertTriangle, Minimize2 } from 'lucide-react';

interface ProjectorViewProps {
  activeTeam: Team;
  timerSecondsLeft: number;
  timerActiveStageName: string;
  onClose: () => void;
}

export default function ProjectorView({
  activeTeam,
  timerSecondsLeft,
  timerActiveStageName,
  onClose
}: ProjectorViewProps) {
  // Format seconds to high-contrast digital countdown m:s
  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Allow esc key to exit full screen projector view
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  // Extract Sim 5 business decisions to display stances
  const startupStances = activeTeam.businessEvaluations || {};
  const hasStartups = Object.keys(startupStances).length > 0;

  // Key evidence/defense text from Sim 5 or workbook answers
  const companyNotes = activeTeam.workbook?.sim5?.companyAnalysisNotes || activeTeam.workbook?.sim4?.diversificationAnalysis || "No investment thesis submitted yet.";
  const investmentReasoning = activeTeam.workbook?.sim5?.investmentReasoning || activeTeam.workbook?.sim4?.allocationNotes || "No key evidence compiled.";
  const riskAnalysis = activeTeam.workbook?.sim5?.portfolioDefenseNotes || activeTeam.workbook?.sim4?.riskNotes || "No risk analysis recorded.";

  return (
    <div 
      className="fixed inset-0 z-50 bg-[#FCFCFB] text-brand-charcoal overflow-y-auto px-12 py-10 flex flex-col justify-between font-sans print:bg-white print:text-black line-height-relaxed" 
      id="projector-overlay-fs"
    >
      {/* Top Bar / Metadata */}
      <div className="flex justify-between items-center border-b-2 border-brand-charcoal pb-4 mb-8">
        <div className="flex items-center space-x-3">
          <div className="h-8 w-8 rounded-none bg-[#1A1A1A] flex items-center justify-center border border-[#C5A059]">
            <span className="font-serif text-[#C5A059] text-sm font-bold font-mono">R</span>
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#C5A000] font-mono block">BOARDROOM PRESENTATION ENGINE</span>
            <span className="text-xs uppercase font-extrabold tracking-wider text-brand-navy">REYOU EDUCATION • COHORT LEDGER SELECTIONS</span>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 bg-[#F4EEDF] border border-[#D5CDBD] px-4 py-2 font-mono text-xs text-brand-navy font-bold">
            <Clock className="w-4 h-4 text-[#C5A059]" />
            <span>{timerActiveStageName}</span>
          </div>
          <button 
            onClick={onClose}
            className="flex items-center gap-2 text-xs font-semibold uppercase bg-brand-charcoal hover:bg-brand-navy text-white px-4 py-2 cursor-pointer transition-colors focus:outline-none focus:ring-0"
            title="Exit Projector Mode (Esc)"
          >
            <Minimize2 className="w-4 h-4" />
            <span>Close Screen [ESC]</span>
          </button>
        </div>
      </div>

      {/* Main Grid Content optimized for readability from the back of the classroom */}
      <div className="grid grid-cols-12 gap-8 items-stretch flex-1">
        
        {/* LEFT COLUMN: Team details & Timer */}
        <div className="col-span-4 flex flex-col justify-between space-y-6">
          
          {/* Team Profile Card */}
          <div className="bg-white border-2 border-brand-charcoal p-8 space-y-4 flex-1 flex flex-col justify-center">
            <span className="text-xs font-mono font-bold text-[#A58039] uppercase tracking-widest block">PRESENTING GROUP</span>
            <h1 className="font-serif text-3xl md:text-5xl font-extrabold uppercase tracking-tight text-brand-navy mt-1">
              {activeTeam.name}
            </h1>
            
            <div className="w-16 h-[3px] bg-[#C5A059] my-2"></div>

            {/* Team Roster */}
            <div className="space-y-2 mt-4">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-gray-400 block">DEPLOYED ROSTER</span>
              <div className="grid grid-cols-1 gap-2">
                {activeTeam.students.map(s => (
                  <div key={s.id} className="flex justify-between items-center text-xs py-1 border-b border-gray-100">
                    <span className="font-bold text-gray-800">{s.name}</span>
                    <span className="bg-[#1A1A1A] text-[#C5A059] px-1.5 py-0.5 text-[9px] font-mono font-semibold uppercase">{s.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Large Countdown Clock Container */}
          <div className="bg-[#1A1A1A] border-2 border-brand-charcoal text-center p-8 text-[#C5A059] flex flex-col justify-center items-center relative overflow-hidden">
            <span className="text-[10px] uppercase font-bold tracking-[0.3em] font-mono text-gray-400 block mb-2">TIME REMAINING</span>
            <div className="font-mono text-6xl md:text-7xl font-extrabold tracking-wider leading-none text-white transition-all">
              {formatTime(timerSecondsLeft)}
            </div>
            <span className="text-xs font-mono text-[#C5A059] mt-3 uppercase tracking-widest text-[#C5A059] font-medium">SESSION PROGRESS CONTROL</span>
          </div>

        </div>

        {/* RIGHT COLUMN: Ledger summary, Stances, Investment Thesis & Key Evidence */}
        <div className="col-span-8 space-y-6 flex flex-col justify-between">
          
          {/* Portfolio Summary Box */}
          <div className="grid grid-cols-2 gap-6">
            
            {/* Salary Budget Balance Info */}
            <div className="bg-white border-2 border-brand-charcoal p-6 space-y-3">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-[10px] font-mono font-bold uppercase text-[#A58039]">CHALLENGE 01 LEDGER</span>
                <span className="text-[10px] font-mono bg-brand-navy text-white px-2 py-0.5 text-[9px] uppercase font-extrabold">₹55K BASELINE</span>
              </div>
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between">
                  <span>Defensive Buffer:</span>
                  <span className="font-bold">₹{(activeTeam.allocation.emergency || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Guaranteed Savings:</span>
                  <span className="font-bold">₹{(activeTeam.allocation.savings || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Long-term Investments:</span>
                  <span className="font-bold">₹{(activeTeam.allocation.investments || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t pt-1.5 font-semibold text-brand-navy">
                  <span>Total Capital Allocated:</span>
                  <span>
                    ₹{(
                      (activeTeam.allocation.housing || 0) +
                      (activeTeam.allocation.food || 0) +
                      (activeTeam.allocation.transport || 0) +
                      (activeTeam.allocation.family || 0) +
                      (activeTeam.allocation.entertainment || 0) +
                      (activeTeam.allocation.emergency || 0) +
                      (activeTeam.allocation.savings || 0) +
                      (activeTeam.allocation.investments || 0)
                    ).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Wealth creation Balance info */}
            <div className="bg-white border-2 border-brand-charcoal p-6 space-y-3">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="text-[10px] font-mono font-bold uppercase text-[#A58039]">CHALLENGE 04 LEDGER</span>
                <span className="text-[10px] font-mono bg-emerald-950 text-white px-2 py-0.5 text-[9px] uppercase font-extrabold">₹10L WEALTH</span>
              </div>
              <div className="space-y-1.5 font-mono text-xs">
                <div className="flex justify-between">
                  <span>Emergency Fund:</span>
                  <span className="font-bold">₹{(activeTeam.wealthAllocation?.emergencyFund || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>Mutual Funds (Equity/Debt):</span>
                  <span className="font-bold">₹{(activeTeam.wealthAllocation?.mutualFunds || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span>High speculative Stocks:</span>
                  <span className="font-bold">₹{(activeTeam.wealthAllocation?.stocks || 0).toLocaleString()}</span>
                </div>
                <div className="flex justify-between border-t pt-1.5 font-semibold text-brand-navy">
                  <span>Total Capital Allocated:</span>
                  <span>
                    ₹{(
                      (activeTeam.wealthAllocation?.emergencyFund || 0) +
                      (activeTeam.wealthAllocation?.insurance || 0) +
                      (activeTeam.wealthAllocation?.gold || 0) +
                      (activeTeam.wealthAllocation?.mutualFunds || 0) +
                      (activeTeam.wealthAllocation?.stocks || 0)
                    ).toLocaleString()}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Simulation 5: Young Investor Stances */}
          <div className="bg-white border-2 border-brand-charcoal p-6 space-y-4">
            <span className="text-[10px] font-mono font-bold uppercase text-[#A58039] block">INVESTOR STANCES (STARTUP PILOTS)</span>
            {hasStartups ? (
              <div className="grid grid-cols-3 gap-4">
                {Object.keys(startupStances).map((bizId) => {
                  const bizEval = startupStances[bizId];
                  const title = bizId === 'biz-01' ? 'KwikHeal Logistics' : bizId === 'biz-02' ? 'Ziva Organics' : 'EcoCharge';
                  const stanceColor = 
                    bizEval.decision === 'Invest' ? 'bg-emerald-50 border-emerald-500 text-emerald-950' :
                    bizEval.decision === 'Avoid' ? 'bg-rose-50 border-rose-500 text-rose-950' :
                    'bg-amber-50 border-amber-500 text-amber-950';

                  return (
                    <div key={bizId} className={`border p-4 text-center ${stanceColor}`}>
                      <h4 className="text-[11px] font-bold tracking-wider uppercase mb-1 font-mono">{title}</h4>
                      <div className="font-sans font-black text-lg py-1 uppercase">{bizEval.decision}</div>
                      <div className="text-[9px] text-gray-550 mt-1 truncate">Reason: {bizEval.reasoning || 'No logic logged'}</div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="border border-dashed border-gray-350 p-4 text-center text-xs text-gray-500 font-mono">
                No startup evaluation stances saved. In Simulation 05, log specific stances to present.
              </div>
            )}
          </div>

          {/* Investment Thesis & Evidence defense worksheet */}
          <div className="bg-white border-2 border-[#1A1A1A] p-6 space-y-4 flex-1">
            <div className="border-b pb-2">
              <span className="text-[10px] font-mono font-bold uppercase text-[#A58039]">INVESTMENT THESIS & EXPERT JUSTIFICATION</span>
              <h3 className="font-serif text-sm font-bold text-brand-navy mt-1">Classroom Boardroom Defense Groundwork</h3>
            </div>

            <div className="grid md:grid-cols-2 gap-6 text-xs text-gray-700 leading-relaxed">
              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy text-[11px] flex items-center gap-1.5">
                  <TrendingUp className="w-4 h-4 text-[#C5A059]" /> Investment Thesis & Market Stance
                </h4>
                <p className="font-light bg-[#F7F7F5] p-3 text-[11px] h-32 overflow-y-auto border border-gray-100">
                  {companyNotes}
                </p>
              </div>

              <div className="space-y-2">
                <h4 className="font-bold text-brand-navy text-[11px] flex items-center gap-1.5">
                  <Shield className="w-4 h-4 text-[#C5A059]" /> Risk Mitigation Strategy & Under-Hedging Analysis
                </h4>
                <p className="font-light bg-[#F7F7F5] p-3 text-[11px] h-32 overflow-y-auto border border-gray-100">
                  {riskAnalysis}
                </p>
              </div>
            </div>
            
            <div className="border-t pt-3 text-[10px] text-gray-400 font-mono flex justify-between">
              <span>LEDGER METRICS: DECISION INTEGRITY SECURE</span>
              <span>READ-ONLY VIEW</span>
            </div>
          </div>

        </div>

      </div>

      {/* Institutional footer */}
      <div className="border-t border-gray-200 pt-4 mt-8 flex justify-between text-[10px] tracking-widest text-gray-400 font-mono">
        <span>REYOU COHORT INTERFACE V2.0</span>
        <span>•</span>
        <span>SYSTEM READ STATUS: APPROVED FOR AUDIENCE DISPLAY</span>
        <span>•</span>
        <span>REYOU EDUCATION</span>
      </div>
    </div>
  );
}

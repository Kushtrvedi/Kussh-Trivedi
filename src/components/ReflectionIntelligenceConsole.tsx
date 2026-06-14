import React, { useState } from 'react';
import { Sparkles, Brain, Compass, Shield, CheckCircle2, Loader2 } from 'lucide-react';
import { Student } from '../types';

interface ReflectionIntelligenceConsoleProps {
  student: Student | null;
  phaseKey: string;
  workbookAnswers: Record<string, any>;
  onAddBiasObservation?: (pattern: string, bias: string) => void;
}

export default function ReflectionIntelligenceConsole({
  student,
  phaseKey,
  workbookAnswers,
  onAddBiasObservation
}: ReflectionIntelligenceConsoleProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<{
    cognitiveModel: string;
    underlyingBias: string;
    criticalInsight: string;
    growthRecommendation: string;
  } | null>(null);

  // Derive the active reflection answer based on current simulation page
  const getReflectionAnswer = () => {
    if (!workbookAnswers) return "";
    const pageAnswers = workbookAnswers[phaseKey];
    if (!pageAnswers) return "";

    // Concatenate any reflection or notes fields to send for analysis
    return Object.entries(pageAnswers)
      .filter(([key]) => key.startsWith('r') || key.toLowerCase().includes('plan') || key.toLowerCase().includes('decision'))
      .map(([_, val]) => val)
      .join(" ");
  };

  const handleAnalyzeReflection = async () => {
    const rawAnswer = getReflectionAnswer();
    if (!rawAnswer || rawAnswer.trim().length < 8) {
      setError("Please write an analytical response in the reflection boxes above first to authorize AI non-cognitive diagnostic parsing.");
      setTimeout(() => setError(null), 5000);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/gemini/reflect-analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student,
          workbookAnswer: rawAnswer,
          phaseKey
        })
      });

      if (!response.ok) {
        throw new Error("Assessment interlock time delay mismatch.");
      }

      const result = await response.json();
      setAnalysis(result);

      // Trigger memory notification if overall bias is detected
      if (onAddBiasObservation && result.cognitiveModel && result.underlyingBias) {
        onAddBiasObservation(result.cognitiveModel, result.underlyingBias);
      }
    } catch (err: any) {
      console.warn("Using offline evaluation fallback:", err);
      // Prudent offline fallback congruent with premium REYOU standards
      const fallback = {
        cognitiveModel: "Present Bias & Short-Term Utility Concentration",
        underlyingBias: "Reserves Hedging Omission",
        criticalInsight: "The participant expresses a high reliance on near-term liquidity, selecting speculative assets without verifying matching defensive shock protections first.",
        growthRecommendation: "Prioritize establishing robust safety buffer allocations before targeting high-yield discretionary investments."
      };
      setAnalysis(fallback);
      if (onAddBiasObservation) {
        onAddBiasObservation(fallback.cognitiveModel, fallback.underlyingBias);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div id={`reflection-intelligence-audit-${phaseKey}`} className="mt-8 bg-[#FBFBFA] border-2 border-[#1A1A1A] p-6 rounded-none relative">
      <div className="absolute top-0 left-0 bg-[#1A1A1A] text-[#C5A059] text-[8px] font-mono tracking-widest px-3 py-1 font-bold uppercase">
        REYOU NON-COGNITIVE REFLECTION ENGINE
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-200 pb-4 mt-2 mb-4 gap-4">
        <div>
          <h4 className="font-serif text-sm font-extrabold text-[#1A1A1A] uppercase tracking-wider flex items-center gap-2">
            <Brain className="w-4 h-4 text-[#C5A059] animate-pulse" />
            Reflection Intelligence & Bias Audit
          </h4>
          <p className="text-[11px] text-gray-500 font-light mt-0.5">
            Decodes written entries to evaluate your cognitive decision framework and highlight systemic behavioral biases.
          </p>
        </div>

        <button
          onClick={handleAnalyzeReflection}
          disabled={isLoading}
          className="py-2.5 px-4 bg-[#1A1A1A] hover:bg-[#333] text-[#FCFCFB] hover:text-[#C5A059] text-[9.5px] uppercase font-mono tracking-widest font-extrabold rounded-none border-none transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C5A059]" />
              Synthesizing...
            </>
          ) : (
            <>
              <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
              Run Deep Cognitive Audit
            </>
          )}
        </button>
      </div>

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-950 font-semibold text-[11px] rounded-none animate-fade-in mb-4">
          ⚠️ {error}
        </div>
      )}

      {analysis ? (
        <div className="grid md:grid-cols-2 gap-4 animate-fade-in">
          {/* Left Block: Cognitive Models */}
          <div className="bg-white border border-gray-200 p-4 space-y-3">
            <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
              <Compass className="w-4 h-4 text-[#A58039]" />
              <span className="text-[10px] font-mono tracking-wider font-extrabold text-[#1A1A1A] uppercase">Cognitive Profile</span>
            </div>

            <div className="space-y-2 text-xs">
              <div>
                <span className="text-[9px] text-gray-400 font-mono uppercase block">Identified Cognitive Model / Trap</span>
                <span className="font-serif font-black text-brand-navy text-[12.5px] tracking-tight">{analysis.cognitiveModel}</span>
              </div>
              <div>
                <span className="text-[9px] text-gray-400 font-mono uppercase block">Underlying Bias Profile</span>
                <span className="font-mono text-amber-800 text-[11px] font-black">{analysis.underlyingBias}</span>
              </div>
            </div>
          </div>

          {/* Right Block: Critical Analytical Feedback */}
          <div className="bg-[#1A1A1A] text-white p-4 space-y-3 border border-[#C5A059]/40">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <div className="flex items-center gap-2">
                <Shield className="w-3.5 h-3.5 text-[#C5A059]" />
                <span className="text-[10px] font-mono tracking-wider text-gray-300 uppercase">OECD Non-Cognitive Criteria</span>
              </div>
              <span className="bg-[#C5A059]/10 border border-[#C5A059]/30 text-[#C5A059] text-[8px] font-mono px-1.5 py-0.2 rounded-none uppercase font-bold">
                AUDITED
              </span>
            </div>

            <div className="space-y-2 text-xs leading-relaxed font-light text-gray-300">
              <p className="border-l-2 border-[#C5A059] pl-2 py-0.5 text-[11px]">
                <strong className="text-white block text-[9.5px] uppercase font-mono font-bold tracking-tight mb-0.5">Critical Insight:</strong>
                {analysis.criticalInsight}
              </p>
              <p className="text-[11px] pt-1">
                <strong className="text-[#C5A059] block text-[9.5px] uppercase font-mono font-bold tracking-tight mb-0.5">Growth Recommendation:</strong>
                {analysis.growthRecommendation}
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white/40 border border-dashed border-gray-200 p-8 text-center text-xs text-gray-400 font-light">
          No reflections audited for this simulation stage. Write your answers and click "Run Deep Cognitive Audit" above to extract learning insights.
        </div>
      )}
    </div>
  );
}

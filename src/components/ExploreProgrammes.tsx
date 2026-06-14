import React from 'react';
import { ShieldCheck, Heart, Landmark, TrendingUp, Briefcase, GraduationCap } from 'lucide-react';

interface ExploreProgrammesProps {
  onStartSimulation: () => void;
}

export default function ExploreProgrammes({ onStartSimulation }: ExploreProgrammesProps) {
  const pillars = [
    {
      num: 'Module 1',
      title: 'Financial Literacy Foundation',
      desc: 'Understand salary mechanics, net disposable buffers, and overhead control. Students practice balancing housing, transport, food, family safety nets, and savings investments.',
      icon: Landmark,
      details: ['Overhead management principles', 'Disposable income calibration', 'Emergency buffer-to-debt ratios']
    },
    {
      num: 'Module 2',
      title: 'Investing Fundamentals',
      desc: 'Discover multiple asset class pathways. Students compare Fixed Deposits, Sovereign Gold, Mutual Funds, and direct Stocks using risk-to-return character analysis.',
      icon: TrendingUp,
      details: ['Asset classification characteristics', 'The power of compound returns', 'Risk vs liquidity constraints']
    },
    {
      num: 'Module 3',
      title: 'Stock Market Basics & Safeguards',
      desc: 'Learn how stock exchanges operate. Understand regulatory bodies such as SEBI, the critical function of stockbrokers, and how to spot unregulated investment traps.',
      icon: ShieldCheck,
      details: ['Regulatory framework safety', 'Stock market mechanics', 'Trap indicator pattern matching']
    },
    {
      num: 'Module 4',
      title: 'Company Analysis & Due Diligence',
      desc: 'Go beyond the ticker. Study real corporate balance sheets, revenue structures, debt ratios, competitor positioning, and management leadership qualities.',
      icon: Briefcase,
      details: ['Revenue growth & profit margins', 'Debt-to-equity vulnerability checks', 'Strategic competitive analysis']
    },
    {
      num: 'Module 5',
      title: 'Portfolio Construction',
      desc: 'Develop systemic asset allocation frameworks. Students receive ₹10,00,000 in virtual capital to construct and justify resilient diversified portfolio weights.',
      icon: Landmark,
      details: ['Diversification split calculators', 'Risk profiling & client mapping', 'Asset balancing models']
    },
    {
      num: 'Module 6',
      title: 'Young Investor Challenge',
      desc: 'The ultimate sandbox. Teams compete against dynamic event shocks, pitch allocation structures to the classroom, and undergo intense facilitator audit panels.',
      icon: GraduationCap,
      details: ['Classroom leadership defense rounds', 'Crisis event adaptabilities', 'Collaborative peer synthesis']
    }
  ];

  return (
    <div className="animate-fade-in max-w-6xl mx-auto px-6 py-12 text-[#1A1A1A]" id="explore-programmes-container">
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#C5A059] italic mb-3 block">Flagship Programme Curriculum</span>
        <h1 className="font-serif text-3xl md:text-5xl text-brand-navy font-bold tracking-tight mt-2 mb-4">
          REYOU Financial Intelligence Programme
        </h1>
        <p className="text-[#8A8A85] font-serif text-lg md:text-xl italic">
          "From Financial Literacy To Financial Confidence"
        </p>
        <div className="w-20 h-[2px] bg-[#C5A059] mx-auto mt-6"></div>
      </div>

      {/* Structured Journey Flow Visualizer */}
      <div className="bg-white border border-[#E5E5E0] p-8 mb-16 rounded-none shadow-xs relative">
        <div className="absolute top-0 right-0 py-1.5 px-4 bg-[#C5A059] text-white text-[9px] uppercase tracking-widest font-bold rounded-none">
          Program Pathway
        </div>
        <h3 className="font-serif text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A] font-bold mb-8 text-center md:text-left">
          THE LEARNING JOURNEY MAP
        </h3>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
          {[
            { tag: 'Money', label: 'Primary Budgeting', color: 'border-[#E5E5E0] text-gray-700 bg-white' },
            { tag: 'Protection', label: 'Emergency buffers & Life', color: 'border-[#E5E5E0] text-gray-700 bg-white' },
            { tag: 'Scam Awareness', label: 'Trap Diagnostics', color: 'border-[#E5E5E0] text-gray-700 bg-white' },
            { tag: 'Investing', label: 'Multi-Asset compound', color: 'border-[#E5E5E0] text-gray-700 bg-white' },
            { tag: 'Stocks', label: 'Business Ownership', color: 'border-[#E5E5E0] text-gray-700 bg-white' },
            { tag: 'Confidence', label: 'Real-World Capability', color: 'border-[#C5A059] text-white bg-[#C5A059]' },
          ].map((item, index) => (
            <div key={item.tag} className={`p-4 border rounded-none ${item.color} flex flex-col justify-between items-center h-28 relative`}>
              <div className={`font-mono text-[9px] font-bold ${item.color.includes('bg-[#C5A059]') ? 'text-white/80' : 'text-gray-400'}`}>Step 0{index + 1}</div>
              <div className="font-serif text-sm font-bold tracking-wide leading-tight">{item.tag}</div>
              <div className="text-[10px] opacity-80 mt-1 leading-snug">{item.label}</div>
              {index < 5 && (
                <div className="hidden lg:block absolute top-[40%] -right-3.5 z-10 text-[#C5A059] font-bold">
                  &rarr;
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* The Pillars Detailed */}
      <h2 className="font-serif text-2xl text-brand-navy font-bold mb-8 text-center md:text-left">
        The Six Curricular Modules
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        {pillars.map((pillar) => {
          return (
            <div key={pillar.num} className="bg-white p-6 border border-[#E5E5E0] hover:border-[#C5A059] rounded-none flex flex-col justify-between transition-all duration-300 shadow-2xs relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              <div className="pl-2">
                <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[9px] font-bold text-[#C5A059] bg-[#F7F7F5] py-1 px-3 border border-[#E5E5E0] uppercase">
                    {pillar.num}
                  </span>
                </div>
                <h3 className="font-serif text-lg font-bold text-brand-navy mb-3">{pillar.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed mb-6 font-light">{pillar.desc}</p>
              </div>
              
              <div className="border-t border-[#E5E5E0] pt-4 mt-auto pl-2">
                <span className="text-[10px] uppercase font-bold text-[#1A1A1A] tracking-wider block mb-2">Pillar Capabilities</span>
                <div className="space-y-1.5">
                  {pillar.details.map((det) => (
                    <div key={det} className="text-[10px] text-gray-500 flex items-center space-x-1.5">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span>{det}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Ready banner CTA */}
      <div className="bg-[#1A1A1A] text-white p-8 md:p-12 text-center rounded-none border-b-2 border-[#C5A059] relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:24px_24px] opacity-10"></div>
        <div className="relative z-10 max-w-2xl mx-auto">
          <GraduationCap className="w-12 h-12 text-[#C5A059] mx-auto mb-6 animate-pulse" />
          <h3 className="font-serif text-2xl font-bold text-white mb-4">Launch This Session for Your Classroom</h3>
          <p className="text-gray-300 text-sm mb-8 leading-relaxed font-light">
            Begin the simulation framework immediately. Allocate student groups, assign operational leads, and follow the five life challenges in real time.
          </p>
          <button 
            onClick={onStartSimulation}
            className="px-8 py-3.5 bg-[#C5A059] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#A58039] transition-all rounded-none cursor-pointer focus:outline-none"
            id="btn-prog-launch"
          >
            Launch Live Simulation Engine
          </button>
        </div>
      </div>
    </div>
  );
}

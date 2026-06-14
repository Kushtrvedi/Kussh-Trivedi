import React from 'react';
import { BookOpen, Compass, Award, ShieldCheck, Heart, Building } from 'lucide-react';

interface HomeViewProps {
  onNavigate: (tab: string) => void;
}

export default function HomeView({ onNavigate }: HomeViewProps) {
  return (
    <div className="animate-fade-in text-brand-charcoal" id="home-view-container">
      {/* Premium Hero Banner - Geometric Layout */}
      <section className="relative overflow-hidden bg-[#FCFCFB] py-20 border-b border-[#E5E5E0]">
        <div className="absolute inset-0 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:32px_32px] opacity-[0.03]"></div>
        
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-12 items-center relative">
          
          {/* Left Column: Headline and Mission */}
          <div className="md:col-span-6 flex flex-col justify-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#C5A059] font-bold mb-4 italic block">
              Developing Human Capability
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-6 font-medium text-[#1A1A1A] tracking-tight">
              Where Students Build <span className="italic">Confidence</span> and Leadership.
            </h1>
            <p className="text-[#6B6B66] text-lg leading-relaxed mb-8 pr-12 font-light">
              Schools teach subjects. <span className="text-[#1A1A1A] font-medium">REYOU</span> develops human capability through experiential learning and real-world simulations inside the classroom.
            </p>
            
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => onNavigate('foundations')}
                className="px-6 py-3 bg-[var(--brand-gold-gradient)] text-[var(--btn-text)] text-[10px] sm:text-xs uppercase tracking-widest font-bold shadow-sm hover:brightness-105 transition-colors rounded-none cursor-pointer"
                id="btn-hero-foundations"
              >
                Launch Foundations Primer
              </button>
              <button 
                onClick={() => onNavigate('programmes')}
                className="px-6 py-3 bg-[#1A1A1A] text-white text-[10px] sm:text-xs uppercase tracking-widest font-bold shadow-sm hover:bg-[#333333] transition-colors rounded-none cursor-pointer"
                id="btn-hero-explore"
              >
                Explore Programmes
              </button>
              <button 
                onClick={() => onNavigate('preview')}
                className="px-6 py-3 bg-white border border-[#C5A059] text-[#C5A059] text-[10px] sm:text-xs uppercase tracking-widest font-bold hover:bg-[#C5A059] hover:text-white transition-colors rounded-none cursor-pointer"
                id="btn-hero-preview"
              >
                Simulation Preview & Builder
              </button>
              <button 
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 bg-white border border-[#E5E5E0] text-gray-500 text-[10px] sm:text-xs uppercase tracking-widest font-bold hover:border-[#1A1A1A] hover:text-black transition-colors rounded-none cursor-pointer col-span-2 sm:col-span-1"
                id="btn-hero-partner"
              >
                Partner With Us
              </button>
            </div>

            {/* Social Proof Quote */}
            <div className="mt-10 pt-6 border-t border-[#E5E5E0] max-w-sm">
              <p className="text-xs font-serif italic text-gray-400">
                "I feel more prepared for real life."
              </p>
              <p className="text-[9px] uppercase font-bold tracking-widest text-brand-gold-dark mt-1">
                — Student Outcome Sentiment Index (98.4%)
              </p>
            </div>
          </div>

          {/* Right Column: Simulation Engine Preview from Design HTML */}
          <div className="md:col-span-6 flex flex-col gap-6">
            <div className="bg-white border border-[#E5E5E0] p-8 shadow-xs relative overflow-hidden rounded-none">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#1A1A1A]">
                  Active Simulation: First Salary Challenge
                </h3>
                <span className="text-[10px] bg-[#F7F7F5] px-2 py-1 text-[#8A8A85] font-mono">
                  MODULE 01.4
                </span>
              </div>

              {/* Step Navigation Flow representation */}
              <div className="grid grid-cols-5 gap-2 mb-8 items-center text-center">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-8 h-8 rounded-full border border-[#C5A059] flex items-center justify-center text-[10px] font-bold text-[#C5A059]">
                    01
                  </div>
                  <span className="text-[8px] uppercase tracking-wider text-[#8A8A85]">Experience</span>
                </div>
                <div className="h-[1px] bg-[#E5E5E0] w-full"></div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-8 h-8 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center text-[10px] font-bold">
                    02
                  </div>
                  <span className="text-[8px] uppercase tracking-wider font-bold text-[#1A1A1A]">Decision</span>
                </div>
                <div className="h-[1px] bg-[#E5E5E0] w-full"></div>
                <div className="flex flex-col items-center gap-1.5">
                  <div className="w-8 h-8 rounded-full border border-[#E5E5E0] flex items-center justify-center text-[10px] font-bold text-gray-300">
                    03
                  </div>
                  <span className="text-[8px] uppercase tracking-wider text-[#8A8A85]">Reflection</span>
                </div>
              </div>

              {/* Simulation Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                <div className="space-y-4">
                  <label className="text-[10px] uppercase text-[#8A8A85] font-bold block">
                    Monthly Allocation: ₹50,000
                  </label>
                  <div className="h-2 w-full bg-[#F7F7F5] rounded-none overflow-hidden flex">
                    <div className="h-full bg-[#C5A059] w-[40%]"></div>
                    <div className="h-full bg-[#1A1A1A] w-[30%]"></div>
                    <div className="h-full bg-[#8A8A85] w-[20%]"></div>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-gray-500 font-medium">
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-none bg-[#C5A059]"></span> Housing
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-none bg-[#1A1A1A]"></span> Savings
                    </div>
                  </div>
                </div>
                
                <div className="bg-[#F7F7F5] p-4 border-l-2 border-[#C5A059]">
                  <h4 className="text-[11px] font-bold mb-1 uppercase tracking-wider text-brand-navy">Scenario Update</h4>
                  <p className="text-[10px] text-[#6B6B66] italic leading-normal">
                    "Unexpected medical emergency in the family. How do you re-allocate your current emergency fund?"
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-[#F0F0EE]">
                <span className="text-[11px] font-serif italic text-[#C5A059]">
                  Next Step: Group Reflection Session &rarr;
                </span>
              </div>
            </div>

            {/* Design Program Pillars */}
            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 border border-[#E5E5E0] text-center bg-white rounded-none">
                <p className="text-[8px] uppercase font-bold text-[#8A8A85] mb-0.5">Pillar 1</p>
                <p className="text-[10px] font-medium text-[#1A1A1A]">Financial Literacy</p>
              </div>
              <div className="p-3.5 border border-[#1A1A1A] text-center bg-[#1A1A1A] text-white rounded-none">
                <p className="text-[8px] uppercase font-bold text-[#C5A059] mb-0.5">Pillar 2</p>
                <p className="text-[10px] font-medium">Scam Diagnostics</p>
              </div>
              <div className="p-3.5 border border-none text-center bg-[#C5A059] text-white rounded-none">
                <p className="text-[8px] uppercase font-bold text-white/70 mb-0.5">Outcome</p>
                <p className="text-[10px] font-bold">Confidence</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-20 bg-[#F7F7F5] border-b border-[#E5E5E0]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase font-bold tracking-widest text-[#C5A059] mb-3">
                Our Core Philosophy
              </div>
              <h2 className="font-serif text-3xl md:text-4xl text-brand-navy font-semibold tracking-tight leading-tight mb-6">
                The Gap Between Academic Metrics and Real-World Survival
              </h2>
              <p className="text-[#6B6B66] text-sm leading-relaxed mb-6">
                Conventional education measures progression via academic testing and facts retention. 
                Yet, life demands prompt financial navigation, risk resilience, and collaborative problem-solving.
              </p>
              <p className="text-brand-navy font-medium text-sm border-l-2 border-[#C5A059] pl-4 italic">
                "Subject knowledge is static. Capability is dynamic. We design the bridge between information and lifelong confidence."
              </p>
            </div>
            
            <div className="bg-white p-8 border border-[#E5E5E0] shadow-xs rounded-none relative">
              <div className="absolute top-0 right-0 py-1.5 px-4 bg-[#C5A059] text-white font-bold text-[9px] uppercase tracking-wider rounded-none">
                Contrast Analysis
              </div>
              <h3 className="font-serif text-lg text-brand-navy font-bold mb-6 border-b border-gray-100 pb-3 uppercase tracking-wider text-xs">
                Framework Contrast
              </h3>
              
              <div className="space-y-5">
                <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                  <div className="w-[45%]">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Traditional Learning</span>
                    <div className="text-xs font-semibold text-gray-500 mt-1">Rote subject memorization</div>
                  </div>
                  <div className="w-10 flex justify-center text-xs font-bold text-brand-gold mt-4">&rarr;</div>
                  <div className="w-[45%] text-right">
                    <span className="text-[11px] font-bold text-[#8A631F] uppercase tracking-wider">REYOU Model</span>
                    <div className="text-xs font-bold text-brand-navy mt-1">Active Scenario Simulation</div>
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-gray-50 pb-4">
                  <div className="w-[45%]">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Traditional Evaluation</span>
                    <div className="text-xs font-semibold text-gray-500 mt-1">Abstract grade marks</div>
                  </div>
                  <div className="w-10 flex justify-center text-xs font-bold text-brand-gold mt-4">&rarr;</div>
                  <div className="w-[45%] text-right">
                    <span className="text-[11px] font-bold text-[#8A631F] uppercase tracking-wider">REYOU Model</span>
                    <div className="text-xs font-bold text-brand-navy mt-1">Behavioral Core Capability</div>
                  </div>
                </div>

                <div className="flex justify-between items-start">
                  <div className="w-[45%]">
                    <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Primary Outcome</span>
                    <div className="text-xs font-semibold text-gray-500 mt-1">Temporary Exam Retention</div>
                  </div>
                  <div className="w-10 flex justify-center text-xs font-bold text-brand-gold mt-4">&rarr;</div>
                  <div className="w-[45%] text-right">
                    <span className="text-[11px] font-bold text-[#8A631F] uppercase tracking-wider">REYOU Model</span>
                    <div className="text-xs font-bold text-brand-navy mt-1">Decisive Personal Confidence</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REYOU Simulation Process Model (experience -> confidence) */}
      <section className="py-20 bg-white border-b border-[#E5E5E0]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#E5E5E0]-dark text-[#C5A059]">Methodology Blueprint</span>
            <h2 className="font-serif text-3xl md:text-4xl text-brand-navy font-bold tracking-tight mt-2 pb-4">
              The REYOU Simulation Engine Model
            </h2>
            <div className="w-16 h-0.5 bg-[#C5A059] mx-auto"></div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-6 gap-4" id="simulation-model-flow">
            {[
              { step: '01', title: 'Experience', desc: 'Confront real complex financial salary challenges' },
              { step: '02', title: 'Discussion', desc: 'Analyse scenarios collectively in structured peer roles' },
              { step: '03', title: 'Decision', desc: 'Perform binding capital allocations & risk choices' },
              { step: '04', title: 'Consequence', desc: 'Sustain live event shocks and observe aftermath' },
              { step: '05', title: 'Reflection', desc: 'Defend decisions in a structured leadership defense round' },
              { step: '06', title: 'Confidence', desc: 'Secure real capability validated, not just measured' },
            ].map((node, i) => (
              <div key={node.step} className="bg-white border border-[#E5E5E0] p-5 text-center relative rounded-none hover:border-[#C5A059] transition-all">
                <div className="font-mono text-xs font-bold text-[#C5A059] mb-1">{node.step}</div>
                <h4 className="font-serif text-sm font-bold text-brand-navy mb-2">{node.title}</h4>
                <p className="text-[11px] text-gray-500 leading-normal">{node.desc}</p>
                {i < 5 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10 font-serif text-[#C5A059] text-lg font-bold">
                    &rarr;
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audience Features Grid: Students, Parents, Schools */}
      <section className="py-20 bg-[#F7F7F5]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-8">
            
            {/* For Students Box */}
            <div className="bg-white p-8 border border-[#E5E5E0] rounded-none flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 border border-[#E5E5E0] text-[#C5A059] flex items-center justify-center rounded-none mb-6 bg-[#FCFCFB]">
                  <BookOpen className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">For Students</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1 mb-4">Learn The Skills School Rarely Teaches</h3>
                
                <p className="text-[#6B6B66] text-xs leading-relaxed mb-6">
                  No textbooks. No passive desks. Steer five simulations focused on heavy salary allocations, threat management, and investment defense.
                </p>

                <div className="space-y-3 mb-6">
                  {[
                    'Financial Confidence',
                    'Communication under pressure',
                    'Strategic Capital Allocation',
                    'Team Collaboration (5 students per team)',
                    'Critical Risk Assessment'
                  ].map((skill) => (
                    <div key={skill} className="flex items-center space-x-2 text-xs text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => onNavigate('students')}
                className="w-full py-3 bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
              >
                Access Student Hub
              </button>
            </div>

            {/* For Parents Box */}
            <div className="bg-white p-8 border border-[#E5E5E0] rounded-none flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 border border-[#E5E5E0] text-[#C5A059] flex items-center justify-center rounded-none mb-6 bg-[#FCFCFB]">
                  <Heart className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">For Parents</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1 mb-4">Beyond Marks. Built For Real Life.</h3>
                
                <p className="text-[#6B6B66] text-xs leading-relaxed mb-6">
                  Academic grades tell part of the story. Our parent reports highlight concrete psychological metrics such as scam diagnostic capability and self-reflection clarity.
                </p>

                <div className="space-y-3 mb-6">
                  {[
                    'Sophisticated Financial Awareness',
                    'Accountability & Decision Making',
                    'Rigorous Scam Red-Flag Detection',
                    'Interactive Performance Analytics',
                    'Institutional Certificate Delivery'
                  ].map((skill) => (
                    <div key={skill} className="flex items-center space-x-2 text-xs text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => onNavigate('reports')}
                className="w-full py-3 bg-white hover:bg-[#F7F7F5] border border-[#1A1A1A] text-brand-navy text-[10px] font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
              >
                Examine Parent Reports
              </button>
            </div>

            {/* For Schools Box */}
            <div className="bg-white p-8 border border-[#E5E5E0] rounded-none flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 border border-[#E5E5E0] text-[#C5A059] flex items-center justify-center rounded-none mb-6 bg-[#FCFCFB]">
                  <Building className="w-5 h-5" />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#C5A059]">For Schools</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1 mb-4">Future-Ready Student Development for Modern Institutions</h3>
                
                <p className="text-[#6B6B66] text-xs leading-relaxed mb-6">
                  Distinguish your high school by incorporating high-trust practical decision labs aligned directly with the OECD learning frameworks.
                </p>

                <div className="space-y-3 mb-6">
                  {[
                    'Exceptional Classroom Student Engagement',
                    'Deeper Parent Loyalty and Enrolment Trust',
                    'Aligns perfectly with standard financial curricula',
                    'Cohort-wide principal level recommendation report',
                    'Integrated facilitator session flow logs'
                  ].map((skill) => (
                    <div key={skill} className="flex items-center space-x-2 text-xs text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[#C5A059]"></span>
                      <span>{skill}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button 
                onClick={() => onNavigate('contact')}
                className="w-full py-3 bg-[#1A1A1A] hover:bg-[#333] text-white text-[10px] font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
              >
                Request Partnership Model
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Secondary Accent Banner explaining "Not an LMS/Not a Game" */}
      <section className="bg-[#1A1A1A] py-16 text-white border-t-2 border-[#C5A059]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h3 className="font-serif text-xl md:text-2xl text-[#C5A059] font-bold tracking-widest uppercase mb-4">
            REYOU Capability Guard
          </h3>
          <p className="text-gray-300 font-light text-sm md:text-base leading-relaxed mb-8">
            REYOU Education does not issue stock tips, gamify market tickers, or host standard multiple-choice question sets. 
            We simulate the critical gravity of financial decisions in an institutional, facilitator-led framework. 
            Our graduates leave not with a school score, but with validated capability.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold tracking-wider text-gray-400">
            <span>✓ NO TRADING TRAPS</span>
            <span className="h-4 w-px bg-white/10"></span>
            <span>✓ NO RANDOM MCQS</span>
            <span className="h-4 w-px bg-white/20"></span>
            <span>✓ STABILIZED CAPABILITY</span>
          </div>
        </div>
      </section>
    </div>
  );
}

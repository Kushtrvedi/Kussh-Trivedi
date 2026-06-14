import React, { useState } from 'react';
import { Team, CertificateLevel } from '../types';
import { Award, Printer, ShieldCheck } from 'lucide-react';

interface CertificateGeneratorProps {
  teams: Team[];
  activeTeamId: string;
}

export default function CertificateGenerator({ teams, activeTeamId }: CertificateGeneratorProps) {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  const [selectedStudentId, setSelectedStudentId] = useState<string>(activeTeam.students[0]?.id || '');
  const [certLevel, setCertLevel] = useState<CertificateLevel>(CertificateLevel.DISTINGUISHED);
  const [customSignatory, setCustomSignatory] = useState('Dr. Vikram Sen, Academic Director');

  const activeStudent = activeTeam.students.find(s => s.id === selectedStudentId) || activeTeam.students[0];

  const handlePrintCertificate = () => {
    window.print();
  };

  const certificateDescriptions = {
    [CertificateLevel.EMERGING]: 'for completing initial financial literacy budgeting challenges with emerging personal accountability.',
    [CertificateLevel.DEVELOPING]: 'for demonstrating systematic understanding of emergency protection reserves and multi-role operations planning.',
    [CertificateLevel.PROFICIENT]: 'for demonstrating rigorous diagnostic capability across high-yield scams and balanced asset division systems.',
    [CertificateLevel.DISTINGUISHED]: 'for demonstrating elite non-cognitive capability, exemplary leadership during defense rounds, and balanced strategic wealth creation.'
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in text-[#1A1A1A]" id="certificate-generator-viewport">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#C5A059] italic mb-3 block">
          Credential Suite
        </span>
        <h1 className="font-serif text-3xl md:text-4xl text-brand-navy font-bold tracking-tight mt-2 mb-3">
          REYOU Digital Capability Credentials
        </h1>
        <p className="text-gray-500 font-serif text-sm italic font-light">
          "Credentials signifying verified capability and behavioral teamwork, not arbitrary text grades."
        </p>
        <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-4"></div>
      </div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Certificate parameters editor */}
        <div className="lg:col-span-1 bg-white border border-[#E5E5E0] p-5 rounded-none space-y-6 relative">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
          <h4 className="font-serif text-xs uppercase tracking-widest font-bold text-[#1A1A1A] border-b border-gray-100 pb-2 pl-2">
            Credential Registry
          </h4>

          {/* Student picker */}
          <div className="pl-2">
            <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Select Graduate</label>
            <select
              value={selectedStudentId}
              onChange={(e) => setSelectedStudentId(e.target.value)}
              className="w-full bg-[#F7F7F5] border border-[#E5E5E0] rounded-none text-xs font-semibold px-2.5 py-2 text-brand-navy focus:outline-none cursor-pointer focus:ring-0"
            >
              {activeTeam.students.map((student) => (
                <option key={student.id} value={student.id}>{student.name} ({student.role})</option>
              ))}
            </select>
          </div>

          {/* Capability Level Designation */}
          <div className="pl-2">
            <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1.5 font-mono">Capability Level</label>
            <div className="space-y-1">
              {Object.values(CertificateLevel).map((level) => (
                <button
                  key={level}
                  onClick={() => setCertLevel(level)}
                  className={`w-full text-left py-1.5 px-3 rounded-none text-[10px] uppercase font-bold tracking-wider cursor-pointer transition-all border
                    ${certLevel === level 
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                      : 'bg-[#F7F7F5] text-gray-500 border-transparent hover:bg-gray-100'
                    }
                  `}
                >
                  {level} Level
                </button>
              ))}
            </div>
            <p className="text-[9px] text-[#8A8A85] mt-2 leading-relaxed font-light">
              Levels reflect direct student participation scores and defense compliance, rather than tests memory.
            </p>
          </div>

          {/* Custom Signatory */}
          <div className="pl-2">
            <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1">Steering Signatory</label>
            <input
              type="text"
              value={customSignatory}
              onChange={(e) => setCustomSignatory(e.target.value)}
              className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none p-2 focus:outline-none"
            />
          </div>

          <div className="border-t border-gray-100 pt-4 pl-2">
            <button
              onClick={handlePrintCertificate}
              className="w-full py-2.5 bg-[#1A1A1A] text-white text-[10px] font-bold uppercase tracking-widest hover:bg-[#333333] rounded-none flex items-center justify-center space-x-1.5 cursor-pointer focus:outline-none transition-colors"
            >
              <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>Print Official Certificate</span>
            </button>
          </div>
        </div>

        {/* Certificate Display Screen */}
        <div className="lg:col-span-3">
          <div 
            className="relative bg-[#FCFBF7] border-[12px] border-[#FAF9F6] shadow-xs p-10 md:p-14 text-center space-y-8 select-none print:shadow-none print:border-none uppercase"
            style={{
              backgroundImage: 'radial-gradient(#D4AF37 0.5px, transparent 0.5px)',
              backgroundSize: '16px 16px',
              borderImage: 'linear-gradient(to right, #C5A059, #FAF9F6, #A58039) 30',
              borderStyle: 'solid'
            }}
            id="certificate-canvas"
          >
            {/* Embedded Inner Border and Graphic Filigree */}
            <div className="absolute inset-4 border border-[#C5A059]/30 pointer-events-none"></div>
            <div className="absolute inset-5 border-2 border-[#C5A059]/10 pointer-events-none"></div>

            {/* Emblem Header */}
            <div className="relative mx-auto w-14 h-14 rounded-full bg-[#1A1A1A] flex items-center justify-center border-[3px] border-[#C5A059]">
              <Award className="w-7 h-7 text-[#C5A059] animate-fade-in" />
            </div>

            {/* Title */}
            <div className="space-y-1">
              <h3 className="font-serif text-[10px] font-extrabold tracking-[0.25em] text-[#A58039]">REYOU EXPERIENTIAL INSTITUTION OF LEARNING</h3>
              <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-[#1A1A1A] uppercase">Certificate of Capability</h2>
            </div>

            {/* Body */}
            <div className="space-y-4 max-w-xl mx-auto">
              <p className="font-serif text-xs italic text-gray-500 lowercase">This is to officially certify that</p>
              
              <h1 className="font-serif text-3xl font-extrabold text-[#112441] tracking-wide border-b border-[#E5E5E0] pb-2 capitalize">
                {activeStudent ? activeStudent.name : 'Student Name'}
              </h1>

              <p className="text-xs text-gray-500 leading-relaxed font-sans normal-case font-light">
                has successfully completed the structured curriculum of the flagship <strong className="text-gray-950 font-bold leading-normal">REYOU Financial Intelligence Challenge Simulation</strong> inside the active classroom cohort, scoring a <strong className="text-[#896420] font-bold uppercase">{certLevel} Level Classification</strong>.
              </p>

              <p className="text-[11px] font-serif italic text-[#1A1A1A] normal-case max-w-md mx-auto leading-relaxed border-t border-[#E5E5E0] pt-4">
                "{certificateDescriptions[certLevel]}"
              </p>
            </div>

            {/* Footer with Signatories */}
            <div className="grid grid-cols-2 gap-8 max-w-lg mx-auto pt-8">
              <div className="space-y-1 text-center">
                <div className="font-serif text-sm italic text-[#1A1A1A] border-b border-gray-200 pb-1">
                  {customSignatory}
                </div>
                <span className="text-[8px] text-gray-400 uppercase tracking-widest block font-bold">Academic Director</span>
              </div>

              <div className="space-y-1 text-center">
                <div className="font-serif text-sm italic text-[#1A1A1A] border-b border-gray-200 pb-1 font-light">
                  Prof. Ananya Roy, Lead Facilitator
                </div>
                <span className="text-[8px] text-gray-400 uppercase tracking-widest block font-bold">Steering Evaluator</span>
              </div>
            </div>

            {/* Official Validation Token badge */}
            <div className="pt-6 font-mono text-[8px] text-gray-400 tracking-wider flex items-center justify-center space-x-1.5 normal-case">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
              <span>AUTHENTIC GRANTED KEY: ry-auth-{activeStudent ? activeStudent.id : 'std'}-{certLevel.substring(0,3).toLowerCase()}</span>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

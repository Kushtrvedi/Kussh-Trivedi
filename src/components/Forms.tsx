import React, { useState } from 'react';
import { InquiryFormInput } from '../types';
import { Mail, CheckCircle, ShieldCheck } from 'lucide-react';

export default function Forms() {
  const [formInput, setFormInput] = useState<InquiryFormInput>({
    name: '',
    email: '',
    schoolName: '',
    role: 'Principal',
    studentCount: 150,
    message: ''
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formInput.name || !formInput.email || !formInput.schoolName) {
      alert('Please fill out the primary Name, Corporate Email, and School Name fields.');
      return;
    }

    setFormSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in text-brand-charcoal" id="contact-hub-wrapper">
      {/* Editorial Header */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#C5A059] mb-3 block italic">Partnership Inquiries</span>
        <h1 className="font-serif text-3xl md:text-5xl text-brand-navy font-bold tracking-tight mt-2 mb-3">
          Partner With REYOU Education
        </h1>
        <p className="text-gray-500 font-serif text-sm italic">
          "Embed premium, high-trust decision labs and cognitive capability tracks in your school curriculum."
        </p>
        <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-4"></div>
      </div>

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Side: Partnership models & guidelines */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">The Partnership Framework</h3>
            <p className="text-gray-500 text-sm leading-relaxed font-light">
              REYOU collaborates with premier schools, colleges, and training academies to host simulation labs led by certified dynamic facilitators. No teacher preparation or LMS overhead is needed.
            </p>
          </div>

          <div className="space-y-5">
            {[
              { title: 'CBSE & ICSE Aligned', desc: 'Directly reinforces mandatory credit modules for financial literacy and character development.' },
              { title: 'Zero Burden Setup', desc: 'Our facilitators deliver the entire experience using existing institutional flat screens or computer labs.' },
              { title: 'Continuous Growth Mapping', desc: 'Continuous transcript reports delivered direct to parents and principals following graduation.' }
            ].map((pMod) => (
              <div key={pMod.title} className="p-5 bg-white border border-[#E5E5E0] rounded-none space-y-1 relative">
                <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
                <h4 className="font-serif text-sm font-bold text-brand-navy pl-2">{pMod.title}</h4>
                <p className="text-xs text-gray-400 leading-normal pl-2">{pMod.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E5E5E0] flex items-center space-x-3 text-xs font-semibold text-[#8A8A85]">
            <Mail className="w-4 h-4 text-[#C5A059] shrink-0" />
            <span>partnership@reyou.edu.in</span>
          </div>
        </div>

        {/* Right Side: The Premium Form */}
        <div className="lg:col-span-7">
          {formSubmitted ? (
            <div className="bg-white border-t-4 border-[#C5A059] p-8 rounded-none text-center space-y-6 shadow-xs border border-[#E5E5E0] animate-fade-in">
              <div className="h-12 w-12 rounded-full bg-emerald-50 text-emerald-800 items-center justify-center flex mx-auto">
                <CheckCircle className="w-7 h-7" />
              </div>
              
              <div className="space-y-2">
                <h3 className="font-serif text-xl font-bold text-[#1A1A1A]">Partnership Proposal Received</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                  Thank you for starting a conversational request. A REYOU Senior Counselor will coordinate with your administrative representative within <strong className="text-brand-navy font-semibold">24 working hours</strong> to configure a pilot lab.
                </p>
              </div>

              <div className="p-5 bg-[#F7F7F5] border border-[#E5E5E0] text-left text-xs space-y-2 text-gray-600 rounded-none">
                <strong className="text-[#1A1A1A] uppercase text-[9px] tracking-wider block mb-2 border-b border-gray-200 pb-1 font-bold">Submitted Details Overview</strong>
                <div>Name: <span className="font-semibold text-brand-navy">{formInput.name}</span></div>
                <div>Institution: <span className="font-semibold text-brand-navy">{formInput.schoolName}</span></div>
                <div>Target Students Count: <span className="font-semibold text-brand-navy">{formInput.studentCount}</span></div>
              </div>

              <button
                onClick={() => setFormSubmitted(false)}
                className="px-6 py-2.5 bg-[#F7F7F5] hover:bg-[#E5E5E0] border border-[#E5E5E0] text-brand-navy text-[10px] font-bold uppercase tracking-widest rounded-none transition-colors cursor-pointer"
              >
                Submit Another Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#E5E5E0] p-8 rounded-none shadow-xs space-y-6" id="partnership-form">
              <h3 className="font-serif text-lg font-bold text-brand-navy border-b border-[#E5E5E0] pb-3 uppercase tracking-wider text-xs">
                Request A Conversation
              </h3>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Your Full Name</label>
                  <input
                    type="text"
                    required
                    value={formInput.name}
                    onChange={(e) => setFormInput({ ...formInput, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-sans p-2.5 focus:outline-none focus:ring-0"
                    id="input-form-name"
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Corporate Email Address</label>
                  <input
                    type="email"
                    required
                    value={formInput.email}
                    onChange={(e) => setFormInput({ ...formInput, email: e.target.value })}
                    placeholder="headmaster@school.com"
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-sans p-2.5 focus:outline-none focus:ring-0"
                    id="input-form-email"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Institution / School Name</label>
                  <input
                    type="text"
                    required
                    value={formInput.schoolName}
                    onChange={(e) => setFormInput({ ...formInput, schoolName: e.target.value })}
                    placeholder="e.g. Royal Academy"
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-sans p-2.5 focus:outline-none focus:ring-0"
                    id="input-form-school"
                  />
                </div>

                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Institutional Role</label>
                  <select
                    value={formInput.role}
                    onChange={(e) => setFormInput({ ...formInput, role: e.target.value })}
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-semibold p-2.5 focus:outline-none text-brand-navy cursor-pointer focus:ring-0"
                    id="select-form-role"
                  >
                    <option value="Principal">Principal / Headmaster</option>
                    <option value="Steering Trustee">Trustee / Owner</option>
                    <option value="Senior Coordinator">Academic Faculty Coordinator</option>
                    <option value="Educational Distributor">Channel Partner</option>
                    <option value="Parent Delegate">Parent Association Delegate</option>
                  </select>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Target Annual Student Count</label>
                  <input
                    type="number"
                    min="50"
                    max="10000"
                    value={formInput.studentCount}
                    onChange={(e) => setFormInput({ ...formInput, studentCount: parseInt(e.target.value) || 50 })}
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-sans p-2.5 focus:outline-none focus:ring-0"
                    id="input-form-students-count"
                  />
                </div>

                <div className="pt-6 font-mono text-[9px] text-[#8A8A85] leading-snug flex items-center space-x-2">
                  <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" />
                  <span>Secure administrative submission governed under REYOU Privacy Mandates.</span>
                </div>
              </div>

              <div>
                <label className="text-[9px] uppercase font-bold text-gray-400 block mb-1 tracking-wider">Detailed Message / Integration Window</label>
                <textarea
                  required
                  value={formInput.message}
                  onChange={(e) => setFormInput({ ...formInput, message: e.target.value })}
                  placeholder="Detail preferred integration months, batch sizes, or customized curricular requests..."
                  rows={4}
                  className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-brand-gold text-xs rounded-none font-sans p-2.5 focus:outline-none focus:ring-0"
                  id="input-form-message"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#1A1A1A] hover:bg-[#333333] text-white text-xs font-bold uppercase tracking-widest rounded-none transition-all shadow-sm cursor-pointer focus:outline-none"
                id="btn-submit-partnership"
              >
                Request A Conversation
              </button>
            </form>
          )}
        </div>

      </div>
    </div>
  );
}

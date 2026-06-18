import React, { useState } from 'react';
import { Team, StudentRole, WorkbookAnswers, ShowcasePortfolio } from '../types';
import { Info, ShieldCheck, FileText, CheckCircle2, AlertTriangle, BookOpen, Layers, Award, Save, ChevronRight, Lock, User, MessageSquare, Zap, Sparkles, TrendingUp, Hand, Check, Send, Terminal, Shield, AlertCircle, Users, GraduationCap, Printer, ArrowUpRight, Brain, Briefcase, Trophy } from 'lucide-react';
import { STUDENT_WORKBOOKS } from '../data/deliveryAssets';
import { AIMemoryService } from '../services/aiMemoryService';
import ReflectionIntelligenceConsole from './ReflectionIntelligenceConsole';

interface StudentExperienceProps {
  teams: Team[];
  activeTeamId: string;
  onUpdateTeam: (updatedTeam: Team) => void;
  isLocked: boolean;
}

export default function StudentExperience({ teams, activeTeamId, onUpdateTeam, isLocked }: StudentExperienceProps) {
  // Load initially logged roll number
  const [loggedRoll, setLoggedRoll] = useState<string | null>(() => {
    return sessionStorage.getItem('reyou_logged_student_roll');
  });
  
  const [inputRoll, setInputRoll] = useState('');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [identifiedStudent, setIdentifiedStudent] = useState<any>(null);
  const [identifiedTeam, setIdentifiedTeam] = useState<Team | null>(null);

  // Find which team and student matches the logged roll number
  let loggedStudent: any = null;
  let loggedTeam: Team | null = null;
  if (loggedRoll) {
    for (const team of teams) {
      const s = team.students.find(student => student.rollNumber?.toUpperCase() === loggedRoll.toUpperCase());
      if (s) {
        loggedStudent = s;
        loggedTeam = team;
        break;
      }
    }
  }

  // Force activeTeam to match logged student's assigned group, or fallback to parent activeTeamId
  const activeTeam = loggedTeam || teams.find(t => t.id === activeTeamId) || teams[0];
  const [selectedRoleInfo, setSelectedRoleInfo] = useState<StudentRole>('Team Lead');
  
  // Outer tabs: Roster or Workbook or Credentials or Collaboration Dashboard or Profile
  const [activeTab, setActiveTab] = useState<'roster' | 'workbook' | 'credentials' | 'collaboration' | 'profile' | 'specialisms' | 'showcase'>('profile');

  // Showcase Edit Draft States
  const [isEditingShowcase, setIsEditingShowcase] = useState(false);
  const [showcaseTitleDraft, setShowcaseTitleDraft] = useState('');
  const [showcaseBioDraft, setShowcaseBioDraft] = useState('');
  const [showcaseAspirationDraft, setShowcaseAspirationDraft] = useState('');
  const [showcaseSkillsDraft, setShowcaseSkillsDraft] = useState<string[]>([]);
  const [showcaseSummariesDraft, setShowcaseSummariesDraft] = useState<Record<string, { summary: string; rationale: string; skillsHighlighted: string[]; confidenceRating: number }>>({});

  // Helper inside component to construct default portfolios based on team data
  const createDefaultShowcase = (student: any, teamName: string): ShowcasePortfolio => {
    const roleName = student?.role || 'Team Lead';
    let bio = `As the ${roleName} of Cooperative ${teamName}, I led strategic thinking, evaluated market volatilities, and calibrated defensive frameworks.`;
    let career = 'Financial Strategy, Corporate Auditing, and Risk Safeguarding.';
    
    // Attempt to pull direct insights from team's existing decisions
    const hasEmergency = activeTeam.allocation.emergency > 0;
    const hasScams = Object.keys(activeTeam.scamEvaluations).length > 0;
    const hasWealth = activeTeam.wealthAllocation.mutualFunds >= 150000;

    return {
      narrativeTitle: `${student?.name}'s Experiential Capability Portfolio`,
      professionalBio: bio,
      careerAspiration: career,
      featuredSkills: [
        roleName === 'Risk Lead' ? 'Risk Safeguarding' : 'Strategic Governance', 
        'Emergency Asset Weighting', 
        'Team Consensus Building',
        roleName === 'Strategy Lead' ? 'Ventures Margin Analysis' : 'Capital Buffering'
      ],
      projectSummaries: {
        'sim1': {
          summary: `Designed systemic financial structures exactly matching dynamic budget realities of ₹55,000 for ${teamName}.`,
          rationale: hasEmergency ? `Prioritized creating a robust emergency reserve of ₹${activeTeam.allocation.emergency.toLocaleString()} to prevent interest trap locks.` : 'Prioritized creating emergency reserves to prevent predatory debt trapping.',
          skillsHighlighted: ['Capital Buffering', 'Budget Calibration'],
          confidenceRating: 4
        },
        'sim2': {
          summary: 'Strategized immediate financial shielding under family crisis shock of unplanned surgical bills.',
          rationale: 'Liquidated high-friction allocations while protecting high-impact long-term compounded investments.',
          skillsHighlighted: ['Crisis Allocation', 'Resilience Modelling'],
          confidenceRating: 5
        },
        'sim3': {
          summary: 'Performed critical financial safety checks over high-yield investment programs and social-task traps.',
          rationale: hasScams ? `Declined high-yield schemes by identifying lack of auditor transparency logs.` : 'Declined SEBI-exempt yield claims by identifying red-flags.',
          skillsHighlighted: ['Scam Diagnostics', 'Financial Regulation Check'],
          confidenceRating: 5
        },
        'sim4': {
          summary: 'Formulated a comprehensive ₹10 Lakh wealth allocation strategy balancing equity growth and term security.',
          rationale: hasWealth ? `Structured active insurance lines and broad mutual fund diversification index strategies with ₹${activeTeam.wealthAllocation.mutualFunds.toLocaleString()} mutual funds.` : 'Structured active insurance lines and broad mutual fund diversification index strategies.',
          skillsHighlighted: ['Systemic Asset Allocation', 'Compound Interest Planning'],
          confidenceRating: 4
        },
        'sim5': {
          summary: 'Negotiated venture cap allocations and defended company pitches under boardroom investor review panels.',
          rationale: 'Stood firm against highly diluting equity offerings to safeguard long-term brand equity reserves.',
          skillsHighlighted: ['Venture Pitch Diligence', 'Negotiation Defense'],
          confidenceRating: 5
        }
      },
      isPublished: true
    };
  };

  // Deep-sync draft values when student changes
  React.useEffect(() => {
    if (loggedStudent) {
      const defaultValue = createDefaultShowcase(loggedStudent, activeTeam.name);
      const studentShowcase = loggedStudent.showcase || defaultValue;
      
      setShowcaseTitleDraft(studentShowcase.narrativeTitle);
      setShowcaseBioDraft(studentShowcase.professionalBio);
      setShowcaseAspirationDraft(studentShowcase.careerAspiration);
      setShowcaseSkillsDraft(studentShowcase.featuredSkills || []);
      
      // Merge current draft summaries
      const defaultSummaries = defaultValue.projectSummaries;
      const studentSummaries = studentShowcase.projectSummaries || {};
      const mergedSummaries = { ...defaultSummaries, ...studentSummaries };
      setShowcaseSummariesDraft(mergedSummaries);
    }
  }, [loggedStudent?.id, activeTeam.id]);

  // Local Aux Simulation States
  const [auxScenChoices, setAuxScenChoices] = useState<Record<string, 'A' | 'B' | 'C'>>(() => {
    return JSON.parse(sessionStorage.getItem('reyou_logged_aux_choices') || '{}');
  });
  const [auxScenRationales, setAuxScenRationales] = useState<Record<string, string>>(() => {
    return JSON.parse(sessionStorage.getItem('reyou_logged_aux_rationales') || '{}');
  });

  const handleSaveShowcase = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;
    if (!loggedStudent) return;

    const showcaseData: ShowcasePortfolio = {
      narrativeTitle: showcaseTitleDraft,
      professionalBio: showcaseBioDraft,
      careerAspiration: showcaseAspirationDraft,
      featuredSkills: showcaseSkillsDraft,
      projectSummaries: showcaseSummariesDraft,
      isPublished: true
    };

    const updatedStudents = activeTeam.students.map(s => {
      if (s.id === loggedStudent.id) {
        return {
          ...s,
          showcase: showcaseData,
          decisionsMade: (s.decisionsMade || 0) + 1,
          engagementScore: Math.min(100, (s.engagementScore || 80) + 5)
        };
      }
      return s;
    });

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents
    });

    setIsEditingShowcase(false);
    setSaveStatus("Capability portfolio showcase saved and published live on the central ledger.");
    setTimeout(() => setSaveStatus(null), 3050);
  };

  const handleAuxScenSubmit = (key: string, choice: 'A' | 'B' | 'C') => {
    if (isLocked) return;
    if (!loggedStudent) return;

    const rat = auxScenRationales[key] || '';
    if (!rat.trim()) {
      alert("Please provide your team's structural justification narrative to secure the credential gate.");
      return;
    }

    // Save local selection
    const nextChoices = { ...auxScenChoices, [key]: choice };
    setAuxScenChoices(nextChoices);
    sessionStorage.setItem('reyou_logged_aux_choices', JSON.stringify(nextChoices));

    // Register into reflections list of student profile
    const updatedStudents = activeTeam.students.map(s => {
      if (s.id === loggedStudent.id) {
        const cleanReflections = (s.reflections || []).filter(r => r.simulationId !== `aux-${key}`);
        
        let label = key === 'crisis' ? 'Crisis Leadership: Flash Liquidity Run' : key === 'ethics' ? 'Ethical Study: Speculative Off-Book Bounty' : 'Consensus Arbitration: Solar Cooperatives Storage';
        cleanReflections.push({
          simulationId: `aux-${key}`,
          question: `Advanced Module: ${label}. Choice: Option ${choice}`,
          answer: `Rationale: ${rat}`,
          timestamp: new Date().toISOString()
        });

        // Parse showcase summaries
        const currentShowcase = s.showcase || createDefaultShowcase(s, activeTeam.name);
        const summaries = { ...(currentShowcase.projectSummaries || {}) };
        
        const skillsMap: Record<string, string[]> = {
          crisis: ['Crisis Liquidation', 'Reserve Sufficiency', 'Macro Liquidity'],
          ethics: ['Ethical Transparency', 'Regulatory Obedience', 'Ponzi Risk Shield'],
          grid: ['Stakeholder Arbitration', 'Sodium-Ion ESG Valuation', 'Microgrid Allocation']
        };

        summaries[`aux-${key}`] = {
          summary: `Collaborated as ${s.role} to resolve high-stakes complex scenario '${label}' by electing Option ${choice}.`,
          rationale: `Strategic Justification: ${rat}`,
          skillsHighlighted: skillsMap[key] || ['Experiential Problem Solving'],
          confidenceRating: 5
        };

        return {
          ...s,
          reflections: cleanReflections,
          showcase: {
            ...currentShowcase,
            projectSummaries: summaries
          },
          decisionsMade: (s.decisionsMade || 0) + 1,
          engagementScore: Math.min(100, (s.engagementScore || 80) + 8),
          participationScore: Math.min(100, (s.participationScore || 80) + 8),
          confidenceScore: Math.min(100, (s.confidenceScore || 75) + 6)
        };
      }
      return s;
    });

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents
    });

    setSaveStatus(`Specialism scenario '${key.toUpperCase()}' resolved. Core stats boosted and published to portfolio.`);
    setTimeout(() => setSaveStatus(null), 3500);
  };
  
  // Student Collaboration Dashboard States
  const [collabChatInput, setCollabChatInput] = useState('');
  const [sharedNotesDraft, setSharedNotesDraft] = useState(() => activeTeam.sharedNotes || '');
  const [collabActiveTopic, setCollabActiveTopic] = useState<'s1-budget' | 's2-crisis' | 's3-security' | 's4-strategy' | 's5-defense'>('s1-budget');
  const [studentVoteChoices, setStudentVoteChoices] = useState<Record<string, 'A' | 'B' | 'C'>>({}); // decisionKey -> choice ('A' | 'B' | 'C')
  const [isNotesSaving, setIsNotesSaving] = useState(false);

  // Sync shared notes draft when switching teams
  React.useEffect(() => {
    setSharedNotesDraft(activeTeam.sharedNotes || '');
  }, [activeTeam.id, activeTeam.sharedNotes]);

  // Workbook specific selectors
  const [activeWorkbookPage, setActiveWorkbookPage] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [showStudentGuidance, setShowStudentGuidance] = useState<boolean>(false);

  // Private Reflection Journal State Variables
  const [journalSimId, setJournalSimId] = useState<string>('sim1');
  const [journalTakeaways, setJournalTakeaways] = useState('');
  const [journalChallenges, setJournalChallenges] = useState('');
  const [journalImpact, setJournalImpact] = useState('');
  const [journalIsObscured, setJournalIsObscured] = useState(true);
  const [journalSaveStatus, setJournalSaveStatus] = useState<string | null>(null);

  const handleSavePrivateJournal = (e: React.FormEvent) => {
    e.preventDefault();
    if (isLocked) return;
    if (!loggedStudent) return;

    const answerString = JSON.stringify({
      takeaways: journalTakeaways,
      challenges: journalChallenges,
      impact: journalImpact
    });

    const updatedStudents = activeTeam.students.map(s => {
      if (s.id === loggedStudent.id) {
        // filter out old private journal with this simId if exists
        const cleanReflections = (s.reflections || []).filter(
          r => r.simulationId !== `journal-${journalSimId}`
        );

        cleanReflections.push({
          simulationId: `journal-${journalSimId}`,
          question: `Private Reflection Journal: ${journalSimId.toUpperCase().replace('SIM', 'Simulation ')}`,
          answer: answerString,
          timestamp: new Date().toISOString()
        });

        return {
          ...s,
          reflections: cleanReflections,
          decisionsMade: (s.decisionsMade || 0) + 1,
          engagementScore: Math.min(100, (s.engagementScore || 80) + 4)
        };
      }
      return s;
    });

    // Clear state inputs
    setJournalTakeaways('');
    setJournalChallenges('');
    setJournalImpact('');

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents
    });

    setJournalSaveStatus(`Private reflection journal entry successfully saved to secure ledger for ${journalSimId.toUpperCase().replace('SIM', 'Simulation ')}.`);
    setTimeout(() => setJournalSaveStatus(null), 3500);
  };

  const renderReflectionAnswer = (answer: string) => {
    try {
      if (answer.startsWith('{')) {
        const parsed = JSON.parse(answer);
        return (
          <div className="space-y-3 mt-1.5 font-sans border-t border-gray-100 pt-2 bg-slate-50/10 p-2 border border-dashed border-gray-200">
            {parsed.takeaways && (
              <div>
                <span className="font-extrabold text-[#1A1A1A] font-mono text-[9px] uppercase tracking-wider block">💡 Key Takeaways:</span>
                <p className="text-[11px] text-gray-700 leading-relaxed font-light mt-0.5">{parsed.takeaways}</p>
              </div>
            )}
            {parsed.challenges && (
              <div>
                <span className="font-extrabold text-[#1A1A1A] font-mono text-[9px] uppercase tracking-wider block">🏫 Structural Challenges Faced:</span>
                <p className="text-[11px] text-gray-700 leading-relaxed font-light mt-0.5">{parsed.challenges}</p>
              </div>
            )}
            {parsed.impact && (
              <div>
                <span className="font-extrabold text-blue-900 font-mono text-[9px] uppercase tracking-wider block">🎯 Decision Impact Analysis:</span>
                <p className="text-[11px] text-gray-700 font-medium leading-relaxed mt-0.5">{parsed.impact}</p>
              </div>
            )}
          </div>
        );
      }
    } catch (err) {
      // fallback
    }
    return <p className="text-[11px] text-gray-650 leading-relaxed whitespace-pre-wrap">"{answer}"</p>;
  };
  const [saveStatus, setSaveStatus] = useState<string | null>(null);

  // AI Character Roleplaying Integration Code
  const [roleplayInput, setRoleplayInput] = useState('');
  const [isRoleplayLoading, setIsRoleplayLoading] = useState(false);
  const [roleplayMessages, setRoleplayMessages] = useState<Record<number, Array<{
    sender: 'student' | 'character';
    text: string;
    timestamp: string;
    challenge?: string;
    analyticalInsight?: string;
    dynamicEscalation?: {
      title: string;
      description: string;
      riskFactor: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
    };
    roleTargetedTriggers?: {
      targetRole: string;
      conflictRole: string;
      debateDirection: string;
    };
    capabilityIndicators?: {
      leadership: number;
      riskSafeguarding: number;
      communication: number;
      adaptability: number;
      collaboration: number;
    };
    behavioralPattern?: string;
    metricImpact?: { participation: number; confidence: number; engagement: number };
  }>>>(() => ({
    1: [{ sender: 'character', text: 'Welcome, Representative. I am Sengupta, Chief Finance Auditor. I have been assigned to audit your group\'s baseline budget allocations. I must warn you: uncalibrated portfolios will trigger critical systemic flags. Outline your strategy for shielding public capital reserves immediately.', timestamp: new Date().toISOString() }],
    2: [{ sender: 'character', text: 'Step quickly, colleagues. This medical crisis is dynamic. We have an outstanding invoice of ₹25,000 for critical surgeries. If you lack direct liquid liquidity ratios or emergency reserves of ₹5,000, you will trigger dynamic predatory interest terms. How do you plan to restructure your ledger under peak load?', timestamp: new Date().toISOString() }],
    3: [{ sender: 'character', text: 'Greetings, Pioneers! Why let safe capital compound at a measly 6% under standard state banks? I can offer you a premium, SEBI-exempt 48% compound annual return directly linked to elite hydroponic crop cycles in Western agrofields. Direct your emergency buffers here is a once-in-a-lifetime harvest.', timestamp: new Date().toISOString() }],
    4: [{ sender: 'character', text: 'Greetings, Analysts. We are looking at a localized inflationary crash and spike in macro interest rates. Your ₹10 Lakh wealth portfolio weights is exposed. Defend your asset allocations. Why was term-insurance underrepresented? Justify your stance to defend client buffers.', timestamp: new Date().toISOString() }],
    5: [{ sender: 'character', text: 'Let\'s get serious. I examine margins, unit metrics, and cap structures morning to night. Your startup proposal has high overhead expectations. I\'m proposing a 45% founder equity dilution to secure our premium buffer lines. Defend why we should finance you otherwise, or walk out.', timestamp: new Date().toISOString() }]
  }));

  const handleSendRoleplayMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleplayInput.trim() || isRoleplayLoading) return;
    if (isLocked) return;

    const userMsgText = roleplayInput.trim();
    setRoleplayInput('');

    const page = activeWorkbookPage;
    const currentHist = roleplayMessages[page] || [];
    const newMsgStudent = {
      sender: 'student' as const,
      text: userMsgText,
      timestamp: new Date().toISOString()
    };
    
    const updatedHist = [...currentHist, newMsgStudent];
    setRoleplayMessages(prev => ({
      ...prev,
      [page]: updatedHist
    }));

    setIsRoleplayLoading(true);

    try {
      const charIdMap: Record<number, string> = { 1: 'vikram', 2: 'roy', 3: 'devansh', 4: 'anjali', 5: 'priyanjali' };
      const characterId = charIdMap[page];

      const response = await fetch('/api/gemini/roleplay', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          characterId,
          phase: page,
          message: userMsgText,
          history: currentHist.map(h => ({ sender: h.sender, text: h.text })),
          context: {
            student: loggedStudent ? {
              name: loggedStudent.name,
              rollNumber: loggedStudent.rollNumber,
              role: loggedStudent.role,
              engagementScore: loggedStudent.engagementScore,
              confidenceScore: loggedStudent.confidenceScore,
              participationScore: loggedStudent.participationScore
            } : { role: 'Team Lead' },
            team: {
              name: activeTeam.name,
              allocation: activeTeam.allocation,
              wealthAllocation: activeTeam.wealthAllocation,
              crisisHandled: activeTeam.crisisHandled,
              crisisRefundChoice: activeTeam.crisisRefundChoice,
              scamEvaluations: activeTeam.scamEvaluations,
              memory: activeTeam.memory
            }
          }
        })
      });

      if (!response.ok) {
        throw new Error(`Institution gateway returned error: ${response.statusText}`);
      }

      const resData = await response.json();

      const newMsgChar = {
        sender: 'character' as const,
        text: resData.reply || 'Strategic reply digested.',
        challenge: resData.challenge,
        analyticalInsight: resData.analyticalInsight,
        dynamicEscalation: resData.dynamicEscalation,
        roleTargetedTriggers: resData.roleTargetedTriggers,
        capabilityIndicators: resData.capabilityIndicators,
        behavioralPattern: resData.behavioralPattern,
        metricImpact: resData.metricImpact,
        timestamp: new Date().toISOString()
      };

      setRoleplayMessages(prev => ({
        ...prev,
        [page]: [...updatedHist, newMsgChar]
      }));

      // Gather capability indicator dynamics
      const indicators = resData.capabilityIndicators || {
        leadership: 0,
        riskSafeguarding: 0,
        communication: 0,
        adaptability: 0,
        collaboration: 0
      };

      // Update the persistent longitudinal learning memory
      const nextMemory = AIMemoryService.addObservation(activeTeam.memory, {
        phase: page,
        characterId: characterId || 'unknown',
        studentInput: userMsgText,
        aiResponse: resData.reply || '',
        patternDetected: resData.behavioralPattern || 'Standard dialogue interaction',
        insight: resData.analyticalInsight || '',
        impacts: indicators
      });

      if (loggedStudent) {
        const impact = resData.metricImpact;
        
        const updatedStudents = activeTeam.students.map(s => {
          if (s.id === loggedStudent.id) {
            // Incorporate indicators onto institutional stats index
            const adaptChange = indicators ? (indicators.adaptability || 0) : (impact?.engagement || 0);
            const collabChange = indicators ? (indicators.collaboration || 0) : (impact?.participation || 0);
            const leaderChange = indicators ? ((indicators.leadership + indicators.communication) / 2 || 0) : (impact?.confidence || 0);
            
            return {
              ...s,
              decisionsMade: (s.decisionsMade || 0) + 1,
              engagementScore: Math.max(10, Math.min(100, (s.engagementScore || 80) + adaptChange)),
              participationScore: Math.max(10, Math.min(100, (s.participationScore || 80) + collabChange)),
              confidenceScore: Math.max(10, Math.min(100, (s.confidenceScore || 75) + leaderChange))
            };
          }
          return s;
        });

        const updatedTeam = {
          ...activeTeam,
          students: updatedStudents,
          memory: nextMemory
        };
        onUpdateTeam(updatedTeam);
      } else {
        const updatedTeam = {
          ...activeTeam,
          memory: nextMemory
        };
        onUpdateTeam(updatedTeam);
      }

    } catch (err: any) {
      console.error('Roleplaying network error:', err);
      const newMsgChar = {
        sender: 'character' as const,
        text: 'The academic simulation auditing board notes your decision points. We will reflect this response in your dynamic leadership review ledger.',
        timestamp: new Date().toISOString(),
        challenge: 'Please ensure your strategy covers your minimum reserve constraints.',
        analyticalInsight: 'Local safety loop active. Synchronize credentials to re-enable remote peer-graded validations.'
      };
      setRoleplayMessages(prev => ({
        ...prev,
        [page]: [...updatedHist, newMsgChar]
      }));
    } finally {
      setIsRoleplayLoading(false);
    }
  };

  // Helper to load workbook responses safely
  const workbook: WorkbookAnswers = activeTeam.workbook || {
    sim1: { budgetPlan: '', savingsDecision: '', emergencyDecision: '', rDifficult: '', rSurprised: '', rChange: '' },
    sim2: { crisisResponse: '', revisedBudget: '', recoveryPlan: '', rOverlooked: '', rAdapt: '' },
    sim3: { scamEval: '', redFlags: [], riskNotes: '', rIdentify: '', rMiss: '' },
    sim4: { allocationNotes: '', diversificationAnalysis: '', riskNotes: '', rChoice: '', rWrong: '' },
    sim5: { companyAnalysisNotes: '', investmentReasoning: '', portfolioDefenseNotes: '', rInvest: '', rAvoid: '', rMatter: '' }
  };

  const handleVerifyRollSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    let cleanRoll = inputRoll.trim().toUpperCase();
    if (!cleanRoll) {
      setLoginError('Please enter an institutional roll number.');
      return;
    }
    
    // Auto-normalize shorthand codes (e.g., APS01 or APS1 to APS001)
    const shorthandMatch = cleanRoll.match(/^APS(\d+)$/);
    if (shorthandMatch) {
      const numVal = parseInt(shorthandMatch[1], 10);
      cleanRoll = `APS${numVal.toString().padStart(3, '0')}`;
    }
    
    // Identity mapping lookup
    let foundS: any = null;
    let foundT: Team | null = null;
    for (const team of teams) {
      const s = team.students.find(student => student.rollNumber?.toUpperCase() === cleanRoll);
      if (s) {
        foundS = s;
        foundT = team;
        break;
      }
    }
    
    if (foundS && foundT) {
      setIdentifiedStudent(foundS);
      setIdentifiedTeam(foundT);
    } else {
      setLoginError(`Roll Number "${cleanRoll}" was not found in the roster list. Check spelling or contact the facilitator.`);
    }
  };

  const handleConfirmOnboard = () => {
    if (!identifiedStudent || !identifiedTeam) return;
    
    // Update student's dynamic metadata (Attendance & logged active status)
    const updatedStudents = identifiedTeam.students.map(s => {
      if (s.id === identifiedStudent.id) {
        return {
          ...s,
          isLoggedIn: true,
          attendanceStatus: 'Present' as const
        };
      }
      return s;
    });
    
    const updatedTeam = {
      ...identifiedTeam,
      students: updatedStudents
    };
    
    onUpdateTeam(updatedTeam);
    
    // Set sessionStorage & state
    sessionStorage.setItem('reyou_logged_student_roll', identifiedStudent.rollNumber);
    setLoggedRoll(identifiedStudent.rollNumber);
    
    // Reset login forms
    setInputRoll('');
    setIdentifiedStudent(null);
    setIdentifiedTeam(null);
  };

  const handleLogout = () => {
    if (loggedStudent && loggedTeam) {
      const updatedStudents = loggedTeam.students.map(s => {
        if (s.id === loggedStudent.id) {
          return {
            ...s,
            isLoggedIn: false
          };
        }
        return s;
      });
      onUpdateTeam({
        ...loggedTeam,
        students: updatedStudents
      });
    }
    sessionStorage.removeItem('reyou_logged_student_roll');
    setLoggedRoll(null);
  };

  const milestones = [
    { label: 'Arrival', desc: 'Secure introduction and credentials verification' },
    { label: 'Team Formation', desc: 'Allocation to 1-of-5 core functional cohorts' },
    { label: 'Simulation Participation', desc: 'Active execution of budget parameters' },
    { label: 'Decision Making', desc: 'Commitment to collective capital allocation' },
    { label: 'Reflection', desc: 'Defence in classroom leadership defense rounds' },
    { label: 'Certificate', desc: 'Earn verified Digital Capability Credential' }
  ];

  const roleDetails = {
    'Team Lead': {
      title: 'Structural Team Chairman',
      tagline: 'Oversees allocation alignments and final submit confirmations.',
      duty: 'Responsible for leading the monthly budget calibration, resolving internal debate lockouts, and giving final sign-off on speculative asset weightings.',
      focus: 'Total Group Balance, Resource Preservation, Multi-role Cohesion.'
    },
    'Strategy Lead': {
      title: 'Long-Range Capital Planner',
      tagline: 'Focuses on financial literacy pillars and start-up margins.',
      duty: 'Inspects fictional startups base assets, monitors annual business growth trends, and leads evaluations during Simulation 5.',
      focus: 'Revenue growth index, Profit optimization, Cap-rates.'
    },
    'Risk Lead': {
      title: 'Tactical Shock Guard',
      tagline: 'Dissects hidden scam traps and credit buffers.',
      duty: 'Identifies high-yield scams warning signs, models consequences during Simulation 2, and locks term-insurance minimum limits.',
      focus: 'Scam red-flags, Emergency coverage, Credit line safety.'
    },
    'Communication Lead': {
      title: 'Classroom Defense Chair',
      tagline: 'Represents the cohort in facilitator presentation rounds.',
      duty: 'Pitches team resolutions to the classroom group, spearheads peer debates, and articulates asset stances effectively.',
      focus: 'Oratory confidence, Synthesis of group decisions, Debate resilience.'
    },
    'Reflection Lead': {
      title: 'Cohort Capability Analyst',
      tagline: 'Architects collective written notes and learning logs.',
      duty: 'Synthesizes insights learned from the crisis shocks, records structured consensus statements, and maintains parent metrics summaries.',
      focus: 'Self-awareness documentation, Cognitive development pathways.'
    }
  };

  const saveWorkbookAnswers = (updatedAnswers: Partial<WorkbookAnswers>) => {
    if (isLocked) return;

    let updatedStudents = [...activeTeam.students];
    if (loggedStudent) {
      updatedStudents = activeTeam.students.map(s => {
        if (s.id === loggedStudent.id) {
          const currentDecisions = s.decisionsMade || 0;
          const reflectionsList = [...(s.reflections || [])];
          const pageKey = `sim${activeWorkbookPage}` as keyof WorkbookAnswers;
          const pageAnswers = updatedAnswers[pageKey] || workbook[pageKey];

          const cleanReflections = reflectionsList.filter(r => r.simulationId !== `sim${activeWorkbookPage}`);
          let serializedAnswer = "";
          if (pageAnswers) {
            serializedAnswer = Object.entries(pageAnswers)
              .map(([q, ans]) => `${q}: ${ans}`)
              .join(" | ");
          }

          if (serializedAnswer) {
            cleanReflections.push({
              simulationId: `sim${activeWorkbookPage}`,
              question: `Simulation Phase ${activeWorkbookPage} Workbook Update`,
              answer: serializedAnswer,
              timestamp: new Date().toISOString()
            });
          }

          return {
            ...s,
            decisionsMade: currentDecisions + 1,
            engagementScore: Math.min(100, (s.engagementScore || 80) + 1),
            participationScore: Math.min(100, (s.participationScore || 80) + 1),
            confidenceScore: Math.min(100, (s.confidenceScore || 75) + 1),
            reflections: cleanReflections
          };
        }
        return s;
      });
    }

    const updatedTeam = {
      ...activeTeam,
      workbook: {
        ...workbook,
        ...updatedAnswers
      },
      students: updatedStudents
    };
    onUpdateTeam(updatedTeam);
    setSaveStatus(
      loggedStudent 
        ? `Workbook draft synchronized. Dynamic capability ledger updated live for ${loggedStudent.name} (${loggedStudent.rollNumber}).`
        : 'Workbook draft synchronized with institutional ledger.'
    );
    setTimeout(() => setSaveStatus(null), 3000);
  };

  // Simulate boosting a student's metrics
  const boostEngagement = (studentId: string) => {
    if (isLocked) return;
    const updatedStudents = activeTeam.students.map(s => {
      if (s.id === studentId) {
        return {
          ...s,
          engagementScore: Math.min(100, s.engagementScore + 5),
          participationScore: Math.min(100, s.participationScore + 2)
        };
      }
      return s;
    });

    onUpdateTeam({
      ...activeTeam,
      students: updatedStudents
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fade-in text-[#1A1A1A]" id="student-hub-container">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#C5A059] italic mb-3 block">
          Student Portal
        </span>
        <h1 className="font-serif text-3xl md:text-5xl text-brand-navy font-bold tracking-tight mt-3 mb-4">
          REYOU Financial Literacy Program
        </h1>
        <p className="text-[#8A8A85] font-serif text-lg italic">
          "Develop deep analytical thinking, risk sensitivity, and investor-focused reasoning."
        </p>
        <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-6"></div>
      </div>

      {/* UNLOGGED ACCESS: Display Login and Identification views */}
      {!loggedRoll ? (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          {identifiedStudent ? (
            /* Step 5 - Identification Mapping Card */
            <div className="bg-white border-2 border-[#1A1A1A] p-8 max-w-lg mx-auto relative shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#C5A059]"></div>
              <div className="text-center space-y-4">
                <div className="h-12 w-12 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto text-emerald-600">
                  <CheckCircle2 className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <span className="text-[9px] font-mono text-emerald-800 tracking-widest uppercase font-black bg-emerald-50 px-2 py-0.5 rounded-none">IDENTITY VERIFIED</span>
                  <h2 className="font-serif text-2xl font-bold text-[#1A1A1A] mt-1.5">{identifiedStudent.name}</h2>
                  <p className="text-xs text-gray-400 font-light mt-0.5">Roll Number: {identifiedStudent.rollNumber}</p>
                </div>

                <div className="bg-[#FBFBFA] border border-gray-150 p-4 text-left space-y-2 text-xs font-mono">
                  <div className="flex justify-between border-b border-gray-200 pb-1.5">
                    <span className="text-gray-400">Assigned Cohort:</span>
                    <span className="font-bold text-[#1A1A1A] uppercase">{identifiedTeam?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-200 pb-1.5">
                    <span className="text-gray-400">Designated Role:</span>
                    <span className="font-bold text-[#C5A059] uppercase">{identifiedStudent.role}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Authorization:</span>
                    <span className="font-bold text-emerald-700 uppercase">ACCESS CLEARED (LEVEL 1)</span>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-2">
                  <button
                    onClick={() => {
                      setIdentifiedStudent(null);
                      setIdentifiedTeam(null);
                    }}
                    className="flex-1 py-3 bg-white border border-[#E5E5E0] hover:bg-gray-50 text-gray-600 text-[10px] uppercase font-mono tracking-wider font-extrabold cursor-pointer rounded-none"
                  >
                    Back to Login
                  </button>
                  <button
                    onClick={handleConfirmOnboard}
                    className="flex-1 py-3 bg-[#1A1A1A] text-white hover:bg-[#333] text-[10px] uppercase font-mono tracking-wider font-extrabold cursor-pointer rounded-none border-none animate-fade-in"
                  >
                    Start Simulation ➔
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Step 4 - Student Login Box */
            <div className="bg-white border-y-4 border-x border-[#1A1A1A] p-8 max-w-md mx-auto relative shadow-lg">
              <div className="bg-[#C5A059] h-1.5 absolute top-0 left-0 right-0"></div>
              <div className="text-center space-y-2 mb-6">
                <span className="text-[10px] tracking-widest font-mono text-gray-450 uppercase font-bold block">SECURE GATEWAY</span>
                <h2 className="font-serif text-xl font-bold text-brand-navy">Enter Roll Number</h2>
                <p className="text-[11px] text-gray-450 font-light">Input your assigned school roll code to unlock the simulator workbook.</p>
              </div>

              <form onSubmit={handleVerifyRollSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label htmlFor="rollNumber" className="block text-[10px] font-mono tracking-wider text-gray-650 uppercase font-extrabold">Your Roll Number</label>
                  <input
                    id="rollNumber"
                    type="text"
                    required
                    value={inputRoll}
                    onChange={(e) => setInputRoll(e.target.value)}
                    placeholder="e.g. APS034, APS001"
                    className="w-full text-center tracking-wider text-base uppercase bg-[#F7F7F5] border border-[#E5E5E0] hover:border-gray-305 focus:border-[#C5A059] rounded-none p-3 focus:outline-none font-mono"
                  />
                  {loginError && (
                    <span className="text-[10px] font-mono text-red-700 block mt-1 leading-normal font-semibold">
                      ⚠️ {loginError}
                    </span>
                  )}
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#1A1A1A] text-white hover:bg-[#333] text-xs uppercase font-mono tracking-widest font-extrabold cursor-pointer rounded-none border-none transition-all flex items-center justify-center gap-1.5"
                >
                  Verify Credentials <ChevronRight className="w-4 h-4 text-[#C5A059]" />
                </button>
              </form>

              <div className="border-t border-gray-100 mt-6 pt-4 text-center">
                <span className="text-[9px] text-gray-400 font-mono tracking-wider uppercase block font-medium">REYOU CLASSROOM PROGRAM PLATFORM</span>
              </div>
            </div>
          )}

          {/* Sandbox Helper Companion Card */}
          <div className="mt-12 bg-white border border-[#E5E5E0] p-6 rounded-none space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 bg-[#F4EEDF] text-[#A58039] text-[8px] font-mono uppercase font-bold">Sandbox Companion</span>
              <h3 className="font-serif text-xs font-bold text-[#1A1A1A] uppercase tracking-wider">Convenient Roster Index for Quick Trials</h3>
            </div>
            <p className="text-[11px] text-gray-500 font-light leading-relaxed">
              Click on any candidate roll code below to copy it into the authentication box above for instant credential testing.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-2">
              {teams.map(team => (
                <div key={team.id} className="bg-[#FBFBFA] border border-gray-150 p-3 space-y-1">
                  <span className="text-[9.5px] font-black uppercase text-[#1A1A1A] block border-b border-gray-200 pb-1">{team.name.replace('Pioneers','').replace('Horizons','').replace('Analysts','').replace('Strategists','').replace('Innovators','')}</span>
                  <div className="space-y-1">
                    {team.students.slice(0, 3).map(st => (
                      <button
                        key={st.id}
                        onClick={() => setInputRoll(st.rollNumber || '')}
                        className="w-full text-left font-mono text-[10.5px] hover:text-[#C5A059] block truncate cursor-pointer transition-colors pt-0.5"
                        title={`Role: ${st.role}`}
                      >
                        🔑 <strong className="text-[#A58039] font-bold">{st.rollNumber}</strong> <span className="text-gray-500">{st.name.split(' ')[0]}</span>
                      </button>
                    ))}
                    {team.students.length > 3 && (
                      <span className="text-[8.5px] text-gray-400 block pt-1 italic">+ {team.students.length - 3} candidates</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* LOGGED IN ACTIVE STUDENT WORKSPACE */
        <>
          {/* Active Candidate Status Header */}
          <div className="max-w-5xl mx-auto mb-6 bg-[#1A1A1A] text-white p-4 rounded-none border border-[#C5A059] flex flex-col sm:flex-row justify-between items-center gap-4 shadow-md animate-fade-in">
            <div className="flex items-center gap-3">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse border border-emerald-400 shrink-0" />
              <div className="text-xs font-mono leading-relaxed">
                <span className="text-gray-400 uppercase tracking-widest text-[8px] block font-bold">AUTHENTICATED CANDIDATE PROFILE</span>
                <span className="font-serif text-sm font-bold text-[#C5A059]">{loggedStudent?.name}</span>
                <span className="text-gray-400"> • Code: </span>
                <span className="font-black text-white">{loggedStudent?.rollNumber}</span>
                <span className="text-gray-400"> • Assigned Group: </span>
                <span className="font-bold text-gray-200 uppercase text-[10px]">{activeTeam.name}</span>
                <span className="text-gray-400"> • Role Duty: </span>
                <span className="font-bold text-[#C5A059] uppercase text-[10px]">{loggedStudent?.role}</span>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="px-3 py-1.5 bg-white hover:bg-gray-100 text-[#1A1A1A] text-[9px] uppercase font-mono tracking-widest font-bold cursor-pointer transition-all border-none focus:outline-none whitespace-nowrap"
            >
              Logout (Switch Candidate)
            </button>
          </div>

          {/* Outer Dashboard Tabs */}
          <div className="designer-tabs-container justify-center" role="tablist" aria-label="Student Dashboard Tabs">
            {[
              { id: 'profile', label: '👤 Student Profile & Progress', icon: User },
              { id: 'specialisms', label: '🧠 Advanced Specialisms', icon: Brain },
              { id: 'showcase', label: '💼 Capability Portfolio Showcase', icon: Briefcase },
              { id: 'workbook', label: '📁 Interactive Workbook', icon: BookOpen },
              { id: 'collaboration', label: '🤝 Collaboration Dashboard', icon: MessageSquare },
              { id: 'roster', label: '👥 Team Roster & Playbook', icon: Layers },
              { id: 'credentials', label: '🎖️ Credentials Checklist', icon: Award }
            ].map((tb, index) => (
              <button
                key={tb.id}
                id={`btn-stud-tab-${tb.id}`}
                onClick={() => setActiveTab(tb.id as any)}
                onKeyDown={(e) => {
                  const tabs = ['profile', 'specialisms', 'showcase', 'workbook', 'collaboration', 'roster', 'credentials'];
                  if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                    e.preventDefault();
                    const nextIndex = (index + 1) % tabs.length;
                    document.getElementById(`btn-stud-tab-${tabs[nextIndex]}`)?.focus();
                  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                    e.preventDefault();
                    const prevIndex = (index - 1 + tabs.length) % tabs.length;
                    document.getElementById(`btn-stud-tab-${tabs[prevIndex]}`)?.focus();
                  } else if (e.key === 'Home') {
                    e.preventDefault();
                    document.getElementById(`btn-stud-tab-${tabs[0]}`)?.focus();
                  } else if (e.key === 'End') {
                    e.preventDefault();
                    document.getElementById(`btn-stud-tab-${tabs[tabs.length - 1]}`)?.focus();
                  } else if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveTab(tabs[index] as any);
                  }
                }}
                role="tab"
                aria-selected={activeTab === tb.id ? "true" : "false"}
                tabIndex={activeTab === tb.id ? 0 : -1}
                className={`designer-tab-button ${activeTab === tb.id ? 'active' : ''}`}
              >
                <tb.icon className="w-3.5 h-3.5 mr-1.5 shrink-0" />
                <span>{tb.label}</span>
              </button>
            ))}
          </div>

          {isLocked && (
            <div className="max-w-5xl mx-auto mb-6 p-4 bg-amber-50 border border-amber-200 text-amber-950 text-xs flex items-start gap-3 rounded-none animate-fade-in shadow-xs">
              <Lock className="w-5 h-5 text-[#C5A059] shrink-0 mt-0.5 animate-pulse" />
              <div className="space-y-1">
                <h5 className="font-extrabold uppercase text-[#92400E] tracking-wider font-mono text-[11px]">🔒 CLASSROOM SECURED BY FACILITATOR</h5>
                <p className="text-[10px] text-[#A16207] leading-relaxed font-semibold">
                  The facilitator has secured the classroom interactive ledger. Active entries, slider allocations, decisions, and workbook saving are frozen (view-only mode is active).
                </p>
              </div>
            </div>
          )}

      {/* Save Status Alert Banner */}
      {saveStatus && (
        <div className="max-w-4xl mx-auto mb-6 p-3 bg-emerald-50 border border-emerald-200 text-emerald-950 text-xs font-semibold rounded-none flex items-center justify-between animate-fade-in">
          <span>✓ {saveStatus}</span>
          <span className="text-[10px] font-mono text-emerald-700 uppercase">SYS SECURE</span>
        </div>
      )}


      {/* ================= AREA 0: STUDENT PROFILE & PROGRESS TRACKING ================= */}
      {activeTab === 'profile' && (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in font-sans">
          
          {/* Main Visual Profile & Status Summary */}
          <div className="bg-[#1A1A1A] text-white p-8 border-b-4 border-[#C5A059] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-md">
            <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-12 translate-y-12 pointer-events-none">
              <GraduationCap className="w-80 h-80 text-[#C5A059]" />
            </div>
            
            <div className="space-y-3 z-10">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#C5A059] text-[9px] font-mono font-bold uppercase tracking-widest border border-[#C5A059]/40">Verified Fellow Ledger</span>
                <span className="text-gray-400 font-mono text-[9px] uppercase tracking-wide">SECURE ID: REYOU-F-{loggedStudent?.rollNumber || 'GUEST'}</span>
              </div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-white">
                Academic Progress &amp; Journey Audit
              </h2>
              <p className="text-gray-300 text-xs max-w-2xl font-light leading-relaxed">
                This dashboard tracks your active simulation achievements, longitudinal core capabilities, recorded reflection narratives, and certifies your conceptual leap from intuitive speculation to institutional-grade strategic risk defense.
              </p>
            </div>
            
            <div className="bg-[#2D2D2D] border border-[#C5A059]/30 px-5 py-4 font-mono text-xs z-10 w-full md:w-auto shrink-0">
              <div className="text-gray-400 text-[8px] uppercase font-bold">CANDIDATE REGISTRATION</div>
              <div className="font-bold text-[#C5A059] text-base font-serif mt-0.5">{loggedStudent?.name || 'Academic Scholar'}</div>
              <div className="text-gray-300 text-[10px] mt-1.5 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span>ROLE: {loggedStudent?.role || 'Team Lead'}</span>
              </div>
              <div className="text-gray-400 text-[9px] mt-1">Assigned Group: {activeTeam.name}</div>
            </div>
          </div>

          {/* ================= STAGE 1: PROGRESS TRACKER REGION ================= */}
          {(() => {
            const gate1 = activeTeam.allocation.emergency > 0;
            const gate2 = activeTeam.allocation.emergency >= 5000;
            const gate3 = Object.keys(activeTeam.scamEvaluations).length > 0;
            const gate4 = activeTeam.wealthAllocation.mutualFunds >= 150000;
            const gate5 = (loggedStudent?.reflections?.length || 0) > 0;

            const completedGatesCount = [gate1, gate2, gate3, gate4, gate5].filter(Boolean).length;
            
            // Determine the current certification level
            let currentLevel = 'Emerging';
            let currentLevelBadge = 'Emerging Fellow';
            let currentLevelDesc = 'Establishing baseline currency calibration and cohort onboarding.';
            if (completedGatesCount >= 5) {
              currentLevel = 'Distinguished';
              currentLevelBadge = 'Distinguished Senior Fellow';
              currentLevelDesc = 'Mastered full-spectrum system defenses, corporate controls and documented qualitative reflections.';
            } else if (completedGatesCount >= 4) {
              currentLevel = 'Proficient';
              currentLevelBadge = 'Proficient Practitioner';
              currentLevelDesc = 'Proficient in risk-balanced assets and scam mitigation compliance checks.';
            } else if (completedGatesCount >= 2) {
              currentLevel = 'Developing';
              currentLevelBadge = 'Developing Fellow';
              currentLevelDesc = 'Demonstrated emergency cash buffer allocations and life happens crises resilience.';
            }

            return (
              <div className="bg-[#FCFCFA] border-2 border-[#1A1A1A] p-6 space-y-6 block">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-200 pb-4">
                  <div>
                    <span className="text-[8px] font-mono tracking-widest text-[#A58039] uppercase font-black block">REYOU CERTIFICATION COMPLIANCE STATUS</span>
                    <h5 className="font-serif text-lg font-bold text-brand-navy flex items-center gap-2 mt-0.5">
                      <Award className="w-5 h-5 text-[#C5A059]" />
                      Active Tier: <span className="text-[#A58039] font-black">{currentLevelBadge}</span>
                    </h5>
                    <p className="text-[11px] text-gray-500 font-light mt-0.5 max-w-2xl">
                      {currentLevelDesc} Keep completing simulations and lodging reflections below to level up.
                    </p>
                  </div>
                  <div className="bg-[#1A1A1A] text-white px-4 py-2 text-center shrink-0">
                    <span className="text-[8px] font-mono text-[#C5A059] block uppercase tracking-wider">Gates Passed</span>
                    <span className="text-sm font-mono font-bold text-[#FCFCFB]">{completedGatesCount} / 5</span>
                  </div>
                </div>

                {/* Elegant, Non-Gamified Timeline Grid */}
                <div className="relative pt-2">
                  <div className="absolute top-[18px] left-[10%] right-[10%] h-[2px] bg-gray-250 z-0" />
                  <div 
                    style={{ width: `${completedGatesCount === 0 ? 0 : completedGatesCount === 5 ? 80 : (completedGatesCount - 0.5) * 20}%`, left: '10%' }}
                    className="absolute top-[18px] h-[2px] bg-[#C5A059] z-0 transition-all duration-500" 
                  />

                  <div className="grid grid-cols-4 relative z-10">
                    {[
                      { name: 'Emerging', req: 0, criteria: 'Gate 1 Approved' },
                      { name: 'Developing', req: 2, criteria: 'Gates 1 & 2 Approved' },
                      { name: 'Proficient', req: 4, criteria: 'Gates 1 to 4 Approved' },
                      { name: 'Distinguished', req: 5, criteria: 'All 5 Gates + Reflection' }
                    ].map((lvl, idx) => {
                      const active = completedGatesCount >= lvl.req;
                      const isCurrent = currentLevel === lvl.name;
                      return (
                        <div key={lvl.name} className="flex flex-col items-center text-center">
                          <div 
                            className={`h-9 w-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-mono text-xs
                              ${isCurrent 
                                ? 'bg-[#1A1A1A] border-[#1A1A1A] text-[#C5A059] shadow-md scale-110 font-black' 
                                : active 
                                  ? 'bg-[#C5A059]/10 border-[#C5A059] text-[#A58039] font-bold' 
                                  : 'bg-white border-gray-200 text-gray-400'
                              }
                            `}
                          >
                            {active ? <Check className="w-3.5 h-3.5" /> : `0${idx + 1}`}
                          </div>
                          <span className={`text-[10px] uppercase font-mono tracking-wider mt-2.5 block ${isCurrent ? 'font-bold text-[#A58039]' : 'text-gray-600 font-medium'}`}>
                            {lvl.name}
                          </span>
                          <span className="text-[8px] text-gray-400 block italic mt-0.5">{lvl.criteria}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* Interactive Demo Assist Block */}
          <div className="bg-[#F7F7F5] border border-gray-200 p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-serif text-xs font-bold text-brand-navy">Interactive Workbook &amp; Reflection Simulator</h4>
              </div>
              <p className="text-[11px] text-gray-500 font-light leading-relaxed">
                Want to evaluate a fully completed student profile with real-time reflections and certificate benchmarks immediately? Click the button to the right to seed mock clinical data.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                // Populate student reflection with real qualitative evidence-based data
                const updatedStudents = activeTeam.students.map(s => {
                  if (s.rollNumber === loggedStudent?.rollNumber) {
                    return {
                      ...s,
                      decisionsMade: 5,
                      confidenceScore: 92,
                      engagementScore: 95,
                      participationScore: 88,
                      reflections: [
                        { simulationId: '1', question: 'Evaluate Salary Allocations', answer: 'In our initial budget session, we discovered that simple uncalibrated spending patterns led to critical security shocks. Adhering to the strict 50/30/20 guidelines and carving out a ₹5,000 emergency fund is not a restriction, but a vital protective shield that isolates the graduate from dynamic credit traps.', timestamp: new Date().toLocaleTimeString() },
                        { simulationId: '2', question: 'Appendix Emergency Copay Response', answer: 'The acute appendicitis emergency proved that emergency buffers are indispensable. Directly auditing our ledger parameters forced us to squeeze recreational categories to meet the ₹15,005 medical invoice, shielding capital and avoiding predatory daily interest traps completely.', timestamp: new Date().toLocaleTimeString() },
                        { simulationId: '3', question: 'SEBI compliance check on VIP farm schemes', answer: 'The ArbitrageAlgo Ponzi VIP proposal was an exceptional lesson in asset compliance. Guaranteed 8.5% daily yields are mathematically fraudulent in normal macro economies. We audited the regulatory registries and recorded a formal SEBI fraud report, learning that compliance is the ultimate guardrail.', timestamp: new Date().toLocaleTimeString() },
                        { simulationId: '4', question: 'Diversified Portfolio Audit', answer: 'Allocating the pooled ₹10 Lakh portfolio proved that chasing hot stock tips represents a pure speculation risk. We instead constructed balanced broad index fund weights, backed by gold and a term-insurance baseline of ₹1,20,000, establishing resilient portfolio compounding.', timestamp: new Date().toLocaleTimeString() },
                        { simulationId: '5', question: 'Founder Board dilution defenses', answer: 'During active client corporate valuation, our initial instinct was to fully accept incoming capital. However, we modeled critical corporate charter bylaws requiring a 75% supermajority board seat veto, which defended our operational control against aggressive capital dilution.', timestamp: new Date().toLocaleTimeString() }
                      ]
                    };
                  }
                  return s;
                });

                // Update activeTeam properties to mirror a completed simulation run
                onUpdateTeam({
                  ...activeTeam,
                  students: updatedStudents,
                  allocation: {
                    housing: 10000,
                    food: 5000,
                    transport: 2000,
                    family: 8000,
                    entertainment: 3000,
                    emergency: 7000,
                    savings: 15000,
                    investments: 5000
                  },
                  scamEvaluations: {
                    'ponzi-scheme': {
                      analysis: 'Unregistered advisory promising high risk-free return patterns. Auditable red flags are high-risk referral structure with high-yield VIP secrets.',
                      chosenAction: 'Report',
                      redFlags: ['Guaranteed Returns', 'No SEC/SEBI registration', 'Recruitment fees'],
                      isCorrect: true
                    }
                  },
                  wealthAllocation: {
                    emergencyFund: 150000,
                    insurance: 150000,
                    gold: 150000,
                    mutualFunds: 350000,
                    stocks: 200000
                  },
                  crisisHandled: true
                });

                alert('Simulated longitudinal workspace database populated. Review your cognitive shift index and certificate verification parameters!');
              }}
              className="px-4 py-2 bg-[#1A1A1A] text-white hover:bg-[#333] font-mono text-[9px] uppercase font-bold tracking-widest cursor-pointer rounded-none border-none whitespace-nowrap"
            >
              🚀 Seed Exemplar Program Data
            </button>
          </div>

          {/* Core Philosophy Section: The "What Changed?" Cognitive Shift Map */}
          <div className="bg-white border border-[#E5E5E0] p-6 space-y-6">
            <div className="border-b border-gray-150 pb-3">
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#A58039] font-mono block">THE EDUCATIONAL DELTA</span>
              <h3 className="font-serif text-lg font-bold text-brand-navy">What changed for the student by the end of the session?</h3>
              <p className="text-gray-500 text-xs mt-0.5 leading-relaxed font-light">
                True competence is defined by a shift in governance logic. This table matches your intuitive default bias against the robust institutional insights earned through the 5 simulation blocks.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Left Side: Intuitive Starting Biases */}
              <div className="space-y-4">
                <div className="bg-[#FDFBF7] p-3 border-l-2 border-amber-600 font-mono text-[10px] text-amber-900 font-extrabold uppercase tracking-wider">
                  ⚠️ SPECULATIVE GAIN INSTINCT (STARTING PRESETS)
                </div>
                
                <div className="space-y-3">
                  {[
                    { phase: 'I', title: 'Salary Allocation Bias', desc: 'Relying on "saving whatever is left over" after lifestyle consumption, operating with no structural divisions.' },
                    { phase: 'II', title: 'Crisis Interventions', desc: 'Relying on high-interest credit lines or hometown remittances when dynamic appendicitis health crises strike.' },
                    { phase: 'III', title: 'Fraud & Scheme Exposure', desc: 'Sinking capital into unregistered agro-funds or VIP double-your-cash plans out of sheer high-yield speculative greed.' },
                    { phase: 'IV', title: 'Portfolio Management', desc: 'Chasing singular speculative hot-stocks and micro-shares, completely bypassing term-insurance coverage structures.' },
                    { phase: 'V', title: 'Governance & Dilution', desc: 'Surrendering critical board seats and operational control to incoming venture funds out of desperation for capital.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-gray-50/75 border border-gray-200/80 rounded-none text-xs space-y-1">
                      <div className="flex items-center gap-1.5 font-bold text-gray-700">
                        <span className="font-mono text-[9px] text-amber-700">Phase {item.phase}:</span>
                        <h5 className="font-serif text-[11px] font-bold">{item.title}</h5>
                      </div>
                      <p className="text-[11px] text-gray-550 leading-relaxed font-light">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: Acquired Institutional Stances */}
              <div className="space-y-4">
                <div className="bg-[#F0FDF4] p-3 border-l-2 border-emerald-600 font-mono text-[10px] text-emerald-900 font-extrabold uppercase tracking-wider">
                  ✓ REYOU COGNITIVE COMPREHENSION (ACQUIRED SYSTEMS MINDSET)
                </div>

                <div className="space-y-3">
                  {[
                    { phase: 'I', title: 'Calculated Budget Calibration', desc: 'Locking a rigorous 50/30/20 budget partition ledger, shielding needs before allocating single variable wants.' },
                    { phase: 'II', title: 'Emergency Reserves Cushioning', desc: 'Maintaining an isolated ₹5,000+ liquid reserve, preserving essential buffers against dynamic clinical emergencies.' },
                    { phase: 'III', title: 'Institutional Compliance Verification', desc: 'Conducting SEBI-registration audits on microtrusts, identifying fraud prompts, and filing complaints.' },
                    { phase: 'IV', title: 'Pooled Portfolio Diversification', desc: 'Structuring risk broad indices, hedging with physical gold, and insulating wealth through robust health premiums.' },
                    { phase: 'V', title: 'Supermajority Board Controls', desc: 'Enforcing 75% veto provisions in company charters, preserving operational control against predatory leverage.' }
                  ].map((item, idx) => (
                    <div key={idx} className="p-3.5 bg-[#FAFBF9] border border-emerald-200/80 rounded-none text-xs space-y-1 relative">
                      <div className="absolute right-3 top-3 text-emerald-600">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <div className="flex items-center gap-1.5 font-bold text-emerald-950">
                        <span className="font-mono text-[9px] text-emerald-700">Phase {item.phase}:</span>
                        <h5 className="font-serif text-[11px] font-bold">{item.title}</h5>
                      </div>
                      <p className="text-[11px] text-emerald-900/80 leading-relaxed">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Combined Cognitive Transformation Alert */}
            <div className="bg-brand-navy text-white p-5 border-l-4 border-[#C5A059] space-y-2">
              <h5 className="font-serif font-bold text-xs uppercase tracking-wider text-[#C5A059]">Longitudinal Cognitive Verdict</h5>
              <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                By transitioning from uncalibrated stock-picking and unbuffered spending to a **protective systemic framework**, the student can insulate themselves against dynamic emergencies, mitigate 100% of basic fraud schemes, and maximize compounding parameters securely.
              </p>
            </div>
          </div>

          {/* Capability Index Metrics Bento-Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Column 1: Progress Stats Index */}
            <div className="bg-white border border-[#E5E5E0] p-5 space-y-4">
              <div className="border-b border-gray-150 pb-2 flex justify-between items-center">
                <h4 className="font-serif text-xs font-bold text-brand-navy uppercase tracking-wider">Sim Metric Tracker</h4>
                <TrendingUp className="w-4 h-4 text-[#C5A059]" />
              </div>
              
              <div className="space-y-4 font-mono">
                <div>
                  <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>COHORT DISCIPLINE INC.</span>
                    <span className="text-brand-navy font-bold">{loggedStudent?.participationScore || 80}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5">
                    <div style={{ width: `${loggedStudent?.participationScore || 80}%` }} className="bg-[#A58039] h-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>RISK MITIGATION INDEX</span>
                    <span className="text-brand-navy font-bold">{loggedStudent?.confidenceScore || 75}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5">
                    <div style={{ width: `${loggedStudent?.confidenceScore || 75}%` }} className="bg-brand-navy h-full" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                    <span>CLASS ENGAGEMENT COEFFICIENT</span>
                    <span className="text-brand-navy font-bold">{loggedStudent?.engagementScore || 82}%</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1.5">
                    <div style={{ width: `${loggedStudent?.engagementScore || 82}%` }} className="bg-emerald-700 h-full" />
                  </div>
                </div>
              </div>

              <div className="pt-2 border-t border-gray-100 space-y-2 text-[10px] text-gray-500 leading-normal font-light">
                <div className="flex justify-between items-center">
                  <span>Workbook Completion Score:</span>
                  <span className="font-bold text-gray-800">100% (Locked)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Board Veto Submissions:</span>
                  <span className="font-bold text-gray-800">{loggedStudent?.decisionsMade || 1} Recorded</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>Reflection Logs Verified:</span>
                  <span className="font-bold text-gray-800">{loggedStudent?.reflections?.length || 0} Entries</span>
                </div>
              </div>
            </div>

            {/* Column 2: Milestones Gates Checklist */}
            <div className="bg-white border border-[#E5E5E0] p-5 space-y-4">
              <div className="border-b border-gray-150 pb-2">
                <h4 className="font-serif text-xs font-bold text-brand-navy uppercase tracking-wider">Credentials Verification Gates</h4>
              </div>

              <div className="space-y-3">
                {[
                  { title: 'Gate 1: Budget Calibration', status: activeTeam.allocation.emergency > 0, criteria: 'Locked budget reserves.' },
                  { title: 'Gate 2: Protective Buffer Audit', status: activeTeam.allocation.emergency >= 5000, criteria: 'Liquid buffer exceeds ₹5,000 baseline.' },
                  { title: 'Gate 3: Scheme Red Flag Audit', status: Object.keys(activeTeam.scamEvaluations).length > 0, criteria: 'Ponzi networks audited & reported.' },
                  { title: 'Gate 4: Strategic Asset Weights', status: activeTeam.wealthAllocation.mutualFunds >= 150000, criteria: 'Diversified wealth fund allocated.' },
                  { title: 'Gate 5: Structured Narrative Reflection', status: (loggedStudent?.reflections?.length || 0) > 0, criteria: 'Authentic qualitative reflections completed.' }
                ].map((gate, i) => (
                  <div key={i} className="flex justify-between items-start text-[11px] border-b border-gray-100 pb-2 last:border-none">
                    <div className="space-y-0.5">
                      <span className="font-serif font-bold text-[#1A1A1A] block">{gate.title}</span>
                      <span className="text-gray-400 text-[10px] font-light block">{gate.criteria}</span>
                    </div>
                    {gate.status ? (
                      <span className="text-emerald-700 font-mono text-[9px] font-black uppercase tracking-wider">✓ Approved</span>
                    ) : (
                      <span className="text-amber-700 font-mono text-[9px] font-bold uppercase tracking-wider animate-pulse">⏳ Audit Pending</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Column 3: Active Competency Indicators */}
            <div className="bg-[#FCFCFA] border border-[#E5E5E0] p-5 space-y-4">
              <div className="border-b border-gray-150 pb-2">
                <h4 className="font-serif text-xs font-bold text-brand-navy uppercase tracking-wider">Core Decision Profile</h4>
              </div>

              <div className="space-y-4 font-mono text-[10px]">
                <div>
                  <span className="text-gray-500 uppercase block font-bold">Primary Cognitive Archtype:</span>
                  <span className="text-xs text-brand-navy font-serif font-black uppercase block mt-0.5">
                    {loggedStudent?.role === 'Risk Lead' ? 'Risk Safeguarding Auditor' : 'Strategic Allocation Officer'}
                  </span>
                  <p className="text-[10px] text-gray-400 font-sans mt-1 leading-normal font-light">
                    Exhibits robust analytical restraint and is heavily oriented towards protective systemic capital shielding.
                  </p>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <span className="text-gray-500 uppercase block font-bold">Cohort Engagement Grade:</span>
                  <span className="text-xs text-brand-navy font-black uppercase mt-0.5 block">
                    {(loggedStudent?.reflections?.length || 0) >= 3 ? '🎖️ DISTINGUISHED SENIOR FELLOW' : '🏅 REGISTERED PRACTITIONER'}
                  </span>
                  <span className="text-[9px] text-gray-400 font-sans block mt-1 font-light">
                    Awarded exclusively on qualitative depth of reflection inputs and group alignment compliance.
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Premium Digital Certificate of Achievement Representation */}
          <div className="bg-[#FCFCF9] border-y-8 border-x border-[#1A1A1A] p-8 md:p-12 space-y-6 relative rounded-none shadow-lg max-w-4xl mx-auto" id="printable-certificate-frame">
            <div className="absolute top-0 left-0 right-0 h-1 bg-[#C5A059]" />
            <div className="absolute inset-4 border border-[#C5A059]/30 pointer-events-none" />
            <div className="absolute inset-5 border border-[#C5A059]/10 pointer-events-none" />

            <div className="text-center space-y-3 z-10 relative">
              <div className="flex justify-center mb-1">
                <GraduationCap className="w-12 h-12 text-[#C5A059]" />
              </div>
              <span className="text-[9px] tracking-[0.2em] font-mono text-gray-500 uppercase font-black block">REYOU EDUCATION PROGRAM EXECUTIVE BOARD</span>
              
              <h3 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-brand-navy uppercase">
                Certificate of Fellowship Excellence
              </h3>
              
              <p className="text-[10.5px] text-[#A58039] font-mono tracking-widest uppercase font-extrabold pb-3 border-b border-[#C5A059]/35 max-w-sm mx-auto">
                LONGITUDINAL GRADUATED CREDENTIAL
              </p>

              <p className="text-xs text-gray-400 italic max-w-lg mx-auto font-light leading-relaxed">
                By recommendation of the Academic Auditing Council and upon submission of robust digital workbook defenses, are happy to register that:
              </p>

              <div className="py-2.5">
                <h4 className="font-serif text-2xl md:text-3xl font-black text-brand-navy leading-none underline decoration-[#C5A059]/65 underline-offset-8">
                  {loggedStudent?.name || 'Academic Scholar'}
                </h4>
              </div>

              <p className="text-[11px] text-gray-650 max-w-xl mx-auto leading-relaxed font-light">
                has successfully defended strategic portfolio structures, executed institutional risk controls during mock clinical crises, audited SEBI compliance parameters, and served in the professional capacity of:
              </p>

              <div className="py-1">
                <span className="px-3.5 py-1.5 bg-[#1A1A1A] text-white text-[10.5px] tracking-widest font-mono uppercase font-black">
                  {loggedStudent?.role || 'Charter Fellow'} ({activeTeam.name})
                </span>
              </div>

              <p className="text-[11px] text-gray-500 italic max-w-lg mx-auto leading-relaxed pt-3">
                "We certify a systemic shift in the candidate's strategic posture from intuitive spending assumptions to rigorous institutional defense."
              </p>
            </div>

            {/* Certificate Signatures block */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-[#E5E5E0] max-w-xl mx-auto z-10 relative">
              <div className="text-center space-y-1">
                <div className="font-serif text-xs italic font-bold text-gray-800">Pranab Roy Chowdhury</div>
                <div className="w-24 bg-gray-300 h-px mx-auto" />
                <div className="text-[8.5px] font-mono text-gray-400 uppercase tracking-wider">Executive Director, REYOU</div>
              </div>
              
              <div className="text-center space-y-1">
                <div className="font-serif text-xs italic font-bold text-gray-800">Anjali Sharma, CFA</div>
                <div className="w-24 bg-gray-300 h-px mx-auto" />
                <div className="text-[8.5px] font-mono text-gray-400 uppercase tracking-wider">Academic Portfolio Chair</div>
              </div>
            </div>

            {/* Certificate QR & Serial Meta identifiers */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-6 border-t border-[#C5A059]/20 font-mono text-[8px] text-gray-400">
              <span>UNIQUE ID: <strong className="text-gray-600 font-bold">RY-FELLOW-2026-{loggedStudent?.rollNumber || 'GUEST'}</strong></span>
              <span className="uppercase text-right">SECURE VERIFIED COMPLIANCE CERTIFICATE AT REYOU.IN/VERIFY</span>
            </div>

            {/* Print and Save actions container */}
            <div className="mt-8 pt-4 flex flex-col sm:flex-row justify-center gap-4 no-print">
              <button
                type="button"
                onClick={() => {
                  window.print();
                }}
                className="px-6 py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-white font-mono text-[9.5px] uppercase font-bold tracking-widest cursor-pointer rounded-none border-none flex items-center justify-center gap-2 transition-all shadow-xs"
              >
                <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
                Print Certificate Copy
              </button>
            </div>
          </div>

          {/* ================= STAGE 2: SECURE PRIVATE REFLECTION JOURNAL FORM ================= */}
          {loggedStudent && (
            <div className="bg-white border-2 border-[#1A1A1A] p-6 lg:p-8 space-y-6 relative rounded-none shadow-md" id="student-private-journal-block">
              <div className="absolute top-0 left-0 w-full h-1.5 bg-brand-navy"></div>
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-150 pb-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 bg-brand-navy text-white text-[8px] font-mono font-bold uppercase tracking-widest border border-brand-navy">SECURE AES-LOCK</span>
                    <h3 className="font-serif text-sm font-bold text-[#1A1A1A]">My Private Cognitive Reflection Journal</h3>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5 font-light">
                    Record your deep analytical takeaways, trade-offs, and decision dynamics to secure your next Fellowship Tier.
                  </p>
                </div>

                {/* Obfuscation/Privacy Mode Switcher */}
                <div className="flex items-center gap-2 hover:opacity-90">
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider font-extrabold">Privacy Shield:</span>
                  <button
                    type="button"
                    onClick={() => setJournalIsObscured(!journalIsObscured)}
                    className={`px-3 py-1 text-[8.5px] font-mono uppercase tracking-wider font-extrabold cursor-pointer transition-all rounded-none border border-[#1A1A1A]
                      ${journalIsObscured 
                        ? 'bg-emerald-900 text-white border-emerald-950 font-bold' 
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                      }
                    `}
                  >
                    {journalIsObscured ? '🛡️ OBSCURED (SAFE)' : '🔓 SHIELD OFF'}
                  </button>
                </div>
              </div>

              {journalSaveStatus && (
                <div className="p-3 bg-emerald-50 border border-emerald-250 text-emerald-950 rounded-none text-xs flex justify-between items-center font-bold font-mono animate-fade-in">
                  <span>✓ {journalSaveStatus}</span>
                  <span className="bg-emerald-200 text-emerald-900 text-[8px] px-1.5 py-0.5 uppercase tracking-widest font-black">LEDGER UPDATED</span>
                </div>
              )}

              <form onSubmit={handleSavePrivateJournal} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono tracking-wider text-gray-650 uppercase font-extrabold">Select Completed Simulation Block</label>
                    <select
                      value={journalSimId}
                      onChange={(e) => setJournalSimId(e.target.value)}
                      className="w-full bg-[#FCFCFB] p-2.5 text-xs outline-none border border-[#E5E5E0] focus:border-[#C5A059] font-mono font-semibold"
                    >
                      <option value="sim1">Simulation 1 — First Salary Challenge</option>
                      <option value="sim2">Simulation 2 — Family Medical Crisis</option>
                      <option value="sim3">Simulation 3 — Financial Scam Detection</option>
                      <option value="sim4">Simulation 4 — Wealth Creation Diversification</option>
                      <option value="sim5">Simulation 5 — Startup Dilution & Vetoes</option>
                    </select>
                  </div>
                  
                  <div className="bg-[#FBFBFA] border border-gray-150 p-3.5 flex items-center justify-between">
                    <div className="space-y-1">
                      <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest block font-bold">CRITICAL COMPLIANCE REMINDER</span>
                      <p className="text-[10px] text-gray-650 leading-relaxed font-light">
                        Saving reflections will update your longitudinal capability scores on the facilitator database in real-time.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sub-inputs */}
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono tracking-widest text-[#1A1A1A] uppercase font-black">
                      1. Key Takeaways & Learned Concepts
                    </label>
                    <p className="text-[10px] text-gray-400 font-light italic leading-none">What single concept changed your mindset? How does it protect your financial posture?</p>
                    <textarea
                      required
                      value={journalTakeaways}
                      onChange={(e) => setJournalTakeaways(e.target.value)}
                      placeholder="e.g., Keeping an isolated, untouchable emergency cash reserve of at least ₹5,000 prevents drawing down our savings when sudden medical anomalies occur..."
                      rows={3}
                      className={`w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-brand-navy rounded-none transition-all duration-300
                        ${journalIsObscured ? 'blur-[3.5px] focus:blur-none select-none' : ''}
                      `}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono tracking-widest text-[#1A1A1A] uppercase font-black">
                      2. Structural Challenges Faced
                    </label>
                    <p className="text-[10px] text-gray-400 font-light italic leading-none">Which trade-offs or team debates were the hardest to negotiate or balance?</p>
                    <textarea
                      required
                      value={journalChallenges}
                      onChange={(e) => setJournalChallenges(e.target.value)}
                      placeholder="e.g., Decreasing the discretionary lifestyle outlays was highly controversial within our cohort..."
                      rows={3}
                      className={`w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-brand-navy rounded-none transition-all duration-300
                        ${journalIsObscured ? 'blur-[3.5px] focus:blur-none select-none' : ''}
                      `}
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[9.5px] font-mono tracking-widest text-indigo-900 uppercase font-black">
                      3. Dynamic Impact of Allocation Decisions
                    </label>
                    <p className="text-[10px] text-gray-400 font-light italic leading-none">How did your choices (adequate vs inadequate reserves, reporting vs ignoring) impact outcome metrics?</p>
                    <textarea
                      required
                      value={journalImpact}
                      onChange={(e) => setJournalImpact(e.target.value)}
                      placeholder="e.g., Choosing to maintain full-coverage insurance and mutual fund weights shielded our team from corporate insolvency..."
                      rows={3}
                      className={`w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-brand-navy rounded-none transition-all duration-300
                        ${journalIsObscured ? 'blur-[3.5px] focus:blur-none select-none' : ''}
                      `}
                    />
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="submit"
                    className="py-3 px-6 bg-brand-navy text-[#C5A059] hover:bg-[#1A1A1A] text-[10px] uppercase font-mono tracking-widest font-extrabold cursor-pointer rounded-none border border-[#C5A059] flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    🔒 Commit & Safe Save Reflection to Private Ledger
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Active Work Log / Narrative Testimony Evidence Log */}
          <div className="bg-white border border-[#E5E5E0] p-6 space-y-4">
            <div className="border-b border-gray-150 pb-2 flex justify-between items-center">
              <div>
                <span className="text-[8px] font-mono font-bold uppercase tracking-widest text-[#A58039] block">Student Longitudinal Evidence Base</span>
                <h4 className="font-serif text-sm font-bold text-brand-navy">My Strategic Reflections Logs</h4>
              </div>
              <span className="text-[9px] bg-indigo-55/60 text-indigo-800 px-2 py-0.5 border border-indigo-200 font-mono font-bold uppercase">Auditable Record</span>
            </div>

            <p className="text-[11px] text-gray-500 font-light leading-relaxed">
              Below are the exact narrative testimonies logged by this student during the 5 simulation workbook gates. Facilitators evaluate these entries to track structural shift comprehension.
            </p>

            <div className="space-y-4">
              {(!loggedStudent?.reflections || loggedStudent.reflections.length === 0) ? (
                <div className="text-center p-6 bg-[#FCFCFB] border border-gray-100 italic text-[11px] text-gray-400 font-mono">
                  No verified reflection logs detected for this candidate yet. Use the "Interactive Workbook" tab to cast your responses or click "Seed Exemplar Program Data" above.
                </div>
              ) : (
                loggedStudent.reflections.map((ref: any, idx: number) => (
                  <div key={idx} className="p-4 bg-[#F9FAF8] border border-gray-200/60 rounded-none text-xs space-y-2">
                    <div className="flex justify-between items-center border-b border-gray-150 pb-1.5">
                      <div className="flex items-center gap-1.5 font-bold text-brand-navy">
                        <span className="bg-brand-navy text-white h-4.5 w-4.5 font-mono text-[9px] font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="font-serif text-[11.5px] font-bold">{ref.question}</span>
                      </div>
                      <span className="text-[9px] text-[#A58039] font-mono tracking-wider font-extrabold uppercase">LEVEL SECURED</span>
                    </div>
                    {renderReflectionAnswer(ref.answer)}
                    <span className="text-[9px] text-gray-400 font-mono block text-right">Logged on {ref.timestamp || 'Academic Cycle Time'}</span>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {/* ================= AREA 1A: ADVANCED RESEARCH EXPERENTIAL SPECIALISMS ================= */}
      {activeTab === 'specialisms' && (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in font-sans">
          
          {/* Section Premium Header */}
          <div className="bg-[#1A1A1A] text-white p-8 border-b-4 border-[#C5A059] relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-8 translate-y-8 pointer-events-none">
              <Brain className="w-64 h-64 text-[#C5A059]" />
            </div>
            
            <span className="text-[9px] font-mono tracking-widest text-[#C5A059] uppercase font-black bg-[#C5A059]/10 px-2 py-0.5 border border-[#C5A059]/30 rounded-none">OECD Aligned Core Framework</span>
            <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white mt-2 mb-3">
              Advanced Experiential Specialisms
            </h2>
            <p className="text-gray-300 text-xs max-w-2xl font-light leading-relaxed">
              These advanced modules expand standard financial capability bounds into critical leadership, ethics, and multi-stakeholder consensus. Complete these scenarios to secure prestigious "Special Project Honor badges" in your Career Showcase Portfolio.
            </p>
          </div>

          <div className="pt-2">
            <span className="text-[#A58039] font-mono uppercase text-[9px] font-black tracking-widest block mb-4">ACTIVE SPECIALISM MODULE CASES</span>
            
            <div className="space-y-8">
              
              {/* SPECIALISM 1: CRISIS LEADERSHIP */}
              <div className="bg-white border-2 border-[#1A1A1A] p-6 relative" id="spec-crisis-box">
                <div className="absolute top-0 right-0 h-6 px-3 bg-[#A58039] text-[#FFF] font-mono text-[8px] font-bold uppercase flex items-center justify-center">
                  Crisis Leadership Case
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-gray-150 pb-2">
                    <AlertCircle className="w-5 h-5 text-red-600 animate-pulse" />
                    <h4 className="font-serif text-base font-bold text-brand-navy">Scenario A: The Flash Liquidity Crunch</h4>
                  </div>
                  
                  <p className="text-[11.5px] text-gray-500 leading-relaxed font-light">
                    Your student cooperative's local savings ledger is outstandinged at <span className="font-semibold text-brand-navy">₹10,000</span> for critical commercial server fees due tomorrow. Your capital is safely growing in compound bond index profiles but is locked behind a severe immediate liquidation early-exit penalty of <span className="font-bold text-red-700">₹1,500</span>. Conversely, a private unverified micro-creditor offers you an instant short-term line of ₹10,000 but sets compound interest rates at an extreme <span className="font-bold text-red-600">18% per month</span>. What is your strategic directive?
                  </p>

                  <div className="bg-[#FBFBFA] border border-gray-205 p-4 text-xs font-mono space-y-1">
                    <div className="text-gray-400 text-[8.5px] uppercase font-black">LEADERSHIP RISK METRIC LOAD:</div>
                    <div className="text-gray-600">Expected Outcome A: Penalty Absorption avoids Debt traps. Loss: ₹1,500 cash.</div>
                    <div className="text-gray-600">Expected Outcome B: Instant Credit keeps bonds intact, but threatens massive compound liabilities.</div>
                    <div className="text-gray-600">Expected Outcome C: Borrowing peer-to-peer preserves cash but dilutes founder autonomy by 10%.</div>
                  </div>

                  {/* Decision Selection Boxes */}
                  <div className="grid md:grid-cols-3 gap-3 pt-2">
                    {[
                      { id: 'A', title: 'Option A: Penalty Liquidation', desc: 'Settle the ₹1,500 penalty fee immediately. Zero debt compounding.', outcome: 'High Risk Safeguarding, Minor Cash Deficit.' },
                      { id: 'B', title: 'Option B: Emergency Micro-credit', desc: 'Secure the 18% compound loan. Keep mutual bonds compound active.', outcome: 'High Asset Volatility, Severe Debt Liabilities.' },
                      { id: 'C', title: 'Option C: Peer Revenue-Share', desc: 'Settle via P2P capital swap in exchange for 10% future revenue.', outcome: 'Autonomy Dilution, Stable Cash Buffers.' }
                    ].map(opt => {
                      const selected = auxScenChoices['crisis'] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          disabled={isLocked || !!auxScenChoices['crisis']}
                          onClick={() => {
                            const next = { ...auxScenChoices, crisis: opt.id as any };
                            setAuxScenChoices(next);
                          }}
                          className={`text-left p-4 border rounded-none cursor-pointer transition-all ${
                            selected 
                              ? 'bg-amber-50/40 border-[#A58039] text-amber-950 font-semibold ring-1 ring-[#A58039]' 
                              : 'bg-white border-gray-200 hover:border-gray-400 hover:bg-[#FDFDFD]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold text-xs">
                            <span className={`h-4 w-4 rounded-full border flex items-center justify-center font-mono text-[9px] ${
                              selected ? 'bg-[#A58039] border-[#A58039] text-white' : 'border-gray-400 bg-white'
                            }`}>
                              {opt.id}
                            </span>
                            <span>{opt.title}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 font-light leading-relaxed mt-2">{opt.desc}</p>
                          <div className="text-[8.5px] font-mono text-stone-500 mt-2 border-t border-gray-100 pt-1.5">
                            OUTCOME: {opt.outcome}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rationale Narrative Entry */}
                  <div className="space-y-1.5 pt-2">
                    <label className="block text-[9px] font-mono tracking-widest text-[#1A1A1A] uppercase font-black">
                      Crisis Leadership Decision Justification Narrative
                    </label>
                    <textarea
                      disabled={isLocked || !!auxScenChoices['crisis']}
                      value={auxScenRationales['crisis'] || ''}
                      onChange={(e) => setAuxScenRationales(prev => ({ ...prev, crisis: e.target.value }))}
                      placeholder="Deconstruct your strategic rationale. Why does this path protect cooperative credibility under pressure? (Required to submit...)"
                      rows={3}
                      className="w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-[#1A1A1A] rounded-none transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
                    <span className="text-[9.5px] font-mono text-gray-400 uppercase italic">
                      {!auxScenChoices['crisis'] ? 'Select an Option & Record Justification to submit.' : `✓ Settle Complete (Option ${auxScenChoices['crisis']} Cast)`}
                    </span>
                    {!auxScenChoices['crisis'] ? (
                      <button
                        onClick={() => handleAuxScenSubmit('crisis', auxScenChoices['crisis'] || 'A')}
                        className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#333] text-[#C5A059] font-mono text-[9.5px] uppercase font-extrabold tracking-widest border-none cursor-pointer"
                      >
                        File Consensus Settle
                      </button>
                    ) : (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9.5px] font-mono font-bold px-3 py-1 mr-1 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> SECURE INTEGRATED IN PORTFOLIO
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SPECIALISM 2: ETHICAL DILEMMAS */}
              <div className="bg-white border-2 border-[#1A1A1A] p-6 relative" id="spec-ethics-box">
                <div className="absolute top-0 right-0 h-6 px-3 bg-[#A58039] text-[#FFF] font-mono text-[8px] font-bold uppercase flex items-center justify-center">
                  Ethical Study Case
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-gray-150 pb-2">
                    <ShieldCheck className="w-5 h-5 text-indigo-700" />
                    <h4 className="font-serif text-base font-bold text-brand-navy">Scenario B: The Off-Book Speculative Bounty</h4>
                  </div>
                  
                  <p className="text-[11.5px] text-gray-500 leading-relaxed font-light">
                    During active auditing checklists, an elite land developer offers your team private property allocations at a steep <span className="font-semibold text-brand-navy">30% discount</span>, guaranteeing a clear profits premium. However, during risk audit reviews, you discover they are raising funds through high-yield social tasks traps (analogous to the task frauds evaluated in Simulation 3). They request that you omit checking their registry against the SEBI Scam Investigation compliance logs. Accepting boosts short-term cooperative dividends but compromises structural transparency. Do you proceed?
                  </p>

                  <div className="bg-[#FBFBFA] border border-gray-205 p-4 text-xs font-mono space-y-1">
                    <div className="text-gray-400 text-[8.5px] uppercase font-black">REGULATORY TRADEOFF ANALYSIS:</div>
                    <div className="text-gray-600">Expected Outcome A: Proceeds and locks corporate gains, but expose cooperative to regulatory shut-down.</div>
                    <div className="text-gray-600">Expected Outcome B: Declines quietly, protecting assets but missing out on massive commercial profits.</div>
                    <div className="text-gray-600">Expected Outcome C: Flags SEBI regulator. Promotes long-term market transparency at high transactional conflict.</div>
                  </div>

                  {/* Decision Selection Boxes */}
                  <div className="grid md:grid-cols-3 gap-3 pt-2">
                    {[
                      { id: 'A', title: 'Option A: Accept Bounty Allocation', desc: 'Lock the 30% commercial discount property. Classify the transaction as private first-party interest.', outcome: 'High Asset Volatility, Severe Compliance Exposure.' },
                      { id: 'B', title: 'Option B: Safe Silent Reject', desc: 'Bypass and decline the property. Keep group assets insulated.', outcome: 'Zero Yield Gains, Safe Integrity Audit.' },
                      { id: 'C', title: 'Option C: formal Whistleblower report', desc: 'Reject the offer immediately and file an official SEBI/RBI report.', outcome: 'Aesthetic Transparency Hero, Potential Partner Friction.' }
                    ].map(opt => {
                      const selected = auxScenChoices['ethics'] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          disabled={isLocked || !!auxScenChoices['ethics']}
                          onClick={() => {
                            const next = { ...auxScenChoices, ethics: opt.id as any };
                            setAuxScenChoices(next);
                          }}
                          className={`text-left p-4 border rounded-none cursor-pointer transition-all ${
                            selected 
                              ? 'bg-amber-50/40 border-[#A58039] text-amber-950 font-semibold ring-1 ring-[#A58039]' 
                              : 'bg-white border-gray-200 hover:border-gray-400 hover:bg-[#FDFDFD]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold text-xs">
                            <span className={`h-4 w-4 rounded-full border flex items-center justify-center font-mono text-[9px] ${
                              selected ? 'bg-[#A58039] border-[#A58039] text-white' : 'border-gray-400 bg-white'
                            }`}>
                              {opt.id}
                            </span>
                            <span>{opt.title}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 font-light leading-relaxed mt-2">{opt.desc}</p>
                          <div className="text-[8.5px] font-mono text-stone-500 mt-2 border-t border-gray-100 pt-1.5">
                            OUTCOME: {opt.outcome}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rationale Narrative Entry */}
                  <div className="space-y-1.5 pt-2">
                    <label className="block text-[9px] font-mono tracking-widest text-[#1A1A1A] uppercase font-black">
                      Ethical Stance Justification Narrative
                    </label>
                    <textarea
                      disabled={isLocked || !!auxScenChoices['ethics']}
                      value={auxScenRationales['ethics'] || ''}
                      onChange={(e) => setAuxScenRationales(prev => ({ ...prev, ethics: e.target.value }))}
                      placeholder="Detail your ethical framework. Why does your choice set a standard of corporate trust and leadership? (Required to submit...)"
                      rows={3}
                      className="w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-[#1A1A1A] rounded-none transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
                    <span className="text-[9.5px] font-mono text-gray-400 uppercase italic">
                      {!auxScenChoices['ethics'] ? 'Select an Option & Record Justification to submit.' : `✓ Settle Complete (Option ${auxScenChoices['ethics']} Cast)`}
                    </span>
                    {!auxScenChoices['ethics'] ? (
                      <button
                        onClick={() => handleAuxScenSubmit('ethics', auxScenChoices['ethics'] || 'A')}
                        className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#333] text-[#C5A059] font-mono text-[9.5px] uppercase font-extrabold tracking-widest border-none cursor-pointer"
                      >
                        File Consensus Settle
                      </button>
                    ) : (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9.5px] font-mono font-bold px-3 py-1 mr-1 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> SECURE INTEGRATED IN PORTFOLIO
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* SPECIALISM 3: COLLABORATIVE PROBLEM-SOLVING */}
              <div className="bg-white border-2 border-[#1A1A1A] p-6 relative" id="spec-grid-box">
                <div className="absolute top-0 right-0 h-6 px-3 bg-[#A58039] text-[#FFF] font-mono text-[8px] font-bold uppercase flex items-center justify-center">
                  Consensus Collaboration Case
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-1.5 border-b border-gray-150 pb-2">
                    <Users className="w-5 h-5 text-emerald-700" />
                    <h4 className="font-serif text-base font-bold text-brand-navy">Scenario C: Cooperative Neighborhood Sodium-Ion Solar storage Grid</h4>
                  </div>
                  
                  <p className="text-[11.5px] text-gray-500 leading-relaxed font-light">
                    Your team is tasked as the regional development board to co-finance a localized green modular energy storage grid facility. Residents supply <span className="font-semibold text-brand-navy">30%</span> of the budget and demand absolute priority backup rights and low-cost residential tariffs. Commercial small shops supply <span className="font-bold text-brand-navy">50%</span> and demand maximum load priorities to run industrial machinery. The municipality funds <span className="font-bold text-gray-650">20%</span> and demands priority connections for emergency water pumps. How do you resolve this resource allocation lock-out?
                  </p>

                  <div className="bg-[#FBFBFA] border border-gray-205 p-4 text-xs font-mono space-y-1">
                    <div className="text-gray-400 text-[8.5px] uppercase font-black">COMMUNITY ALLOCATION COMPROMISE:</div>
                    <div className="text-gray-600">Expected Outcome A: Pure Proportional limits rights to low-income residents, creating deep local friction.</div>
                    <div className="text-gray-600">Expected Outcome B: Prioritizes residents, prompting commercial shops to withdraw capital.</div>
                    <div className="text-gray-600">Expected Outcome C: Commits 20% to public services, with a balanced 40/40 commercial/residential pool.</div>
                  </div>

                  {/* Decision Selection Boxes */}
                  <div className="grid md:grid-cols-3 gap-3 pt-2">
                    {[
                      { id: 'A', title: 'Option A: Pure Funding Proportion', desc: 'Deduce priority strictly by co-funding (50% vendors / 30% residents).', outcome: 'Maximize Commercial Trust, High Local Protests.' },
                      { id: 'B', title: 'Option B: Residential First Loop', desc: 'Reserve 70% backup capacity for residential societies during crises.', outcome: 'High Social Alignment, Risks Corporate Funding exit.' },
                      { id: 'C', title: 'Option C: Arbitrated Common Pool', desc: 'Commit 40% vendors, 40% residents, and lock the municipal 20% for water pumps & public lighting.', outcome: 'Optimal Consensus Stance, Moderate Shared Trade-offs.' }
                    ].map(opt => {
                      const selected = auxScenChoices['grid'] === opt.id;
                      return (
                        <button
                          key={opt.id}
                          disabled={isLocked || !!auxScenChoices['grid']}
                          onClick={() => {
                            const next = { ...auxScenChoices, grid: opt.id as any };
                            setAuxScenChoices(next);
                          }}
                          className={`text-left p-4 border rounded-none cursor-pointer transition-all ${
                            selected 
                              ? 'bg-amber-50/40 border-[#A58039] text-amber-950 font-semibold ring-1 ring-[#A58039]' 
                              : 'bg-white border-gray-200 hover:border-gray-400 hover:bg-[#FDFDFD]'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-bold text-xs">
                            <span className={`h-4 w-4 rounded-full border flex items-center justify-center font-mono text-[9px] ${
                              selected ? 'bg-[#A58039] border-[#A58039] text-white' : 'border-gray-400 bg-white'
                            }`}>
                              {opt.id}
                            </span>
                            <span>{opt.title}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 font-light leading-relaxed mt-2">{opt.desc}</p>
                          <div className="text-[8.5px] font-mono text-stone-500 mt-2 border-t border-gray-100 pt-1.5">
                            OUTCOME: {opt.outcome}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Rationale Narrative Entry */}
                  <div className="space-y-1.5 pt-2">
                    <label className="block text-[9px] font-mono tracking-widest text-[#1A1A1A] uppercase font-black">
                      Stakeholder Resolution Consensus Justification
                    </label>
                    <textarea
                      disabled={isLocked || !!auxScenChoices['grid']}
                      value={auxScenRationales['grid'] || ''}
                      onChange={(e) => setAuxScenRationales(prev => ({ ...prev, grid: e.target.value }))}
                      placeholder="Explain your balanced compromise. How did you align conflicting demands to achieve community consensus? (Required to submit...)"
                      rows={3}
                      className="w-full bg-[#FCFCFB] p-3 text-xs outline-none border border-[#E5E5E0] focus:border-[#1A1A1A] rounded-none transition-all"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-2 border-t border-gray-100">
                    <span className="text-[9.5px] font-mono text-gray-400 uppercase italic">
                      {!auxScenChoices['grid'] ? 'Select an Option & Record Justification to submit.' : `✓ Settle Complete (Option ${auxScenChoices['grid']} Cast)`}
                    </span>
                    {!auxScenChoices['grid'] ? (
                      <button
                        onClick={() => handleAuxScenSubmit('grid', auxScenChoices['grid'] || 'A')}
                        className="px-5 py-2 bg-[#1A1A1A] hover:bg-[#333] text-[#C5A059] font-mono text-[9.5px] uppercase font-extrabold tracking-widest border-none cursor-pointer"
                      >
                        File Consensus Settle
                      </button>
                    ) : (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[9.5px] font-mono font-bold px-3 py-1 mr-1 flex items-center gap-1.5">
                        <Check className="w-3.5 h-3.5" /> SECURE INTEGRATED IN PORTFOLIO
                      </div>
                    )}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ================= AREA 1B: REAL-WORLD CAPABILITY PORTFOLIO SHOWCASE ================= */}
      {activeTab === 'showcase' && (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in font-sans" id="showcase-hub-container">
          
          {/* Main Visual Header */}
          <div className="bg-[#1A1A1A] text-white p-8 border-b-4 border-[#C5A059] flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative overflow-hidden shadow-sm">
            <div className="absolute right-0 bottom-0 opacity-5 transform translate-x-12 translate-y-12 pointer-events-none">
              <Briefcase className="w-80 h-80 text-[#C5A059]" />
            </div>
            
            <div className="space-y-2 z-10">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#C5A059] text-[9px] font-mono font-bold uppercase tracking-widest border border-[#C5A059]/40">Student Showcase Platform</span>
                <span className="text-gray-400 font-mono text-[9px] uppercase">AUTHENTIC LEADERSHIP INDEX</span>
              </div>
              <h2 className="font-serif text-2xl md:text-3xl font-bold tracking-tight text-white">
                Real-World Capability Portfolio
              </h2>
              <p className="text-gray-300 text-xs max-w-2xl font-light leading-relaxed">
                Construct and display of beautiful ledger of your simulation actions, crisis rationales, ethical decisions, and certified high-stakes competencies to differentiate your credentials to school boards, recruiters, and parents.
              </p>
            </div>

            <div className="z-10 shrink-0 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => setIsEditingShowcase(!isEditingShowcase)}
                className="px-4 py-2 bg-[#C5A059] hover:bg-[#A58039] text-[#1A1A1A] font-mono text-xs uppercase font-extrabold tracking-wider border-none transition-all cursor-pointer"
              >
                {isEditingShowcase ? '👁️ View Live Showcase' : '✏️ Draft Portfolio details'}
              </button>
            </div>
          </div>

          <div className="grid md:grid-cols-5 gap-8">
            
            {/* COLUMN 1: EDITING CONFIGURATOR */}
            {isEditingShowcase ? (
              <div className="md:col-span-2 bg-[#FCFCFA] p-6 border-2 border-[#1A1A1A] text-[#1A1A1A] space-y-5 animate-fade-in">
                <div className="border-b border-gray-200 pb-3">
                  <h3 className="font-serif text-md font-bold text-brand-navy flex items-center gap-1.5 font-black uppercase">
                    ✏️ PORTFOLIO CUSTOMIZER
                  </h3>
                  <p className="text-[10px] text-gray-400">Personalize headlines, biographies, and project focus points.</p>
                </div>

                <form onSubmit={handleSaveShowcase} className="space-y-4 text-xs">
                  
                  <div className="space-y-1.5">
                    <label className="block text-[8.5px] font-mono uppercase font-extrabold tracking-wider text-gray-500">Narrative Headline Title</label>
                    <input
                      required
                      type="text"
                      value={showcaseTitleDraft}
                      onChange={(e) => setShowcaseTitleDraft(e.target.value)}
                      className="w-full bg-[#FCFCFB] border border-[#E5E5E0] text-xs p-2.5 focus:outline-none focus:border-[#C5A059] rounded-none font-medium"
                      placeholder="e.g. My Strategic Risk &amp; Capital Preservations Review"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[8.5px] font-mono uppercase font-extrabold tracking-wider text-gray-500">Professional Bio-statement</label>
                    <textarea
                      required
                      rows={4}
                      value={showcaseBioDraft}
                      onChange={(e) => setShowcaseBioDraft(e.target.value)}
                      className="w-full bg-[#FCFCFB] border border-[#E5E5E0] text-xs p-2.5 focus:outline-none focus:border-[#C5A059] rounded-none font-light leading-relaxed"
                      placeholder="Write your personal leadership description..."
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[8.5px] font-mono uppercase font-extrabold tracking-wider text-gray-500">Career Aspirations</label>
                    <input
                      required
                      type="text"
                      value={showcaseAspirationDraft}
                      onChange={(e) => setShowcaseAspirationDraft(e.target.value)}
                      className="w-full bg-[#FCFCFB] border border-[#E5E5E0] text-xs p-2.5 focus:outline-none focus:border-[#C5A059] rounded-none"
                      placeholder="e.g. Corporate auditor, Risk consultant, or actuarial specialist"
                    />
                  </div>

                  {/* Skills Select Multi-Checkboxes */}
                  <div className="space-y-2 pt-2 border-t border-gray-150">
                    <label className="block text-[8.5px] font-mono uppercase font-extrabold tracking-wider text-gray-500">
                      Featured Capabilities Tags (Select up to 4)
                    </label>
                    <div className="grid grid-cols-2 gap-1.5 text-[10.5px]">
                      {[
                        'Capital Reserves Calibration',
                        'Scam Pattern Detection',
                        'Venture Due Diligence',
                        'Crisis Asset Liquidation',
                        'Stakeholder Arbitration',
                        'Risk Shield Compliance',
                        'Long-Term Compounding Plan',
                        'Sovereign Battery Valuation'
                      ].map(skill => {
                        const checked = showcaseSkillsDraft.includes(skill);
                        return (
                          <label key={skill} className="flex items-center gap-1.5 p-1.5 bg-[#F9FAF8] border border-gray-150 cursor-pointer text-stone-700 hover:bg-stone-50">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => {
                                if (checked) {
                                  setShowcaseSkillsDraft(showcaseSkillsDraft.filter(s => s !== skill));
                                } else {
                                  if (showcaseSkillsDraft.length < 4) {
                                    setShowcaseSkillsDraft([...showcaseSkillsDraft, skill]);
                                  } else {
                                    alert("Choose exactly up to 4 core competency seals to prevent resume noise.");
                                  }
                                }
                              }}
                              className="accent-[#C5A059]"
                            />
                            <span className="truncate leading-none text-[9.5px] font-medium">{skill}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Auto Synthesizers */}
                  <div className="bg-[#1A1A1A] text-white p-4 space-y-2 border-t border-gray-200">
                    <div className="flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-[#C5A059] animate-pulse" />
                      <span className="font-mono text-[9px] font-extrabold tracking-wider text-[#C5A059] uppercase">REYOU TRANSCRIPT SYNTHESIZER</span>
                    </div>
                    <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                      Automatically synthesize workbook logs, active allocations, and roleplay actions into polished academic copy.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const defaultValue = createDefaultShowcase(loggedStudent, activeTeam.name);
                        setShowcaseTitleDraft(defaultValue.narrativeTitle);
                        setShowcaseBioDraft(defaultValue.professionalBio);
                        setShowcaseAspirationDraft(defaultValue.careerAspiration);
                        setShowcaseSkillsDraft(defaultValue.featuredSkills);
                        setShowcaseSummariesDraft(defaultValue.projectSummaries);
                      }}
                      className="px-3 py-1.5 bg-zinc-800 hover:bg-zinc-700 text-[#C5A059] text-[9.5px] uppercase font-mono tracking-wider w-full border border-[#C5A059]/30 cursor-pointer"
                    >
                      ✨ Auto-Build via Active Workbook
                    </button>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={isLocked}
                      className="flex-1 py-2.5 bg-[#1A1A1A] hover:bg-[#333] text-[#C5A059] font-mono text-[10px] font-black uppercase tracking-widest cursor-pointer border-none"
                    >
                      💾 Synchronize Ledger
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingShowcase(false)}
                      className="px-3 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-600 font-mono text-[10px] uppercase cursor-pointer border-none"
                    >
                      Cancel
                    </button>
                  </div>

                </form>
              </div>
            ) : null}

            {/* COLUMN 2: THE ACTUAL PORTFOLIO SHEET */}
            <div className={`${isEditingShowcase ? 'md:col-span-3' : 'md:col-span-5'} space-y-6 @media print:col-span-5`}>
              
              {/* Controls bar */}
              <div className="no-print bg-[#FBFBFA] border border-[#E5E5E0] px-4 py-3 text-xs flex justify-between items-center gap-4">
                <div className="flex items-center gap-1.5 font-mono text-gray-400 text-[10px]">
                  <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
                  <span>Interactive Print Engine Active</span>
                </div>
                
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      window.print();
                    }}
                    className="px-3 py-1.5 bg-[#1A1A1A] text-white hover:bg-stone-800 font-mono text-[9px] uppercase tracking-widest font-extrabold cursor-pointer border-none"
                  >
                    🖨️ Export PDF / Print Portfolio
                  </button>
                  
                  <button
                    onClick={() => {
                      const shareObj = {
                        student: loggedStudent?.name,
                        rollNum: loggedStudent?.rollNumber,
                        role: loggedStudent?.role,
                        skills: showcaseSkillsDraft,
                        aspiration: showcaseAspirationDraft,
                        summaries: showcaseSummariesDraft
                      };
                      navigator.clipboard.writeText(JSON.stringify(shareObj, null, 2));
                      alert("Digital Ledger verification checksum string copied to clipboard! (You can paste this into spreadsheets or principal reviews)");
                    }}
                    className="px-3 py-1.5 bg-stone-150 hover:bg-stone-200 text-[#1A1A1A] font-mono text-[9px] uppercase border-none cursor-pointer"
                  >
                    🔗 Copy verification Checksum
                  </button>
                </div>
              </div>

              {/* LIVE DOCUMENT CANVAS */}
              <div 
                className="bg-white border-2 border-[#1A1A1A] p-8 md:p-12 relative shadow-lg print-shadow-none text-[#1A1A1A] font-serif overflow-hidden select-text border-double"
                id="printable-portfolio-card"
              >
                {/* Vintage Double-Line Decorative Border */}
                <div className="absolute top-2 left-2 right-2 bottom-2 border border-gray-200 pointer-events-none" />
                
                {/* Dynamic watermark certificate layer stamp */}
                <div className="absolute -right-16 -top-16 opacity-[0.03] text-gray-900 pointer-events-none select-none">
                  <Trophy className="w-72 h-72" />
                </div>

                {/* Ledger Header */}
                <div className="border-b-2 border-[#1A1A1A] pb-6 flex flex-col md:flex-row justify-between items-start gap-4">
                  <div>
                    <span className="text-[9px] font-mono uppercase bg-zinc-900 text-white px-2 py-0.5 tracking-wider font-extrabold">
                      REYOU FELLOW REGISTERED PORTFOLIO
                    </span>
                    <h2 className="text-xl md:text-3xl font-bold tracking-tight text-brand-navy mt-2 mb-1 uppercase font-black font-serif">
                      {showcaseTitleDraft || `${loggedStudent?.name}'s Capability Portfolio`}
                    </h2>
                    <p className="text-[10px] font-mono text-[#C5A059] uppercase tracking-widest font-semibold italic">
                      SECURED COHORT SYSTEM ID: {loggedStudent?.rollNumber || 'CANDIDATE-APS'}
                    </p>
                  </div>

                  <div className="text-right font-mono text-[10px] space-y-1 min-w-[200px] border border-stone-200 p-3 bg-stone-50/40">
                    <div className="text-[8.5px] uppercase font-black text-stone-400">INSTITUTION RECORD:</div>
                    <div>CLASSROOM: <span className="font-bold">Active Co-op Group</span></div>
                    <div>COHORT: <span className="font-bold">{activeTeam.name}</span></div>
                    <div>ISSUED: <span className="font-bold">June 18, 2026</span></div>
                  </div>
                </div>

                {/* Sub-Header Grid block */}
                <div className="grid md:grid-cols-4 gap-6 py-6 border-b border-gray-150">
                  
                  {/* Student bio column */}
                  <div className="md:col-span-3 space-y-3 font-sans">
                    <span className="text-[9.5px] font-mono uppercase text-[#A58039] font-black tracking-widest block">
                      I. PROFESSIONAL BIOGRAPHY SUMMARY
                    </span>
                    <p className="text-xs text-gray-700 leading-relaxed font-light italic font-serif">
                      "{showcaseBioDraft || 'Constructing core analytical frameworks comparing long-term indexing against speculative outlays, maintaining active reserve compliance and due diligence controls.'}"
                    </p>
                    <div className="text-[11px] font-sans">
                      <span className="font-bold text-gray-500 uppercase text-[9px] block">PRIMARY CAREER ASPIRATIONS:</span>
                      <p className="font-bold mt-0.5 text-stone-900 border-l-2 border-[#C5A059] pl-2">{showcaseAspirationDraft || 'Financial audit controls, wealth planning, or microgrid allocation'}</p>
                    </div>
                  </div>

                  {/* Verified stats column */}
                  <div className="md:col-span-1 bg-[#FDFDFD] border border-stone-150 p-4 font-mono text-[10px] space-y-3 text-center">
                    <span className="text-[8.5px] text-stone-400 block font-black uppercase tracking-wider">VERIFIED CAPABILITY INDEX</span>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-gray-500">XP SCORE:</span>
                        <span className="font-bold text-[#A58039]">{(loggedStudent?.engagementScore || 80) + (loggedStudent?.participationScore || 80)}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">CONFIDENCE:</span>
                        <span className="font-bold text-stone-800">{loggedStudent?.confidenceScore || 75}%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">ROLE VALUE:</span>
                        <span className="font-bold text-stone-850 uppercase text-[9px]">{loggedStudent?.role || 'Team Lead'}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-gray-150">
                      <span className="text-[8.5px] bg-[#1A1A1A] text-white px-2 py-0.5 rounded-none font-bold block uppercase tracking-wider">
                        PASS GATES
                      </span>
                    </div>
                  </div>
                </div>

                {/* Feature capability seals list */}
                <div className="py-5 border-b border-gray-150">
                  <span className="text-[9.5px] font-mono uppercase text-[#A58039] font-black tracking-widest block mb-3">
                    II. CORE CAPABILITY ENDORSEMENTS
                  </span>
                  
                  <div className="flex flex-wrap gap-2.5">
                    {showcaseSkillsDraft.length === 0 ? (
                      <span className="text-xs text-gray-400 italic">No custom capability tags pinned. Customize draft to seal core disciplines.</span>
                    ) : (
                      showcaseSkillsDraft.map(sk => (
                        <span key={sk} className="bg-stone-50 border border-stone-300 font-mono text-[9px] px-2.5 py-1 text-slate-800 font-bold uppercase flex items-center gap-1">
                          🛡️ {sk}
                        </span>
                      ))
                    )}
                  </div>
                </div>

                {/* FEATURED PROJECTS ACCORDION SHEET */}
                <div className="py-6 space-y-6">
                  <span className="text-[9.5px] font-mono uppercase text-[#A58039] font-black tracking-widest block">
                    III. COHORT SIMULATION EXPERIENCES &amp; LEADERSHIP DECISION LOGS
                  </span>

                  <div className="space-y-6 font-sans text-xs">
                    
                    {[
                      { key: 'sim1', title: 'Simulation 01: First Salary Allocation Challenge' },
                      { key: 'sim2', title: 'Simulation 02: Life Happens Emergency Shock' },
                      { key: 'sim3', title: 'Simulation 03: Scam Detection Diagnostics' },
                      { key: 'sim4', title: 'Simulation 04: ₹10 Lakh Strategic Wealth Allocation' },
                      { key: 'sim5', title: 'Simulation 05: Young Investor pitch Boardroom' }
                    ].map(proj => {
                      const summary = showcaseSummariesDraft[proj.key] || {
                        summary: 'Designed structural financial systems matching dynamic cost flows.',
                        rationale: 'Prioritized emergency parameters to protect cash balance reserves.',
                        skillsHighlighted: ['Systemic Budgeting'],
                        confidenceRating: 4
                      };

                      return (
                        <div key={proj.key} className="border-l-2 border-stone-250 hover:border-[#C5A059] pl-4 py-1.5 space-y-2 transition-all">
                          <div className="flex justify-between items-center bg-[#F9FAF8] px-3 py-1 border border-stone-150 rounded-none">
                            <span className="font-serif font-bold text-brand-navy block text-[11.5px] uppercase tracking-wider">{proj.title}</span>
                            <span className="text-yellow-600 font-mono text-[10px] block">
                              {'★'.repeat(summary.confidenceRating || 4)}{'☆'.repeat(5 - (summary.confidenceRating || 4))}
                            </span>
                          </div>
                          
                          <div className="grid md:grid-cols-2 gap-4 text-[11px] font-light leading-relaxed">
                            <div>
                              <span className="font-bold text-gray-500 uppercase text-[8.5px] font-mono tracking-wider block">🎯 COOPERATIVE OUTCOME ANALYSIS:</span>
                              <p className="text-gray-700 font-light mt-0.5">{summary.summary}</p>
                            </div>
                            <div>
                              <span className="font-bold text-gray-500 uppercase text-[8.5px] font-mono tracking-wider block">🗣️ LEADERSHIP DECISION JUSTIFICATION:</span>
                              <p className="text-gray-700 italic font-medium mt-0.5 font-serif">"{summary.rationale}"</p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-1 pt-1">
                            {(summary.skillsHighlighted || []).map(tg => (
                              <span key={tg} className="bg-stone-50 border border-gray-200 font-mono text-[8px] text-stone-500 px-1.5 py-0.5 leading-none rounded-none uppercase">
                                {tg}
                              </span>
                            ))}
                          </div>
                        </div>
                      );
                    })}

                    {/* AUXILIARY INCLUDED IN SHOWCASE */}
                    {Object.entries(showcaseSummariesDraft)
                      .filter(([k]) => k.startsWith('aux-'))
                      .map(([key, val]) => {
                        const summaryVal = val as any;
                        let label = key === 'aux-crisis' ? 'Advanced Speciality: Crisis Leadership' : key === 'aux-ethics' ? 'Advanced Speciality: Ethical Studies' : 'Advanced Speciality: Stakeholder Arbitration';
                        return (
                          <div key={key} className="border-l-2 border-[#C5A059] pl-4 py-2 space-y-2 bg-[#FDFDFD]">
                            <div className="flex justify-between items-center bg-amber-50/30 px-3 py-1 border border-amber-200 rounded-none">
                              <span className="font-serif font-black text-[#A58039] block text-[11px] uppercase tracking-wider">🎗️ HONORS SPECIAL PROJECT: {label}</span>
                              <span className="bg-[#A58039] text-[#FFF] text-[8px] font-mono px-1 pb-0.5 tracking-wider uppercase font-black leading-none">SEALED COMPLIANT</span>
                            </div>
                            
                            <div className="grid md:grid-cols-2 gap-3 text-[11px] font-light leading-relaxed">
                              <div>
                                <span className="font-bold text-gray-500 uppercase text-[8.5px] font-mono tracking-wider block">COLLABORATIVE ACTION:</span>
                                <p className="text-gray-700 leading-normal">{summaryVal.summary}</p>
                              </div>
                              <div>
                                <span className="font-bold text-gray-500 uppercase text-[8.5px] font-mono tracking-wider block">CONSENSUS RATIO DEFENSE STATEMENT:</span>
                                <p className="text-gray-700 italic font-medium font-serif mt-0.5">"{summaryVal.rationale}"</p>
                              </div>
                            </div>
                          </div>
                        );
                      })}

                  </div>
                </div>

                <div className="border-t border-[#1A1A1A] pt-4 mt-8 flex justify-between items-center text-[9px] font-mono text-stone-400 uppercase font-bold">
                  <span>REYOU OFFICIAL DIGITAL CREDENTIALLING REGISTER</span>
                  <span>VERIFICATION CODE: [LDR-REYOU-2026-{loggedStudent?.rollNumber || 'CANDIDATE'}]</span>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* ================= AREA 1: INTERACTIVE WORKBOOK ================= */}
      {activeTab === 'workbook' && (
        <div className="max-w-5xl mx-auto space-y-8 animate-fade-in">
          <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-6 rounded-none flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <span className="text-[10px] uppercase font-bold tracking-wider text-[#A58039] font-mono">Academic Record Book</span>
              <h2 className="font-serif text-lg font-bold text-brand-navy">Active Cohort Digital Ledger</h2>
              <p className="text-gray-500 text-xs mt-0.5">Every simulation block must carry a validated workbook entry for evaluation criteria.</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-bold">Active Team:</span>
              <span className="text-xs bg-[#1A1A1A] text-[#C5A059] px-3 py-1 font-mono uppercase font-bold tracking-wider">{activeTeam.name}</span>
            </div>
          </div>

          {/* Workbook Page Selectors */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {[
              { idx: 1, name: 'S1: Salary Allocation' },
              { idx: 2, name: 'S2: Life Happens' },
              { idx: 3, name: 'S3: Scam Detection' },
              { idx: 4, name: 'S4: Wealth Creation' },
              { idx: 5, name: 'S5: Young Investor' }
            ].map((p) => (
              <button
                key={p.idx}
                onClick={() => setActiveWorkbookPage(p.idx as any)}
                className={`p-3 text-[10px] uppercase font-mono tracking-wider font-extrabold border rounded-none transition-all cursor-pointer text-center
                  ${activeWorkbookPage === p.idx
                    ? 'bg-[#1A1A1A] text-white border-brand-gold shadow-md'
                    : 'bg-white text-gray-500 border-gray-200 hover:bg-gray-50'
                  }
                `}
              >
                {p.name}
              </button>
            ))}
          </div>

          {/* STUDY GUIDE & COMPANION MANUAL */}
          <div className="bg-[#1A1A1A] text-white p-5 rounded-none border border-[#C5A059] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div className="space-y-1">
              <span className="text-[8px] font-mono uppercase text-[#C5A059] tracking-widest block font-bold">STUDENT STUDY COMPANION</span>
              <h4 className="font-serif text-sm font-bold text-white uppercase tracking-wider">Simulation 0{activeWorkbookPage} Academic Guide</h4>
              <p className="text-[11px] text-gray-300 font-light max-w-2xl">
                Review core curriculum targets, SEBI directives, and company metrics for this block to ensure balanced distributions and valid justifications.
              </p>
            </div>
            
            <button
              onClick={() => setShowStudentGuidance(!showStudentGuidance)}
              className="py-2 px-4 bg-[#C5A059] hover:bg-[#B08D46] text-black text-[10px] uppercase font-mono tracking-wider font-extrabold cursor-pointer rounded-none border-none whitespace-nowrap"
            >
              {showStudentGuidance ? "Hide Guide Outline" : "Toggle Study Guide"}
            </button>
          </div>

          {/* Toggled Study Guide Reference Segment */}
          {showStudentGuidance && STUDENT_WORKBOOKS[activeWorkbookPage - 1] && (
            <div className="bg-[#FBFBFA] border border-[#C5A059] p-6 rounded-none space-y-4 animate-fade-in text-[#1A1A1A]">
              <div className="border-b border-gray-200 pb-2">
                <span className="text-[9px] uppercase font-mono tracking-widest text-[#A58039] font-bold">REYOU CLASSROOM STUDY COMPANION REFERENCE</span>
                <h4 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase">{STUDENT_WORKBOOKS[activeWorkbookPage - 1].title}</h4>
                <p className="text-[11px] text-gray-500 font-light">{STUDENT_WORKBOOKS[activeWorkbookPage - 1].subtitle}</p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6">
                {STUDENT_WORKBOOKS[activeWorkbookPage - 1].sections.map((sec, sIdx) => (
                  <div key={sIdx} className="space-y-1.5 text-xs bg-white p-4 border border-gray-150">
                    <h5 className="font-bold text-[#1A1A1A] font-serif border-b border-gray-100 pb-1 flex items-center gap-1.5 font-bold">
                      <BookOpen className="w-3.5 h-3.5 text-[#C5A059]" /> {sec.heading}
                    </h5>
                    <p className="text-gray-600 font-light leading-relaxed">{sec.content}</p>
                    {sec.points && (
                      <ul className="list-disc pl-4 mt-2 space-y-1 text-gray-500 text-[10px] font-light">
                        {sec.points.map((pt, pIdx) => (
                          <li key={pIdx}>{pt}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ACTIVE WORKBOOK PAGE CONTAINER */}
          <div className="bg-white border-y-2 border-l border-r border-[#1A1A1A] p-8 rounded-none shadow-xs space-y-8 relative">
            <div className="bg-[#C5A059] h-1.5 absolute top-0 left-0 right-0"></div>
            <fieldset disabled={isLocked} className="contents space-y-8">

              {loggedStudent && (
                <div className="bg-[#1A1A1A] text-[#FCFCFB] p-5 rounded-none border border-[#C5A059] relative shadow-md animate-fade-in mb-6">
                  <div className="absolute top-[18px] right-4 flex items-center space-x-1.5 bg-[#444] px-2 py-0.5 text-[8px] font-mono tracking-widest text-[#C5A059]">
                    <ShieldCheck className="w-3 h-3" />
                    <span>COHORT LEADERSHIP DUTY</span>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-[#C5A059]/10 border border-[#C5A059]/30 rounded-none shrink-0 text-[#C5A059] font-serif text-lg font-bold">
                      {loggedStudent.role.split(' ')[0][0]}{loggedStudent.role.split(' ').length > 1 ? loggedStudent.role.split(' ')[1][0] : ''}
                    </div>
                    <div className="space-y-2">
                      <div className="text-xs">
                        <span className="text-[8.5px] font-mono text-gray-400 uppercase tracking-widest block font-bold">AUTHENTICATED ACTION BRIEFING PREPARATION</span>
                        <span className="font-serif text-base font-extrabold text-[#C5A059]">{loggedStudent.name} ({loggedStudent.role})</span>
                        <span className="text-gray-400"> for </span>
                        <span className="font-mono font-bold text-white uppercase text-[10.5px]">Simulation Phase 0{activeWorkbookPage}</span>
                      </div>
                      
                      <p className="text-[11px] text-gray-300 font-light leading-relaxed max-w-3xl">
                        {activeWorkbookPage === 1 && loggedStudent.role === 'Team Lead' && "As Team Lead, lead budget calibrations today. Balance the ledger at exactly ₹55,000 baseline earnings and ensure emergency reserves do not flag risks."}
                        {activeWorkbookPage === 1 && loggedStudent.role === 'Strategy Lead' && "As Strategy Lead, optimize savings rates allocations. Challenge discretionary levels to guarantee sustainable wealth seeds."}
                        {activeWorkbookPage === 1 && loggedStudent.role === 'Risk Lead' && "As Risk Lead, advice on the key safeguarding buffer. Validate emergency fund ranges (minimum support threshold ₹5,000) to ward off crisis shocks."}
                        {activeWorkbookPage === 1 && loggedStudent.role === 'Communication Lead' && "As Communication Lead, draft points defending monthly trade-offs. Prepare reasons why your team chose specific budget adjustments."}
                        {activeWorkbookPage === 1 && loggedStudent.role === 'Reflection Lead' && "As Reflection Lead, synthesize internal group debates. Note what factors surprised current team members when allocating fixed salary reserves."}

                        {activeWorkbookPage === 2 && loggedStudent.role === 'Team Lead' && "As Team Lead, direct the recovery decisions. Guide the restructuring process to pay high medical emergency costs of ₹25,000."}
                        {activeWorkbookPage === 2 && loggedStudent.role === 'Strategy Lead' && "As Strategy Lead, analyze the recovery plan's medium-term viability. How does this critical event affect future growth projections?"}
                        {activeWorkbookPage === 2 && loggedStudent.role === 'Risk Lead' && "As Risk Lead, audit high-risk loan terms (24% dynamic interest) triggered if existing emergency allocations are insufficient."}
                        {activeWorkbookPage === 2 && loggedStudent.role === 'Communication Lead' && "As Communication Lead, formulate responses for debate. How will you explain this crisis adaptation to classroom facilitators?"}
                        {activeWorkbookPage === 2 && loggedStudent.role === 'Reflection Lead' && "As Reflection Lead, document the team's behavioral responses. Focus on recovery adaptability when unexpected life forces strike."}

                        {activeWorkbookPage === 3 && loggedStudent.role === 'Team Lead' && "As Team Lead, review and ratify scam decisions. Verify your group has selected decline/report for the suspected fraudulent options."}
                        {activeWorkbookPage === 3 && loggedStudent.role === 'Strategy Lead' && "As Strategy Lead, examine venture profitability bounds. Contrast legitimate returns against promised high-yield agricultural schemes."}
                        {activeWorkbookPage === 3 && loggedStudent.role === 'Risk Lead' && "As Risk Lead, locate predatory patterns. Unmask misleading referrals, lack of financial license registrations, and unrealistic guarantees."}
                        {activeWorkbookPage === 3 && loggedStudent.role === 'Communication Lead' && "As Communication Lead, build defensive pitch responses outlining how your team protects cohort capital from bad traps."}
                        {activeWorkbookPage === 3 && loggedStudent.role === 'Reflection Lead' && "As Reflection Lead, maintain learning logs detailing SEBI guidelines and regulatory frameworks designed to protect wealth."}

                        {activeWorkbookPage === 4 && loggedStudent.role === 'Team Lead' && "As Team Lead, approve the long-term wealth portfolio weights. Strike a bold balance of emergency deposits, gold hedges, stock index plans."}
                        {activeWorkbookPage === 4 && loggedStudent.role === 'Strategy Lead' && "As Strategy Lead, model index compounding curves. Guide team selection between gold hedging assets versus equity growth drivers."}
                        {activeWorkbookPage === 4 && loggedStudent.role === 'Risk Lead' && "As Risk Lead, secure term-insurance and health limits before selecting speculative assets to cushion volatile market shocks."}
                        {activeWorkbookPage === 4 && loggedStudent.role === 'Communication Lead' && "As Communication Lead, defend choices of index weightings and hedge targets. Outline capital growth vs risk mitigation strategies."}
                        {activeWorkbookPage === 4 && loggedStudent.role === 'Reflection Lead' && "As Reflection Lead, document the cognitive milestones and critical realizations that arose from managing ₹10 Lakh portfolios."}

                        {activeWorkbookPage === 5 && loggedStudent.role === 'Team Lead' && "As Team Lead, coordinate the final investment defense. Ensure team allocations align with prudent risk limits and long-range aims."}
                        {activeWorkbookPage === 5 && loggedStudent.role === 'Strategy Lead' && "As Strategy Lead, dissect operator margins, cap rates, founder equity dilutions, and starting balances."}
                        {activeWorkbookPage === 5 && loggedStudent.role === 'Risk Lead' && "As Risk Lead, analyze startup failure thresholds and identify downside operational chokepoints."}
                        {activeWorkbookPage === 5 && loggedStudent.role === 'Communication Lead' && "As Communication Lead, lead speech delivery and defense pitches under peer cross-examination challenges."}
                        {activeWorkbookPage === 5 && loggedStudent.role === 'Reflection Lead' && "As Reflection Lead, complete the REYOU program synthesis report. Correlate decision histories with dynamic capability scoring."}
                      </p>

                      <div className="flex gap-4 pt-1 text-[10px] text-[#C5A059] font-mono font-bold flex-wrap">
                        <div className="flex items-center gap-1">
                          <span>✓ Target Action:</span>
                          <span className="text-[#FCFCFB] text-[10.5px]">Provide Workbook Entries to Advance Portfolio Defense Score</span>
                        </div>
                        <span>•</span>
                        <div className="flex items-center gap-1">
                          <span>⚡ Identity Tracked:</span>
                          <span className="text-emerald-400 font-bold uppercase">{loggedStudent.rollNumber}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* AI ROLEPLAY INTEGRATED CHARACTER PANEL */}
              {(() => {
                const activeChar = {
                  1: { name: "Vikram Sengupta", title: "National Auditor", avatar: "VS", archetype: "Difficult Stakeholder", quote: "Prudent buffers ward off systemic crisis.", color: "border-[#1A1A1A] bg-gray-50" },
                  2: { name: "Dr. Arundhati Roy", title: "Senior Clinical Liaison", avatar: "AR", archetype: "Supportive Mentor", quote: "Medical crises wait for no budget calibration.", color: "border-red-800 bg-red-50/30" },
                  3: { name: "Devansh Mehta", title: "MD, Harit Krishi Organics", avatar: "DM", archetype: "Deceptive Manipulator", quote: "Why compound at 6% when I can offer you 48%?", color: "border-emerald-600 bg-emerald-50/20" },
                  4: { name: "Anjali Rastogi", title: "Director of Strategic Wealth", avatar: "AN", archetype: "Rigorous Regulator", quote: "Allocations must anticipate macro strikes.", color: "border-blue-700 bg-blue-50/20" },
                  5: { name: "Priyanjali Sen", title: "Chief Peer Facilitator", avatar: "PS", archetype: "Agile Peer Leader", quote: "True co-partnership defense beats early seed dilutions every time.", color: "border-[#C5A059] bg-[#FBFBFA]" }
                }[activeWorkbookPage] || { name: "Vikram Sengupta", title: "National Auditor", avatar: "VS", archetype: "Difficult Stakeholder", quote: "Prudent buffers ward off systemic crisis.", color: "border-[#1A1A1A] bg-gray-50" };

                return (
                  <div key={activeWorkbookPage} id="ai-roleplay-simulation-console" className="bg-[#1A1A1A] text-white border-2 border-[#C5A059] p-6 rounded-none relative shadow-xl overflow-hidden mb-8">
                    {/* Visual grid accent */}
                    <div className="absolute inset-0 bg-[radial-gradient(#C5A059_0.5px,transparent_0.5px)] [background-size:16px_16px] opacity-10 pointer-events-none"></div>
                    
                    <div className="relative z-10 flex flex-col lg:flex-row gap-6 items-stretch">
                      {/* Left Column: Character Bio & Active Dynamic Scores */}
                      <div className="w-full lg:w-80 shrink-0 border-b lg:border-b-0 lg:border-r border-[#C5A059]/30 pb-6 lg:pb-0 lg:pr-6 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="flex items-center space-x-2">
                            <Shield className="w-4 h-4 text-[#C5A059]" />
                            <span className="text-[10px] font-mono tracking-widest text-[#C5A059] font-extrabold uppercase font-sans">STAKEHOLDER DIALOGUE SYSTEM</span>
                          </div>
                          
                          <div className="flex items-center gap-3 bg-white/5 p-3 border border-white/10 rounded-none">
                            <div className="w-12 h-12 bg-[#C5A059] text-[#1A1A1A] font-serif font-black text-lg flex items-center justify-center rounded-none shadow-md shrink-0">
                              {activeChar.avatar}
                            </div>
                            <div className="min-w-0">
                              <h4 className="font-serif text-sm font-extrabold text-[#FCFCFB] truncate uppercase">{activeChar.name}</h4>
                              <h5 className="font-sans text-[10px] text-gray-400 font-light leading-snug">{activeChar.title}</h5>
                              <div className="inline-block mt-1 bg-white/10 border border-white/20 text-[#C5A059] text-[8.5px] font-mono px-1.5 py-0.2 rounded-none uppercase font-bold">
                                {activeChar.archetype}
                              </div>
                            </div>
                          </div>

                          <div className="text-[11px] text-gray-300 italic font-light leading-relaxed border-l-2 border-[#C5A059] pl-3 py-1 font-sans">
                            "{activeChar.quote}"
                          </div>
                        </div>

                        {/* Authenticated Student Dynamic Capabilities Ledger */}
                        {loggedStudent ? (
                          <div className="bg-[#242424] border border-[#C5A059]/20 p-3 rounded-none space-y-2">
                            <div className="flex justify-between items-center border-b border-white/5 pb-1">
                              <span className="text-[9px] font-mono text-[#C5A059] font-bold uppercase tracking-wider">CAPABILITY LEVEL LEDGER</span>
                              <span className="text-[8.5px] font-mono font-bold text-[#C5A059] uppercase">SYNCED</span>
                            </div>
                            <div className="space-y-1.5 text-[10.5px]">
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">Negotiation Prowess:</span>
                                <span className="font-mono font-bold text-white">{loggedStudent.confidenceScore || 75}%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">Execution Resiliency:</span>
                                <span className="font-mono font-bold text-white">{loggedStudent.engagementScore || 80}%</span>
                              </div>
                              <div className="flex justify-between items-center">
                                <span className="text-gray-400">Collaboration Index:</span>
                                <span className="font-mono font-bold text-white">{loggedStudent.participationScore || 80}%</span>
                              </div>
                              <div className="text-[8.5px] font-mono text-gray-400 block pt-1 border-t border-white/5 uppercase select-none">
                                Role: {loggedStudent.role || 'Team Member'}
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="bg-[#242424] border border-red-900/30 p-3 text-[10.5px] text-center rounded-none text-gray-400 font-sans">
                            🚫 <span className="font-bold text-white block mb-0.5">UNAUTHENTICATED SIMULATION MODE</span>
                            Enter your roll ID to submit strategic answers and live-rank leadership stats.
                          </div>
                        )}
                      </div>

                      {/* Right Column: Dynamic Interactive conversation portal */}
                      <div className="flex-1 flex flex-col justify-between min-w-0 space-y-4">
                        <div className="flex justify-between items-center border-b border-white/5 pb-2">
                          <div className="flex items-center space-x-2">
                            <Terminal className="w-4 h-4 text-[#C5A059]" />
                            <h4 className="font-mono text-xs font-bold text-[#FCFCFB] uppercase tracking-wide">
                              ACTIVESIMULATION_PORTAL // ENVIRONMENT_STABLE
                            </h4>
                          </div>
                          <div className="flex items-center space-x-1.5 bg-[#C5A059]/10 border border-[#C5A059]/20 px-2 py-0.5 text-[8.5px] font-mono text-[#C5A059]">
                            <span className="w-1.5 h-1.5 bg-[#C5A059] rounded-full animate-pulse"></span>
                            <span>DECISION COGNITIVE CHANNEL</span>
                          </div>
                        </div>

                        {/* Chat Bubble Scroll Window */}
                        <div className="h-64 overflow-y-auto pr-2 space-y-4 bg-black/15 border border-white/5 p-4 rounded-none text-xs font-sans leading-relaxed">
                          {(roleplayMessages[activeWorkbookPage] || []).map((msg, idx) => (
                            <div key={idx} className={`flex flex-col ${msg.sender === 'student' ? 'items-end' : 'items-start'} space-y-1.5`}>
                              <div className="flex items-center space-x-1.5 text-[9px] font-mono text-gray-400">
                                <span className={msg.sender === 'student' ? 'text-[#C5A059]' : 'text-gray-300'}>
                                  {msg.sender === 'student' ? `STUDENT REPRESENTATIVE (${loggedStudent?.name || "LEAD"})` : activeChar.name.toUpperCase()}
                                </span>
                                <span>•</span>
                                <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                              </div>
                              
                              <div className={`max-w-[85%] p-3 rounded-none font-light leading-relaxed border ${
                                msg.sender === 'student'
                                  ? 'bg-[#C5A059] text-[#1A1A1A] border-[#C5A059]'
                                  : 'bg-white/5 text-gray-100 border-white/10'
                              }`}>
                                {msg.text}
                              </div>

                              {/* Render dynamic unexpected challenge or insights if returned */}
                              {msg.sender === 'character' && (msg.challenge || msg.analyticalInsight || msg.dynamicEscalation || msg.roleTargetedTriggers || msg.capabilityIndicators || msg.behavioralPattern) && (
                                <div className="w-full max-w-[85%] space-y-3 mt-1.5 font-sans">
                                  
                                  {/* Dynamic Escalation Alert Block */}
                                  {msg.dynamicEscalation && (
                                    <div className={`p-3 border rounded-none ${
                                      msg.dynamicEscalation.riskFactor === 'CRITICAL' || msg.dynamicEscalation.riskFactor === 'HIGH'
                                        ? 'bg-red-950/40 border-red-800/60 text-red-100'
                                        : 'bg-amber-950/40 border-amber-600/50 text-amber-100'
                                    }`}>
                                      <div className="flex items-center justify-between text-[9px] font-mono font-black uppercase tracking-widest mb-1 pb-1 border-b border-white/5">
                                        <span className="flex items-center gap-1">
                                          <AlertCircle className="w-3.5 h-3.5 animate-pulse" />
                                          <span>🚨 EVENT ESCALATION: {msg.dynamicEscalation.title}</span>
                                        </span>
                                        <span className={`px-1.5 py-0.2 text-[8.5px] font-black ${
                                          msg.dynamicEscalation.riskFactor === 'CRITICAL' ? 'bg-red-600 text-white animate-bounce' : 'bg-amber-600 text-black'
                                        }`}>
                                          {msg.dynamicEscalation.riskFactor}
                                        </span>
                                      </div>
                                      <p className="text-[11px] leading-relaxed text-gray-300 font-light">{msg.dynamicEscalation.description}</p>
                                    </div>
                                  )}

                                  {/* Role Targeted Team Standoff Block */}
                                  {msg.roleTargetedTriggers && (
                                    <div className="bg-[#24211A] border border-[#C5A059]/40 p-3 rounded-none text-xs">
                                      <div className="flex items-center gap-1.5 text-[9.5px] font-mono text-[#C5A059] font-extrabold uppercase mb-1 pb-1 border-b border-white/5">
                                        <Users className="w-4 h-4" />
                                        <span>COHORT NEGOTIATION: {msg.roleTargetedTriggers.targetRole} ↔ {msg.roleTargetedTriggers.conflictRole}</span>
                                      </div>
                                      <p className="text-[11px] text-gray-200 leading-normal font-light">{msg.roleTargetedTriggers.debateDirection}</p>
                                      <p className="text-[8.5px] text-[#C5A059] font-mono uppercase mt-1.5 select-none">
                                        Resolved via role consensus alignment.
                                      </p>
                                    </div>
                                  )}

                                  {/* Basic Challenge Prompts */}
                                  {msg.challenge && !msg.dynamicEscalation && (
                                    <div className="bg-amber-950/45 border border-amber-500/40 p-3 rounded-none">
                                      <div className="flex items-center space-x-1.5 text-[9.5px] font-mono text-amber-400 font-extrabold uppercase mb-1">
                                        <AlertTriangle className="w-3.5 h-3.5 animate-pulse" />
                                        <span>Unexpected Challenge Triggered</span>
                                      </div>
                                      <p className="text-[11px] text-amber-100 leading-relaxed font-normal">{msg.challenge}</p>
                                    </div>
                                  )}
                                  
                                  {/* Analytical Insight Tracker */}
                                  {msg.analyticalInsight && (
                                    <div className="bg-[#1e2e25] border border-emerald-500/30 p-2.5 rounded-none text-[10.5px]">
                                      <div className="flex items-center space-x-1.5 text-[9px] font-mono text-emerald-400 font-extrabold uppercase mb-0.5">
                                        <TrendingUp className="w-3 h-3" />
                                        <span>Auditor's Analytical Appraisal</span>
                                      </div>
                                      <p className="text-emerald-100 font-mono text-[9.5px] leading-relaxed italic">{msg.analyticalInsight}</p>
                                    </div>
                                  )}

                                  {/* Multi-Dimensional capability extraction results */}
                                  {(msg.capabilityIndicators || msg.behavioralPattern) && (
                                    <div className="bg-[#242424] border border-white/10 p-3 rounded-none text-xs space-y-2">
                                      {msg.behavioralPattern && (
                                        <div className="flex justify-between items-center text-[9px] font-mono border-b border-white/5 pb-1">
                                          <span className="text-gray-400">IDENTIFIED COGNITIVE PATTERN:</span>
                                          <span className="text-[#C5A059] font-bold">{msg.behavioralPattern}</span>
                                        </div>
                                      )}
                                      
                                      {msg.capabilityIndicators && (
                                        <div className="space-y-1.5">
                                          <div className="text-[8.5px] font-mono text-gray-400 uppercase tracking-wider">
                                            Capability Extraction Indicators Impact:
                                          </div>
                                          <div className="grid grid-cols-5 gap-2 text-center text-[9px] font-mono">
                                            {[
                                              { key: 'LDR', value: msg.capabilityIndicators.leadership, text: 'Leadership' },
                                              { key: 'RSG', value: msg.capabilityIndicators.riskSafeguarding, text: 'Safeguarding' },
                                              { key: 'COM', value: msg.capabilityIndicators.communication, text: 'Comm' },
                                              { key: 'ADP', value: msg.capabilityIndicators.adaptability, text: 'Adaptability' },
                                              { key: 'COL', value: msg.capabilityIndicators.collaboration, text: 'Collaboration' }
                                            ].map((cap, i) => (
                                              <div key={i} className="bg-black/45 p-1 border border-white/10 flex flex-col justify-between h-13 min-w-0">
                                                <span className="text-gray-500 font-bold block text-[7.5px]">{cap.key}</span>
                                                <span className={`font-bold text-[10.5px] ${cap.value >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                                  {cap.value >= 0 ? `+${cap.value}` : cap.value}
                                                </span>
                                                <span className="text-[7.5px] text-gray-400 truncate" title={cap.text}>{cap.text}</span>
                                              </div>
                                            ))}
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  )}
                                </div>
                              )}
                            </div>
                          ))}

                          {/* Loading status indicator */}
                          {isRoleplayLoading && (
                            <div className="flex items-start space-x-3.5">
                              <div className="w-7 h-7 bg-[#C5A059] text-black font-extrabold text-[10.5px] rounded-none flex items-center justify-center animate-bounce">
                                🤖
                              </div>
                              <div className="space-y-1">
                                <div className="text-[9.5px] font-mono text-[#C5A059] font-bold tracking-widest animate-pulse font-sans">
                                  {activeWorkbookPage === 1 && "AUDITOR ANALYZING DISCRETIONARY OVERHEADS..."}
                                  {activeWorkbookPage === 2 && "VERIFYING EMERGENCIES LIQUID LEDGER..."}
                                  {activeWorkbookPage === 3 && "CONSULTING SEBI WARNING DIRECTORIES..."}
                                  {activeWorkbookPage === 4 && "SIMULATING SYSTEMIC INFLATIONARY SHOCK..."}
                                  {activeWorkbookPage === 5 && "WEIGHING VENTURE DILUTION VALUATION..."}
                                </div>
                                <div className="text-[10px] text-gray-400 italic font-sans font-light">Synthesizing longitudinal leadership data...</div>
                              </div>
                            </div>
                          )}
                        </div>

                        {/* Chat Input form */}
                        <form onSubmit={handleSendRoleplayMessage} className="flex gap-2">
                          <input
                            type="text"
                            value={roleplayInput}
                            onChange={(e) => setRoleplayInput(e.target.value)}
                            placeholder={`Dialogue with ${activeChar.name}... (e.g., defend your reserve ratios or challenge terms)`}
                            className="flex-1 bg-black/30 border border-white/10 focus:border-[#C5A059] focus:outline-none px-3.5 py-2.5 rounded-none text-xs placeholder:text-gray-500 font-sans tracking-wide text-white"
                            disabled={isRoleplayLoading || isLocked}
                          />
                          <button
                            type="submit"
                            className="bg-[#C5A059] hover:bg-[#A58039] text-[#1A1A1A] font-mono font-bold text-xs uppercase tracking-wider px-5 py-2.5 rounded-none flex items-center space-x-1.5 transition-all disabled:opacity-50 cursor-pointer"
                            disabled={isRoleplayLoading || !roleplayInput.trim() || isLocked}
                          >
                            <Send className="w-3.5 h-3.5" />
                            <span>Transmit</span>
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                );
              })()}
            
             {/* Simulation 1 Workbook Page Entry */}
             {activeWorkbookPage === 1 && (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A58039]">SIMULATION WORKBOOK PAGE 01</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">FIRST SALARY CHALLENGE</h3>
                  <p className="text-xs text-gray-500 mt-1">Allocation of the ₹55,000 baseline earnings and budgeting parameters under risk constraints.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  {/* Worksheet inputs */}
                  <div className="md:col-span-8 space-y-5">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold">1. Budget Planning Worksheet</h4>
                    
                    <div className="space-y-4 text-xs font-sans">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">A. Monthly Prioritization (Rent, Food, Commute)</label>
                        <textarea
                          placeholder="Describe your collective strategy for prioritizing essential items first..."
                          rows={3}
                          value={workbook.sim1.budgetPlan}
                          onChange={(e) => saveWorkbookAnswers({
                            sim1: { ...workbook.sim1, budgetPlan: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">B. Savings Decisions</label>
                        <textarea
                          placeholder="What portion of your income should go directly into bank savings? Justify your monthly percentage."
                          rows={3}
                          value={workbook.sim1.savingsDecision}
                          onChange={(e) => saveWorkbookAnswers({
                            sim1: { ...workbook.sim1, savingsDecision: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">C. Emergency Fund Decisions</label>
                        <textarea
                          placeholder="Explain why you allocated specific safeguards for unexpected crises..."
                          rows={3}
                          value={workbook.sim1.emergencyDecision}
                          onChange={(e) => saveWorkbookAnswers({
                            sim1: { ...workbook.sim1, emergencyDecision: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-5 space-y-4">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold text-amber-800">2. Structured Reflections answers</h4>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What was difficult about balancing this budget?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim1.rDifficult}
                            onChange={(e) => saveWorkbookAnswers({
                              sim1: { ...workbook.sim1, rDifficult: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What surprised you during the allocation discussions?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim1.rSurprised}
                            onChange={(e) => saveWorkbookAnswers({
                              sim1: { ...workbook.sim1, rSurprised: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What would you change if you had to re-allocate?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim1.rChange}
                            onChange={(e) => saveWorkbookAnswers({
                              sim1: { ...workbook.sim1, rChange: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Side Team Allocation Display */}
                  <div className="md:col-span-4 bg-[#F7F7F5] border border-[#E5E5E0] p-5 h-fit space-y-4">
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 font-mono block">LIVE LEDGER REPORT STATUS</span>
                    <h5 className="font-serif text-xs font-bold text-brand-navy">Salary Ledger Allocation Balance</h5>
                    
                    <div className="space-y-2 text-[11px] font-mono border-t border-gray-200 pt-3">
                      <div className="flex justify-between">
                        <span>Rent & utilities:</span>
                        <span className="font-bold">₹{activeTeam.allocation.housing.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Groceries & food:</span>
                        <span className="font-bold">₹{activeTeam.allocation.food.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Metro transportation:</span>
                        <span className="font-bold">₹{activeTeam.allocation.transport.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Hometown support:</span>
                        <span className="font-bold">₹{activeTeam.allocation.family.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Entertainment fund:</span>
                        <span className="font-bold">₹{activeTeam.allocation.entertainment.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Emergency Fund:</span>
                        <span className="font-bold text-[#A58039]">₹{activeTeam.allocation.emergency.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bank accounts savings:</span>
                        <span className="font-bold">₹{activeTeam.allocation.savings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-200 pt-2 font-bold text-[#1A1A1A]">
                        <span>TOTAL SPENT:</span>
                        <span>₹{(
                          Number(activeTeam.allocation.housing) +
                          Number(activeTeam.allocation.food) +
                          Number(activeTeam.allocation.transport) +
                          Number(activeTeam.allocation.family) +
                          Number(activeTeam.allocation.entertainment) +
                          Number(activeTeam.allocation.emergency) +
                          Number(activeTeam.allocation.savings) +
                          Number(activeTeam.allocation.investments)
                        ).toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="p-3.5 bg-white border border-[#E5E5E0] rounded-none text-[10px] text-gray-500 leading-normal font-light">
                      <strong className="text-[#1A1A1A] uppercase text-[9px] font-mono block mb-1">EVALUATION BENCHMARK:</strong>
                      Ledger accounts must balance perfectly with zero unspent reserves. An emergency reserve below ₹5,000 will raise high risk warning triggers.
                    </div>

                    <button
                      onClick={() => saveWorkbookAnswers({})}
                      className="w-full py-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] text-[9px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Salary Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 2 Workbook Page Entry */}
            {activeWorkbookPage === 2 && (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A58039]">SIMULATION WORKBOOK PAGE 02</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">LIFE HAPPENS CRITICAL EVENT</h3>
                  <p className="text-xs text-gray-500 mt-1">Consequence analyses and financial recovery planners following sudden emergency health shocks.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-5">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold">1. Crisis Response & Recovery Sheets</h4>
                    
                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">A. Action Taken & Immediate Impact Assessment</label>
                        <textarea
                          placeholder="How did your team handle the medical crisis cost? Did you have an adequate emergency fund, or were you forced to take an interest loan?"
                          rows={3}
                          value={workbook.sim2.crisisResponse}
                          onChange={(e) => saveWorkbookAnswers({
                            sim2: { ...workbook.sim2, crisisResponse: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">B. Revised Post-Crisis Budget Plan</label>
                        <textarea
                          placeholder="How must you alter your allocations next month to pay back debt or build reserves?"
                          rows={3}
                          value={workbook.sim2.revisedBudget}
                          onChange={(e) => saveWorkbookAnswers({
                            sim2: { ...workbook.sim2, revisedBudget: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">C. Financial Recovery Plan</label>
                        <textarea
                          placeholder="What long-term changes will you enforce to establish adequate protections against recurring lifecycle shocks?"
                          rows={3}
                          value={workbook.sim2.recoveryPlan}
                          onChange={(e) => saveWorkbookAnswers({
                            sim2: { ...workbook.sim2, recoveryPlan: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-5 space-y-4">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-[#865E12] font-bold">2. Structured Reflections answers</h4>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What risk did your team completely overlook in Simulation 1?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim2.rOverlooked}
                            onChange={(e) => saveWorkbookAnswers({
                              sim2: { ...workbook.sim2, rOverlooked: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">How did your team adapt to the immediate stress?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim2.rAdapt}
                            onChange={(e) => saveWorkbookAnswers({
                              sim2: { ...workbook.sim2, rAdapt: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-amber-50/50 border border-amber-200/50 p-5 h-fit space-y-4 rounded-none">
                    <span className="text-[9px] uppercase tracking-wider text-amber-800 font-mono block">CRISIS ADVISORY REPORT</span>
                    <h5 className="font-serif text-xs font-extrabold text-brand-navy">Safety Check: Appendix Emergency</h5>
                    
                    <div className="p-3.5 bg-white border border-amber-100 rounded-none text-[11px] leading-relaxed text-gray-600">
                      <strong>Crisis Status:</strong> {activeTeam.crisisHandled ? (
                        <span className="text-emerald-800 font-bold">✓ HANDLED CLEANLY</span>
                      ) : (
                        <span className="text-red-800 font-bold">⚠️ LOAN TRIGGERED (24% Dynamic Interest)</span>
                      )}
                      <p className="mt-2 text-xs">
                        {activeTeam.crisisHandled 
                          ? `With an Emergency Allocation of ₹${activeTeam.allocation.emergency}, the team absorbed the medical shock perfectly.` 
                          : `With only ₹${activeTeam.allocation.emergency} allocated to emergencies, the team took a hard financial shock.`}
                      </p>
                    </div>

                    <button
                      onClick={() => saveWorkbookAnswers({})}
                      className="w-full py-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] text-[9px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Recovery Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 3 Workbook Page Entry */}
            {activeWorkbookPage === 3 && (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A58039]">SIMULATION WORKBOOK PAGE 03</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">SCAM DETECTION LAB WORKBOOK</h3>
                  <p className="text-xs text-gray-500 mt-1">Dissecting predatory Ponzi networks, guaranteed high yield baits, and agricultural traps.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-5">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold">1. Scam Evaluation & Risk Assessments</h4>
                    
                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">A. Scam Evaluation Sheet</label>
                        <textarea
                          placeholder="Detail your analyses of the three scams: ArbitrageAlgo VIP, Global Agri-Wealth Trust, and LuxReself. Why did you decide to report or decline?"
                          rows={3}
                          value={workbook.sim3.scamEval}
                          onChange={(e) => saveWorkbookAnswers({
                            sim3: { ...workbook.sim3, scamEval: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      {/* Interactive Red Flag checklist */}
                      <div className="space-y-2 bg-[#F7F7F5] p-4 border border-[#E5E5E0]">
                        <span className="text-[9px] uppercase font-mono font-bold text-[#A58039] block">Common Red Flags Identified:</span>
                        {[
                          'Guaranteed high short-term returns (e.g. 2% daily or 24% fixed annual returns)',
                          'Pyramid-style recruitment commission links with zero transparent audits',
                          'Absurdly high wages for simple liking or rating electronic links',
                          'Anonymity or lack of license paperwork registered with SEBI or RBI regulators'
                        ].map((flag) => {
                          const isChecked = workbook.sim3.redFlags?.includes(flag);
                          return (
                            <label key={flag} className="flex items-start gap-2 text-xs text-gray-650 cursor-pointer select-none">
                              <input 
                                type="checkbox" 
                                checked={isChecked}
                                onChange={() => {
                                  let currentFlags = workbook.sim3.redFlags || [];
                                  if (isChecked) {
                                    currentFlags = currentFlags.filter(f => f !== flag);
                                  } else {
                                    currentFlags = [...currentFlags, flag];
                                  }
                                  saveWorkbookAnswers({
                                    sim3: { ...workbook.sim3, redFlags: currentFlags }
                                  });
                                }}
                                className="mt-0.5 h-3.5 w-3.5 accent-[#1A1A1A] cursor-pointer"
                              />
                              <span className={isChecked ? "font-semibold text-brand-navy" : "text-gray-500 font-light"}>{flag}</span>
                            </label>
                          );
                        })}
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">B. Risk Assessment Notes</label>
                        <textarea
                          placeholder="Draft a set of operational due diligence rules to verify investment opportunities in the future..."
                          rows={3}
                          value={workbook.sim3.riskNotes}
                          onChange={(e) => saveWorkbookAnswers({
                            sim3: { ...workbook.sim3, riskNotes: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-5 space-y-4">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-[#865E12] font-bold">2. Structured Reflections answers</h4>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Which structural warning signs did you immediately identify?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim3.rIdentify}
                            onChange={(e) => saveWorkbookAnswers({
                              sim3: { ...workbook.sim3, rIdentify: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Which warning signs did you miss or struggle to evaluate first?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim3.rMiss}
                            onChange={(e) => saveWorkbookAnswers({
                              sim3: { ...workbook.sim3, rMiss: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-amber-50/20 border border-amber-200/50 p-5 h-fit space-y-4 rounded-none">
                    <span className="text-[9px] uppercase tracking-wider text-[#C5A059] font-mono block">DUE DILIGENCE MEMO</span>
                    <h5 className="font-serif text-xs font-bold text-brand-navy">Cohort Compliance Metrics</h5>
                    
                    <div className="p-3.5 bg-white border border-gray-200 text-xs leading-normal font-light">
                      <strong className="text-[#1A1A1A] uppercase text-[9px] font-mono block mb-1">SEBI ADVISER DIRECTIVES:</strong>
                      Unregulated fractional ownership, MLM recruitment incentives, and guaranteed cash pools constitute institutional frauds. Verified companies never issue fixed returns guarantees.
                    </div>

                    <button
                      onClick={() => saveWorkbookAnswers({})}
                      className="w-full py-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] text-[9px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Scam Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 4 Workbook Page Entry */}
            {activeWorkbookPage === 4 && (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A58039]">SIMULATION WORKBOOK PAGE 04</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">WEALTH CREATION LAB</h3>
                  <p className="text-xs text-gray-500 mt-1">Strategic allocation of the ₹10 Lakh pooled capital across insurance, gold, indexing, and equities.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-5">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold">1. Portfolio Diversification Worksheet</h4>
                    
                    <div className="space-y-4 text-xs">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">A. ₹10 Lakh Allocation Sheet Analysis</label>
                        <textarea
                          placeholder="Support your asset division structure. Why did your team value defensive gold and term insurance versus index mutual funds?"
                          rows={3}
                          value={workbook.sim4.allocationNotes}
                          onChange={(e) => saveWorkbookAnswers({
                            sim4: { ...workbook.sim4, allocationNotes: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">B. Diversification Analysis Notes</label>
                        <textarea
                          placeholder="Analyze how protective buffers (insurance coverage and gold shelters) safeguard the overall basis when high-volatility stock markets collapse."
                          rows={3}
                          value={workbook.sim4.diversificationAnalysis}
                          onChange={(e) => saveWorkbookAnswers({
                            sim4: { ...workbook.sim4, diversificationAnalysis: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">C. Systemic Risk Assessment Notes</label>
                        <textarea
                          placeholder="What potential macroeconomic shocks (regulatory shutdowns, high interest cycles, inflation) could destabilize your asset pool?"
                          rows={3}
                          value={workbook.sim4.riskNotes}
                          onChange={(e) => saveWorkbookAnswers({
                            sim4: { ...workbook.sim4, riskNotes: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-5 space-y-4">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-[#865E12] font-bold">2. Structured Reflections answers</h4>
                      
                      <div className="space-y-4 text-xs font-sans">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Why did you choose this exact diversification ratio?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim4.rChoice}
                            onChange={(e) => saveWorkbookAnswers({
                              sim4: { ...workbook.sim4, rChoice: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What could go wrong with your chosen allocations if inflation spikes?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim4.rWrong}
                            onChange={(e) => saveWorkbookAnswers({
                              sim4: { ...workbook.sim4, rWrong: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-[#F7F7F5] border border-[#E5E5E0] p-5 h-fit space-y-4 rounded-none font-mono text-xs">
                    <span className="text-[9px] uppercase tracking-wider text-gray-400 block">WEALTH ALLOCATION PORTFOLIO</span>
                    <h5 className="font-serif text-xs font-bold text-brand-navy font-sans">¥10L Capital Allocations</h5>
                    
                    <div className="space-y-2 border-t border-gray-200 pt-3">
                      <div className="flex justify-between">
                        <span>Emergency Reserves:</span>
                        <span className="font-bold">₹{activeTeam.wealthAllocation.emergencyFund.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Term health insurance:</span>
                        <span className="font-bold">₹{activeTeam.wealthAllocation.insurance.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Sovereign Gold reserves:</span>
                        <span className="font-bold">₹{activeTeam.wealthAllocation.gold.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Index Mutual Funds:</span>
                        <span className="font-bold">₹{activeTeam.wealthAllocation.mutualFunds.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>High risk stocks:</span>
                        <span className="font-bold text-[#A58039]">₹{activeTeam.wealthAllocation.stocks.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between border-t border-gray-200 pt-2 font-bold font-sans">
                        <span>TOTAL CAPITALIZED:</span>
                        <span>₹{(
                          Number(activeTeam.wealthAllocation.emergencyFund) +
                          Number(activeTeam.wealthAllocation.insurance) +
                          Number(activeTeam.wealthAllocation.gold) +
                          Number(activeTeam.wealthAllocation.mutualFunds) +
                          Number(activeTeam.wealthAllocation.stocks)
                        ).toLocaleString()}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => saveWorkbookAnswers({})}
                      className="w-full py-2.5 bg-[#1A1A1A] text-white hover:bg-[#333] text-[9px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                    >
                      <Save className="w-3.5 h-3.5" /> Save Wealth Answers
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Simulation 5 Workbook Page Entry */}
            {activeWorkbookPage === 5 && (
              <div className="space-y-6">
                <div className="border-b border-gray-100 pb-4">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-[#A58039]">SIMULATION WORKBOOK PAGE 05</span>
                  <h3 className="font-serif text-2xl font-bold text-brand-navy">YOUNG INVESTOR CHALLENGE</h3>
                  <p className="text-xs text-gray-500 mt-1">Deep company assessments, investment decisions (Invest/Hold/Avoid), and oral defense sheets.</p>
                </div>

                <div className="grid md:grid-cols-12 gap-8">
                  <div className="md:col-span-8 space-y-5">
                    <h4 className="font-serif text-xs uppercase tracking-widest text-brand-navy font-bold">1. Corporate Due Dilligence Worksheet</h4>
                    
                    <div className="space-y-4 text-xs font-sans">
                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">A. Stage-by-Stage Company Analysis Notes</label>
                        <textarea
                          placeholder="Synthesize your research across the six mandatory stages: Business Model, Revenue growth, profitability trend, debt health, competitive moat, and management parameters."
                          rows={3}
                          value={workbook.sim5.companyAnalysisNotes}
                          onChange={(e) => saveWorkbookAnswers({
                            sim5: { ...workbook.sim5, companyAnalysisNotes: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">B. Stance Reasoning Worksheet</label>
                        <textarea
                          placeholder="State and defend your Invest, Hold, or Avoid resolutions for the analyzed corporations (EcoGrid, KwikHeal, etc.). What balance-sheet evidence supported your stances?"
                          rows={3}
                          value={workbook.sim5.investmentReasoning}
                          onChange={(e) => saveWorkbookAnswers({
                            sim5: { ...workbook.sim5, investmentReasoning: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-brand-navy mb-1.5">C. Portfolio Boardroom Defense Notes</label>
                        <textarea
                          placeholder="Describe your tactical stance during the live Presentation Defense. What objections arose, and how did your Risk and Strategy Leads answer?"
                          rows={3}
                          value={workbook.sim5.portfolioDefenseNotes}
                          onChange={(e) => saveWorkbookAnswers({
                            sim5: { ...workbook.sim5, portfolioDefenseNotes: e.target.value }
                          })}
                          className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                        />
                      </div>
                    </div>

                    <div className="border-t border-gray-150 pt-5 space-y-4">
                      <h4 className="font-serif text-xs uppercase tracking-widest text-[#865E12] font-bold">2. Structured Reflections answers</h4>
                      
                      <div className="space-y-4 text-xs">
                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Why did you choose to invest in specific companies?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim5.rInvest}
                            onChange={(e) => saveWorkbookAnswers({
                              sim5: { ...workbook.sim5, rInvest: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">Why did your team decide to avoid certain high-profile startups?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim5.rAvoid}
                            onChange={(e) => saveWorkbookAnswers({
                              sim5: { ...workbook.sim5, rAvoid: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-gray-700 mb-1">What piece of information or ledger metric mattered most during modeling?</label>
                          <textarea
                            placeholder="Type team reflection answer here..."
                            rows={2}
                            value={workbook.sim5.rMatter}
                            onChange={(e) => saveWorkbookAnswers({
                              sim5: { ...workbook.sim5, rMatter: e.target.value }
                            })}
                            className="w-full bg-[#F7F7F5] border border-[#E5E5E0] focus:border-brand-navy rounded-none p-3 text-xs focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="md:col-span-4 bg-[#1A1A1A] text-[#FCFCFB] p-5 h-fit space-y-4 rounded-none font-mono text-xs">
                    <span className="text-[9px] uppercase tracking-wider text-[#C5A059] block">BOARDROOM LOCK INDEX</span>
                    <h5 className="font-serif text-xs font-bold text-white font-sans">Business Resolutions</h5>
                    
                    <div className="space-y-2 border-t border-gray-700 pt-3">
                      {Object.keys(activeTeam.businessEvaluations).length > 0 ? (
                        Object.entries(activeTeam.businessEvaluations).map(([bizId, evalObj]) => (
                          <div key={bizId} className="flex justify-between border-b border-gray-800 pb-1.5 last:border-0 last:pb-0">
                            <span className="uppercase text-[9px] font-mono text-gray-300">{bizId}:</span>
                            <span className={`font-bold uppercase text-[9px] px-1.5 py-0.5 rounded-none
                              ${evalObj.decision === 'Invest' && 'bg-emerald-950 text-emerald-400'}
                              ${evalObj.decision === 'Hold' && 'bg-amber-950 text-amber-400'}
                              ${evalObj.decision === 'Avoid' && 'bg-rose-950 text-rose-400'}
                            `}>{evalObj.decision}</span>
                          </div>
                        ))
                      ) : (
                        <div className="p-3 text-[10px] text-gray-400 leading-normal font-sans italic">
                          No corporate evaluations registered yet in Simulation 05 workspace.
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => saveWorkbookAnswers({})}
                      className="w-full py-2.5 bg-white text-black hover:bg-gray-100 text-[9px] font-mono uppercase tracking-widest font-bold text-center flex items-center justify-center gap-2 cursor-pointer border-none"
                    >
                      <Save className="w-3.5 h-3.5 text-black" /> Save Corporate Answers
                    </button>
                  </div>
                </div>
              </div>
            )}
            </fieldset>

            {/* Dynamic reflection intelligence and bias auditor */}
            <ReflectionIntelligenceConsole
              student={loggedStudent}
              phaseKey={`sim${activeWorkbookPage}`}
              workbookAnswers={workbook}
              onAddBiasObservation={(cognitive, bias) => {
                const teamMemory = activeTeam.memory || AIMemoryService.createDefaultMemory();
                AIMemoryService.addObservation(teamMemory, {
                  phase: activeWorkbookPage,
                  characterId: {
                    1: "Sengupta",
                    2: "Roy",
                    3: "Mehta",
                    4: "Rastogi",
                    5: "Sen"
                  }[activeWorkbookPage] || "Auditor",
                  studentInput: "Cohort Performance Reflection Analysis",
                  aiResponse: `Extracted cognitive behavior archetype: ${cognitive}. Specific risk profile diagnosed: ${bias}`,
                  insight: `Cognitive pattern ${cognitive} detected relative to ${bias}`,
                  impacts: {
                    leadership: 2,
                    riskSafeguarding: activeWorkbookPage === 3 ? 3 : 1,
                    communication: 1,
                    adaptability: 2,
                    collaboration: 1
                  },
                  patternDetected: cognitive
                });
                
                onUpdateTeam({
                  ...activeTeam,
                  memory: teamMemory
                });
              }}
            />
          </div>
        </div>
      )}

      {/* ================= COHORT COLLABORATION CENTER DASHBOARD ================= */}
      {activeTab === 'collaboration' && (
        <div className="max-w-5xl mx-auto space-y-6 animate-fade-in" id="collaboration-dashboard">
          {/* Classroom collaboration alert banner */}
          <div className="bg-[#1A1A1A] text-white p-6 border-b-2 border-[#C5A059] flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Users className="w-4 h-4 text-[#C5A059] animate-pulse" />
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#C5A059] font-mono">REYOU EDUCATION INSTITUTIONAL NETWORK</span>
              </div>
              <h2 className="font-serif text-lg font-bold">Group Workspace &amp; Decision Lounge</h2>
              <p className="text-gray-400 text-xs mt-0.5 font-light">
                Facilitate peer debates, share strategic notes, align simulation budgets, and record collective voting consensus on this panel.
              </p>
            </div>
            <div className="bg-[#333333] border border-[#C5A059]/40 px-3.5 py-2 font-mono text-[10px] text-right">
              <span className="block text-gray-400 text-[8px] uppercase font-bold">ACTIVE WORK GROUP</span>
              <span className="font-bold text-white uppercase tracking-wider">{activeTeam.name}</span>
            </div>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            {/* Left Column: Debate Center & Voting Console (7/12) */}
            <div className="lg:col-span-7 space-y-6">
              {/* 1. Theme Navigation tabs */}
              <div className="designer-tabs-container" role="tablist" aria-label="Collaboration Theme Tabs">
                {[
                  { id: 's1-budget', label: 'I: Budget', tooltip: 'Salary Allocations' },
                  { id: 's2-crisis', label: 'II: Crisis', tooltip: 'Medical Copay Rescue' },
                  { id: 's3-security', label: 'III: Security', tooltip: 'Scam Assessment' },
                  { id: 's4-strategy', label: 'IV: Growth', tooltip: 'Wealth Construction' },
                  { id: 's5-defense', label: 'V: Defense', tooltip: 'Valuation Audit' }
                ].map((tp, index) => (
                  <button
                     key={tp.id}
                     id={`btn-collab-tab-${tp.id}`}
                     type="button"
                     onClick={() => setCollabActiveTopic(tp.id as any)}
                     onKeyDown={(e) => {
                       const topics = ['s1-budget', 's2-crisis', 's3-security', 's4-strategy', 's5-defense'];
                       if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
                         e.preventDefault();
                         const nextIndex = (index + 1) % topics.length;
                         document.getElementById(`btn-collab-tab-${topics[nextIndex]}`)?.focus();
                       } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
                         e.preventDefault();
                         const prevIndex = (index - 1 + topics.length) % topics.length;
                         document.getElementById(`btn-collab-tab-${topics[prevIndex]}`)?.focus();
                       } else if (e.key === 'Home') {
                         e.preventDefault();
                         document.getElementById(`btn-collab-tab-${topics[0]}`)?.focus();
                       } else if (e.key === 'End') {
                         e.preventDefault();
                         document.getElementById(`btn-collab-tab-${topics[topics.length - 1]}`)?.focus();
                       } else if (e.key === 'Enter' || e.key === ' ') {
                         e.preventDefault();
                         setCollabActiveTopic(topics[index] as any);
                       }
                     }}
                     role="tab"
                     aria-selected={collabActiveTopic === tp.id ? "true" : "false"}
                     tabIndex={collabActiveTopic === tp.id ? 0 : -1}
                     className={`designer-tab-button flex-1 text-center ${collabActiveTopic === tp.id ? 'active' : ''}`}
                     title={tp.tooltip}
                  >
                    {tp.label}
                  </button>
                ))}
              </div>

              {/* Active Topic Card */}
              {(() => {
                // Active topic definitions
                const topics = {
                  's1-budget': {
                    title: 'Session I Agenda: Graduate Wage & Safety Reserves Alignment',
                    prompt: 'Formulate an allocation ledger split out of our gross ₹55,000 monthly take-home. Rent demands a minimum budget of ₹10,000, food ₹5,000, and transport ₹2,000. Balance needs vs. wants to shield our group from risk.',
                    choices: [
                      { key: 'A', title: 'Option A: Balanced 50/30/20 Alignment', text: '50% Needs, 30% Wants, 20% Savings. Distribute ₹11,000 into Bank Deposits and Emergency Buffers to secure early asset compound growth.' },
                      { key: 'B', title: 'Option B: Defensive Safeguard Focus', text: 'Buffer maximum possible liquidity to the Emergency Buffer (₹15,005+), squeezing Entertainment (Wants) to less than 10%.' },
                      { key: 'C', title: 'Option C: Growth Capital Aggressiveness', text: 'Trim Variable Needs of family support to focus exclusively on diversified Mutual Funds, tolerating higher immediate volatility.' }
                    ],
                    defaultPeerDebate: [
                      { sender: 'Aarav Mehta', role: 'Strategy Lead', text: 'We should keep Lifestyle / entertainment extremely low (under ₹3,000) so we can allocate more towards long-term mutual investments to build compound growth early!' },
                      { sender: 'Diya Sen', role: 'Risk Lead', text: 'I object! If we don\'t build at least the ₹5,000 benchmark emergency cash buffer, any critical appendicitis medical fee or transit shock will force us into debt traps.' }
                    ]
                  },
                  's2-crisis': {
                    title: 'Session II Agenda: Appendix Copay Emergency SOP Integration',
                    prompt: 'Our Lead Architect suffered acute appendicitis. Our Emergency reserve choice must clear the ₹15,005 invoice medical fee. Formulate the rebalancing plan.',
                    choices: [
                      { key: 'A', title: 'Option A: Complete Reserve Liquidation', text: 'Settle the entire ₹15,000 medical copay using our defensive cash reserves, reducing emergency buffers to zero.' },
                      { key: 'B', title: 'Option B: Balanced Squeeze & Reallocation', text: 'Reallocate 50% from discretionary Entertainment and hometown remittances, saving half our emergency reserves.' },
                      { key: 'C', title: 'Option C: Peer Emergency Credit Pool', text: 'Establish peer interest-free micro-loans across the cohort, amortized over 3 consecutive salary cycles.' }
                    ],
                    defaultPeerDebate: [
                      { sender: 'Diya Sen', role: 'Risk Lead', text: 'Our emergency buffer saved us from taking high-interest loans. We should liquidize it to settle the appendicitis copay immediately, but we must have a strict plan of re-funding it next month.' },
                      { sender: 'Meera Nair', role: 'Communication Lead', text: 'If we completely exhaust our cash reserve, what happens if another group member falls sick? We should combine a temporary cut in entertainment with reserves usage.' }
                    ]
                  },
                  's3-security': {
                    title: 'Session III Agenda: ArbitrageAlgo Ponzi Risk Audit',
                    prompt: 'Audit the unregistered high-yield VIP investment proposing 8.5% guaranteed compounding returns. Validate compliance before investing.',
                    choices: [
                      { key: 'A', title: 'Option A: Total Rejection & SEBI File', text: 'Refuse participation and file an immediate regulatory complaint. Ponzi schemes operate on recruitment, not genuine asset appreciation.' },
                      { key: 'B', title: 'Option B: Small Discretionary Arbitrage Test', text: 'Invest a small ₹2,000 sandbox test allocation to explore daily yield liquidity triggers, shielding the main principal.' },
                      { key: 'C', title: 'Option C: Ignore & Decline Privately', text: 'Simply bypass the invitation without reporting, focusing internal allocations strictly on compliant mutual funds.' }
                    ],
                    defaultPeerDebate: [
                      { sender: 'Ishaan Patel', role: 'Team Lead', text: 'Guaranteed 8.5% daily growth is mathematically impossible in legal markets. This is clearly a pyramid recruitment loop. We should reject completely.' },
                      { sender: 'Diya Sen', role: 'Risk Lead', text: 'Fully agree. Taking any "test arbitrage" exposes our credentials and wallets. We must record a clean, compliant rejection and report to SEBI.' }
                    ]
                  },
                  's4-strategy': {
                    title: 'Session IV Agenda: ₹10 Lakh Portfolio Optimization Strategy',
                    prompt: 'Allocate our collective ₹1,000,000 wealth fund across protective insurance, mutual funds, gold hedge, and equity markets to maximize compound interest indices.',
                    choices: [
                      { key: 'A', title: 'Option A: Conservative Stability Guard', text: '50% Bank debt & Insurance, 25% Gold, 25% low-volatility Debt Funds relative to equity.' },
                      { key: 'B', title: 'Option B: Dynamic Growth Allocation', text: '20% Insurance, 40% Broad Market Mutual funds, 25% blue-chip equities, 15% physical gold.' },
                      { key: 'C', title: 'Option C: Bold Alpha Market Growth', text: '10% Insurance, 60% equities, 30% small-cap mutual funds, prioritizing complete expansion over physical gold safety.' }
                    ],
                    defaultPeerDebate: [
                      { sender: 'Aarav Mehta', role: 'Strategy Lead', text: 'A ₹10 Lakh resource base allows us to take moderate broad-market equity risks. I propose Option B: Dynamic Growth with 40% mutual funds!' },
                      { sender: 'Diya Sen', role: 'Risk Lead', text: 'Moderate equity is fine, but ignoring health insurance leaves us exposed. We must allocate at least ₹120,000 to premium cover before purchasing index units.' }
                    ]
                  },
                  's5-defense': {
                    title: 'Session V Agenda: Founder Equity Dilution Defensive SOP',
                    prompt: 'With incoming capital offerings diluting local equity by 45%, defend operational control and retain balanced board seat veto safeguards.',
                    choices: [
                      { key: 'A', title: 'Option A: Protective Anti-dilution Clauses', text: 'Formulate a strict corporate charter requiring supermajority voting controls (75%) for all future asset restructures.' },
                      { key: 'B', title: 'Option B: Valuation Multiple Defense', text: 'Leverage our low-debt capital balance to demand a 20% valuation premium, minimizing the actual equity dilution percentage.' },
                      { key: 'C', title: 'Option C: Venture Debt Alternative', text: 'Bypass the equity venture dilution completely by raising secure corporate debentures, paid out of monthly revenues.' }
                    ],
                    defaultPeerDebate: [
                      { sender: 'Ishaan Patel', role: 'Team Lead', text: 'Accepting 45% dilution changes our cohort control structures completely. We must negotiate a supermajority veto clause to protect our cultural goals.' },
                      { sender: 'Aarav Mehta', role: 'Strategy Lead', text: 'Or we can present a bulletproof valuation defense demonstrating that our lean overhead structure deserves a much higher pricing tier.' }
                    ]
                  }
                };

                const currentTopic = topics[collabActiveTopic];

                // Handle Chat submission
                const commitChatMessage = () => {
                  if (!collabChatInput.trim()) return;
                  
                  const newMsg = {
                    id: Math.random().toString(),
                    senderId: loggedStudent?.rollNumber || 'student-id',
                    senderName: loggedStudent?.name || 'Logged Scholar',
                    role: loggedStudent?.role || 'Reflection Lead' as StudentRole,
                    text: collabChatInput,
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                  };
                  
                  const updatedLog = [
                    ...(activeTeam.communicationLog || []),
                    newMsg
                  ];

                  onUpdateTeam({
                    ...activeTeam,
                    communicationLog: updatedLog
                  });
                  setCollabChatInput('');

                  // Simulate a peer typing in feedback after delay
                  setTimeout(() => {
                    const availablePeers = activeTeam.students.filter(s => s.rollNumber !== loggedStudent?.rollNumber);
                    if (availablePeers.length > 0) {
                      const chosenPeer = availablePeers[Math.floor(Math.random() * availablePeers.length)];
                      
                      const replies = [
                        "That lines up with our risk assessments. Let's make sure our Ledger values balance.",
                        "I feel we need a higher safety margin here. Diya, do you agree with this?",
                        "Logical reasoning. Let's cast our votes on the consensus board below so we can lock it.",
                        "I've updated our strategic notes file to capture this exact perspective."
                      ];

                      const replyMsg = {
                        id: Math.random().toString(),
                        senderId: chosenPeer.rollNumber,
                        senderName: chosenPeer.name,
                        role: chosenPeer.role,
                        text: replies[Math.floor(Math.random() * replies.length)],
                        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                      };

                      onUpdateTeam({
                        ...activeTeam,
                        communicationLog: [...updatedLog, replyMsg]
                      });
                    }
                  }, 1205);
                };

                // Simulate typing out whole debate
                const triggerRosterDebate = () => {
                  let updatedLog = [...(activeTeam.communicationLog || [])];
                  
                  currentTopic.defaultPeerDebate.forEach((d, idx) => {
                    const mathRandId = Math.random().toString();
                    const existingPeer = activeTeam.students.find(s => s.role === d.role);
                    
                    updatedLog.push({
                      id: mathRandId + '-' + idx,
                      senderId: existingPeer?.rollNumber || `peer-${idx}`,
                      senderName: existingPeer?.name || d.sender,
                      role: d.role as StudentRole,
                      text: d.text,
                      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                    });
                  });

                  onUpdateTeam({
                    ...activeTeam,
                    communicationLog: updatedLog
                  });
                };

                // Cast Vote
                const castVote = (choiceKey: 'A' | 'B' | 'C') => {
                  setStudentVoteChoices({
                    ...studentVoteChoices,
                    [collabActiveTopic]: choiceKey
                  });
                  
                  const updatedDecisions = {
                    ...(activeTeam.collectiveDecisions || {}),
                    [collabActiveTopic]: {
                      decisionKey: collabActiveTopic,
                      title: currentTopic.title,
                      finalChoice: choiceKey,
                      votes: {
                        ...(activeTeam.collectiveDecisions?.[collabActiveTopic]?.votes || {}),
                        [loggedStudent?.rollNumber || 'logged-scholar']: choiceKey
                      },
                      status: 'Open' as 'Open' | 'Resolved'
                    }
                  };

                  onUpdateTeam({
                    ...activeTeam,
                    collectiveDecisions: updatedDecisions as any
                  });
                };

                // Generate Remaining Votes
                const triggerRoleVotes = () => {
                  const peers = activeTeam.students.filter(s => s.rollNumber !== loggedStudent?.rollNumber);
                  let currentVoters = { ...(activeTeam.collectiveDecisions?.[collabActiveTopic]?.votes || {}) };

                  peers.forEach(p => {
                    let choice: 'A' | 'B' | 'C' = 'A';
                    if (p.role === 'Risk Lead') choice = 'B';
                    else if (p.role === 'Strategy Lead') choice = 'C';
                    else choice = Math.random() > 0.5 ? 'A' : 'B';
                    
                    currentVoters[p.rollNumber] = choice;
                  });

                  let counts = { A: 0, B: 0, C: 0 };
                  Object.values(currentVoters).forEach((v: any) => {
                    if (counts[v as 'A' | 'B' | 'C'] !== undefined) {
                      counts[v as 'A' | 'B' | 'C']++;
                    }
                  });

                  let finalConsensusChoice: 'A' | 'B' | 'C' = 'A';
                  if (counts.B > counts.A && counts.B > counts.C) finalConsensusChoice = 'B';
                  if (counts.C > counts.A && counts.C > counts.B) finalConsensusChoice = 'C';

                  const updatedDecisions = {
                    ...(activeTeam.collectiveDecisions || {}),
                    [collabActiveTopic]: {
                      decisionKey: collabActiveTopic,
                      title: currentTopic.title,
                      finalChoice: finalConsensusChoice,
                      votes: currentVoters,
                      status: 'Resolved' as 'Open' | 'Resolved'
                    }
                  };

                  onUpdateTeam({
                    ...activeTeam,
                    collectiveDecisions: updatedDecisions as any
                  });
                };

                const chatMessages = activeTeam.communicationLog || [];

                const rawVotes = activeTeam.collectiveDecisions?.[collabActiveTopic]?.votes || {};
                const votesArray = Object.values(rawVotes);
                const totalVotes = votesArray.length;
                const choiceACount = votesArray.filter(v => v === 'A').length;
                const choiceBCount = votesArray.filter(v => v === 'B').length;
                const choiceCCount = votesArray.filter(v => v === 'C').length;

                const percA = totalVotes > 0 ? Math.round((choiceACount / totalVotes) * 100) : 0;
                const percB = totalVotes > 0 ? Math.round((choiceBCount / totalVotes) * 100) : 0;
                const percC = totalVotes > 0 ? Math.round((choiceCCount / totalVotes) * 100) : 0;
                const consensusStatus = activeTeam.collectiveDecisions?.[collabActiveTopic]?.status || 'Open';
                const finalWinningChoice = activeTeam.collectiveDecisions?.[collabActiveTopic]?.finalChoice || 'Awaiting';

                return (
                  <div className="space-y-6">
                    {/* Agenda prompt details */}
                    <div className="bg-[#FCFCFA] border border-[#E5E5E0] p-5 space-y-3">
                      <h4 className="font-serif text-sm font-bold text-brand-navy">{currentTopic.title}</h4>
                      <p className="text-xs text-gray-550 leading-relaxed font-light">{currentTopic.prompt}</p>
                      <div className="pt-2 border-t border-gray-150 flex items-center gap-3">
                        <button
                          type="button"
                          onClick={triggerRosterDebate}
                          className="px-3 py-1.5 bg-white border border-[#C5A059] hover:bg-gray-50 text-brand-navy font-mono text-[9px] uppercase font-bold cursor-pointer"
                        >
                          ✨ Import Peer Analysis Arguments
                        </button>
                        <span className="text-[9px] text-gray-400 font-mono">Loads roleplay dialogue from other team members</span>
                      </div>
                    </div>

                    {/* Dynamic Chat stream */}
                    <div className="bg-white border border-[#E5E5E0] p-4 space-y-4">
                      <span className="text-[9px] uppercase font-bold tracking-widest text-[#A58039] font-mono block">STRATEGIC DIALOGUE CHAT BOARD</span>
                      
                      <div className="h-64 overflow-y-auto border border-gray-100 bg-[#FCFCFB] p-4 space-y-3" id="chat-messages-container">
                        {chatMessages.length === 0 ? (
                          <div className="flex flex-col items-center justify-center h-full text-center p-6 space-y-2">
                            <MessageSquare className="w-8 h-8 text-gray-300" />
                            <p className="text-[10px] text-gray-400 font-mono">Dialogue log empty. Click "Import Peer Analysis" or type below to initiate debate.</p>
                          </div>
                        ) : (
                          chatMessages.map((msg, idx) => {
                            const isLoggedUser = msg.senderId === loggedStudent?.rollNumber;
                            return (
                              <div key={msg.id || idx} className={`flex flex-col max-w-[85%] rounded-none text-xs p-3 leading-relaxed whitespace-pre-wrap
                                ${isLoggedUser 
                                  ? 'ml-auto bg-[#1C1C1C] text-white border-l-2 border-[#C5A059]' 
                                  : 'bg-white border border-gray-205 text-gray-800'
                                }
                              `}>
                                <div className="flex justify-between items-center gap-6 border-b border-gray-200/20 pb-1 mb-1 font-mono text-[9px]">
                                  <span className={isLoggedUser ? 'text-[#C5A059] font-bold' : 'text-brand-navy font-bold'}>
                                    {msg.senderName} ({msg.role})
                                  </span>
                                  <span className="text-gray-400">{msg.timestamp}</span>
                                </div>
                                <p className="font-light">{msg.text}</p>
                              </div>
                            );
                          })
                        )}
                      </div>

                      {/* Chat actions */}
                      <div className="flex gap-2">
                        <input
                          type="text"
                          placeholder={`Commit assessment to team log as ${loggedStudent?.role || 'Reflection Lead'}...`}
                          value={collabChatInput}
                          onChange={(e) => setCollabChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && commitChatMessage()}
                          className="flex-1 bg-[#FCFCFB] border border-[#E5E5E0] p-3 text-xs focus:ring-1 focus:outline-none focus:border-brand-navy rounded-none font-mono"
                        />
                        <button
                          type="button"
                          onClick={commitChatMessage}
                          className="px-5 bg-brand-navy hover:bg-slate-850 text-white flex items-center justify-center font-bold uppercase text-[10px] tracking-wider rounded-none cursor-pointer border-none"
                        >
                          <Send className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                    </div>

                    {/* Interactive Decisions and Voting panel */}
                    <div className="bg-[#FCFCFA] border border-[#E5E5E0] p-5 space-y-4">
                      <div className="flex justify-between items-center border-b border-gray-150 pb-2">
                        <div className="space-y-0.5">
                          <span className="text-[8px] font-mono font-bold text-[#A58039] uppercase tracking-widest block">Consensus Board</span>
                          <h5 className="font-serif text-xs font-bold text-brand-navy">Lock Group Voting Alignment</h5>
                        </div>
                        <div className="flex items-center gap-1.5 font-mono text-[9px]">
                          <span className="text-gray-400">STATUS:</span>
                          <span className={`px-2 py-0.5 uppercase font-bold text-[9px]
                            ${consensusStatus === 'Resolved' ? 'bg-emerald-50 text-emerald-800 border border-emerald-300' : 'bg-amber-50 text-[#92400E] border border-amber-300 font-bold animate-pulse'}
                          `}>
                            {consensusStatus}
                          </span>
                        </div>
                      </div>

                      <p className="text-[10px] text-gray-400 font-light leading-relaxed">
                        Align on the strategical direction. Every registered team member can cast a choice card below.
                      </p>

                      {/* Voting choices */}
                      <div className="space-y-2.5">
                        {currentTopic.choices.map((choice) => {
                          const hasVotedThis = studentVoteChoices[collabActiveTopic] === choice.key;
                          return (
                            <button
                              key={choice.key}
                              type="button"
                              onClick={() => castVote(choice.key as any)}
                              className={`w-full text-left p-3.5 border transition-all rounded-none block cursor-pointer bg-white group
                                ${hasVotedThis 
                                  ? 'border-[#C5A059] bg-[#C5A059]/5 focus:ring-1 ring-[#C5A059]' 
                                  : 'border-gray-200 hover:border-gray-300'
                                }
                              `}
                            >
                              <div className="flex items-start gap-3">
                                <div className={`h-4.5 w-4.5 rounded-full border flex items-center justify-center text-[9px] font-bold shrink-0 mt-0.5
                                  ${hasVotedThis ? 'border-[#C5A059] bg-[#C5A059] text-white' : 'border-gray-300 text-gray-400 group-hover:border-gray-500'}
                                `}>
                                  {choice.key}
                                </div>
                                <div className="space-y-1">
                                  <h6 className={`text-[11px] font-bold ${hasVotedThis ? 'text-[#C5A059]' : 'text-gray-800'}`}>
                                    {choice.title}
                                  </h6>
                                  <p className="text-[10px] leading-relaxed text-gray-500 font-light">{choice.text}</p>
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* Automated Roster Voting Trigger buttons */}
                      <div className="pt-2 border-t border-gray-150 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <button
                          type="button"
                          onClick={triggerRoleVotes}
                          className="px-4 py-2 bg-[#1A1A1A] text-white hover:bg-slate-800 font-mono text-[9.5px] uppercase font-bold tracking-wider cursor-pointer border-none rounded-none text-center"
                        >
                          🗳️ Simulate Entire Cohort Votes
                        </button>
                        <span className="text-[9.5px] text-[#A58039] font-mono text-center sm:text-right block font-bold">
                          Consensus Winner: <strong className="uppercase font-black text-brand-navy">Option {finalWinningChoice}</strong> ({totalVotes} votes cast)
                        </span>
                      </div>

                      {/* Vote Distribution Percentages Indicators */}
                      {totalVotes > 0 && (
                        <div className="bg-white border border-gray-100 p-3 space-y-2 font-mono text-[9px]">
                          <span className="text-[8px] tracking-widest text-[#A58039] uppercase font-bold block">Vote Breakdown Shares</span>
                          
                          <div className="space-y-2">
                            <div>
                              <div className="flex justify-between text-gray-600 mb-0.5">
                                <span>Option A</span>
                                <span>{percA}% ({choiceACount} votes)</span>
                              </div>
                              <div className="w-full bg-gray-100 relative h-1.5 overflow-hidden">
                                <div style={{ width: `${percA}%` }} className="bg-emerald-600 absolute left-0 top-0 h-full transition-all duration-300" />
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-gray-600 mb-0.5">
                                <span>Option B</span>
                                <span>{percB}% ({choiceBCount} votes)</span>
                              </div>
                              <div className="w-full bg-gray-100 relative h-1.5 overflow-hidden">
                                <div style={{ width: `${percB}%` }} className="bg-amber-600 absolute left-0 top-0 h-full transition-all duration-300" />
                              </div>
                            </div>
                            <div>
                              <div className="flex justify-between text-gray-600 mb-0.5">
                                <span>Option C</span>
                                <span>{percC}% ({choiceCCount} votes)</span>
                              </div>
                              <div className="w-full bg-gray-100 relative h-1.5 overflow-hidden">
                                <div style={{ width: `${percC}%` }} className="bg-indigo-600 absolute left-0 top-0 h-full transition-all duration-300" />
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Right Column: Shared Team Notepad & Roster Guidance Sheets (5/12) */}
            <div className="lg:col-span-5 space-y-6">
              {/* Shared Team Notes */}
              <div className="bg-white border border-gray-200 p-5 space-y-4">
                <div className="border-b border-gray-100 pb-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[8px] font-mono text-[#A58039] tracking-widest uppercase font-bold block">Consolidated Strategy Notes</span>
                      <h5 className="font-serif text-xs font-black text-brand-navy flex items-center gap-1.5">
                        <FileText className="w-4 h-4 text-[#C5A059]" />
                        Cohort Shared Strategic Notepad
                      </h5>
                    </div>
                    <span className="text-[8px] bg-emerald-50 text-emerald-800 border border-emerald-300 px-1.5 py-0.5 font-mono font-bold uppercase tracking-wide">AUTO-SYNC ACTIVE</span>
                  </div>
                  <p className="text-[10px] text-gray-400 font-light mt-0.5">
                    Draft, map out, and consolidate your team's operational guidelines here. Updates are persisted permanently onto the group server files.
                  </p>
                </div>

                <div className="space-y-4">
                  <textarea
                    value={sharedNotesDraft}
                    onChange={(e) => setSharedNotesDraft(e.target.value)}
                    rows={12}
                    placeholder="Consolidate budget strategies, risk assessments, and defense outlines here..."
                    className="w-full bg-[#FCFCFB] border border-[#E5E5E0] focus:border-[#C5A059] focus:ring-0 focus:outline-none p-3 text-xs rounded-none font-mono font-light leading-relaxed resize-y"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setIsNotesSaving(true);
                      setTimeout(() => {
                        onUpdateTeam({
                          ...activeTeam,
                          sharedNotes: sharedNotesDraft
                        });
                        setIsNotesSaving(false);
                        alert('Strategic notepad files synchronized with cohort server successfully.');
                      }, 750);
                    }}
                    disabled={isNotesSaving}
                    className="w-full py-3 bg-[#1A1A1A] hover:bg-slate-800 text-white font-mono text-[10px] uppercase font-bold tracking-widest cursor-pointer rounded-none border-none transition-all flex items-center justify-center gap-1.5 disabled:opacity-50"
                  >
                    {isNotesSaving ? (
                      <>
                        <Sparkles className="w-4 h-4 text-[#C5A059] animate-spin" />
                        SYNCHRONIZING SECURE FILE SYSTEMS...
                      </>
                    ) : (
                      <>
                        <Save className="w-4 h-4 text-white" />
                        Sync Saved Strategic Notepad
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Team Peer Guidelines Sheet */}
              <div className="bg-[#FCFCFA] border border-gray-200 p-5 space-y-4">
                <div className="border-b border-gray-150 pb-2">
                  <span className="text-[8px] font-mono text-[#A58039] tracking-widest uppercase font-bold block">Operational Standards</span>
                  <h5 className="font-serif text-xs font-bold text-brand-navy">Active Role Tactical Duties Summary</h5>
                </div>

                <div className="space-y-3 text-xs text-gray-650">
                  {[
                    { role: 'Team Lead', duty: 'Align group consensus timelines, lead oral summaries, coordinate final presentations.' },
                    { role: 'Strategy Lead', duty: 'Formulate budget ratios under the 50/30/20 benchmark, optimize long-term asset structures.' },
                    { role: 'Risk Lead', duty: 'Evaluate scam flags, audit insurance overhead, defend emergency buffers against health crises.' },
                    { role: 'Communication Lead', duty: 'Articulate the cohort\'s tactical choices to facilitators, negotiate dilution controls.' },
                    { role: 'Reflection Lead', duty: 'Analyze cognitive patterns, compile cohort post-mortem learning metrics in the log.' }
                  ].map((item, idx) => {
                    const isMyRole = loggedStudent?.role === item.role;
                    return (
                      <div key={idx} className={`p-3 border text-[11px] leading-relaxed
                        ${isMyRole 
                          ? 'bg-amber-50/20 border-[#C5A059]/50 shadow-xs' 
                          : 'bg-white border-gray-200 font-light'
                        }
                      `}>
                        <h6 className={`font-serif text-xs font-bold flex items-center justify-between
                          ${isMyRole ? 'text-[#A58039]' : 'text-brand-navy'}
                        `}>
                          <span>{item.role}</span>
                          {isMyRole && <span className="text-[8px] font-mono font-bold bg-[#C5A059] text-white px-2 py-0.5 tracking-wider uppercase">Your Profile</span>}
                        </h6>
                        <p className="mt-1 text-gray-500 font-light">{item.duty}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================= AREA 2: TEAM ROSTER (ORIGINAL VIEW) ================= */}
      {activeTab === 'roster' && (
        <div className="space-y-12 animate-fade-in">
          {/* Student Journey Steps Pathway Bar */}
          <h3 className="font-serif text-xs uppercase tracking-widest text-[#1A1A1A] font-bold mb-6">
            Student Journey Milestones
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3 mb-12">
            {milestones.map((ms, idx) => (
              <div key={idx} className="bg-white border border-[#E5E5E0] p-4 rounded-none text-center relative flex flex-col justify-between h-28 hover:border-[#C5A059] transition-colors">
                <span className="font-mono text-[9px] font-bold text-[#C5A059]">0{idx + 1}</span>
                <div className="font-serif text-xs font-bold text-[#1A1A1A] leading-tight mt-1">{ms.label}</div>
                <div className="text-[9px] text-gray-500 leading-snug mt-1 font-light">{ms.desc}</div>
                {idx < 5 && (
                  <span className="hidden md:block absolute top-[40%] -right-2 text-[#C5A059]/30 font-bold z-10">
                    &rarr;
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Playbook Role Select */}
            <div className="lg:col-span-1 bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs space-y-4 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              <div className="flex items-center space-x-2 text-brand-[#C5A059] border-b border-gray-100 pb-3 mb-2 pl-2">
                <Info className="w-4 h-4 text-[#C5A059]" />
                <h4 className="font-serif text-xs uppercase tracking-widest font-bold text-[#1A1A1A]">Active Role Playbook</h4>
              </div>

              <div className="grid grid-cols-2 gap-2 pl-2">
                {Object.keys(roleDetails).map((r) => (
                  <button
                    key={r}
                    onClick={() => setSelectedRoleInfo(r as StudentRole)}
                    className={`py-2 px-3 text-[10px] font-bold uppercase tracking-wider rounded-none cursor-pointer border text-center transition-all
                      ${selectedRoleInfo === r 
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A] shadow-sm' 
                        : 'bg-[#F7F7F5] text-gray-500 border-transparent hover:bg-gray-100'
                      }
                    `}
                  >
                    {r}
                  </button>
                ))}
              </div>

              <div className="bg-[#F7F7F5] p-5 rounded-none border border-[#E5E5E0] ml-2">
                <h5 className="font-serif text-xs font-bold text-[#1A1A1A]">{roleDetails[selectedRoleInfo].title}</h5>
                <span className="text-[10px] text-[#C5A059] italic leading-tight block mt-0.5 mb-3">
                  {roleDetails[selectedRoleInfo].tagline}
                </span>
                <p className="text-xs text-gray-600 leading-relaxed mb-4 font-light">
                  {roleDetails[selectedRoleInfo].duty}
                </p>
                <div className="text-[10px] border-t border-gray-200/60 pt-3">
                  <strong className="text-[#1A1A1A] uppercase block text-[9px] tracking-wider mb-0.5 font-bold">Critical Focus Elements</strong>
                  <span className="text-gray-500">{roleDetails[selectedRoleInfo].focus}</span>
                </div>
              </div>
            </div>

            {/* Dynamic Cohort Roster list */}
            <div className="lg:col-span-2 bg-white border border-[#E5E5E0] p-6 rounded-none shadow-xs space-y-4">
              <div className="flex justify-between items-center border-b border-gray-100 pb-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#8A8A85]">Team Membership</span>
                  <h4 className="font-serif text-sm font-bold text-[#1A1A1A] uppercase tracking-wider mt-0.5">
                    {activeTeam.name} Roster
                  </h4>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold text-[#C5A059] block">COHORT DENSITY</span>
                  <span className="text-xs font-bold text-[#1A1A1A]">10 Active Members</span>
                </div>
              </div>

              <div className="divide-y divide-gray-100 max-h-[440px] overflow-y-auto pr-2 scrollbar-none" id="student-roster-list">
                {activeTeam.students.map((student) => (
                  <div key={student.id} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-bold text-[#1A1A1A]">{student.name}</span>
                        <span className="px-2 py-0.5 text-[9px] uppercase font-bold tracking-wider bg-[#F7F7F5] text-[#A58039] rounded-none border border-[#E5E5E0]">
                          {student.role}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-3 text-[10px] font-semibold text-gray-500">
                        <span>Decisions: <strong className="font-mono text-[#1A1A1A]">{student.decisionsMade}</strong></span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>Reflections: <strong className="font-mono text-[#1A1A1A]">{student.reflections?.length || 0}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-4">
                      {/* Performance Indicators */}
                      <div className="text-center">
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-mono">CONFIDENCE</span>
                        <span className="text-xs font-bold font-mono text-[#1A1A1A]">{student.confidenceScore}%</span>
                      </div>
                      <div className="text-center">
                        <span className="text-[8px] uppercase tracking-wider text-gray-400 block font-mono">ENGAGEMENT</span>
                        <span className="text-xs font-bold font-mono text-[#1A1A1A]">{student.engagementScore}%</span>
                      </div>

                      <button
                        onClick={() => boostEngagement(student.id)}
                        className="px-3 py-1.5 bg-[#F7F7F5] border border-[#E5E5E0] hover:border-[#1A1A1A] text-[10px] font-bold uppercase tracking-wider rounded-none text-[#1A1A1A] transition-colors cursor-pointer focus:outline-none"
                        title="Participates actively in classroom debrief"
                      >
                        + Boost
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <p className="text-[10px] text-gray-400 italic mt-4 text-center font-light">
                * Boost represents immediate facilitator-led classroom engagement recognition. Use the Facilitator Console to record precise qualitative metrics.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ================= AREA 3: CREDENTIALS CHECKLIST ================= */}
      {activeTab === 'credentials' && (
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in font-sans">
          
          {/* Timeline Certifications Progress Tracker (Premium Non-Gamified) */}
          {(() => {
            const gate1 = activeTeam.allocation.emergency > 0;
            const gate2 = activeTeam.allocation.emergency >= 5000;
            const gate3 = Object.keys(activeTeam.scamEvaluations).length > 0;
            const gate4 = activeTeam.wealthAllocation.mutualFunds >= 150000;
            const gate5 = (loggedStudent?.reflections?.length || 0) > 0;

            const completedGatesCount = [gate1, gate2, gate3, gate4, gate5].filter(Boolean).length;
            
            // Determine the current certification level
            let currentLevel = 'Emerging';
            let currentLevelBadge = 'Emerging Fellow';
            let currentLevelDesc = 'Establishing baseline currency calibration and cohort onboarding.';
            if (completedGatesCount >= 5) {
              currentLevel = 'Distinguished';
              currentLevelBadge = 'Distinguished Senior Fellow';
              currentLevelDesc = 'Mastered full-spectrum system defenses, corporate controls and documented qualitative reflections.';
            } else if (completedGatesCount >= 4) {
              currentLevel = 'Proficient';
              currentLevelBadge = 'Proficient Practitioner';
              currentLevelDesc = 'Proficient in risk-balanced assets and scam mitigation compliance checks.';
            } else if (completedGatesCount >= 2) {
              currentLevel = 'Developing';
              currentLevelBadge = 'Developing Fellow';
              currentLevelDesc = 'Demonstrated emergency cash buffer allocations and life happens crises resilience.';
            }

            return (
              <div className="bg-[#1A1A1A] text-white p-6 border border-gray-800 space-y-6 relative overflow-hidden">
                <div className="absolute -right-16 -top-16 opacity-5 pointer-events-none">
                  <Award className="w-56 h-56 text-[#C5A059]" />
                </div>
                
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <span className="text-[8px] font-mono tracking-widest text-[#C5A059] uppercase font-bold block">LONGITUDINAL CREDENTIAL LEVEL</span>
                    <h4 className="font-serif text-lg font-black text-[#FCFCFB] uppercase flex items-center gap-2">
                      <Award className="w-5 h-5 text-[#C5A059]" />
                      {currentLevelBadge}
                    </h4>
                    <p className="text-[11px] text-gray-400 font-light mt-0.5 leading-relaxed">
                      {currentLevelDesc} Complete all 5 gates to lock the ultimate tier.
                    </p>
                  </div>
                  <div className="bg-[#2D2D2D] border border-gray-700 px-3 py-1.5 text-center min-w-[120px]">
                    <span className="text-[8px] font-mono text-[#C5A059] font-bold block">DEVELOPMENT GATES</span>
                    <span className="text-xs font-mono font-bold text-white">{completedGatesCount} / 5 COMPLETE</span>
                  </div>
                </div>

                {/* Elegant, Non-Gamified Timeline Grid */}
                <div className="relative pt-2">
                  <div className="absolute top-[18px] left-[10%] right-[10%] h-[2px] bg-gray-800 z-0" />
                  <div 
                    style={{ width: `${completedGatesCount === 0 ? 0 : completedGatesCount === 5 ? 80 : (completedGatesCount - 0.5) * 20}%`, left: '10%' }}
                    className="absolute top-[18px] h-[2px] bg-[#C5A059] z-0 transition-all duration-500" 
                  />

                  <div className="grid grid-cols-4 relative z-10">
                    {[
                      { name: 'Emerging', req: 0, criteria: 'Calibration' },
                      { name: 'Developing', req: 2, criteria: 'Crisis SOPs' },
                      { name: 'Proficient', req: 4, criteria: 'Secured Assets' },
                      { name: 'Distinguished', req: 5, criteria: 'Reflections Logged' }
                    ].map((lvl, idx) => {
                      const active = completedGatesCount >= lvl.req;
                      const isCurrent = currentLevel === lvl.name;
                      return (
                        <div key={lvl.name} className="flex flex-col items-center text-center">
                          <div 
                            className={`h-9 w-9 rounded-full flex items-center justify-center border-2 transition-all duration-300 font-mono text-xs
                              ${isCurrent 
                                ? 'bg-[#FCFCFB] border-[#FCFCFB] text-[#1A1A1A] shadow-md scale-110 font-black' 
                                : active 
                                  ? 'bg-[#C5A059] border-[#C5A059] text-white font-bold' 
                                  : 'bg-[#1a1a1a] border-gray-800 text-gray-550'
                              }
                            `}
                          >
                            {active ? <Check className="w-3.5 h-3.5" /> : `0${idx + 1}`}
                          </div>
                          <span className={`text-[9.5px] uppercase font-mono tracking-wider mt-2.5 block ${isCurrent ? 'font-bold text-[#C5A059]' : 'text-gray-400'}`}>
                            {lvl.name}
                          </span>
                          <span className="text-[8px] text-gray-500 block italic mt-0.5">{lvl.criteria}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          <div className="bg-white border border-[#E5E5E0] p-8 rounded-none relative">
            <div className="absolute top-0 left-0 w-1.5 h-full bg-[#C5A059]"></div>
            
            <h3 className="font-serif text-xl font-bold text-brand-navy mb-4 font-black">REYOU Digital Credentials Verification</h3>
            <p className="text-xs text-gray-500 leading-relaxed mb-6 font-light">
              Digital Capability Credentials are automatically categorized on participation and reflection quality, not speculative testing scores. Each student must ensure compliance along the required development gates below.
            </p>

            <div className="space-y-4">
              {[
                { title: 'Gate 1: Budget Calibration Ledger', status: activeTeam.allocation.emergency > 0, criteria: 'Team budget ledger successfully locked with exactly zero leftovers.' },
                { title: 'Gate 2: Core Protective Buffer Safeguard', status: activeTeam.allocation.emergency >= 5000, criteria: 'Emergency reserves exceed the high-risk ₹5,000 baseline to absorb clinical emergencies.' },
                { title: 'Gate 3: Multi-rate Scam Compliance Checklist', status: Object.keys(activeTeam.scamEvaluations).length > 0, criteria: 'Ponzi networks, agricultural microtrusts, and task traps evaluated and reported.' },
                { title: 'Gate 4: Strategic Portfolio Construction', status: activeTeam.wealthAllocation.mutualFunds >= 150000, criteria: '₹10 Lakh pooled capital diversified into protective gold, insurance coverage, indices, and equities.' },
                { title: 'Gate 5: Structured Narrative Reflection entries', status: activeTeam.students[0]?.reflections.length > 0, criteria: 'Reflection Leads recorded evidence-backed justifications comparing direct stocks against broad indexes.' }
              ].map((gate, i) => (
                <div key={i} className="flex items-start justify-between p-4 bg-[#F7F7F5] border border-gray-200">
                  <div className="space-y-1.5 max-w-xl">
                    <div className="text-xs font-bold text-brand-navy leading-none flex items-center gap-1.5">
                      <span>{gate.title}</span>
                      {gate.status ? (
                        <span className="bg-emerald-50 text-emerald-800 text-[8px] font-mono px-1 py-0.5 uppercase tracking-wider font-extrabold font-mono border border-emerald-150">PASS</span>
                      ) : (
                        <span className="bg-amber-50 text-amber-800 text-[8px] font-mono px-1 py-0.5 uppercase tracking-wider font-extrabold font-mono border border-amber-150 font-bold">WAITING</span>
                      )}
                    </div>
                    <p className="text-[11px] text-gray-500 leading-normal font-light">{gate.criteria}</p>
                  </div>

                  <div>
                    {gate.status ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
        </>
      )}
    </div>
  );
}
export type { StudentRole };
export const ROLES_LIST = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];

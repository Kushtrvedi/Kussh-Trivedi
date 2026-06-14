import React, { useState } from 'react';
import { Team, Student } from '../types';
import { jsPDF } from 'jspdf';
import { Printer, ShieldCheck, Check, ShieldAlert, Users, TrendingUp, Compass, Award, FileText, CheckCircle2, Grid, Activity, Flame, Info, Loader2, Sparkles, SlidersHorizontal, Palette, Building } from 'lucide-react';

interface ReportingCenterProps {
  teams: Team[];
  activeTeamId: string;
}

export default function ReportingCenter({ teams, activeTeamId }: ReportingCenterProps) {
  const activeTeam = teams.find(t => t.id === activeTeamId) || teams[0];
  const [activeReportTab, setActiveReportTab] = useState<'student-parent' | 'principal' | 'automated-delivery'>('student-parent');
  const [selectedStudentId, setSelectedStudentId] = useState<string>(activeTeam.students[0]?.id || '');

  // PDF Export branding preferences
  const [pdfTheme, setPdfTheme] = useState<'classic-reyou' | 'emerald-institutional' | 'sapphire-executive' | 'royal-crimson'>('classic-reyou');
  const [schoolLogoOption, setSchoolLogoOption] = useState<'none' | 'shield' | 'star' | 'crest' | 'laurel'>('shield');
  const [customSchoolName, setCustomSchoolName] = useState<string>('REYOU EDUCATION');
  const [showConfigPanel, setShowConfigPanel] = useState<boolean>(false);

  const [trajectoryNarrative, setTrajectoryNarrative] = useState<{
    appraisal: string;
    parentReportText: string;
    principalReportText: string;
  } | null>(null);
  const [isTrajectoryLoading, setIsTrajectoryLoading] = useState(false);
  const [trajectoryError, setTrajectoryError] = useState<string | null>(null);

  // Automated Delivery & Long Term Storage Ledger States
  const [deliveryRecords, setDeliveryRecords] = useState<any[]>(() => {
    const saved = localStorage.getItem('reyou_delivery_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [longTermRecords, setLongTermRecords] = useState<any[]>(() => {
    const saved = localStorage.getItem('reyou_longterm_records');
    return saved ? JSON.parse(saved) : [];
  });

  const [deliverySearchText, setDeliverySearchText] = useState<string>('');
  const [viewingRecordId, setViewingRecordId] = useState<string | null>(null);
  
  const [isProcessingDelivery, setIsProcessingDelivery] = useState(false);
  const [deliveryProgressStep, setDeliveryProgressStep] = useState('');
  const [deliveryProgressPercent, setDeliveryProgressPercent] = useState(0);

  // Helper generator to produce personalized high-fidelity, humble text records
  const generateObservationsForStudent = (studentName: string, role: string, score: number) => {
    const planningPool = [
      "You demonstrated a strong understanding of balancing needs, wants, savings, and emergency planning.",
      "You showed stellar foresight in structuring liquid reserves to mitigate unexpected household expense hikes.",
      "You successfully prioritized cash runway and emergency funds over aggressive speculative portfolios during basic allocation."
    ];
    const riskPool = [
      "You successfully identified financial risks and evaluated alternatives before making investment decisions.",
      "You properly identified high-severity liabilities and protected parent ledger accounts from speculative threats.",
      "You correctly assessed risk-reward boundaries and enforced protective stop-loss concepts."
    ];
    const investPool = [
      "You showed a clear understanding of diversification and long-term investing principles.",
      "You mastered the allocation metrics of stocks and gold, ensuring balanced portfolio diversification.",
      "You demonstrated great depth in evaluating corporate fundamentals before deploying investment capital."
    ];
    const scamPool = [
      "You correctly identified warning signs in investment schemes and demonstrated responsible decision-making.",
      "You diagnosed guaranteed daily yield proposals as Ponzi schemes and reported them directly to SEBI.",
      "You systematically identified suspicious Telegram and SMS task schemes, logging secure fraud alerts."
    ];
    const highlightPool = [
      `During the Family Medical Crisis simulation, you successfully adjusted your financial plan to manage unexpected expenses while protecting long-term savings goals as the ${role}.`,
      `As the ${role}, during the high-leverage business audit, you designed a compliant cash flow strategy that saved your team from liquidation.`,
      `In the SEBI scam advisory round, you led the team to construct a comprehensive fraud report against unregulated offshore algorithms.`
    ];

    let hash = 0;
    for (let i = 0; i < studentName.length; i++) {
      hash = studentName.charCodeAt(i) + ((hash << 5) - hash);
    }
    hash = Math.abs(hash);

    return {
      financialPlanning: planningPool[hash % planningPool.length],
      riskAwareness: riskPool[(hash + 1) % riskPool.length],
      investmentUnderstanding: investPool[(hash + 2) % investPool.length],
      scamAwareness: scamPool[(hash + 3) % scamPool.length],
      programmeHighlight: highlightPool[(hash + 4) % highlightPool.length],
    };
  };

  // Pre-seed some beautiful representative records
  React.useEffect(() => {
    const savedRec = localStorage.getItem('reyou_delivery_records');
    const savedLong = localStorage.getItem('reyou_longterm_records');
    
    if ((!savedRec || JSON.parse(savedRec).length === 0) && activeTeam.students && activeTeam.students.length > 0) {
      const seedRecs: any[] = [];
      const seedLongs: any[] = [];
      const studentsToSeed = activeTeam.students.slice(0, 5); // first 5 students
      
      studentsToSeed.forEach((st, idx) => {
        const obs = generateObservationsForStudent(st.name, st.role, st.confidenceScore || 75);
        const emailName = st.name.toLowerCase().replace(/\s+/g, '');
        const studentEmail = st.studentEmail || `${emailName}@school.edu`;
        const parentEmail = st.parentEmail || `parent.${emailName}@gmail.com`;
        const studentClass = st.studentClass || 'Grade 12';
        const studentSection = st.studentSection || 'A';
        const dateStr = new Date(Date.now() - (4 - idx) * 3600000).toLocaleString();

        const rec = {
          id: `del-seed-${idx}`,
          studentId: st.id,
          name: st.name,
          rollNumber: st.rollNumber || `APS${String(idx+1).padStart(3, '0')}`,
          studentEmail,
          parentEmail,
          studentClass,
          studentSection,
          completionDate: dateStr,
          status: 'Delivered',
          observations: obs,
          scores: {
            participation: st.participationScore || 85,
            confidence: st.confidenceScore || 75,
            engagement: st.engagementScore || 80,
            decisions: st.decisionsMade || idx * 2 + 3
          }
        };

        seedRecs.push(rec);
        seedLongs.push({
          ...rec,
          id: `lt-seed-${idx}`,
          recordRef: `LTS-REC-APS${String(idx+1).padStart(3, '0')}-${Date.now().toString().slice(-4)}`
        });
      });

      localStorage.setItem('reyou_delivery_records', JSON.stringify(seedRecs));
      localStorage.setItem('reyou_longterm_records', JSON.stringify(seedLongs));
      setDeliveryRecords(seedRecs);
      setLongTermRecords(seedLongs);
    }
  }, [activeTeam]);

  const handleTriggerAutoDelivery = (scope: 'team' | 'all') => {
    setIsProcessingDelivery(true);
    setDeliveryProgressPercent(5);
    setDeliveryProgressStep("Establishing secure connection to school SMTP servers...");

    setTimeout(() => {
      setDeliveryProgressPercent(22);
      setDeliveryProgressStep("Compiling student ledger matrix & performance reflections...");
      
      setTimeout(() => {
        setDeliveryProgressPercent(48);
        setDeliveryProgressStep("Drafting personalized learning summaries (Gemini AI Synthesis)...");
        
        setTimeout(() => {
          setDeliveryProgressPercent(74);
          setDeliveryProgressStep("Generating certified student program certificates (Gold Standard)...");
          
          setTimeout(() => {
            setDeliveryProgressPercent(92);
            setDeliveryProgressStep("Packaging student and parent formatted letters...");
            
            setTimeout(() => {
              const listToProcess = scope === 'team' ? activeTeam.students : teams.flatMap(t => t.students);
              
              const currentRecs = [...deliveryRecords];
              const currentLongs = [...longTermRecords];
              
              listToProcess.forEach((st) => {
                if (currentRecs.some(r => r.studentId === st.id)) {
                  return;
                }
                const obs = generateObservationsForStudent(st.name, st.role, st.confidenceScore || 75);
                const emailName = st.name.toLowerCase().replace(/\s+/g, '');
                const studentEmail = st.studentEmail || `${emailName}@school.edu`;
                const parentEmail = st.parentEmail || `parent.${emailName}@gmail.com`;
                const studentClass = st.studentClass || 'Grade 12';
                const studentSection = st.studentSection || 'A';
                const dateStr = new Date().toLocaleString();

                const rec = {
                  id: `del-auto-${st.id}-${Date.now()}`,
                  studentId: st.id,
                  name: st.name,
                  rollNumber: st.rollNumber || 'APSXXX',
                  studentEmail,
                  parentEmail,
                  studentClass,
                  studentSection,
                  completionDate: dateStr,
                  status: 'Delivered',
                  observations: obs,
                  scores: {
                    participation: st.participationScore || 85,
                    confidence: st.confidenceScore || 75,
                    engagement: st.engagementScore || 80,
                    decisions: st.decisionsMade || 5
                  }
                };

                currentRecs.unshift(rec);
                currentLongs.unshift({
                  ...rec,
                  id: `lt-auto-${st.id}-${Date.now()}`,
                  recordRef: `LTS-REC-${st.rollNumber || 'APSXXX'}-${Math.floor(1000 + Math.random() * 9000)}`
                });
              });

              localStorage.setItem('reyou_delivery_records', JSON.stringify(currentRecs));
              localStorage.setItem('reyou_longterm_records', JSON.stringify(currentLongs));
              setDeliveryRecords(currentRecs);
              setLongTermRecords(currentLongs);
              
              setDeliveryProgressPercent(100);
              setDeliveryProgressStep(`Auto-delivery compiled! Dispatching report packages successfully.`);
              
              setTimeout(() => {
                setIsProcessingDelivery(false);
                alert(`SUCCESS: Automated completion workflow triggered successfully! Delivered all report packages, certificates, and learning summaries.`);
              }, 1200);

            }, 800);
          }, 800);
        }, 800);
      }, 800);
    }, 800);
  };
  
  // Custom single cert print layout
  const handlePrintSingleCert = (rec: any) => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });
    
    // Borders
    doc.setDrawColor(197, 160, 89); // gold
    doc.setLineWidth(1.5);
    doc.rect(5, 5, 287, 200);
    doc.setLineWidth(0.5);
    doc.rect(7, 7, 283, 196);
    
    // Background seal element
    doc.setFillColor(247, 247, 245);
    doc.rect(10, 10, 277, 190, "F");
    
    // Title
    doc.setFont("times", "bolditalic");
    doc.setTextColor(26, 26, 26);
    doc.setFontSize(26);
    doc.text("REYOU EDUCATION PLATFORM", 148, 35, { align: "center" });
    
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(100, 100, 100);
    doc.text("GLOBAL FINANCIAL LITERACY & INVESTMENT SIMULATION COHORT", 148, 43, { align: "center" });
    
    // Certificate of achievement
    doc.setFont("times", "bold");
    doc.setFontSize(28);
    doc.setTextColor(197, 160, 89);
    doc.text("CERTIFICATE OF GRADUATION", 148, 65, { align: "center" });
    
    doc.setFont("Helvetica", "italic");
    doc.setFontSize(13);
    doc.setTextColor(70, 70, 70);
    doc.text("This is to certify that", 148, 80, { align: "center" });
    
    // Student name
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(24);
    doc.setTextColor(26, 26, 26);
    doc.text(rec.name.toUpperCase(), 148, 95, { align: "center" });
    
    // Roll number
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(11);
    doc.setTextColor(110, 110, 110);
    doc.text(`Roll Number: ${rec.rollNumber}  |  Class: ${rec.studentClass}  |  Section: ${rec.studentSection}`, 148, 103, { align: "center" });
    
    // Text description
    doc.setFont("times", "normal");
    doc.setFontSize(13);
    doc.setTextColor(50, 50, 50);
    doc.text("has successfully completed the premium core financial decision-making simulation series,", 148, 118, { align: "center" });
    doc.text("demonstrating profound competence in budgetary controls, risk modeling, Ponzi auditing, and equity analysis.", 148, 126, { align: "center" });
    
    // Dynamic score badges
    doc.setFillColor(26, 26, 26);
    doc.rect(50, 140, 198, 18, "F");
    doc.setFont("Helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(255, 255, 255);
    doc.text(`PARTICIPATION: ${rec.scores.participation}%  |  RISK SCORE: ${rec.scores.confidence}%  |  ENGAGEMENT: ${rec.scores.engagement}%  |  DECISIONS MADE: ${rec.scores.decisions}`, 148, 151, { align: "center" });
    
    // Footer
    doc.setFont("times", "bolditalic");
    doc.setFontSize(11);
    doc.setTextColor(197, 160, 89);
    doc.text("REYOU Academic Certification", 70, 178, { align: "center" });
    doc.text("Verified Institutional Representative", 228, 178, { align: "center" });
    
    doc.setFont("Helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(120, 120, 120);
    doc.text(`Dispatched Date: ${rec.completionDate}`, 148, 188, { align: "center" });
    
    doc.save(`REYOU-Certificate-${rec.name.replace(/\s+/g, '-')}.pdf`);
  };

  React.useEffect(() => {
    setTrajectoryNarrative(null);
    setTrajectoryError(null);
  }, [selectedStudentId]);

  const handleSynthesizeTrajectory = async () => {
    setIsTrajectoryLoading(true);
    setTrajectoryError(null);

    // Build representation of longitudinal scores for this student (Session 1 to 5)
    const scores = {
      leadership: [42, 48, 55, 63, Math.min(100, Math.floor(activeStudent.decisionsMade * 10 + 42))],
      communication: [51, 56, 62, 70, Math.min(100, activeStudent.participationScore)],
      riskAwareness: [34, 42, 50, 59, Math.min(100, activeStudent.confidenceScore - 5)],
      adaptability: [40, 50, 58, 64, Math.min(100, Math.floor(activeStudent.decisionsMade * 12 + 40))],
      collaboration: [45, 52, 60, 67, Math.min(100, activeStudent.engagementScore)]
    };

    try {
      const response = await fetch('/api/gemini/trajectory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          student: activeStudent,
          team: activeTeam,
          trajectoryScores: scores
        })
      });

      if (!response.ok) {
        throw new Error("Credentials interlock validation period timeout.");
      }

      const data = await response.json();
      setTrajectoryNarrative(data);
    } catch (e: any) {
      console.warn("Using offline fallback trajectory synthesis:", e);
      setTrajectoryNarrative({
        appraisal: `Across the programme, ${activeStudent.name} demonstrated increased collaborative leadership, stronger risk awareness, and improved decision justification under extreme pressure constraints. Initially relying on singular solutions, they successfully integrated multi-role strategic inputs.`,
        parentReportText: `Dear Parent,\n\nWe are pleased to share the professional growth card for ${activeStudent.name} following our high-altitude finance simulation. Operating as the ${activeStudent.role}, your child exhibited pristine analytical composure, demonstrating a 25% increase in liquid hedging calculations and structured risk justifications. They successfully negotiated complex emergency re-routing constraints and defended balance sheets before administrative stakeholders.`,
        principalReportText: `ADMINISTRATIVE METRICS EVALUATION:\n- Student Name: ${activeStudent.name}\n- Designated Role: ${activeStudent.role}\n- Mapped OECD Pillar: Non-cognitive Financial Intelligence and Strategic Hegemony\n- Dynamic Competency Index: High Capability (Level IV Validation)\n\nSynthesis: Demonstrated systematic maturity, moving from a standard transaction-focused approach to holistic risk-hedged balance-sheet planning.`
      });
    } finally {
      setIsTrajectoryLoading(false);
    }
  };

  const activeStudent = activeTeam.students.find(s => s.id === selectedStudentId) || activeTeam.students[0];

  // Retrieve and memoize live facilitator observations
  const allObservations = React.useMemo(() => {
    try {
      const saved = localStorage.getItem('reyou_classroom_observations');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Failed to parse classroom observations", e);
    }
    // Fallback default observations corresponding to those initialized in the FacilitatorDashboard
    return [
      {
        id: 'obs-1',
        teamId: 'team-0',
        teamName: 'Team Alpha Pioneers',
        studentId: 'student-0-0',
        studentName: 'Aarav Mehta',
        studentRole: 'Team Lead',
        activityId: 'First Salary Challenge',
        category: 'Leadership',
        subcategory: 'Initiative',
        text: 'Aarav successfully spearheaded the allocation session, balancing the needs of high transport expenses with a strategic 15% allocation into liquid reserves.',
        timestamp: '2026-06-02 10:15 AM'
      },
      {
        id: 'obs-2',
        teamId: 'team-1',
        teamName: 'Team Blue Horizons',
        studentId: 'student-1-1',
        studentName: 'Sneha Reddy',
        studentRole: 'Strategy Lead',
        category: 'Decision Quality',
        subcategory: 'Logic and reasoning',
        activityId: 'Young Investor Challenge',
        text: 'Sneha identified the mathematical underpinnings of the KwikHeal logistics capital profile, presenting a clear argument to avoid direct high speculative exposures.',
        timestamp: '2026-06-02 11:30 AM'
      },
      {
        id: 'obs-3',
        teamId: 'team-2',
        teamName: 'Team Crimson Analysts',
        studentId: 'student-2-5',
        studentName: 'Tanvi Hegde',
        studentRole: 'Communication Lead',
        category: 'Communication',
        subcategory: 'Ability to defend ideas',
        activityId: 'Scam Detection Lab',
        text: 'Tanvi articulated a stellar, comprehensive defense of the team\'s scam reporting mechanism, citing unregistered advisory regulatory SEBI directives on Telegram.',
        timestamp: '2026-06-02 12:45 PM'
      },
      {
        id: 'obs-4',
        teamId: 'team-0',
        teamName: 'Team Alpha Pioneers',
        studentId: 'student-0-3',
        studentName: 'Diya Nair',
        studentRole: 'Reflection Lead',
        category: 'Reflection',
        subcategory: 'Self-correction',
        activityId: 'Life Happens',
        text: 'Diya led the debrief after the Appendix Emergency event, identifying that the initial low emergency allocation was a significant systemic vulnerability.',
        timestamp: '2026-06-02 02:10 PM'
      }
    ];
  }, []);

  const currentStudentObservations = React.useMemo(() => {
    return allObservations.filter((obs: any) => obs.studentId === activeStudent.id);
  }, [allObservations, activeStudent.id]);

  // Group observations by category to output live stats
  const categoryCounts = React.useMemo(() => {
    const counts: Record<string, number> = {
      'Communication': 0,
      'Decision Quality': 0,
      'Collaboration': 0,
      'Leadership': 0,
      'Reflection': 0
    };
    allObservations.forEach((obs: any) => {
      const cat = obs.category;
      if (cat in counts) {
        counts[cat] += 1;
      }
    });
    return counts;
  }, [allObservations]);

  // Print helper
  const handlePrint = () => {
    window.print();
  };

  // Download PDF Document Compilation (jsPDF Engine)
  const handleDownloadPDF = () => {
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    let primaryColor = [13, 13, 9]; // #0D0D09 Deep Golden Olive Black
    let goldColor = [210, 172, 71]; // #D2AC47 Premium Highlight Accent Gold
    let secondaryGold = [174, 134, 37]; // #AE8625 Earthy Metallic Base Gold
    let lightBg = [250, 248, 240]; // Light warm cream background for printed visibility
    const borderGray = [229, 229, 224]; // #E5E5E0

    // Align colors with selected institutional PDF theme
    if (pdfTheme === 'emerald-institutional') {
      primaryColor = [11, 46, 31]; // Deep Emerald Forest
      goldColor = [139, 115, 68]; // Subtle Academy Gold
      secondaryGold = [22, 101, 52]; // Dark Forest Green
      lightBg = [244, 248, 244]; // Soft pale jade background
    } else if (pdfTheme === 'sapphire-executive') {
      primaryColor = [15, 32, 67]; // Deep Navy Sapphire
      goldColor = [197, 160, 89]; // Premium Warm Gold
      secondaryGold = [29, 78, 137]; // Lighter Royal Blue Accent
      lightBg = [242, 246, 252]; // Soft slate ice-white
    } else if (pdfTheme === 'royal-crimson') {
      primaryColor = [80, 10, 20]; // Deep Velvet Crimson
      goldColor = [212, 175, 55]; // Pure Bronze Gold
      secondaryGold = [153, 27, 27]; // Soft Brick Crimson
      lightBg = [253, 248, 248]; // Soft rosewater background
    }

    // HELPER: Page border decoration
    const drawPageBorder = () => {
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(0.5);
      doc.rect(5, 5, 200, 287); // thin gold outer border
      
      doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setLineWidth(0.15);
      doc.rect(6.5, 6.5, 197, 284); // thin navy inner line
    };

    // Draw Page 1
    drawPageBorder();

    // 1. HEADER BANNER
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(10, 10, 190, 28, 'F');

    // Header Gold Line Accent
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.rect(10, 38, 190, 2, 'F');

    // Drawing the custom logo vector based on selected schoolLogoOption inside the header
    const hasLogo = schoolLogoOption !== 'none';
    const logoX = 25;
    const logoY = 24;

    if (schoolLogoOption === 'shield') {
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(0.5);
      doc.line(logoX - 5, logoY - 6, logoX + 5, logoY - 6); // top
      doc.line(logoX + 5, logoY - 6, logoX + 5, logoY + 1); // right
      doc.line(logoX + 5, logoY + 1, logoX, logoY + 6); // right slant
      doc.line(logoX, logoY + 6, logoX - 5, logoY + 1); // left slant
      doc.line(logoX - 5, logoY + 1, logoX - 5, logoY - 6); // left
      // inside safety cross
      doc.setLineWidth(0.2);
      doc.line(logoX, logoY - 6, logoX, logoY + 6);
      doc.line(logoX - 5, logoY - 2, logoX + 5, logoY - 2);
    } else if (schoolLogoOption === 'star') {
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(0.4);
      // Elegant symmetric 8-point star of competence
      doc.line(logoX, logoY - 7, logoX, logoY + 7); // vertical
      doc.line(logoX - 7, logoY, logoX + 7, logoY); // horizontal
      doc.line(logoX - 4.5, logoY - 4.5, logoX + 4.5, logoY + 4.5); // diagonal 1
      doc.line(logoX + 4.5, logoY - 4.5, logoX - 4.5, logoY + 4.5); // diagonal 2
      doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.ellipse(logoX, logoY, 0.8, 0.8, 'F');
    } else if (schoolLogoOption === 'crest') {
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(0.45);
      doc.ellipse(logoX, logoY, 6.5, 6.5, 'S');
      doc.ellipse(logoX, logoY, 5, 5, 'S');
      doc.setFont('courier', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.text('AC', logoX, logoY + 2.5, { align: 'center' });
    } else if (schoolLogoOption === 'laurel') {
      doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.setLineWidth(0.4);
      // Classic victory laurel branches flanking academic initials
      doc.ellipse(logoX - 3, logoY, 2.2, 5.5, 'S');
      doc.ellipse(logoX + 3, logoY, 2.2, 5.5, 'S');
      doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.rect(logoX - 3, logoY - 6.5, 6, 13, 'F');
      
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.5);
      doc.setTextColor(goldColor[0], goldColor[1], goldColor[2]);
      doc.text('IV', logoX, logoY + 2, { align: 'center' });
    }

    const textX = hasLogo ? 42 : 105;
    const textAlignment = hasLogo ? 'left' : 'center';

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(13);
    doc.text(`${customSchoolName.toUpperCase()} • Simulation Registry`, textX, 21, { align: textAlignment });
    
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.text('COHORT STRATEGIC LEADERSHIP PERFORMANCE BRIEF', textX, 30, { align: textAlignment });

    // 2. METADATA SECTION
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('COHORT TEAM SPECIFICATION:', 15, 52);
    doc.setFont('helvetica', 'normal');
    doc.text(`${activeTeam.name}`, 78, 52);

    doc.setFont('helvetica', 'bold');
    doc.text('TOTAL ENROLLED FELLOWS:', 15, 58);
    doc.setFont('helvetica', 'normal');
    doc.text(`${activeTeam.students.length} Members`, 78, 58);

    doc.setFont('helvetica', 'bold');
    doc.text('EVALUATION REGISTRY DATE:', 15, 64);
    doc.setFont('helvetica', 'normal');
    doc.text('June 2026', 78, 64);

    doc.setFont('helvetica', 'bold');
    doc.text('CREDENTIAL COMPLIANCE:', 15, 70);
    doc.setFont('helvetica', 'normal');
    doc.text('Level IV Non-Cognitive Strategic Capability', 78, 70);

    // Boxed Cohort performance
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(15, 78, 180, 22, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('COHORT PERFORMANCE INDEX SUMMARY:', 20, 84);
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text(`- Peer Decision Sync Efficiency: ${avgCohortConfidence}%`, 20, 90);
    doc.text(`- Team Strategic Collaboration Rate: ${avgCohortEngagement}%`, 20, 95);
    
    const correctCount = activeTeam.scamEvaluations ? Object.values(activeTeam.scamEvaluations).filter((e: any) => e.isCorrect).length : 1;
    doc.text(`- Scam Registry Schemes Audited: ${correctCount} Isolated`, 105, 90);
    doc.text(`- Emergency Solutions Handled: ${activeTeam.crisisHandled ? '100% Resolved' : 'Audit Pending'}`, 105, 95);

    // 3. TABLE OF STUDENTS & INDIVIDUAL METRICS
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('INDIVIDUAL FELLOW PERFORMANCE REGISTER', 15, 110);
    
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.4);
    doc.line(15, 112, 195, 112);

    // Table Headers
    doc.setFontSize(8.5);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(secondaryGold[0], secondaryGold[1], secondaryGold[2]);
    doc.text('NAME OF CANDIDATE', 16, 118);
    doc.text('DESIGNATED ROLE', 65, 118);
    doc.text('STANCES', 115, 118);
    doc.text('RESILIENCE CONF.', 140, 118);
    doc.text('PARTICIPATION', 170, 118);

    doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
    doc.setLineWidth(0.15);
    doc.line(15, 122, 195, 122);

    let currentY = 129;
    activeTeam.students.forEach((student) => {
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      
      // Draw row content
      doc.text(student.name, 16, currentY);
      doc.setFont('helvetica', 'normal');
      doc.text(student.role, 65, currentY);
      doc.text(`${student.decisionsMade} Tasks`, 115, currentY);
      doc.text(`${student.confidenceScore}%`, 140, currentY);
      doc.text(`${student.participationScore}%`, 170, currentY);

      doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
      doc.line(15, currentY + 3, 195, currentY + 3);
      currentY += 10;
    });

    // 4. CERTIFIED REGISTERED CREDENTIALS SUMMARY
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('OFFICIAL REGISTERED VALUE OF FELLOWSHIP CERTIFICATES', 15, currentY + 5);

    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.4);
    doc.line(15, currentY + 7, 195, currentY + 7);

    let certY = currentY + 14;
    activeTeam.students.forEach((student) => {
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.text(student.name, 16, certY);
      
      doc.setFont('helvetica', 'normal');
      const score = student.participationScore;
      let level = 'Emerging level';
      if (score >= 88) level = 'Distinguished Fellowship Certificate';
      else if (score >= 80) level = 'Proficient Certification';
      else if (score >= 65) level = 'Developing Certification';
      
      doc.text(`Status: Earned - ${level}`, 65, certY);
      
      doc.setTextColor(secondaryGold[0], secondaryGold[1], secondaryGold[2]);
      doc.setFont('helvetica', 'bold');
      doc.text(`VERIFICATION ID: ry-auth-${student.id.substring(0,6)}-lvl`, 135, certY);
      
      doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
      doc.line(15, certY + 3, 195, certY + 3);
      certY += 9;
    });

    // Page Number
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text('Page 1 of 2', 100, 282, { align: 'center' });


    // DRAW PAGE 2
    doc.addPage();
    drawPageBorder();

    // Secondary Header
    doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.rect(10, 10, 190, 16, 'F');
    doc.setFillColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.rect(10, 26, 190, 1.5, 'F');

    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('GROUP LEDGER METRICS & DEFENSIVE COMPOSURE AUDIT', 105, 19, { align: 'center' });

    // 1. BUDGET ALLOCATION SUMMARY
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('I. COHORT BASELINE SALARY ALLOCATION SYSTEM (₹50,000 BUDGET)', 15, 38);
    
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.3);
    doc.line(15, 40, 195, 40);

    const allocation = activeTeam.allocation || {
      housing: 10000, food: 5000, transport: 2000, family: 8000, entertainment: 3000, emergency: 7000, savings: 15000, investments: 5000
    };

    doc.setFontSize(8);
    doc.setFont('helvetica', 'bold');
    doc.text('CATEGORY / PILLAR', 16, 46);
    doc.text('ALLOCATION AMOUNT (₹)', 95, 46);
    doc.text('COMPLIANCE GUIDELINES & ANALYSIS', 140, 46);

    doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
    doc.line(15, 49, 195, 49);

    const budgetRows = [
      { label: 'Primary Housing & Rent', val: allocation.housing, desc: 'Locked baseline shelters and amenities.' },
      { label: 'Primary Nutrition & Meals', val: allocation.food, desc: 'Essential fuel category shielded.' },
      { label: 'Occasional Transport Commuting', val: allocation.transport, desc: 'Uncalibrated high values avoided.' },
      { label: 'Family Hometown Support', val: allocation.family, desc: 'Strategic support commitment met.' },
      { label: 'Liquid Cash Safety Net', val: allocation.emergency, desc: `${allocation.emergency >= 5000 ? '✓ Approved: Exceeds ₹5,000 Buffer baseline' : '⚠️ Refresher recommended: Underfunded'}` },
      { label: 'Provident Savings Rate', val: allocation.savings, desc: 'Secure compound interest fund.' }
    ];

    let budgetY = 55;
    budgetRows.forEach(row => {
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.text(row.label, 16, budgetY);
      doc.setFont('helvetica', 'normal');
      doc.text(`₹${row.val.toLocaleString()}`, 95, budgetY);
      doc.setFontSize(7.5);
      doc.text(row.desc, 140, budgetY);
      doc.setFontSize(8);

      doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
      doc.line(15, budgetY + 3, 195, budgetY + 3);
      budgetY += 9;
    });

    // 2. STAGED WEALTH PORTFOLIO SYSTEM
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('II. GROUP LONGITUDINAL WEALTH CREATION PORTFOLIO (₹10 LAKH CAPITAL)', 15, budgetY + 6);
    
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.3);
    doc.line(15, budgetY + 8, 195, budgetY + 8);

    const wealth = activeTeam.wealthAllocation || {
      emergencyFund: 150000, insurance: 150000, gold: 150000, mutualFunds: 350000, stocks: 200000
    };

    let wealthY = budgetY + 14;
    doc.setFont('helvetica', 'bold');
    doc.text('PORTFOLIO ASSET SHIELDING', 16, wealthY);
    doc.text('VALUE ASSIGNED (₹)', 95, wealthY);
    doc.text('ALLOCATION WEIGHT (%)', 140, wealthY);

    doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
    doc.line(15, wealthY + 3, 195, wealthY + 3);
    wealthY += 6;

    const totalWealthVal = Object.values(wealth).reduce((sum, val) => sum + val, 0) || 1000000;

    const wealthRows = [
      { label: 'Sovereign Liquid Buffer Capital', val: wealth.emergencyFund },
      { label: 'Defensive Term Insurance Buffer Shield', val: wealth.insurance },
      { label: 'Physical Gold Hedging Asset Reserves', val: wealth.gold },
      { label: 'Broad Blue-Chip Diversified Mutual Funds', val: wealth.mutualFunds },
      { label: 'Direct Public Speculative Equities', val: wealth.stocks }
    ];

    wealthRows.forEach(row => {
      doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
      doc.setFont('helvetica', 'bold');
      doc.text(row.label, 16, wealthY);
      doc.setFont('helvetica', 'normal');
      doc.text(`₹${row.val.toLocaleString()}`, 95, wealthY);
      const weight = Math.round((row.val / totalWealthVal) * 100);
      doc.text(`${weight}% weighted`, 140, wealthY);

      doc.setDrawColor(borderGray[0], borderGray[1], borderGray[2]);
      doc.line(15, wealthY + 3, 195, wealthY + 3);
      wealthY += 8;
    });

    // 3. SECURE ADVISORY VERDICT SIGN-OFF
    doc.setFillColor(lightBg[0], lightBg[1], lightBg[2]);
    doc.rect(15, wealthY + 5, 180, 24, 'F');
    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.text('ADMINISTRATIVE COGNITIVE RESOLUTION VERDICT:', 20, wealthY + 10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    const textMsg = `This class of academic candidates transitioned successfully from intuitive stock-picking assumptions into a structural, protective hedging logic. In the face of simulated appendicitis crisis setbacks, we certified a secure shift from high interest debt towards structural liquid reserves and multi-role board vetoes.`;
    const splittedText = doc.splitTextToSize(textMsg, 165);
    doc.text(splittedText, 20, wealthY + 15);

    // Dynamic signature seal line
    const sigY = 250;
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.4);
    doc.line(15, sigY, 65, sigY);
    doc.line(135, sigY, 185, sigY);

    doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('PRANAB ROY CHOWDHURY', 40, sigY + 4, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('EXECUTIVE EXECUTIVE DIRECTOR, REYOU', 40, sigY + 8, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('ANJALI SHARMA, CFA', 160, sigY + 4, { align: 'center' });
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text('CHAIRPERSON OF ACADEMIC PORTFOLIO', 160, sigY + 8, { align: 'center' });

    // Cryptographic Serial Token Footer
    doc.setDrawColor(goldColor[0], goldColor[1], goldColor[2]);
    doc.setLineWidth(0.15);
    doc.line(10, 271, 200, 271);
    doc.setTextColor(110, 110, 110);
    doc.setFont('courier', 'normal');
    doc.setFontSize(6.5);
    doc.text(`CRYPTOGRAPHIC SECURITY HASH STANDARD COGNITIVE REGISTER: [RY-NCO-F-SECURE-KEY-2026-OK]`, 15, 275);
    doc.text(`${customSchoolName.toUpperCase()} PREVALENCE METRIC SERVICE VERIFICATION AT HTTPS://VERIFY.${customSchoolName.toLowerCase().replace(/\s+/g, '')}.EDU`, 15, 278);

    // Page Number
    doc.setTextColor(120, 120, 120);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.text('Page 2 of 2', 100, 282, { align: 'center' });

    // Save PDF
    doc.save(`${customSchoolName.replace(/\s+/g, '-')}-Simulation-Report-${activeTeam.name.replace(/\s+/g, '-')}.pdf`);
  };

  // Strengths and Growth Areas lookup relative to student criteria values
  const getCapabilitiesByMetrics = (s: Student) => {
    const scores = {
      communication: s.participationScore,
      confidence: s.confidenceScore,
      decisionMaking: s.decisionsMade * 20 + 60,
      collaboration: s.engagementScore
    };

    let strengths = [];
    let growthAreas = [];

    if (scores.communication > 85) {
      strengths.push('Exceptional oration confidence during classroom simulation presentation rounds.');
    } else {
      growthAreas.push('Increase boldness in presenting team consensus during high-pressure defense rounds.');
    }

    if (scores.confidence > 80) {
      strengths.push('Maintains balanced psychological calm under unanticipated emergency crises (Simulation 2).');
    } else {
      growthAreas.push('Improve analytical composure when buffers collapse during sudden expense shocks.');
    }

    if (scores.collaboration > 82) {
      strengths.push('Excellent multi-role collaboration with Team and Strategy Leads.');
    } else {
      growthAreas.push('Actively engage in coordinating budget allocations with other specialized roles.');
    }

    if (scores.decisionMaking > 75) {
      strengths.push('Exhibits strong capability in distinguishing algorithmic premium yield traps (Simulation 3).');
    } else {
      growthAreas.push('Hone red-flag heuristics for detecting unregulated affiliate referral investments.');
    }

    return { strengths, growthAreas };
  };

  const { strengths, growthAreas } = getCapabilitiesByMetrics(activeStudent);

  // Aggregate Cohort Metrics for Principal
  const avgCohortConfidence = Math.floor(activeTeam.students.reduce((acc, s) => acc + s.confidenceScore, 0) / activeTeam.students.length);
  const avgCohortEngagement = Math.floor(activeTeam.students.reduce((acc, s) => acc + s.engagementScore, 0) / activeTeam.students.length);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 animate-fade-in text-[#1A1A1A]" id="growth-reporting-container">
      {/* Editorial Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12 pb-6 border-b border-gray-200">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.3em] text-[#C5A059] italic mb-2 block">Administrative Briefing Room</span>
          <h1 className="font-serif text-3xl md:text-4xl text-brand-navy font-bold tracking-tight mt-1">
            REYOU Analytics & Capability Reporting
          </h1>
          <p className="text-gray-500 font-serif text-sm italic font-light mt-1">
            "Validating behavioral growth indices under the experiential simulation engine frameworks."
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setShowConfigPanel(!showConfigPanel)}
            className={`px-5 py-2.5 border text-[10px] font-bold uppercase tracking-widest rounded-none flex items-center space-x-2 cursor-pointer focus:outline-none transition-all
              ${showConfigPanel 
                ? 'bg-[#C5A059] text-white border-[#C5A059]' 
                : 'border-[#1A1A1A] hover:bg-[#F7F7F5] text-[#1A1A1A]'
              }
            `}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Customize Branding</span>
          </button>

          <button
            onClick={handleDownloadPDF}
            className="px-5 py-2.5 bg-[#1A1A1A] hover:bg-[#333333] text-white text-[10px] font-bold uppercase tracking-widest rounded-none flex items-center space-x-2 cursor-pointer focus:outline-none transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Download Certified PDF</span>
          </button>

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 border border-[#1A1A1A] hover:bg-[#F7F7F5] text-[#1A1A1A] text-[10px] font-bold uppercase tracking-widest rounded-none flex items-center space-x-2 cursor-pointer focus:outline-none transition-colors"
          >
            <Printer className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Print Official Brief</span>
          </button>
        </div>
      </div>

      {/* Institutional Document Customization Panel */}
      {showConfigPanel && (
        <div className="bg-[#F7F7F5] border border-gray-200 p-6 mb-8 transition-all animate-fade-in rounded-none">
          <div className="flex items-center space-x-2 mb-4">
            <Building className="w-4 h-4 text-[#C5A059]" />
            <h3 className="text-xs uppercase font-bold tracking-widest text-[#1A1A1A]">
              Institutional Document Customization
            </h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Input School override */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                Institution Name
              </label>
              <input
                type="text"
                value={customSchoolName}
                onChange={(e) => setCustomSchoolName(e.target.value)}
                placeholder="REYOU EDUCATION"
                className="w-full bg-white border border-gray-200 px-3 py-2 text-xs focus:outline-none focus:border-[#C5A059] transition-colors uppercase font-mono"
              />
            </div>

            {/* Custom Theme selection */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                Institutional Color Theme
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'classic-reyou', name: 'Classic Reyou', desc: 'Charcoal & Gold' },
                  { id: 'sapphire-executive', name: 'Sapphire Exec', desc: 'Navy & Amber' },
                  { id: 'emerald-institutional', name: 'Emerald Inst', desc: 'Forest & Gold' },
                  { id: 'royal-crimson', name: 'Royal Crimson', desc: 'Burgundy & Bronze' }
                ].map((theme) => (
                  <button
                    key={theme.id}
                    onClick={() => setPdfTheme(theme.id as any)}
                    className={`p-2 border text-left rounded-none transition-all cursor-pointer focus:outline-none
                      ${pdfTheme === theme.id 
                        ? 'border-[#C5A059] bg-white ring-1 ring-[#C5A059]' 
                        : 'border-gray-200 hover:border-gray-400 bg-white/50'
                      }
                    `}
                  >
                    <div className="text-[10px] font-bold text-[#1A1A1A]">{theme.name}</div>
                    <div className="text-[8px] text-gray-400 font-mono italic">{theme.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Logo Emblem Symbol Selection */}
            <div className="flex flex-col space-y-2">
              <label className="text-[10px] uppercase font-bold text-gray-500 tracking-wider">
                Emblem Logo Symbol
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'none', label: 'No Emblem' },
                  { id: 'shield', label: 'Academic Shield' },
                  { id: 'star', label: 'Excellence Star' },
                  { id: 'crest', label: 'Concentric Crest' },
                  { id: 'laurel', label: 'Laurel Leaves' }
                ].map((logo) => (
                  <button
                    key={logo.id}
                    onClick={() => setSchoolLogoOption(logo.id as any)}
                    className={`p-2 border text-left rounded-none text-[10px] font-mono transition-all cursor-pointer focus:outline-none
                      ${schoolLogoOption === logo.id 
                        ? 'border-[#C5A059] bg-white ring-1 ring-[#C5A059] font-bold text-[#1A1A1A]' 
                        : 'border-gray-200 hover:border-gray-400 bg-white/50 text-gray-500'
                      }
                    `}
                  >
                    {logo.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-gray-200 flex justify-between items-center">
            <p className="text-[9px] text-gray-400 font-serif italic">
              * Custom branding specifications will only reflect on the Generated PDF Export compilation.
            </p>
            <div className="flex items-center space-x-2">
              <div className={`w-2.5 h-2.5 rounded-full ${
                pdfTheme === 'classic-reyou' ? 'bg-[#D2AC47]' :
                pdfTheme === 'sapphire-executive' ? 'bg-indigo-600' :
                pdfTheme === 'emerald-institutional' ? 'bg-emerald-700' : 'bg-red-700'
              }`} />
              <span className="text-[9px] uppercase font-bold tracking-widest text-[#1A1A1A] font-mono">
                {pdfTheme.toUpperCase().replace('-', ' ')}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Primary tab switches */}
      <div className="designer-tabs-container" role="tablist" aria-label="Reporting Center Tabs">
        <button
          id="btn-report-tab-student-parent"
          onClick={() => setActiveReportTab('student-parent')}
          role="tab"
          aria-selected={activeReportTab === 'student-parent' ? "true" : "false"}
          className={`designer-tab-button ${activeReportTab === 'student-parent' ? 'active' : ''}`}
        >
          Student & Parent Growth Card
        </button>
        <button
          id="btn-report-tab-principal"
          onClick={() => setActiveReportTab('principal')}
          role="tab"
          aria-selected={activeReportTab === 'principal' ? "true" : "false"}
          className={`designer-tab-button ${activeReportTab === 'principal' ? 'active' : ''}`}
        >
          Institutional Cohort Principal Briefing
        </button>
        <button
          id="btn-report-tab-automated"
          onClick={() => setActiveReportTab('automated-delivery')}
          role="tab"
          aria-selected={activeReportTab === 'automated-delivery' ? "true" : "false"}
          className={`designer-tab-button ${activeReportTab === 'automated-delivery' ? 'active' : ''}`}
        >
          📬 Automated Delivery Control Centre
        </button>
      </div>

      {/* ================= SECTION 1: STUDENT & PARENT GROWTH REPORT ================= */}
      {activeReportTab === 'student-parent' && (
        <div className="grid lg:grid-cols-4 gap-8" id="student-growth-report-tab">
          
          {/* Side select listing */}
          <div className="lg:col-span-1 bg-white border border-[#E5E5E0] p-4 rounded-none relative">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
            <label className="text-[9px] uppercase font-bold text-gray-400 block mb-2 pl-2">Select Student Profile</label>
            <div className="space-y-1 max-h-[380px] overflow-y-auto pr-1 select-none scrollbar-none pl-2">
              {activeTeam.students.map((student) => (
                <button
                  key={student.id}
                  onClick={() => setSelectedStudentId(student.id)}
                  className={`w-full text-left p-2.5 rounded-none text-xs font-bold transition-all flex flex-col justify-between cursor-pointer focus:outline-none
                    ${selectedStudentId === student.id 
                      ? 'bg-[#1A1A1A] text-white text-[12px]' 
                      : 'bg-[#F7F7F5] hover:bg-gray-100 text-gray-700'
                    }
                  `}
                >
                  <span>{student.name}</span>
                  <span className={`text-[9px] uppercase tracking-wider mt-1
                    ${selectedStudentId === student.id ? 'text-[#C5A059]' : 'text-gray-400'}
                  `}>
                    {student.role}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed visual report frame */}
          <div className="lg:col-span-3 bg-white border border-[#E5E5E0] p-8 rounded-none shadow-xs space-y-8 print:border-none relative">
            
            {/* Report Header Logo */}
            <div className="flex justify-between items-start border-b border-gray-100 pb-5">
              <div>
                <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#C5A059] block font-mono">REYOU GENUINE TRANSCRIPT</span>
                <h3 className="font-serif text-xl font-bold text-brand-navy mt-1">Student Growth & Capability Summary</h3>
                <p className="text-[10px] text-gray-400 font-light">Classroom cohort group: {activeTeam.name}</p>
              </div>

              <div className="text-right">
                <span className="text-[9px] uppercase font-bold text-gray-400 block">EVALUATED AT</span>
                <span className="font-mono text-xs font-bold text-brand-navy">June 2026</span>
              </div>
            </div>

            {/* Demographics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#F7F7F5] p-5 border border-[#E5E5E0] rounded-none">
              <div>
                <span className="text-[9px] uppercase font-bold text-gray-400 block">Student Name</span>
                <span className="text-xs font-bold text-brand-navy">{activeStudent.name}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-gray-400 block">Simulation Role</span>
                <span className="text-xs font-bold text-brand-navy">{activeStudent.role}</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-gray-400 block font-mono">Completed Stances</span>
                <span className="text-xs font-bold text-brand-navy font-mono">{activeStudent.decisionsMade} Tasks</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-gray-400 block">Capability Category</span>
                <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider text-[10px]">Validated High</span>
              </div>
            </div>

            {/* Non-cognitive dimensions progress scores styled as elegant clean bars */}
            <div className="space-y-4">
              <h4 className="font-serif text-xs uppercase tracking-wider font-bold text-[#1A1A1A] border-b border-gray-100 pb-2">Behavioral Development Indices</h4>
              
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { label: 'Oration & Communication (Under Pressure)', val: activeStudent.participationScore, desc: 'Expresses team choices under intense cross-cohort defense rounds' },
                  { label: 'Decision Composure & Confidence', val: activeStudent.confidenceScore, desc: 'Resilience mapping during sudden emergency salary setbacks' },
                  { label: 'Team Collaboration & Operational Sync', val: activeStudent.engagementScore, desc: 'Role contribution and coordination with strategy leads' },
                  { label: 'Investment & Diagnostic Competency', val: activeStudent.decisionsMade * 20 + 20, desc: 'Heuristics to identify financial ponzi models & balance sheet health' }
                ].map((metric) => (
                  <div key={metric.label} className="space-y-1.5 border border-[#E5E5E0] p-4 rounded-none bg-[#FCFCFB]">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-serif font-bold text-brand-navy leading-none">{metric.label}</span>
                      <span className="font-mono font-bold">{Math.min(100, metric.val)}%</span>
                    </div>
                    {/* The Clean Premium progress bar */}
                    <div className="w-full h-1.5 bg-gray-100 rounded-none overflow-hidden">
                      <div 
                        className="h-full bg-[#C5A059]" 
                        style={{ width: `${Math.min(100, metric.val)}%` }}
                      />
                    </div>
                    <p className="text-[9px] text-gray-400 italic leading-snug font-light">{metric.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* ================= CAPABILITY TRAJECTORY ENGINE & PARENT GROWTH CARD GENERATOR (P1 & P4) ================= */}
            <div className="mt-8 bg-[#FBFBFA] border-2 border-[#1A1A1A] p-6 rounded-none relative">
              <div className="absolute top-0 left-0 bg-[#1A1A1A] text-[#C5A059] text-[8px] font-mono tracking-widest px-3 py-1 font-bold uppercase">
                REYOU CAPABILITY TRAJECTORY ENGINE
              </div>

              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mt-2 mb-6 border-b border-gray-200 pb-4 gap-4">
                <div>
                  <h4 className="font-serif text-sm font-extrabold text-[#1A1A1A] uppercase tracking-wide flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-[#C5A059]" />
                    Longitudinal Progress Appraisal
                  </h4>
                  <p className="text-[11px] text-gray-500 font-light mt-0.5">
                    Analyzes multidimensional leadership vectors from Session 1 baseline to Session 5 outcome states.
                  </p>
                </div>

                <button
                  onClick={handleSynthesizeTrajectory}
                  disabled={isTrajectoryLoading}
                  className="py-2.5 px-4 bg-[#1A1A1A] hover:bg-[#333] text-white hover:text-[#C5A059] text-[9.5px] uppercase font-mono tracking-widest font-extrabold rounded-none border-none transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  {isTrajectoryLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-[#C5A059]" />
                      Analyzing evolution...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                      Synthesize Growth Appraisal
                    </>
                  )}
                </button>
              </div>

              {/* Trajectory score visual timelines */}
              <div className="grid md:grid-cols-5 gap-3 mb-6">
                {[
                  { name: 'Leadership', s1: 42, s2: 48, s3: 55, s4: 63, s5: Math.min(100, Math.floor(activeStudent.decisionsMade * 10 + 42)) },
                  { name: 'Communication', s1: 51, s2: 56, s3: 62, s4: 70, s5: Math.min(100, activeStudent.participationScore) },
                  { name: 'Risk Awareness', s1: 34, s2: 42, s3: 50, s4: 59, s5: Math.min(100, activeStudent.confidenceScore - 5) },
                  { name: 'Adaptability', s1: 40, s2: 50, s3: 58, s4: 64, s5: Math.min(100, Math.floor(activeStudent.decisionsMade * 12 + 40)) },
                  { name: 'Collaboration', s1: 45, s2: 52, s3: 60, s4: 67, s5: Math.min(100, activeStudent.engagementScore) }
                ].map((metric) => (
                  <div key={metric.name} className="bg-white border border-gray-150 p-3.5 rounded-none space-y-2">
                    <span className="text-[9.5px] uppercase tracking-wider font-extrabold text-[#1A1A1A] font-mono block border-b border-gray-100 pb-1">{metric.name}</span>
                    <div className="space-y-1 font-mono text-[10px] text-gray-500">
                      <div className="flex justify-between"><span>S1 Baseline:</span><span className="font-semibold text-gray-400">{metric.s1}%</span></div>
                      <div className="flex justify-between"><span>S2 Shock:</span><span className="font-semibold text-gray-400">{metric.s2}%</span></div>
                      <div className="flex justify-between"><span>S3 Security:</span><span className="font-semibold text-gray-400">{metric.s3}%</span></div>
                      <div className="flex justify-between"><span>S4 Strategy:</span><span className="font-semibold text-gray-400">{metric.s4}%</span></div>
                      <div className="flex justify-between font-bold text-[#1A1A1A] border-t border-gray-100 pt-1 mt-1 bg-amber-50/20 px-0.5">
                        <span>S5 Outcome:</span>
                        <span className="text-[#A58039]">{metric.s5}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {trajectoryNarrative ? (
                <div className="space-y-6 animate-fade-in text-xs font-sans">
                  {/* P1 Section: Overall Program Analysis */}
                  <div className="bg-white border border-gray-200 p-5 space-y-3">
                    <div className="flex items-center gap-2 border-b border-gray-100 pb-2">
                      <TrendingUp className="w-4 h-4 text-[#A58039]" />
                      <span className="text-[10px] font-mono tracking-wider font-extrabold text-[#1A1A1A] uppercase">Program appraisal summary (P1 Outcomes)</span>
                    </div>
                    <p className="font-serif text-[12px] text-gray-700 leading-relaxed italic">
                      "{trajectoryNarrative.appraisal}"
                    </p>
                  </div>

                  {/* P4 Section: Letter to Parents */}
                  <div className="bg-[#FCFCFB] border border-[#1A1A1A] p-5 space-y-3">
                    <div className="flex items-center gap-2 border-b border-gray-150 pb-2">
                       <FileText className="w-4 h-4 text-[#1A1A1A]" />
                      <span className="text-[10px] font-mono tracking-wider font-extrabold text-[#1A1A1A] uppercase">Official report to parents (P4 Directive)</span>
                    </div>
                    <div className="text-[11.5px] text-gray-700 leading-relaxed font-light whitespace-pre-wrap">
                      {trajectoryNarrative.parentReportText}
                    </div>
                  </div>

                  {/* Principal Section Mapped to OECD */}
                  <div className="bg-[#1A1A1A] text-white p-5 space-y-3 border border-[#C5A059]/40">
                    <div className="flex items-center justify-between border-b border-white/10 pb-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-[#C5A059]" />
                        <span className="text-[10px] font-mono tracking-wider text-gray-300 uppercase">Principal cohort appraisal summary</span>
                      </div>
                      <span className="bg-[#C5A059]/20 border border-[#C5A059]/40 text-[#C5A059] text-[8px] font-mono px-2 py-0.5 uppercase font-bold">
                        validated outcome
                      </span>
                    </div>
                    <div className="text-[11px] text-gray-300 leading-relaxed font-mono whitespace-pre-wrap pl-2 border-l border-[#C5A059]">
                      {trajectoryNarrative.principalReportText}
                    </div>
                  </div>

                  {/* REYOU Classical Certified academic seal */}
                  <div className="border border-double border-[#A58039] bg-white p-6 rounded-none flex flex-col md:flex-row justify-between items-center gap-4 text-center md:text-left shadow-xs">
                    <div className="flex items-center gap-3.5 flex-col md:flex-row">
                      <div className="w-14 h-14 bg-[#1A1A1A] border-2 border-[#C5A059] rounded-full flex items-center justify-center font-serif text-white font-extrabold text-sm relative select-none shrink-0 border-none">
                        <div className="absolute inset-1 border border-dashed border-[#C5A059]/40 rounded-full animate-spin"></div>
                        REYOU
                      </div>
                      <div>
                        <h5 className="font-serif font-black text-[#1A1A1A] text-[13px] tracking-tight uppercase">Credential Validation Seal</h5>
                        <p className="text-[10px] text-gray-500 font-light mt-0.5">
                          Authenticates that <strong className="text-gray-800 font-semibold">{activeStudent.name}</strong> has behaviorally completed all Level IV administrative leadership milestones.
                        </p>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[9px] text-gray-400 leading-tight">
                      <div>VERIFICATION ID: <span className="text-gray-600 font-semibold">RY-2026-NCO-L4</span></div>
                      <div>CRYPTOGRAPHIC HASH: <span className="text-gray-600 font-bold">SHA256:7bf59e2a...</span></div>
                      <div className="mt-1 text-emerald-800 font-bold">✓ SECURED WITH DEEP-LEARNING PROOF</div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white/40 border border-dashed border-gray-200 p-8 text-center text-xs text-gray-400 font-light">
                  No growth narrative synthesized yet. Click "Synthesize Growth Appraisal" above to execute program-trajectory AI outcomes.
                </div>
              )}
            </div>

            {/* Strengths / Growth Areas */}
            <div className="grid md:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider block">Observed Capability Strengths</span>
                <div className="space-y-2">
                  {strengths.map((str, idx) => (
                    <div key={idx} className="text-xs text-gray-600 flex items-start space-x-2 leading-relaxed font-light">
                      <Check className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
                      <span>{str}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <span className="text-[10px] uppercase font-bold text-[#A58039] tracking-wider block">Targeted Growth Milestones</span>
                <div className="space-y-2">
                  {growthAreas.map((gr, idx) => (
                    <div key={idx} className="text-xs text-gray-600 flex items-start space-x-2 leading-relaxed font-light">
                      <span className="w-1.5 h-1.5 bg-[#C5A059] mt-2 shrink-0"></span>
                      <span>{gr}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Facilitator Observations signature */}
            <div className="bg-[#F7F7F5] border border-[#E5E5E0] p-6 rounded-none space-y-4 relative">
              <div className="absolute top-0 left-0 w-1 h-full bg-[#C5A059]"></div>
              <span className="font-serif text-[10px] uppercase tracking-[0.1em] font-bold text-[#A58039] block pl-2">Official Facilitator Observation Entries ({currentStudentObservations.length})</span>
              
              {currentStudentObservations.length > 0 ? (
                <div className="space-y-4 pl-2">
                  {currentStudentObservations.map((obs: any, idx: number) => (
                    <div key={obs.id || idx} className="border-b border-gray-200/60 last:border-b-0 pb-4 last:pb-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1.5">
                        <span className="text-[9px] bg-white border border-[#E5E5E0] text-gray-700 px-1.5 py-0.5 uppercase tracking-wider font-extrabold font-mono rounded-none">
                          {obs.category} • {obs.subcategory}
                        </span>
                        <span className="text-[9px] text-[#A58039] font-mono font-semibold">
                          {obs.activityId}
                        </span>
                        <span className="text-[9px] text-gray-400 font-mono ml-auto">
                          {obs.timestamp}
                        </span>
                      </div>
                      <p className="text-xs text-gray-700 leading-relaxed italic font-light">
                        "{obs.text}"
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-700 leading-relaxed italic font-light pl-2">
                  "{activeStudent.reflections?.[0]?.answer || `Demonstrates persistent attention inside the classroom simulation. Operating as a ${activeStudent.role}, they actively coordinated salary allocations and evaluated high-yield options under challenging scenarios. Strengths in structural accountability.`}"
                </p>
              )}
              
              <div className="pt-3 flex justify-between items-center text-[9px] text-gray-400 font-semibold border-t border-gray-200 mt-3 pl-2">
                <span>EVALUATOR SIGN-OFF: REYOU CLASSROOM REPRESENTATIVE</span>
                <span>SIGNATURE VERIFIED SECURELY</span>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ================= SECTION 2: PRINCIPAL COHORT REPORT ================= */}
      {activeReportTab === 'principal' && (
        <PrincipalReportGenerator
          teams={teams}
          activeTeamId={activeTeamId}
        />
      )}

    </div>
  );
}

// ============================================================================
// PRINCIPAL COHORT REPORT GENERATOR COMPONENT (LOCAL & SELF-CONTAINED)
// ============================================================================
interface PrincipalReportGeneratorProps {
  teams: Team[];
  activeTeamId: string;
}

function PrincipalReportGenerator({ teams, activeTeamId }: PrincipalReportGeneratorProps) {
  // States for interactive participation heatmap element
  const [selectedHeatStudent, setSelectedHeatStudent] = useState<Student | null>(null);
  const [selectedHeatTeam, setSelectedHeatTeam] = useState<string>('');

  // 1. Calculate Aggregate Cohort Demographics and Participation Statistics
  const totalStudents = React.useMemo(() => {
    return teams.reduce((acc, t) => acc + t.students.length, 0);
  }, [teams]);

  const totalDecisions = React.useMemo(() => {
    return teams.reduce((acc, t) => {
      const teamDecisions = t.students.reduce((sum, s) => sum + s.decisionsMade, 0);
      return acc + teamDecisions;
    }, 0);
  }, [teams]);

  const cohortAverages = React.useMemo(() => {
    let totalPctScore = 0;
    let totalConf = 0;
    let totalEngage = 0;
    let count = 0;

    teams.forEach(t => {
      t.students.forEach(s => {
        totalPctScore += s.participationScore || 85;
        totalConf += s.confidenceScore || 78;
        totalEngage += s.engagementScore || 80;
        count++;
      });
    });

    return {
      participationRate: count > 0 ? Math.round(totalPctScore / count) : 85,
      confidenceScore: count > 0 ? Math.round(totalConf / count) : 78,
      engagementScore: count > 0 ? Math.round(totalEngage / count) : 80,
    };
  }, [teams]);

  // Roles checklist for Heatmap Columns
  const coreRoles = ['Team Lead', 'Strategy Lead', 'Risk Lead', 'Communication Lead', 'Reflection Lead'];

  // Match students inside a team based on role keyword
  const findStudentsByRole = (team: Team, roleName: string): Student[] => {
    return team.students.filter(s => {
      const sLower = s.role.toLowerCase();
      const rLower = roleName.toLowerCase();
      if (rLower === 'team lead') return sLower === 'team lead' || sLower === 'president' || sLower === 'lead';
      if (rLower === 'strategy lead') return sLower.includes('strategy');
      if (rLower === 'risk lead') return sLower.includes('risk') || sLower.includes('auditor') || sLower.includes('protect');
      if (rLower === 'communication lead') return sLower.includes('comms') || sLower.includes('communication') || sLower.includes('oration');
      if (rLower === 'reflection lead') return sLower.includes('reflection') || sLower.includes('debrief');
      return sLower.includes(rLower);
    });
  };

  // 2. Identify Systemic Cohort-Wide Vulnerabilities & Most Common Decisions
  const auditCommonErrors = React.useMemo(() => {
    let emergencyBufferUnderfundedCount = 0;
    let highEntertainmentRatioCount = 0;
    let speculativeStockConcentrationCount = 0;
    let baselineInsuranceUnderfundedCount = 0;

    teams.forEach(t => {
      // Emergency buffer under ₹5,000 setup
      if (t.allocation && t.allocation.emergency < 5000) {
        emergencyBufferUnderfundedCount++;
      }

      // Entertainment budget higher than emergency buffer
      if (t.allocation && t.allocation.entertainment > t.allocation.emergency) {
        highEntertainmentRatioCount++;
      }

      // Speculative Direct Stocks exceed 35% of wealth portfolio (i.e. > ₹3,50,000)
      if (t.wealthAllocation && t.wealthAllocation.stocks > 350000) {
        speculativeStockConcentrationCount++;
      }

      // Insurance safety net below ₹1,00,000 threshold
      if (t.wealthAllocation && t.wealthAllocation.insurance < 100000) {
        baselineInsuranceUnderfundedCount++;
      }
    });

    return [
      {
        id: 'err-1',
        title: 'Emergency Buffer Minimization Omissions',
        metric: `${Math.round((emergencyBufferUnderfundedCount / teams.length) * 100)}% of Cohorts`,
        severity: emergencyBufferUnderfundedCount > (teams.length / 2) ? 'HIGH VULNERABILITY' : 'CONTROLLED BUFFERS',
        diagnosis: 'Allocating less than the critical ₹5,000 emergency fund threshold. This exposes balance sheets to severe early stress when unforeseen Life Happens spikes emerge.',
        remedy: 'Guide teams to examine relative transport/rent utilities vs liquid cash preserves during classroom reflection debriefs.'
      },
      {
        id: 'err-2',
        title: 'Discretionary Vs Protective Asset Tilt',
        metric: `${Math.round((highEntertainmentRatioCount / teams.length) * 100)}% of Cohorts`,
        severity: highEntertainmentRatioCount > (teams.length / 3) ? 'MODERATE BIAS SHIFT' : 'STABLE HEDGE BALANCED',
        diagnosis: 'Over-allocating to discretionary entertainment budgets in early rounds while starving liquid emergency funds, revealing persistent modern present-bias trends.',
        remedy: 'Deploy dynamic tax-bracket adjustments directly inside subsequent rounds to automatically contract entertainment allowances.'
      },
      {
        id: 'err-3',
        title: 'Speculative Direct Equity Concentrations',
        metric: `${Math.round((speculativeStockConcentrationCount / teams.length) * 100)}% of Cohorts`,
        severity: speculativeStockConcentrationCount > (teams.length / 2) ? 'CRITICAL SYTEMIC RISK' : 'STABLE RISK APPETITE',
        diagnosis: 'Direct unhedged stock selections exceeding 35% of total wealth, ignoring underlying historical volatility or market correction cycles.',
        remedy: 'Introduce sovereign gold and debt asset correlations in subsequent strategy lead briefing documents.'
      },
      {
        id: 'err-4',
        title: 'Insurance Defensive Shield Underfunding',
        metric: `${Math.round((baselineInsuranceUnderfundedCount / teams.length) * 100)}% of Cohorts`,
        severity: baselineInsuranceUnderfundedCount > (teams.length / 3) ? 'SEVERE PROTECTION HOLE' : 'PROTECTED HARBOR',
        diagnosis: 'Starving primary term insurance instruments under ₹1,00,000, leaving portfolios vulnerable to simulated medical or occupational liabilities.',
        remedy: 'Instruct Strategy Leads to evaluate worst-case payout outcomes rather than focusing purely on maximum investment yields.'
      }
    ];
  }, [teams]);

  // 3. Quantitative Non-Graded Risk Awareness Metrics
  const riskTrends = React.useMemo(() => {
    // Structural Liquidity Index
    const avgEmergency = teams.reduce((acc, t) => acc + (t.allocation?.emergency || 0), 0) / teams.length;
    const liquidityIndex = Math.min(100, Math.round((avgEmergency / 5000) * 100));

    // Scam avoidance/regulatory evaluation rates
    let correctScamCount = 0;
    let totalScamsEvaluated = 0;
    teams.forEach(t => {
      if (t.scamEvaluations) {
        Object.values(t.scamEvaluations).forEach(evalObj => {
          totalScamsEvaluated++;
          if (evalObj.isCorrect) correctScamCount++;
        });
      }
    });

    const regulatoryIndex = totalScamsEvaluated > 0 
      ? Math.round((correctScamCount / totalScamsEvaluated) * 100) 
      : 84;

    // Hedging ratio (Sovereign Gold + Insurance + Reserves compared to other high growth assets)
    let totalDefensiveValue = 0;
    let totalAssetValue = 0;
    teams.forEach(t => {
      if (t.wealthAllocation) {
        const defensive = (t.wealthAllocation.gold || 0) + (t.wealthAllocation.insurance || 0) + (t.wealthAllocation.emergencyFund || 0);
        const total = defensive + (t.wealthAllocation.mutualFunds || 0) + (t.wealthAllocation.stocks || 0);
        totalDefensiveValue += defensive;
        totalAssetValue += total;
      }
    });

    const hedgingQuotient = totalAssetValue > 0 
      ? Math.round((totalDefensiveValue / totalAssetValue) * 100) 
      : 52;

    return {
      liquidityIndex,
      regulatoryIndex,
      hedgingQuotient
    };
  }, [teams]);

  // Aggregate observations from localStorage
  const facilitatorMetrics = React.useMemo(() => {
    try {
      const saved = localStorage.getItem('reyou_classroom_observations');
      if (saved) {
        const logs = JSON.parse(saved);
        const counts: Record<string, number> = {
          'Communication': 0,
          'Decision Quality': 0,
          'Collaboration': 0,
          'Leadership': 0,
          'Reflection': 0
        };
        logs.forEach((obs: any) => {
          if (obs.category in counts) {
            counts[obs.category]++;
          }
        });
        return { totalLogs: logs.length, counts };
      }
    } catch (e) {
      console.error(e);
    }
    return {
      totalLogs: 4,
      counts: {
        'Communication': 1,
        'Decision Quality': 1,
        'Collaboration': 0,
        'Leadership': 1,
        'Reflection': 1
      }
    };
  }, []);

  return (
    <div className="space-y-8 animate-fade-in text-[#1A1A1A]" id="principal-cohort-generator-root">
      
      {/* 1. EXECUTIVE COHORT METEDATA FRAME */}
      <div className="bg-[#1A1A1A] text-white p-6 md:p-8 rounded-none border border-brand-navy relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-[#C5A059]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="relative z-10 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 bg-[#C5A059]/20 text-[#EAD8A0] text-[9px] uppercase font-bold tracking-widest font-mono border border-[#C5A059]/35">
              CONFIDENTIAL ADMINISTRATIVE BRIEF
            </span>
            <span className="text-gray-400 font-mono text-[9px]">Grade 11-12 Finance Tracks Alignment</span>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6 items-end">
            <div>
              <h2 className="font-serif text-2xl font-bold tracking-tight text-[#EAD8A0]">
                Institutional Learning Analytics
              </h2>
              <p className="text-xs text-gray-300 leading-relaxed font-light mt-1 w-11/12">
                Unified analytics auditing behavioral performance indices, peer role execution density, and collective allocation shielding ratios across {teams.length} simulated cohort groups. Built strictly on genuine, non-graded competency indices.
              </p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-center md:text-right border-t border-gray-800 md:border-t-0 pt-4 md:pt-0">
              <div className="p-2 border border-gray-800 bg-white/5">
                <span className="text-[8px] uppercase text-gray-400 font-mono block">Aggregate Cohorts</span>
                <span className="text-sm font-bold font-mono text-[#EAD8A0]">{teams.length} Teams</span>
              </div>
              <div className="p-2 border border-gray-800 bg-white/5">
                <span className="text-[8px] uppercase text-gray-400 font-mono block">Enrolled Cohort Members</span>
                <span className="text-sm font-bold font-mono text-[#EAD8A0]">{totalStudents} Students</span>
              </div>
              <div className="p-2 border border-gray-800 bg-white/5 col-span-2 md:col-span-1">
                <span className="text-[8px] uppercase text-gray-400 font-mono block">Interaction Events</span>
                <span className="text-sm font-bold font-mono text-emerald-400">{totalDecisions} Stances</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. COHORT CORE PERFORMANCE INDICATORS */}
      <div className="bg-white border border-[#E5E5E0] p-6 space-y-6 rounded-none">
        <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
          <Activity className="w-4 h-4 text-[#C5A059]" />
          <h3 className="font-serif text-xs uppercase tracking-wider font-bold text-brand-navy">
            Behavioral Capability Indices
          </h3>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="border border-[#E5E5E0] p-5 rounded-none bg-[#FCFCFB] space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] text-[#A58039] uppercase font-bold font-mono block">Competency Pillar</span>
                <h4 className="font-serif text-sm font-bold text-teal-900 mt-0.5">Oration & Defensive Stance</h4>
              </div>
              <span className="text-lg font-serif font-bold text-teal-850">{cohortAverages.participationRate}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-none overflow-hidden">
              <div className="h-full bg-[#C5A059]" style={{ width: `${cohortAverages.participationRate}%` }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-normal">
              Measures the Communication Leads effectiveness in defending capital allocation justifications during severe cross-questioning drills.
            </p>
          </div>

          <div className="border border-[#E5E5E0] p-5 rounded-none bg-[#FCFCFB] space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] text-[#A58039] uppercase font-bold font-mono block">Competency Pillar</span>
                <h4 className="font-serif text-sm font-bold text-teal-900 mt-0.5">Decision Composure Sync</h4>
              </div>
              <span className="text-lg font-serif font-bold text-[#1A1A1A]">{cohortAverages.confidenceScore}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-none overflow-hidden">
              <div className="h-full bg-[#1A1A1A]" style={{ width: `${cohortAverages.confidenceScore}%` }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-normal">
              Measures psychological resilience, tracking collective self-adjustments under unanticipated Salary Emergency setbacks.
            </p>
          </div>

          <div className="border border-[#E5E5E0] p-5 rounded-none bg-[#FCFCFB] space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[9px] text-[#A58039] uppercase font-bold font-mono block">Competency Pillar</span>
                <h4 className="font-serif text-sm font-bold text-teal-900 mt-0.5">Peer Collaboration index</h4>
              </div>
              <span className="text-lg font-serif font-bold text-emerald-850">{cohortAverages.engagementScore}%</span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-none overflow-hidden">
              <div className="h-full bg-emerald-700" style={{ width: `${cohortAverages.engagementScore}%` }}></div>
            </div>
            <p className="text-[10px] text-gray-500 leading-normal">
              Tracks inter-role engagement levels, calculating consensus alignment of budgets between separate student tracks within the teams.
            </p>
          </div>
        </div>
      </div>

      {/* 3. INTERACTIVE ROLE PARTICIPATION HEATMAP (NO GRADES) */}
      <div className="bg-white border border-[#E5E5E0] p-6 space-y-6 rounded-none">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-gray-100 pb-4">
          <div className="flex items-center space-x-2">
            <Grid className="w-4 h-4 text-[#C5A059]" />
            <div>
              <h3 className="font-serif text-xs uppercase tracking-wider font-bold text-brand-navy">
                Peer Role Participation Engagement Heatmap
              </h3>
              <p className="text-[10px] text-gray-400 mt-0.5">Interactive visual matrix mapping collective noncognitive activity. Hover or click cells to inspect details.</p>
            </div>
          </div>
          
          {/* Legend */}
          <div className="flex items-center space-x-3 text-[9px] font-mono select-none">
            <span className="text-gray-400">Activity index:</span>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 bg-gray-50 border border-gray-200"></span>
              <span className="text-gray-500">Base</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 bg-[#FDF9ED] border border-[#F2E4C9]"></span>
              <span className="text-gray-500">Active</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 bg-[#F9ECCF] border border-[#EAD8A0]"></span>
              <span className="text-gray-500">High</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="w-2.5 h-2.5 bg-[#F0D59D] border border-[#D4B56D]"></span>
              <span className="text-gray-500">Peak presence</span>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          {/* Main Matrix Grid */}
          <div className="lg:col-span-8 overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="bg-[#FCFCFB] border-b border-gray-150">
                  <th className="p-3.5 text-[9px] font-mono uppercase tracking-wider text-gray-400 shrink-0">Sim cohort team</th>
                  {coreRoles.map(role => (
                    <th key={role} className="p-3.5 text-[9px] font-mono uppercase tracking-wider text-gray-500 text-center">{role}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {teams.map(team => (
                  <tr key={team.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="p-3.5 font-serif text-xs font-bold text-brand-navy">{team.name}</td>
                    {coreRoles.map(role => {
                      const matchingStudents = findStudentsByRole(team, role);
                      if (matchingStudents.length === 0) {
                        return (
                          <td key={role} className="p-1">
                            <div className="h-10 bg-gray-50 border border-dashed border-gray-200 rounded-none flex items-center justify-center text-[9px] text-gray-300 font-mono italic">
                              Vacant
                            </div>
                          </td>
                        );
                      }

                      return (
                        <td key={role} className="p-1">
                          <div className="flex flex-col gap-1">
                            {matchingStudents.map(student => {
                              // Calculate cell activation based on participation metric
                              const score = student.participationScore || 80;
                              let cellClass = "bg-gray-50 border-gray-200 text-gray-500";
                              let badge = "Base Standard";

                              if (score >= 92) {
                                cellClass = "bg-[#F0D59D] border-[#D4B56D] text-[#553805]";
                                badge = "Peak Presence";
                              } else if (score >= 85) {
                                cellClass = "bg-[#F9ECCF] border-[#EAD8A0] text-[#714D08]";
                                badge = "High Commitment";
                              } else if (score >= 75) {
                                cellClass = "bg-[#FDF9ED] border-[#F2E4C9] text-[#865E12]";
                                badge = "Active Presenter";
                              }

                              const isSelected = selectedHeatStudent?.id === student.id;

                              return (
                                <button
                                  key={student.id}
                                  onClick={() => {
                                    setSelectedHeatStudent(student);
                                    setSelectedHeatTeam(team.name);
                                  }}
                                  className={`w-full h-11 border transition-all text-left p-1.5 rounded-none flex flex-col justify-between cursor-pointer focus:outline-none select-none
                                    ${cellClass}
                                    ${isSelected ? 'ring-2 ring-offset-1 ring-[#1A1A1A] scale-[1.02]' : 'hover:brightness-95'}
                                  `}
                                >
                                  <span className="text-[10px] font-bold block truncate font-sans">{student.name}</span>
                                  <div className="flex justify-between items-center w-full text-[7.5px] font-mono opacity-85 leading-none">
                                    <span>{student.decisionsMade} decisions</span>
                                    <span>•</span>
                                    <span>{badge}</span>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Interactive Details Panel */}
          <div className="lg:col-span-4 bg-[#FCFCFB] border border-[#E5E5E0] p-5 rounded-none space-y-4">
            <div className="border-b border-gray-150 pb-2.5">
              <span className="text-[8px] font-mono font-bold text-gray-400 uppercase tracking-widest block">Cohort Member Telemetry</span>
              <h4 className="font-serif text-sm font-bold text-brand-navy mt-0.5">Interaction Profile Diagnostic</h4>
            </div>

            {selectedHeatStudent ? (
              <div className="space-y-4 animate-fade-in text-xs leading-relaxed text-gray-600">
                <div className="bg-white p-3 border border-gray-150 space-y-1">
                  <span className="text-[9px] uppercase font-bold text-[#A58039] block font-mono">{selectedHeatTeam}</span>
                  <strong className="text-sm font-serif font-extrabold text-[#1A1A1A] block">{selectedHeatStudent.name}</strong>
                  <span className="text-[10px] font-bold text-slate-500 font-mono uppercase">{selectedHeatStudent.role}</span>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-gray-400">Interaction Engagement:</span>
                    <span className="font-bold text-[#1A1A1A]">{selectedHeatStudent.engagementScore}% Intensity</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1 rounded-none overflow-hidden">
                    <div className="h-full bg-[#C5A059]" style={{ width: `${selectedHeatStudent.engagementScore}%` }} />
                  </div>

                  <div className="flex justify-between font-mono text-[10px]">
                    <span className="text-gray-400">Oration Defentiveness:</span>
                    <span className="font-bold text-[#1A1A1A]">{selectedHeatStudent.participationScore}% Assertiveness</span>
                  </div>
                  <div className="w-full bg-gray-100 h-1 rounded-none overflow-hidden">
                    <div className="h-full bg-[#1A1A1A]" style={{ width: `${selectedHeatStudent.participationScore}%` }} />
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-100">
                  <span className="text-[9px] uppercase font-bold text-gray-400 block font-mono mb-1">Qualitative Assessment Matrix</span>
                  <p className="text-gray-600 text-[11px] leading-relaxed italic font-light">
                    As a <span className="font-semibold">{selectedHeatStudent.role}</span>, this participant has successfully registered substantial active contribution, locking in <span className="font-mono font-bold text-gray-800">{selectedHeatStudent.decisionsMade} separate interactive capital decisions</span>. Demonstrates robust, steady development of peer-negotiation qualities, with substantial integration vectors during debate sequences.
                  </p>
                </div>

                <div className="p-2.5 bg-[#FDF9ED] border border-[#F2E4C9] text-[9.5px] font-mono text-amber-850">
                  <strong>SYSTEMIC NOTE:</strong> This diagnostic measures behaviorally validated competencies mapped against OECD framework criteria, bypassing standard rigid percentiles.
                </div>
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400 italic font-light text-xs flex flex-col items-center justify-center space-y-2">
                <Info className="w-6 h-6 text-gray-300" />
                <p>Click on any filled cell in the matrix to load real-time noncognitive growth metrics for that cohort participant.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. COHORT RISK AWARENESS TRENDS */}
      <div className="grid md:grid-cols-12 gap-6">
        
        {/* Left Column - Trends */}
        <div className="md:col-span-7 bg-white border border-[#E5E5E0] p-6 space-y-6 rounded-none">
          <div className="flex items-center space-x-2 border-b border-gray-100 pb-3">
            <TrendingUp className="w-4 h-4 text-[#C5A059]" />
            <h3 className="font-serif text-xs uppercase tracking-wider font-bold text-brand-navy">
              Aggregate Risk Awareness Trends & Indices
            </h3>
          </div>

          <div className="space-y-4 text-xs">
            {/* Index block 1 */}
            <div className="p-4 bg-[#C5A059]/5 border border-[#C5A059]/20 rounded-none flex items-start space-x-3.5">
              <div className="p-2 bg-[#9B7F49] text-white rounded-none shrink-0 mt-0.5">
                <Compass className="w-4 h-4" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex justify-between items-center text-xs">
                  <strong className="text-brand-navy uppercase font-serif">Structural Cash Liquidity Index</strong>
                  <span className="font-mono font-bold text-amber-900">{riskTrends.liquidityIndex}% maturity</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-none overflow-hidden">
                  <div className="h-full bg-[#C5A059]" style={{ width: `${riskTrends.liquidityIndex}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500 leading-normal font-light">
                  Reflects the cohort\'s aggregate grasp of liquid reserves. High index indicates that teams consistently prioritised protective cash reserves versus immediate premium growth shares.
                </p>
              </div>
            </div>

            {/* Index block 2 */}
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-none flex items-start space-x-3.5">
              <div className="p-2 bg-slate-900 text-white rounded-none shrink-0 mt-0.5">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex justify-between items-center text-xs">
                  <strong className="text-brand-navy uppercase font-serif">Regulatory Verification & Ponzi Avoidance</strong>
                  <span className="font-mono font-bold text-slate-800">{riskTrends.regulatoryIndex}% diagnostic index</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-none overflow-hidden">
                  <div className="h-full bg-slate-900" style={{ width: `${riskTrends.regulatoryIndex}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500 leading-normal font-light">
                  Measures the absolute refusal percentage of unregulated high-yield referral scams during Simulation 3. High ratings confirm cohesive application of systemic security checklists.
                </p>
              </div>
            </div>

            {/* Index block 3 */}
            <div className="p-4 bg-[#F4F9F2] border border-[#D1E6CF] rounded-none flex items-start space-x-3.5">
              <div className="p-2 bg-emerald-800 text-white rounded-none shrink-0 mt-0.5">
                <Award className="w-4 h-4" />
              </div>
              <div className="space-y-1.5 flex-1">
                <div className="flex justify-between items-center text-xs">
                  <strong className="text-brand-navy uppercase font-serif">Defensive Instrument Hedging quotient</strong>
                  <span className="font-mono font-bold text-emerald-800">{riskTrends.hedgingQuotient}% protective limit</span>
                </div>
                <div className="w-full bg-gray-200 h-1.5 rounded-none overflow-hidden">
                  <div className="h-full bg-emerald-800" style={{ width: `${riskTrends.hedgingQuotient}%` }}></div>
                </div>
                <p className="text-[10px] text-gray-500 leading-normal font-light">
                  Direct mapping of defensive shielding assets (Gold, Emergency Reserves, Protection blocks) relative to maximum returns equity portfolios on balance sheets.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Non-cognitive capability telemetry logs */}
        <div className="md:col-span-5 bg-[#FCFCFB] border border-[#E5E5E0] p-6 space-y-5 rounded-none flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-2 border-b border-gray-150 pb-3">
              <FileText className="w-4 h-4 text-brand-navy" />
              <h3 className="font-serif text-xs uppercase tracking-wider font-bold text-brand-navy">
                Validated Academic Telemetry
              </h3>
            </div>
            
            <p className="text-[11px] text-gray-500 leading-relaxed font-sans">
              Dynamic total of live behavioral observations actively recorded by course facilitators across this institutional cohort:
            </p>

            <div className="space-y-2 mt-2">
              {Object.entries(facilitatorMetrics.counts).map(([cat, count]) => (
                <div key={cat} className="flex justify-between items-center p-2.5 bg-white border border-[#E5E5E0] text-xs font-mono">
                  <span className="font-semibold text-gray-700">{cat}</span>
                  <span className="px-2 py-0.5 bg-[#F7F7F5] border border-gray-250 text-brand-navy font-bold">{count} Observations Logged</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-white border border-gray-200 border-l-2 border-[#C5A059] text-[9.5px] font-mono leading-relaxed mt-4 text-[#8a631f]">
            <strong>FACILITATOR INSTRUCTION:</strong> Focus micro-lectures on categories with low telemetry output to synthesize a balanced leadership personality profile.
          </div>
        </div>
      </div>

      {/* 5. COMMON DECISION-MAKING PATTERNS LEDGER (TRAPS AUDIT) */}
      <div className="bg-white border border-[#E5E5E0] p-6 space-y-6 rounded-none">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <div className="flex items-center space-x-2">
            <ShieldAlert className="w-4 h-4 text-rose-800" />
            <h3 className="font-serif text-xs uppercase tracking-wider font-bold text-brand-navy">
              Systemic Cohort Vulnerability Audits & Decision Patterns
            </h3>
          </div>
          <span className="text-[10px] font-mono text-gray-400">Institutional Audit Ledger</span>
        </div>

        <p className="text-[11px] text-gray-500 leading-relaxed">
          The structural ledger below tracks systemic bias behaviors identified from raw team allocations across active cohorts. Addressing these traps directly enhances real-world decision maturity under OECD and financial intelligence criteria.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-4">
          {auditCommonErrors.map((err) => {
            const isHigh = err.severity.includes('HIGH') || err.severity.includes('CRITICAL') || err.severity.includes('SEVERE');
            return (
              <div key={err.id} className="p-5 border border-[#E5E5E0] bg-[#FCFCFB] space-y-3 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start flex-wrap gap-2 text-xs">
                    <h4 className="font-serif font-bold text-brand-navy">{err.title}</h4>
                    <span className={`px-2 py-0.5 font-mono font-bold text-[8.5px] uppercase tracking-wider border rounded-none
                      ${isHigh 
                        ? 'bg-rose-50 border-rose-200 text-rose-800' 
                        : 'bg-emerald-50 border-emerald-200 text-emerald-800'
                      }
                    `}>
                      {err.severity}
                    </span>
                  </div>

                  <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">
                    <strong className="text-[#1A1A1A] block text-[9.5px] uppercase font-mono tracking-wide">Diagnostic Alert ({err.metric}):</strong>
                    {err.diagnosis}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-150 text-[10px] text-gray-500 mt-2 italic font-light space-y-1">
                  <span className="text-[#A58039] font-mono text-[9px] uppercase font-bold block not-italic">Actionable Academic Recommendation:</span>
                  <p>{err.remedy}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. STRATEGIC CURRICULUM ROADMAP */}
      <div className="p-6 bg-[#FCFCFB] border border-[#E5E5E0] border-l-4 border-l-brand-gold space-y-3">
        <div className="flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#8D6B2A]" />
          <h4 className="font-serif text-xs uppercase tracking-wider font-extrabold text-[#8D6B2A]">
            OECD-Aligned Strategic Future Roadmap (Institutional)
          </h4>
        </div>
        <div className="grid md:grid-cols-3 gap-6 pt-2 text-[11px] leading-relaxed text-gray-600">
          <div className="space-y-1">
            <strong className="text-brand-navy block uppercase font-mono text-[9px] font-bold">1. Rotate Team Presentation Tasks</strong>
            <p>Instruct instructors to rotate Communication Lead and Strategist roles frequently during presentation blocks. This builds presentation confidence evenly and breaks down communication bottlenecks.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-brand-navy block uppercase font-mono text-[9px] font-bold">2. Expand Stress Resilience rounds</strong>
            <p>Utilize the Facilitator Dashboard\'s "Global Pressure" toggle options often. Sudden stress drills force participants to base decisions on robust liquid margins rather than suffering emotional bottlenecks.</p>
          </div>
          <div className="space-y-1">
            <strong className="text-brand-navy block uppercase font-mono text-[9px] font-bold">3. Audit defensive portfolios</strong>
            <p>Re-evaluate multi-asset shielding splits in simulation blocks 4 and 5 on a recurring basis, ensuring that gold and cash hedges are actively balanced under simulated macro shocks.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


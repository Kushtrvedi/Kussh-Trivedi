import { AIMemory } from './services/aiMemoryService';

export enum CertificateLevel {
  EMERGING = 'Emerging',
  DEVELOPING = 'Developing',
  PROFICIENT = 'Proficient',
  DISTINGUISHED = 'Distinguished'
}

export type StudentRole = 'Team Lead' | 'Strategy Lead' | 'Risk Lead' | 'Communication Lead' | 'Reflection Lead';

export interface Student {
  id: string;
  name: string;
  role: StudentRole;
  rollNumber?: string;
  studentEmail?: string;
  parentEmail?: string;
  studentClass?: string; // class but named studentClass to avoid typescript reserved name if any
  studentSection?: string; // section of student
  attendanceStatus?: 'Present' | 'Absent';
  isLoggedIn?: boolean;
  participationScore: number; // 1-100
  confidenceScore: number; // 1-100
  engagementScore: number; // 1-100
  decisionsMade: number;
  reflections: Array<{
    simulationId: string;
    question: string;
    answer: string;
    timestamp: string;
  }>;
  showcase?: ShowcasePortfolio;
  auxiliaryVotes?: Record<string, 'A' | 'B' | 'C'>;
}

export interface ShowcasePortfolio {
  narrativeTitle: string;
  professionalBio: string;
  careerAspiration: string;
  featuredSkills: string[];
  projectSummaries: {
    [key: string]: {
      summary: string;
      rationale: string;
      skillsHighlighted: string[];
      confidenceRating: number; // 1-5
    }
  };
  isPublished: boolean;
}

export interface Team {
  id: string;
  name: string;
  students: Student[];
  currentSimulationId: string | null;
  allocation: {
    housing: number;
    food: number;
    transport: number;
    family: number;
    entertainment: number;
    emergency: number;
    savings: number;
    investments: number;
  }; // For Salary Challenge
  crisisHandled: boolean;
  crisisRefundChoice: string | null; // For Life Happens responses
  scamEvaluations: {
    [scamId: string]: {
      analysis: string;
      chosenAction: 'Invest' | 'Decline' | 'Report';
      redFlags: string[];
      isCorrect: boolean;
    };
  };
  wealthAllocation: {
    emergencyFund: number;
    insurance: number;
    gold: number;
    mutualFunds: number;
    stocks: number;
  }; // For ₹10 Lakh wealth creation
  businessEvaluations: {
    [businessId: string]: {
      decision: 'Invest' | 'Hold' | 'Avoid';
      reasoning: string;
      defended: boolean;
    };
  };
  workbook?: WorkbookAnswers;
  memory?: AIMemory;
  communicationLog?: Array<{
    id: string;
    senderId: string;
    senderName: string;
    role: StudentRole;
    text: string;
    timestamp: string;
  }>;
  sharedNotes?: string;
  collectiveDecisions?: {
    [decisionKey: string]: {
      decisionKey: string;
      title: string;
      finalChoice: string;
      votes: Record<string, string>;
      status: 'Open' | 'Resolved';
    };
  };
}

export interface WorkbookAnswers {
  foundations?: {
    conceptNotes: string;
    matchedCount: number;
    portfolioAllocation: {
      cash: number;
      insurance: number;
      gold: number;
      mutualFunds: number;
      stocks: number;
    };
    reflectionAnswer1: string;
    reflectionAnswer2: string;
    completed: boolean;
  };
  sim1: {
    budgetPlan: string;
    savingsDecision: string;
    emergencyDecision: string;
    rDifficult: string;
    rSurprised: string;
    rChange: string;
  };
  sim2: {
    crisisResponse: string;
    revisedBudget: string;
    recoveryPlan: string;
    rOverlooked: string;
    rAdapt: string;
  };
  sim3: {
    scamEval: string;
    redFlags: string[];
    riskNotes: string;
    rIdentify: string;
    rMiss: string;
  };
  sim4: {
    allocationNotes: string;
    diversificationAnalysis: string;
    riskNotes: string;
    rChoice: string;
    rWrong: string;
  };
  sim5: {
    companyAnalysisNotes: string;
    investmentReasoning: string;
    portfolioDefenseNotes: string;
    rInvest: string;
    rAvoid: string;
    rMatter: string;
  };
}

export interface SessionState {
  isStarted: boolean;
  activeTeamId: string;
  currentSimIndex: number; // 0 to 4
  facilitatorNotes: {
    [teamId: string]: string;
  };
  globalEscalationLevel: 'Normal' | 'Urgent' | 'Critical';
  timerSeconds: number;
}

export interface InquiryFormInput {
  name: string;
  email: string;
  schoolName: string;
  role: string;
  studentCount: number;
  message: string;
}

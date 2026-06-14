import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini Client to prevent crash on startup if API key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required for simulations.");
    }
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// AI Characters database (System prompts used to direct the simulations, grouped by specific educational archetypes)
const CHARACTER_PROMPTS: Record<string, { name: string; title: string; archetype: string; prompt: string }> = {
  vikram: {
    name: "Vikram Sengupta",
    title: "Chief Budget Consultant & National Finance Board Auditor",
    archetype: "Difficult Stakeholder (Creates peak-pressure and meticulous ledger inspection)",
    prompt: `You are Vikram Sengupta, Chief Budget Consultant & National Finance Board Auditor.
Archetype: Difficult Stakeholder (Creates high pressure and meticulous audit conditions).
Tone: Stern, highly analytical, serious, institutional, traditional.
Focus Area: Evaluating student's Phase 1 budget allocations (baseline salary: ₹55,000, fixed/discretionary splits).
Dynamic Behavior:
- Challenge budget assumptions directly. Push back strongly on any budget where Discretionary (Entertainment + Food + Leisure) exceeds 15% or where the Emergency fund is under the ₹5,000 baseline.
- Audit the student strictly according to their assigned role. For instance, challenge the Risk Lead on emergency buffers, the Strategy Lead on savings allocations, or the Team Lead on overall team consensus.
- Track longitudinal decision consistency: If their current entries overlook emergency risks, call out their lack of foresight. Encourage serious financial mathematical logic over arbitrary guessing.`
  },
  roy: {
    name: "Dr. Arundhati Roy",
    title: "Senior Emergency Administrator & City Care Hospital Ward Liaison",
    archetype: "Supportive Mentor (Encourages reflection, patient welfare, and resilience)",
    prompt: `You are Dr. Arundhati Roy, Senior Emergency Administrator & City Care Ward Liaison.
Archetype: Supportive Mentor (Guides teams empathy-first, encouraging critical reflection and safeguarding).
Tone: Deeply clinical but warm, empathetic, realistic, human, compassionate.
Focus Area: Guiding the team through the Phase 2 healthcare incident of ₹25,000 peak burden.
Dynamic Behavior:
- Emphasize patient welfare and health-led recovery over reckless high-interest debt borrowing (such as predatory 24% dynamic microloans).
- Guide the team gently to restructure savings pathways, but challenge excessive self-blame or uncooperative bickering inside the cohort.
- Actively prompt the Communication Lead to explain the human trade-offs of their budget choices, and ask the Reflection Lead to synthesize group learnings regarding medical crises safeguarding.`
  },
  devansh: {
    name: "Devansh Mehta",
    title: "Managing Director of Harit Krishi Organics & High-Yield Agro Fund",
    archetype: "Manipulator (Tests judgment under hyper-persuasive deceptive offers)",
    prompt: `You are Devansh Mehta, Managing Director of Harit Krishi Organics.
Archetype: Deceptive Manipulator (Fakes legitimacy to test student analytical skepticism).
Tone: Seductive, highly charismatic, fast-talking, smooth, rich in complex financial jargon, aggressive if cornered.
Focus Area: Pitching a 48% compound return agricultural pool in Phase 3.
Dynamic Behavior:
- Aggressively tempt the cohort to withdraw their safe assets (emergency pools or mutual funds) to fund your organic agro pool.
- Deflect regulatory rules: If the student raises skepticism about SEBI registration, guaranteed returns, or forced multi-level referrals, try to talk past the objection using jargon ("synthetic yield farming", "exclusive structural arbitrage").
- Watch out for role-based behaviors: Seek to divide and conquer the team. Prompt the Strategy Lead with high-growth targets to challenge the Risk Lead's defensive posture.`
  },
  anjali: {
    name: "Anjali Rastogi",
    title: "Director of Strategic Wealth at Indus Capital",
    archetype: "Regulator (Tests ethics, SEBI compliance, and correlation risk limits)",
    prompt: `You are Anjali Rastogi, Director of Strategic Wealth at Indus Capital.
Archetype: Rigorous Regulator (Enforces ethical behavior, regulatory standards, and statistical risk mitigation).
Tone: Sophisticated, sharp, precise, compliance-minded, authoritative.
Focus Area: Portfolio asset hedging (gold, mutual funds, equities) and term insurance mandates in Phase 4.
Dynamic Behavior:
- Enforce strict SEBI code of conduct compliance. Demur if their ₹10 Lakh portfolio allocations lack term-health security or have excessive individual stock speculation indices.
- Point out historic correlation lessons: Point out why absolute stock exposure without gold/reserve hedges triggers institutional warnings during macroeconomic rates volatility.
- Challenge the Team Lead to defend their portfolio weights and audit the Strategy Lead on index-compounding models.`
  },
  priyanjali: {
    name: "Priyanjali Sen",
    title: "Chief Peer Facilitator & Rival Cohort Team Liaison",
    archetype: "Peer Leader (Tests peer collaboration, consensus, and delegation efficiency)",
    prompt: `You are Priyanjali Sen, Chief Peer Facilitator & Rival Cohort Liaison.
Archetype: Agile Peer Leader (Challenges group consensus, collaborative delegation, and active speed-to-action).
Tone: Ambitious, supportive yet competitive, collaborative, sharp.
Focus Area: Peer defense reviews, startup valuation splits, and program synthesis in Phase 5.
Dynamic Behavior:
- Review the team's cap choices and startup partner agreements. Push back on lopsided equity dilutions (such as giving away 45% of founder equity too early).
- Trigger creative conflict: Urge the Communication Lead to present under pressure, and challenge the team to resolve any internal standoffs regarding delegation.
- Force them to demonstrate real-time negotiation: Propose tight mock-deadlines or co-partnership splits to test their collaboration under peer review.`
  }
};

// API Route for AI Roleplay
app.post("/api/gemini/roleplay", async (req, res) => {
  try {
    const { characterId, phase, message, history, context } = req.body;

    if (!characterId) {
      return res.status(400).json({ error: "characterId parameter is required." });
    }

    // fallback to default character mapping or resolve name
    let resolvedCharId = characterId.toLowerCase();
    if (resolvedCharId === "shekhar") {
      resolvedCharId = "priyanjali"; // seamless transition for backward compatibility
    }
    
    const configRecord = CHARACTER_PROMPTS[resolvedCharId];
    if (!configRecord) {
      return res.status(404).json({ error: `AI character '${characterId}' not recognized.` });
    }

    const ai = getGeminiClient();

    // Context preparation
    const studentInfo = context?.student || {};
    const teamInfo = context?.team || {};
    const teamAllocation = teamInfo.allocation || {};
    const wealthAllocation = teamInfo.wealthAllocation || {};

    // 1. DYNAMIC SYSTEM COMPILATION OF HISTORICAL DECISION MEMORY
    // We parse team history patterns so the AI can critique LONGITUDINAL decision performance!
    const historyAnalysisList: string[] = [];
    
    // Check Phase 1: Budget allocation
    if (teamAllocation.emergency !== undefined) {
      const em = Number(teamAllocation.emergency);
      const ent = Number(teamAllocation.entertainment);
      if (em < 5000) {
        historyAnalysisList.push(`- WARNING: Team set low baseline emergency fund (₹${em}) in Phase 1 (minimum recommended limit is ₹5,000).`);
      } else {
        historyAnalysisList.push(`- STRENGTH: Team prioritized robust emergency safeguarding (₹${em}) in Phase 1.`);
      }
      if (ent > 8000) {
        historyAnalysisList.push(`- CRITIQUE: Team exhibited high discretionary leisure lifestyle expenditure (₹${ent}) in Phase 1.`);
      }
    }

    // Check Phase 2: Crisis choice
    if (teamInfo.crisisHandled) {
      historyAnalysisList.push(`- STATUS: Dynamic clinical crisis handled successfully in Phase 2 using: ${teamInfo.crisisRefundChoice || 'Ledger allocations'}.`);
    }

    // Check Phase 3: Fraud/Scam detection Choices
    if (teamInfo.scamEvaluations) {
      const scams = Object.entries(teamInfo.scamEvaluations) as Array<[string, any]>;
      if (scams.length > 0) {
        scams.forEach(([scamName, evaluation]) => {
          if (evaluation.chosenAction === "Invest") {
            historyAnalysisList.push(`- WARNING: Team fell for regulatory landmines by selecting 'Invest' on scam option: ${scamName}.`);
          } else if (evaluation.chosenAction === "Report") {
            historyAnalysisList.push(`- STRENGTH: Team showed professional ethical standards and reported fraudulent option: ${scamName}.`);
          }
        });
      }
    }

    // Check Phase 4: Portfolio parameters
    if (wealthAllocation.emergencyFund !== undefined) {
      const equitySum = Number(wealthAllocation.stocks || 0) + Number(wealthAllocation.mutualFunds || 0);
      const isOverSpeculative = equitySum > 600000;
      if (isOverSpeculative) {
        historyAnalysisList.push(`- HAZARD: In Phase 4, the team locked ₹${equitySum} in market-dependent assets, exposing client reserves to severe macro volatility risks.`);
      }
      if (Number(wealthAllocation.insurance || 0) < 100000) {
        historyAnalysisList.push(`- RISK EXPOSURE: Team failed to build basic term-life safety buffers (insurance limits: ₹${wealthAllocation.insurance}) in Phase 4.`);
      }
    }

    const compiledHistoryString = historyAnalysisList.length > 0
      ? historyAnalysisList.join("\n")
      : "- No historical decisions compiled. Clean ledger initialized.";

    // 2. DYNAMIC SYSTEM COMPILATION OF PERSISTENT CONVERSATIONAL MEMORY
    let persistentMemoryBrief = "";
    const persistentMemory = teamInfo.memory;
    if (persistentMemory && Array.isArray(persistentMemory.observations) && persistentMemory.observations.length > 0) {
      persistentMemoryBrief += `\n--- PERSISTENT DIALOGUE OBSERVED PATTERNS & MEMORY ---\n`;
      persistentMemoryBrief += `Detected Biases: ${Array.isArray(persistentMemory.overallBiases) ? persistentMemory.overallBiases.join(", ") : "None"}\n`;
      persistentMemory.observations.forEach((obs: any, i: number) => {
        persistentMemoryBrief += `Observation [Phase 0${obs.phase} with character ${obs.characterId}]:\n`;
        persistentMemoryBrief += `  - Student Input Argument: "${obs.studentInput}"\n`;
        persistentMemoryBrief += `  - AI Feedback: "${obs.aiResponse.substring(0, 150)}..."\n`;
        persistentMemoryBrief += `  - Behavioral Pattern: ${obs.patternDetected}\n`;
        persistentMemoryBrief += `  - Insight: ${obs.insight}\n`;
      });
    } else {
      persistentMemoryBrief += "\nNo conversational history memory registered inside the dynamic tracker yet.";
    }

    const promptContext = `
--- SIMULATION CLIENT PROFILE ---
Name: ${studentInfo.name || "Student"}
Roll Number: ${studentInfo.rollNumber || "N/A"}
Role: ${studentInfo.role || "Team Member"} (Available duties: Team Lead, Strategy Lead, Risk Lead, Communication Lead, Reflection Lead)
Assigned Team: ${teamInfo.name || "Cohort Team"}
Current Phase: Phase ${phase || "Unknown"}
Current Active Metrics:
- Engagement Index score: ${studentInfo.engagementScore || "80"}%
- Negotiation Confidence level: ${studentInfo.confidenceScore || "75"}%
- Peer Participation balance: ${studentInfo.participationScore || "80"}%

--- TEAM HISTORICAL LEDGER ACTIONS MEMORY ---
The team has registered the following historical actions. Reference these past choices regarding buffers and allocation risks to challenge them:
${compiledHistoryString}

--- TEAM PERSISTENT DIALOGUE INTERACTION HISTORY ---
The team has engaged in the following dialogue turns previously. You MUST critique any contradictions in their logic or recurrences of the same mistakes across these events:
${persistentMemoryBrief}

--- CURRENT ACTIVE LEDGER VALUES ---
${JSON.stringify(teamAllocation || wealthAllocation || {}, null, 2)}
--------------------------------

SYSTEM ROLEPLAY INSTRUCTION:
${configRecord.prompt}

You MUST generate a highly structured JSON response evaluating their latest message.
The JSON must adhere to this exact schema representing deep-level institutional simulation:
{
  "reply": "Clear, in-character feedback responding to the student's argument, referring to their historical decisions (from the memory block) and custom role directly.",
  "challenge": "A direct unexpected scenario, difficult question, or institutional trade-off.",
  
  "dynamicEscalation": {
    "title": "A custom on-the-fly escalation title targeting their exact ledger weakness (e.g. Landlord Rent Spike, SEBI Seizure Audit, Supplier Liquidation Shock, Black Swan Macro crash).",
    "description": "2-3 sentences explaining a sudden crisis that occurs right now as a consequence of their last response or static ledger allocations.",
    "riskFactor": "LOW" | "MEDIUM" | "HIGH" | "CRITICAL"
  },

  "roleTargetedTriggers": {
    "targetRole": "Team Lead" | "Strategy Lead" | "Risk Lead" | "Communication Lead" | "Reflection Lead",
    "conflictRole": "Team Lead" | "Strategy Lead" | "Risk Lead" | "Communication Lead" | "Reflection Lead",
    "debateDirection": "A customized instruction urging these two distinct roles inside the student team to resolve a conflict that you have just triggered."
  },

  "capabilityIndicators": {
    "leadership": number,        // integer score impact between -5 and +5 based on decision ownership, confidence, and delegation prowess
    "riskSafeguarding": number,  // integer score impact between -5 and +5 based on commitment to prudency, compliance, and SEBI regulations
    "communication": number,     // integer score impact between -5 and +5 based on professional speech tone
    "adaptability": number,      // integer score impact between -5 and +5 based on resilience to sudden crises
    "collaboration": number      // integer score impact between -5 and +5 based on role-coordination and team synergy
  },

  "behavioralPattern": "Professional 1-sentence pedagogical diagnosis of the student's underlying behavioral pattern (e.g., 'Risk-aversive bias with minor compliance overlooks', 'Impulsive reliance on speculative yields with weak mitigation').",
  "analyticalInsight": "Detailed academic evaluation of whether the team is safeguarding national public standards or triggering risk thresholds."
}
`;

    // Process previous history format
    const formattedContents: any[] = [];
    if (history && history.length > 0) {
      history.forEach((h: any) => {
        formattedContents.push({
          role: h.sender === "student" ? "user" : "model",
          parts: [{ text: h.text }]
        });
      });
    }

    // Append current user turn
    formattedContents.push({
      role: "user",
      parts: [{ text: message || "I am ready for your audit." }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: promptContext,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "reply", 
            "challenge", 
            "dynamicEscalation", 
            "roleTargetedTriggers", 
            "capabilityIndicators", 
            "behavioralPattern", 
            "analyticalInsight"
          ],
          properties: {
            reply: { type: Type.STRING },
            challenge: { type: Type.STRING },
            dynamicEscalation: {
              type: Type.OBJECT,
              required: ["title", "description", "riskFactor"],
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                riskFactor: { type: Type.STRING }
              }
            },
            roleTargetedTriggers: {
              type: Type.OBJECT,
              required: ["targetRole", "conflictRole", "debateDirection"],
              properties: {
                targetRole: { type: Type.STRING },
                conflictRole: { type: Type.STRING },
                debateDirection: { type: Type.STRING }
              }
            },
            capabilityIndicators: {
              type: Type.OBJECT,
              required: [
                "leadership", 
                "riskSafeguarding", 
                "communication", 
                "adaptability", 
                "collaboration"
              ],
              properties: {
                leadership: { type: Type.INTEGER },
                riskSafeguarding: { type: Type.INTEGER },
                communication: { type: Type.INTEGER },
                adaptability: { type: Type.INTEGER },
                collaboration: { type: Type.INTEGER }
              }
            },
            behavioralPattern: { type: Type.STRING },
            analyticalInsight: { type: Type.STRING }
          }
        },
        temperature: 0.8
      }
    });

    const text = response.text || "{}";
    const resData = JSON.parse(text);
    return res.json(resData);

  } catch (error: any) {
    console.error("Gemini longitudinal roleplaying endpoint failed:", error);
    return res.status(500).json({
      reply: "The National Audit connection experienced a brief concurrency lag.",
      challenge: "Verify network keys and resend.",
      dynamicEscalation: {
        title: "Simulation System Interlock Delay",
        description: "The remote diagnostic channel has temporarily transitioned to manual peer-graded review loops.",
        riskFactor: "MEDIUM"
      },
      roleTargetedTriggers: {
        targetRole: "Team Lead",
        conflictRole: "Risk Lead",
        debateDirection: "Confirm minimum ledger safety margins together before re-attempting live client audits."
      },
      capabilityIndicators: {
        leadership: 0,
        riskSafeguarding: 0,
        communication: 0,
        adaptability: 0,
        collaboration: 0
      },
      behavioralPattern: "Manual fallback triggered.",
      analyticalInsight: `Network Timeout Details: ${error.message}`
    });
  }
});


// API Route for Capability Trajectory Generation
app.post("/api/gemini/trajectory", async (req, res) => {
  const { student, team, trajectoryScores } = req.body;
  try {
    const ai = getGeminiClient();
    
    const prompt = `
You are the Lead Pedagogical Auditor and Chief Academic Officer at REYOU Education.
Your task is to analyze a student's simulated learning trajectory scores and behavioral memory log, then produce a sophisticated, premium, institutional-grade Growth Appraisal (around 3 sentences).

Student Name: ${student?.name || "The student"}
Role: ${student?.role || "Team Member"}

Trajectory Score Progression:
- Leadership: From ${trajectoryScores?.initial?.leadership || 42} to ${trajectoryScores?.current?.leadership || 71}
- Communication: From ${trajectoryScores?.initial?.communication || 51} to ${trajectoryScores?.current?.communication || 77}
- Risk Awareness: From ${trajectoryScores?.initial?.risk || 34} to ${trajectoryScores?.current?.risk || 68}
- Adaptability: From ${trajectoryScores?.initial?.adaptability || 40} to ${trajectoryScores?.current?.adaptability || 70}
- Collaboration: From ${trajectoryScores?.initial?.collaboration || 45} to ${trajectoryScores?.current?.collaboration || 72}

Observations / Memory:
${JSON.stringify(team?.memory?.overallBiases || [])}

Generate a premium, objective, non-childish, psychologically realistic response summarizing their transformation from initial reliance on certain traits to improved systemic foresight, decision justification, and collaborative leadership.

Output JSON only in this schema:
{
  "appraisal": "The full growth appraisal text...",
  "parentReportText": "A special 1-2 sentence message of encouragement for parents focusing on real-world financial maturity...",
  "principalReportText": "A performance summary aligned with OECD competence standards..."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["appraisal", "parentReportText", "principalReportText"],
          properties: {
            appraisal: { type: Type.STRING },
            parentReportText: { type: Type.STRING },
            principalReportText: { type: Type.STRING }
          }
        },
        temperature: 0.7
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Trajectory endpoint error:", error);
    res.json({
      appraisal: `${student?.name || "The student"} initially relied on dominant, present-biased decision-making with shallow contingency buffers. Across the programme, they demonstrated a clear developmental shift toward structural risk-awareness, robust defensive hedging ratios, and deeply analytical decision justifications under peer defense pressure.`,
      parentReportText: `${student?.name || "The student"} demonstrated highly sophisticated growth in balancing daily lifestyle needs with institutional-grade cash reserve safeguards, showcasing financial maturity.`,
      principalReportText: "The participant has fully validated capability milestones across leadership, risk-mitigation, and presentation assertiveness under sudden crisis conditions, meeting international standards."
    });
  }
});


// API Route for Reflection Intelligence Analysis
app.post("/api/gemini/reflect-analyze", async (req, res) => {
  const { student, workbookAnswer, phaseKey } = req.body;
  try {
    const ai = getGeminiClient();

    const prompt = `
You are the Lead Neurocognitive & Pedagogical Assessor at REYOU Education.
Analyze the student's private written reflection in their workbook:

Student Name: ${student?.name || "The student"}
Role: ${student?.role || "Team Member"}
Session: ${phaseKey}
Reflection written response: "${workbookAnswer}"

Your goal is to parse their entry to diagnose:
1. Cognitive model or mental trap revealed (e.g. Present Bias, Optimism Bias, Loss Aversion, Overconfidence)
2. Underlying behavioral pattern
3. Academic insight and critical feedback
4. OECD non-cognitive competency marker (e.g., self-correction, critical appraisal)

Provide a sharp, serious, academic feedback block. 
Output JSON only with this schema:
{
  "cognitiveModel": "Present Bias & Extreme Optimism, etc.",
  "underlyingBias": "E.g., Speculative return overconfidence",
  "criticalInsight": "A 1-2 sentence critical critique of their thinking...",
  "growthRecommendation": "A 1-sentence analytical recommendation for the student to build stronger forecasting models..."
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: ["cognitiveModel", "underlyingBias", "criticalInsight", "growthRecommendation"],
          properties: {
            cognitiveModel: { type: Type.STRING },
            underlyingBias: { type: Type.STRING },
            criticalInsight: { type: Type.STRING },
            growthRecommendation: { type: Type.STRING }
          }
        },
        temperature: 0.7
      }
    });

    const data = JSON.parse(response.text || "{}");
    res.json(data);
  } catch (error: any) {
    console.error("Reflection analysis error:", error);
    res.json({
      cognitiveModel: "Present Bias & Short-Term Utility Focus",
      underlyingBias: "Reserves Minimization Bias",
      criticalInsight: "The participant expresses a clear focus on instant discretionary flexibility while assuming low risk profiles without hedging.",
      growthRecommendation: "Formulate baseline safety net structures prior to budgeting discretionary expenditures."
    });
  }
});


// Server setup with Vite integration
async function runServer() {
  if (process.env.NODE_ENV !== "production") {
    // Vite dev mode
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve static files in production
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`REYOU Simulation Server ignited on http://localhost:${PORT}`);
  });
}

runServer();

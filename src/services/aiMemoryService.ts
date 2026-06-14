export interface BehavioralObservation {
  phase: number;
  timestamp: string;
  characterId: string;
  studentInput: string;
  aiResponse: string;
  patternDetected: string;
  insight: string;
  impacts: {
    leadership: number;
    riskSafeguarding: number;
    communication: number;
    adaptability: number;
    collaboration: number;
  };
}

export interface AIMemory {
  observations: BehavioralObservation[];
  criticalAlerts: string[];
  overallBiases: string[]; // E.g. "High speculative tolerance", "Under-insured exposure", "Dilution risk passive"
  lastUpdated: string;
}

/**
 * Service to process and analyze AI observations, maintaining a longitudinal pattern
 * memory of student decisions across REYOU simulation phases.
 */
export class AIMemoryService {
  /**
   * Initializes a pristine memory structure if none exists.
   */
  public static createDefaultMemory(): AIMemory {
    return {
      observations: [],
      criticalAlerts: [],
      overallBiases: [],
      lastUpdated: new Date().toISOString()
    };
  }

  /**
   * Enriches a team's persistent AIMemory with a fresh behavioral observation.
   * Dynamically tracks overall biases and structural alerts to shape future audits.
   */
  public static addObservation(
    currentMemory: AIMemory | undefined,
    observation: Omit<BehavioralObservation, 'timestamp'>
  ): AIMemory {
    const memory = currentMemory ? { ...currentMemory } : this.createDefaultMemory();
    
    const newObs: BehavioralObservation = {
      ...observation,
      timestamp: new Date().toISOString()
    };

    // Prevent excessive duplicate memory items for the exact same phase & input
    const isDuplicate = memory.observations.some(
      obs => obs.phase === observation.phase && obs.studentInput === observation.studentInput
    );

    if (!isDuplicate) {
      memory.observations = [...memory.observations, newObs];
    }

    // Refold overall biases and warnings dynamically based on observation attributes
    const updatedBiases = new Set<string>(memory.overallBiases);
    const updatedAlerts = new Set<string>(memory.criticalAlerts);

    // Extract metrics-based pattern cues
    const impacts = observation.impacts;
    if (impacts.riskSafeguarding < 0) {
      updatedBiases.add("Vulnerable mitigation posture");
      updatedAlerts.add(`Phase 0${observation.phase}: High-risk exposure threshold breached.`);
    } else if (impacts.riskSafeguarding > 2) {
      updatedBiases.add("Highly defensive hedging prudency");
    }

    if (impacts.leadership > 2) {
      updatedBiases.add("Strong autonomous decision ownership");
    } else if (impacts.leadership < 0) {
      updatedBiases.add("Standoff peer delegation dependencies");
    }

    if (impacts.adaptability < 0) {
      updatedBiases.add("Fragile panic reaction under volatility load");
    } else if (impacts.adaptability > 2) {
      updatedBiases.add("Resilient strategic restructuring");
    }

    // Capture standard conceptual biase markers
    if (observation.patternDetected) {
      updatedBiases.add(observation.patternDetected);
    }

    memory.overallBiases = Array.from(updatedBiases);
    memory.criticalAlerts = Array.from(updatedAlerts);
    memory.lastUpdated = new Date().toISOString();

    return memory;
  }

  /**
   * Synthesizes memory logs into a highly tailored, dense contextual brief 
   * for Gemini system roleplaying prompts.
   */
  public static compileMemorySummary(memory: AIMemory | undefined): string {
    if (!memory || memory.observations.length === 0) {
      return "Longitudinal memory ledger initialized. No prior behaviors recorded.";
    }

    let summary = `--- PERSISTENT BEHAVIORAL LEDGER HISTORY ---\n`;
    summary += `Total Observed Events: ${memory.observations.length}\n`;
    summary += `Identified Core Biases: ${memory.overallBiases.join(", ") || "None yet diagnosed"}\n\n`;

    summary += `Observations Log:\n`;
    memory.observations.forEach((obs, index) => {
      summary += `[Event #${index + 1}] Phase 0${obs.phase} (with ${obs.characterId}):\n`;
      summary += `  - Student Input: "${obs.studentInput.substring(0, 100)}${obs.studentInput.length > 100 ? '...' : ''}"\n`;
      summary += `  - Pattern Identified: ${obs.patternDetected}\n`;
      summary += `  - Dynamic Insight: ${obs.insight}\n`;
      summary += `  - Cumulative Impact indices: LDR: ${obs.impacts.leadership}, RSG: ${obs.impacts.riskSafeguarding}, COM: ${obs.impacts.communication}, ADP: ${obs.impacts.adaptability}, COL: ${obs.impacts.collaboration}\n`;
    });

    if (memory.criticalAlerts.length > 0) {
      summary += `\nCRITICAL AUDITOR FLAGS IN FORCE:\n`;
      memory.criticalAlerts.forEach(alert => {
        summary += `  ⚠️ ${alert}\n`;
      });
    }

    return summary;
  }
}

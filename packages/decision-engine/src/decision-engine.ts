import type { ExpertSignal } from "@aegis/expert-sdk";
import type { Decision, IDecisionEngine } from "./types";

export class DecisionEngine implements IDecisionEngine {
  decide(signals: ExpertSignal[]): Decision | null {
    if (signals.length === 0) {
      return null;
    }

    const confidence =
      signals.reduce((sum, signal) => sum + signal.confidence, 0) /
      signals.length;

    return {
      action: confidence >= 0.7 ? "BUY" : "HOLD",
      confidence,
      signals,
      timestamp: Date.now()
    };
  }
}

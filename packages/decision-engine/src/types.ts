import type { ExpertSignal } from "@aegis/expert-sdk";

export interface Decision {
  action: string;
  confidence: number;
  signals: ExpertSignal[];
  timestamp: number;
}

export interface IDecisionEngine {
  decide(signals: ExpertSignal[]): Decision | null;
}

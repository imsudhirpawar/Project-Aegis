import type { BOSEvent } from "./bos-types";
import type { CHoCHEvent } from "./choch-types";

export type Trend = "UP" | "DOWN" | "RANGE";

export interface TrendState {
  trend: Trend;
  lastBOS?: BOSEvent;
  lastCHoCH?: CHoCHEvent;
}

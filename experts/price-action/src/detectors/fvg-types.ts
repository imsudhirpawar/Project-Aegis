export type FVGType = "BULLISH" | "BEARISH";

export interface FairValueGap {
  type: FVGType;
  startIndex: number;
  endIndex: number;
  upper: number;
  lower: number;
  mitigated: boolean;
}

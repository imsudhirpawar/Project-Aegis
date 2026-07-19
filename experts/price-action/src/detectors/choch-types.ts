import type { BOSEvent } from "./bos-types";

export type CHoCHType = "BULLISH" | "BEARISH";

export interface CHoCHEvent {
  type: CHoCHType;

  trigger: BOSEvent;

  previousTrend: "UP" | "DOWN";

  candleIndex: number;

  timestamp: number;

  confirmed: boolean;
}

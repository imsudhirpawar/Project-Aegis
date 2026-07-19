import type { SwingPoint } from "./swing-types";

export type BOSType = "BULLISH" | "BEARISH";

export interface BOSEvent {
  type: BOSType;

  brokenSwing: SwingPoint;

  candleIndex: number;

  price: number;

  timestamp: number;

  confirmed: boolean;
}

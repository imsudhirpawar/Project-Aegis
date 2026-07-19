import type { Candle } from "@aegis/candle-engine";

export interface SwingPoint {
  index: number;
  price: number;
  timestamp: number;

  type: "HIGH" | "LOW";

  strength: number;

  confirmed: boolean;
}

export interface SwingDetectorOptions {
  left: number;
  right: number;

  allowEqualHighLow?: boolean;
}

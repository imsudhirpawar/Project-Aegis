import type { Candle } from "@aegis/candle-engine";

export interface SwingPoint {
  index: number;
  price: number;
  timestamp: number;
  type: "HIGH" | "LOW";
}

export interface SwingDetectorOptions {
  left: number;
  right: number;
}

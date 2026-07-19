import type { Candle } from "@aegis/candle-engine";
import type { SwingDetectorOptions, SwingPoint } from "./swing-types";

export class SwingDetector {
  constructor(private readonly options: SwingDetectorOptions) {}

  detect(candles: Candle[]): SwingPoint[] {
    const swings: SwingPoint[] = [];
    const { left, right } = this.options;

    for (let i = left; i < candles.length - right; i++) {
      const current = candles[i];

      let swingHigh = true;
      let swingLow = true;

      for (let j = i - left; j <= i + right; j++) {
        if (j === i) continue;

        if (candles[j].high >= current.high) {
          swingHigh = false;
        }

        if (candles[j].low <= current.low) {
          swingLow = false;
        }

        if (!swingHigh && !swingLow) break;
      }

      if (swingHigh) {
        swings.push({
          index: i,
          price: current.high,
          timestamp: current.endTime,
          type: "HIGH"
        });
      }

      if (swingLow) {
        swings.push({
          index: i,
          price: current.low,
          timestamp: current.endTime,
          type: "LOW"
        });
      }
    }

    return swings;
  }
}

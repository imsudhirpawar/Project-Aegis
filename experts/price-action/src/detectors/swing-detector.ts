import type { Candle } from "@aegis/candle-engine";
import type {
  SwingDetectorOptions,
  SwingPoint
} from "./swing-types";

export class SwingDetector {

  constructor(
    private readonly options: SwingDetectorOptions
  ) {}

  detect(candles: Candle[]): SwingPoint[] {

    const swings: SwingPoint[] = [];

    const {
      left,
      right,
      allowEqualHighLow = false
    } = this.options;

    for (let i = left; i < candles.length - right; i++) {

      const current = candles[i];

      let high = true;
      let low = true;

      for (let j = i - left; j <= i + right; j++) {

        if (j === i) continue;

        if (allowEqualHighLow) {

          if (candles[j].high > current.high)
            high = false;

          if (candles[j].low < current.low)
            low = false;

        } else {

          if (candles[j].high >= current.high)
            high = false;

          if (candles[j].low <= current.low)
            low = false;

        }

        if (!high && !low) break;
      }

      if (high) {
        swings.push({
          index: i,
          price: current.high,
          timestamp: current.endTime,
          type: "HIGH",
          strength: left + right,
          confirmed: true
        });
      }

      if (low) {
        swings.push({
          index: i,
          price: current.low,
          timestamp: current.endTime,
          type: "LOW",
          strength: left + right,
          confirmed: true
        });
      }

    }

    return swings;
  }

}

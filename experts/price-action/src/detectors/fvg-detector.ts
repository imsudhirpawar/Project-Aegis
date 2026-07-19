import type { Candle } from "@aegis/candle-engine";
import type { FairValueGap } from "./fvg-types";

export class FVGDetector {
  detect(candles: Candle[]): FairValueGap[] {
    const gaps: FairValueGap[] = [];

    for (let i = 2; i < candles.length; i++) {
      const a = candles[i - 2];
      const c = candles[i];

      if (a.high < c.low) {
        gaps.push({
          type: "BULLISH",
          startIndex: i - 2,
          endIndex: i,
          upper: c.low,
          lower: a.high,
          mitigated: false
        });
      }

      if (a.low > c.high) {
        gaps.push({
          type: "BEARISH",
          startIndex: i - 2,
          endIndex: i,
          upper: a.low,
          lower: c.high,
          mitigated: false
        });
      }
    }

    return gaps;
  }
}

import type { Candle } from "@aegis/candle-engine";
import type { SwingPoint } from "./swing-types";
import type { BOSEvent } from "./bos-types";

export class BOSDetector {
  detect(
    candles: Candle[],
    swings: SwingPoint[]
  ): BOSEvent[] {
    const events: BOSEvent[] = [];

    for (const swing of swings) {
      for (let i = swing.index + 1; i < candles.length; i++) {
        const candle = candles[i];

        if (
          swing.type === "HIGH" &&
          candle.close > swing.price
        ) {
          events.push({
            type: "BULLISH",
            brokenSwing: swing,
            candleIndex: i,
            price: candle.close,
            timestamp: candle.endTime
          });
          break;
        }

        if (
          swing.type === "LOW" &&
          candle.close < swing.price
        ) {
          events.push({
            type: "BEARISH",
            brokenSwing: swing,
            candleIndex: i,
            price: candle.close,
            timestamp: candle.endTime
          });
          break;
        }
      }
    }

    return events;
  }
}

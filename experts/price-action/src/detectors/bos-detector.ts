import type { Candle } from "@aegis/candle-engine";
import type { SwingPoint } from "./swing-types";
import type { BOSEvent } from "./bos-types";

export class BOSDetector {

  detect(
    candles: Candle[],
    swings: SwingPoint[]
  ): BOSEvent[] {

    const events: BOSEvent[] = [];

    let lastHigh: SwingPoint | undefined;
    let lastLow: SwingPoint | undefined;

    for (let i = 0; i < candles.length; i++) {

      const candle = candles[i];

      const newSwings = swings.filter(s => s.index === i);

      for (const swing of newSwings) {
        if (swing.type === "HIGH") {
          lastHigh = swing;
        } else {
          lastLow = swing;
        }
      }

      if (
        lastHigh &&
        i > lastHigh.index &&
        candle.close > lastHigh.price
      ) {
        events.push({
          type: "BULLISH",
          brokenSwing: lastHigh,
          candleIndex: i,
          price: candle.close,
          timestamp: candle.endTime,
          confirmed: true
        });

        lastHigh = undefined;
      }

      if (
        lastLow &&
        i > lastLow.index &&
        candle.close < lastLow.price
      ) {
        events.push({
          type: "BEARISH",
          brokenSwing: lastLow,
          candleIndex: i,
          price: candle.close,
          timestamp: candle.endTime,
          confirmed: true
        });

        lastLow = undefined;
      }

    }

    return events;
  }

}

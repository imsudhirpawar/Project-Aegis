import type { Candle } from "@aegis/candle-engine";
import type { BOSEvent } from "./bos-types";
import type { OrderBlock } from "./order-block-types";

export class OrderBlockDetector {
  detect(
    candles: Candle[],
    bosEvents: BOSEvent[]
  ): OrderBlock[] {

    const blocks: OrderBlock[] = [];

    for (const bos of bosEvents) {

      if (bos.type === "BULLISH") {

        for (let i = bos.candleIndex - 1; i >= 0; i--) {

          const candle = candles[i];

          if (candle.close < candle.open) {
            blocks.push({
              type: "BULLISH",
              bos,
              candleIndex: i,
              high: candle.high,
              low: candle.low,
              mitigated: false
            });
            break;
          }
        }

      } else {

        for (let i = bos.candleIndex - 1; i >= 0; i--) {

          const candle = candles[i];

          if (candle.close > candle.open) {
            blocks.push({
              type: "BEARISH",
              bos,
              candleIndex: i,
              high: candle.high,
              low: candle.low,
              mitigated: false
            });
            break;
          }
        }

      }

    }

    return blocks;
  }
}

import type { BOSEvent } from "./bos-types";
import type { CHoCHEvent } from "./choch-types";
import type { TrendState } from "./trend-types";

export class TrendDetector {
  detect(
    bosEvents: BOSEvent[],
    chochEvents: CHoCHEvent[]
  ): TrendState {
    if (bosEvents.length === 0) {
      return { trend: "RANGE" };
    }

    const lastBOS = bosEvents.at(-1)!;
    const lastCHoCH = chochEvents.at(-1);

    if (!lastCHoCH) {
      return {
        trend: lastBOS.type === "BULLISH" ? "UP" : "DOWN",
        lastBOS
      };
    }

    return {
      trend: lastCHoCH.type === "BULLISH" ? "UP" : "DOWN",
      lastBOS,
      lastCHoCH
    };
  }
}

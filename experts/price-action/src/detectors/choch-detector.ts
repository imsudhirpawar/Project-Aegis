import type { BOSEvent } from "./bos-types";
import type { CHoCHEvent } from "./choch-types";

export class CHoCHDetector {
  detect(events: BOSEvent[]): CHoCHEvent[] {
    const result: CHoCHEvent[] = [];

    if (events.length < 2) {
      return result;
    }

    let trend: "UP" | "DOWN" =
      events[0].type === "BULLISH" ? "UP" : "DOWN";

    for (let i = 1; i < events.length; i++) {
      const event = events[i];

      if (trend === "UP" && event.type === "BEARISH") {
        result.push({
          type: "BEARISH",
          trigger: event,
          previousTrend: "UP",
          candleIndex: event.candleIndex,
          timestamp: event.timestamp
        });

        trend = "DOWN";
      }

      if (trend === "DOWN" && event.type === "BULLISH") {
        result.push({
          type: "BULLISH",
          trigger: event,
          previousTrend: "DOWN",
          candleIndex: event.candleIndex,
          timestamp: event.timestamp
        });

        trend = "UP";
      }
    }

    return result;
  }
}

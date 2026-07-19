import type { BOSEvent } from "./bos-types";
import type { CHoCHEvent } from "./choch-types";

export class CHoCHDetector {

  detect(events: BOSEvent[]): CHoCHEvent[] {

    const result: CHoCHEvent[] = [];

    if (events.length < 2) {
      return result;
    }

    let trend: "UP" | "DOWN" =
      events[0].type === "BULLISH"
        ? "UP"
        : "DOWN";

    let lastChochTrend = trend;

    for (let i = 1; i < events.length; i++) {

      const event = events[i];

      const nextTrend =
        event.type === "BULLISH"
          ? "UP"
          : "DOWN";

      if (
        nextTrend !== trend &&
        nextTrend !== lastChochTrend
      ) {

        result.push({
          type: event.type,
          trigger: event,
          previousTrend: trend,
          candleIndex: event.candleIndex,
          timestamp: event.timestamp,
          confirmed: true
        });

        lastChochTrend = nextTrend;
        trend = nextTrend;
      }

    }

    return result;
  }

}

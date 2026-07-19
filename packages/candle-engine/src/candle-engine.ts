import type { Candle, ICandleEngine, Tick } from "./types";

export class CandleEngine implements ICandleEngine {
  private current: Candle | null = null;

  constructor(private readonly timeframeMs: number) {}

  ingest(tick: Tick): Candle | null {
    const bucket =
      Math.floor(tick.timestamp / this.timeframeMs) * this.timeframeMs;

    if (!this.current) {
      this.current = {
        open: tick.price,
        high: tick.price,
        low: tick.price,
        close: tick.price,
        volume: tick.volume,
        startTime: bucket,
        endTime: bucket + this.timeframeMs
      };

      return null;
    }

    if (bucket !== this.current.startTime) {
      const closed = this.current;

      this.current = {
        open: tick.price,
        high: tick.price,
        low: tick.price,
        close: tick.price,
        volume: tick.volume,
        startTime: bucket,
        endTime: bucket + this.timeframeMs
      };

      return closed;
    }

    this.current.high = Math.max(this.current.high, tick.price);
    this.current.low = Math.min(this.current.low, tick.price);
    this.current.close = tick.price;
    this.current.volume += tick.volume;

    return null;
  }
}

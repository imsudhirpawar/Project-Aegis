import type { Candle, ICandleEngine, Tick } from "./types";
export declare class CandleEngine implements ICandleEngine {
    private readonly timeframeMs;
    private current;
    constructor(timeframeMs: number);
    ingest(tick: Tick): Candle | null;
}

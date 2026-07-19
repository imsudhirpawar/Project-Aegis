export interface Tick {
    price: number;
    volume: number;
    timestamp: number;
}
export interface Candle {
    open: number;
    high: number;
    low: number;
    close: number;
    volume: number;
    startTime: number;
    endTime: number;
}
export interface ICandleEngine {
    ingest(tick: Tick): Candle | null;
}

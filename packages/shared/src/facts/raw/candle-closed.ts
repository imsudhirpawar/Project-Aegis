import type { Fact } from '../../fact';
import type { Price } from '../../value-objects/price';
import type { Volume } from '../../value-objects/volume';

export interface CandleFactPayload {
    symbol: string;
    timeframe: string;
    open: Price;
    high: Price;
    low: Price;
    close: Price;
    volume: Volume;
}

export interface CandleClosedFact extends Fact<CandleFactPayload> { }
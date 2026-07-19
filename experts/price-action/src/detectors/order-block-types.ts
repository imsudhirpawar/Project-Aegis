import type { BOSEvent } from "./bos-types";

export type OrderBlockType = "BULLISH" | "BEARISH";

export interface OrderBlock {
  type: OrderBlockType;
  bos: BOSEvent;

  candleIndex: number;

  high: number;
  low: number;

  mitigated: boolean;
}

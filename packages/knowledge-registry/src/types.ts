export type DomainId =
  | "market"
  | "candle"
  | "session"
  | "time"
  | "structure"
  | "liquidity"
  | "smart-money"
  | "volatility"
  | "macro"
  | "news"
  | "correlation"
  | "position"
  | "psychology"
  | "strategy"
  | "memory";

export type DataType =
  | "number"
  | "string"
  | "boolean"
  | "price"
  | "percentage"
  | "volume"
  | "timestamp"
  | "duration"
  | "object"
  | "array";

export interface FactDefinition {
  id: string;
  name: string;
  description: string;
  domain: DomainId;
  dataType: DataType;
  ttl: number;
  providers: string[];
}

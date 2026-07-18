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

export type FactSourceType =
  | "external"
  | "generated"
  | "derived"
  | "user"
  | "ai";

export interface FactDefinition {
  /**
   * Unique ID
   * Example: MKT_001
   */
  id: string;

  /**
   * Human readable name
   */
  name: string;

  /**
   * Description
   */
  description: string;

  /**
   * Knowledge domain
   */
  domain: DomainId;

  /**
   * Runtime value type
   */
  dataType: DataType;

  /**
   * External / Generated / Derived
   */
  sourceType: FactSourceType;

  /**
   * Providers capable of producing this fact
   */
  providers: string[];

  /**
   * Time-to-live in milliseconds.
   * 0 means it never expires.
   */
  ttl: number;

  /**
   * Should the Knowledge Graph persist this fact?
   */
  persistent: boolean;
}

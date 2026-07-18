import type { FactDefinition } from "../../types";

export const MarketSymbolFacts: FactDefinition[] = [
  {
    id: "MKT_010",
    name: "Symbol",
    description: "Trading instrument identifier (e.g. XAUUSD).",
    domain: "market",
    dataType: "string",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 0,
    persistent: true
  },
  {
    id: "MKT_011",
    name: "Base Currency",
    description: "Base asset or currency of the trading instrument.",
    domain: "market",
    dataType: "string",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 0,
    persistent: true
  },
  {
    id: "MKT_012",
    name: "Quote Currency",
    description: "Quote asset or currency of the trading instrument.",
    domain: "market",
    dataType: "string",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 0,
    persistent: true
  }
];

import type { FactDefinition } from "../../types";

export const MarketPriceFacts: FactDefinition[] = [
  {
    id: "MKT_001",
    name: "Bid Price",
    description: "Current best bid price.",
    domain: "market",
    dataType: "price",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_002",
    name: "Ask Price",
    description: "Current best ask price.",
    domain: "market",
    dataType: "price",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_003",
    name: "Mid Price",
    description: "Average of bid and ask price.",
    domain: "market",
    dataType: "price",
    sourceType: "derived",
    providers: ["generated"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_004",
    name: "Last Traded Price",
    description: "Last traded market price.",
    domain: "market",
    dataType: "price",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_005",
    name: "Previous Close Price",
    description: "Previous session closing price.",
    domain: "market",
    dataType: "price",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 0,
    persistent: true
  }
];

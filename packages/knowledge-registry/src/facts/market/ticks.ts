import type { FactDefinition } from "../../types";

export const MarketTickFacts: FactDefinition[] = [
  {
    id: "MKT_008",
    name: "Tick Timestamp",
    description: "Timestamp of the latest market tick.",
    domain: "market",
    dataType: "timestamp",
    sourceType: "external",
    providers: ["mt5", "binance"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_009",
    name: "Tick Direction",
    description: "Direction of the latest tick compared to the previous tick.",
    domain: "market",
    dataType: "string",
    sourceType: "derived",
    providers: ["generated"],
    ttl: 100,
    persistent: false
  }
];

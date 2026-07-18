import type { FactDefinition } from "../../types";

export const MarketSpreadFacts: FactDefinition[] = [
  {
    id: "MKT_006",
    name: "Spread",
    description: "Difference between ask and bid price.",
    domain: "market",
    dataType: "price",
    sourceType: "derived",
    providers: ["generated"],
    ttl: 100,
    persistent: false
  },
  {
    id: "MKT_007",
    name: "Spread Percentage",
    description: "Spread expressed as a percentage of the mid price.",
    domain: "market",
    dataType: "percentage",
    sourceType: "derived",
    providers: ["generated"],
    ttl: 100,
    persistent: false
  }
];

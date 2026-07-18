export * from "./prices";
export * from "./spread";
export * from "./ticks";
export * from "./symbols";

import { MarketPriceFacts } from "./prices";
import { MarketSpreadFacts } from "./spread";
import { MarketTickFacts } from "./ticks";
import { MarketSymbolFacts } from "./symbols";

export const MarketFacts = [
  ...MarketPriceFacts,
  ...MarketSpreadFacts,
  ...MarketTickFacts,
  ...MarketSymbolFacts
];

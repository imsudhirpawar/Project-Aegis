import type { DomainId } from "../types";

export interface DomainDefinition {
  id: DomainId;
  name: string;
  description: string;
}

export const Domains: DomainDefinition[] = [
  {
    id: "market",
    name: "Market",
    description: "Raw market data"
  },
  {
    id: "candle",
    name: "Candles",
    description: "Generated candle data"
  },
  {
    id: "session",
    name: "Sessions",
    description: "Trading sessions"
  },
  {
    id: "time",
    name: "Time",
    description: "Time related information"
  },
  {
    id: "structure",
    name: "Structure",
    description: "Market structure"
  },
  {
    id: "liquidity",
    name: "Liquidity",
    description: "Liquidity information"
  },
  {
    id: "smart-money",
    name: "Smart Money",
    description: "ICT / SMC concepts"
  },
  {
    id: "volatility",
    name: "Volatility",
    description: "Volatility metrics"
  },
  {
    id: "macro",
    name: "Macro",
    description: "Economic data"
  },
  {
    id: "news",
    name: "News",
    description: "News events"
  },
  {
    id: "correlation",
    name: "Correlation",
    description: "Related assets"
  },
  {
    id: "position",
    name: "Position",
    description: "Trading positions"
  },
  {
    id: "psychology",
    name: "Psychology",
    description: "Trader state"
  },
  {
    id: "strategy",
    name: "Strategy",
    description: "Trading strategy"
  },
  {
    id: "memory",
    name: "Memory",
    description: "AI memory"
  }
];

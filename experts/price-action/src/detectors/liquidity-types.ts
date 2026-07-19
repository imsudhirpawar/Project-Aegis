import type { SwingPoint } from "./swing-types";

export type LiquidityType =
  | "BUY_SIDE"
  | "SELL_SIDE";

export interface LiquidityPool {
  type: LiquidityType;
  first: SwingPoint;
  second: SwingPoint;
  level: number;
}

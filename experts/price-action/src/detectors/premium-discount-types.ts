import type { SwingPoint } from "./swing-types";

export type PriceZone = "PREMIUM" | "DISCOUNT" | "EQUILIBRIUM";

export interface PremiumDiscountZone {
  high: SwingPoint;
  low: SwingPoint;

  equilibrium: number;

  currentPrice: number;

  zone: PriceZone;
}

import type { SwingPoint } from "./swing-types";
import type { LiquidityPool } from "./liquidity-types";

export class LiquidityDetector {
  constructor(
    private readonly tolerance = 0.0005
  ) {}

  detect(swings: SwingPoint[]): LiquidityPool[] {
    const pools: LiquidityPool[] = [];

    for (let i = 0; i < swings.length - 1; i++) {
      for (let j = i + 1; j < swings.length; j++) {
        const a = swings[i];
        const b = swings[j];

        if (a.type !== b.type) continue;

        const diff = Math.abs(a.price - b.price);

        if (diff > this.tolerance) continue;

        pools.push({
          type:
            a.type === "HIGH"
              ? "BUY_SIDE"
              : "SELL_SIDE",
          first: a,
          second: b,
          level: (a.price + b.price) / 2
        });
      }
    }

    return pools;
  }
}

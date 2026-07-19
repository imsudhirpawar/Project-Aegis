import type { MarketContext } from "./confluence-types";
import type { TrendState } from "./detectors/trend-types";
import type { LiquidityPool } from "./detectors/liquidity-types";
import type { FairValueGap } from "./detectors/fvg-types";
import type { OrderBlock } from "./detectors/order-block-types";
import type { PremiumDiscountZone } from "./detectors/premium-discount-types";

export class ConfluenceEngine {

  build(
    trend: TrendState,
    liquidity: LiquidityPool[],
    fairValueGaps: FairValueGap[],
    orderBlocks: OrderBlock[],
    premiumDiscount: PremiumDiscountZone
  ): MarketContext {

    let confidence = 0;

    if (trend.trend !== "RANGE") confidence += 30;

    if (liquidity.length) confidence += 15;

    if (fairValueGaps.length) confidence += 20;

    if (orderBlocks.length) confidence += 20;

    if (premiumDiscount.zone !== "EQUILIBRIUM") confidence += 15;

    return {
      trend,
      liquidity,
      fairValueGaps,
      orderBlocks,
      premiumDiscount,
      confidence
    };
  }

}

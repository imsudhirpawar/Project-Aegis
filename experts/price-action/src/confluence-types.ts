import type { TrendState } from "./detectors/trend-types";
import type { LiquidityPool } from "./detectors/liquidity-types";
import type { FairValueGap } from "./detectors/fvg-types";
import type { OrderBlock } from "./detectors/order-block-types";
import type { PremiumDiscountZone } from "./detectors/premium-discount-types";

export interface MarketContext {
  trend: TrendState;

  liquidity: LiquidityPool[];

  fairValueGaps: FairValueGap[];

  orderBlocks: OrderBlock[];

  premiumDiscount: PremiumDiscountZone;

  confidence: number;
}

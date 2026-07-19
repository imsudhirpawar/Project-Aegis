import { BaseExpert } from "@aegis/expert-sdk";
import type { ExpertContext, ExpertSignal } from "@aegis/expert-sdk";

import { SwingDetector } from "./detectors/swing-detector";
import { BOSDetector } from "./detectors/bos-detector";
import { CHoCHDetector } from "./detectors/choch-detector";
import { TrendDetector } from "./detectors/trend-detector";
import { LiquidityDetector } from "./detectors/liquidity-detector";
import { FVGDetector } from "./detectors/fvg-detector";
import { OrderBlockDetector } from "./detectors/order-block-detector";
import { PremiumDiscountDetector } from "./detectors/premium-discount-detector";
import { ConfluenceEngine } from "./confluence-engine";

export class PriceActionExpert extends BaseExpert {
  readonly id = "price-action";
  readonly name = "Price Action Expert";

  private readonly swing = new SwingDetector({
    left: 2,
    right: 2
  });

  private readonly bos = new BOSDetector();
  private readonly choch = new CHoCHDetector();
  private readonly trend = new TrendDetector();
  private readonly liquidity = new LiquidityDetector();
  private readonly fvg = new FVGDetector();
  private readonly orderBlocks = new OrderBlockDetector();
  private readonly premiumDiscount = new PremiumDiscountDetector();
  private readonly confluence = new ConfluenceEngine();

  evaluate(context: ExpertContext): ExpertSignal | null {
    const candles = context.candles;

    const swings = this.swing.detect(candles);
    const bos = this.bos.detect(candles, swings);
    const choch = this.choch.detect(bos);
    const trend = this.trend.detect(bos, choch);
    const liquidity = this.liquidity.detect(swings);
    const fvgs = this.fvg.detect(candles);
    const orderBlocks = this.orderBlocks.detect(candles, bos);

    const lastHigh = [...swings].reverse().find(s => s.type === "HIGH");
    const lastLow = [...swings].reverse().find(s => s.type === "LOW");

    if (!lastHigh || !lastLow || candles.length === 0) {
      return null;
    }

    const premiumDiscount = this.premiumDiscount.detect(
      lastHigh,
      lastLow,
      candles.at(-1)!.close
    );

    const market = this.confluence.build(
      trend,
      liquidity,
      fvgs,
      orderBlocks,
      premiumDiscount
    );

    return {
      expert: this.id,
      type: "MARKET_CONTEXT",
      confidence: market.confidence,
      payload: market,
      timestamp: context.timestamp
    };
  }
}

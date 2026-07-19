import { BaseExpert } from "@aegis/expert-sdk";
import type { ExpertContext, ExpertSignal } from "@aegis/expert-sdk";

export class PriceActionExpert extends BaseExpert {
  readonly id = "price-action";
  readonly name = "Price Action";

  evaluate(_context: ExpertContext): ExpertSignal | null {
    return {
      expert: this.id,
      type: "PRICE_ACTION",
      confidence: 0.8,
      payload: {},
      timestamp: Date.now()
    };
  }
}

import type { SwingPoint } from "./swing-types";
import type { PremiumDiscountZone } from "./premium-discount-types";

export class PremiumDiscountDetector {

  detect(
    high: SwingPoint,
    low: SwingPoint,
    currentPrice: number
  ): PremiumDiscountZone {

    const equilibrium = (high.price + low.price) / 2;

    let zone: PremiumDiscountZone["zone"] = "EQUILIBRIUM";

    if (currentPrice > equilibrium) {
      zone = "PREMIUM";
    } else if (currentPrice < equilibrium) {
      zone = "DISCOUNT";
    }

    return {
      high,
      low,
      equilibrium,
      currentPrice,
      zone
    };
  }

}

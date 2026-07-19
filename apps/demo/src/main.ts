import { PriceActionExpert } from "@aegis/price-action";
import type { Candle } from "@aegis/candle-engine";

const expert = new PriceActionExpert();

const candles: Candle[] = [
  {
    openTime: 1,
    endTime: 2,
    open: 100,
    high: 102,
    low: 99,
    close: 101,
    volume: 100
  },
  {
    openTime: 2,
    endTime: 3,
    open: 101,
    high: 103,
    low: 100,
    close: 102,
    volume: 100
  },
  {
    openTime: 3,
    endTime: 4,
    open: 102,
    high: 105,
    low: 101,
    close: 104,
    volume: 100
  },
  {
    openTime: 4,
    endTime: 5,
    open: 104,
    high: 104,
    low: 98,
    close: 99,
    volume: 100
  },
  {
    openTime: 5,
    endTime: 6,
    open: 99,
    high: 100,
    low: 95,
    close: 96,
    volume: 100
  },
  {
    openTime: 6,
    endTime: 7,
    open: 96,
    high: 108,
    low: 96,
    close: 107,
    volume: 100
  },
  {
    openTime: 7,
    endTime: 8,
    open: 107,
    high: 110,
    low: 106,
    close: 109,
    volume: 100
  }
];

const signal = expert.evaluate({
  timestamp: Date.now(),
  candles
});

console.log("\n==============================");
console.log("AEGIS PRICE ACTION DEMO");
console.log("==============================\n");

if (!signal) {
  console.log("No signal generated.");
  process.exit(0);
}

console.dir(signal, { depth: null });

import { EventBus } from '../src';
import { FactType } from '@aegis/shared';

const bus = new EventBus();

bus.subscribe(FactType.CandleClosed, (fact) => {
  console.log('Received Fact:');
  console.log(fact);
});

bus.publish({
  metadata: {
    id: '1',
    type: FactType.CandleClosed,
    timestamp: Date.now(),
    source: 'demo',
  },
  payload: {
    symbol: 'EURUSD',
    timeframe: '1m',
    open: 1.1000,
    high: 1.1010,
    low: 1.0990,
    close: 1.1005,
    volume: 1000,
  },
});

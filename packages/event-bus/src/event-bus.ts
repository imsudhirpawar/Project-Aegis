import type { Fact } from '@aegis/shared';
import { FactType } from '@aegis/shared';

export type FactHandler = (fact: Fact) => void;

export class EventBus {
  private readonly handlers = new Map<FactType, FactHandler[]>();

  subscribe(type: FactType, handler: FactHandler): void {
    const handlers = this.handlers.get(type);

    if (handlers) {
      handlers.push(handler);
      return;
    }

    this.handlers.set(type, [handler]);
  }

  publish(fact: Fact): void {
    const handlers = this.handlers.get(fact.metadata.type);

    if (!handlers) {
      return;
    }

    for (const handler of handlers) {
      handler(fact);
    }
  }
}

import type { Event, EventHandler, IEventBus } from "./types";

export class EventBus implements IEventBus {
  private readonly handlers = new Map<string, Set<EventHandler>>();

  publish<T>(event: Event<T>): void {
    const handlers = this.handlers.get(event.name);

    if (!handlers) {
      return;
    }

    for (const handler of handlers) {
      handler(event);
    }
  }

  subscribe<T>(
    eventName: string,
    handler: EventHandler<T>
  ): () => void {
    let handlers = this.handlers.get(eventName);

    if (!handlers) {
      handlers = new Set<EventHandler>();
      this.handlers.set(eventName, handlers);
    }

    handlers.add(handler as EventHandler);

    return () => {
      handlers?.delete(handler as EventHandler);

      if (handlers && handlers.size === 0) {
        this.handlers.delete(eventName);
      }
    };
  }

  once<T>(
    eventName: string,
    handler: EventHandler<T>
  ): () => void {
    const unsubscribe = this.subscribe(eventName, (event) => {
      unsubscribe();
      handler(event as Event<T>);
    });

    return unsubscribe;
  }

  clear(): void {
    this.handlers.clear();
  }
}

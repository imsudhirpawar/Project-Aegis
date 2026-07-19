export interface Event<T = unknown> {
  name: string;
  payload: T;
  timestamp: number;
}

export type EventHandler<T = unknown> = (event: Event<T>) => void;

export interface IEventBus {
  publish<T>(event: Event<T>): void;

  subscribe<T>(
    eventName: string,
    handler: EventHandler<T>
  ): () => void;

  once<T>(
    eventName: string,
    handler: EventHandler<T>
  ): () => void;

  clear(): void;
}

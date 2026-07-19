import type { EventBus } from "@aegis/event-bus";
import type { KnowledgeGraph } from "@aegis/knowledge-graph";

import type { IDataFusion, IncomingFact } from "./types";

export class DataFusion implements IDataFusion {
  constructor(
    private readonly graph: KnowledgeGraph,
    private readonly eventBus: EventBus
  ) {}

  ingest<T>(fact: IncomingFact<T>): void {
    this.graph.set({
      factId: fact.factId,
      value: fact.value,
      provider: fact.provider,
      timestamp: fact.timestamp
    });

    this.eventBus.publish({
      name: "KnowledgeUpdated",
      payload: fact,
      timestamp: fact.timestamp
    });
  }
}

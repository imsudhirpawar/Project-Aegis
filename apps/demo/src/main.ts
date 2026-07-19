import { EventBus } from "@aegis/event-bus";
import { KnowledgeGraph } from "@aegis/knowledge-graph";
import { DataFusion } from "@aegis/data-fusion";
import { PriceActionExpert } from "@aegis/price-action";
import { DecisionEngine } from "@aegis/decision-engine";

const eventBus = new EventBus();
const graph = new KnowledgeGraph();
const fusion = new DataFusion(graph, eventBus);
const expert = new PriceActionExpert();
const decisionEngine = new DecisionEngine();

eventBus.subscribe("KnowledgeUpdated", (event) => {
  console.log("\n📢 EVENT");
  console.log(event);

  console.log("\n🧠 GRAPH");
  console.log(graph.get(event.payload.factId));

  const signal = expert.evaluate({
    timestamp: Date.now()
  });

  if (!signal) return;

  console.log("\n📈 SIGNAL");
  console.log(signal);

  const decision = decisionEngine.decide([signal]);

  console.log("\n🎯 DECISION");
  console.log(decision);
});

fusion.ingest({
  factId: "MKT_001",
  value: 3367.25,
  provider: "mock",
  timestamp: Date.now()
});

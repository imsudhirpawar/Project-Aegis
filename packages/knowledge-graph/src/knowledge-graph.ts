import type { IKnowledgeGraph, KnowledgeNode } from "./types";

export class KnowledgeGraph implements IKnowledgeGraph {
  private readonly nodes = new Map<string, KnowledgeNode>();

  set<T>(node: KnowledgeNode<T>): void {
    this.nodes.set(node.factId, node as KnowledgeNode);
  }

  get<T>(factId: string): KnowledgeNode<T> | undefined {
    return this.nodes.get(factId) as KnowledgeNode<T> | undefined;
  }

  has(factId: string): boolean {
    return this.nodes.has(factId);
  }

  delete(factId: string): boolean {
    return this.nodes.delete(factId);
  }

  clear(): void {
    this.nodes.clear();
  }

  size(): number {
    return this.nodes.size;
  }

  values(): IterableIterator<KnowledgeNode> {
    return this.nodes.values();
  }
}

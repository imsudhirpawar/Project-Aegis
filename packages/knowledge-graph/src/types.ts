export interface KnowledgeNode<T = unknown> {
  factId: string;
  value: T;
  timestamp: number;
  provider: string;
}

export interface IKnowledgeGraph {
  set<T>(node: KnowledgeNode<T>): void;

  get<T>(factId: string): KnowledgeNode<T> | undefined;

  has(factId: string): boolean;

  delete(factId: string): boolean;

  clear(): void;

  size(): number;

  values(): IterableIterator<KnowledgeNode>;
}

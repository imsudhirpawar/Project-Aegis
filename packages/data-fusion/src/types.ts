export interface IncomingFact<T = unknown> {
  factId: string;
  value: T;
  provider: string;
  timestamp: number;
}

export interface IDataFusion {
  ingest<T>(fact: IncomingFact<T>): void;
}

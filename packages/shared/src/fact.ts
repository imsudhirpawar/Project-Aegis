import type { FactMetadata } from './fact-metadata';

export interface Fact<T = unknown> {
  metadata: FactMetadata;
  payload: T;
}
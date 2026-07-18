import type { UnixTimestamp } from './types/unix-timestamp';
import { FactType } from './fact-type';

export interface FactMetadata {
  id: string;
  type: FactType;
  timestamp: UnixTimestamp;
  source: string;
}
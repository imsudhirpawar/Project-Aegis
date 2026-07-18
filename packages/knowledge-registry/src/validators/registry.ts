import type { FactDefinition } from "../types";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export function validateRegistry(
  facts: FactDefinition[]
): ValidationResult {
  const errors: string[] = [];

  const ids = new Set<string>();

  for (const fact of facts) {
    if (ids.has(fact.id)) {
      errors.push(`Duplicate fact id: ${fact.id}`);
    }

    ids.add(fact.id);

    if (fact.ttl < 0) {
      errors.push(`${fact.id}: ttl cannot be negative`);
    }

    if (fact.providers.length === 0) {
      errors.push(`${fact.id}: at least one provider is required`);
    }

    if (!fact.name.trim()) {
      errors.push(`${fact.id}: name cannot be empty`);
    }

    if (!fact.description.trim()) {
      errors.push(`${fact.id}: description cannot be empty`);
    }
  }

  return {
    valid: errors.length === 0,
    errors
  };
}

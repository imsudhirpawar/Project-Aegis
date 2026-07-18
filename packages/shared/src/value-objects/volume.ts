export type Volume = number & {
  readonly __brand: 'Volume';
};

export function volume(value: number): Volume {
  return value as Volume;
}
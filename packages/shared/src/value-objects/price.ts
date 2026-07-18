export type Price = number & {
  readonly __brand: 'Price';
};

export function price(value: number): Price {
  return value as Price;
}
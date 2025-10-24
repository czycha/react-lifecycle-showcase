export function repeat<R>(count: number, map: (index: number) => R): R[] {
  return Array.from({ length: count }, (_, index) => map(index));
}

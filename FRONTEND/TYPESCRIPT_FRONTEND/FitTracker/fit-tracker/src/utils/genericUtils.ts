import type { Identifiable } from "../types/identifiable";

export function getLastElement<T>(array: T[]): T | undefined {
  if (array.length === 0) {
    return undefined;
  }
  return array[array.length - 1];
}

export function findById<T extends Identifiable>(
  array: T[],
  id: number,
): T | undefined {
  return array.find((item) => item.id === id);
}

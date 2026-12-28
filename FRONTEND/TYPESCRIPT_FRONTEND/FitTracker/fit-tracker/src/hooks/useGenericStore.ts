import { useState, useSyncExternalStore } from "react";
import { GenericStore } from "../stores/genericStore";
import type { Identifiable } from "../types/identifiable";

export function useGenericStore<T extends Identifiable>(
  initialItems: T[] = [],
) {
  const [store] = useState(() => new GenericStore<T>(initialItems));
  useSyncExternalStore(store.subscribe, store.getSnapshot);
  const items = store.getAll();
  return { store, items };
}

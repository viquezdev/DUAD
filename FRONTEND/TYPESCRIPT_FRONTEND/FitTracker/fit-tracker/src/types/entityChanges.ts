import type { Identifiable } from "./identifiable";

export type EntityChanges<T extends Identifiable> = Partial<Omit<T, "id">>;

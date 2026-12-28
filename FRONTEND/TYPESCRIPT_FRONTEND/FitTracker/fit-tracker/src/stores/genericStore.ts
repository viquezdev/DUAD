import type { Identifiable } from "../types/identifiable";
import type { EntityChanges } from "../types/entityChanges";
import type { Listener } from "../types/listener";

export class GenericStore<T extends Identifiable> {
  private items: T[];
  private listeners = new Set<Listener>();
  private version: number = 0;
  constructor(initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  private notify(): void {
    this.version++;
    this.listeners.forEach((listener) => listener());
  }

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);

    return () => {
      this.listeners.delete(listener);
    };
  };

  getSnapshot = (): number => {
    return this.version;
  };

  getAll(): T[] {
    return [...this.items];
  }

  add(item: T): boolean {
    if (this.items.some((existingItem) => existingItem.id === item.id)) {
      return false;
    }
    this.items.push(item);
    this.notify();
    return true;
  }

  getById(id: number): T | undefined {
    return this.items.find((item) => item.id === id);
  }

  remove(id: number): boolean {
    const index = this.items.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }
    this.items.splice(index, 1);
    this.notify();
    return true;
  }

  update(id: number, changes: EntityChanges<T>): T | undefined {
    const index = this.items.findIndex((item) => item.id === id);

    if (index === -1) {
      return undefined;
    }

    const currentItem = this.items[index];

    const updatedItem = {
      ...currentItem,
      ...changes,
      id: currentItem.id,
    };

    this.items[index] = updatedItem;
    this.notify();
    return updatedItem;
  }

  search(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }
}

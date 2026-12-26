import type { Identifiable } from "../types/identifiable";
import type { EntityChanges } from "../types/entityChanges";

export class GenericStore<T extends Identifiable> {
  private items: T[];
  constructor(initialItems: T[] = []) {
    this.items = [...initialItems];
  }

  getAll(): T[] {
    return [...this.items];
  }

  add(item: T): boolean {
    if (this.items.some((existingItem) => existingItem.id === item.id)) {
      return false;
    }
    this.items.push(item);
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

    return updatedItem;
  }

  search(predicate: (item: T) => boolean): T[] {
    return this.items.filter(predicate);
  }
}

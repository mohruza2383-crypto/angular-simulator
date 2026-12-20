
export class Collection<T> {
  private items: T[] = [];

  getAll(): T[] {
    return this.items;
  }

  getOne(index: number): T | undefined {
    return this.items[index];
  }

  clear(): void {
    this.items = [];
  }

  deleteOne(index: number): void {
    this.items.splice(index, 1);
  }

  replaceOne(index: number, newItem: T): void {
    this.items[index] = newItem;
  }
}

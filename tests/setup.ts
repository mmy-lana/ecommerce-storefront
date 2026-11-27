/**
 * Test setup: provide a minimal in-memory `localStorage` so the zustand
 * `persist` middleware (cart store) can hydrate in the Node test runtime.
 */

class MemoryStorage {
  private map = new Map<string, string>();

  getItem(key: string): string | null {
    return this.map.has(key) ? this.map.get(key)! : null;
  }

  setItem(key: string, value: string): void {
    this.map.set(key, String(value));
  }

  removeItem(key: string): void {
    this.map.delete(key);
  }

  clear(): void {
    this.map.clear();
  }

  key(index: number): string | null {
    return [...this.map.keys()][index] ?? null;
  }

  get length(): number {
    return this.map.size;
  }
}

const g = globalThis as unknown as { localStorage?: Storage };
if (typeof g.localStorage === "undefined") {
  g.localStorage = new MemoryStorage() as unknown as Storage;
}

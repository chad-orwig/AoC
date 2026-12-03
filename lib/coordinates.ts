import type { FixedLengthNumberTuple } from "./types";

export class Coordinates<D extends number,T> implements Map<FixedLengthNumberTuple<D>,T> {

  private readonly map: Map<string, T> = new Map();
  private static readonly stringify = (key: number[]) => JSON.stringify(key);
  private static readonly parse = <N extends number>(s: string) => {
    const v = JSON.parse(s) as unknown as FixedLengthNumberTuple<N>;
    return v;
  };
  clear(): void {
    this.map.clear();
  }
  delete(key: FixedLengthNumberTuple<D>): boolean {
    return this.map.delete(Coordinates.stringify(key));
  }
  forEach(callbackfn: (value: T, key: FixedLengthNumberTuple<D>, map: Map<FixedLengthNumberTuple<D>, T>) => void, thisArg?: any): void {
   return this.map.forEach((v, k) => callbackfn(v, Coordinates.parse(k), this), thisArg);
  }
  get(key: FixedLengthNumberTuple<D>): T | undefined {
    return this.map.get(Coordinates.stringify(key));
  }
  has(key: FixedLengthNumberTuple<D>): boolean {
    return this.map.has(Coordinates.stringify(key));
  }
  set(key: FixedLengthNumberTuple<D>, value: T): this {
    this.map.set(Coordinates.stringify(key), value);
    return this;
  }
  get size(): number {
    return this.map.size;
  }
  entries(): MapIterator<[FixedLengthNumberTuple<D>, T]> {
    return this.map.entries().map(([k, v]) => ([Coordinates.parse(k), v]));
  }
  keys(): MapIterator<FixedLengthNumberTuple<D>> {
    return this.map.keys().map(k => Coordinates.parse(k));
  }
  values(): MapIterator<T> {
    return this.map.values();
  }
  getOrInsert(key: FixedLengthNumberTuple<D>, defaultValue: T): T {
    return this.map.getOrInsert(Coordinates.stringify(key), defaultValue);
  }
  getOrInsertComputed(key: FixedLengthNumberTuple<D>, callback: (key: FixedLengthNumberTuple<D>) => T): T {
    return this.map.getOrInsertComputed(Coordinates.stringify(key), (key) => callback(Coordinates.parse(key)));
  }
  [Symbol.iterator](): MapIterator<[FixedLengthNumberTuple<D>, T]> {
    return this.entries();
  }
  get [Symbol.toStringTag](): string {
    return "Coordinates";
  }

  public static fromInputMap(input: string) {
    const coords: Coordinates<2, string> = new Coordinates();
    input.split('\n')
      .map(
        (line, row) => line.split('')
        .forEach((v, col) => coords.set([col,row], v))
      );
    return coords;
  }
}




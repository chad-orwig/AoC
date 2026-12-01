export class Range implements Iterable<number> {
  min!: number;
  max!: number;
  constructor(min: number, max: number);
  constructor(str: string);
  constructor(...args: any[]) {
    if (args.length === 2) {
      this.initNumbers(args[0], args[1]);
    } else {
      this.initString(args[0]);
    }
  }
  private initNumbers(min: number, max: number) {
    this.min = min;
    this.max = max;
  }
  private initString(str: string) {
    const [min, max] = str.split('-').map(Number) as [number, number];
    this.initNumbers(min, max);
  }
  public contains(num: number) {
    return num >= this.min && num <= this.max;
  }
  public get length() {
    return this.max - this.min + 1;
  }
  public mergable(range: Range) {
    return (this.min >= range.min && this.min <= range.max)
      || (this.max >= range.min && this.max <= range.max)
      || (this.min <= range.min && this.max >= range.max)
  }
  public mergeIn(ranges: Range[]) {
    const range = ranges.find(range => this.mergable(range));
    if (range) {
      range.min = Math.min(range.min, this.min);
      range.max = Math.max(range.max, this.max);
      return true;
    }
    else {
      return false;
    }
  }
  public clone() {
    return new Range(this.min, this.max);
  }
  public *[Symbol.iterator]() {
    for (let i = this.min; i <= this.max; i++) {
      yield i;
    }
  }
}
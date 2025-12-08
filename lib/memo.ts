export type UnknownFunction = (...args: any[]) => any;
export type KeyGen<F extends UnknownFunction> = (...args: Parameters<F>) => string;
export function joinGen<F extends UnknownFunction> (seperator: string = ',') {
  return (...args: Parameters<F>) => args.join(seperator)
}
export function memo<F extends UnknownFunction>(fn: F, keyGen: KeyGen<F> = joinGen<F>()) {
  const cache = new Map()
  return (...args: Parameters<F>) => {
    const key = keyGen(...args);
    if (cache.has(key)) {
      return cache.get(key);
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  }
}
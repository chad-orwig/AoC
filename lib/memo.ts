import type { UnknownFunction, KeyGen } from "./types";

export function joinGen<F extends UnknownFunction> (seperator: string = ',') {
  return (...args: Parameters<F>) => args.map(a => JSON.stringify(a))
    .join(seperator)
}
export function memo<F extends UnknownFunction>(fn: F, keyGen: KeyGen<F> = joinGen<F>()) {
  const cache = new Map<ReturnType<typeof keyGen>, ReturnType<F>>()
  const memoizedFn = (...args: Parameters<F>): ReturnType<F> => {
    const key = keyGen(...args);
    if (cache.has(key)) {
      return cache.get(key) as ReturnType<F>;
    }
    const result = fn(...args);
    cache.set(key, result);
    return result;
  }
  memoizedFn.cache = cache;
  return memoizedFn;
}
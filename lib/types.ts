export type FixedLengthTuple<N extends number, T, Acc extends T[] = []> =
  (Acc['length'] extends N ? Acc :
  FixedLengthTuple<N, T, [...Acc, T]> )
  & T[];

export type FixedLengthNumberTuple<N extends number> = FixedLengthTuple<N, number>;

export type UnknownFunction = (...args: any[]) => any;
export type KeyGen<F extends UnknownFunction> = (...args: Parameters<F>) => string;


export type MapEntry<M> = M extends Map<infer K, infer V> ? [K, V] : never;
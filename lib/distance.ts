import type { FixedLengthNumberTuple } from "./types";

export function euclideanDist<N extends number>(a: FixedLengthNumberTuple<N>, b: FixedLengthNumberTuple<N>) {
  
  const sums = a.map((a,i) => a - (b[i] as number))
    .map((d) => d * d)
    .reduce((acc, d) => acc + d, 0);

  return Math.sqrt(sums)
}
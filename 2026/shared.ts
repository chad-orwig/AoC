export const colorWheel = ["r", "o", "y", "g", "b", "v"] as const;
export const unk = '?';
export type Unknown = typeof unk;
export type Color = (typeof colorWheel)[number];
export type ColorOrUnknown = Color | Unknown;

export function isColor(s: string): asserts s is Color {
  if (!colorWheel.includes(s as Color))
    throw new Error(`${s} is not a Color`);
}

export function isColorList(l: string[]): asserts l is Color[] {
  l.forEach(isColor);
}

export function isColorOrUnknown(s: string): asserts s is ColorOrUnknown {
  if(s === unk) return;
  if (!colorWheel.includes(s as Color))
    throw new Error(`${s} is not a Color or Unknown`);
}

export function isColorOrUnknownList(l: string[]): asserts l is ColorOrUnknown[] {
  try {
    l.forEach(isColorOrUnknown);
  }
  catch(e) {
    throw new Error(`${l} is not a ColorOrUnknown List`);
  }
}

export function safeMin(nums: number[]) {
  let min = Infinity;
  nums.forEach(n => {
    if(n < min) {
      min = n;
    }
  });

  return min;

}
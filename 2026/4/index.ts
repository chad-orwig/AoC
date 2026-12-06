import { colorWheel, isColorList, isColorOrUnknownList, safeMin, unk, type Color, type ColorOrUnknown } from '../shared';
import { input } from './input';

function possibleBarcodes(list: ColorOrUnknown[]): Color[][] {
  const firstUnk = list.indexOf(unk);
  if(firstUnk === -1) {
    isColorList(list);
    return [list];
  }
  const eachColorReplace = colorWheel.map(c => ([...list.slice(0,firstUnk), c, ...list.slice(firstUnk + 1)]));
  return eachColorReplace.flatMap(possibleBarcodes);
}

function print(instructions: string, length: number) {
  const instructionCount = Math.ceil(length/ instructions.length);
  return new Array(instructionCount)
    .fill(instructions)
    .join('')
    .slice(0, length);
}

function isItPossible(list: ColorOrUnknown[], length: number) {
  const requiredColors: Color[] = [];

  for(let i = 0; i < list.length; i++) {
    const c = list[i];
    if(c !== unk && c !== undefined) {
      const instructionIndex = i % length;
      const currentRequired = requiredColors[instructionIndex];
      if(currentRequired !== undefined && currentRequired !== c) {
        return false;
      }
      requiredColors[instructionIndex] = c;
    }
  }
  return true;
}

function bestPossibleNumInstructions(barcodeWithUnknowns: ColorOrUnknown[]) {
  for(let i = 1; i <= barcodeWithUnknowns.length; i++) {
    if(isItPossible(barcodeWithUnknowns, i))
      return i;
  }
  throw new Error('shoul not get here');
}



const p1 =
  input.split('\n')
    .map((line) => line.split(''))
    .map((list) => {
      isColorOrUnknownList(list);
      return list;
    })
    .map(bestPossibleNumInstructions)
    .reduce((a,b) => a + b);

console.log(p1);

const p2Pattern = input.replaceAll('\n', '').split('');

isColorOrUnknownList(p2Pattern);

const p2 = bestPossibleNumInstructions(p2Pattern);

console.log(p2);
import { input } from './input';
import { Range } from 'lib';

const [rangesInput, ingredientInput] = input.split('\n\n') as [string, string];
const ranges = rangesInput?.split('\n')
  .map(line => new Range(line));

const isFresh = (id: number) => {
  return ranges.find(range => range.contains(id));
}

const ingredientIds = ingredientInput.split('\n')
  .map(Number);

const p1 = ingredientIds.filter(isFresh).length;

console.log(p1);
const finalizedRanges = [];

while(ranges.length) {
  const range = ranges.pop() as Range;
  if (!range.mergeIn(ranges)) {
    finalizedRanges.push(range);
  }
}

const p2 = finalizedRanges.reduce((sum, range) => sum + range.length, 0);
console.log(p2);

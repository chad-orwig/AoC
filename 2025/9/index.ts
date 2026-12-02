import { memo, Range, type FixedLengthNumberTuple, type FixedLengthTuple, type MapEntry } from 'lib';
import { input } from './input';

const redTiles = input.split('\n')
  .map((line) => line.split(',')
    .map(Number)
  ).map((coords, id) => [id, ...coords] as FixedLengthNumberTuple<3>);
const keyFn = (a: FixedLengthNumberTuple<3>, b: FixedLengthNumberTuple<3>) => {
  return [a[0], b[0]].sort((a, b) => a - b).join(',');
};
const getRect = memo<((a: FixedLengthNumberTuple<3>, b: FixedLengthNumberTuple<3>) => number)>((a, b) => {
  return Math.abs(a[2] - b[2] + 1) * Math.abs(a[1] - b[1] + 1);
}, keyFn);

redTiles.forEach((a, aId, arr) => arr.slice(aId + 1).forEach((b) => {
  getRect(a, b);
}));

const p1 = getRect.cache.values()
  .reduce((acc, cur) => Math.max(acc, cur), 0);

console.log(p1);

type RowRange = {
  col: number;
  row: Range;
}

type ColRange = {
  col: Range;
  row: number
}

type ValidRange = RowRange | ColRange;

const isColRange = (range: ValidRange): range is ColRange => range.col instanceof Range;
const isRowRange = (range: ValidRange): range is RowRange => range.row instanceof Range;

const doRangesIntersect = (col: ColRange, row: RowRange) => {
  return row.row.contains(col.row) && col.col.contains(row.col);
}

const buildValidRanges = (sourceId: number) => {
  const sourceTile = redTiles[sourceId]!;
  return [redTiles[sourceId - 1], redTiles[sourceId + 1]]
    .filter((t) => t !== undefined)
    .map((t) => [t[1] - sourceTile[1], t[2] - sourceTile[2]])
    .map(([colDiff, rowDiff]): ValidRange => {
      if(colDiff) {
        const positiveDirection = colDiff > 0;
        const min = positiveDirection ? sourceTile[1] : sourceTile[1] + colDiff;
        const max = positiveDirection ? sourceTile[1] + colDiff : sourceTile[1];
        const col = new Range(min, max);
        return { col, row: sourceTile[2] } as ColRange;
      }
      else {
        const positiveDirection = rowDiff! > 0;
        const min = positiveDirection ? sourceTile[2] : sourceTile[2] + rowDiff!;
        const max = positiveDirection ? sourceTile[2] + rowDiff! : sourceTile[2];
        const row = new Range(min, max);
        return { row, col: sourceTile[1] } as RowRange;
      }
    })
};
type Tile = typeof redTiles[number];
const validRanges = redTiles.flatMap((_, id) => buildValidRanges(id));

const colRanges = new Map<number, ColRange[]>();
const rowRanges = new Map<number, RowRange[]>();

validRanges.forEach((range) => {
  if(isColRange(range)) {
    const ranges = colRanges.get(range.row) ?? [];
    const merged = range.col.mergeIn(ranges.map(r => r.col ));
    if(!merged) ranges.push(range);
    colRanges.set(range.row, ranges);
  }
  else {
    const ranges = rowRanges.get(range.col) ?? [];
    const merged = range.row.mergeIn(ranges.map(r => r.row));
    if(!merged) ranges.push(range);
    rowRanges.set(range.col, ranges);
  }
})

const isValid = (rect: MapEntry<typeof getRect.cache>)  => {
  const tiles = rect[0]
    .split(',')
    .map(Number)
    .map(id => redTiles[id]) as FixedLengthTuple<2, Tile>;

  const colBoundries = tiles.map(t => t[1]).sort((a, b) => a - b) as FixedLengthNumberTuple<2>;
  const rectCols = new Range(colBoundries[0], colBoundries[1]);
  const rowBoundries = tiles.map(t => t[2]).sort((a, b) => a - b)as FixedLengthNumberTuple<2>;
  const rectRows = new Range(rowBoundries[0], rowBoundries[1]);
  
  for(const row of rectRows) {
    
  }

}

const entry = [...getRect.cache.entries()][0]!

isValid(entry)

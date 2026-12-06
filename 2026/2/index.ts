import input from "./input";
import { colorWheel, isColorList, type Color } from '../shared';

const program = input.split('');
isColorList(program);

function distance (from: Color, to: Color) {
  const rawDist = colorWheel.indexOf(to) - colorWheel.indexOf(from);
  const dist = rawDist > 0 ?
    rawDist :
    rawDist + colorWheel.length;
  return dist;
}

const p1 = program.reduce((agg, val) => {
  agg.dist += distance(agg.loc, val);
  agg.loc = val;
  return agg;

}, {loc: "r" as Color, dist: 0});

console.log(p1);

const p2PatternOrder = [colorWheel[0], ...colorWheel.slice(1).reverse()];
const p2Program = [...program];

p2Program.sort((a,b) => p2PatternOrder.indexOf(a) - p2PatternOrder.indexOf(b));

const p2 = p2Program.reduce((agg, val) => {
  agg.dist += distance(agg.loc, val);
  agg.loc = val;
  return agg;

}, {loc: "r" as Color, dist: 0});

console.log(p2);

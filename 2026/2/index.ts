import input from "./input";

const pattern = ["r", "o", "y", "g", "b", "v"] as const;
type WaypointColor = (typeof pattern)[number];

function isWaypointColor(s: string): asserts s is WaypointColor {
  if (!pattern.includes(s as WaypointColor))
    throw new Error('Not a WaypointColor');
}

function isWaypointColorList(l: string[]): asserts l is WaypointColor[] {
  l.forEach(isWaypointColor);
}

const program = input.split('');
isWaypointColorList(program);

function distance (from: WaypointColor, to: WaypointColor) {
  const rawDist = pattern.indexOf(to) - pattern.indexOf(from);
  const dist = rawDist > 0 ?
    rawDist :
    rawDist + pattern.length;
  return dist;
}

const p1 = program.reduce((agg, val) => {
  agg.dist += distance(agg.loc, val);
  agg.loc = val;
  return agg;

}, {loc: "r" as WaypointColor, dist: 0});

console.log(p1);

const p2PatternOrder = [pattern[0], ...pattern.slice(1).reverse()];
const p2Program = [...program];

p2Program.sort((a,b) => p2PatternOrder.indexOf(a) - p2PatternOrder.indexOf(b));

const p2 = p2Program.reduce((agg, val) => {
  agg.dist += distance(agg.loc, val);
  agg.loc = val;
  return agg;

}, {loc: "r" as WaypointColor, dist: 0});

console.log(p2);





import { bfs } from "lib";

let val = 0;

const append = (num: number) => () => {
  val = Number(val.toString() + num.toString());
}
const mult = (num: number) => () => {
  val = val * num;
}
const div = (num: number) => () => {
  val = Math.floor(val / num);
}
const replace = (from: number, to: number) => {
  const fromString = from.toString();
  const toString = to.toString();
  return () => {
    val = Number(val.toString().replaceAll(fromString, toString));
  }
}
const oct = () => {
  val = Number(val.toString(8))
}
const bksp = () => {
  val = Number(val.toString().slice(0, -1));
}

const myButtons = [
  mult(8),
  append(8),
  oct,
  div(2),
  mult(9),
  replace(1,9),
  replace(0,9),
  bksp,
  append(2),
];

const combos = myButtons.flatMap(btn1 => myButtons.flatMap(btn2 => myButtons.map(btn3 => ([btn1, btn2, btn3 ] as const))));

const seenVals = new Set<number>();

combos.forEach((btnCombo) => {
  val = 0;
  btnCombo.forEach(btn => btn());
  seenVals.add(val);
});

const p1 = seenVals.values()
  .reduce((a,b) => a + b);

console.log(p1);

const results = bfs([0], (v => {
  return myButtons.map((btn) => {
    val = v;
    btn();
    return val;
  }).filter((n) => n < 10000);
}), (n) => n) as Set<number>;

const p2 = results.values()
  .reduce((a,b) => a + b);

console.log(p2);
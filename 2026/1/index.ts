import input from "./input"
const list = input.split('\n')
  .map(Number);

const counts = list
  .reduce((counts: {[key: number]: number}, val) => {
    counts[val] = (counts?.[val] ?? 0) + 1;
    return counts;
  },{});

const p1 = Object.entries(counts)
  .toSorted((a,b) => b[1] - a[1])
  .slice(0,3)
  .map((v) => v[0])
  .map(Number)
  .reduce((a,b) => a * b);

console.log(p1);

const p2 = Object.entries(counts)
  .toSorted((a,b) => a[1] - b[1])
  .slice(0,3)
  .map((v) => v[0])
  .map(Number)
  .reduce((a,b) => a * b);


console.log(p2);
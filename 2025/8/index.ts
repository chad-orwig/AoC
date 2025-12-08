import { input } from "./input";
import { euclideanDist, memo, type FixedLengthNumberTuple, type FixedLengthTuple } from 'lib';

const boxes = input.split('\n')
  .map((line, id) => {
    const [x, y, z] = line.split(',').map(Number) as FixedLengthNumberTuple<3>;
    return { x, y, z, id };
  });

type JunctionBox = typeof boxes[number];

const keyFn = (a: JunctionBox, b: JunctionBox) => [a.id,b.id].sort().join(',');

const distance = memo((a: JunctionBox, b: JunctionBox) => {
  return euclideanDist<3>([a.x, a.y, a.z], [b.x, b.y, b.z]);
}, keyFn);

boxes.forEach((b, i, arr) => {
  arr.slice(i + 1).forEach((b2) => {
    distance(b, b2);
  });
});

const distances = [...distance.cache.entries()]
  .sort((a,b) => a[1] - b[1]);

class Circuit {
  boxes: Set<JunctionBox>;
  constructor(boxArr: JunctionBox[] = []) {
    this.boxes = new Set(boxArr);
  }
  join(other: Circuit) {
    other.boxes.forEach((b) => this.boxes.add(b));
  }
  has(box: JunctionBox) {
    return this.boxes.has(box);
  }
}

const circuits = new Set(boxes.map((b) => new Circuit([b])));

let lastConnection = [boxes[0], boxes[1]] as FixedLengthTuple<2, JunctionBox>;

const connect = ([key, _distance]: typeof distances[number]) => {
  const connection = key.split(',')
    .map(Number)
    .map(id => boxes[id]) as FixedLengthTuple<2, JunctionBox>;
  lastConnection = connection;
    
  const [aCircuit, bCircuit] = connection
    .map(box => circuits.values()
    .find(c => c.has(box as JunctionBox))) as FixedLengthTuple<2, Circuit>;
  
  if (aCircuit === bCircuit) return;
  circuits.delete(aCircuit);
  bCircuit.join(aCircuit);
}

distances.slice(0, 1000).forEach(connect);

const p1 = [...circuits.values()]
  .map(c => c.boxes.size)
  .sort((a,b) => b - a)
  .slice(0,3)
  .reduce((acc, size) => acc * size, 1);

console.log(p1);

let index = 1000;

while(circuits.size > 1) {
  connect(distances[index] as [string, number]);
  index++;
}

const p2 = lastConnection[0].x * lastConnection[1].x;

console.log(p2);
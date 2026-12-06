import { memo } from "./memo"
import { PriorityQueue } from "./priorityQueue";

export type BfsStep<S> = {
  state: S,
  steps: number,
  distanceFromGoal: number,
  cost: number,
  prev?: BfsStep<S>,
}
function stepComparator<S>(a: BfsStep<S>, b: BfsStep<S>) {
  return (a.cost + a.distanceFromGoal) < (b.cost + b.distanceFromGoal);
}
export const bfs = <S, K>(
  initialState: S[],
  nextStates: (state: S) => Iterable<S>,
  hash: (s: S) => K,
  distanceFromGoal: (s: S) => number = () => 1,
  cost?: (s: S) => number,
) => {
  const stateToStep = (s: S, prev?: BfsStep<S>) => {
    return {
      state: s,
      steps: prev ? prev.steps + 1 : 0,
      distanceFromGoal: distanceFromGoal(s),
      cost: cost ? cost(s) : 0,
      prev: prev
    } as BfsStep<S>;
  }
  const queue = new PriorityQueue(stepComparator<S>);
  const visited = new Set<K>();
  initialState
    .map((s) => stateToStep(s))
    .forEach(s => queue.push(s));
  console.time('100k');
  let count = 0;
  while(!queue.isEmpty()) {
    count++;
    if(count === 10000) {
      console.timeEnd('100k');
      count = 0;
    }
    const current = queue.pop()!;
    if(visited.has(hash(current.state))) continue;
    visited.add(hash(current.state));
    if(current.distanceFromGoal === 0) return current;
    for(const nextState of nextStates(current.state)) {
      const step = stateToStep(nextState, current);
      queue.push(step);
    }
  }
  return visited;
}
import { Heap } from '../../_shared/heap';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Returns the minimum number of CPU intervals needed to run all tasks with cooldown n. */
export function leastInterval(tasks: string[], n: number): number {
  const counts = new Array<number>(ALPHABET.length).fill(0);
  for (const task of tasks) counts[ALPHABET.indexOf(task)]++;

  const heap = new Heap<number>((x, y) => x > y);
  for (const c of counts) if (c > 0) heap.push(c);

  let time = 0;

  while (heap.size > 0) {
    const held: number[] = [];

    for (let slot = 0; slot < n + 1 && heap.size > 0; slot++) {
      held.push(heap.pop()! - 1);
    }

    for (const c of held) if (c > 0) heap.push(c);
    time += heap.size > 0 ? n + 1 : held.length;
  }

  return time;
}

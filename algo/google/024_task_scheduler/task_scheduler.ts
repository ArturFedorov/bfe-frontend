import { Heap } from '../../_shared/heap';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

/** Returns the minimum number of CPU intervals needed to run all tasks with cooldown n. */
export function leastInterval(tasks: string[], n: number): number {
  const counts = new Array(ALPHABET.length).fill(0);
  for (const task of tasks) counts[ALPHABET.indexOf(task)]++;

  const heap = new Heap<number>((x, y) => x > y);
  for (const count of counts) if (count > 0) heap.push(count);

  let time = 0;
  while (heap.size > 0) {
    const held: number[] = [];
    for (let slot = 0; slot <= n && heap.size > 0; slot++) {
      held.push(heap.pop()! - 1);
    }

    for (const count of held) if (count > 0) heap.push(count);
    time += heap.size > 0 ? n + 1 : held.length;
  }

  return time;
}

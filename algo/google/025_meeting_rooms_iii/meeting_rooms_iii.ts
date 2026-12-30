import { Heap } from '../../_shared/heap';

/** Returns the room that hosted the most meetings (lowest id on ties). */
export function mostBooked(n: number, meetings: number[][]): number {
  const sorted = [...meetings].sort((a, b) => a[0] - b[0]);

  const free = new Heap<number>((x, y) => x < y);
  for (let room = 0; room < n; room++) free.push(room);

  const busy = new Heap<[number, number]>((x, y) =>
    x[0] !== y[0] ? x[0] < y[0] : x[1] < y[1],
  );

  const counts = new Array<number>(n).fill(0);

  for (const [start, end] of sorted) {
    while (busy.size > 0 && busy.peek()![0] <= start) {
      free.push(busy.pop()![1]);
    }

    if (free.size > 0) {
      const room = free.pop()!;
      busy.push([end, room]);
      counts[room]++;
    } else {
      const [freeAt, room] = busy.pop()!;
      busy.push([freeAt + (end - start), room]);
      counts[room]++;
    }
  }

  let best = 0;
  for (let room = 1; room < n; room++) {
    if (counts[room] > counts[best]) best = room;
  }

  return best;
}

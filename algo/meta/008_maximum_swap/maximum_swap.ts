/** Returns the largest number obtainable by swapping two digits of `num` at most once. */
export function maximumSwap(num: number): number {
  const d = String(num).split('').map(Number);
  const last = new Array(10).fill(-1);

  d.forEach((x, i) => (last[x] = i));

  for (let i = 0; i < d.length; i++) {
    for (let x = 9; x > d[i]; x--) {
      if (last[x] > i) {
        [d[i], d[last[x]]] = [d[last[x]], d[i]];

        return Number(d.join(''));
      }
    }
  }

  return num;
}

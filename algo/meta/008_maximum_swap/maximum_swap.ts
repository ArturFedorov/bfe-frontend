/** Returns the largest number obtainable by swapping two digits of `num` at most once. */
export function maximumSwap(num: number): number {
  const split = String(num).split('');
  const last = new Array(10).fill(-1);

  split.forEach((ch, i) => (last[+ch] = i));

  for (let i = 0; i < split.length; i++) {
    for (let k = 9; k > +split[i]; k--) {
      if (last[k] > i) {
        [split[i], split[last[k]]] = [split[last[k]], split[i]];
        return Number(split.join(''));
      }
    }
  }

  return num;
}

const DIGIT_COUNT = 10;
const MAX_DIGIT = 9;

/** Returns the largest number obtainable by swapping two digits of `num` at most once. */
export function maximumSwap(num: number): number {
  const digits = String(num).split('').map(Number);

  const last = new Array<number>(DIGIT_COUNT).fill(-1);
  digits.forEach((d, i) => {
    last[d] = i;
  });

  for (let i = 0; i < digits.length; i++) {
    for (let d = MAX_DIGIT; d > digits[i]; d--) {
      if (last[d] > i) {
        [digits[i], digits[last[d]]] = [digits[last[d]], digits[i]];
        return Number(digits.join(''));
      }
    }
  }

  return num;
}

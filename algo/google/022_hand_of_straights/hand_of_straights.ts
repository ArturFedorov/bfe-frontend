/** Returns whether hand can be split into groups of groupSize consecutive values. */
export function isNStraightHand(hand: number[], groupSize: number): boolean {
  if (hand.length % groupSize !== 0) return false;

  const count = new Map<number, number>();
  for (const card of hand) {
    count.set(card, (count.get(card) ?? 0) + 1);
  }

  const keys = [...count.keys()].sort((a, b) => a - b);

  for (const start of keys) {
    while (count.get(start)! > 0) {
      for (let j = 0; j < groupSize; j++) {
        const card = start + j;
        const left = count.get(card) ?? 0;
        if (left === 0) return false;
        count.set(card, left - 1);
      }
    }
  }

  return true;
}

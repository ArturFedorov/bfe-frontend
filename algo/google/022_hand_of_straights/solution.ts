/** Returns whether hand can be split into groups of groupSize consecutive values. */
export function isNStraightHand(hand: number[], groupSize: number): boolean {
  if (hand.length % groupSize !== 0) return false;
  const count = new Map<number, number>();
  for (const card of hand) count.set(card, (count.get(card) ?? 0) + 1);
  const keys = [...count.keys()].sort((x, y) => x - y);
  // The smallest remaining card must start a group; greedily consume its run.
  for (const start of keys) {
    const c = count.get(start) ?? 0;
    if (c === 0) continue;
    for (let v = start; v < start + groupSize; v++) {
      const have = count.get(v) ?? 0;
      if (have < c) return false;
      count.set(v, have - c);
    }
  }
  return true;
}

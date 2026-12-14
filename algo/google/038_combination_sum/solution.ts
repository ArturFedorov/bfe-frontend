/** Returns all unique combinations of candidates (reusable) that sum to target. */
export function combinationSum(
  candidates: number[],
  target: number,
): number[][] {
  const sorted = [...candidates].sort((a, b) => a - b);
  const result: number[][] = [];
  const path: number[] = [];

  // Only pick indices >= start so each multiset is built in exactly one order.
  const backtrack = (start: number, remaining: number): void => {
    if (remaining === 0) {
      result.push([...path]);
      return;
    }
    for (let i = start; i < sorted.length && sorted[i] <= remaining; i++) {
      path.push(sorted[i]);
      backtrack(i, remaining - sorted[i]);
      path.pop();
    }
  };

  backtrack(0, target);
  return result;
}

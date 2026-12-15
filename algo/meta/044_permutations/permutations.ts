/** Returns every permutation of a list of distinct integers. */
export function permute(nums: number[]): number[][] {
  let result: number[][] = [];
  let current: number[] = [];

  const seen = new Set<number>();

  function backtrack() {
    if (nums.length === current.length) {
      result.push([...current]);
      return;
    }

    for (const num of nums) {
      if (seen.has(num)) continue;

      current.push(num);
      seen.add(num);

      backtrack();

      current.pop();
      seen.delete(num);
    }
  }

  backtrack();

  return result;
}

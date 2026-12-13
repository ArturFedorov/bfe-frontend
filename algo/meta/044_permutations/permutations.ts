/** Returns every permutation of a list of distinct integers. */
export function permute(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];
  const seen = new Set<number>();

  function helper() {
    if (current.length === nums.length) {
      result.push([...current]);
      return;
    }

    for (const num of nums) {
      if (seen.has(num)) continue;

      seen.add(num);
      current.push(num);
      helper();

      current.pop();
      seen.delete(num);
    }
  }

  helper();

  return result;
}

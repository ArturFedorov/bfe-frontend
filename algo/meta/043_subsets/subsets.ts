/** Returns every subset (the power set) of a list of distinct integers. */
export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];

  function backtrack(index: number): void {
    if (index === nums.length) {
      result.push([...current]);
      return;
    }

    current.push(nums[index]);

    backtrack(index + 1);
    current.pop();
    backtrack(index + 1);
  }

  backtrack(0);

  return result;
}

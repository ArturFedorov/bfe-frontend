/** Returns every subset (the power set) of a list of distinct integers. */
export function subsets(nums: number[]): number[][] {
  const result: number[][] = [];
  const current: number[] = [];

  const helper = (index: number): void => {
    if (index === nums.length) {
      result.push([...current]);
      return;
    }

    current.push(nums[index]);
    helper(index + 1);
    current.pop();
    helper(index + 1);
  };

  helper(0);

  return result;
}

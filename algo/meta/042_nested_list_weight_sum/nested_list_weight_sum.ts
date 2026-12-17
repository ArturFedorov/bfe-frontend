export type NestedList = Array<number | NestedList>;

/** Returns the sum of every integer multiplied by its nesting depth (top level = 1). */
export function depthSum(nestedList: NestedList): number {
  let sum = 0;

  function helper(list: NestedList, depth: number): void {
    for (const item of list) {
      if (Array.isArray(item)) {
        helper(item, depth + 1);
      } else {
        sum += item * depth;
      }
    }
  }

  helper(nestedList, 1);

  return sum;
}

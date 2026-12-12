export type NestedList = Array<number | NestedList>;

/** Returns the sum of every integer multiplied by its nesting depth (top level = 1). */
export function depthSum(nestedList: NestedList): number {
  function helper(list: NestedList, depth: number): number {
    let sum = 0;
    for (const item of list) {
      if (typeof item === 'number') {
        sum += item * depth;
      } else {
        sum += helper(item, depth + 1);
      }
    }

    return sum;
  }

  return helper(nestedList, 1);
}

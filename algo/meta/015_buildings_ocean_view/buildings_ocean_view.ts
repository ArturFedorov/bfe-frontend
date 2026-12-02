/** Returns, in increasing order, the indices of buildings that can see the ocean on the right. */
export function findBuildings(heights: number[]): number[] {
  const result: number[] = [];
  let max = 0;

  for (let i = heights.length - 1; i >= 0; i--) {
    const num = heights[i];

    if (num > max) {
      result.push(i);
      max = num;
    }
  }

  return result.reverse();
}

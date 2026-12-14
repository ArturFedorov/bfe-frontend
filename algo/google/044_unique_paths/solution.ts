/** Returns the number of right/down paths from the top-left to the bottom-right of an m x n grid. */
export function uniquePaths(m: number, n: number): number {
  // Rolling DP over the shorter side: row[j] = paths to (i, j) = above + left.
  const rows = Math.max(m, n);
  const cols = Math.min(m, n);
  const row = new Array<number>(cols).fill(1);
  for (let i = 1; i < rows; i++) {
    for (let j = 1; j < cols; j++) row[j] += row[j - 1];
  }
  return row[cols - 1];
}

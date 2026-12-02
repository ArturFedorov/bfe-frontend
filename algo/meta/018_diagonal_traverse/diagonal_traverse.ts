/** Returns the elements of `mat` in zig-zag diagonal order. */
export function findDiagonalOrder(mat: number[][]): number[] {
  if (mat.length === 0) return [];

  const m = mat.length;
  const n = mat[0].length;

  const result: number[] = [];

  let r = 0;
  let col = 0;
  let up = true;

  for (let k = 0; k < m * n; k++) {
    result.push(mat[r][col]);

    if (up) {
      if (col === n - 1) {
        r++;
        up = false;
      } else if (r === 0) {
        col++;
        up = false;
      } else {
        r--;
        col++;
      }
    } else {
      if (r === m - 1) {
        col++;
        up = true;
      } else if (col === 0) {
        r++;
        up = true;
      } else {
        r++;
        col--;
      }
    }
  }

  return result;
}

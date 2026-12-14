/** Returns every placement of n non-attacking queens as rows of 'Q' and '.'. */
export function solveNQueens(n: number): string[][] {
  const result: string[][] = [];
  const queenCol: number[] = [];
  const cols = new Array<boolean>(n).fill(false);
  const diag = new Array<boolean>(2 * n - 1).fill(false); // row - col + n - 1
  const anti = new Array<boolean>(2 * n - 1).fill(false); // row + col

  // Place one queen per row; three flag arrays make each conflict check O(1).
  const place = (row: number): void => {
    if (row === n) {
      result.push(
        queenCol.map((c) => '.'.repeat(c) + 'Q' + '.'.repeat(n - c - 1)),
      );
      return;
    }
    for (let col = 0; col < n; col++) {
      const d = row - col + n - 1;
      const a = row + col;
      if (cols[col] || diag[d] || anti[a]) continue;
      cols[col] = diag[d] = anti[a] = true;
      queenCol.push(col);
      place(row + 1);
      queenCol.pop();
      cols[col] = diag[d] = anti[a] = false;
    }
  };

  place(0);
  return result;
}

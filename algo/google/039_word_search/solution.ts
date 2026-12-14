/** Returns true if word can be traced on board through adjacent, non-repeating cells. */
export function exist(board: string[][], word: string): boolean {
  const m = board.length;
  const n = board[0].length;
  if (word.length > m * n) return false;

  // Mark the cell in place while it is on the current path; restore on the way back.
  const dfs = (r: number, c: number, i: number): boolean => {
    if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] !== word[i])
      return false;
    if (i === word.length - 1) return true;
    const ch = board[r][c];
    board[r][c] = '#';
    const found =
      dfs(r + 1, c, i + 1) ||
      dfs(r - 1, c, i + 1) ||
      dfs(r, c + 1, i + 1) ||
      dfs(r, c - 1, i + 1);
    board[r][c] = ch;
    return found;
  };

  for (let r = 0; r < m; r++) {
    for (let c = 0; c < n; c++) {
      if (dfs(r, c, 0)) return true;
    }
  }
  return false;
}

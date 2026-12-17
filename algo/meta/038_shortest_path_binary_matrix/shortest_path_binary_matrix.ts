const DIRECTIONS = [
  [-1, -1],
  [-1, 0],
  [-1, 1],
  [0, -1],
  [0, 1],
  [1, -1],
  [1, 0],
  [1, 1],
];

/** Length of the shortest 8-directional clear path from top-left to bottom-right, or -1. */
export function shortestPathBinaryMatrix(grid: number[][]): number {
  const n = grid.length;
  if (grid[0][0] !== 0 || grid[n - 1][n - 1] !== 0) return -1;

  const queue: [number, number, number][] = [[0, 0, 1]];

  grid[0][0] = 1;

  for (let head = 0; head < queue.length; head++) {
    const [row, col, length] = queue[head];

    if (row === n - 1 && col === n - 1) return length;

    for (const [dr, dc] of DIRECTIONS) {
      const nextRow = row + dr;
      const nextCol = col + dc;

      if (nextRow < 0 || nextCol < 0 || nextRow >= n || nextCol >= n) continue;

      if (grid[nextRow][nextCol] !== 0) continue;

      grid[nextRow][nextCol] = 1;

      queue.push([nextRow, nextCol, length + 1]);
    }
  }

  return -1;
}

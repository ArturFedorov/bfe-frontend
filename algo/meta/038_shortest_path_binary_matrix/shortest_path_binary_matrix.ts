/** Length of the shortest 8-directional clear path from top-left to bottom-right, or -1. */
export function shortestPathBinaryMatrix(grid: number[][]): number {
  const n = grid.length;

  if (grid[0][0] === 1 || grid[n - 1][n - 1] === 1) return -1;

  const DIRS = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];

  const queue: [number, number, number][] = [[0, 0, 1]];
  grid[0][0] = 1;

  for (let head = 0; head < queue.length; head++) {
    const [r, c, dist] = queue[head];

    if (r === n - 1 && c === n - 1) return dist;

    for (const [dr, dc] of DIRS) {
      const nr = r + dr;
      const nc = c + dc;

      if (nr < 0 || nc < 0 || nr >= n || nc >= n || grid[nr][nc] === 1)
        continue;
      grid[nr][nc] = 1;

      queue.push([nr, nc, dist + 1]);
    }
  }

  return -1;
}

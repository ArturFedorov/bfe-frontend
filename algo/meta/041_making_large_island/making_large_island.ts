function markIsland(
  grid: number[][],
  row: number,
  col: number,
  index: number,
): number {
  const n = grid.length;
  const stack: Array<[number, number]> = [[row, col]];
  grid[row][col] = index;
  let size = 0;
  while (stack.length) {
    const [r, c] = stack.pop()!;
    size++;
    for (const [nr, nc] of [
      [r + 1, c],
      [r - 1, c],
      [r, c + 1],
      [r, c - 1],
    ]) {
      if (nr < 0 || nc < 0 || nr >= n || nc >= n || grid[nr][nc] !== 1)
        continue;
      grid[nr][nc] = index; // mark when pushing, so no cell is pushed twice
      stack.push([nr, nc]);
    }
  }
  return size;
}

/** Returns the largest island size achievable after flipping at most one 0 to 1. */
export function largestIsland(grid: number[][]): number {
  const n = grid.length;
  const g = grid.map((row) => [...row]);
  const sizes = new Map<number, number>();
  let label = 2;
  let best = 0;

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (g[row][col] === 1) {
        const size = markIsland(g, row, col, label);
        sizes.set(label, size);
        best = Math.max(best, size);
        label++;
      }
    }
  }

  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (g[row][col] !== 0) continue;

      let total = 1;
      const seen = new Set<number>();
      for (const [dr, dc] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nr = row + dr;
        const nc = col + dc;

        if (nr < 0 || nc < 0 || nc >= n || nr >= n) continue;
        const id = g[nr][nc];
        if (id < 2 || seen.has(id)) continue;
        seen.add(id);
        total += sizes.get(id)!;
      }

      best = Math.max(best, total);
    }
  }

  return best;
}

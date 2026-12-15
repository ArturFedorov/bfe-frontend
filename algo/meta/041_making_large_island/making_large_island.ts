/** Returns the largest island size achievable after flipping at most one 0 to 1. */
export function largestIsland(grid: number[][]): number {
  const n = grid.length;
  const g = grid.map((row) => [...row]);
  const sizes = new Map<number, number>();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function label(r: number, c: number, id: number): number {
    const stack: [number, number][] = [[r, c]];
    g[r][c] = id;
    let size = 0;

    while (stack.length > 0) {
      const [cr, cc] = stack.pop()!;
      size++;
      for (const [dr, dc] of dirs) {
        const nr = cr + dr;
        const nc = cc + dc;

        if (nr >= 0 && nr < n && nc >= 0 && nc < n && g[nr][nc] === 1) {
          g[nr][nc] = id;
          stack.push([nr, nc]);
        }
      }
    }

    return size;
  }

  let nextId = 2;
  let best = 0;

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] !== 1) continue;

      const size = label(r, c, nextId);
      sizes.set(nextId, size);
      best = Math.max(best, size);
      nextId++;
    }
  }

  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (g[r][c] !== 0) continue;

      const seen = new Set<number>();
      let total = 1;

      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;

        if (nr >= 0 && nr < n && nc >= 0 && nc < n && g[nr][nc] >= 2) {
          const id = g[nr][nc];
          if (!seen.has(id)) {
            seen.add(id);
            total += sizes.get(id)!;
          }
        }
      }

      best = Math.max(best, total);
    }
  }

  return best;
}

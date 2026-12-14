/** Returns the length of the longest strictly increasing 4-directional path. */
export function longestIncreasingPath(matrix: number[][]): number {
  // Kahn's topological sort on the DAG "smaller -> larger neighbour"; layers = path length.
  const rows = matrix.length;
  const cols = matrix[0].length;
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  const indegree = new Int32Array(rows * cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          matrix[nr][nc] < matrix[r][c]
        ) {
          indegree[r * cols + c]++;
        }
      }
    }
  }

  let layer: number[] = [];
  for (let i = 0; i < rows * cols; i++) {
    if (indegree[i] === 0) {
      layer.push(i);
    }
  }

  let length = 0;
  while (layer.length > 0) {
    length++;
    const next: number[] = [];
    for (const cell of layer) {
      const r = Math.floor(cell / cols);
      const c = cell % cols;
      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;
        if (
          nr >= 0 &&
          nr < rows &&
          nc >= 0 &&
          nc < cols &&
          matrix[nr][nc] > matrix[r][c]
        ) {
          const id = nr * cols + nc;
          if (--indegree[id] === 0) {
            next.push(id);
          }
        }
      }
    }
    layer = next;
  }
  return length;
}

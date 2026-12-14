/** Returns the last edge in input order whose removal leaves a tree. */
export function findRedundantConnection(edges: number[][]): number[] {
  const n = edges.length;
  const parent = new Int32Array(n + 1);
  const size = new Int32Array(n + 1).fill(1);
  for (let i = 0; i <= n; i++) parent[i] = i;

  const find = (x: number): number => {
    let root = x;
    while (parent[root] !== root) root = parent[root];
    while (parent[x] !== root) {
      const next = parent[x];
      parent[x] = root;
      x = next;
    }
    return root;
  };

  // The first edge joining two already-connected nodes closes the cycle.
  for (const edge of edges) {
    let ra = find(edge[0]);
    let rb = find(edge[1]);
    if (ra === rb) return edge;
    if (size[ra] < size[rb]) [ra, rb] = [rb, ra];
    parent[rb] = ra;
    size[ra] += size[rb];
  }

  return [];
}

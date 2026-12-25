class UnionFind {
  private parent: number[];
  private size: number[];

  constructor(n: number) {
    this.parent = Array.from({ length: n + 1 }, (_, i) => i);
    this.size = new Array(n + 1).fill(1);
  }

  find(x: number): number {
    while (this.parent[x] !== x) {
      this.parent[x] = this.parent[this.parent[x]];
      x = this.parent[x];
    }

    return x;
  }

  union(a: number, b: number): boolean {
    let ra = this.find(a);
    let rb = this.find(b);

    if (ra == rb) return false;

    if (this.size[ra] < this.size[rb]) {
      [ra, rb] = [rb, ra];
    }

    this.parent[rb] = ra;
    this.size[ra] += this.size[rb];
    return true;
  }
}

/** Returns the last edge in input order whose removal leaves a tree. */
export function findRedundantConnection(edges: number[][]): number[] {
  const uf = new UnionFind(edges.length);
  for (const edge of edges) {
    if (!uf.union(edge[0], edge[1])) return edge;
  }

  return [];
}

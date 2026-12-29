class UnionFind {
  private parents: number[];
  private sizes: number[];

  constructor(n: number) {
    this.parents = Array.from({ length: n + 1 }, (_, i) => i);
    this.sizes = new Array<number>(n).fill(1);
  }

  find(i: number): number {
    while (i !== this.parents[i]) {
      this.parents[i] = this.parents[this.parents[i]];
      i = this.parents[i];
    }

    return i;
  }

  union(a: number, b: number): boolean {
    let rootA = this.find(a);
    let rootB = this.find(b);

    if (rootA === rootB) return false;
    if (this.sizes[rootA] < this.sizes[rootB]) [rootA, rootB] = [rootB, rootA];
    this.parents[rootB] = rootA;
    this.sizes[rootA] += this.sizes[rootB];
    return true;
  }
}

/** Returns the last edge in input order whose removal leaves a tree. */
export function findRedundantConnection(edges: number[][]): number[] {
  const uf = new UnionFind(edges.length);
  for (const edge of edges) {
    if (!uf.union(edge[0], edge[1])) {
      return edge;
    }
  }
  return [];
}

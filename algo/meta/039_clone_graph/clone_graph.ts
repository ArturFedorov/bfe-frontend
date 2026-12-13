export class GraphNode {
  constructor(
    public val: number,
    public neighbors: GraphNode[] = [],
  ) {}
}

/** Deep copy of a connected undirected graph, preserving cycles. */
export function cloneGraph(node: GraphNode | null): GraphNode | null {
  if (node === null) return null;

  const copies = new Map<GraphNode, GraphNode>();
  copies.set(node, new GraphNode(node.val));

  const queue: GraphNode[] = [node];

  for (let head = 0; head < queue.length; head++) {
    const curr = queue[head];
    const currCopy = copies.get(curr)!;

    for (const next of curr.neighbors) {
      if (!copies.has(next)) {
        copies.set(next, new GraphNode(next.val));
        queue.push(next);
      }

      currCopy.neighbors.push(copies.get(next)!);
    }
  }

  return copies.get(node)!;
}

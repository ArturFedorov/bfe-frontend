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

  const stack: GraphNode[] = [node];

  while (stack.length > 0) {
    const current = stack.pop()!;
    const copy = copies.get(current)!;

    for (const neighbor of current.neighbors) {
      if (!copies.has(neighbor)) {
        copies.set(neighbor, new GraphNode(neighbor.val));
        stack.push(neighbor);
      }

      copy.neighbors.push(copies.get(neighbor)!);
    }
  }

  return copies.get(node)!;
}

/** Answers each query C / D from the given equations, or -1 if it cannot be determined. */
export function calcEquation(
  equations: string[][],
  values: number[],
  queries: string[][],
): number[] {
  const graph = new Map<string, Array<[string, number]>>();
  const addEdge = (x: string, y: string, w: number) => {
    if (!graph.has(x)) graph.set(x, []);
    graph.get(x)!.push([y, w]);
  };

  equations.forEach(([a, b], i) => {
    addEdge(a, b, values[i]);
    addEdge(b, a, 1 / values[i]);
  });

  const info = new Map<string, { ref: string; ratio: number }>();

  for (const start of graph.keys()) {
    if (info.has(start)) continue;

    info.set(start, { ref: start, ratio: 1 });
    const stack = [start];

    while (stack.length > 0) {
      const node = stack.pop()!;
      const nodeRatio = info.get(node)!.ratio;
      for (const [next, w] of graph.get(node)!) {
        if (info.has(next)) continue;
        info.set(next, { ref: start, ratio: nodeRatio / w });
        stack.push(next);
      }
    }
  }

  return queries.map(([c, d]) => {
    const x = info.get(c);
    const y = info.get(d);

    if (!x || !y || x.ref !== y.ref) return -1;

    return x.ratio / y.ratio;
  });
}

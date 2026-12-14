/** Answers each query C / D from the given equations, or -1 if it cannot be determined. */
export function calcEquation(
  equations: string[][],
  values: number[],
  queries: string[][],
): number[] {
  // Weighted union-find: weight.get(x) = x / parent(x).
  const parent = new Map<string, string>();
  const weight = new Map<string, number>();
  const size = new Map<string, number>();

  const add = (x: string): void => {
    if (parent.has(x)) return;
    parent.set(x, x);
    weight.set(x, 1);
    size.set(x, 1);
  };

  // Returns [root, x / root], compressing the path iteratively.
  const find = (x: string): [string, number] => {
    const path: string[] = [];
    let root = x;
    while (parent.get(root) !== root) {
      path.push(root);
      root = parent.get(root) as string;
    }
    // Walk from the node nearest the root outward, accumulating ratios.
    let ratio = 1;
    for (let i = path.length - 1; i >= 0; i--) {
      const node = path[i];
      ratio *= weight.get(node) as number;
      parent.set(node, root);
      weight.set(node, ratio);
    }
    return [root, x === root ? 1 : (weight.get(x) as number)];
  };

  equations.forEach(([a, b], i) => {
    add(a);
    add(b);
    const [ra, wa] = find(a);
    const [rb, wb] = find(b);
    if (ra === rb) return;
    // a / b = v  =>  ra / rb = v * wb / wa
    const ratio = (values[i] * wb) / wa;
    if ((size.get(ra) as number) < (size.get(rb) as number)) {
      parent.set(ra, rb);
      weight.set(ra, ratio);
      size.set(rb, (size.get(rb) as number) + (size.get(ra) as number));
    } else {
      parent.set(rb, ra);
      weight.set(rb, 1 / ratio);
      size.set(ra, (size.get(ra) as number) + (size.get(rb) as number));
    }
  });

  return queries.map(([c, d]) => {
    if (!parent.has(c) || !parent.has(d)) return -1;
    const [rc, wc] = find(c);
    const [rd, wd] = find(d);
    return rc === rd ? wc / wd : -1;
  });
}

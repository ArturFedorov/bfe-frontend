export class ParentNode {
  constructor(
    public val: number,
    public left: ParentNode | null = null,
    public right: ParentNode | null = null,
    public parent: ParentNode | null = null,
  ) {}
}

/** Returns the lowest common ancestor of `p` and `q` using parent pointers. */
export function lowestCommonAncestor(p: ParentNode, q: ParentNode): ParentNode {
  let a = p;
  let b = q;

  while (a !== b) {
    a = a.parent ? a.parent : q;
    b = b.parent ? b.parent : p;
  }

  return a;
}

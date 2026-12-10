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
  let left: ParentNode | null = p;
  let right: ParentNode | null = q;

  while (left !== right) {
    left = left?.parent ? left.parent : q;
    right = right?.parent ? right.parent : p;
  }

  return left;
}

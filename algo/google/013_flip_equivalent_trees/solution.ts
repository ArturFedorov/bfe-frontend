import { TreeNode } from '../../meta/_shared/structures';

const valOf = (node: TreeNode | null): number | null =>
  node ? node.val : null;

/** Returns true if some sequence of child swaps turns tree a into tree b. */
export function flipEquiv(a: TreeNode | null, b: TreeNode | null): boolean {
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[a, b]];

  while (stack.length > 0) {
    const [x, y] = stack.pop() as [TreeNode | null, TreeNode | null];
    if (!x && !y) continue;
    if (!x || !y || x.val !== y.val) return false;

    // Unique values: the left child's value decides straight vs crossed pairing.
    if (valOf(x.left) === valOf(y.left)) {
      stack.push([x.left, y.left], [x.right, y.right]);
    } else {
      stack.push([x.left, y.right], [x.right, y.left]);
    }
  }

  return true;
}

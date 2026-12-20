import { TreeNode } from '../../meta/_shared/structures';

/** Returns true if some sequence of child swaps turns tree a into tree b. */
export function flipEquiv(a: TreeNode | null, b: TreeNode | null): boolean {
  const stack: Array<[TreeNode | null, TreeNode | null]> = [[a, b]];

  while (stack.length > 0) {
    const [x, y] = stack.pop()!;

    if (x === null && y === null) continue;
    if (x === null || y === null) return false;
    if (x.val !== y.val) return false;

    if (x.left?.val === y.left?.val) {
      stack.push([x.left, y.left]);
      stack.push([x.right, y.right]);
    } else {
      stack.push([x.left, y.right]);
      stack.push([x.right, y.left]);
    }
  }

  return true;
}

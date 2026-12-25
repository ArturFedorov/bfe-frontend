import { TreeNode } from '../../_shared/structures';

/** Maximum sum over all non-empty paths in the tree. */
export function maxPathSum(root: TreeNode): number {
  let best = -Infinity;

  function gain(node: TreeNode | null): number {
    if (node === null) return 0;

    const left = Math.max(0, gain(node.left));
    const right = Math.max(0, gain(node.right));

    best = Math.max(best, node.val + left + right);

    return node.val + Math.max(left, right);
  }

  gain(root);

  return best;
}

import { TreeNode } from '../_shared/structures';

/** Returns the sum of BST node values within the inclusive range [low, high]. */
export function rangeSumBST(
  root: TreeNode | null,
  low: number,
  high: number,
): number {
  if (!root) return 0;

  if (root.val < low) return rangeSumBST(root.right, low, high);
  if (root.val > high) return rangeSumBST(root.left, low, high);

  return (
    root.val +
    rangeSumBST(root.right, low, high) +
    rangeSumBST(root.left, low, high)
  );
}

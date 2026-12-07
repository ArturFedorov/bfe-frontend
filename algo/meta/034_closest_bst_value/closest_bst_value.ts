import { TreeNode } from '../_shared/structures';

/** Value in the BST closest to target; ties resolve to the smaller value. */
export function closestValue(root: TreeNode | null, target: number): number {
  let closest = root!.val;
  let curr = root;

  while (curr) {
    const d = Math.abs(curr.val - target);
    const best = Math.abs(closest - target);

    if (d < best || (d === best && curr.val < closest)) closest = curr.val;
    curr = target < curr.val ? curr.left : curr.right;
  }

  return closest;
}

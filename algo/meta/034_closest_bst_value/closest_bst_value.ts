import { TreeNode } from '../../_shared/structures';

/** Value in the BST closest to target; ties resolve to the smaller value. */
export function closestValue(root: TreeNode | null, target: number): number {
  let closest = root!.val;
  let curr = root;

  while (curr) {
    const diff = Math.abs(curr.val - target);
    const best = Math.abs(closest - target);

    if (diff < best) {
      closest = curr.val;
    } else if (diff === best) {
      closest = Math.min(closest, curr.val);
    }

    curr = target > curr.val ? curr.right : curr.left;
  }

  return closest;
}

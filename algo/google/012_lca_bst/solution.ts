import { TreeNode } from '../../meta/_shared/structures';

/** Returns the lowest common ancestor of p and q in a BST. */
export function lowestCommonAncestor(
  root: TreeNode,
  p: TreeNode,
  q: TreeNode,
): TreeNode {
  const lo = Math.min(p.val, q.val);
  const hi = Math.max(p.val, q.val);
  let node = root;

  // The LCA is the first node whose value lies within [lo, hi].
  while (true) {
    if (hi < node.val) node = node.left as TreeNode;
    else if (lo > node.val) node = node.right as TreeNode;
    else return node;
  }
}

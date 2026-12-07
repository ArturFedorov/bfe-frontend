import { TreeNode } from '../_shared/structures';

/** Convert a BST in place into a sorted circular doubly linked list; returns the smallest node. */
export function treeToDoublyList(root: TreeNode | null): TreeNode | null {
  if (!root) return null;

  const dummy = new TreeNode(0);
  let prev: TreeNode = dummy;

  const inOrder = (n: TreeNode | null) => {
    if (!n) return;

    inOrder(n.left);
    prev.right = n;
    n.left = prev;
    prev = n;
    inOrder(n.right);
  };

  inOrder(root);
  const head = dummy.right!;
  head.left = prev;
  prev.right = head;

  return head;
}

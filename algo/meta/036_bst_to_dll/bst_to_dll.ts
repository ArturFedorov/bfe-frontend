import { TreeNode } from '../../_shared/structures';

/** Convert a BST in place into a sorted circular doubly linked list; returns the smallest node. */
export function treeToDoublyList(root: TreeNode | null): TreeNode | null {
  if (!root) return null;

  const dummy = new TreeNode(0);
  let prev: TreeNode = dummy;

  const inOrder = (node: TreeNode | null) => {
    if (!node) return;

    inOrder(node.left);

    prev.right = node;
    node.left = prev;
    prev = node;

    inOrder(node.right);
  };

  inOrder(root);

  const head = dummy.right!;

  prev.right = head;
  head.left = prev;

  return head;
}

import { ListNode } from '../_shared/structures';

/** Inserts `insertVal` into a sorted circular list and returns the given head (or the new node if empty). */
export function insert(head: ListNode | null, insertVal: number): ListNode {
  const node = new ListNode(insertVal);
  if (!head) {
    node.next = node;
    return node;
  }

  let curr = head;

  while (curr.next !== head) {
    const next = curr.next!;
    if (curr.val <= insertVal && insertVal <= next.val) break;
    //[3,4,1] 2
    if (curr.val > next.val && (insertVal >= curr.val || insertVal <= next.val))
      break;

    curr = next;
  }

  node.next = curr.next;
  curr.next = node;
  return head;
}

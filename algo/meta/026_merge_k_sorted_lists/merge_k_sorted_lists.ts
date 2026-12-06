import { ListNode } from '../_shared/structures';
import { Heap } from '../_shared/heap';

/** Merges k sorted linked lists into one sorted list and returns its head. */
export function mergeKLists(lists: Array<ListNode | null>): ListNode | null {
  const heap = new Heap<ListNode>((a, b) => a.val < b.val);

  for (const head of lists) {
    if (head) heap.push(head);
  }

  const dummy = new ListNode(0);
  let tail = dummy;

  while (heap.size > 0) {
    const node = heap.pop()!;
    tail.next = node;
    tail = node;

    if (node.next) heap.push(node.next);
  }

  return dummy.next;
}

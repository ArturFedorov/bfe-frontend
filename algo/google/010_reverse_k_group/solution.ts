import { ListNode } from '../../meta/_shared/structures';

/** Reverses the list k nodes at a time in place; a short tail stays as-is. */
export function reverseKGroup(
  head: ListNode | null,
  k: number,
): ListNode | null {
  const dummy = new ListNode(0, head);
  // prevTail: last node of the already-processed prefix.
  let prevTail: ListNode = dummy;

  while (true) {
    // Check that a full block of k nodes follows prevTail.
    let probe: ListNode | null = prevTail;
    for (let i = 0; i < k && probe; i++) probe = probe.next;
    if (!probe) break;

    const blockHead = prevTail.next as ListNode;
    const after = probe.next;

    // Reverse the block, pointing its first node at `after`.
    let prev: ListNode | null = after;
    let cur: ListNode | null = blockHead;
    while (cur !== after) {
      const next: ListNode | null = (cur as ListNode).next;
      (cur as ListNode).next = prev;
      prev = cur;
      cur = next;
    }

    prevTail.next = probe;
    prevTail = blockHead;
  }

  return dummy.next;
}

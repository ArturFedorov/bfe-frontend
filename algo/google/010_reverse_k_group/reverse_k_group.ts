import { ListNode } from '../../meta/_shared/structures';

/** Reverses the list k nodes at a time in place; a short tail stays as-is. */
export function reverseKGroup(
  head: ListNode | null,
  k: number,
): ListNode | null {
  let count = 0;

  for (let node = head; node !== null; node = node.next) {
    count++;
  }

  const blocks = Math.floor(count / k);

  const dummy = new ListNode(0);
  dummy.next = head;

  let prev: ListNode = dummy;

  for (let i = 0; i < blocks; i++) {
    const current = prev.next!;

    for (let j = 1; j < k; j++) {
      const next = current.next!;
      current.next = next.next;
      next.next = prev.next;
      prev.next = next;
    }

    prev = current;
  }

  return dummy.next;
}

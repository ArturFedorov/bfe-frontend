import { copy } from '@testing-library/user-event/dist/cjs/clipboard/index.js';

export class RandomNode {
  constructor(
    public val: number,
    public next: RandomNode | null = null,
    public random: RandomNode | null = null,
  ) {}
}

/** Returns a deep copy of a linked list whose nodes also carry a `random` pointer. */
export function copyRandomList(head: RandomNode | null): RandomNode | null {
  const copyOf = new Map<RandomNode, RandomNode>();

  for (let node = head; node; node = node.next) {
    copyOf.set(node, new RandomNode(node.val));
  }

  for (let node = head; node; node = node.next) {
    const copy = copyOf.get(node)!;
    copy.next = node.next ? copyOf.get(node.next)! : null;
    copy.random = node.random ? copyOf.get(node.random)! : null;
  }

  return head ? copyOf.get(head)! : null;
}

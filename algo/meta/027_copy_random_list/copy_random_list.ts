export class RandomNode {
  constructor(
    public val: number,
    public next: RandomNode | null = null,
    public random: RandomNode | null = null,
  ) {}
}

/** Returns a deep copy of a linked list whose nodes also carry a `random` pointer. */
export function copyRandomList(head: RandomNode | null): RandomNode | null {
  if (!head) return null;
  const copies = new Map<RandomNode, RandomNode>();

  for (let node: RandomNode | null = head; node; node = node.next) {
    copies.set(node, new RandomNode(node.val));
  }

  for (let node: RandomNode | null = head; node; node = node.next) {
    const copy = copies.get(node)!;
    copy.next = copies.get(node.next!) ?? null;
    copy.random = copies.get(node.random!) ?? null;
  }

  return copies.get(head)!;
}

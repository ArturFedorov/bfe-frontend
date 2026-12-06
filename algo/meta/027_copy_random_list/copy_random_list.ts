export class RandomNode {
  constructor(
    public val: number,
    public next: RandomNode | null = null,
    public random: RandomNode | null = null,
  ) {}
}

/** Returns a deep copy of a linked list whose nodes also carry a `random` pointer. */
export function copyRandomList(head: RandomNode | null): RandomNode | null {
  const map = new Map<RandomNode, RandomNode>();
  for (let n = head; n; n = n.next) {
    map.set(n, new RandomNode(n.val));
  }

  for (let n = head; n; n = n.next) {
    const copy = map.get(n)!;
    copy.next = n.next ? map.get(n.next)! : null;
    copy.random = n.random ? map.get(n.random)! : null;
  }

  return head ? map.get(head)! : null;
}

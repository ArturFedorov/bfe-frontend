import { reverseKGroup } from './reverse_k_group';
import {
  buildList,
  listToArray,
  ListNode,
} from '../../meta/_shared/structures';

const run = (values: number[], k: number): number[] =>
  listToArray(reverseKGroup(buildList(values), k));

describe('reverseKGroup', () => {
  it('reverses pairs with k = 2', () => {
    expect(run([1, 2, 3, 4, 5], 2)).toEqual([2, 1, 4, 3, 5]);
  });

  it('reverses triples and leaves the short tail', () => {
    expect(run([1, 2, 3, 4, 5], 3)).toEqual([3, 2, 1, 4, 5]);
  });

  it('is a no-op for k = 1', () => {
    expect(run([1, 2, 3], 1)).toEqual([1, 2, 3]);
  });

  it('reverses the whole list when k = n', () => {
    expect(run([1, 2, 3, 4], 4)).toEqual([4, 3, 2, 1]);
  });

  it('reverses every block when n is a multiple of k', () => {
    expect(run([1, 2, 3, 4, 5, 6], 3)).toEqual([3, 2, 1, 6, 5, 4]);
  });

  it('leaves the list unchanged when k > n', () => {
    expect(run([1, 2], 3)).toEqual([1, 2]);
  });

  it('handles a single node', () => {
    expect(run([7], 1)).toEqual([7]);
  });

  it('returns null for an empty list', () => {
    expect(reverseKGroup(null, 2)).toBeNull();
  });

  it('keeps duplicate values in the right places', () => {
    expect(run([1, 1, 2, 2, 3, 3, 4], 2)).toEqual([1, 1, 2, 2, 3, 3, 4]);
    expect(run([5, 0, 5, 0, 9], 2)).toEqual([0, 5, 0, 5, 9]);
  });

  it('relinks the original nodes instead of copying values', () => {
    const head = buildList([1, 2, 3, 4, 5]);
    const original: ListNode[] = [];
    for (let n = head; n; n = n.next) original.push(n);

    const result: ListNode[] = [];
    for (let n = reverseKGroup(head, 2); n; n = n.next) result.push(n);

    expect(result).toHaveLength(5);
    expect(result[0]).toBe(original[1]);
    expect(result[1]).toBe(original[0]);
    expect(result[2]).toBe(original[3]);
    expect(result[3]).toBe(original[2]);
    expect(result[4]).toBe(original[4]);
    expect(result[4].next).toBeNull();
  });

  it('handles a 10^5-node list with k = 2 and k = n without recursion', () => {
    const n = 100_000;
    const values = Array.from({ length: n }, (_, i) => i);

    const pairs = run(values, 2);
    expect(pairs).toHaveLength(n);
    expect(pairs.every((v, i) => v === (i % 2 === 0 ? i + 1 : i - 1))).toBe(
      true,
    );

    const whole = run(values, n);
    expect(whole.every((v, i) => v === n - 1 - i)).toBe(true);

    const k = 999;
    const blocks = run(values, k);
    const full = Math.floor(n / k) * k;
    expect(
      blocks.every((v, i) =>
        i < full ? v === Math.floor(i / k) * k + (k - 1 - (i % k)) : v === i,
      ),
    ).toBe(true);
  });
});

import { isNStraightHand } from './hand_of_straights';

describe('isNStraightHand', () => {
  it('[1,2,3,6,2,3,4,7,8], size 3 -> true', () => {
    expect(isNStraightHand([1, 2, 3, 6, 2, 3, 4, 7, 8], 3)).toBe(true);
  });

  it('[1,2,3,4,5], size 4 -> false', () => {
    expect(isNStraightHand([1, 2, 3, 4, 5], 4)).toBe(false);
  });

  it('group size 1 is always possible', () => {
    expect(isNStraightHand([5, 5, 9, 1], 1)).toBe(true);
  });

  it('length not divisible by group size', () => {
    expect(isNStraightHand([1, 2, 3, 4], 3)).toBe(false);
  });

  it('one group spanning the whole hand', () => {
    expect(isNStraightHand([4, 2, 3, 1, 5], 5)).toBe(true);
    expect(isNStraightHand([1, 2, 3, 3, 5], 5)).toBe(false);
  });

  it('duplicates forming parallel groups', () => {
    expect(isNStraightHand([1, 1, 2, 2, 3, 3], 3)).toBe(true);
    expect(isNStraightHand([3, 2, 1, 2, 3, 4, 3, 4, 5], 3)).toBe(true);
  });

  it('a gap breaks the run', () => {
    expect(isNStraightHand([1, 2, 4, 5, 6, 7], 3)).toBe(false);
    expect(isNStraightHand([8, 10, 12], 3)).toBe(false);
  });

  it('greedy from the smallest card matters', () => {
    // Starting at 2 would leave 1 stranded; starting at 1 works.
    expect(isNStraightHand([1, 2, 2, 3, 3, 4], 3)).toBe(true);
    expect(isNStraightHand([1, 1, 2, 2, 2, 3, 3, 4, 4], 3)).toBe(false);
  });

  it('large card values and zero', () => {
    expect(isNStraightHand([1e9, 1e9 - 1, 0, 1e9 - 2, 1, 2], 3)).toBe(true);
  });

  it('large input (10^5 cards) in O(n log n)', () => {
    const hand: number[] = [];
    for (let rep = 0; rep < 10; rep++) {
      for (let v = 9_999; v >= 0; v--) hand.push(v * 3 + 7);
    }
    // values step by 3, so only size-1 groups work
    expect(isNStraightHand(hand, 1)).toBe(true);
    expect(isNStraightHand(hand, 2)).toBe(false);

    const run: number[] = [];
    for (let rep = 0; rep < 10; rep++) {
      for (let v = 9_999; v >= 0; v--) run.push(v);
    }
    expect(isNStraightHand(run, 10)).toBe(true);
    expect(isNStraightHand(run, 1000)).toBe(true);
    run[run.length - 1] = 20_000; // isolated card
    expect(isNStraightHand(run, 10)).toBe(false);
  });
});

import { leastInterval } from './task_scheduler';

const split = (s: string): string[] => s.split('');

describe('leastInterval', () => {
  it('AAABBB, n=2 -> 8', () => {
    expect(leastInterval(split('AAABBB'), 2)).toBe(8);
  });

  it('ACABDB, n=1 -> 6', () => {
    expect(leastInterval(split('ACABDB'), 1)).toBe(6);
  });

  it('AAABBB, n=3 -> 10', () => {
    expect(leastInterval(split('AAABBB'), 3)).toBe(10);
  });

  it('n=0 never idles', () => {
    expect(leastInterval(split('AAAAB'), 0)).toBe(5);
  });

  it('single task', () => {
    expect(leastInterval(['Z'], 100)).toBe(1);
  });

  it('one task type repeated', () => {
    expect(leastInterval(split('AAAA'), 2)).toBe(10);
  });

  it('enough variety fills all idle slots', () => {
    expect(leastInterval(split('AAABBBCCCDDE'), 2)).toBe(12);
    expect(leastInterval(split('ABCDEFGHIJKLMNOPQRSTUVWXYZ'), 25)).toBe(26);
  });

  it('several types tie for the maximum frequency', () => {
    expect(leastInterval(split('AAABBBCCC'), 4)).toBe(13);
    expect(leastInterval(split('AABBCCDDEE'), 3)).toBe(10);
  });

  it('a long cooldown with a few fillers', () => {
    expect(leastInterval(split('AAAAAABCDEFG'), 2)).toBe(16);
  });

  it('large input (10^5 tasks)', () => {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const tasks = Array.from({ length: 100_000 }, (_, i) => letters[i % 26]);
    // 4 letters appear 3847 times, the rest 3846 times.
    expect(leastInterval(tasks, 100)).toBe(3846 * 101 + 4);
    expect(leastInterval(tasks, 20)).toBe(100_000);
    expect(leastInterval(new Array<string>(100_000).fill('Q'), 100)).toBe(
      99_999 * 101 + 1,
    );
  });
});

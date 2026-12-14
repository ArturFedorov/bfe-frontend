import { alienOrder } from './alien_dictionary';

/** Asserts `order` is a valid answer for `words`: every letter exactly once, all constraints hold. */
const expectValidOrder = (words: string[], order: string): void => {
  const letters = new Set(words.join(''));
  expect(order.length).toBe(letters.size);
  expect([...order].sort().join('')).toBe([...letters].sort().join(''));

  const rank = new Map<string, number>();
  [...order].forEach((ch, i) => rank.set(ch, i));

  for (let i = 0; i + 1 < words.length; i++) {
    const a = words[i];
    const b = words[i + 1];
    let j = 0;
    while (j < a.length && j < b.length && a[j] === b[j]) j++;
    if (j < a.length && j < b.length) {
      expect(rank.get(a[j])).toBeLessThan(rank.get(b[j]) as number);
    } else {
      expect(a.length).toBeLessThanOrEqual(b.length);
    }
  }
};

describe('alienOrder', () => {
  it('derives the classic order', () => {
    const words = ['wrt', 'wrf', 'er', 'ett', 'rftt'];
    const order = alienOrder(words);
    expectValidOrder(words, order);
    expect(order).toBe('wertf'); // the only valid order here
  });

  it('handles two single-letter words', () => {
    expect(alienOrder(['z', 'x'])).toBe('zx');
  });

  it("returns '' for a cycle", () => {
    expect(alienOrder(['z', 'x', 'z'])).toBe('');
    expect(alienOrder(['ab', 'bc', 'ca', 'ab'])).toBe('');
  });

  it("returns '' for a longer cycle spread over several pairs", () => {
    // a < b (from 1st/2nd), b < c (2nd/3rd), c < a (3rd/4th).
    expect(alienOrder(['ax', 'bx', 'cx', 'ay'])).toBe('');
  });

  it("returns '' when a word comes before its own prefix", () => {
    expect(alienOrder(['abc', 'ab'])).toBe('');
    expect(alienOrder(['z', 'zz', 'z'])).toBe('');
  });

  it('accepts a prefix before the longer word', () => {
    const words = ['ab', 'abc', 'abd'];
    const order = alienOrder(words);
    expect(order).not.toBe('');
    expectValidOrder(words, order);
  });

  it('accepts duplicate words', () => {
    expect(alienOrder(['z', 'z'])).toBe('z');
  });

  it('includes letters that carry no constraints', () => {
    const words = ['ab', 'cd'];
    const order = alienOrder(words);
    expectValidOrder(words, order);
    expect(order).toHaveLength(4);
  });

  it('returns all letters of a single word in any order', () => {
    const words = ['banana'];
    const order = alienOrder(words);
    expectValidOrder(words, order);
    expect(order).toHaveLength(3);
  });

  it('ignores letters after the first difference', () => {
    // Only w < e follows; 'z' vs 'a' afterwards must not create an edge.
    const words = ['wz', 'ea', 'ez'];
    const order = alienOrder(words);
    expectValidOrder(words, order);
    // a < z from the last pair; a valid order exists.
    expect(order.indexOf('a')).toBeLessThan(order.indexOf('z'));
  });

  it('recovers a full 26-letter order from 2000 sorted words', () => {
    // Hidden alien order: a fixed shuffle of the alphabet.
    const alien = 'qwertyuiopasdfghjklzxcvbnm';
    const rank = new Map([...alien].map((ch, i) => [ch, i]));

    let seed = 7;
    const rand = (n: number): number => {
      seed = (seed * 48271) % 2147483647;
      return seed % n;
    };
    const words: string[] = [];
    for (let i = 0; i < 2000; i++) {
      let w = '';
      const len = 1 + rand(8);
      for (let j = 0; j < len; j++) w += alien[rand(26)];
      words.push(w);
    }
    // Guarantee the full chain: each consecutive alien pair appears as an adjacent constraint.
    for (let i = 0; i + 1 < 26; i++)
      words.push('m' + alien[i], 'm' + alien[i + 1]);

    words.sort((a, b) => {
      for (let i = 0; i < Math.min(a.length, b.length); i++) {
        if (a[i] !== b[i])
          return (rank.get(a[i]) as number) - (rank.get(b[i]) as number);
      }
      return a.length - b.length;
    });

    const order = alienOrder(words);
    expectValidOrder(words, order);
    expect(order).toBe(alien);
  });
});

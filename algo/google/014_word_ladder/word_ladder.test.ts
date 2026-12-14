import { ladderLength } from './word_ladder';

/** All 2^bits strings over {a, b}, padded to `bits` characters. */
const binaryWords = (bits: number): string[] =>
  Array.from({ length: 2 ** bits }, (_, i) =>
    i.toString(2).padStart(bits, '0').replace(/0/g, 'a').replace(/1/g, 'b'),
  );

/** Deterministic pseudo-random words using letters c..z only. */
const noiseWords = (count: number, length: number): string[] => {
  let seed = 12345;
  const rand = (): number => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
  const out = new Set<string>();
  while (out.size < count) {
    let w = '';
    for (let i = 0; i < length; i++) {
      w += String.fromCharCode(99 + Math.floor(rand() * 24));
    }
    out.add(w);
  }
  return [...out];
};

describe('ladderLength', () => {
  it('finds the classic hit -> cog ladder', () => {
    expect(
      ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log', 'cog']),
    ).toBe(5);
  });

  it('returns 0 when endWord is not in the list', () => {
    expect(
      ladderLength('hit', 'cog', ['hot', 'dot', 'dog', 'lot', 'log']),
    ).toBe(0);
  });

  it('counts a single step as 2 words', () => {
    expect(ladderLength('a', 'c', ['a', 'b', 'c'])).toBe(2);
    expect(ladderLength('hot', 'dot', ['dot'])).toBe(2);
  });

  it('returns 0 when endWord is in the list but unreachable', () => {
    expect(ladderLength('hit', 'cog', ['hot', 'dot', 'cog'])).toBe(0);
  });

  it('does not require beginWord to be in the list', () => {
    expect(ladderLength('hot', 'dog', ['dot', 'dog'])).toBe(3);
  });

  it('works when beginWord is also in the list', () => {
    expect(ladderLength('hot', 'dog', ['hot', 'dog', 'dot'])).toBe(3);
  });

  it('picks the shortest of several ladders', () => {
    // Several 4-word routes (via ted/tex, rex/tex, ted/tad); none with 3 words.
    expect(
      ladderLength('red', 'tax', [
        'ted',
        'tex',
        'red',
        'tax',
        'tad',
        'den',
        'rex',
        'pee',
      ]),
    ).toBe(4);
  });

  it('returns 0 when no single-letter step is possible from beginWord', () => {
    expect(ladderLength('abc', 'xyz', ['xyz', 'xyc', 'ayz'])).toBe(0);
  });

  it('handles a ladder that must change the same position twice', () => {
    // aa -> ac -> bc -> bb: position 1 changes, then back again.
    expect(ladderLength('aa', 'bb', ['ac', 'bc', 'bb'])).toBe(4);
  });

  it('solves ~5000 words of length 12 with full BFS sweeps', () => {
    const bits = 12;
    const words = [...binaryWords(bits), ...noiseWords(1000, bits)];
    expect(words.length).toBe(5096);

    const start = 'a'.repeat(bits);
    const end = 'b'.repeat(bits);
    // Hamming distance 12, achievable inside the {a, b} hypercube.
    expect(ladderLength(start, end, words)).toBe(bits + 1);

    // endWord present but isolated: BFS must exhaust the whole component.
    const isolated = 'z'.repeat(bits);
    expect(ladderLength(start, isolated, [...words, isolated])).toBe(0);

    // Start outside the list: c -> b at position 0 is the first of 12 changes.
    expect(ladderLength('c' + 'a'.repeat(bits - 1), end, words)).toBe(bits + 1);
    // Start in the noise region with no route into the hypercube.
    expect(ladderLength('c'.repeat(bits), end, words)).toBe(0);
  });
});

import { WordDictionary } from './add_search_words';

describe('WordDictionary', () => {
  it('runs the README example', () => {
    const dict = new WordDictionary();
    dict.addWord('bad');
    dict.addWord('dad');
    dict.addWord('mad');
    expect(dict.search('pad')).toBe(false);
    expect(dict.search('bad')).toBe(true);
    expect(dict.search('.ad')).toBe(true);
    expect(dict.search('b..')).toBe(true);
  });

  it('returns false on an empty dictionary', () => {
    const dict = new WordDictionary();
    expect(dict.search('a')).toBe(false);
    expect(dict.search('.')).toBe(false);
  });

  it('requires the same length as the pattern', () => {
    const dict = new WordDictionary();
    dict.addWord('abc');
    expect(dict.search('ab')).toBe(false);
    expect(dict.search('ab.')).toBe(true);
    expect(dict.search('abc.')).toBe(false);
    expect(dict.search('..')).toBe(false);
    expect(dict.search('...')).toBe(true);
    expect(dict.search('....')).toBe(false);
  });

  it('does not treat a prefix of a stored word as a word', () => {
    const dict = new WordDictionary();
    dict.addWord('apple');
    expect(dict.search('app')).toBe(false);
    expect(dict.search('ap.')).toBe(false);
  });

  it('matches single-letter words with a lone dot', () => {
    const dict = new WordDictionary();
    dict.addWord('a');
    expect(dict.search('.')).toBe(true);
    expect(dict.search('a')).toBe(true);
    expect(dict.search('b')).toBe(false);
  });

  it('backtracks when the first wildcard branch fails', () => {
    const dict = new WordDictionary();
    dict.addWord('ax');
    dict.addWord('bx');
    dict.addWord('cy');
    expect(dict.search('.y')).toBe(true);
    expect(dict.search('.z')).toBe(false);
  });

  it('handles dots at the start, middle and end', () => {
    const dict = new WordDictionary();
    dict.addWord('hello');
    dict.addWord('world');
    expect(dict.search('.ello')).toBe(true);
    expect(dict.search('wo.ld')).toBe(true);
    expect(dict.search('worl.')).toBe(true);
    expect(dict.search('h.r..')).toBe(false);
    expect(dict.search('.....')).toBe(true);
  });

  it('sees words added after earlier searches', () => {
    const dict = new WordDictionary();
    expect(dict.search('cat')).toBe(false);
    dict.addWord('cat');
    expect(dict.search('c.t')).toBe(true);
  });

  it('handles duplicates and keeps instances independent', () => {
    const a = new WordDictionary();
    const b = new WordDictionary();
    a.addWord('dup');
    a.addWord('dup');
    expect(a.search('d.p')).toBe(true);
    expect(b.search('d.p')).toBe(false);
  });

  it('large input: 5 * 10^4 words and 10^5 searches', () => {
    const dict = new WordDictionary();
    const n = 50_000;
    const word = (i: number): string => {
      let s = '';
      let x = i;
      for (let k = 0; k < 8; k++) {
        s += String.fromCharCode(97 + (x % 26));
        x = Math.floor(x / 26);
      }
      return s;
    };
    for (let i = 0; i < n; i++) dict.addWord(word(i));
    let hits = 0;
    let misses = 0;
    for (let i = 0; i < n; i++) {
      const w = word(i);
      if (dict.search('.' + w.slice(1, 7) + '.')) hits++;
      if (dict.search(w.slice(0, 4) + '..z' + w.slice(7))) misses++;
    }
    expect(hits).toBe(n);
    expect(misses).toBe(0);
    expect(dict.search('........')).toBe(true);
    expect(dict.search('.........')).toBe(false);
  });
});

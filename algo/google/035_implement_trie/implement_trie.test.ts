import { Trie } from './implement_trie';

describe('Trie', () => {
  it('runs the README example', () => {
    const trie = new Trie();
    trie.insert('apple');
    expect(trie.search('apple')).toBe(true);
    expect(trie.search('app')).toBe(false);
    expect(trie.startsWith('app')).toBe(true);
    trie.insert('app');
    expect(trie.search('app')).toBe(true);
  });

  it('returns false on an empty trie', () => {
    const trie = new Trie();
    expect(trie.search('a')).toBe(false);
    expect(trie.startsWith('a')).toBe(false);
  });

  it('treats a word as its own prefix', () => {
    const trie = new Trie();
    trie.insert('hello');
    expect(trie.startsWith('hello')).toBe(true);
    expect(trie.startsWith('hello!')).toBe(false);
  });

  it('does not match words longer than any inserted word', () => {
    const trie = new Trie();
    trie.insert('cat');
    expect(trie.search('cats')).toBe(false);
    expect(trie.startsWith('cats')).toBe(false);
  });

  it('distinguishes words sharing a prefix', () => {
    const trie = new Trie();
    for (const w of ['car', 'card', 'care', 'cart']) trie.insert(w);
    expect(trie.search('car')).toBe(true);
    expect(trie.search('card')).toBe(true);
    expect(trie.search('ca')).toBe(false);
    expect(trie.search('cards')).toBe(false);
    expect(trie.startsWith('ca')).toBe(true);
    expect(trie.startsWith('cb')).toBe(false);
  });

  it('handles single-character words', () => {
    const trie = new Trie();
    trie.insert('a');
    expect(trie.search('a')).toBe(true);
    expect(trie.search('b')).toBe(false);
    expect(trie.startsWith('a')).toBe(true);
  });

  it('is idempotent on duplicate inserts', () => {
    const trie = new Trie();
    trie.insert('dup');
    trie.insert('dup');
    expect(trie.search('dup')).toBe(true);
    expect(trie.search('du')).toBe(false);
  });

  it('inserting a longer word does not mark its prefixes as words', () => {
    const trie = new Trie();
    trie.insert('abcdef');
    for (const p of ['a', 'ab', 'abc', 'abcd', 'abcde']) {
      expect(trie.search(p)).toBe(false);
      expect(trie.startsWith(p)).toBe(true);
    }
    expect(trie.search('abcdef')).toBe(true);
  });

  it('keeps separate instances independent', () => {
    const a = new Trie();
    const b = new Trie();
    a.insert('only');
    expect(b.search('only')).toBe(false);
    expect(b.startsWith('o')).toBe(false);
  });

  it('handles a very long word', () => {
    const trie = new Trie();
    const long = 'z'.repeat(2000);
    trie.insert(long);
    expect(trie.search(long)).toBe(true);
    expect(trie.search('z'.repeat(1999))).toBe(false);
    expect(trie.startsWith('z'.repeat(1999))).toBe(true);
  });

  it('large input: 5 * 10^4 inserts and 10^5 queries', () => {
    const trie = new Trie();
    const n = 50_000;
    const word = (i: number): string => {
      let s = '';
      let x = i;
      for (let k = 0; k < 6; k++) {
        s = String.fromCharCode(97 + (x % 26)) + s;
        x = Math.floor(x / 26);
      }
      return s;
    };
    for (let i = 0; i < n; i++) trie.insert(word(i));
    let found = 0;
    let prefixes = 0;
    for (let i = 0; i < n; i++) {
      if (trie.search(word(i))) found++;
      if (trie.startsWith(word(i + n * 2) + 'e')) prefixes++;
    }
    expect(found).toBe(n);
    expect(prefixes).toBe(0);
    expect(trie.startsWith('aac')).toBe(true);
    expect(trie.search('aac')).toBe(false);
  });
});

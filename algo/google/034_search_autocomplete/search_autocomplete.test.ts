import { AutocompleteSystem } from './search_autocomplete';

/** Types every character of `text` and returns the last suggestion list. */
function type(ac: AutocompleteSystem, text: string): string[] {
  let last: string[] = [];
  for (const c of text) last = ac.input(c);
  return last;
}

describe('AutocompleteSystem', () => {
  it('runs the README example', () => {
    const ac = new AutocompleteSystem(
      ['hello world', 'help', 'hello', 'hero'],
      [4, 4, 2, 1],
    );
    expect(ac.input('h')).toEqual(['hello world', 'help', 'hello']);
    expect(ac.input('e')).toEqual(['hello world', 'help', 'hello']);
    expect(ac.input('r')).toEqual(['hero']);
    expect(ac.input('#')).toEqual([]);
    expect(ac.input('h')).toEqual(['hello world', 'help', 'hello']);
    expect(ac.input('e')).toEqual(['hello world', 'help', 'hello']);
    expect(ac.input('r')).toEqual(['her', 'hero']);
    expect(ac.input('x')).toEqual([]);
    expect(ac.input('#')).toEqual([]);
    expect(type(ac, 'herx')).toEqual(['herx']);
  });

  it('runs the classic LeetCode-style session', () => {
    const ac = new AutocompleteSystem(
      ['i love you', 'island', 'iroman', 'i love leetcode'],
      [5, 3, 2, 2],
    );
    expect(ac.input('i')).toEqual(['i love you', 'island', 'i love leetcode']);
    expect(ac.input(' ')).toEqual(['i love you', 'i love leetcode']);
    expect(ac.input('a')).toEqual([]);
    expect(ac.input('#')).toEqual([]);
    expect(ac.input('i')).toEqual(['i love you', 'island', 'i love leetcode']);
    expect(ac.input(' ')).toEqual(['i love you', 'i love leetcode', 'i a']);
  });

  it('breaks count ties by ASCII order, space before letters', () => {
    const ac = new AutocompleteSystem(['ab', 'a b', 'aa', 'a'], [1, 1, 1, 1]);
    expect(ac.input('a')).toEqual(['a', 'a b', 'aa']);
  });

  it('ranks a higher count above a smaller string', () => {
    const ac = new AutocompleteSystem(['abc', 'abd', 'abe'], [1, 1, 3]);
    expect(ac.input('a')).toEqual(['abe', 'abc', 'abd']);
  });

  it('returns fewer than three when fewer match', () => {
    const ac = new AutocompleteSystem(['cat', 'car', 'dog'], [1, 2, 3]);
    expect(ac.input('c')).toEqual(['car', 'cat']);
    expect(ac.input('a')).toEqual(['car', 'cat']);
    expect(ac.input('t')).toEqual(['cat']);
  });

  it('stays empty after the buffer leaves the trie', () => {
    const ac = new AutocompleteSystem(['abc'], [1]);
    expect(ac.input('x')).toEqual([]);
    expect(ac.input('a')).toEqual([]);
    expect(ac.input('b')).toEqual([]);
  });

  it('increments the count of an existing sentence on #', () => {
    const ac = new AutocompleteSystem(['aa', 'ab'], [2, 2]);
    expect(ac.input('a')).toEqual(['aa', 'ab']);
    type(ac, 'b#');
    expect(ac.input('a')).toEqual(['ab', 'aa']);
  });

  it('lets a repeatedly typed sentence climb into the top 3', () => {
    const ac = new AutocompleteSystem(
      ['tea', 'ten', 'toe', 'top'],
      [3, 3, 3, 3],
    );
    expect(ac.input('t')).toEqual(['tea', 'ten', 'toe']);
    ac.input('#');
    for (let i = 0; i < 4; i++) type(ac, 'top#');
    expect(ac.input('t')).toEqual(['top', 'tea', 'ten']);
  });

  it('includes a sentence equal to the whole buffer', () => {
    const ac = new AutocompleteSystem(['go', 'gopher'], [1, 5]);
    expect(type(ac, 'go')).toEqual(['gopher', 'go']);
  });

  it('records a new sentence that extends an existing one', () => {
    const ac = new AutocompleteSystem(['ab'], [1]);
    type(ac, 'abc#');
    type(ac, 'abc#');
    expect(ac.input('a')).toEqual(['abc', 'ab']);
  });

  it('matches a brute force on a pseudo-random session', () => {
    const sentences = ['a', 'ab', 'abc', 'b a', 'ba', 'bab', 'a b', 'aab'];
    const times = [3, 1, 4, 1, 5, 2, 2, 3];
    const ac = new AutocompleteSystem(sentences, times);
    const history = new Map<string, number>();
    sentences.forEach((s, i) => history.set(s, times[i]));
    const expected = (prefix: string) =>
      [...history.entries()]
        .filter(([s]) => s.startsWith(prefix))
        .sort((x, y) =>
          x[1] !== y[1] ? y[1] - x[1] : x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : 0,
        )
        .slice(0, 3)
        .map(([s]) => s);

    const alphabet = ['a', 'b', ' ', '#'];
    let seed = 13;
    let buffer = '';
    for (let i = 0; i < 2000; i++) {
      seed = (seed * 16807) % 2147483647; // Park-Miller: exact in doubles
      // End a sentence roughly every few characters, never with an empty buffer.
      const c = buffer.length === 0 ? alphabet[seed % 3] : alphabet[seed % 4];
      if (c === '#') {
        history.set(buffer, (history.get(buffer) ?? 0) + 1);
        buffer = '';
        expect(ac.input(c)).toEqual([]);
      } else {
        buffer += c;
        expect(ac.input(c)).toEqual(expected(buffer));
      }
    }
  });
});

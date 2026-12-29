const ALPHABET = 'abcdefghijklmnopqrstuvwxyz';

/** Returns the number of words in the shortest ladder from beginWord to endWord, or 0. */
export function ladderLength(
  beginWord: string,
  endWord: string,
  wordList: string[],
): number {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;

  const seen = new Set<string>([beginWord]);
  const queue: Array<[string, number]> = [[beginWord, 1]];

  for (let head = 0; head < queue.length; head++) {
    const [word, count] = queue[head];
    const letters = word.split('');

    for (let i = 0; i < letters.length; i++) {
      const original = letters[i];

      for (const ch of ALPHABET) {
        if (ch === original) continue;
        letters[i] = ch;
        const candidate = letters.join('');
        if (words.has(candidate) && !seen.has(candidate)) {
          if (candidate === endWord) return count + 1;
          seen.add(candidate);
          queue.push([candidate, count + 1]);
        }
      }

      letters[i] = original;
    }
  }

  return 0;
}

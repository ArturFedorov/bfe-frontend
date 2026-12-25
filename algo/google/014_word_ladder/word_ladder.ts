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
    const [word, steps] = queue[head];

    if (word === endWord) return steps;

    for (let i = 0; i < word.length; i++) {
      for (const ch of ALPHABET) {
        if (ch === word[i]) continue;

        const next = word.slice(0, i) + ch + word.slice(i + 1);
        if (words.has(next) && !seen.has(next)) {
          seen.add(next);
          queue.push([next, steps + 1]);
        }
      }
    }
  }

  return 0;
}

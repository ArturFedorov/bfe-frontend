/** Returns the number of words in the shortest ladder from beginWord to endWord, or 0. */
export function ladderLength(
  beginWord: string,
  endWord: string,
  wordList: string[],
): number {
  const words = new Set(wordList);
  if (!words.has(endWord)) return 0;

  // Wildcard buckets: 'h*t' -> ['hot', 'hit', ...]; one bucket per (word, position).
  const buckets = new Map<string, string[]>();
  const L = beginWord.length;
  for (const word of words) {
    for (let i = 0; i < L; i++) {
      const key = word.slice(0, i) + '*' + word.slice(i + 1);
      const bucket = buckets.get(key);
      if (bucket) bucket.push(word);
      else buckets.set(key, [word]);
    }
  }

  const visited = new Set<string>([beginWord]);
  let frontier = [beginWord];
  let steps = 1;

  while (frontier.length > 0) {
    steps++;
    const next: string[] = [];
    for (const word of frontier) {
      for (let i = 0; i < L; i++) {
        const key = word.slice(0, i) + '*' + word.slice(i + 1);
        const bucket = buckets.get(key);
        if (!bucket) continue;
        for (const neighbor of bucket) {
          if (visited.has(neighbor)) continue;
          if (neighbor === endWord) return steps;
          visited.add(neighbor);
          next.push(neighbor);
        }
        // Each bucket only needs to be expanded once.
        buckets.delete(key);
      }
    }
    frontier = next;
  }

  return 0;
}

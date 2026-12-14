/** Returns the length of the longest predecessor chain formed from words. */
export function longestStrChain(words: string[]): number {
  // Shorter words first; each word extends the best chain of any one-letter-deleted form.
  const sorted = [...words].sort((a, b) => a.length - b.length);
  const chain = new Map<string, number>();
  let best = 0;
  for (const word of sorted) {
    let current = 1;
    for (let i = 0; i < word.length; i++) {
      const prev = chain.get(word.slice(0, i) + word.slice(i + 1));
      if (prev !== undefined && prev + 1 > current) {
        current = prev + 1;
      }
    }
    chain.set(word, current);
    best = Math.max(best, current);
  }
  return best;
}

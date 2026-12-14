/** Returns the Bulls and Cows hint 'xAyB' for the given secret and guess. */
export function getHint(secret: string, guess: string): string {
  // counts[d] > 0: secret has unmatched d's; < 0: guess has unmatched d's.
  const counts = new Array<number>(10).fill(0);
  let bulls = 0;
  let cows = 0;
  for (let i = 0; i < secret.length; i++) {
    const s = secret.charCodeAt(i) - 48;
    const g = guess.charCodeAt(i) - 48;
    if (s === g) {
      bulls++;
      continue;
    }
    if (counts[s] < 0) cows++;
    if (counts[g] > 0) cows++;
    counts[s]++;
    counts[g]--;
  }
  return `${bulls}A${cows}B`;
}

/** Returns the Bulls and Cows hint 'xAyB' for the given secret and guess. */
export function getHint(secret: string, guess: string): string {
  const counts = new Array<number>(10).fill(0);
  let bulls = 0;
  let cows = 0;

  for (let i = 0; i < secret.length; i++) {
    if (secret[i] === guess[i]) {
      bulls++;
    } else {
      counts[Number(secret[i])]++;
    }
  }

  for (let i = 0; i < guess.length; i++) {
    if (secret[i] === guess[i]) continue;
    const digit = Number(guess[i]);
    if (counts[digit] > 0) {
      cows++;
      counts[digit]--;
    }
  }

  return `${bulls}A${cows}B`;
}

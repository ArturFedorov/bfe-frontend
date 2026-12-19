function expand(s: string, left: number, right: number): [number, number] {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }

  return [left + 1, right - 1];
}

/** Returns a longest palindromic substring of s (any one when tied). */
export function longestPalindrome(s: string): string {
  let bestLeft = 0;
  let bestRight = 0;

  for (let i = 0; i < s.length; i++) {
    const [oddLeft, oddRight] = expand(s, i, i);
    const [evenLeft, evenRight] = expand(s, i, i + 1);

    const oddWidth = oddRight - oddLeft;
    const evenWidth = evenRight - evenLeft;

    const [winLeft, winRight] =
      oddWidth >= evenWidth ? [oddLeft, oddRight] : [evenLeft, evenRight];

    if (winRight - winLeft > bestRight - bestLeft) {
      bestLeft = winLeft;
      bestRight = winRight;
    }
  }

  return s.slice(bestLeft, bestRight + 1);
}

function expand(s: string, left: number, right: number): [number, number] {
  while (left >= 0 && right < s.length && s[left] === s[right]) {
    left--;
    right++;
  }

  return [left + 1, right - 1];
}

/** Returns a longest palindromic substring of s (any one when tied). */
export function longestPalindrome(s: string): string {
  let bestStart = 0;
  let bestLength = 1;

  for (let i = 0; i < s.length; i++) {
    for (const [l, r] of [expand(s, i, i), expand(s, i, i + 1)]) {
      const length = r - l + 1;
      if (length > bestLength) {
        bestLength = length;
        bestStart = l;
      }
    }
  }

  return s.slice(bestStart, bestStart + bestLength);
}

/** Returns a longest palindromic substring of s (any one when tied). */
export function longestPalindrome(s: string): string {
  // Expand around all 2n - 1 centres; centre c covers s[floor(c/2)..ceil(c/2)].
  let start = 0;
  let maxLen = s.length > 0 ? 1 : 0;
  for (let c = 0; c < 2 * s.length - 1; c++) {
    let lo = Math.floor(c / 2);
    let hi = lo + (c % 2);
    while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
      lo--;
      hi++;
    }
    const len = hi - lo - 1;
    if (len > maxLen) {
      maxLen = len;
      start = lo + 1;
    }
  }
  return s.slice(start, start + maxLen);
}

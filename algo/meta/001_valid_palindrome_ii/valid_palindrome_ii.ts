const isPalindrome = (s: string, l: number, r: number): boolean => {
  while (l < r) {
    if (s[l] !== s[r]) return false;
    l++;
    r--;
  }

  return true;
};

/** Returns true if `s` can become a palindrome after deleting at most one character. */
export function validPalindrome(s: string): boolean {
  let l = 0;
  let r = s.length - 1;

  while (l < r) {
    if (s[l] !== s[r]) {
      return isPalindrome(s, l + 1, r) || isPalindrome(s, l, r - 1);
    }

    l++;
    r--;
  }

  return true;
}

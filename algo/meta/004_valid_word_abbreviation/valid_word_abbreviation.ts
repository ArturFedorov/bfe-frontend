/** Returns true if `abbr` is a valid abbreviation of `word`. */
export function validWordAbbreviation(word: string, abbr: string): boolean {
  let i = 0;
  let j = 0;

  while (i < word.length && j < abbr.length) {
    const ch = abbr[j];
    if (ch >= '0' && ch <= '9') {
      if (ch === '0') return false;

      let num = 0;
      while (j < abbr.length && abbr[j] >= '0' && abbr[j] <= '9') {
        num = num * 10 + (abbr.charCodeAt(j) - 48);
        j++;
      }

      i += num;
    } else {
      if (word[i] !== ch) return false;
      i++;
      j++;
    }
  }

  return i === word.length && j === abbr.length;
}

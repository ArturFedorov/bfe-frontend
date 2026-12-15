const LETTERS: Record<string, string> = {
  '2': 'abc',
  '3': 'def',
  '4': 'ghi',
  '5': 'jkl',
  '6': 'mno',
  '7': 'pqrs',
  '8': 'tuv',
  '9': 'wxyz',
};

/** Returns every letter string a phone-keypad digit sequence (2-9) could spell. */
export function letterCombinations(digits: string): string[] {
  if (digits.length === 0) return [];

  const result: string[] = [];
  const current: string[] = [];

  function backtrack(index: number): void {
    if (current.length === digits.length) {
      result.push(current.join(''));
      return;
    }

    for (const letter of LETTERS[digits[index]]) {
      current.push(letter);
      backtrack(index + 1);
      current.pop();
    }
  }

  backtrack(0);
  return result;
}

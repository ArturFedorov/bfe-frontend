const MAP: Record<string, string> = {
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
  if (digits === '') return [];

  const results: string[] = [];
  const current: string[] = [];

  function helper(index: number): void {
    if (current.length === digits.length) {
      results.push(current.join(''));
      return;
    }

    for (const letter of MAP[digits[index]]) {
      current.push(letter);
      helper(index + 1);
      current.pop();
    }
  }

  helper(0);

  return results;
}

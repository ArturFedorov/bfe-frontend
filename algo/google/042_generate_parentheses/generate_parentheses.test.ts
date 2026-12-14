import { generateParenthesis } from './generate_parentheses';

const isWellFormed = (s: string): boolean => {
  let depth = 0;
  for (const ch of s) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else return false;
    if (depth < 0) return false;
  }
  return depth === 0;
};

// Catalan numbers C(0)..C(13).
const CATALAN = [
  1, 1, 2, 5, 14, 42, 132, 429, 1430, 4862, 16796, 58786, 208012, 742900,
];

describe('generateParenthesis', () => {
  it('n = 1', () => {
    expect(generateParenthesis(1)).toEqual(['()']);
  });

  it('n = 2', () => {
    expect([...generateParenthesis(2)].sort()).toEqual(['(())', '()()']);
  });

  it('n = 3 matches the README', () => {
    expect([...generateParenthesis(3)].sort()).toEqual(
      ['((()))', '(()())', '(())()', '()(())', '()()()'].sort(),
    );
  });

  it('n = 4 has 14 distinct well-formed strings', () => {
    const result = generateParenthesis(4);
    expect(result).toHaveLength(14);
    expect(new Set(result).size).toBe(14);
    for (const s of result) {
      expect(s).toHaveLength(8);
      expect(isWellFormed(s)).toBe(true);
    }
  });

  it('includes the fully nested and fully flat strings', () => {
    const result = new Set(generateParenthesis(5));
    expect(result.has('((((()))))')).toBe(true);
    expect(result.has('()()()()()')).toBe(true);
    expect(result.has('())(()()()')).toBe(false);
  });

  it('counts match the Catalan numbers for n = 1..8', () => {
    for (let n = 1; n <= 8; n++) {
      expect(generateParenthesis(n)).toHaveLength(CATALAN[n]);
    }
  });

  it('n = 8: every string is valid and distinct', () => {
    const result = generateParenthesis(8);
    expect(new Set(result).size).toBe(CATALAN[8]);
    for (const s of result) {
      expect(s).toHaveLength(16);
      expect(isWellFormed(s)).toBe(true);
    }
  });

  it('large input: n = 13 returns 742,900 distinct strings', () => {
    const result = generateParenthesis(13);
    expect(result).toHaveLength(CATALAN[13]);
    expect(new Set(result).size).toBe(CATALAN[13]);
    expect(result.every((s) => s.length === 26)).toBe(true);
  });
});

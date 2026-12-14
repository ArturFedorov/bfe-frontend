import { getHint } from './bulls_and_cows';

describe('getHint', () => {
  it("'1807', '7810' -> '1A3B'", () => {
    expect(getHint('1807', '7810')).toBe('1A3B');
  });

  it("'1123', '0111' -> '1A1B'", () => {
    expect(getHint('1123', '0111')).toBe('1A1B');
  });

  it('exact match is all bulls', () => {
    expect(getHint('1234', '1234')).toBe('4A0B');
  });

  it('no digits in common', () => {
    expect(getHint('1234', '5678')).toBe('0A0B');
  });

  it('all cows (permutation)', () => {
    expect(getHint('1234', '4321')).toBe('0A4B');
  });

  it('single digit', () => {
    expect(getHint('1', '1')).toBe('1A0B');
    expect(getHint('1', '0')).toBe('0A0B');
  });

  it('bulls are not reused as cows', () => {
    expect(getHint('1122', '1222')).toBe('3A0B');
    expect(getHint('11', '10')).toBe('1A0B');
  });

  it('repeated guess digit only matches as many as the secret has', () => {
    expect(getHint('1000', '2111')).toBe('0A1B');
    expect(getHint('0011', '1100')).toBe('0A4B');
  });

  it('cow appears later in the secret than in the guess', () => {
    expect(getHint('2962', '7236')).toBe('0A2B');
  });

  it('long strings', () => {
    const secret = '0123456789'.repeat(100);
    const guess = '1234567890'.repeat(100);
    expect(getHint(secret, guess)).toBe('0A1000B');
    expect(getHint(secret, secret)).toBe('1000A0B');
  });
});

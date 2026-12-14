import { nextClosestTime } from './next_closest_time';

describe('nextClosestTime', () => {
  it("'19:34' -> '19:39'", () => {
    expect(nextClosestTime('19:34')).toBe('19:39');
  });

  it("'23:59' -> '22:22' (wraps to tomorrow)", () => {
    expect(nextClosestTime('23:59')).toBe('22:22');
  });

  it('single distinct digit returns the same time', () => {
    expect(nextClosestTime('11:11')).toBe('11:11');
    expect(nextClosestTime('00:00')).toBe('00:00');
    expect(nextClosestTime('22:22')).toBe('22:22');
  });

  it('next minute is reachable', () => {
    expect(nextClosestTime('01:32')).toBe('01:33');
  });

  it('carries into the minute tens digit', () => {
    expect(nextClosestTime('12:09')).toBe('12:10');
    expect(nextClosestTime('00:01')).toBe('00:10');
  });

  it('carries into the next valid hour', () => {
    expect(nextClosestTime('13:55')).toBe('15:11');
    expect(nextClosestTime('20:48')).toBe('22:00');
  });

  it('digit combinations forming invalid hours are skipped', () => {
    // 51:xx and 55:xx are not valid hours -> wrap to 11:11
    expect(nextClosestTime('15:55')).toBe('11:11');
  });

  it('invalid minutes like 6x are skipped', () => {
    // digits {0,6}: 06:06 -> 06:60 invalid -> 06:66 invalid -> 60:xx invalid -> 00:00
    expect(nextClosestTime('06:06')).toBe('00:00');
  });

  it('result is zero-padded', () => {
    expect(nextClosestTime('01:00')).toBe('01:01');
    expect(nextClosestTime('09:09')).toBe('00:00');
  });

  it('just before midnight with zero available', () => {
    expect(nextClosestTime('23:50')).toBe('23:52');
  });
});

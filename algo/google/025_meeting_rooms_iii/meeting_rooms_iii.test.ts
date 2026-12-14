import { mostBooked } from './meeting_rooms_iii';

describe('mostBooked', () => {
  it('2 rooms, four meetings -> room 0', () => {
    expect(
      mostBooked(2, [
        [0, 10],
        [1, 5],
        [2, 7],
        [3, 4],
      ]),
    ).toBe(0);
  });

  it('3 rooms, five meetings -> room 1', () => {
    expect(
      mostBooked(3, [
        [1, 20],
        [2, 10],
        [3, 5],
        [4, 9],
        [6, 8],
      ]),
    ).toBe(1);
  });

  it('a single room hosts everything', () => {
    expect(
      mostBooked(1, [
        [0, 5],
        [1, 2],
        [3, 4],
      ]),
    ).toBe(0);
  });

  it('input is not sorted by start time', () => {
    expect(
      mostBooked(3, [
        [6, 8],
        [3, 5],
        [1, 20],
        [4, 9],
        [2, 10],
      ]),
    ).toBe(1);
  });

  it('a room freed exactly at the start time is free', () => {
    // [0,5] in room 0, [5,6] reuses room 0, [6,7] reuses room 0 again
    expect(
      mostBooked(2, [
        [0, 5],
        [5, 6],
        [6, 7],
      ]),
    ).toBe(0);
  });

  it('picks the lowest-numbered free room, not the one freed last', () => {
    // rooms 0,1,2 busy; room 2 frees at 3, room 0 at 4; meeting at 5 must use room 0
    expect(
      mostBooked(3, [
        [0, 4],
        [1, 6],
        [2, 3],
        [5, 7],
        [8, 9],
        [10, 11],
        [12, 13],
      ]),
    ).toBe(0);
  });

  it('ties in count go to the lowest room', () => {
    expect(
      mostBooked(4, [
        [0, 1],
        [2, 3],
      ]),
    ).toBe(0);
    expect(
      mostBooked(3, [
        [0, 10],
        [1, 10],
        [2, 10],
      ]),
    ).toBe(0);
  });

  it('a delayed meeting keeps its duration', () => {
    // [2,9] waits for room 1 (free at 3) and runs 3..10, so at time 9 both rooms
    // are busy until 10 and [9,15] is delayed into room 0 (lowest id on the tie).
    // Ending the delayed meeting at its original 9 would wrongly pick room 1.
    expect(
      mostBooked(2, [
        [0, 10],
        [1, 3],
        [2, 9],
        [9, 15],
      ]),
    ).toBe(0);
  });

  it('delayed meetings take the room that frees first, lowest id on ties', () => {
    expect(
      mostBooked(3, [
        [0, 5],
        [1, 5],
        [2, 5],
        [3, 4],
        [4, 9],
        [10, 11],
      ]),
    ).toBe(0);
    expect(
      mostBooked(3, [
        [0, 9],
        [1, 5],
        [2, 5],
        [3, 4],
        [4, 6],
      ]),
    ).toBe(1);
  });

  it('large input (n=100, 10^5 meetings)', () => {
    let seed = 2402;
    const rand = (m: number) => {
      seed = (seed * 16807) % 2147483647;
      return seed % m;
    };
    const starts = new Set<number>();
    while (starts.size < 100_000) starts.add(rand(500_000));
    const meetings = [...starts].map((s) => [s, s + 1 + rand(500_000 - s)]);
    expect(mostBooked(100, meetings)).toBe(40);
  });
});

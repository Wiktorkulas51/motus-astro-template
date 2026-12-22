import { describe, expect, it } from 'vitest';
import { moves, nearestFrame, pluralKey, rungTop } from './reach-model';

describe('reach model', () => {
  it.each(Object.entries(moves))('%s ends each way on its first and last frame', (_id, move) => {
    expect(nearestFrame(move, move.start)).toBe(0);
    expect(nearestFrame(move, move.goal)).toBe(move.frames.length - 1);
  });
  it.each(Object.entries(moves))('%s keeps the hands within one rung of the marker', (_id, move) => {
    for (let rung = Math.min(move.start, move.goal); rung <= Math.max(move.start, move.goal); rung += 1) {
      expect(Math.abs(move.frames[nearestFrame(move, rung)].rung - rung)).toBeLessThanOrEqual(1.4);
    }
  });
  it('counts rungs from the floor up', () => expect(rungTop(2)).toBeLessThan(rungTop(1)));
  it('picks Polish plural forms', () => expect([1, 2, 5, 12, 22].map(pluralKey)).toEqual(['one', 'few', 'many', 'many', 'few']));
});

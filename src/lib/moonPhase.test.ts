import { describe, expect, it } from 'vitest';
import { getMoonPhase, litPath } from './moonPhase.ts';

describe('getMoonPhase', () => {
  it('is new at the reference new moon', () => {
    const phase = getMoonPhase(new Date(Date.UTC(2000, 0, 6, 18, 14)));
    expect(phase.name).toBe('new');
    expect(phase.illumination).toBeLessThan(0.01);
  });

  it('is nearly full at the January 2000 full moon', () => {
    const phase = getMoonPhase(new Date(Date.UTC(2000, 0, 21, 4, 40)));
    expect(phase.name).toBe('full');
    expect(phase.illumination).toBeGreaterThan(0.98);
  });

  it('is waxing in the first half and waning in the second', () => {
    const start = Date.UTC(2000, 0, 6, 18, 14);
    expect(getMoonPhase(new Date(start + 5 * 86_400_000)).waxing).toBe(true);
    expect(getMoonPhase(new Date(start + 20 * 86_400_000)).waxing).toBe(false);
  });

  it('works for dates before the reference', () => {
    const phase = getMoonPhase(new Date(Date.UTC(1990, 5, 1)));
    expect(phase.age).toBeGreaterThanOrEqual(0);
    expect(phase.age).toBeLessThan(1);
  });
});

describe('litPath', () => {
  it('collapses the terminator to a line at the quarters', () => {
    expect(litPath(0.25, 50)).toContain('A 0 50');
  });

  it('bulges the terminator the other way for gibbous than crescent', () => {
    expect(litPath(0.1, 50)).toMatch(/0 0 0 0 -50 Z$/);
    expect(litPath(0.4, 50)).toMatch(/0 0 1 0 -50 Z$/);
  });
});

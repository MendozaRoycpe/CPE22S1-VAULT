import { describe, expect, it } from 'vitest';
import { cameraAt, sectionAt, sectionFade, SECTIONS } from './descent.js';

describe('sectionAt', () => {
  it('maps progress to canopy, trunk and roots', () => {
    expect(sectionAt(0)).toBe('canopy');
    expect(sectionAt(0.45)).toBe('trunk');
    expect(sectionAt(1)).toBe('roots');
  });
  it('clamps out-of-range progress', () => {
    expect(sectionAt(-3)).toBe('canopy');
    expect(sectionAt(9)).toBe('roots');
  });
  it('covers 0 to 1 without gaps', () => {
    expect(SECTIONS[0].from).toBe(0);
    expect(SECTIONS.at(-1).to).toBe(1);
    SECTIONS.slice(1).forEach((s, i) => expect(s.from).toBe(SECTIONS[i].to));
  });
});

describe('sectionFade', () => {
  it('is 1 in the middle of a section and 0 outside it', () => {
    expect(sectionFade('trunk', 0.46)).toBe(1);
    expect(sectionFade('trunk', 0.1)).toBe(0);
  });
  it('ramps at the edges', () => {
    const f = sectionFade('trunk', 0.31);
    expect(f).toBeGreaterThan(0);
    expect(f).toBeLessThan(1);
  });
});

describe('cameraAt', () => {
  it('hits the canopy waypoint exactly', () => {
    expect(cameraAt(0.3).pos).toEqual([0, 20, 11]);
  });
  it('never climbs while descending from the canopy to the roots', () => {
    let last = Infinity;
    for (let i = 0; i <= 50; i++) {
      const y = cameraAt(0.3 + (0.7 * i) / 50).pos[1];
      expect(y).toBeLessThanOrEqual(last + 1e-9);
      last = y;
    }
  });
});

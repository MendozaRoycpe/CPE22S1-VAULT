import { describe, expect, it } from 'vitest';
import { SCHEDULE, COURSES } from '../config.js';
import { courseColor } from './colors.js';
import { canopyLayout, classifyDay, mulberry32 } from './treeLayout.js';

const layout = () => canopyLayout(SCHEDULE, courseColor);

describe('mulberry32', () => {
  it('repeats for the same seed and differs between seeds', () => {
    const a = mulberry32(1); const b = mulberry32(1); const c = mulberry32(2);
    expect([a(), a()]).toEqual([b(), b()]);
    expect(mulberry32(1)()).not.toBe(c());
  });
});

describe('canopyLayout', () => {
  it('makes one branch per day that has classes (no Monday)', () => {
    const { branches } = layout();
    expect(branches.map(b => b.day)).toEqual(['Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']);
  });
  it('makes one leaf per class meeting', () => {
    const leaves = layout().branches.flatMap(b => b.leaves);
    expect(leaves).toHaveLength(16);
    expect(new Set(leaves.map(l => l.id)).size).toBe(16);
  });
  it('keeps class order on a branch', () => {
    const tue = layout().branches.find(b => b.day === 'Tuesday');
    expect(tue.leaves.map(l => l.code)).toEqual(['CPE 013', 'MATH 020', 'GEC 002']);
  });
  it('colours leaves by course and keeps them in the canopy', () => {
    for (const leaf of layout().branches.flatMap(b => b.leaves)) {
      expect(leaf.color).toBe(courseColor(leaf.code));
      expect(leaf.position.every(Number.isFinite)).toBe(true);
      expect(leaf.position[1]).toBeGreaterThanOrEqual(9);
      expect(leaf.position[1]).toBeLessThanOrEqual(15);
      expect(Math.hypot(leaf.position[0], leaf.position[2])).toBeLessThanOrEqual(9);
    }
  });
  it('gives the same result on every call', () => {
    expect(layout()).toEqual(layout());
  });
  it('is empty for an empty schedule', () => {
    expect(canopyLayout({}, () => '#fff').branches).toEqual([]);
  });
  it('knows every course code it lays out', () => {
    const codes = new Set(COURSES.map(c => c.code));
    layout().branches.flatMap(b => b.leaves).forEach(l => expect(codes.has(l.code)).toBe(true));
  });
});

describe('classifyDay', () => {
  const tue = () => layout().branches.find(b => b.day === 'Tuesday').leaves;
  it('marks the running class now, later ones next then later, earlier ones done', () => {
    const at = minutes => classifyDay(tue(), { day: 'Tuesday', minutes });
    const early = at(8 * 60); // 08:00, inside 07:30-10:30
    const states = tue().map(l => early.get(l.id));
    expect(states).toEqual(['now', 'next', 'later']);
    const noon = tue().map(l => at(12 * 60 + 30).get(l.id)); // 12:30, inside GEC 002 12:00-13:30
    expect(noon).toEqual(['done', 'done', 'now']);
  });
  it('is "off" on a day that is not today', () => {
    const map = classifyDay(tue(), { day: 'Monday', minutes: 600 });
    tue().forEach(l => expect(map.get(l.id)).toBe('off'));
  });
  it('has no next class after the last one ends', () => {
    const map = classifyDay(tue(), { day: 'Tuesday', minutes: 20 * 60 });
    tue().forEach(l => expect(map.get(l.id)).toBe('done'));
  });
});

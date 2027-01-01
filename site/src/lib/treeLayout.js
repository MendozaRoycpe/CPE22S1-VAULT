// Turns data (timetable, courses) into 3D positions for the tree. Pure and deterministic: same input, same tree.
import { toMinutes } from './time.js';

export function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TRUNK_TOP = [0, 10, 0];
const CANOPY_RADIUS = 8;

// One branch per day that has classes; one leaf per class meeting, along the outer 60% of the branch.
export function canopyLayout(schedule, colorOf) {
  const rand = mulberry32(42);
  const days = Object.keys(schedule).filter(d => schedule[d] && schedule[d].length);
  const branches = days.map((day, di) => {
    const angle = (di / days.length) * Math.PI * 2 + 0.4;
    const yEnd = 12 + rand() * 2;
    const dir = [Math.cos(angle), Math.sin(angle)];
    const side = [-dir[1], dir[0]];
    const to = [dir[0] * CANOPY_RADIUS, yEnd, dir[1] * CANOPY_RADIUS];
    const slots = schedule[day];
    const leaves = slots.map(([start, end, code, room], i) => {
      const t = 0.4 + 0.6 * ((i + 0.5) / slots.length);
      const off = (i % 2 ? 1 : -1) * (0.6 + rand() * 0.2);
      const y = TRUNK_TOP[1] + (yEnd - TRUNK_TOP[1]) * t - 0.5 - rand() * 0.4;
      return {
        id: `${day}-${start}-${code}`.replace(/\s+/g, ''),
        code, day, start, end, room,
        position: [to[0] * t + side[0] * off, y, to[2] * t + side[1] * off],
        color: colorOf(code)
      };
    });
    return { day, from: [...TRUNK_TOP], to, leaves };
  });
  return { branches };
}

// State of each leaf of one day at a Manila time: now, next (first still to come), later, done, or off (another day).
export function classifyDay(leaves, now) {
  const out = new Map();
  let nextFound = false;
  for (const leaf of leaves) {
    if (leaf.day !== now.day) { out.set(leaf.id, 'off'); continue; }
    const start = toMinutes(leaf.start);
    const end = toMinutes(leaf.end);
    if (now.minutes >= end) out.set(leaf.id, 'done');
    else if (now.minutes >= start) out.set(leaf.id, 'now');
    else { out.set(leaf.id, nextFound ? 'later' : 'next'); nextFound = true; }
  }
  return out;
}

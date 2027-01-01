// The descent: scroll progress p (0 at the top of the tree, 1 at the roots) -> camera pose and active section.
export const SECTIONS = [
  { id: 'canopy', from: 0, to: 0.3 },
  { id: 'trunk', from: 0.3, to: 0.62 },
  { id: 'roots', from: 0.62, to: 1 }
];

const clamp01 = n => Math.min(1, Math.max(0, n));
const smooth = t => t * t * (3 - 2 * t);
const lerp = (a, b, t) => a + (b - a) * t;

export function sectionAt(p) {
  const v = clamp01(p);
  return (SECTIONS.find(s => v < s.to) || SECTIONS[SECTIONS.length - 1]).id;
}

const EDGE = 0.04;
// 0 to 1: a section's panel fades in over EDGE at its start and out over EDGE at its end.
export function sectionFade(id, p) {
  const s = SECTIONS.find(x => x.id === id);
  if (!s) return 0;
  const v = clamp01(p);
  const fadeIn = s.from === 0 ? 1 : clamp01((v - s.from) / EDGE);
  const fadeOut = s.to === 1 ? 1 : clamp01((s.to - v) / EDGE);
  return Math.min(fadeIn, fadeOut);
}

// Starting values, tuned by eye from screenshots.
const WAYPOINTS = [
  { p: 0, pos: [0, 22, 34], look: [0, 11, 0] },
  { p: 0.3, pos: [0, 20, 11], look: [0, 10.5, 0] },
  { p: 0.62, pos: [0, 3, 7], look: [0, 4, 0] },
  { p: 1, pos: [0, -5, 9], look: [0, -6, 0] }
];

export function cameraAt(p) {
  const v = clamp01(p);
  let i = WAYPOINTS.findIndex(w => v <= w.p);
  if (i <= 0) i = 1;
  const a = WAYPOINTS[i - 1];
  const b = WAYPOINTS[i];
  const t = smooth(clamp01((v - a.p) / (b.p - a.p)));
  const mix = (x, y) => x.map((n, k) => lerp(n, y[k], t));
  return { pos: mix(a.pos, b.pos), look: mix(a.look, b.look) };
}

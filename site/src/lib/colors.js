// A stable accent color per course, taken from its position in config.js.
import { COURSES } from '../config.js';

const PALETTE = ['#536dfe', '#159570', '#d97706', '#e11d74', '#0ea5c6', '#8b5cf6', '#ef4444', '#65a30d', '#f97316', '#64748b'];

export function courseColor(code) {
  const i = COURSES.findIndex(c => c.code === code);
  return PALETTE[(i < 0 ? 0 : i) % PALETTE.length];
}

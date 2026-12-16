// Accent color: the highlight used by primary buttons, active menu items and headings.
// Saved in this browser (localStorage) and applied by setting CSS variables on <html>.
export const ACCENTS = [
  { name: 'Orange', value: '#f96332' },
  { name: 'Blue', value: '#2ca8ff' },
  { name: 'Green', value: '#18ce0f' },
  { name: 'Teal', value: '#0ea5c6' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Pink', value: '#e11d74' },
  { name: 'Red', value: '#ef4444' },
  { name: 'Amber', value: '#ffb236' }
];
export const DEFAULT_ACCENT = ACCENTS[0].value;
const KEY = 'vault-accent';

const toRgb = hex => {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return null;
  const n = parseInt(m[1], 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const toHex = rgb => `#${rgb.map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`;
const lighten = (rgb, amount) => rgb.map(v => v + (255 - v) * amount);
const luminance = ([r, g, b]) => {
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
};

export function applyAccent(hex) {
  const rgb = toRgb(hex) || toRgb(DEFAULT_ACCENT);
  const light = lighten(rgb, 0.28);
  const s = document.documentElement.style;
  s.setProperty('--orange', toHex(rgb));
  s.setProperty('--orange-2', toHex(light));
  s.setProperty('--accent-rgb', rgb.join(', '));
  s.setProperty('--accent-2-rgb', light.map(Math.round).join(', '));
  s.setProperty('--on-accent', luminance(rgb) > 0.45 ? '#16192a' : '#fff');
}

export function getAccent() {
  try { return toRgb(localStorage.getItem(KEY)) ? localStorage.getItem(KEY) : DEFAULT_ACCENT; } catch (e) { return DEFAULT_ACCENT; }
}

export function saveAccent(hex) {
  try { localStorage.setItem(KEY, hex); } catch (e) { /* storage unavailable */ }
  applyAccent(hex);
}

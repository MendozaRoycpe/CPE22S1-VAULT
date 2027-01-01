// Schedule leaves: one real-text label per class meeting, pinned to its leaf as the camera moves.
import { useEffect, useMemo, useRef } from 'react';
import { TERM_SHORT } from '../../config.js';
import { sectionFade } from '../../lib/descent.js';
import { formatTime } from '../../lib/time.js';
import { classifyDay } from '../../lib/treeLayout.js';
import { useNow } from '../../hooks/useNow.js';

const DAY_SHORT = { Monday: 'Mon', Tuesday: 'Tue', Wednesday: 'Wed', Thursday: 'Thu', Friday: 'Fri', Saturday: 'Sat', Sunday: 'Sun' };

export default function CanopyPanel({ canopy, subscribe }) {
  const now = useNow();
  const wrap = useRef(null);
  const heading = useRef(null);
  const nodes = useRef(new Map());
  const leaves = useMemo(() => canopy.branches.flatMap(b => b.leaves), [canopy]);
  const states = useMemo(() => {
    const all = new Map();
    canopy.branches.forEach(b => classifyDay(b.leaves, now).forEach((v, k) => all.set(k, v)));
    return all;
  }, [canopy, now]);

  useEffect(() => subscribe((handle, p) => {
    const fade = sectionFade('canopy', p) * Math.min(1, Math.max(0, (p - 0.05) / 0.08));
    if (wrap.current) { wrap.current.style.opacity = String(fade); wrap.current.style.visibility = fade > 0.02 ? 'visible' : 'hidden'; }
    if (heading.current) { heading.current.style.opacity = String(fade); heading.current.style.visibility = fade > 0.02 ? 'visible' : 'hidden'; }
    if (fade <= 0.02) return;
    for (const leaf of leaves) {
      const el = nodes.current.get(leaf.id);
      if (!el) continue;
      const pt = handle.project(leaf.position);
      el.style.transform = `translate(${pt.x.toFixed(1)}px, ${pt.y.toFixed(1)}px) translate(-50%, -115%)`;
      el.style.display = pt.visible ? '' : 'none';
    }
  }), [subscribe, leaves]);

  return (
    <>
      <div className="descent-heading" ref={heading}>
        <h2>Class schedule</h2>
        <p>{TERM_SHORT}. Each leaf is one class meeting; the ring shows what is on now or next.</p>
      </div>
      <ul className="canopy-labels" ref={wrap} aria-label="Class schedule">
        {leaves.map(leaf => {
          const state = states.get(leaf.id) || 'off';
          return (
            <li key={leaf.id} tabIndex={0} className={`leaf-label is-${state}`} style={{ '--leaf': leaf.color }}
              ref={el => { if (el) nodes.current.set(leaf.id, el); else nodes.current.delete(leaf.id); }}
              aria-label={`${leaf.code}, ${leaf.day}, ${formatTime(leaf.start)} to ${formatTime(leaf.end)}, room ${leaf.room}${state === 'now' ? ', in class now' : state === 'next' ? ', up next' : ''}`}>
              <strong>{leaf.code}</strong>
              <span>{DAY_SHORT[leaf.day]} {formatTime(leaf.start)}</span>
              <span className="room">Room {leaf.room}</span>
            </li>
          );
        })}
      </ul>
    </>
  );
}

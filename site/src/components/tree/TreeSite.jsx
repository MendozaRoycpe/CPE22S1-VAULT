// The 3D tree: one scroll-driven descent (schedule in the canopy, tasks and notes in the trunk, courses as roots).
import { useCallback, useEffect, useMemo, useRef } from 'react';
import { SCHEDULE, SECTION, TERM } from '../../config.js';
import { courseColor } from '../../lib/colors.js';
import { canopyLayout } from '../../lib/treeLayout.js';
import TreeCanvas from './TreeCanvas.jsx';
import CanopyPanel from './CanopyPanel.jsx';
import TrunkPanel from './TrunkPanel.jsx';
import './tree.css';

// Where the menu links land, as a share of the scroll distance.
const ANCHORS = { schedule: 0.22, planner: 0.44, courses: 0.8 };

export default function TreeSite({ tasks, notes, token, onConnect, onFail }) {
  const root = useRef(null);
  const title = useRef(null);
  const hint = useRef(null);
  const progress = useRef(0);
  const subs = useRef(new Set());
  const layout = useMemo(() => ({ canopy: canopyLayout(SCHEDULE, courseColor) }), []);

  // Scroll position -> progress 0..1 (read in the render loop, so no re-render per scroll event).
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      progress.current = Math.min(1, Math.max(0, -rect.top / travel));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, []);

  // Labels and panels subscribe to the render loop so they move with the camera.
  const subscribe = useCallback(fn => { subs.current.add(fn); return () => subs.current.delete(fn); }, []);
  const onFrame = useCallback((handle, p) => {
    if (title.current) {
      const f = Math.max(0, 1 - p / 0.08);
      title.current.style.opacity = String(f);
      title.current.style.transform = `translateY(${(1 - f) * -24}px)`;
    }
    if (hint.current) hint.current.style.opacity = String(Math.max(0, 1 - p / 0.08));
    subs.current.forEach(fn => fn(handle, p));
  }, []);

  return (
    <section id="top" className="descent" ref={root} aria-label="Academic Vault">
      <div className="descent-stage">
        <TreeCanvas layout={layout} progressRef={progress} onFrame={onFrame} onFail={onFail} />
        <div className="descent-overlay">
          <div className="descent-title" ref={title}>
            <div className="kicker">{SECTION} · {TERM}</div>
            <h1 id="page-title">Academic Vault</h1>
            <p>Scroll down through the tree: classes in the canopy, notes and tasks in the trunk, courses in the roots.</p>
          </div>
          <CanopyPanel canopy={layout.canopy} subscribe={subscribe} />
          <TrunkPanel tasks={tasks} notes={notes} token={token} onConnect={onConnect} subscribe={subscribe} />
          <div className="descent-hint" ref={hint} aria-hidden="true">Scroll ↓</div>
        </div>
      </div>
      {Object.entries(ANCHORS).map(([id, share]) => (
        <span key={id} id={id} className="descent-anchor" style={{ top: `calc(var(--travel) * ${share})` }} />
      ))}
    </section>
  );
}

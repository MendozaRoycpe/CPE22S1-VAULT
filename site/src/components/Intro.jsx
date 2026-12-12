// Full-screen opening scene. The 3D tree stays pinned while you scroll; it grows, turns into the QR code
// for this site (the library's own morph), fades out, and the schedule slides up over it.
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { TERM, SECTION } from '../config.js';
import { siteUrl } from './Share.jsx';

const EveryQRCode = lazy(() => import('@every-qrcode/react').then(m => ({ default: m.EveryQRCode })));

const prefersReduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const hasWebGPU = () => typeof navigator !== 'undefined' && !!navigator.gpu;

export default function Intro() {
  const root = useRef(null);
  const [view, setView] = useState('model');
  const [supported] = useState(() => hasWebGPU() && !prefersReduced());
  const [failed, setFailed] = useState(false);
  const scene = supported && !failed;
  const url = useRef(siteUrl()).current;

  // Writes --intro (0 at the top, 1 when the pinned scene ends) and flips tree <-> QR halfway.
  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const p = Math.min(1, Math.max(0, -rect.top / travel));
      el.style.setProperty('--intro', p.toFixed(4));
      setView(prev => { const next = p > 0.42 ? 'qr' : 'model'; return prev === next ? prev : next; });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section className="intro" ref={root} id="top" aria-label="Welcome">
      <div className="intro-stage">
        <div className="intro-sky" aria-hidden="true"><span className="orb o1" /><span className="orb o2" /><span className="stars" /></div>
        <div className="intro-tree" aria-hidden={scene ? undefined : 'true'}>
          {scene
            ? <Suspense fallback={null}><EveryQRCode url={url} model="tree" initialView={view} interactive={false} onError={() => setFailed(true)} className="intro-canvas" /></Suspense>
            : <div className="intro-fallback"><span /><span /><span /></div>}
        </div>
        <div className="intro-copy">
          <div className="kicker">{SECTION} · {TERM}</div>
          <h1 id="page-title">Academic Vault</h1>
          <p>Your classes, files, tasks and notes in one place. Scroll to see today’s schedule.</p>
          <div className="intro-actions">
            <a className="btn-primary" href="#schedule">View schedule</a>
            <a className="btn-glass" href="#planner">Tasks &amp; notes</a>
          </div>
        </div>
        <a className="scroll-hint" href="#schedule" aria-label="Scroll to the schedule"><span /></a>
        {scene && <div className="intro-qr-caption" aria-hidden="true">Scan to open on your phone</div>}
      </div>
    </section>
  );
}

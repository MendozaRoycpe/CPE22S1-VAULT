// Owns the WebGL canvas: creates the scene (lazy), runs one render loop, keeps it sized, and cleans up after itself.
import { useEffect, useRef } from 'react';
import { createScene } from './scene.js';

// progressRef.current is the scroll progress 0..1. onFrame(handle, p) runs after every render (labels follow the camera).
export default function TreeCanvas({ layout, progressRef, accent, onFrame, onHandle, onFail }) {
  const host = useRef(null);
  const latest = useRef({ onFrame, onHandle, onFail });
  latest.current = { onFrame, onHandle, onFail };

  useEffect(() => {
    let cancelled = false;
    let handle = null;
    let frame = 0;
    let observer = null;
    // Each effect run owns a fresh canvas: a disposed renderer force-loses its context, and a canvas
    // can only ever have one context, so sharing one across StrictMode's mount/unmount/mount would break the second mount.
    const canvas = document.createElement('canvas');
    canvas.className = 'descent-canvas';
    host.current.appendChild(canvas);

    const loop = () => {
      frame = requestAnimationFrame(loop);
      if (document.hidden || !handle) return;
      const p = progressRef.current;
      handle.render(p);
      if (latest.current.onFrame) latest.current.onFrame(handle, p);
    };

    createScene(canvas, layout, { accent }).then(h => {
      if (cancelled) { h.dispose(); return; }
      handle = h;
      const fit = () => { const r = canvas.getBoundingClientRect(); h.resize(r.width, r.height); };
      fit();
      observer = new ResizeObserver(fit);
      observer.observe(canvas);
      if (latest.current.onHandle) latest.current.onHandle(h);
      loop();
    }).catch(err => { if (!cancelled && latest.current.onFail) latest.current.onFail(err); });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      if (handle) handle.dispose();
      canvas.remove();
    };
  }, [layout, progressRef]);

  return <div ref={host} className="descent-canvas-host" aria-hidden="true" />;
}

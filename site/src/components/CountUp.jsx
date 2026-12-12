import { useEffect, useRef, useState } from 'react';

const reduced = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Counts from 0 up to `value` once, easing out. Shows `fallback` while the value is not a number yet.
export default function CountUp({ value, fallback = '…', duration = 900 }) {
  const [shown, setShown] = useState(0);
  const done = useRef(false);

  useEffect(() => {
    if (typeof value !== 'number') return undefined;
    if (done.current || reduced()) { setShown(value); return undefined; }
    done.current = true;
    let frame;
    const start = performance.now();
    const tick = t => {
      const k = Math.min(1, (t - start) / duration);
      setShown(Math.round(value * (1 - Math.pow(1 - k, 3))));
      if (k < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [value, duration]);

  return typeof value === 'number' ? shown.toLocaleString() : fallback;
}

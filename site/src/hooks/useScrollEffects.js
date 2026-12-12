// One passive scroll listener drives every scroll effect:
//   --progress  (0..1)  page progress, used by the top progress bar
//   --scroll-y  (px)    used for the parallax background shapes
// and two booleans for the sticky top bar shadow and the back-to-top button.
import { useEffect, useState } from 'react';

export function useScrollEffects() {
  const [flags, setFlags] = useState({ stuck: false, showTop: false });

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY || 0;
      const max = Math.max(1, root.scrollHeight - window.innerHeight);
      root.style.setProperty('--progress', String(Math.min(1, y / max)));
      root.style.setProperty('--scroll-y', String(Math.round(y)));
      const next = { stuck: y > 8, showTop: y > 700 };
      setFlags(prev => (prev.stuck === next.stuck && prev.showTop === next.showTop ? prev : next));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return flags;
}

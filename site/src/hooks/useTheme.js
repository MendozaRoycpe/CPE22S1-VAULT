// Light/dark theme. The initial value is set by the inline script in index.html.
import { useCallback, useState } from 'react';

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.getAttribute('data-theme') === 'dark');
  const toggle = useCallback(() => {
    setDark(prev => {
      const next = !prev;
      if (next) document.documentElement.setAttribute('data-theme', 'dark');
      else document.documentElement.removeAttribute('data-theme');
      try { localStorage.setItem('vault-theme', next ? 'dark' : 'light'); } catch (e) { /* storage unavailable */ }
      return next;
    });
  }, []);
  return [dark, toggle];
}

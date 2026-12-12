// Re-reads Philippine time on an interval so the schedule stays current without a reload.
import { useEffect, useState } from 'react';
import { manilaNow } from '../lib/time.js';

export function useNow(intervalMs = 15000) {
  const [now, setNow] = useState(() => manilaNow());
  useEffect(() => {
    const timer = setInterval(() => setNow(manilaNow()), intervalMs);
    return () => clearInterval(timer);
  }, [intervalMs]);
  return now;
}

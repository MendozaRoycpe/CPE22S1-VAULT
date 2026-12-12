// A list (tasks or notes) that lives in the browser and is kept in step with a Markdown file on GitHub.
//   - edits are saved locally at once, then pushed to GitHub about 1.5 s later (when a token is connected)
//   - GitHub is read on load, on window focus, and every minute, so edits made on GitHub or in Obsidian appear here
//   - merges use the last synced copy as the base (see merge3 in lib/planner.js), so nothing is overwritten blindly
import { useCallback, useEffect, useRef, useState } from 'react';
import { KINDS, merge3 } from '../lib/planner.js';
import { ConflictError, getFile, putFile, AuthError } from '../lib/github.js';

const readStore = key => {
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch (e) { return {}; }
};

export function useSyncedList(kind, token) {
  const cfg = KINDS[kind];
  const saved = useRef(readStore(cfg.storage));
  const [items, setItems] = useState(saved.current.items || []);
  const [status, setStatus] = useState({ state: 'idle', message: 'Not synced yet', at: '' });
  const live = useRef({ items: saved.current.items || [], base: saved.current.base || [], dirty: !!saved.current.dirty, busy: false, again: false, timer: 0, token });
  live.current.token = token;

  const persist = () => {
    const { items: i, base, dirty } = live.current;
    try { localStorage.setItem(cfg.storage, JSON.stringify({ items: i, base, dirty })); } catch (e) { /* storage unavailable */ }
  };
  const clock = () => new Date().toLocaleTimeString('en-PH', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Manila' });

  const sync = useCallback(async ({ pushOnly = false } = {}) => {
    const s = live.current;
    if (s.busy) { s.again = true; return; }
    s.busy = true;
    setStatus(st => ({ ...st, state: 'syncing', message: 'Syncing…' }));
    try {
      for (let attempt = 0; attempt < 3; attempt++) {
        const remote = await getFile(cfg.path, s.token);
        const remoteItems = remote ? cfg.parse(remote.text) : [];
        const merged = merge3(s.base, s.items, remoteItems);
        s.items = merged;
        setItems(merged);
        const text = cfg.serialize(merged);
        // Write only when something really changed (or a line still lacks its ^id); visiting must not create commits.
        const sameList = JSON.stringify(merged) === JSON.stringify(remoteItems);
        const lacksId = remote ? merged.some(x => !remote.text.includes(`^${x.id}`)) : false;
        const needsPush = remote ? (!sameList || lacksId) : merged.length > 0;
        if (!needsPush || !s.token) {
          s.base = remoteItems;
          s.dirty = !s.token && needsPush;
          if (s.dirty) setStatus({ state: 'local', message: 'Saved in this browser only. Connect GitHub to sync.', at: clock() });
          else setStatus({ state: 'ok', message: 'Up to date with GitHub', at: clock() });
          break;
        }
        try {
          await putFile(cfg.path, text, remote && remote.sha, `Planner: update ${cfg.label} (from dashboard)`, s.token);
          s.base = merged;
          s.dirty = false;
          setStatus({ state: 'ok', message: 'Saved to GitHub', at: clock() });
          break;
        } catch (error) {
          if (!(error instanceof ConflictError) || attempt === 2) throw error;
        }
      }
    } catch (error) {
      setStatus({ state: error instanceof AuthError ? 'auth' : 'error', message: error.message || 'Sync failed', at: clock() });
    } finally {
      s.busy = false;
      persist();
      if (s.again) { s.again = false; sync(); }
    }
  }, [cfg]);

  const schedule = useCallback(() => {
    clearTimeout(live.current.timer);
    live.current.timer = setTimeout(() => sync(), 1500);
  }, [sync]);

  const mutate = useCallback(fn => {
    const next = fn(live.current.items);
    live.current.items = next;
    live.current.dirty = true;
    setItems(next);
    persist();
    schedule();
  }, [schedule]);

  // First read, window focus, and a one-minute refresh.
  useEffect(() => {
    sync();
    const onFocus = () => sync();
    window.addEventListener('focus', onFocus);
    const timer = setInterval(() => { if (document.visibilityState === 'visible') sync(); }, 60000);
    return () => { window.removeEventListener('focus', onFocus); clearInterval(timer); clearTimeout(live.current.timer); };
  }, [sync, token]);

  return {
    items,
    status,
    sync,
    add: item => mutate(list => [...list, item]),
    update: (id, patch) => mutate(list => list.map(x => (x.id === id ? { ...x, ...patch } : x))),
    remove: id => mutate(list => list.filter(x => x.id !== id))
  };
}

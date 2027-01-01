// The trunk: the same Tasks and Notes panels as the flat page, in a scrollable glass column that fades with the descent.
import { useEffect, useRef } from 'react';
import { sectionFade } from '../../lib/descent.js';
import { syncSummary } from '../../lib/planner.js';
import { Notes, STATE_LABEL, Tasks } from '../Planner.jsx';

export default function TrunkPanel({ tasks, notes, token, onConnect, subscribe }) {
  const root = useRef(null);
  const worst = syncSummary(tasks.status, notes.status, token);

  // Follow the descent: visible and usable only while the trunk is in view.
  useEffect(() => subscribe((handle, p) => {
    const el = root.current;
    if (!el) return;
    const fade = sectionFade('trunk', p);
    el.style.opacity = String(fade);
    el.style.visibility = fade > 0.02 ? 'visible' : 'hidden';
    el.style.pointerEvents = fade > 0.5 ? 'auto' : 'none';
    const inert = fade <= 0.5;
    if (el.inert !== inert) el.inert = inert;
  }), [subscribe]);

  return (
    <section className="trunk-panel" ref={root} aria-labelledby="trunk-title" inert>
      <header className="trunk-head">
        <h2 id="trunk-title">Notes and tasks</h2>
        <div className="sync-box">
          <span className={`sync-pill is-${worst.state}`} title={worst.message}><span className="dot" aria-hidden="true" />{STATE_LABEL[worst.state]}{worst.at ? ` · ${worst.at}` : ''}</span>
          <button type="button" className="btn-ghost" onClick={onConnect}>{token ? 'GitHub connected' : 'Connect GitHub'}</button>
          <button type="button" className="btn-ghost" onClick={() => { tasks.sync(); notes.sync(); }}>Sync now</button>
        </div>
      </header>
      {worst.state !== 'ok' && worst.state !== 'syncing' && <p className="sync-message" role="status">{worst.message}</p>}
      <div className="trunk-scroll" tabIndex={0} aria-label="Tasks and notes, scrollable">
        <Tasks list={tasks} />
        <Notes list={notes} />
      </div>
    </section>
  );
}

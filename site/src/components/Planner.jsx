// Tasks and notes, saved in the browser and synced with Planner/Tasks.md and Planner/Notes.md on GitHub.
import { useEffect, useMemo, useState } from 'react';
import { COURSES } from '../config.js';
import { courseColor } from '../lib/colors.js';
import { makeId, stamp, todayManila } from '../lib/planner.js';
import { useSyncedList } from '../hooks/useSyncedList.js';
import Reveal from './Reveal.jsx';
import { CloseIcon } from './Icons.jsx';

const CourseSelect = ({ value, onChange, label }) => (
  <select className="filter-select" value={value} onChange={e => onChange(e.target.value)} aria-label={label}>
    <option value="">General</option>
    {COURSES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
  </select>
);

const Chip = ({ course }) => (
  <span className="chip" style={{ '--accent': course ? courseColor(course) : '#8b95b0' }}>{course || 'General'}</span>
);

function dueInfo(due, done) {
  if (!due) return null;
  const today = todayManila();
  const diff = Math.round((Date.parse(due) - Date.parse(today)) / 86400000);
  if (done) return { label: due, tone: '' };
  if (diff < 0) return { label: `Overdue · ${due}`, tone: 'late' };
  if (diff === 0) return { label: 'Due today', tone: 'soon' };
  if (diff === 1) return { label: 'Due tomorrow', tone: 'soon' };
  if (diff <= 7) return { label: `In ${diff} days · ${due}`, tone: 'soon' };
  return { label: due, tone: '' };
}

function Tasks({ list }) {
  const { items, add, update, remove } = list;
  const [text, setText] = useState('');
  const [course, setCourse] = useState('');
  const [due, setDue] = useState('');
  const [filter, setFilter] = useState('open');

  const submit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    add({ id: makeId('t'), done: false, course, text: text.trim(), due, doneDate: '' });
    setText(''); setDue('');
  };
  const shown = useMemo(() => {
    const open = items.filter(t => !t.done).sort((a, b) => (a.due || '9999').localeCompare(b.due || '9999'));
    const done = items.filter(t => t.done);
    return filter === 'open' ? open : filter === 'done' ? done : [...open, ...done];
  }, [items, filter]);
  const openCount = items.filter(t => !t.done).length;

  return (
    <div className="panel planner-panel">
      <div className="planner-head">
        <h3>Tasks <span className="count-badge">{openCount} open</span></h3>
        <div className="seg" role="tablist" aria-label="Filter tasks">
          {['open', 'done', 'all'].map(f => (
            <button key={f} type="button" role="tab" aria-selected={filter === f} className={filter === f ? 'is-on' : ''} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>
      <form className="task-form" onSubmit={submit}>
        <input type="text" className="field" value={text} onChange={e => setText(e.target.value)} placeholder="Add an assignment or task…" aria-label="New task" maxLength={200} />
        <CourseSelect value={course} onChange={setCourse} label="Course" />
        <input type="date" className="field" value={due} onChange={e => setDue(e.target.value)} aria-label="Due date" />
        <button className="btn-primary" type="submit">Add</button>
      </form>
      <ul className="task-list">
        {!shown.length && <li className="file-empty">{items.length ? 'Nothing here.' : 'No tasks yet. Add your first assignment above.'}</li>}
        {shown.map(t => {
          const d = dueInfo(t.due, t.done);
          return (
            <li key={t.id} className={`task${t.done ? ' is-done' : ''}`}>
              <label className="check">
                <input type="checkbox" checked={t.done} onChange={e => update(t.id, { done: e.target.checked, doneDate: e.target.checked ? todayManila() : '' })} />
                <span aria-hidden="true" />
                <span className="sr-only">Mark done</span>
              </label>
              <div className="task-body">
                <span className="task-text">{t.text}</span>
                <span className="task-meta"><Chip course={t.course} />{d && <span className={`due ${d.tone}`}>{d.label}</span>}</span>
              </div>
              <button type="button" className="icon-x" aria-label={`Delete task ${t.text}`} onClick={() => remove(t.id)}><CloseIcon size={14} /></button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Notes({ list }) {
  const { items, add, update, remove } = list;
  const [text, setText] = useState('');
  const [course, setCourse] = useState('');
  const [editing, setEditing] = useState(null);
  const [draft, setDraft] = useState('');

  const submit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    add({ id: makeId('n'), created: stamp(), course, text: text.trim() });
    setText('');
  };
  const sorted = useMemo(() => [...items].sort((a, b) => b.created.localeCompare(a.created)), [items]);

  return (
    <div className="panel planner-panel">
      <div className="planner-head"><h3>Notes <span className="count-badge">{items.length}</span></h3></div>
      <form className="note-form" onSubmit={submit}>
        <textarea className="field" rows={3} value={text} onChange={e => setText(e.target.value)} placeholder="Write a note, reminder, or idea…" aria-label="New note" maxLength={4000} />
        <div className="note-form-row"><CourseSelect value={course} onChange={setCourse} label="Course" /><button className="btn-primary" type="submit">Add note</button></div>
      </form>
      <ul className="note-list">
        {!sorted.length && <li className="file-empty">No notes yet.</li>}
        {sorted.map(n => (
          <li key={n.id} className="note">
            <div className="note-meta"><Chip course={n.course} /><time>{n.created}</time></div>
            {editing === n.id ? (
              <>
                <textarea className="field" rows={3} value={draft} onChange={e => setDraft(e.target.value)} aria-label="Edit note" />
                <div className="note-actions">
                  <button type="button" className="small-link is-primary" onClick={() => { if (draft.trim()) update(n.id, { text: draft.trim() }); setEditing(null); }}>Save</button>
                  <button type="button" className="small-link" onClick={() => setEditing(null)}>Cancel</button>
                </div>
              </>
            ) : (
              <>
                <p className="note-text">{n.text}</p>
                <div className="note-actions">
                  <button type="button" className="small-link" onClick={() => { setEditing(n.id); setDraft(n.text); }}>Edit</button>
                  <button type="button" className="small-link" onClick={() => remove(n.id)}>Delete</button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const STATE_LABEL = { ok: 'Synced', syncing: 'Syncing…', local: 'Local only', auth: 'Needs token', error: 'Sync issue', idle: 'Starting…' };

export default function Planner({ token, onConnect, onOpenCount }) {
  const tasks = useSyncedList('tasks', token);
  const notes = useSyncedList('notes', token);
  const worst = [tasks.status, notes.status].find(s => ['auth', 'error'].includes(s.state))
    || [tasks.status, notes.status].find(s => s.state === 'syncing')
    || (token ? tasks.status : { state: 'local', message: 'Saved in this browser only. Connect GitHub to sync.' });

  // Tell the sidebar how many tasks are open.
  const open = tasks.items.filter(t => !t.done).length;
  useEffect(() => { onOpenCount(open); }, [open, onOpenCount]);

  return (
    <section id="planner" aria-labelledby="planner-title">
      <Reveal className="section-head">
        <div>
          <div className="kicker">Planner</div>
          <h2 id="planner-title">Tasks and notes</h2>
          <p>Add assignments and notes here. With GitHub connected, they are saved to <code>Planner/</code> in the vault and changes made on GitHub or in Obsidian show up here.</p>
        </div>
        <div className="sync-box">
          <span className={`sync-pill is-${worst.state}`} title={worst.message}><span className="dot" aria-hidden="true" />{STATE_LABEL[worst.state]}{worst.at ? ` · ${worst.at}` : ''}</span>
          <button type="button" className="btn-ghost" onClick={onConnect}>{token ? 'GitHub connected' : 'Connect GitHub'}</button>
          <button type="button" className="btn-ghost" onClick={() => { tasks.sync(); notes.sync(); }}>Sync now</button>
        </div>
      </Reveal>
      {worst.state !== 'ok' && worst.state !== 'syncing' && <p className="sync-message" role="status">{worst.message}</p>}
      <div className="planner-grid">
        <Reveal><Tasks list={tasks} /></Reveal>
        <Reveal index={1}><Notes list={notes} /></Reveal>
      </div>
    </section>
  );
}

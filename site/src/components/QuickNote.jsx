// Floating "add a note" button on the side of the page. Shares the notes list with the Notes section.
import { useEffect, useRef, useState } from 'react';
import { COURSES } from '../config.js';
import { makeId, stamp } from '../lib/planner.js';
import { PencilIcon, CloseIcon } from './Icons.jsx';

export default function QuickNote({ notes }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const [course, setCourse] = useState('');
  const [saved, setSaved] = useState(false);
  const area = useRef(null);
  useEffect(() => { if (open) area.current?.focus(); }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', esc);
    return () => document.removeEventListener('keydown', esc);
  }, [open]);

  const submit = e => {
    e.preventDefault();
    if (!text.trim()) return;
    notes.add({ id: makeId('n'), created: stamp(), course, text: text.trim() });
    setText(''); setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  };
  const goToNotes = () => {
    setOpen(false);
    document.getElementById('planner')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={`quick-note${open ? ' is-open' : ''}`}>
      {open && (
        <form className="quick-pop" onSubmit={submit} aria-label="Quick note">
          <div className="quick-head"><strong>Quick note</strong>{saved && <span className="quick-saved" role="status">Saved</span>}</div>
          <textarea className="field" rows={4} ref={area} value={text} onChange={e => setText(e.target.value)} placeholder="Write a note…" aria-label="Note text" maxLength={4000}
            onKeyDown={e => { if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') submit(e); }} />
          <div className="quick-row">
            <select className="filter-select" value={course} onChange={e => setCourse(e.target.value)} aria-label="Course">
              <option value="">General</option>
              {COURSES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
            </select>
            <button className="btn-primary" type="submit">Add</button>
          </div>
          <button type="button" className="quick-go" onClick={goToNotes}>Go to notes ↓</button>
        </form>
      )}
      <button type="button" className="quick-fab" aria-label={open ? 'Close quick note' : 'Add a quick note'} aria-expanded={open} onClick={() => setOpen(o => !o)}>
        {open ? <CloseIcon size={20} /> : <PencilIcon size={20} />}
      </button>
    </div>
  );
}

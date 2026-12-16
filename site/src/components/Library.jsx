// The course library: a filing-cabinet drawer (folders that hold courses, or courses that hold folders)
// and the reader that opens a course inside the site. The animation is plain CSS (see site.css).
import { useEffect, useMemo, useRef, useState } from 'react';
import { HEADS, buildLibrary } from '../lib/structure.js';
import { courseColor } from '../lib/colors.js';
import { formatBytes } from '../lib/vault.js';
import { COURSES } from '../config.js';
import FilePreview from './FilePreview.jsx';
import { ArrowLeftIcon, ChevronDownIcon, CloseIcon, FileIcon, FolderIcon } from './Icons.jsx';

const fileLabel = f => f.path.split('/').pop();

function FolderRow({ index, color, title, sub, badge, open, onToggle, children }) {
  return (
    <li className={`drawer-folder${open ? ' is-open' : ''}`} style={{ '--i': index, '--tab': color }}>
      <button type="button" className="folder-tab" aria-expanded={open} onClick={onToggle}>
        <span className="folder-ico" aria-hidden="true"><FolderIcon size={18} /></span>
        <span className="folder-text"><strong>{title}</strong><span>{sub}</span></span>
        <span className="folder-badge">{badge}</span>
        <ChevronDownIcon className="folder-chev" size={16} />
      </button>
      <div className="folder-body"><div className="folder-inner">{children}</div></div>
    </li>
  );
}

function Cabinet({ lib, mode, onOpen }) {
  const [openKey, setOpenKey] = useState(null);
  useEffect(() => setOpenKey(null), [mode]);
  const toggle = key => setOpenKey(k => (k === key ? null : key));

  if (mode === 'folder') {
    return (
      <ul className="cabinet" key="folder">
        {HEADS.map((head, i) => {
          const withFiles = COURSES.filter(c => lib[c.code].heads[head.key].count > 0).length;
          return (
            <FolderRow key={head.key} index={i} color={head.color} title={head.name} sub={head.blurb}
              badge={`${withFiles}/${COURSES.length} courses`} open={openKey === head.key} onToggle={() => toggle(head.key)}>
              <ul className="folder-list">
                {COURSES.map(c => {
                  const n = lib[c.code].heads[head.key].count;
                  return (
                    <li key={c.code}>
                      <button type="button" className={`lib-row${n ? '' : ' is-empty'}`} onClick={() => onOpen(c.code, head.key)}>
                        <FileIcon size={16} />
                        <span className="lib-name"><strong style={{ color: courseColor(c.code) }}>{c.code}</strong> {c.title}</span>
                        <span className="lib-count">{n ? `${n} file${n === 1 ? '' : 's'}` : 'Empty'}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </FolderRow>
          );
        })}
      </ul>
    );
  }
  return (
    <ul className="cabinet" key="course">
      {COURSES.map((c, i) => (
        <FolderRow key={c.code} index={i} color={courseColor(c.code)} title={c.code} sub={c.title}
          badge={`${lib[c.code].total} files`} open={openKey === c.code} onToggle={() => toggle(c.code)}>
          <ul className="folder-list">
            {HEADS.map(head => {
              const n = lib[c.code].heads[head.key].count;
              return (
                <li key={head.key}>
                  <button type="button" className={`lib-row${n ? '' : ' is-empty'}`} onClick={() => onOpen(c.code, head.key)}>
                    <FolderIcon size={16} />
                    <span className="lib-name">{head.name}</span>
                    <span className="lib-count">{n ? `${n} file${n === 1 ? '' : 's'}` : 'Empty'}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </FolderRow>
      ))}
    </ul>
  );
}

function Reader({ entry, head, setHead, file, setFile }) {
  const { course, heads } = entry;
  const current = heads[head];
  const headMeta = HEADS.find(h => h.key === head);
  return (
    <div className="reader" data-file={file ? '1' : '0'}>
      <div className="reader-course" style={{ '--tab': courseColor(course.code) }}>
        <strong>{course.code}</strong> <span>{course.title}</span>
        <small>{course.who} · {course.when}</small>
      </div>
      <nav className="reader-rail" aria-label={`${course.code} folders`}>
        {HEADS.map(h => (
          <button key={h.key} type="button" className={`rail-item${h.key === head ? ' is-on' : ''}`} style={{ '--tab': h.color }}
            onClick={() => { setHead(h.key); setFile(null); }}>
            <span className="rail-dot" aria-hidden="true" />
            <span className="rail-name">{h.name}</span>
            <span className="rail-count">{heads[h.key].count}</span>
          </button>
        ))}
      </nav>
      <div className="reader-list" key={`${course.code}-${head}`}>
        <h3>{headMeta.name}</h3>
        {!current.count && <p className="preview-note">Nothing here yet. {headMeta.blurb}.</p>}
        {current.groups.map(g => (
          <div key={g.label || 'all'} className="reader-group">
            {g.label && <div className="group-label">{g.label}</div>}
            <ul>
              {g.files.map((f, i) => (
                <li key={f.path} style={{ '--i': i }}>
                  <button type="button" className={`lib-row${file?.path === f.path ? ' is-on' : ''}`} onClick={() => setFile(f)}>
                    <FileIcon size={16} />
                    <span className="lib-name">{fileLabel(f)}</span>
                    <span className="lib-count">{formatBytes(f.size)}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="reader-view">
        {file
          ? <><button type="button" className="btn-ghost reader-back" onClick={() => setFile(null)}><ArrowLeftIcon size={14} /> Files</button><FilePreview file={file} /></>
          : <div className="reader-empty"><FileIcon size={34} /><p>Select a file to read it here.</p></div>}
      </div>
    </div>
  );
}

// state: { course: code|null, head: key, file: file|null }
export default function Library({ files, ready, state, setState, onClose }) {
  const lib = useMemo(() => buildLibrary(files), [files]);
  const [mode, setMode] = useState('folder');
  const panel = useRef(null);
  useEffect(() => { panel.current?.focus(); }, []);
  const entry = state.course ? lib[state.course] : null;

  return (
    <div className="library" role="dialog" aria-modal="false" aria-label="Course library" tabIndex={-1} ref={panel}>
      <div className="library-head">
        {entry
          ? <button type="button" className="btn-ghost" onClick={() => setState(s => ({ ...s, course: null, file: null }))}><ArrowLeftIcon size={14} /> Cabinet</button>
          : <div className="library-title"><div className="kicker">Library</div><h2>Courses</h2></div>}
        {!entry && (
          <div className="seg" role="tablist" aria-label="Group by">
            <button type="button" role="tab" aria-selected={mode === 'folder'} className={mode === 'folder' ? 'is-on' : ''} onClick={() => setMode('folder')}>By folder</button>
            <button type="button" role="tab" aria-selected={mode === 'course'} className={mode === 'course' ? 'is-on' : ''} onClick={() => setMode('course')}>By course</button>
          </div>
        )}
        <button type="button" className="btn-ghost btn-icon" aria-label="Close library" onClick={onClose}><CloseIcon size={16} /></button>
      </div>
      <div className="library-body">
        {!ready && <p className="preview-note">Loading the file list…</p>}
        {ready && !entry && <Cabinet lib={lib} mode={mode} onOpen={(course, head) => setState({ course, head, file: null })} />}
        {ready && entry && (
          <Reader entry={entry} head={state.head} file={state.file}
            setHead={head => setState(s => ({ ...s, head }))} setFile={file => setState(s => ({ ...s, file }))} />
        )}
      </div>
    </div>
  );
}

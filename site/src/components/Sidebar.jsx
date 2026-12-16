import { TERM, COURSES } from '../config.js';
import { courseColor } from '../lib/colors.js';
import { GridIcon, CalendarIcon, FolderIcon, FileIcon, HomeIcon, PencilIcon, ChevronLeftIcon } from './Icons.jsx';
import SettingsMenu from './SettingsMenu.jsx';

export const SECTIONS = [
  { id: 'top', label: 'Home', Icon: HomeIcon },
  { id: 'schedule', label: 'Class schedule', Icon: CalendarIcon },
  { id: 'planner', label: 'Notes & tasks', Icon: PencilIcon }
];

export default function Sidebar({ open, hidden, active, openTasks, libraryOpen, activeCourse, onNavigate, onHide, onLibrary, onCourse, settings }) {
  const tab = hidden ? -1 : 0;
  return (
    <aside className={`sidebar${open ? ' open' : ''}${hidden ? ' is-hidden' : ''}`} id="sidebar" aria-label="Main navigation" aria-hidden={hidden ? 'true' : undefined}>
      <div className="brand-row">
        <a className="brand" href="#top" aria-label="Academic Vault home" onClick={onNavigate}>
          <span className="brand-mark" aria-hidden="true">V</span>
          <span>
            <span className="brand-name">Academic Vault</span>
            <span className="brand-sub">CPE22S1 · Student workspace</span>
          </span>
        </a>
        <button type="button" className="side-hide" aria-label="Hide menu" title="Hide menu" onClick={onHide} tabIndex={tab}>
          <ChevronLeftIcon size={16} />
        </button>
      </div>

      <div className="side-scroll">
        <div className="nav-label">Page</div>
        <nav className="nav" aria-label="Sections">
          {SECTIONS.map(({ id, label, Icon }) => (
            <a key={id} href={`#${id}`} className={!libraryOpen && active === id ? 'active' : ''} onClick={onNavigate} tabIndex={tab}>
              <Icon className="nav-icon" />
              <span>{label}</span>
              {id === 'planner' && openTasks > 0 && <span className="nav-badge" aria-label={`${openTasks} open tasks`}>{openTasks}</span>}
            </a>
          ))}
        </nav>

        <div className="nav-label">Courses</div>
        <nav className="nav" aria-label="Courses">
          <button type="button" className={`nav-btn${libraryOpen && !activeCourse ? ' active' : ''}`} onClick={onLibrary} tabIndex={tab}>
            <GridIcon className="nav-icon" /><span>File cabinet</span>
          </button>
          {COURSES.map(c => (
            <button key={c.code} type="button" className={`nav-btn nav-course${activeCourse === c.code ? ' active' : ''}`} onClick={() => onCourse(c.code)} tabIndex={tab}
              style={{ '--tab': courseColor(c.code) }} title={`${c.code} · ${c.title}`}>
              <FileIcon className="nav-icon" /><span>{c.code}</span><small>{c.title}</small>
            </button>
          ))}
        </nav>
      </div>

      <div className="side-bottom">
        <div className="semester-box">
          <strong>Current collection</strong>
          <span>{TERM}</span>
        </div>
        <SettingsMenu hidden={hidden} {...settings} />
      </div>
    </aside>
  );
}

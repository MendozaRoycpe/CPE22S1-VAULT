import { REPO_URL, BRANCH, TERM } from '../config.js';
import { QrIcon, GridIcon, CalendarIcon, FolderIcon, LayersIcon, DocIcon, HomeIcon, TaskIcon, ChevronLeftIcon, LinkIcon } from './Icons.jsx';

export const SECTIONS = [
  { id: 'top', label: 'Home', Icon: HomeIcon },
  { id: 'schedule', label: 'Class schedule', Icon: CalendarIcon },
  { id: 'planner', label: 'Tasks & notes', Icon: TaskIcon },
  { id: 'courses', label: 'All courses', Icon: GridIcon },
  { id: 'file-directory', label: 'File directory', Icon: FolderIcon },
  { id: 'share', label: 'Open on phone (QR)', Icon: QrIcon },
  { id: 'local-models', label: 'Local model guide', Icon: LayersIcon }
];

// Repository and tool shortcuts (formerly the "Quick access" panel).
export const SHORTCUTS = [
  { label: 'Browse repository root', href: REPO_URL, Icon: FolderIcon },
  { label: 'Recent commits & updates', href: `${REPO_URL}/commits/${BRANCH}`, Icon: LinkIcon },
  { label: 'Read the vault guide', href: `${REPO_URL}/blob/${BRANCH}/README.md`, Icon: DocIcon },
  { label: 'Get Obsidian', href: 'https://obsidian.md/', Icon: LinkIcon }
];

export default function Sidebar({ open, hidden, active, openTasks, onNavigate, onHide }) {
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
        <button type="button" className="side-hide" aria-label="Hide menu" title="Hide menu" onClick={onHide} tabIndex={hidden ? -1 : 0}>
          <ChevronLeftIcon size={16} />
        </button>
      </div>

      <div className="nav-label">Workspace</div>
      <nav className="nav" aria-label="Sections">
        {SECTIONS.map(({ id, label, Icon }) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={onNavigate} tabIndex={hidden ? -1 : 0}>
            <Icon className="nav-icon" />
            <span>{label}</span>
            {id === 'planner' && openTasks > 0 && <span className="nav-badge" aria-label={`${openTasks} open tasks`}>{openTasks}</span>}
          </a>
        ))}
      </nav>

      <div className="nav-label">Shortcuts</div>
      <nav className="nav" aria-label="Shortcuts">
        {SHORTCUTS.map(({ label, href, Icon }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer" tabIndex={hidden ? -1 : 0}>
            <Icon className="nav-icon" />
            <span>{label}</span>
            <span className="nav-ext" aria-hidden="true">↗</span>
          </a>
        ))}
      </nav>

      <div className="side-bottom">
        <div className="semester-box">
          <strong>Current collection</strong>
          <span>{TERM}</span>
        </div>
        <div className="side-foot">Personal study archive · Synced with public GitHub repository</div>
      </div>
    </aside>
  );
}

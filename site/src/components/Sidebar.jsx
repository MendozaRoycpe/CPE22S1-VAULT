import { REPO_URL, BRANCH, TERM } from '../config.js';
import { HomeIcon, GridIcon, CalendarIcon, FolderIcon, LayersIcon, DocIcon } from './Icons.jsx';

export const SECTIONS = [
  { id: 'dashboard', label: 'Dashboard', Icon: HomeIcon },
  { id: 'courses', label: 'All courses', Icon: GridIcon },
  { id: 'schedule', label: 'Class schedule', Icon: CalendarIcon },
  { id: 'file-directory', label: 'File directory', Icon: FolderIcon },
  { id: 'local-models', label: 'Local model guide', Icon: LayersIcon }
];

export default function Sidebar({ open, active, onNavigate }) {
  return (
    <aside className={`sidebar${open ? ' open' : ''}`} id="sidebar" aria-label="Main navigation">
      <a className="brand" href="#dashboard" aria-label="Academic Vault home" onClick={onNavigate}>
        <span className="brand-mark" aria-hidden="true">V</span>
        <span>
          <span className="brand-name">Academic Vault</span>
          <span className="brand-sub">CPE22S1 · Student workspace</span>
        </span>
      </a>
      <div className="nav-label">Workspace</div>
      <nav className="nav">
        {SECTIONS.map(({ id, label, Icon }) => (
          <a key={id} href={`#${id}`} className={active === id ? 'active' : ''} onClick={onNavigate}>
            <Icon className="nav-icon" />
            {label}
          </a>
        ))}
        <a href={`${REPO_URL}/blob/${BRANCH}/README.md`} target="_blank" rel="noopener noreferrer">
          <DocIcon className="nav-icon" />
          Vault README ↗
        </a>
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

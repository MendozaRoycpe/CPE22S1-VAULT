import { REPO_URL, BRANCH } from '../config.js';
import { MenuIcon } from './Icons.jsx';

export default function Topbar({ stuck, crumb, sidebarHidden, menuOpen, onMenu }) {
  return (
    <header className={`topbar${stuck ? ' is-stuck' : ''}`}>
      <div className="topbar-left">
        <button className="btn-ghost btn-icon menu-button" type="button"
          aria-label={sidebarHidden ? 'Show menu' : 'Hide menu'} title={sidebarHidden ? 'Show menu' : 'Hide menu'}
          aria-expanded={sidebarHidden ? false : true} aria-controls="sidebar" data-open={menuOpen ? 'true' : 'false'} onClick={onMenu}>
          <MenuIcon size={18} />
        </button>
        <div className="crumb">Workspace <span aria-hidden="true">/</span> <strong>{crumb}</strong></div>
      </div>
      <div className="top-actions">
        <a className="btn-ghost" href={`${REPO_URL}/blob/${BRANCH}/README.md`} target="_blank" rel="noopener noreferrer">
          <span>README</span><span aria-hidden="true">↗</span>
        </a>
        <a className="btn-ghost" href={REPO_URL} target="_blank" rel="noopener noreferrer">
          <span>GitHub</span><span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  );
}

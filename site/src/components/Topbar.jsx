import { REPO_URL, BRANCH } from '../config.js';
import { MenuIcon, SunIcon, MoonIcon } from './Icons.jsx';

export default function Topbar({ stuck, crumb, dark, onToggleTheme, menuOpen, onMenu }) {
  return (
    <header className={`topbar${stuck ? ' is-stuck' : ''}`}>
      <div className="topbar-left">
        <button className="btn-ghost btn-icon menu-button" type="button" aria-label="Open navigation"
          aria-expanded={menuOpen} aria-controls="sidebar" onClick={onMenu}>
          <MenuIcon size={18} />
        </button>
        <div className="crumb">Workspace <span aria-hidden="true">/</span> <strong>{crumb}</strong></div>
      </div>
      <div className="top-actions">
        <button className="btn-ghost btn-icon" type="button" aria-label="Toggle color theme"
          title="Toggle light/dark theme" onClick={onToggleTheme}>
          {dark ? <MoonIcon size={16} /> : <SunIcon size={16} />}
        </button>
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

import { MenuIcon, FolderIcon } from './Icons.jsx';

export default function Topbar({ stuck, crumb, sidebarHidden, menuOpen, onMenu, onLibrary }) {
  return (
    <header className={`topbar${stuck ? ' is-stuck' : ''}`}>
      <div className="topbar-left">
        <button className="btn-ghost btn-icon menu-button" type="button"
          aria-label={sidebarHidden ? 'Show menu' : 'Hide menu'} title={sidebarHidden ? 'Show menu' : 'Hide menu'}
          aria-expanded={sidebarHidden ? false : true} aria-controls="sidebar" data-open={menuOpen ? 'true' : 'false'} onClick={onMenu}>
          <MenuIcon size={18} />
        </button>
        <div className="crumb">Academic Vault <span aria-hidden="true">/</span> <strong>{crumb}</strong></div>
      </div>
      <div className="top-actions">
        <button type="button" className="btn-ghost" onClick={onLibrary}><FolderIcon size={15} /><span>Courses</span></button>
      </div>
    </header>
  );
}

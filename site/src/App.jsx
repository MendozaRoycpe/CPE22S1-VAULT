// Root component: owns shared state (filters, preview, mobile drawer) and lays out the page.
import { useCallback, useEffect, useRef, useState } from 'react';
import { COURSES, TERM_SHORT } from './config.js';
import { useVault } from './hooks/useVault.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import Sidebar, { SECTIONS } from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import ScrollUI from './components/ScrollUI.jsx';
import Intro from './components/Intro.jsx';
import Planner from './components/Planner.jsx';
import GitHubSync from './components/GitHubSync.jsx';
import { getToken } from './lib/github.js';
import Share from './components/Share.jsx';
import Stats from './components/Stats.jsx';
import CourseGrid from './components/CourseGrid.jsx';
import Schedule from './components/Schedule.jsx';
import Recent from './components/Recent.jsx';
import FileExplorer from './components/FileExplorer.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import { LocalModels } from './components/Panels.jsx';

const OBSERVED = ['top', 'schedule', 'planner', 'courses', 'recent', 'file-directory', 'share', 'local-models'];
const TITLES = { ...Object.fromEntries(SECTIONS.map(s => [s.id, s.label])), recent: 'Recently updated' };

export default function App() {
  const vault = useVault();
  const [filters, setFilters] = useState({ query: '', folder: '', type: '' });
  const [preview, setPreview] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const [hidden, setHidden] = useState(() => { try { return localStorage.getItem('vault-sidebar') === 'hidden'; } catch (e) { return false; } });
  const [syncOpen, setSyncOpen] = useState(false);
  const [token, setTokenState] = useState(getToken);
  const [openTasks, setOpenTasks] = useState(0);
  const searchRef = useRef(null);
  const active = useActiveSection(OBSERVED);
  const { stuck, showTop } = useScrollEffects();
  const [shareKey, setShareKey] = useState('site');

  // The menu button hides/shows the sidebar on desktop and opens the slide-in drawer on phones.
  const toggleMenu = useCallback(() => {
    if (window.matchMedia('(max-width: 720px)').matches) { setDrawer(o => !o); return; }
    setHidden(h => {
      const next = !h;
      try { localStorage.setItem('vault-sidebar', next ? 'hidden' : 'shown'); } catch (e) { /* storage unavailable */ }
      return next;
    });
  }, []);
  const hideMenu = useCallback(() => {
    if (window.matchMedia('(max-width: 720px)').matches) { setDrawer(false); return; }
    setHidden(true);
    try { localStorage.setItem('vault-sidebar', 'hidden'); } catch (e) { /* storage unavailable */ }
  }, []);

  const filterByCourse = useCallback(folder => {
    setFilters(f => ({ ...f, folder }));
    document.getElementById('file-directory')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const showQr = useCallback(key => {
    setShareKey(key);
    document.getElementById('share')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, []);

  // Deep link from a QR code: #course=CPE021A filters the file list to that course.
  useEffect(() => {
    const apply = () => {
      const match = location.hash.match(/^#course=([^&]+)/);
      if (!match) return;
      const wanted = decodeURIComponent(match[1]).replace(/\s+/g, '').toLowerCase();
      const course = COURSES.find(c => c.code.replace(/\s+/g, '').toLowerCase() === wanted);
      if (!course) return;
      setFilters(f => ({ ...f, folder: course.folder }));
      setTimeout(() => document.getElementById('file-directory')?.scrollIntoView({ behavior: 'smooth' }), 400);
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') { setPreview(null); setDrawer(false); setSyncOpen(false); }
      else if (e.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const ready = vault.status === 'ready';

  return (
    <>
      <a className="skip-link" href="#courses">Skip to courses</a>
      <div className={`app${hidden ? ' sidebar-hidden' : ''}`}>
        <div className={`backdrop${drawer ? ' open' : ''}`} aria-hidden="true" onClick={() => setDrawer(false)} />
        <Sidebar open={drawer} hidden={hidden} active={active} openTasks={openTasks} onNavigate={() => setDrawer(false)} onHide={hideMenu} />

        <main className="main" id="dashboard">
          <Topbar stuck={stuck} crumb={TITLES[active] || 'Home'} sidebarHidden={hidden} menuOpen={drawer} onMenu={toggleMenu} />

          <Intro />

          <div className="content">
            <Schedule syncLabel={vault.label} syncWarn={vault.status === 'error'} />
            <Planner token={token} onConnect={() => setSyncOpen(true)} onOpenCount={setOpenTasks} />

            <Stats files={vault.files} ready={ready} />
            <CourseGrid files={vault.files} loaded={ready} onFilter={filterByCourse} onQr={showQr} />
            <Recent files={vault.files} />
            <FileExplorer vault={vault} filters={filters} setFilters={setFilters} onPreview={setPreview} searchRef={searchRef} />

            <div className="lower-grid">
              <Share targetKey={shareKey} onTarget={setShareKey} />
              <LocalModels />
            </div>

            <aside className="note">
              <strong>Privacy reminder:</strong> This is a public repository. Review files for personal information, private schedules, credentials, or sensitive material before pushing or indexing them.
            </aside>

            <footer>
              <span>Academic Vault · {TERM_SHORT}</span>
              <span>File list is rebuilt from the GitHub repository on every update.</span>
            </footer>
          </div>
        </main>
      </div>
      <ScrollUI showTop={showTop} />
      {syncOpen && <GitHubSync onClose={() => setSyncOpen(false)} onChange={setTokenState} />}
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </>
  );
}

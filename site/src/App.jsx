// Root component: owns shared state (filters, preview, mobile drawer) and lays out the page.
import { useCallback, useEffect, useRef, useState } from 'react';
import { COURSES, TERM_SHORT } from './config.js';
import { useTheme } from './hooks/useTheme.js';
import { useVault } from './hooks/useVault.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import Sidebar, { SECTIONS } from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import ScrollUI from './components/ScrollUI.jsx';
import Share from './components/Share.jsx';
import Stats from './components/Stats.jsx';
import CourseGrid from './components/CourseGrid.jsx';
import Schedule from './components/Schedule.jsx';
import Recent from './components/Recent.jsx';
import FileExplorer from './components/FileExplorer.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import { LocalModels, QuickAccess } from './components/Panels.jsx';

const OBSERVED = ['schedule', 'courses', 'recent', 'file-directory', 'share', 'local-models'];
const TITLES = { ...Object.fromEntries(SECTIONS.map(s => [s.id, s.label])), recent: 'Recently updated' };

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const vault = useVault();
  const [filters, setFilters] = useState({ query: '', folder: '', type: '' });
  const [preview, setPreview] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const searchRef = useRef(null);
  const active = useActiveSection(OBSERVED);
  const { stuck, showTop } = useScrollEffects();
  const [shareKey, setShareKey] = useState('site');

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
      if (e.key === 'Escape') { setPreview(null); setDrawer(false); }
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
      <div className="app">
        <div className={`backdrop${drawer ? ' open' : ''}`} aria-hidden="true" onClick={() => setDrawer(false)} />
        <Sidebar open={drawer} active={active} onNavigate={() => setDrawer(false)} />

        <main className="main" id="dashboard">
          <Topbar stuck={stuck} crumb={TITLES[active] || 'Dashboard'} dark={dark} onToggleTheme={toggleTheme}
            menuOpen={drawer} onMenu={() => setDrawer(o => !o)} />

          <div className="content">
            <Schedule syncLabel={vault.label} syncWarn={vault.status === 'error'} />

            <Stats files={vault.files} ready={ready} />
            <CourseGrid files={vault.files} loaded={ready} onFilter={filterByCourse} onQr={showQr} />
            <Recent files={vault.files} />
            <FileExplorer vault={vault} filters={filters} setFilters={setFilters} onPreview={setPreview} searchRef={searchRef} />

            <div className="lower-grid">
              <Share targetKey={shareKey} onTarget={setShareKey} />
              <LocalModels />
              <QuickAccess />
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
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </>
  );
}

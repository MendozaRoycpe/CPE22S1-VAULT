// Root component: owns shared state (filters, preview, mobile drawer) and lays out the page.
import { useCallback, useEffect, useRef, useState } from 'react';
import { TERM_SHORT } from './config.js';
import { useTheme } from './hooks/useTheme.js';
import { useVault } from './hooks/useVault.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import Sidebar, { SECTIONS } from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import Stats from './components/Stats.jsx';
import CourseGrid from './components/CourseGrid.jsx';
import Schedule from './components/Schedule.jsx';
import Recent from './components/Recent.jsx';
import FileExplorer from './components/FileExplorer.jsx';
import PreviewModal from './components/PreviewModal.jsx';
import { LocalModels, QuickAccess } from './components/Panels.jsx';

const OBSERVED = ['dashboard', 'courses', 'schedule', 'recent', 'file-directory', 'local-models'];
const TITLES = { ...Object.fromEntries(SECTIONS.map(s => [s.id, s.label])), recent: 'Recently updated' };

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const vault = useVault();
  const [filters, setFilters] = useState({ query: '', folder: '', type: '' });
  const [preview, setPreview] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const searchRef = useRef(null);
  const active = useActiveSection(OBSERVED);

  const filterByCourse = useCallback(folder => {
    setFilters(f => ({ ...f, folder }));
    document.getElementById('file-directory')?.scrollIntoView({ behavior: 'smooth' });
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
          <Topbar crumb={TITLES[active] || 'Dashboard'} dark={dark} onToggleTheme={toggleTheme}
            menuOpen={drawer} onMenu={() => setDrawer(o => !o)} />

          <div className="content">
            <section className="welcome" aria-labelledby="page-title">
              <div>
                <div className="eyebrow">Personal knowledge base</div>
                <h1 id="page-title">Your academic vault</h1>
                <p>Browse the semester’s course materials, filter files by subject or format, and preview notes directly in your browser or open them on GitHub.</p>
              </div>
              <div className={`pill${vault.status === 'error' ? ' is-warn' : ''}`} role="status">
                <span className="dot" aria-hidden="true" />
                <span>{vault.label}</span>
              </div>
            </section>

            <Stats files={vault.files} ready={ready} />
            <CourseGrid files={vault.files} loaded={ready} onFilter={filterByCourse} />
            <Schedule />
            <Recent files={vault.files} />
            <FileExplorer vault={vault} filters={filters} setFilters={setFilters} onPreview={setPreview} searchRef={searchRef} />

            <div className="lower-grid">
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
      {preview && <PreviewModal file={preview} onClose={() => setPreview(null)} />}
    </>
  );
}

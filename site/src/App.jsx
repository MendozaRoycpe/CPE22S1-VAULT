// Root component: page flow (tree, schedule, notes), the side menu with the course library, and shared state.
import { useCallback, useEffect, useState } from 'react';
import { COURSES, TERM_SHORT } from './config.js';
import { useVault } from './hooks/useVault.js';
import { useActiveSection } from './hooks/useActiveSection.js';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import { useSyncedList } from './hooks/useSyncedList.js';
import Sidebar, { SECTIONS } from './components/Sidebar.jsx';
import Topbar from './components/Topbar.jsx';
import ScrollUI from './components/ScrollUI.jsx';
import Intro from './components/Intro.jsx';
import TreeSite from './components/tree/TreeSite.jsx';
import { treeMode } from './lib/webgl.js';
import Schedule from './components/Schedule.jsx';
import Planner from './components/Planner.jsx';
import QuickNote from './components/QuickNote.jsx';
import Library from './components/Library.jsx';
import Modal from './components/Modal.jsx';
import GitHubSync from './components/GitHubSync.jsx';
import Share from './components/Share.jsx';
import { LocalModels } from './components/Panels.jsx';
import { getToken } from './lib/github.js';

const OBSERVED = SECTIONS.map(s => s.id);
const TITLES = Object.fromEntries(SECTIONS.map(s => [s.id, s.label]));

const readHidden = () => { try { return localStorage.getItem('vault-sidebar') === 'hidden'; } catch (e) { return false; } };
const storeHidden = hidden => { try { localStorage.setItem('vault-sidebar', hidden ? 'hidden' : 'shown'); } catch (e) { /* storage unavailable */ } };

export default function App() {
  const vault = useVault();
  const [mode, setMode] = useState(treeMode);
  const [library, setLibrary] = useState(null); // null = closed, else { course, head, file }
  const [drawer, setDrawer] = useState(false);
  const [hidden, setHidden] = useState(readHidden);
  const [dialog, setDialog] = useState(null); // 'sync' | 'qr' | 'models'
  const [token, setTokenState] = useState(getToken);
  const [shareKey, setShareKey] = useState('site');
  const active = useActiveSection(OBSERVED);
  const { stuck, showTop } = useScrollEffects();
  const tasks = useSyncedList('tasks', token);
  const notes = useSyncedList('notes', token);
  const openTasks = tasks.items.filter(t => !t.done).length;

  // The menu button hides/shows the side menu on desktop and opens the slide-in drawer on phones.
  const toggleMenu = useCallback(() => {
    if (window.matchMedia('(max-width: 720px)').matches) { setDrawer(o => !o); return; }
    setHidden(h => { storeHidden(!h); return !h; });
  }, []);
  const hideMenu = useCallback(() => {
    if (window.matchMedia('(max-width: 720px)').matches) { setDrawer(false); return; }
    setHidden(true); storeHidden(true);
  }, []);

  const openLibrary = useCallback(() => { setLibrary(l => l || { course: null, head: 'intro', file: null }); setDrawer(false); }, []);
  const openCourse = useCallback(code => { setLibrary({ course: code, head: 'intro', file: null }); setDrawer(false); }, []);
  const closeLibrary = useCallback(() => {
    setLibrary(null);
    if (location.hash.startsWith('#course=')) history.replaceState(null, '', location.pathname + location.search);
  }, []);

  // Deep link from a QR code: #course=CPE021A opens that course in the library.
  useEffect(() => {
    const apply = () => {
      const match = location.hash.match(/^#course=([^&]+)/);
      if (!match) return;
      const wanted = decodeURIComponent(match[1]).replace(/\s+/g, '').toLowerCase();
      const course = COURSES.find(c => c.code.replace(/\s+/g, '').toLowerCase() === wanted);
      if (course) setLibrary({ course: course.code, head: 'intro', file: null });
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { setDrawer(false); setDialog(null); } };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const settings = {
    connected: !!token,
    onSync: () => setDialog('sync'),
    onQr: () => setDialog('qr'),
    onModels: () => setDialog('models')
  };

  return (
    <>
      <a className="skip-link" href="#schedule">Skip to the schedule</a>
      <div className={`app${hidden ? ' sidebar-hidden' : ''}${library ? ' library-open' : ''}`}>
        <div className={`backdrop${drawer ? ' open' : ''}`} aria-hidden="true" onClick={() => setDrawer(false)} />
        <Sidebar open={drawer} hidden={hidden} active={active} openTasks={openTasks}
          libraryOpen={!!library} activeCourse={library?.course || null}
          onNavigate={() => { setDrawer(false); if (library) closeLibrary(); }} onHide={hideMenu}
          onLibrary={openLibrary} onCourse={openCourse} settings={settings} />

        <main className="main" id="site">
          <Topbar stuck={stuck} crumb={TITLES[active] || 'Home'} sidebarHidden={hidden} menuOpen={drawer} onMenu={toggleMenu} onLibrary={openLibrary} />

          {mode === 'tree' ? <TreeSite tasks={tasks} notes={notes} token={token} onConnect={() => setDialog('sync')} onFail={() => setMode('flat')} /> : <Intro />}

          <div className="content">
            {mode === 'flat' && <Schedule syncLabel={vault.label} syncWarn={vault.status === 'error'} />}
            {mode === 'flat' && <Planner tasks={tasks} notes={notes} token={token} onConnect={() => setDialog('sync')} />}

            <aside className="note">
              <strong>Privacy reminder:</strong> This is a public repository. Review files for personal information, private schedules, credentials, or sensitive material before pushing or indexing them.
            </aside>

            <footer>
              <span>Academic Vault · {TERM_SHORT}</span>
              <span>Course files are read from the GitHub repository.</span>
            </footer>
          </div>
        </main>

        {library && <Library files={vault.files} ready={vault.status === 'ready'} state={library} setState={setLibrary} onClose={closeLibrary} />}
      </div>
      <ScrollUI showTop={showTop} />
      <QuickNote notes={notes} />
      {dialog === 'sync' && <GitHubSync onClose={() => setDialog(null)} onChange={setTokenState} />}
      {dialog === 'qr' && <Modal title="Open on your phone" wide onClose={() => setDialog(null)}><Share targetKey={shareKey} onTarget={setShareKey} /></Modal>}
      {dialog === 'models' && <Modal title="Local model guide" onClose={() => setDialog(null)}><LocalModels /></Modal>}
    </>
  );
}

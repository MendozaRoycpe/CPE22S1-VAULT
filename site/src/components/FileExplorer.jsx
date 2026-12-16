import { forwardRef, useMemo, useState } from 'react';
import { REPO_URL, FOLDERS } from '../config.js';
import { blobUrl, formatBytes, IMG_EXTS, TEXT_PREVIEW_EXTS } from '../lib/vault.js';
import { RefreshIcon, SearchIcon } from './Icons.jsx';

const FileRow = ({ file, onPreview }) => {
  const slash = file.path.lastIndexOf('/');
  const name = slash >= 0 ? file.path.slice(slash + 1) : file.path;
  const dir = slash >= 0 ? file.path.slice(0, slash) : 'Repository root';
  const canPreview = TEXT_PREVIEW_EXTS.has(file.ext) || IMG_EXTS.has(file.ext);
  return (
    <div className="file-row">
      <div className="file-main">
        <span className={`file-ext is-${file.category === 'img' ? 'other' : file.category}`}>{(file.ext || 'file').slice(0, 5)}</span>
        <div className="file-text">
          <span className="file-name" title={file.path}>{name}</span>
          <span className="file-folder">{dir}</span>
        </div>
      </div>
      <div className="file-right">
        <span className="file-size">{formatBytes(file.size)}</span>
        {canPreview && <button type="button" className="file-btn" onClick={() => onPreview(file)}>Preview</button>}
        <a className="file-open" href={blobUrl(file.path)} target="_blank" rel="noopener noreferrer"
          aria-label={`Open ${file.path} on GitHub`}>GitHub ↗</a>
      </div>
    </div>
  );
};

// `filters` / `setFilters` are owned by App so course cards can set the folder filter.
const FileExplorer = forwardRef(function FileExplorer({ vault, filters, setFilters, onPreview, searchRef }, ref) {
  const { files, status, error, reload } = vault;
  const { query, folder, type } = filters;

  const folders = useMemo(
    () => [...new Set(files.map(f => f.path.split('/')[0]).filter(Boolean))].sort((a, b) => a.localeCompare(b)),
    [files]
  );

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    return files.filter(file => {
      if (folder && !file.path.startsWith(`${folder}/`)) return false;
      if (type.startsWith('dir:')) { if (!file.path.includes(`/${type.slice(4)}/`)) return false; }
      else if (type && file.category !== type) return false;
      if (q && !file.path.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [files, query, folder, type]);

  const set = patch => setFilters(prev => ({ ...prev, ...patch }));
  const hasFilter = query || folder || type;
  const [visible, setVisible] = useState(200);

  let statusText = 'Loading file list…';
  if (status === 'ready') statusText = `Showing ${matches.length} of ${files.length} tracked files`;
  if (status === 'error') statusText = 'Could not load the repository file list.';

  return (
    <section className="panel file-panel" id="file-directory" aria-labelledby="files-title" ref={ref}>
      <div className="file-panel-head">
        <div className="section-head">
          <div>
            <h2 id="files-title">Complete file directory</h2>
            <p>Search by name or path, filter by course or file type, and preview Markdown, code, or images inline.</p>
          </div>
          <button className="btn-ghost" type="button" onClick={reload}>
            <RefreshIcon size={14} /> Refresh
          </button>
        </div>
      </div>

      <div className="file-controls">
        <label className="search-wrap">
          <SearchIcon className="search-icon" size={15} />
          <input className="search" ref={searchRef} type="search" value={query}
            onChange={e => { set({ query: e.target.value }); setVisible(200); }}
            placeholder="Search file names or folder paths…" aria-label="Search repository files" />
          <span className="kbd-hint" aria-hidden="true">/</span>
        </label>
        <select className="filter-select filter-folder" value={folder} aria-label="Filter by course or folder"
          onChange={e => set({ folder: e.target.value })}>
          <option value="">All repository contents</option>
          {folders.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <select className="filter-select filter-type" value={type} aria-label="Filter by file type"
          onChange={e => set({ type: e.target.value })}>
          <option value="">All file types</option>
          <option value={`dir:${FOLDERS.intro}`}>Course intro</option>
          <option value={`dir:${FOLDERS.raw}`}>Lectures: raw</option>
          <option value={`dir:${FOLDERS.finalized}`}>Lectures: finalized</option>
          <option value={`dir:${FOLDERS.reviewers}`}>Reviewers</option>
          <option value={`dir:${FOLDERS.seatworks}`}>Seatworks</option>
          <option value={`dir:${FOLDERS.labs}`}>Laboratories</option>
          <option value={`dir:${FOLDERS.quizzes}`}>Quiz and exams</option>
          <option value={`dir:${FOLDERS.files}`}>Misc files</option>
          <option value="md">Markdown (.md)</option>
          <option value="doc">Docs &amp; Slides</option>
          <option value="code">Code &amp; Data</option>
          <option value="img">Images</option>
        </select>
      </div>

      <div className="file-status" role="status" aria-live="polite">
        <span>{statusText}</span>
        {hasFilter && status === 'ready' && (
          <button type="button" className="small-link" onClick={() => setFilters({ query: '', folder: '', type: '' })}>Reset filters</button>
        )}
      </div>

      <div className="file-list" aria-live="polite">
        {status === 'ready' && !matches.length && (
          <div className="file-empty">{files.length ? 'No files match your search or selected filters.' : 'No tracked files found.'}</div>
        )}
        {status === 'error' && <div className="file-empty">Use the GitHub repository link to browse files and folders.</div>}
        {matches.slice(0, visible).map(file => <FileRow key={file.path} file={file} onPreview={onPreview} />)}
        {matches.length > visible && (
          <div className="file-empty">
            <button type="button" className="small-link is-primary" onClick={() => setVisible(v => v + 200)}>
              Show {Math.min(200, matches.length - visible)} more
            </button>
          </div>
        )}
      </div>

      {status === 'error' && (
        <div className="file-error">
          <span>{error}</span>
          <a href={REPO_URL} target="_blank" rel="noopener noreferrer">Browse the repository on GitHub ↗</a>
        </div>
      )}
    </section>
  );
});

export default FileExplorer;

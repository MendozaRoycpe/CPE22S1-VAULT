// "Open on your phone": QR codes for this dashboard, the repository, or any course folder.
// Uses Every QR Code (MIT, https://github.com/AlbertAZ1992/every-qrcode), loaded on demand because it ships WebGPU code.
// Browsers without WebGPU automatically get a plain scannable SVG QR code instead of the 3D scene.
import { lazy, Suspense, useMemo, useState } from 'react';
import { COURSES, REPO_URL } from '../config.js';
import Reveal from './Reveal.jsx';

const EveryQRCode = lazy(() => import('@every-qrcode/react').then(m => ({ default: m.EveryQRCode })));

export const siteUrl = () => `${location.origin}${location.pathname}`.replace(/(index|dashboard)\.html$/, '');

// The library encodes short links only (about 60 bytes). A course link therefore points back to this
// dashboard with a short "#course=CPE021A" address, which App.jsx turns into a file filter.
export const courseHash = code => `#course=${code.replace(/\s+/g, '')}`;

export function shareTargets() {
  return [
    { key: 'site', label: 'This dashboard', url: siteUrl() },
    { key: 'repo', label: 'Vault repository on GitHub', url: REPO_URL },
    ...COURSES.map(c => ({ key: c.code, label: `${c.code} files (opens this dashboard)`, url: `${siteUrl()}${courseHash(c.code)}` }))
  ];
}

export default function Share({ targetKey, onTarget }) {
  const targets = useMemo(shareTargets, []);
  const target = targets.find(t => t.key === targetKey) || targets[0];
  const [model, setModel] = useState('tree');
  const [view, setView] = useState('model');
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try { await navigator.clipboard.writeText(target.url); setCopied(true); } catch (e) { setCopied(false); }
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Reveal as="section" className="panel share-panel" id="share" aria-labelledby="share-title">
      <h3 id="share-title">Open on your phone</h3>
      <p className="panel-desc">Scan to open this dashboard or any course folder. Tap the picture to switch between the 3D scene and the scannable code.</p>
      <div className="share-body">
        <div className="qr-frame">
          <Suspense fallback={<div className="qr-loading">Loading…</div>}>
            <EveryQRCode url={target.url} model={model} initialView={view} onViewChange={setView} className="qr-canvas" />
          </Suspense>
        </div>
        <div className="share-controls">
          <label>Link to
            <select className="filter-select" value={target.key} onChange={e => onTarget(e.target.value)}>
              {targets.map(t => <option key={t.key} value={t.key}>{t.label}</option>)}
            </select>
          </label>
          <label>Scene
            <select className="filter-select" value={model} onChange={e => setModel(e.target.value)}>
              <option value="tree">Tree</option>
              <option value="terrain">Terrain</option>
            </select>
          </label>
          <div className="share-buttons">
            <button type="button" className="btn-ghost" onClick={() => setView(v => (v === 'model' ? 'qr' : 'model'))}>
              {view === 'model' ? 'Show QR code' : 'Show 3D scene'}
            </button>
            <button type="button" className="btn-ghost" onClick={copy}>{copied ? 'Copied!' : 'Copy link'}</button>
          </div>
          <code className="share-url" title={target.url}>{target.url}</code>
        </div>
      </div>
    </Reveal>
  );
}

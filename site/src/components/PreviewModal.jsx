import { useEffect, useRef, useState } from 'react';
import { blobUrl, formatBytes, getExt, IMG_EXTS, rawUrl } from '../lib/vault.js';
import { renderMarkdown } from '../lib/markdown.js';
import { CloseIcon } from './Icons.jsx';

export default function PreviewModal({ file, onClose }) {
  const [body, setBody] = useState({ kind: 'loading' });
  const closeRef = useRef(null);
  const name = file.path.split('/').pop();

  useEffect(() => {
    closeRef.current?.focus();
    const ext = getExt(file.path);
    if (IMG_EXTS.has(ext)) { setBody({ kind: 'image' }); return undefined; }
    let cancelled = false;
    setBody({ kind: 'loading' });
    fetch(rawUrl(file.path))
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.text(); })
      .then(text => {
        if (cancelled) return;
        setBody(ext === 'md' ? { kind: 'md', html: renderMarkdown(text) } : { kind: 'text', text });
      })
      .catch(() => { if (!cancelled) setBody({ kind: 'error' }); });
    return () => { cancelled = true; };
  }, [file]);

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modalFileName"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal">
        <div className="modal-head">
          <div className="modal-title">
            <strong id="modalFileName">{name}</strong>
            <span>{file.path} · {formatBytes(file.size)}</span>
          </div>
          <div className="modal-actions">
            <a className="btn-ghost" href={blobUrl(file.path)} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
            <button className="btn-ghost btn-icon" type="button" aria-label="Close preview" ref={closeRef} onClick={onClose}>
              <CloseIcon size={16} />
            </button>
          </div>
        </div>
        <div className="modal-body">
          {body.kind === 'loading' && 'Loading preview…'}
          {body.kind === 'image' && <img src={rawUrl(file.path)} alt={name} />}
          {body.kind === 'md' && <div dangerouslySetInnerHTML={{ __html: body.html }} />}
          {body.kind === 'text' && <pre><code>{body.text}</code></pre>}
          {body.kind === 'error' && 'Could not load inline preview. Use the "GitHub ↗" button above to view this file.'}
        </div>
      </div>
    </div>
  );
}

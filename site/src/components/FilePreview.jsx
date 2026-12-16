// Shows one file: Markdown is rendered, images and text are shown inline, everything else gets open/download buttons.
import { useEffect, useState } from 'react';
import { blobUrl, formatBytes, getExt, IMG_EXTS, rawUrl, TEXT_PREVIEW_EXTS } from '../lib/vault.js';
import { renderMarkdown } from '../lib/markdown.js';

export default function FilePreview({ file }) {
  const [body, setBody] = useState({ kind: 'loading' });
  const name = file.path.split('/').pop();

  useEffect(() => {
    const ext = getExt(file.path);
    if (IMG_EXTS.has(ext)) { setBody({ kind: 'image' }); return undefined; }
    if (!TEXT_PREVIEW_EXTS.has(ext)) { setBody({ kind: 'binary', ext }); return undefined; }
    let cancelled = false;
    setBody({ kind: 'loading' });
    fetch(rawUrl(file.path))
      .then(res => { if (!res.ok) throw new Error(`HTTP ${res.status}`); return res.text(); })
      .then(text => { if (!cancelled) setBody(ext === 'md' ? { kind: 'md', html: renderMarkdown(text) } : { kind: 'text', text }); })
      .catch(() => { if (!cancelled) setBody({ kind: 'error' }); });
    return () => { cancelled = true; };
  }, [file]);

  return (
    <div className="preview">
      <div className="preview-head">
        <div className="preview-title"><strong>{name}</strong><span>{formatBytes(file.size)}</span></div>
        <div className="preview-actions">
          <a className="btn-ghost" href={blobUrl(file.path)} target="_blank" rel="noopener noreferrer">Open on GitHub ↗</a>
          <a className="btn-ghost" href={rawUrl(file.path)} target="_blank" rel="noopener noreferrer" download>Download</a>
        </div>
      </div>
      <div className="preview-body modal-body">
        {body.kind === 'loading' && <p className="preview-note">Loading…</p>}
        {body.kind === 'image' && <img src={rawUrl(file.path)} alt={name} />}
        {body.kind === 'md' && <div className="md" dangerouslySetInnerHTML={{ __html: body.html }} />}
        {body.kind === 'text' && <pre><code>{body.text}</code></pre>}
        {body.kind === 'binary' && <p className="preview-note">.{body.ext || 'file'} files cannot be shown here. Use “Open on GitHub” or “Download”.</p>}
        {body.kind === 'error' && <p className="preview-note">Could not load the preview. Use “Open on GitHub” instead.</p>}
      </div>
    </div>
  );
}

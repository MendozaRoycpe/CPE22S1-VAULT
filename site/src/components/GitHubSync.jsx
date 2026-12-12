// Dialog for connecting a GitHub token so tasks and notes can be saved to the repository.
import { useEffect, useRef, useState } from 'react';
import { REPO_URL } from '../config.js';
import { getToken, setToken, verifyToken } from '../lib/github.js';
import { CloseIcon } from './Icons.jsx';

export default function GitHubSync({ onClose, onChange }) {
  const [value, setValue] = useState('');
  const [state, setState] = useState({ busy: false, error: '' });
  const connected = !!getToken();
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);

  const connect = async e => {
    e.preventDefault();
    const token = value.trim();
    if (!token) return;
    setState({ busy: true, error: '' });
    try {
      await verifyToken(token);
      setToken(token);
      onChange(token);
      onClose();
    } catch (error) {
      setState({ busy: false, error: error.message || 'Could not verify the token.' });
    }
  };
  const disconnect = () => { setToken(''); onChange(''); onClose(); };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="syncTitle" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal sync-modal">
        <div className="modal-head">
          <div className="modal-title"><strong id="syncTitle">Connect GitHub</strong><span>Save tasks and notes to {REPO_URL.replace('https://github.com/', '')}</span></div>
          <button className="btn-ghost btn-icon" type="button" aria-label="Close" onClick={onClose}><CloseIcon size={16} /></button>
        </div>
        <div className="modal-body">
          <p>Tasks and notes are stored as two Markdown files in the vault (<code>Planner/Tasks.md</code> and <code>Planner/Notes.md</code>). Without a token the site can only read them. A token lets this site save changes to GitHub.</p>
          <ol className="sync-steps">
            <li>Open <a href="https://github.com/settings/personal-access-tokens/new" target="_blank" rel="noopener noreferrer">GitHub → Fine-grained tokens → Generate new token</a>.</li>
            <li>Repository access: <b>Only select repositories</b> → CPE22S1-VAULT.</li>
            <li>Permissions → Repository → <b>Contents: Read and write</b>. Nothing else.</li>
            <li>Set a short expiry (for example 90 days), generate, and paste the token below.</li>
          </ol>
          <form onSubmit={connect} className="sync-form">
            <input ref={ref} type="password" autoComplete="off" spellCheck="false" value={value} onChange={e => setValue(e.target.value)}
              placeholder={connected ? 'A token is saved in this browser' : 'github_pat_…'} aria-label="GitHub token" />
            <button className="btn-primary" type="submit" disabled={state.busy || !value.trim()}>{state.busy ? 'Checking…' : 'Connect'}</button>
          </form>
          {state.error && <p className="sync-error" role="alert">{state.error}</p>}
          <p className="sync-note">The token stays in this browser (local storage) and is sent only to api.github.com. Changes are committed to the <code>main</code> branch. Use a browser profile you trust, and revoke the token on GitHub if you lose the device. The repository is public, so tasks and notes are public too.</p>
          {connected && <button className="btn-ghost" type="button" onClick={disconnect}>Disconnect this browser</button>}
        </div>
      </div>
    </div>
  );
}

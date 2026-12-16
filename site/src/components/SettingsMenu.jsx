// Settings menu at the bottom of the side menu: accent color, GitHub sync, phone QR, local model guide, repository links.
import { useEffect, useRef, useState } from 'react';
import { REPO_URL, BRANCH } from '../config.js';
import { ACCENTS, DEFAULT_ACCENT, getAccent, saveAccent } from '../lib/accent.js';
import { GearIcon, PaletteIcon, KeyIcon, QrIcon, LayersIcon, DocIcon, FolderIcon, LinkIcon } from './Icons.jsx';

const LINKS = [
  { label: 'README', href: `${REPO_URL}/blob/${BRANCH}/README.md`, Icon: DocIcon },
  { label: 'GitHub repository', href: REPO_URL, Icon: FolderIcon },
  { label: 'Recent commits', href: `${REPO_URL}/commits/${BRANCH}`, Icon: LinkIcon },
  { label: 'Get Obsidian', href: 'https://obsidian.md/', Icon: LinkIcon }
];

export default function SettingsMenu({ hidden, connected, onSync, onQr, onModels }) {
  const [open, setOpen] = useState(false);
  const [accent, setAccent] = useState(getAccent);
  const wrap = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const away = e => { if (wrap.current && !wrap.current.contains(e.target)) setOpen(false); };
    const esc = e => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);

  const pick = value => { setAccent(value); saveAccent(value); };
  const run = fn => () => { setOpen(false); fn(); };
  const tab = hidden ? -1 : 0;

  return (
    <div className="settings" ref={wrap}>
      {open && (
        <div className="settings-pop" role="menu" aria-label="Settings">
          <div className="pop-label"><PaletteIcon size={14} /> Accent color</div>
          <div className="swatches" role="radiogroup" aria-label="Accent color">
            {ACCENTS.map(a => (
              <button key={a.value} type="button" role="radio" aria-checked={accent.toLowerCase() === a.value} aria-label={a.name} title={a.name}
                className={`swatch${accent.toLowerCase() === a.value ? ' is-on' : ''}`} style={{ background: a.value }} onClick={() => pick(a.value)} />
            ))}
            <label className="swatch swatch-custom" title="Custom color">
              <input type="color" value={accent} aria-label="Custom accent color" onChange={e => pick(e.target.value)} />
            </label>
          </div>
          <button type="button" className="pop-reset" onClick={() => pick(DEFAULT_ACCENT)}>Reset to default</button>
          <div className="pop-sep" />
          <button type="button" className="pop-item" role="menuitem" onClick={run(onSync)}><KeyIcon size={16} /><span>GitHub sync</span><em>{connected ? 'Connected' : 'Not connected'}</em></button>
          <button type="button" className="pop-item" role="menuitem" onClick={run(onQr)}><QrIcon size={16} /><span>Open on phone (QR)</span></button>
          <button type="button" className="pop-item" role="menuitem" onClick={run(onModels)}><LayersIcon size={16} /><span>Local model guide</span></button>
          <div className="pop-sep" />
          {LINKS.map(({ label, href, Icon }) => (
            <a key={href} className="pop-item" role="menuitem" href={href} target="_blank" rel="noopener noreferrer"><Icon size={16} /><span>{label}</span><em aria-hidden="true">↗</em></a>
          ))}
        </div>
      )}
      <button type="button" className={`settings-btn${open ? ' is-open' : ''}`} aria-haspopup="menu" aria-expanded={open} tabIndex={tab} onClick={() => setOpen(o => !o)}>
        <GearIcon size={17} /><span>Settings</span>
      </button>
    </div>
  );
}

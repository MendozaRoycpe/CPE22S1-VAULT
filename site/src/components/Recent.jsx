import { blobUrl } from '../lib/vault.js';
import { relativeDate } from '../lib/time.js';

export default function Recent({ files }) {
  const recent = files
    .filter(f => f.date && !f.path.startsWith('SCHEDS OF FRIENDS/') && f.path.includes('/'))
    .sort((a, b) => b.date - a.date)
    .slice(0, 6);
  if (!recent.length) return null;
  return (
    <section id="recent" aria-labelledby="recent-title">
      <div className="section-head">
        <div>
          <h2 id="recent-title">Recently updated</h2>
          <p>The latest files changed in the vault. Opens the file on GitHub.</p>
        </div>
      </div>
      <div className="panel recent-list">
        {recent.map(f => (
          <a className="recent-row" key={f.path} href={blobUrl(f.path)} target="_blank" rel="noopener noreferrer">
            <span className="recent-code">{f.path.split('/')[0].split(' - ')[0]}</span>
            <span className="recent-name" title={f.path}>{f.path.split('/').pop()}</span>
            <span className="recent-when">{relativeDate(f.date)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

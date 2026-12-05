import { COURSES, LAB_FOLDER } from '../config.js';
import { formatBytes } from '../lib/vault.js';
import { GridIcon, FileIcon, BookIcon, DbIcon, FolderIcon } from './Icons.jsx';

export default function Stats({ files, ready }) {
  const fmt = n => (ready ? n.toLocaleString() : '…');
  const labCount = files.filter(f => f.path.includes(`/${LAB_FOLDER}/`)).length;
  const cards = [
    { Icon: GridIcon, value: COURSES.length, label: 'Course folders' },
    { Icon: FileIcon, value: fmt(files.length), label: 'Tracked files' },
    { Icon: BookIcon, value: fmt(files.filter(f => f.ext === 'md').length), label: 'Markdown notes' },
    { Icon: FolderIcon, value: fmt(labCount), label: 'Lab activity files' },
    { Icon: DbIcon, value: ready ? formatBytes(files.reduce((s, f) => s + f.size, 0)) : '…', label: 'Repository size' }
  ];
  return (
    <section className="stats" aria-label="Vault at a glance">
      {cards.map(({ Icon, value, label }) => (
        <article className="stat-card" key={label}>
          <div className="stat-icon" aria-hidden="true"><Icon size={20} /></div>
          <div>
            <div className="stat-number">{value}</div>
            <div className="stat-label">{label}</div>
          </div>
        </article>
      ))}
    </section>
  );
}


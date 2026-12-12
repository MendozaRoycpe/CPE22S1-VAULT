import { COURSES, LAB_FOLDER } from '../config.js';
import { formatBytes } from '../lib/vault.js';
import CountUp from './CountUp.jsx';
import Reveal from './Reveal.jsx';
import { GridIcon, FileIcon, BookIcon, DbIcon, FolderIcon } from './Icons.jsx';

export default function Stats({ files, ready }) {
  const num = n => (ready ? n : null);
  const labCount = files.filter(f => f.path.includes(`/${LAB_FOLDER}/`)).length;
  const cards = [
    { Icon: GridIcon, value: COURSES.length, label: 'Course folders' },
    { Icon: FileIcon, value: num(files.length), label: 'Tracked files' },
    { Icon: BookIcon, value: num(files.filter(f => f.ext === 'md').length), label: 'Markdown notes' },
    { Icon: FolderIcon, value: num(labCount), label: 'Lab activity files' },
    { Icon: DbIcon, value: ready ? formatBytes(files.reduce((s, f) => s + f.size, 0)) : '…', label: 'Repository size' }
  ];
  return (
    <Reveal as="section" className="stats" aria-label="Vault at a glance">
      {cards.map(({ Icon, value, label }, i) => (
        <article className="stat-card" key={label} style={{ '--i': i }}>
          <div className="stat-icon" aria-hidden="true"><Icon size={20} /></div>
          <div>
            <div className="stat-number">{typeof value === 'string' ? value : <CountUp value={value} />}</div>
            <div className="stat-label">{label}</div>
          </div>
        </article>
      ))}
    </Reveal>
  );
}


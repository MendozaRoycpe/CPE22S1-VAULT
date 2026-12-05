import { COURSES, LAB_FOLDER } from '../config.js';
import { blobUrl, treeUrl } from '../lib/vault.js';

function CourseCard({ course, files, loaded, onFilter }) {
  const own = files.filter(f => f.path.startsWith(`${course.folder}/`));
  const code = course.code.toLowerCase();
  const indexFile =
    own.find(f => f.path.toLowerCase().endsWith(`${code} index.md`)) ||
    own.find(f => /index\.md$/i.test(f.path)) ||
    own.find(f => /readme\.md$/i.test(f.path));
  const introFile = own.find(f => /course introduction\.md$/i.test(f.path));
  const notes = own.filter(f => f.ext === 'md' && f.path.includes('/Lecture Notes/')).length;
  const labs = own.filter(f => f.path.startsWith(`${course.folder}/${LAB_FOLDER}/`)).length;
  const [prefix, ...rest] = course.code.split(' ');
  const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

  const external = { target: '_blank', rel: 'noopener noreferrer' };
  return (
    <article className="course-card">
      <span className="course-code">
        {rest.length ? <>{prefix}<br />{rest.join(' ')}</> : course.code}
      </span>
      <div className="course-info">
        <strong title={course.title}>{course.title}</strong>
        <div className="course-meta">
          <span className="course-folder-label">{course.who} · {course.when}</span>
          <span className="course-folder-label">{course.folder}</span>
          {loaded && (
            <span className="course-badge">
              {plural(own.length, 'file')}
              {notes ? ` · ${plural(notes, 'note')}` : ''}
              {labs ? ` · ${plural(labs, 'lab file')}` : ''}
            </span>
          )}
        </div>
      </div>
      <div className="course-actions">
        <button type="button" className="small-link is-primary" title={`Show files in ${course.folder}`}
          onClick={() => onFilter(course.folder)}>Filter</button>
        <a className="small-link" {...external} aria-label={`Open ${course.code} index on GitHub`}
          href={blobUrl(indexFile ? indexFile.path : `${course.folder}/${course.code} Index.md`)}>Index ↗</a>
        <a className="small-link" {...external} aria-label={`Open ${course.code} introduction on GitHub`}
          href={blobUrl(introFile ? introFile.path : `${course.folder}/${course.code} Course Introduction.md`)}>Intro ↗</a>
        {course.lab && (
          <a className="small-link" {...external} aria-label={`Open ${course.code} lab activities on GitHub`}
            href={treeUrl(`${course.folder}/${LAB_FOLDER}`)}>Labs ↗</a>
        )}
        <a className="small-link" {...external} aria-label={`Open ${course.code} folder on GitHub`}
          href={treeUrl(course.folder)}>Folder ↗</a>
      </div>
    </article>
  );
}

export default function CourseGrid({ files, loaded, onFilter }) {
  return (
    <section id="courses" aria-labelledby="courses-title">
      <div className="section-head">
        <div>
          <h2 id="courses-title">Course directory</h2>
          <p>Filter the file explorer below by subject, or open a folder, index, or lab activities directly on GitHub.</p>
        </div>
        <span className="course-count">{COURSES.length} courses</span>
      </div>
      <div className="course-grid">
        {COURSES.map(course => (
          <CourseCard key={course.code} course={course} files={files} loaded={loaded} onFilter={onFilter} />
        ))}
      </div>
    </section>
  );
}

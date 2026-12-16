// Groups the flat file list into the six head folders of every course (see STRUCTURE.md).
import { COURSES, FOLDERS } from '../config.js';

export const HEADS = [
  { key: 'intro', name: 'Course Intro', blurb: 'Professor, grading, time slot, syllabus', color: '#f59e0b', dirs: [{ path: FOLDERS.intro }] },
  { key: 'lectures', name: 'Lectures and Reviewers', blurb: 'Raw material, finalized notes, reviewers', color: '#3b82f6',
    dirs: [{ path: FOLDERS.raw, label: 'Raw' }, { path: FOLDERS.finalized, label: 'Finalized notes' }, { path: FOLDERS.reviewers, label: 'Reviewers' }] },
  { key: 'seatworks', name: 'Seatworks', blurb: 'Seatworks, assignments, discussions', color: '#10b981', dirs: [{ path: FOLDERS.seatworks }] },
  { key: 'labs', name: 'Laboratories', blurb: 'Laboratory 1 to n', color: '#ec4899', labs: true, dirs: [{ path: FOLDERS.labs }] },
  { key: 'quizzes', name: 'Quiz and Exams', blurb: 'Quiz and exam files', color: '#8b5cf6', dirs: [{ path: FOLDERS.quizzes }] },
  { key: 'files', name: 'Files', blurb: 'Miscellaneous files', color: '#64748b', dirs: [{ path: FOLDERS.files }] }
];

const num = s => { const m = /(\d+)\s*$/.exec(s); return m ? Number(m[1]) : 1e6; };

// Returns { [courseCode]: { course, total, heads: { [headKey]: { count, groups: [{ label, files }] } } } }
export function buildLibrary(files) {
  const out = {};
  for (const course of COURSES) {
    const own = files.filter(f => f.path.startsWith(`${course.folder}/`));
    const heads = {};
    for (const head of HEADS) {
      const groups = [];
      for (const dir of head.dirs) {
        const prefix = `${course.folder}/${dir.path}/`;
        const inDir = own.filter(f => f.path.startsWith(prefix)).sort((a, b) => a.path.localeCompare(b.path, undefined, { numeric: true }));
        if (!inDir.length) continue;
        if (head.labs) {
          const by = new Map();
          for (const f of inDir) {
            const rest = f.path.slice(prefix.length);
            const key = rest.includes('/') ? rest.split('/')[0] : 'Other files';
            if (!by.has(key)) by.set(key, []);
            by.get(key).push(f);
          }
          [...by.keys()].sort((a, b) => num(a) - num(b) || a.localeCompare(b)).forEach(k => groups.push({ label: k, files: by.get(k) }));
        } else {
          groups.push({ label: dir.label || null, files: inDir });
        }
      }
      heads[head.key] = { count: groups.reduce((n, g) => n + g.files.length, 0), groups };
    }
    out[course.code] = { course, total: own.length, heads };
  }
  return out;
}

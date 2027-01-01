// Planner data: tasks and notes as plain Markdown files in the vault, so the dashboard and Obsidian read the same text.
//
//   Planner/Tasks.md   - [ ] [CPE 013] Lab 3 report 📅 2026-12-20 ^t8k2m1
//                      - [x] [GEC 002] Reading reflection 📅 2026-12-10 ✅ 2026-12-09 ^t4p9q2
//   Planner/Notes.md   - 2026-12-12 16:30 · CPE 013 · First line of the note
//                        more lines, indented by two spaces ^n3x9a1
//
// The task format matches the Obsidian "Tasks" plugin (📅 due, ✅ done) and "^id" is an Obsidian block id.

export const TASKS_PATH = 'Planner/Tasks.md';
export const NOTES_PATH = 'Planner/Notes.md';

const newId = prefix => prefix + Math.random().toString(36).slice(2, 8).padEnd(6, '0');

const clean = s => String(s || '').replace(/\s*\^[A-Za-z0-9-]+\s*$/, '').trim();

// ---------- Tasks ----------
const TASK_LINE = /^- \[( |x|X)\]\s+(?:\[([^\]]+)\]\s+)?(.*?)(?:\s+📅\s*(\d{4}-\d{2}-\d{2}))?(?:\s+✅\s*(\d{4}-\d{2}-\d{2}))?(?:\s+\^([A-Za-z0-9-]+))?\s*$/u;

export function parseTasks(markdown) {
  const tasks = [];
  for (const line of String(markdown || '').replace(/\r\n/g, '\n').split('\n')) {
    const m = line.match(TASK_LINE);
    if (!m || !m[3].trim()) continue;
    tasks.push({ id: m[6] || newId('t'), done: m[1] !== ' ', course: m[2] || '', text: m[3].trim(), due: m[4] || '', doneDate: m[5] || '' });
  }
  return tasks;
}

export function serializeTasks(tasks) {
  const lines = tasks.map(t => {
    const text = t.text.replace(/\s+/g, ' ').replace(/[📅✅]/gu, '').trim();
    return `- [${t.done ? 'x' : ' '}] ${t.course ? `[${t.course}] ` : ''}${text}${t.due ? ` 📅 ${t.due}` : ''}${t.done && t.doneDate ? ` ✅ ${t.doneDate}` : ''} ^${t.id}`;
  });
  return `---\ntags: planner\n---\n# Tasks\n\nManaged by the dashboard. Edit task lines freely in Obsidian; keep the trailing ^id.\n\n${lines.join('\n')}${lines.length ? '\n' : ''}`;
}

// ---------- Notes ----------
const NOTE_HEAD = /^- (\d{4}-\d{2}-\d{2} \d{2}:\d{2}) · ([^·]*?) · ?(.*)$/u;

export function parseNotes(markdown) {
  const notes = [];
  let current = null;
  const flush = () => {
    if (!current) return;
    let text = current.lines.join('\n').trimEnd();
    const idMatch = text.match(/\s+\^([A-Za-z0-9-]+)$/);
    const id = idMatch ? idMatch[1] : newId('n');
    if (idMatch) text = text.slice(0, idMatch.index);
    if (text.trim()) notes.push({ id, created: current.created, course: current.course === 'General' ? '' : current.course, text: text.trim() });
    current = null;
  };
  for (const line of String(markdown || '').replace(/\r\n/g, '\n').split('\n')) {
    const m = line.match(NOTE_HEAD);
    if (m) { flush(); current = { created: m[1], course: m[2].trim(), lines: [m[3]] }; }
    else if (current && (line.startsWith('  ') || line.trim() === '')) current.lines.push(line.startsWith('  ') ? line.slice(2) : '');
    else flush();
  }
  flush();
  return notes;
}

export function serializeNotes(notes) {
  const blocks = notes.map(n => {
    const body = n.text.replace(/\r\n/g, '\n').trim().split('\n').map((l, i) => (i === 0 ? l : `  ${l}`)).join('\n');
    return `- ${n.created} · ${n.course || 'General'} · ${body} ^${n.id}`;
  });
  return `---\ntags: planner\n---\n# Notes\n\nManaged by the dashboard. Each note starts with "- date · course ·"; extra lines are indented by two spaces.\n\n${blocks.join('\n')}${blocks.length ? '\n' : ''}`;
}

export const KINDS = {
  tasks: { path: TASKS_PATH, parse: parseTasks, serialize: serializeTasks, storage: 'vault-planner-tasks', label: 'tasks' },
  notes: { path: NOTES_PATH, parse: parseNotes, serialize: serializeNotes, storage: 'vault-planner-notes', label: 'notes' }
};

export const makeId = newId;
export const stamp = (d = new Date()) => {
  // Philippine time, "YYYY-MM-DD HH:MM"
  const p = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Manila', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(d);
  const g = t => p.find(x => x.type === t).value;
  return `${g('year')}-${g('month')}-${g('day')} ${g('hour') === '24' ? '00' : g('hour')}:${g('minute')}`;
};
export const todayManila = () => stamp().slice(0, 10);

// Three-way merge by id. base = last synced list, local = ours, remote = what is on GitHub now.
export function merge3(base, local, remote) {
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const B = new Map(base.map(x => [x.id, x]));
  const R = new Map(remote.map(x => [x.id, x]));
  const L = new Map(local.map(x => [x.id, x]));
  const out = [];
  const seen = new Set();
  const decide = id => {
    const l = L.get(id), r = R.get(id), b = B.get(id);
    if (l && r) return b && eq(l, b) ? r : l;          // untouched here: take GitHub's; edited here: keep ours
    if (l && !r) return b && eq(l, b) ? null : l;      // deleted on GitHub (unless we edited it)
    if (!l && r) return b && eq(r, b) ? null : r;      // deleted here (unless it was edited on GitHub)
    return null;
  };
  for (const x of [...local, ...remote]) {
    if (seen.has(x.id)) continue;
    seen.add(x.id);
    const kept = decide(x.id);
    if (kept) out.push(kept);
  }
  return out;
}

// One status for the sync pill, shared by the flat Planner and the trunk panel.
export function syncSummary(tasksStatus, notesStatus, token) {
  const both = [tasksStatus, notesStatus];
  return both.find(s => ['auth', 'error'].includes(s.state))
    || both.find(s => s.state === 'syncing')
    || (token ? tasksStatus : { state: 'local', message: 'Saved in this browser only. Connect GitHub to sync.' });
}

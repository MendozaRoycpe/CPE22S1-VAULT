# Vault Structure

This is the single reference for how every course folder is laid out. Every course uses the same six head folders, so a website (or a script) can read any course the same way.

## The convention

```
<CODE> - <Course Title>/
├── Course Intro/                 professor, grading percentages, time slot, syllabus, other intro files
│   ├── <CODE> Course Introduction.md
│   └── <CODE> Index.md
├── Lectures and Reviewers/       lessons from raw to finalized, plus reviewers
│   ├── Raw/                      slides, handouts, unprocessed material
│   ├── Finalized/                finished notes, one per class: YYYY-MM-DD Topic.md
│   └── Reviewers/                study reviewers, PDF or Word
├── Seatworks/                    seatworks, assignments, discussions
├── Laboratories/                 one folder per laboratory
│   ├── Laboratory 1/
│   ├── Laboratory 2/
│   └── Laboratory n/
├── Quiz and Exams/               quiz and exam files
└── Files/                        miscellaneous files of any kind
```

Rules:
1. A course folder holds only these six folders. Nothing sits loose at the course root.
2. Lecture files go in `Raw`, `Finalized` or `Reviewers`, never directly in `Lectures and Reviewers`.
3. Laboratory files go in a folder named exactly `Laboratory N` (N is a number). Do not put files directly in `Laboratories`.
4. Empty folders keep a `.gitkeep` file so Git tracks them. Dot-files are hidden from the site.
5. Course folders are named `<CODE> - <Course Title>`, for example `CPE 013 - Logic Circuits and Design`.

Course details live in the two Course Intro files:

| File | Holds |
|---|---|
| `<CODE> Index.md` | Front matter (`code`, `course`, `section`, `term`, `instructor`), the **Class Schedule** table (Day, Time, Room), syllabus topics, assessments |
| `<CODE> Course Introduction.md` | Instructor and contact, policies, and the **Grading System** section with its percentage tables |

## Machine-readable file: `vault-structure.json`

The deploy workflow runs `.github/scripts/build_structure.py` and publishes the result next to the site as `vault-structure.json` (for example `https://mendozaroycpe.github.io/CPE22S1-VAULT/vault-structure.json`). It is rebuilt on every push to `main`. Locally: `cd site && npm run manifest` writes it to `site/public/`.

```jsonc
{
  "version": 1,
  "generated": "2026-12-16T03:00:00+00:00",
  "commit": "<git sha>",
  "headFolders": [ { "key": "intro", "name": "Course Intro", "holds": "..." }, ... ],
  "courses": [
    {
      "code": "CPE 013",            "slug": "CPE013",
      "title": "Logic Circuits and Design",
      "folder": "CPE 013 - Logic Circuits and Design",
      "section": "CPE21S1",         "term": "Second Semester SY 2026-2027",
      "instructor": "Engr. Lloyd Aldrin T. Pornobi",  // null if not yet known
      "email": "lloyd.pornobi@tip.edu.ph",             // null if not found
      "schedule": [ { "day": "Tuesday", "time": "7:30-10:30 AM", "room": "5424" } ],
      "grading":  [ { "section": "Grading System", "caption": "...", "columns": ["..."], "rows": [["..."]] } ],
      "intro":    { "index": "<path>", "introduction": "<path>" },
      "folders": {
        "intro":        { "path": "...", "files": [FILE] },
        "lectures":     { "path": "...", "raw": [FILE], "finalized": [FILE + lessonDate, topic], "reviewers": [FILE] },
        "seatworks":    { "path": "...", "files": [FILE] },
        "laboratories": { "path": "...", "labs": [ { "name": "Laboratory 1", "number": 1, "path": "...", "files": [FILE] } ], "loose": [FILE] },
        "quizzes":      { "path": "...", "files": [FILE] },
        "files":        { "path": "...", "files": [FILE] }
      },
      "counts": { "raw": 0, "finalized": 0, "reviewers": 0, "seatworks": 0, "laboratories": 0, "laboratoryFiles": 0, "quizzes": 0, "files": 0, "total": 0 }
    }
  ],
  "warnings": [ "files that break the convention, for example a file loose in Laboratories" ]
}
// FILE = { "name", "path", "ext", "size" (bytes), "date" (last commit, ISO) }
```

`grading` holds the grading tables exactly as written in the Course Introduction. They are copied, not interpreted, so the site decides how to show them. A course whose syllabus has no grading section has an empty list.

### Using it in a rebuilt site

```js
const base = 'https://mendozaroycpe.github.io/CPE22S1-VAULT/';
const data = await (await fetch(base + 'vault-structure.json')).json();
const course = data.courses.find(c => c.slug === 'CPE013');
course.folders.laboratories.labs.forEach(lab => console.log(lab.name, lab.files.length));
// A file's raw URL (for downloads or previews):
const raw = f => `https://raw.githubusercontent.com/MendozaRoycpe/CPE22S1-VAULT/main/${f.path.split('/').map(encodeURIComponent).join('/')}`;
```

The older `vault-manifest.json` (flat list of every file) is still published for the current dashboard.

## Adding things

| To add | Do this |
|---|---|
| A new laboratory | Create `Laboratories/Laboratory N/` and put the report and photos inside |
| A lecture | Put slides in `Lectures and Reviewers/Raw`; put the finished note in `Finalized` as `YYYY-MM-DD Topic.md` |
| A reviewer | Save a PDF or Word file in `Lectures and Reviewers/Reviewers` |
| A new course | Copy any course folder's six head folders, name it `<CODE> - <Title>`, and add the Index and Course Introduction to `Course Intro` |

## What changed (2026-12-16)

| Old location | New location |
|---|---|
| `<CODE> Index.md`, `<CODE> Course Introduction.md` (course root) | `Course Intro/` |
| `Lecture Notes/*.md` | `Lectures and Reviewers/Finalized/` |
| `Lecture Notes/*.pdf` (slides) | `Lectures and Reviewers/Raw/` |
| `Reviewers/` | `Lectures and Reviewers/Reviewers/` |
| `Assignments/` | `Seatworks/` |
| `Lab Activities/LAB n/` and `LABORATORIES/` | `Laboratories/Laboratory n/` |
| `Lab Activities/<loose files>` and loose lab PDFs at the course root | `Laboratories/Laboratory n/` (numbered in activity order) |
| `Quizzes and Exams/` | `Quiz and Exams/` |
| Seatwork and discussion PDFs that sat in `Files/` | `Seatworks/` |
| CPE 021A lecture sources in `Files/` (Chapter 1 slides, Chapter 1 PDF, DEBUG guide) | `Lectures and Reviewers/Raw/` |

The duplicate `CPE 013 - Logic Circuits and Design/LABORATORIES/LAB 3/Experiment No.3...pdf` was byte-identical to the copy in `Lab Activities/LAB 3` and was removed.

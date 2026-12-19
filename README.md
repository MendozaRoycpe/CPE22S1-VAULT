<div align="center">

# CPE22S1 · Academic Vault

**Course notes, syllabi, and study files for section CPE21S1**

`SY 2026–2027` · `Second Semester` · `10 courses` · `Obsidian-friendly`

### [🌐 Open the website](https://mendozaroycpe.github.io/CPE22S1-VAULT/)

<sub>Search every file, filter by course, preview notes, and switch to dark mode. It reads this repository live, so it stays current.</sub>

[Website code](#-website-code-where-it-is-and-what-it-does) · [Courses](#-courses) · [Timetable](#-timetable) · [How it's organized](#-how-the-vault-is-organized) · [Get started](#-get-started) · [Local models](#-using-this-vault-with-local-models) · [Git routine](#-git-routine)

</div>

---

## 🧩 Website code: where it is and what it does

The website is a **React** app built with **Vite**. GitHub Actions builds it and publishes it to GitHub Pages on every push to `main`. The source lives in [`site/`](site/); nothing in it is hand-copied into the published site.

| Location | What it does |
|---|---|
| [`site/index.html`](site/index.html) | Page shell: title, description, and dark theme set on the page, and the font link |
| [`site/src/main.jsx`](site/src/main.jsx) | Entry point; mounts the app into the page |
| [`site/src/App.jsx`](site/src/App.jsx) | Root component: page layout, file filters, preview window, mobile menu, `/` and `Esc` shortcuts |
| [`site/src/config.js`](site/src/config.js) | **The file you edit most:** term, section, course list, instructors, rooms, weekly class schedule |
| [`site/src/components/`](site/src/components/) | Screen parts: `Sidebar`, `Topbar`, `Stats`, `CourseGrid` (cards with Index, Intro, Labs, Folder links), `Schedule` (front-page hero with the live clock, current or next class, countdown, and the weekly timetable), `Recent`, `FileExplorer` (search and filters), `PreviewModal`, `Intro` (full-screen tree that turns into a QR code as you scroll, then hands over to the schedule), `Planner` + `GitHubSync` (tasks and notes saved to GitHub), `Share` (QR codes via [Every QR Code](https://github.com/AlbertAZ1992/every-qrcode), MIT), `Panels` (local-model guide, quick links), `Reveal`, `CountUp`, `ScrollUI` (scroll effects) |
| [`site/src/lib/`](site/src/lib/) | Logic without screens: `planner.js` (Tasks.md / Notes.md format and merge), `github.js` (GitHub Contents API client), `vault.js` (loads the file list, classifies files), `markdown.js` (safe Markdown preview with tables, callouts, wikilinks), `time.js` (Manila time helpers) |
| [`site/src/hooks/`](site/src/hooks/) | `useVault` (data loading), `useActiveSection` (sidebar highlight), `useNow` (Manila clock), `useScrollEffects` (progress bar, parallax, back-to-top), `useReveal`, `useSyncedList` (tasks/notes kept in step with GitHub) |
| [`site/src/styles.css`](site/src/styles.css) | Base styling, including dark mode and the phone layout |
| [`site/src/now-ui.css`](site/src/now-ui.css) | The Now UI-style layer, loaded last: dark palette, frosted-glass sidebar (hideable), floating top bar, pill buttons, rounded glass cards, the tree intro, and the planner |
| [`site/src/effects.css`](site/src/effects.css) | Scroll effects and visual polish: hero, progress bar, reveal-on-scroll, parallax shapes, back-to-top. Turned off for visitors who prefer reduced motion |
| [`site/public/404.html`](site/public/404.html) | Page shown for unknown addresses |
| [`.github/workflows/static.yml`](.github/workflows/static.yml) | Installs packages, builds `site/`, adds the file manifest, and deploys to Pages |
| [`.github/scripts/build_structure.py`](.github/scripts/build_structure.py) | Writes `vault-structure.json`: every course, its six head folders and files, plus instructor, schedule and grading tables. The data source for a rebuilt site (see [`STRUCTURE.md`](STRUCTURE.md)) |
| [`.github/scripts/build_manifest.py`](.github/scripts/build_manifest.py) | Writes `vault-manifest.json` (every vault file with size and last-commit date) so the site does not depend on GitHub API limits |
| [`site/legacy/`](site/legacy/) | Earlier single-file versions kept for reference: `dashboard-static.html` (previous dashboard), `ai_studio_code.html` (AI Studio draft), `index-redirect.html` |

**How it works.** The page runs tree, then schedule, then notes. Courses live in the side menu as a file cabinet and open inside the site. README, GitHub, GitHub sync, the phone QR code and the accent color picker are in **Settings** at the bottom of the side menu. QR codes use short links only (the library caps length), so a course QR opens this site with `#course=CPE021A`. The site loads `vault-manifest.json` (built at deploy time) to list files and falls back to the live GitHub API. Previews fetch files from `raw.githubusercontent.com`. Course folders and the schedule come from `config.js`.

**Tasks and notes (two-way GitHub sync).** The *Tasks and notes* section keeps assignments and notes in `Planner/Tasks.md` and `Planner/Notes.md`. Tasks use the Obsidian Tasks format (`- [ ] [CPE 013] Lab 3 📅 2026-12-20 ^id`). Without a token the page only reads them (and keeps your edits in the browser). To save to GitHub, press **Connect GitHub** and paste a fine-grained token limited to this repository with *Contents: Read and write*. The token stays in your browser. Edits are committed to `main` about 1.5 seconds after you make them; changes made on GitHub or in Obsidian appear on the next sync (page focus, every minute, or **Sync now**). Both sides are merged by item id, so a change on one side does not erase the other. Commits that only touch `Planner/` do not trigger a site rebuild.

**Run it on your computer** (needs Node.js 20 or newer):

```bash
cd site
npm install
npm run manifest   # builds the file list and structure from git
npm run dev        # http://localhost:5173
npm run build      # production build in site/dist
```

**Common edits:** change the term or a course in `site/src/config.js`; add a class slot to `SCHEDULE` in the same file. Commit to a branch and merge; the workflow redeploys. In **Settings → Pages**, the source must be **GitHub Actions**. More detail: [`site/README.md`](site/README.md).

## 📚 Courses

Each row opens the course folder, its Index (syllabus topics, assessments, note formats), and its Course Introduction.

| Course | Subject | Instructor | Days | Rooms | Open | Contents so far |
|---|---|---|---|---|---|---|
| **CPE 011A** | Database Management | Engr. Robin Valenzuela | Wed, Sat | 5218 | [Folder](<CPE 011A - Database Management/>) · [Index](<CPE 011A - Database Management/Course Intro/CPE 011A Index.md>) · [Intro](<CPE 011A - Database Management/Course Intro/CPE 011A Course Introduction.md>) | Syllabus pending |
| **CPE 013** | Logic Circuits and Design | Engr. Lloyd Aldrin T. Pornobi | Tue, Thu | 5424, 5426 | [Folder](<CPE 013 - Logic Circuits and Design/>) · [Index](<CPE 013 - Logic Circuits and Design/Course Intro/CPE 013 Index.md>) · [Intro](<CPE 013 - Logic Circuits and Design/Course Intro/CPE 013 Course Introduction.md>) | Syllabus, 3 notes, reviewer, 3 laboratories |
| **CPE 015A** | Optimization Techniques | Engr. Ji Han Gang | Sat | 5310A | [Folder](<CPE 015A - Optimization Techniques/>) · [Index](<CPE 015A - Optimization Techniques/Course Intro/CPE 015A Index.md>) · [Intro](<CPE 015A - Optimization Techniques/Course Intro/CPE 015A Course Introduction.md>) | Syllabus pending |
| **CPE 021A** | Computer Architecture and Organization | Engr. Leah Belaya | Fri | 3201 | [Folder](<CPE 021A - Computer Architecture and Organization/>) · [Index](<CPE 021A - Computer Architecture and Organization/Course Intro/CPE 021A Index.md>) · [Intro](<CPE 021A - Computer Architecture and Organization/Course Intro/CPE 021A Course Introduction.md>) | Syllabus, 4 notes, lab guide, 2 laboratories |
| **CPE 111** | IoT and Applications | Engr. Lloyd Aldrin Pornobi | Wed, Fri | 5424, 5426 | [Folder](<CPE 111 - IoT and Applications/>) · [Index](<CPE 111 - IoT and Applications/Course Intro/CPE 111 Index.md>) · [Intro](<CPE 111 - IoT and Applications/Course Intro/CPE 111 Course Introduction.md>) | Syllabus pending, 2 laboratories |
| **CPE 18A** | Emerging Technologies 1 in CPE | Engr. Ji Han Gang | Wed | 3201 | [Folder](<CPE 18A - Emerging Technologies 1 in CPE/>) · [Index](<CPE 18A - Emerging Technologies 1 in CPE/Course Intro/CPE 18A Index.md>) · [Intro](<CPE 18A - Emerging Technologies 1 in CPE/Course Intro/CPE 18A Course Introduction.md>) | Syllabus, 2 laboratories |
| **CPE 302** | Computer Networks | Noel Jason Lusung | Sat | 5202, 5206 | [Folder](<CPE 302 - Computer Networks/>) · [Index](<CPE 302 - Computer Networks/Course Intro/CPE 302 Index.md>) · [Intro](<CPE 302 - Computer Networks/Course Intro/CPE 302 Course Introduction.md>) | Syllabus pending, 4 laboratories |
| **GEC 002** | Reading in Philippine History | Dr. Ernesto Pamo, LPT | Tue, Thu | 5402 | [Folder](<GEC 002 - Reading in Philippine History/>) · [Index](<GEC 002 - Reading in Philippine History/Course Intro/GEC 002 Index.md>) · [Intro](<GEC 002 - Reading in Philippine History/Course Intro/GEC 002 Course Introduction.md>) | Grading notes, syllabus pending |
| **MATH 020** | Numerical Methods | Jose Grayson Atun | Tue, Thu | 5306 | [Folder](<MATH 020 - Numerical Methods/>) · [Index](<MATH 020 - Numerical Methods/Course Intro/MATH 020 Index.md>) · [Intro](<MATH 020 - Numerical Methods/Course Intro/MATH 020 Course Introduction.md>) | Syllabus pending |
| **PATHFIT 4** | PathFit 4 | Not yet provided | Fri | 2F | [Folder](<PATHFIT 4 - PathFit 4/>) · [Index](<PATHFIT 4 - PathFit 4/Course Intro/PATHFIT 4 Index.md>) · [Intro](<PATHFIT 4 - PathFit 4/Course Intro/PATHFIT 4 Course Introduction.md>) | Syllabus pending |

<sub>Contents column is a snapshot as of December 4, 2026. The dashboard always shows the live file list.</sub>

<details>
<summary><strong>Other repository materials</strong></summary>

- [Schedules of friends](<SCHEDS OF FRIENDS/>): personal scheduling material; see the privacy note before sharing it.

</details>

## 🗓️ Timetable

<details>
<summary><strong>Weekly timetable</strong> (Monday has no classes)</summary>

| Day | Time | Course | Room |
|---|---|---|---|
| Tuesday | 7:30–10:30 AM | CPE 013 | 5424 |
| Tuesday | 10:30 AM–12:00 PM | MATH 020 | 5306 |
| Tuesday | 12:00–1:30 PM | GEC 002 | 5402 |
| Wednesday | 7:30–10:30 AM | CPE 18A | 3201 |
| Wednesday | 10:30 AM–1:30 PM | CPE 111 | 5424 |
| Wednesday | 1:30–4:30 PM | CPE 011A | 5218 |
| Thursday | 7:30–10:30 AM | CPE 013 | 5426 |
| Thursday | 10:30 AM–12:00 PM | MATH 020 | 5306 |
| Thursday | 12:00–1:30 PM | GEC 002 | 5402 |
| Friday | 7:30–10:30 AM | CPE 021A | 3201 |
| Friday | 10:30 AM–12:30 PM | CPE 111 | 5426 |
| Friday | 1:30–3:30 PM | PATHFIT 4 | 2F |
| Saturday | 7:30–10:30 AM | CPE 011A | 5218 |
| Saturday | 10:30 AM–12:30 PM | CPE 302 | 5202 |
| Saturday | 1:30–4:30 PM | CPE 302 | 5206 |
| Saturday | 4:30–7:30 PM | CPE 015A | 5310A |

Verify rooms and times against the official schedule.

</details>

## 🗂️ How the vault is organized

Every course folder has the same six head folders (full rules and the JSON the site reads: [`STRUCTURE.md`](STRUCTURE.md)):

| Folder | What goes in it |
|---|---|
| `Course Intro/` | `<CODE> Course Introduction.md` (instructor, policies, grading) and `<CODE> Index.md` (class schedule, syllabus topics, assessments, note formats) |
| `Lectures and Reviewers/` | `Raw/` (slides, handouts), `Finalized/` (one note per class, named `YYYY-MM-DD Topic`, with Persons, Dates, and Events), `Reviewers/` (PDF or Word) |
| `Seatworks/` | Seatworks, assignments, discussions |
| `Laboratories/` | One folder per lab: `Laboratory 1`, `Laboratory 2`, ... |
| `Quiz and Exams/` | Quiz and exam files |
| `Files/` | Miscellaneous files of any kind |

Outside the course folders: `Planner/` holds `Tasks.md` and `Notes.md`, written by the dashboard and editable in Obsidian.

<details>
<summary><strong>After every class</strong></summary>

1. Add the slides to `Lectures and Reviewers/Raw`, then the finished note to `Lectures and Reviewers/Finalized`, following the format in the course Index.
2. Add new quiz, exam, or submission dates to the Assessments table in the Index.

</details>

<details>
<summary><strong>Before a quiz or exam</strong></summary>

1. Build a reviewer in `Lectures and Reviewers/Reviewers` from your lecture notes.
2. Save it as a PDF or Word file in the same folder.

</details>

## 🚀 Get started

**Browse online:** use the [dashboard](https://mendozaroycpe.github.io/CPE22S1-VAULT/) or the course table above.

**Open in Obsidian:**

1. Install [Obsidian](https://obsidian.md/).
2. Clone the repository outside any cloud-synced folder (OneDrive can cause file conflicts):

```bash
git clone https://github.com/MendozaRoycpe/CPE22S1-VAULT.git
```

3. In Obsidian, choose **Open folder as vault** and select the cloned folder.
4. Open a course Index note, for example `CPE 013 Index`.

## 🤖 Using this vault with local models

This repository is a collection of documents, not a database or API. A local model or retrieval tool may need to parse and index the files first.

1. Clone or update the repository on the machine that runs the tool.
2. Select one course folder, or the whole vault, as the document source.
3. If the tool supports retrieval-augmented generation (RAG), let it index the supported files locally.
4. Ask with a course or file scope, and verify answers against the source documents.

For better retrieval, keep notes in text-readable formats, keep descriptive filenames, and start from each course's Index. Support for PDFs, slides, and images depends on the tool. This README exposes no model endpoint and holds no credentials.

## 🔁 Git routine

1. Changes made by Claude arrive as a branch. Merge its pull request on GitHub, then run `git pull` in your vault.
2. Run `git pull` before you edit and before every push.
3. Stage and commit: `git add .` then `git commit -m "Describe the change"`, then `git push`.

- Do not use `git push --force`. It deletes remote-only changes.
- Obsidian settings (`.obsidian/`) are not committed.
- Encode parentheses in Markdown URLs as `%28` and `%29`.

## 🔒 Privacy & safe use

This repository is public and feeds the GitHub Pages dashboard. Before adding files, check them for personal schedules, contact details, student records, credentials, API keys, and private links. Do not commit passwords, tokens, or webhook URLs. Only share material you are allowed to share.

---

<div align="center">
<sub>CPE21S1 · Second Semester, SY 2026–2027</sub>
</div>

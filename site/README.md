# Academic Vault website (`site/`)

React + Vite source for the website at <https://mendozaroycpe.github.io/CPE22S1-VAULT/>.
The main README at the repository root has the summary table; this file has the working details.

## Layout

```
site/
├─ index.html            page shell + early theme script
├─ package.json          dependencies and scripts
├─ vite.config.js        base './' so the site works under /CPE22S1-VAULT/
├─ public/
│  └─ 404.html           not-found page (copied as-is)
├─ src/
│  ├─ main.jsx           mounts <App />
│  ├─ App.jsx            page flow (tree, schedule, notes), side menu, library, dialogs
│  ├─ config.js          term, courses, instructors, rooms, weekly schedule
│  ├─ styles.css         base CSS (light, dark, mobile)
│  ├─ now-ui.css         Now UI-style layer: dark palette, glass sidebar, intro, planner
│  ├─ site.css           website layer: course list, settings menu, library, quick note
│  ├─ effects.css        scroll effects, hero, polish; reduced-motion safe
│  ├─ components/        Sidebar, SettingsMenu, Topbar, Intro (tree), Schedule, Planner,
│  │                     QuickNote, Library (cabinet + reader), FilePreview, Modal,
│  │                     GitHubSync, Share (QR), Panels, Icons, Reveal, ScrollUI
│  ├─ hooks/             useVault, useActiveSection, useNow,
│  │                     useScrollEffects, useReveal, useSyncedList
│  └─ lib/               vault.js, structure.js, accent.js, markdown.js, time.js, planner.js, github.js, colors.js
└─ legacy/               earlier single-file dashboards, not part of the build
```

## Scripts

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run manifest` | Write `public/vault-manifest.json` and `public/vault-structure.json` from git (run before `dev` or `preview`) |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve `dist/` locally |

`vault-manifest.json`, `vault-structure.json` and `dist/` are not committed. The deploy workflow regenerates both.

## Data flow

1. On load, `lib/vault.js` fetches `vault-manifest.json` (path, size, last-commit date per file).
2. If that fails it uses the GitHub tree API (about 60 requests per hour per visitor).
3. **Refresh** reverses the order: API first, then manifest.
4. Files in dot-folders and everything under `site/` are excluded.
5. Previews read `raw.githubusercontent.com`. Markdown goes through `marked`, then `DOMPurify`, so embedded scripts are removed.

## Page flow and menus

1. **Tree** (`Intro.jsx`) at the very top, then the **schedule**, then **Notes and tasks**.
2. **Side menu** (hide or show with the round button): page links, a **File cabinet** button, one entry per course, and **Settings** at the bottom.
3. **Settings** (`SettingsMenu.jsx`): accent color, GitHub sync, phone QR, local model guide, and links to the README, repository, commits and Obsidian.
4. **Quick note** (`QuickNote.jsx`): the round pencil button at the bottom right adds a note from anywhere and has a "Go to notes" shortcut. It shares the notes list with the Notes section, so both stay in sync.

## Course library

`components/Library.jsx` is the panel that pulls out from the side menu.

- **Cabinet:** folders fan out one by one. *By folder* lists the six head folders, each holding the courses. *By course* lists the courses, each holding the six folders. Opening a folder slides its list down. The animation is plain CSS (`drawerOut`, `fileIn`, `rowIn` in `site.css`).
- **Reader:** a course opens with a rail of its six folders, the files in the chosen folder (lectures grouped as Raw / Finalized notes / Reviewers, laboratories grouped as Laboratory 1..n), and a preview pane (`FilePreview.jsx`). Markdown, images and text show inline. PDFs, Office files and archives get "Open on GitHub" and "Download" buttons.
- `lib/structure.js` groups the flat file list into those folders using `FOLDERS` in `config.js`.
- A link such as `#course=CPE021A` (used by the QR codes) opens that course directly.

## Accent color

`lib/accent.js` sets `--orange`, `--orange-2`, `--accent-rgb`, `--accent-2-rgb` and `--on-accent` on `<html>` and saves the choice in `localStorage` (`vault-accent`). `main.jsx` applies it before the first render. Presets are listed in `ACCENTS`; the rainbow swatch opens a custom color picker. Dark remains the only theme.

## Scroll effects

`hooks/useScrollEffects.js` runs one passive scroll listener and writes two CSS variables on `<html>`: `--progress` (0 to 1, drives the top bar) and `--scroll-y` (px, drives the parallax shapes in the hero). `hooks/useReveal.js` adds `.is-visible` the first time a `.reveal` element enters the viewport. All of it is disabled in `effects.css` under `prefers-reduced-motion: reduce`.

## Intro (tree) and scroll transition

`components/Intro.jsx` is a 240vh section with a pinned 100vh stage. A scroll listener writes `--intro` (0 to 1) on the section; CSS in `now-ui.css` scales, moves, and fades the tree and the title from that value. At about 42% the component switches the Every QR Code scene from `model` (tree) to `qr`, which plays the library's own morph, and switching back reverses it. Without WebGPU (or with reduced motion, or if the renderer fails) a CSS fallback is shown instead.

## Tree mode (3D descent) and the flat fallback

`App.jsx` picks a mode once at load with `lib/webgl.js` `treeMode()`: `'tree'` when WebGL 2 is available and the visitor has not asked for reduced motion, otherwise `'flat'` (the older page: `Intro`, `Schedule`, `Planner`). If the 3D scene throws while starting, `TreeSite` calls `onFail` and the page drops to flat.

In tree mode `components/tree/TreeSite.jsx` is a 700vh section (500vh on phones) with a sticky stage. Scroll progress `p` (0 to 1) is written to a ref and drives one camera path (`lib/descent.js`): canopy 0 to 0.3, trunk 0.3 to 0.62, roots 0.62 to 1. `TreeCanvas.jsx` owns the WebGL canvas and the single render loop; it creates a fresh canvas per mount and disposes the renderer on unmount. `scene.js` builds the tree procedurally from `lib/treeLayout.js` (seeded, so the tree is the same every visit) and loads `three` lazily, so it is a separate chunk (about 765 kB, 196 kB gzip) that the flat page never downloads.

The schedule is the canopy: one branch per weekday, one leaf per class meeting (`CanopyPanel.jsx`). Each leaf has a real HTML label that is pinned to its 3D position every frame, so the text stays selectable, focusable, and readable by screen readers. The class on now gets an accent ring and the next one a dashed ring, using the same rule as the flat schedule (`classifyDay`).

Tests for the pure parts (`webgl`, `descent`, `treeLayout`) run with `npm test`. The scene itself is checked in a browser: Chromium with `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader` gives a software WebGL 2.

## Tasks and notes

- Files: `Planner/Tasks.md` and `Planner/Notes.md` (formats described at the top of `src/lib/planner.js`).
- `hooks/useSyncedList.js`: edits save to the browser at once, then push to GitHub after 1.5 s. Every sync reads GitHub first, merges with `merge3` (last synced copy as base), and writes only if something changed. A 409 conflict is retried up to three times.
- `lib/github.js`: GitHub Contents API (`GET`/`PUT /repos/{owner}/{repo}/contents/{path}`). The token lives in `localStorage` under `vault-gh-token`.
- The workflow ignores pushes that only change `Planner/**`.

## QR codes

`components/Share.jsx` loads `@every-qrcode/react` on demand (it ships WebGPU code, so it is a separate download). Browsers without WebGPU get a normal SVG QR code. The library accepts short links only, so course targets use `#course=<CODE without spaces>` on the site address; `App.jsx` reads that hash and opens the course in the library.

## Changing things

| Goal | Edit |
|---|---|
| Term shown in the sidebar, intro, and footer | `TERM`, `TERM_SHORT` in `src/config.js` |
| Add or rename a course | `COURSES` in `src/config.js` (and create the folder in the repo) |
| Add a class slot | `SCHEDULE` in `src/config.js` (24-hour times, Philippine time) |
| Rename a head folder | `FOLDERS` in `site/src/config.js` (and `HEAD_FOLDERS` in `.github/scripts/build_structure.py`) |
| Accent color presets | `ACCENTS` in `src/lib/accent.js` |
| Colors and spacing | CSS variables at the top of `src/now-ui.css` |

## Deployment

`.github/workflows/static.yml` runs on every push to `main`: `npm ci`, `npm run build`, adds the manifest and `vault-structure.json` (see [`STRUCTURE.md`](../STRUCTURE.md)), copies `index.html` to `dashboard.html` (keeps the old link working), and deploys `site/dist`. **Settings → Pages → Source** must be **GitHub Actions**.

## Legacy files

- `legacy/dashboard-static.html`: the previous single-file dashboard, kept for reference.
- `legacy/ai_studio_code.html`: the earlier AI Studio draft.
- `legacy/index-redirect.html`: the old root redirect page.

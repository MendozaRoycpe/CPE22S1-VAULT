# Academic Vault website (`site/`)

React + Vite source for the dashboard at <https://mendozaroycpe.github.io/CPE22S1-VAULT/>.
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
│  ├─ App.jsx            layout and shared state (filters, preview, menu)
│  ├─ config.js          term, courses, instructors, rooms, weekly schedule
│  ├─ styles.css         base CSS (light, dark, mobile)
│  ├─ effects.css        scroll effects, hero, polish; reduced-motion safe
│  ├─ components/        Sidebar, Topbar, Stats, CourseGrid, Schedule, Recent,
│  │                     FileExplorer, PreviewModal, Share (QR), Panels, Icons,
│  │                     Reveal, CountUp, ScrollUI
│  ├─ hooks/             useVault, useTheme, useActiveSection, useNow,
│  │                     useScrollEffects, useReveal
│  └─ lib/               vault.js, markdown.js, time.js
└─ legacy/               earlier single-file dashboards, not part of the build
```

## Scripts

| Command | Purpose |
|---|---|
| `npm install` | Install dependencies |
| `npm run manifest` | Write `public/vault-manifest.json` from git (run before `dev` or `preview`) |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Production build into `dist/` |
| `npm run preview` | Serve `dist/` locally |

`vault-manifest.json` and `dist/` are not committed. The deploy workflow regenerates both.

## Data flow

1. On load, `lib/vault.js` fetches `vault-manifest.json` (path, size, last-commit date per file).
2. If that fails it uses the GitHub tree API (about 60 requests per hour per visitor).
3. **Refresh** reverses the order: API first, then manifest.
4. Files in dot-folders and everything under `site/` are excluded.
5. Previews read `raw.githubusercontent.com`. Markdown goes through `marked`, then `DOMPurify`, so embedded scripts are removed.

## Scroll effects

`hooks/useScrollEffects.js` runs one passive scroll listener and writes two CSS variables on `<html>`: `--progress` (0 to 1, drives the top bar) and `--scroll-y` (px, drives the parallax shapes in the hero). `hooks/useReveal.js` adds `.is-visible` the first time a `.reveal` element enters the viewport. All of it is disabled in `effects.css` under `prefers-reduced-motion: reduce`.

## QR codes

`components/Share.jsx` loads `@every-qrcode/react` on demand (it ships WebGPU code, so it is a separate download). Browsers without WebGPU get a normal SVG QR code. The library accepts short links only, so course targets use `#course=<CODE without spaces>` on the dashboard address; `App.jsx` reads that hash and filters the file list.

## Changing things

| Goal | Edit |
|---|---|
| Term shown in the sidebar and footer | `TERM`, `TERM_SHORT` in `src/config.js` |
| Add or rename a course | `COURSES` in `src/config.js` (and create the folder in the repo) |
| Add a class slot | `SCHEDULE` in `src/config.js` (24-hour times, Philippine time) |
| Show a Labs link on a course | `lab: true` on that course in `COURSES` |
| Colors and spacing | CSS variables at the top of `src/styles.css` |

## Deployment

`.github/workflows/static.yml` runs on every push to `main`: `npm ci`, `npm run build`, adds the manifest, copies `index.html` to `dashboard.html` (keeps the old link working), and deploys `site/dist`. **Settings → Pages → Source** must be **GitHub Actions**.

## Legacy files

- `legacy/dashboard-static.html`: the previous single-file dashboard, kept for reference.
- `legacy/ai_studio_code.html`: the earlier AI Studio draft.
- `legacy/index-redirect.html`: the old root redirect page.

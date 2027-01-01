# Academic Vault 3D tree site: design

Date: 2027-01-01. Status: approach and design approved by Narberal in conversation; this document written for plan-making.

## Intent
Narberal wants the site to feel like a place he moves through, not a page he scrolls. He wants to travel down through a tree: the canopy shows the class schedule, the trunk shows the tasks and notes he still needs, and the roots are his courses. Opening a course grows branches for its six folders, each with a preview and a link to open the file. Purpose: reach what he needs for a class quickly, and have a site that is enjoyable to open.

## Goals
- One continuous descent through a 3D tree driven by scroll (swipe on phones).
- Canopy: schedule as branches (one per weekday with classes) and leaves (one per class meeting: course code, time, room). "Now" and "next" meetings stand out.
- Trunk: open tasks and recent notes, readable as normal text panels; adding and ticking tasks and adding notes still works and still syncs to GitHub.
- Roots: one root per course (10). Selecting a course grows six folder branches (Course Intro, Lectures and Reviewers, Seatworks, Laboratories, Quiz and Exams, Files). Each folder shows a preview and an open link to the existing in-site file reader.
- Branches and leaves come from real data (courses, timetable, file list, planner), so they change when the repository changes.
- Works on any browser with WebGL 2 (current three.js no longer supports WebGL 1); lighter scene on phones.
- Keep the side menu (course list, file cabinet, settings), accent color, quick-note button, GitHub sync, phone QR (in Settings) and deep link `#course=CPE021A`.

## Non-goals
- No server; the site stays static on GitHub Pages.
- No hand-made 3D model assets.
- No change to the vault folder layout, the notes' content, or the sync logic.
- No new accounts, analytics or third-party hosted services.

## Anti-goals (a failure even if it technically works)
- Text that is hard to read or to select, or tasks and notes that cannot be edited.
- A scene that stutters on his phone, or hides the way to a file.
- Losing the flat page for visitors without WebGL, or with reduced-motion set.
- Any step that puts the GitHub token anywhere except the browser's own storage.

## Constraints
- Site stack: Vite, React 19, current dark glass styling, accent color variables (`--orange`, `--accent-rgb`).
- Hosted on GitHub Pages (relative asset paths, `base: './'`).
- Data available at load: vault file list with folders and dates, timetable and courses in `site/src/config.js`, planner tasks and notes (synced list hook).
- Workspace test browser has software WebGL 2 but no WebGPU; verification is by screenshots at set scroll positions.
- The repo root must show only courses, so docs live under `site/`.

## Approaches considered
1. **Generated tree in the browser with three.js (WebGL)** with HTML panels overlaid. Works on any WebGL browser, data-driven, testable here. Adds a three.js dependency. **Chosen.**
2. Keep the current WebGPU tree/QR scene. Cannot fly through it or grow branches per course; needs WebGPU. Rejected.
3. Pre-made tree model (glTF) with a camera path. Better modelling, but no asset source and no way to make data-driven branches. Rejected.

Fallback kept: the current flat page for no-WebGL and reduced-motion visitors.

## Decided with Narberal
- Order top to bottom: canopy (schedule), trunk (tasks and notes), roots (courses), then folder branches on click.
- Movement by scrolling down through the tree, which swallows the frame.
- Course click grows folder branches with preview plus a link to the file.
- The tree-to-QR morph is dropped; the phone QR stays in Settings.

## Left to the builder (my calls, not his)
- Data source: keep deriving everything from the course list, timetable and the vault file list the site already loads. `vault-structure.json` is published but the site does not fetch it today; add a small fetch only if a needed field (instructor email, grading) is missing.
- Empty folders: show the folder branch with a "nothing here yet" leaf, so the structure looks the same for every course.
- Side-menu course clicks and the `#course=` link: fly the camera to that root and open the course.
- Tree geometry and look: procedural trunk and branch curves, leaf shapes, root layout, lighting, colors tied to course colors and the accent.
- Scroll mapping: camera path length, easing, section boundaries, and "snap to section" behaviour.
- Leaf content and size: schedule leaves show code, time and room; now/next highlighting from the existing clock hook.
- Preview content per folder: the latest or first readable file (markdown rendered text, image thumbnail, PDF/Office shown as file card) through the existing file reader.
- Tasks and notes panels: reuse the existing planner components, restyled for the trunk.
- Mobile tier: lower geometry counts, no post effects, cap pixel ratio.
- Accessibility: keyboard navigation through sections and course list, text alternatives for the scene, reduced-motion fallback, and side menu links that jump to each section.
- Performance budget: target 60 fps desktop and 30 fps on a mid-range phone; lazy-load three.js so the flat page and menu show first.
- Testing: screenshot checks at canopy, trunk, roots and an opened course, at 1280 and 390 px wide, no console errors.
- Delivery: work on a branch, pull request for Narberal to merge; stages are scene and camera with schedule, then trunk panels, then roots and folders.

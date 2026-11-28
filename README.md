# Connor Brooks — personal website

A plain static site (HTML + CSS + JS, no build step) ready for GitHub Pages.

## Preview locally
Double-click `index.html`, or for a closer match to GitHub Pages run
`python -m http.server` in this folder and open http://localhost:8000.

## Editing content
**All content lives in `js/data.js`.** Edit it and refresh.

- Search the file for `TODO` to find every placeholder or guess. TODO text
  also shows on the page as a small red **TODO** badge so nothing slips through.
- **Photos:** put files in `images/` (e.g. `images/headshot.jpg`,
  `images/projects/joykey.jpg`, `images/gallery/expo.jpg`) and set the `photo`,
  `image` or `src` fields. Empty fields show a placeholder box.
- **Projects:** `repo`, `demo` and `report` links are optional; buttons only
  appear when filled in. `award` adds a 🏆 ribbon and the "Award winners" filter.
  `featured: true` sorts it first.
- **3D models:** put an `.stl` in `models/` and add `model: "models/name.stl"` to a
  project. It gets a "3D model" button with an interactive viewer and a download link.
  The viewer only works on the live site or `python -m http.server`, not when
  double-clicking `index.html`.
- **Photo crop:** cards crop photos to 16:9 from the center. Add
  `imagePosition: "center 20%"` to a project to keep a different part in view.
- **Resume:** the Resume button opens `Brooks_Connor_Resume.pdf`. To update it,
  replace that file (keep the same name).
- **Home page buttons:** the `links` list in `profile` (Resume, LinkedIn, GitHub, Email).
- **Lab reports:** copy the template in the "Lab reports" part of `projects`, drop the
  PDF in `lab-reports/` and set `report: "lab-reports/your-file.pdf"`. A "Lab reports"
  filter appears once at least one exists.
- **Timeline:** entries in `timeline` with `kind` of `work`, `education`,
  `leadership`, `award` or `project`. Sorted automatically by `start`.

## Publishing on GitHub Pages
1. Create a repo (named `<your-username>.github.io` for a root URL, or anything
   else for `username.github.io/repo-name`).
2. Push these files to the `main` branch.
3. Repo → Settings → Pages → Source: "Deploy from a branch", `main` / `(root)`.

## Structure
```
index.html        page skeleton
css/style.css     all styling (light + dark theme)
js/data.js        ← your content
js/main.js        rendering, search and filters
images/           photos (projects/, gallery/)
lab-reports/      PDFs for lab reports
```

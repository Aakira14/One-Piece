# One Piece — Straw Hat Crew

A static website built with HTML, CSS, and vanilla JavaScript.

## Project structure

- `index.html` — page entry point
- `css/style.css` — page styles
- `js/script.js` — crew navigation, splash button, and effects
- `assets/images/` — images used by the page
- `tools/` — optional image-processing utility (not needed to deploy)

Keep image filenames and references in `index.html` and `css/style.css` exactly cased; Vercel uses a case-sensitive filesystem.

## Run locally

From this folder, run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to Vercel

Import this repository into Vercel and use:

- Framework Preset: **Other**
- Root Directory: repository root (`.`)
- Build Command: leave blank
- Output Directory: `.`

The site is static and needs no build step. The three local OST recordings remain excluded from GitHub; their player controls are not part of the page.

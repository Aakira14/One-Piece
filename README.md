# One Piece — Straw Hat Crew

A static website built with HTML, CSS, and vanilla JavaScript.

## Run locally

From this folder, run:

```powershell
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy to Vercel

Import this GitHub repository into Vercel and use these project settings:

- Framework Preset: **Other**
- Root Directory: repository root (`.`)
- Build Command: leave blank
- Output Directory: `.`

The site files and their image assets stay together in the repository root. Keep file names and references in `index.html` and `style.css` exactly cased; Vercel uses a case-sensitive filesystem.

The three local OST recordings are excluded from GitHub. The page does not include their player controls.

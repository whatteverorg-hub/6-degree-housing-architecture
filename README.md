# 6 Degree – Housing & Architecture

A responsive React + TypeScript + Vite website using the supplied 6 Degree project photographs.

## Run locally

1. Install Node.js 20 or newer.
2. Extract this ZIP.
3. Open a terminal in the extracted folder.
4. Run:

```bash
npm install
npm run dev
```

5. Open the local URL shown by Vite (usually http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Create a GitHub repository and upload the contents of this folder (not the ZIP itself).
2. Ensure the default branch is named `main`.
3. Open **Settings → Pages** and set the source to **GitHub Actions**.
4. Push to `main`. The included `.github/workflows/deploy.yml` builds and deploys the site automatically.

The Vite `base: "./"` setting supports repository subpaths on GitHub Pages.

## Images

The seven supplied Google Maps photo screenshots have been cropped to remove the viewer overlays and lightly enhanced. They are stored locally in `public/images/`; the site does not depend on external stock-photo URLs for its portfolio images.

Note: The project titles and descriptions are presentation labels based on the visible photographs; no unprovided project dimensions, completion years, or client names are asserted.

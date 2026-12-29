# Mohammed Athal — Portfolio (محمد عذال)

Bilingual (Arabic RTL default / English LTR) React portfolio.

## Run
    npm install
    npm run dev      # http://localhost:5173
    npm run build    # static site in dist/ — upload to Netlify, Vercel, GitHub Pages, etc.

## Edit content
- `src/config/site.js` — Instagram URL + handle (empty = "coming soon" state)
- `src/data/projects.js` — every project: text, features, cover, gallery, URL, status
- `src/i18n/strings.js` — all interface text in Arabic and English
- `public/assets/projects/` — images (WebP/AVIF)

## Add a project
Append one entry to `projects.js` and drop its images in `public/assets/projects/`.
Cards, the detail page (`#project-<id>`) and next/previous links are generated automatically.

## Screenshots
Covers are original brand artwork, not screenshots. Add real screenshots to each
project's `gallery` array; until then the page shows a "screenshots coming soon" state.

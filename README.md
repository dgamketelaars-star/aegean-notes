# Aegean Notes

A personal blog about living in Greece: island life, culture, food and practical tips. It's a portfolio project; the author and stories are fictional.

**Live demo:** https://dgamketelaars-star.github.io/aegean-notes/

## What's in it

- **12 stories in four topics.** All content lives in one typed data file (`src/data/posts.ts`). Listings, topic pages, search, related stories and reading times are all derived from it.
- **Article pages.** A table of contents that follows your scroll position, a reading-progress bar, sharing through the native share sheet (or copy-link as a fallback), and related stories.
- **Search.** Instant, accent-insensitive search across titles, excerpts and full text. The query is kept in the URL so results can be shared.
- **Light and dark mode.** Follows the system setting, remembers your choice, and doesn't flash on load.
- **Accessible.** Skip link, landmarks, one `h1` per page, labelled forms with inline errors, visible focus, 44 px touch targets and per-page document titles.

## Stack

React 18 · TypeScript · Vite · React Router · Tailwind CSS (+ typography) · next-themes · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/aegean-notes/
npm run build
```

Every push to `main` builds and deploys to GitHub Pages through `.github/workflows/deploy.yml`. The same code also deploys to Netlify at the site root; `vite.config.ts` picks the base path from the `NETLIFY` environment variable. The workflow copies `index.html` to `404.html`, so deep links work.

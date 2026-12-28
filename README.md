# Aegean Notes

A personal blog about living in Greece: island life, culture, food and practical tips.

> **Demo website.** The author, stories and photos are fictional sample content. Built as a UX and front-end portfolio project; nothing you enter is sent or stored.

**[▶ View the live demo](https://dgamketelaars-star.github.io/aegean-notes/)**

<p align="center"><img src="docs/preview.jpg" alt="The blog on desktop and phone, with a featured story about Santorini" width="860"></p>

## The brief

A content-driven site where reading comes first. Visitors should find a story that interests them quickly, read it comfortably on any screen, and be led on to the next one.

## UX decisions

- **Readable by default.** A calm type scale, a comfortable line length and generous spacing, in light and dark mode.
- **Orientation in long articles.** A table of contents that follows your scroll position and a reading-progress bar show where you are and how much is left.
- **Several ways in.** A featured story, four topics, related stories under each article and instant search, so every page leads to the next read.
- **Shareable state.** The search query lives in the URL, so a set of results can be shared or bookmarked.

## What's in it

- **12 stories in four topics:** all content in one typed data file; listings, topic pages, search, related stories and reading times are derived from it.
- **Article pages:** table of contents, reading progress, native share sheet with copy-link fallback.
- **Search:** instant and accent-insensitive across titles, excerpts and full text.
- **Light and dark mode:** follows the system, remembers your choice, no flash on load.

## Quality

- **Accessible:** skip link, semantic landmarks, one `h1` per page, visible keyboard focus, AA colour contrast, 44 px touch targets, labelled form fields and support for `prefers-reduced-motion`.
- **Tested:** 17 end-to-end checks in [`e2e/`](e2e/) run the production build in a real browser with Playwright, on desktop and phone widths. They cover a crawl of every internal page (no dead links, a unique title per page), search, topic filters, the article table of contents, dark mode that survives a reload, the contact and newsletter forms and the phone menu, along with keyboard focus, touch target size, horizontal overflow and console errors.
- **Responsive:** designed mobile-first and checked from 390 px phones to 1440 px desktops.

## Stack

React 18 · TypeScript · Vite · React Router · Tailwind CSS (+ typography) · next-themes · lucide icons

## Run locally

```bash
npm install
npm run dev      # http://localhost:8080/aegean-notes/
npm run build    # production build in dist/
```

To run the end-to-end tests:

```bash
npx playwright install chromium   # once
npm run build
npm run test:e2e                  # starts a preview server and runs the checks
npm run test:e2e -- <url>         # or test a deployed copy, e.g. the live demo
```

Every push to `main` builds and publishes the site to GitHub Pages through `.github/workflows/deploy.yml`.

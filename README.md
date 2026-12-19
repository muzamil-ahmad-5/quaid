# QUAID ARCHIVE

> *Discover the Man. Understand the Vision. Preserve the Legacy.*

A source-verified digital historical museum celebrating the **150th birth anniversary of Quaid-e-Azam Muhammad Ali Jinnah (1876–2026)**, created for the **Coding Hawks — BUILD FOR QUAID** competition.

**Created and Developed by Muzamil Ahmad.**

## Highlights & Pages

- **Home (`/`)** — Cinematic hero with authentic 1945 portrait, scroll-linked parallax & animated counters, 150th anniversary badge, milestones, timeline preview, featured speeches, verified quotations, vision pillars, photo gallery preview, and archive portals.
- **Complete Biography (`/biography`)** — 12 originally written, source-linked chapters with sticky chapter navigation, reading times, and unique uncropped archival & landmark photographs.
- **Interactive Timeline (`/timeline`)** — 22 historical milestones (1876–1948) with a scroll-drawing Antique Gold timeline spine, era & category filters, and expandable cards with full uncropped plates.
- **Speeches & Addresses (`/speeches`)** — 11 verified addresses (including expanded excerpts of 11 August 1947 and 1 July 1948 State Bank, plus 23 March 1940, 27 November 1947, and 14 June 1948) with reader modal and original source links.
- **Quotes & Sayings (`/quotes`)** — 14 verified quotations with search, category filters, one-click copy (with citation), and Web Share support.
- **Vision for Pakistan (`/vision`)** — 8 founding pillars distinguishing primary historical statements from editorial context.
- **Historical Photo Gallery (`/gallery`)** — 12 visually verified archival & landmark photographs (Wazir Mansion, Lincoln's Inn, 1910 portrait, Allama Iqbal, Lahore Resolution 1940, Minar-e-Pakistan, 1945 portrait, Mountbatten 1947, Constituent Assembly, Governor-General, Ziarat Residency, Mazar-e-Quaid) with animated filtering, uncropped exhibition framing, and keyboard-accessible lightbox (`←`, `→`, `Esc`).
- **Document Archive (`/documents`)** — 9 primary collection records with search, category filters, repository links, downloadable `.txt` citation sheets, and an expandable **Fourteen Points (28 March 1929)** constitutional charter summary.
- **Sources & References (`/sources`)** — 27 uniquely keyed reference entries (`BIO-001`..`GALLERY-001`) with deep-link highlighting.
- **Global Search (`/search`)** — Fuzzy search across the entire archive powered by Fuse.js (shortcut: `Ctrl+K` / `Cmd+K`).
- **Learn & Quiz (`/learn`)** — Student leadership principles + interactive 8-question historical knowledge quiz with instant feedback and citations.
- **About & Methodology (`/about`)** — Research standards, competition alignment, and creator credits.

## Tech Stack

- React 19 + TypeScript + Vite 6 (route-level code splitting via `React.lazy`)
- Tailwind CSS v4
- React Router v7
- Framer Motion (scroll progress bar, page transitions, scroll-linked timeline spine & hero parallax, `reducedMotion="user"`)
- Lucide React
- Fuse.js

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Deploying to Vercel

This project is pre-configured with `vercel.json` for SPA client-side routing.

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Framework preset: **Vite** (`npm run build`, output directory `dist`).
4. Deploy. All routes (`/biography`, `/timeline`, `/speeches`, etc.) resolve cleanly through `vercel.json` rewrites.

## Historical Documentation

- [SOURCES.md](./SOURCES.md) — Complete register of institutional & primary sources.
- [RESEARCH_METHODOLOGY.md](./RESEARCH_METHODOLOGY.md) — Verification workflow, citation IDs, and photography standards.

---

**BUILD FOR QUAID. BUILD FOR PAKISTAN. PRESERVE THE LEGACY.**

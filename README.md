# TECHNO NJR NEWS — V9.2

A React + Vite campus media portal prototype built around the supplied official TN logo and the supplied editorial website reference.

## Run locally

Requires Node.js 20 or newer.

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm run preview
```

Vite writes the production site to `dist/`. For Render Static Site use build command `npm install && npm run build`, publish directory `dist`, and a rewrite from `/*` to `/index.html` for client-side routes if required.

## Brand and design

- Official user-supplied `public/techno-njr-news-logo.png` is the only site logo.
- Palette: Terracotta Rust `#BD4221`, Midnight Navy `#0F172A`, Heritage Gold `#C27829`, Campus Ivory `#FAF8F4`, Warm Sand `#F3EFE9`.
- Editorial masthead, breaking-news strip, serif headlines, image-led story layouts, restrained card treatments, dark footer and responsive Explore drawer.
- The Explore drawer is available from the public masthead and contains all public modules and Publishing Studio links.
- Remote editorial images have a local branded fallback to prevent broken-image boxes. For a final production release, replace sample image URLs with approved campus photographs in `public/`.

## Public portal modules

Home, Campus News, Tech Radar, Techno Achievements, Digital Magazine Library, Campus Voice, Campus Polls, Student Leaderboard, Campus Calendar, Alumni Corner, Weekly Digest, Audio News, English/Hindi interface preview, Games Zone, Technical Problem Statements, FAQs, Bookmarks and Reading History.

## Publishing Studio workspaces

Editorial overview, Content Desk, Display & Automation, Smart Document Studio, Media Editing Studio, 3D Flipbook Studio PRO, Submissions & Review, Magazine Library and Analytics.

## Flipbook

PDF.js renders imported PDF pages in the browser and `react-pageflip` provides page-turn animation and shadows. The workspace includes page navigation, automatic turning, zoom, fullscreen, original PDF download and local page-order controls.

## Prototype boundaries — read before publishing

This is a frontend prototype, not a production backend. Browser-local bookmarks, history, sample polls, demo submissions, preview roles, editorial settings and sample analytics are not shared across users. A production release still needs secure authentication, server-enforced permissions, database and object storage, editorial audit history, email/notification services, real TTS and translation services, document editing/conversion services, media rendering/export infrastructure, and publication APIs. DOCX/PPTX/PDF editing controls and media timeline controls must not be represented as full-fidelity editing until their respective engines are integrated. AI screening, if added, must be advisory only; human editors make publication decisions.

## Deployment safety

Do not run `npm audit fix --force` as a blind build fix. Review dependency advisories and test upgrades separately.

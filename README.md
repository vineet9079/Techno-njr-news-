# TECHNO NJR NEWS — V9.1

A fresh React + Vite frontend prototype for the TECHNO NJR campus media portal.

## Brand and design direction
- Uses the supplied official TN / TECHNO NJR NEWS logo asset in `public/techno-njr-news-logo.png`.
- Editorial palette: Terracotta Rust `#BD4221`, Midnight Navy `#0F172A`, Heritage Gold `#C27829`, Campus Ivory `#FAF8F4`, Warm Sand `#F3EFE9`.
- Homepage follows the supplied editorial reference: masthead, breaking-news strip, lead story, latest news, spotlight, Tech Radar, Campus Voice, polls, magazine, events and contribution callout.
- Public navigation includes a slide-out Explore sidebar; Publishing Studio uses grouped newsroom navigation.

## Run locally
```bash
npm install
npm run dev
```

Production build:
```bash
npm run build
```

Vite output is `dist/`.

## Included portal areas
Home, Campus News, Tech Radar, Techno Achievements, Digital Magazine Library, Campus Voice, Campus Polls, Student Leaderboard, Campus Calendar, Alumni Corner, Weekly Digest, Audio News, Games Zone, Technical Problem Statements, FAQs, Bookmarks, Reading History, Publishing Studio, Editorial Dashboard, Display & Automation, Smart Document Studio, Media Editing Studio, 3D Flipbook Studio PRO, Magazine Library and Analytics.

## PDF flipbook
The reader uses PDF.js to render uploaded PDF pages in-browser and `react-pageflip` for page-turn animation, page curl/shadows, page navigation, desktop spreads, single-page layout, zoom, fullscreen and original PDF download. The Studio includes a page manager and local page reordering controls. Browser-local drafts are demonstrations; persistent publication storage and public delivery require a backend.

## Important prototype boundaries
- Frontend interactions are local/demo state; they are not secure authentication or a shared database.
- Production role enforcement must happen on the backend, not only by hiding controls.
- AI screening is decision support only. Human editors must make publication decisions; detector scores must not be treated as proof or the sole basis for rejection.
- DOCX/PPTX editing, advanced PDF editing/annotations, media encoding/export, TTS, email notifications, translation and cloud publication need their respective production services.
- Original uploads should be retained with access controls and revision history in production.

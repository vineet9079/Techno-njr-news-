# TECHNO NJR NEWS V9 — Complete Campus News & Digital Publishing Platform

A complete, responsive React + Vite frontend prototype for **TECHNO NJR NEWS** (Techno India NJR Institute of Technology, Udaipur).

## Quick Start

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
npm run preview
```

## Included Modules

### Public Editorial Portal
- **Home Dashboard**: Branded editorial masthead, moving Breaking News ticker, Framer Motion full-card Visual News Carousel, Latest & Popular stories, Campus Announcements, Rotating Spotlights, Tech Radar, Campus Voice, Active Poll, Digital Magazine preview, and Upcoming Events.
- **Campus News & Article Reader**: Search, department/category filters, English/Hindi toggle, built-in Audio News reader, and automatic Reading History tracking.
- **Tech Radar & Techno Achievements**: Filtered technical explainers and campus honour roll.
- **Digital Magazine Library**: Interactive 3D Flipbook reader (`react-pageflip`) with realistic page curl, double-page desktop spreads, single-page mobile mode, zoom, fullscreen, bookmarks, thumbnails, automatic playback, and original procedural Web Audio page-turn sound.
- **Campus Voice, Polls, Calendar, Alumni Corner, Weekly Digest, Audio News, My Reading Space, Games Zone, FAQs & Help, Technical Problem Statements, Leaderboard, About, and Simulated Login/Role Switcher**.

### Publishing Studio Control Room (`/studio`)
- **Editorial Dashboard & Article Manager**: Full CRUD for articles with English/Hindi fields, breaking/featured flags, and LocalStorage persistence.
- **9-Stage Editorial Workflow & Screening Queue**: Draft → Submitted → Screening → Under Review → Revision Requested → Approved → Scheduled → Published → Archived, with advisory screening stages and mandatory human editorial decision.
- **3D Flipbook Studio PRO**: 3-panel workspace (Page Manager with drag-and-drop reordering, Live 3D Preview, Design & Properties inspector), **real PDF.js PDF import**, image-page import, deterministic local Auto Magazine Generator (labelled as simulated AI), and live publishing into the public Digital Magazine Library.
- **Media Editing Studio (Premiere-inspired)**: Project Media Bin, Source & Program Canvas Monitors, Multi-track Timeline (V1, V2, T1, A1), clip splitting/trimming/deleting, Undo/Redo, color & transform inspector, lower-third & headline graphics, and browser-native Canvas `MediaRecorder` WebM export.
- **Smart Document Studio**: Format-aware workspace for DOCX/MD/TXT, PDF (PDF.js zoom/rotate/reorder/annotate), PPTX slides, and Image optimizer, plus Version History & Smart Layout tools.
- **Display & Automation Control Centre**: Live toggles for homepage sections, ticker speed, carousel interval, announcement popups, scheduling, and live homepage preview.
- **Analytics**: Interactive Recharts dashboards.

## Brand Assets
- Real logo and campus photographs are located in `public/images/`.
- Non-campus editorial graphics use clearly labelled SVG placeholders in `public/images/placeholders/`.

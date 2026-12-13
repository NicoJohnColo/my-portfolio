# Nico John G. Colo — Creative Developer Portfolio (`my-portfolio`)

A neo-comic developer portfolio built with **React 19** and a zero-dependency Node HTTP backend (`server/index.js`), showcasing full-stack web & mobile systems, Figma UI/UX redesigns, interactive AI tools, live/cached GitHub telemetry, verified cloud/PM credentials, and an interactive **9-angle sprite gaze tracker** paired with **NICO-BOT**.

---

## Key Features & Sections

Each section fits cleanly below the fixed navbar with smooth chapter navigation, `Ctrl+K` / `Cmd+K` quick command palette, shareable URL parameters (`?role=uiux|pm|fullstack`, `?project=<slug>`, `?filter=<category>`), and responsive desktop/mobile layouts:

1. **Home (`#home`) — Comic Splash Hero & Role Lens**
   - 9-angle frame-by-frame superhero gaze & head tracker ([NicoAvatar](file:///c:/Users/Nicoj/OneDrive/Desktop/my-portfolio/src/shared/components/NicoAvatar.jsx) + `/nico-hero-grid.png`).
   - Recruiter **Hiring Lens** switcher (`ALL`, `UI/UX`, `AGILE PM`, `FULL-STACK`) tailoring Hero framing and project prioritization.
   - Resume preview launcher, social links, and keyboard chapter navigation (`ArrowUp`/`ArrowDown`, `PageUp`/`PageDown`, `Home`/`End`).
2. **About (`#about`) — Character Dossier & Milestones**
   - Origin story, CIT-U BSIT 2027 academics, **500-Hour OJT Jan 2027** readiness banner, 2024–2026 Leadership & Conference Milestones, skill gauges, and equipped arsenal.
3. **Projects (`#projects`) — 8 Featured Missions**
   - Includes **Vocaboo**, **CIT MedConnect+**, **BookBud**, **ContextSwitch**, **Mactan Newtown 360°**, **EventRegister**, **ChromaProof**, and **Ocean Haven & ReceiVo**.
   - Category filter tabs, **Track Order** role lens strip, **Mission Brief** modal with clickable visual proof strip & `COPY LINK` button, multi-page PDF viewer (`PdfShowcaseModal`), interactive **UI/UX Screen Gallery** with **UX Case Study** + **Design Specs** drawers (`ScreenGalleryModal`), and embedded **Video Walkthrough Player** (`VideoDemoModal`).
   - Also embeds a static runnable sandbox of **ChromaProof** at `/chromaproof/index.html`.
4. **GitHub Activity (`#github`)**
   - Live profile & pushed repo cards from `api.github.com/users/NicoJohnColo`, cached **Recent Push Telemetry** via `/api/github` (with offline snapshot fallback), language filter tabs, and a 52-week contribution cadence matrix.
5. **Certificates & Badges (`#certificates`)**
   - Highlights the **ICDTE 2026 Certificate of Best Presentation (Okayama, Japan — Paper DE5016, indexed Vocaboo research)** alongside verified credentials from **AWS Academy**, **PMI**, **IBM SkillsBuild**, **Cisco**, and **Canva**.
6. **FAQ & NICO-BOT (`#faq` & Floating AI Assistant)**
   - Expandable comic accordion FAQ backed by `src/data/faqData.js` and `/api/chat` (Gemini Flash + Flash-Lite fallback, seamlessly dropping back to the offline weighted FAQ matcher when unconfigured).
7. **Contacts (`#contacts`) & Neo-Comic Footer**
   - Validated, rate-limited dispatch form (`POST /api/contact`), one-click email/phone copy with toast notifications, and a quick-navigation footer.

---

## Tech Stack

- **Frontend:** React `19.2.3`, Create React App (`react-scripts` `5.0.1`), `pdfjs-dist` `3.11.174` (local worker `public/pdf.worker.min.js`)
- **Backend API & Static Server:** Node.js HTTP server (`server/index.js`) providing `/api/health`, `/api/chat`, `/api/contact`, `/api/github`, and static SPA delivery
- **Testing:** Node built-in test runner (`node --test server/*.test.js`), Jest & React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`)

---

## Project Structure

```text
my-portfolio/
├── docs/
│   └── NICO_BOT_KNOWLEDGE_BASE.md   # Knowledge base fed into NICO-BOT & Gemini backend
├── public/
│   ├── chromaproof/                 # Embedded client-side ChromaProof OKLCH studio build
│   ├── pdfs/                        # Embedded showcase PDFs & ICDTE 2026 certificate
│   ├── projects/                    # Optimized covers & screen galleries (PNG/JPEG/WebP)
│   ├── videos/                      # Embedded walkthrough video demo
│   ├── favicon.ico / logo*.png      # Custom neo-comic lightning app icons
│   ├── nico-about.jpg               # About dossier headshot
│   ├── nico-hero-grid.png           # 9-angle superhero sprite grid (1020x1020)
│   ├── nicohome.png                 # Superhero portrait cutout
│   ├── og-preview.png               # 1200x630 OpenGraph / social share preview card
│   └── resume.pdf                   # Interactive inline & downloadable resume PDF
├── scripts/
│   └── dev.js                       # Concurrent local runner (React dev + Node API)
├── server/
│   ├── chatService.js               # Gemini AI orchestration & knowledge base prompt
│   ├── contactService.js            # Contact validation, JSONL log & Resend/webhook dispatch
│   ├── githubService.js             # Cached GitHub public events telemetry & snapshot fallback
│   ├── index.js                     # HTTP server & API router
│   └── *.test.js                    # Backend unit & HTTP integration tests
└── src/
    ├── app/                         # Portfolio shell, layout styles, SectionFit & App tests
    ├── data/                        # Identity profile, FAQ/bot matcher & Role Lens config
    ├── features/                    # NICO-BOT drawer & Ctrl+K Command Palette
    ├── sections/                    # Hero, About, Projects, GitHub, Certificates, FAQ, Contacts
    └── shared/                      # Reusable modals, scroll/pointer hooks, icons & UI controls
```

---

## Getting Started

### Prerequisites

- **Node.js** `>=20.0.0` and **npm**

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start BOTH the API backend (port 5000) and React dev server (port 3000) together
npm run dev

# Or run separately:
npm start
npm run start:server
```

### Tests & Production Build

```bash
# Run backend service & HTTP route tests
npm run test:server

# Run frontend unit & component tests once
npm test -- --watchAll=false

# Create an optimized production bundle in build/
npm run build
```

---

## Connect

- **GitHub:** [github.com/NicoJohnColo](https://github.com/NicoJohnColo)
- **LinkedIn:** [linkedin.com/in/nico-john-colo-694b1a3a3](https://www.linkedin.com/in/nico-john-colo-694b1a3a3/)
- **Instagram:** [@niconhoj](https://www.instagram.com/niconhoj)
- **Email:** [nicojohncolo26@gmail.com](mailto:nicojohncolo26@gmail.com)

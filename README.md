# Nico John Colo — Creative Developer Portfolio (`my-portfolio`)

A comic-book styled personal developer portfolio built with **React 19** showcasing full-stack web platforms, mobile clients, browser extensions, live GitHub activity, verified cloud/project-management certifications, and interactive PDF project dossiers.

---

## Key Features & Sections

Each section fits cleanly below the fixed navigation bar with smooth scrolling, keyboard chapter navigation (`ArrowUp` / `ArrowDown` / `PageUp` / `PageDown` / `Home` / `End`), and responsive layouts across desktop and mobile viewports:

1. **Home (`#home`) — Comic Splash Hero**
   - Dual-tone cyan and yellow comic halftone stage with a framed paper-and-sky-blue split hero showcase.
   - Cel-shaded illustrated developer portrait (`/nicohome.png`), concise introduction, tech tags, direct CTA buttons (`VIEW PROJECTS`, `MORE INFO`), and status/social bar.
2. **About (`#about`) — Character Dossier**
   - Developer profile, education (`4th Year BSIT (2023–2027) — Cebu Institute of Technology – University`, Dean's List 2025, ICDTE 2026 Best Presenter), downloadable resume (`public/resume.pdf`), skill gauges, and tech arsenal badges.
3. **Projects (`#projects`) — Interactive Quest Showcase**
   - Filterable by category (`ALL MISSIONS`, `Full-Stack`, `Mobile & Web`, `Front-End`, `UI/UX Design`) with horizontal stepping on 5+ cards.
   - Includes a **Mission Brief** modal, an interactive multi-page **PDF Showcase Viewer** (`PdfShowcaseModal`), an interactive **UI/UX Screen Gallery** (`ScreenGalleryModal`), and an embedded **Video Walkthrough Modal** (`VideoDemoModal`).
4. **GitHub Activity (`#github`)**
   - Queries live profile and repository data from the GitHub REST API (`api.github.com/users/NicoJohnColo`) with automatic offline fallback data, language filter tabs, and a 52-week contribution heatmap.
5. **Certificates & Badges (`#certificates`)**
   - Highlights the **ICDTE 2026 Certificate of Best Presentation (Okayama, Japan — Paper DE5016, indexed Vocaboo research)** alongside verified credentials from **AWS Academy**, **PMI**, **IBM SkillsBuild**, **Cisco**, and **Canva**.
6. **FAQ & Nico-Bot (`#faq` & Floating Assistant)**
   - Expandable comic accordion FAQ powered by `src/data/faqData.js` alongside the **Nico-Bot** quick-reply assistant drawer.
7. **Contacts (`#contacts`)**
   - Direct contact links and an interactive message dispatch form.

---

## Featured Projects

| Project | Summary | Core Tech Stack | Showcase |
| --- | --- | --- | --- |
| **CIT MedConnect+** | Campus clinic appointment booking, vital-sign tracking, digital medical records, and announcements | React 18, Spring Boot 4, Java 21, Spring Security (BCrypt/RBAC), MySQL | `CIT_MedConnect_Showcase.pdf` |
| **BookBud** | Cross-platform peer-to-peer book rental and resale marketplace with ISBN lookup and checkout | React 19, Kotlin Android, Spring Boot 3.5, Java 21, PostgreSQL (Supabase), Stripe, Google OAuth | `BookBud_Showcase.pdf` |
| **ContextSwitch** | Local-first versioned workspace and Manifest V3 browser extension for organizing tabs, PDFs, and docs | React 19, TypeScript, Vite, Chrome Extension MV3, `localStorage` | `ContextSwitch_Showcase.pdf` |
| **Mactan Newtown 360°** | UI/UX website redesign of The Mactan Newtown 360° virtual tour with floor plans, Guided Tour mode, and viewing bookings | Figma, Responsive Auto Layout (Desktop, Tablet & Mobile) | Screen Gallery & Figma Design |
| **EventRegister** | Deployed Cebu event registration & HMAC-signed QR check-in platform with waitlist queues, camera scanner, CSV exports & RBAC logs | React 19, TypeScript, Spring Boot 4.2, Java 21, PostgreSQL (Supabase) | Embedded Video Demo & Live Render App |

---

## Tech Stack

- **Frontend:** React `19.2.3`, React DOM `19.2.3`, Create React App (`react-scripts` `5.0.1`)
- **PDF Rendering:** `pdfjs-dist` `3.11.174` (served with local worker `public/pdf.worker.min.js`)
- **Styling & Typography:** Component CSS stylesheets + viewport-fit layer (`src/components/SectionFit.css`) + Google Fonts (`Bangers`, `Bebas Neue`, `Outfit`, `Permanent Marker`)
- **Testing:** Jest & React Testing Library (`@testing-library/react`, `@testing-library/jest-dom`, `@testing-library/user-event`)

---

## Project Structure

```text
my-portfolio/
├── public/
│   ├── pdfs/                        # Embedded showcase PDFs & ICDTE 2026 certificate PDF
│   ├── projects/                    # Project card covers & UI/UX redesign screens
│   ├── videos/                      # Embedded project walkthrough video demos
│   ├── icdte-2026-certificate.png   # ICDTE 2026 Best Presentation preview image
│   ├── index.html                   # HTML shell & Google Fonts
│   ├── nicohome.png                 # Illustrated hero/profile cutout
│   ├── pdf.worker.min.js            # Local pdf.js web worker
│   └── resume.pdf                   # Downloadable developer resume PDF
├── src/
│   ├── components/
│   │   ├── About.jsx / About.css
│   │   ├── Certificate.jsx / Certificate.css
│   │   ├── Chatbot.jsx / Chatbot.css
│   │   ├── Contacts.jsx / Contacts.css
│   │   ├── FAQ.jsx / FAQ.css
│   │   ├── GithubActivity.jsx / GithubActivity.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── PdfShowcaseModal.jsx
│   │   ├── Portfolio.jsx / Portfolio.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── Projects.test.js
│   │   ├── ScreenGalleryModal.jsx
│   │   ├── SectionFit.css           # Viewport-height responsive section sizing
│   │   └── VideoDemoModal.jsx
│   ├── data/
│   │   └── faqData.js               # Shared FAQ entries & Nico-Bot quick responses
│   ├── App.test.js
│   ├── index.css
│   ├── index.js
│   ├── reportWebVitals.js
│   └── setupTests.js
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** (LTS recommended) and **npm**

### Install & Run Locally

```bash
# Install dependencies
npm install

# Start the development server at http://localhost:3000
npm start
```

### Other Scripts

```bash
# Run unit & component tests once
npm test -- --watchAll=false

# Create an optimized production bundle in build/
npm run build

# Serve the production build locally
npx serve -s build
```

---

## Connect

- **GitHub:** [github.com/NicoJohnColo](https://github.com/NicoJohnColo)
- **LinkedIn:** [linkedin.com/in/nico-john-colo-694b1a3a3](https://www.linkedin.com/in/nico-john-colo-694b1a3a3/)
- **Instagram:** [@niconhoj](https://www.instagram.com/niconhoj)
- **Email:** [nicojohncolo26@gmail.com](mailto:nicojohncolo26@gmail.com)

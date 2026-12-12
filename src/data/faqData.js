// ============================================================
// SINGLE SOURCE OF TRUTH for the FAQ section AND NICO-BOT.
// Edit answers here and both update automatically.
//
// Action types (rendered as buttons under an answer):
//   { label, type: 'nav',  target: 'projects' }   -> scrolls to a section
//   { label, type: 'link', target: 'https://...' } -> opens a link / mailto
// ============================================================

import { IDENTITY } from './profile';

export const BOT_NAME = 'NICO-BOT';

const CONTACT_EMAIL = IDENTITY.email;
const CONTACT_PHONE = IDENTITY.phone;
const RESUME_URL = IDENTITY.resumeUrl;
const GITHUB_URL = IDENTITY.githubUrl;

// Questions shown in the FAQ section (and searchable by NICO-BOT)
export const FAQ_ITEMS = [
  {
    id: 'who',
    category: 'ABOUT',
    icon: '🦸',
    question: 'Who is Nico John Colo?',
    answer:
      "I'm Nico John G. Colo (Nico), a 4th-year BSIT student and Dean's Lister at CIT-U graduating in 2027. I focus on UI/UX Design & Frontend Engineering, Agile Project Management, and Full-Stack Development — and led Vocaboo to win Best Presenter at ICDTE 2026 in Okayama, Japan (Paper DE5016). I speak English, Tagalog, Cebuano, and Masbateño.",
    strongKeywords: ['who is nico', 'introduce', 'introduction', 'about nico', 'bio', 'background'],
    keywords: ['who', 'about', 'yourself', 'tell me about', 'priority', 'interests', 'roles', 'role'],
    actions: [
      { label: 'READ MY STORY', type: 'nav', target: 'about' },
      { label: 'VIEW ICDTE AWARD', type: 'nav', target: 'certificates' }
    ],
    quick: 'Who is Nico?'
  },
  {
    id: 'stack',
    category: 'SKILLS',
    icon: '⚡',
    question: 'What is your tech stack?',
    answer:
      'Frontend & UI: React (18 & 19), TypeScript, Vite, Tailwind CSS v4, TanStack Query, React Hook Form + Zod, Styled Components, Figma, and Chrome Extensions (MV3). Mobile: Flutter (Dart + SQLite) and Kotlin Android (Dagger-Hilt, Retrofit, Coroutines, CameraX/MLKit). Backend & Data: Java (21 & 23), Spring Boot (3.3–4.2), Spring Security (JWT/BCrypt/RBAC), Python/Django, ServiceNow (Service Portal, ES2021 Script Includes, GlideAJAX), PostgreSQL 17 (Supabase + HikariCP), MySQL, Flyway, Gemini API, Deepgram ASR, Stripe, and JUnit/RTL/Flutter testing.',
    strongKeywords: ['tech stack', 'programming languages', 'frameworks', 'what stack'],
    keywords: [
      'tech', 'stack', 'skills', 'skill', 'technologies', 'technology', 'tools',
      'react', 'java', 'python', 'django', 'spring', 'typescript', 'javascript',
      'framework', 'database', 'postgresql', 'mysql', 'sqlite', 'flutter', 'kotlin',
      'tailwind', 'vite', 'figma', 'qa', 'testing', 'know'
    ],
    actions: [{ label: 'SEE MY ARSENAL', type: 'nav', target: 'about' }],
    quick: 'Tech stack'
  },
  {
    id: 'hire',
    category: 'HIRING',
    icon: '💼',
    question: 'Are you available for OJT or hire?',
    answer:
      "Yes! I'm seeking a 500-hour OJT internship (~12.5–13 weeks at 40 hrs/week) starting January 2027, Mon–Fri flexible between 6:00 AM–5:00 PM PHT (UTC+8). I'm available onsite in Cebu City, hybrid, or remote (with CIT-U Endorsement Letter & MOA), as well as junior dev, UI/UX, or Project Manager collaborations.",
    strongKeywords: ['ojt', 'internship', 'intern', '500 hours', '500 hour', 'january 2027', 'schedule', 'availability', 'for hire'],
    keywords: [
      'hire', 'hiring', 'available', 'open to work', 'job', 'jobs', 'employ',
      'employment', 'work with you', 'recruit', 'recruiter', 'opportunity',
      'position', 'moa', 'endorsement', 'hours', 'shift'
    ],
    actions: [
      { label: 'CONTACT NICO', type: 'nav', target: 'contacts' },
      { label: 'RESUME PDF', type: 'link', target: RESUME_URL }
    ],
    quick: 'OJT / Hire'
  },
  {
    id: 'freelance',
    category: 'HIRING',
    icon: '🚀',
    question: 'Do you take freelance or contract projects?',
    answer:
      "Yes — I'm open to freelance builds, contracts, and team collaborations spanning Figma UI/UX systems, responsive React/TypeScript web apps, and Spring Boot or Django full-stack features. Share your scope, timeline, and goals via the contact form or email.",
    strongKeywords: ['freelance', 'contract projects', 'commission'],
    keywords: [
      'freelancer', 'contract', 'contracts', 'gig', 'client', 'clients',
      'collaborate', 'collaboration', 'rate', 'rates', 'price', 'pricing', 'cost', 'quote', 'budget', 'startup'
    ],
    actions: [{ label: 'START A PROJECT', type: 'nav', target: 'contacts' }],
    quick: null
  },
  {
    id: 'services',
    category: 'SKILLS',
    icon: '🛠️',
    question: 'What can you build or lead for a team?',
    answer:
      'My top priorities are: (1) UI/UX Design in Figma & Frontend Engineering (design systems, Auto Layout, accessible OKLCH/WCAG UIs, responsive React/TypeScript); (2) Agile Project Management (WBS, sprint velocity, SPMP/SRS documentation, QA matrices); and (3) Full-Stack & Mobile Systems with Java Spring Boot, Python/Django, ServiceNow, Flutter, and Kotlin.',
    strongKeywords: ['what can you build', 'what do you offer', 'services', 'priorities', 'priority'],
    keywords: [
      'build', 'make', 'service', 'offer', 'do you do', 'website', 'web app',
      'app', 'ui', 'ux', 'design', 'agile', 'project management', 'project manager', 'manager'
    ],
    actions: [{ label: 'VIEW PROJECTS', type: 'nav', target: 'projects' }],
    quick: null
  },
  {
    id: 'location',
    category: 'ABOUT',
    icon: '📍',
    question: 'Where are you based & what languages do you speak?',
    answer:
      "I'm based in Cebu City, Central Visayas, Philippines (UTC+8 / Asia/Manila) and speak English, Tagalog, Cebuano, and Masbateño. I'm ready for onsite roles in Cebu, hybrid setups, or remote collaboration.",
    strongKeywords: ['where are you based', 'timezone', 'time zone', 'languages do you speak', 'spoken languages'],
    keywords: [
      'where', 'location', 'based', 'live', 'from', 'city', 'country', 'philippines',
      'cebu', 'remote', 'onsite', 'hybrid', 'english', 'tagalog', 'cebuano', 'masbateno', 'speak'
    ],
    actions: [],
    quick: null
  },
  {
    id: 'education',
    category: 'ABOUT',
    icon: '🎓',
    question: 'What is your educational background & top award?',
    answer:
      "I'm a 4th-year BSIT student (2023–2027) at Cebu Institute of Technology – University (CIT-U), College of Computer Studies, and a Dean's List (2025) honoree. I also won Best Presenter at ICDTE 2026 in Okayama, Japan for our indexed Vocaboo paper (DE5016).",
    strongKeywords: ['education', 'university', 'degree', 'bsit', 'cit-u', 'deans list'],
    keywords: [
      'educational', 'school', 'college', 'study', 'studying', 'student', 'course',
      'graduate', 'graduation', 'cit', 'dean', 'icdte', 'award', 'honor', 'honors'
    ],
    actions: [{ label: 'BADGES & HONORS', type: 'nav', target: 'certificates' }],
    quick: null
  },
  {
    id: 'contact',
    category: 'CONTACT',
    icon: '📧',
    question: 'How can I contact you or view your resume?',
    answer:
      `Reach me at ${CONTACT_EMAIL} or ${CONTACT_PHONE}, connect on GitHub or LinkedIn, or grab my one-page resume PDF right here. I aim to reply within 24 hours.`,
    strongKeywords: ['how can i contact', 'contact info', 'email', 'phone number', 'resume', 'cv'],
    keywords: [
      'contact', 'mail', 'phone', 'mobile', 'number', 'call', 'reach', 'message',
      'touch', 'talk', 'connect', 'linkedin', 'instagram', 'social', 'socials',
      'dm', 'respond', 'reply', 'response', 'curriculum', 'vitae', 'download', 'pdf'
    ],
    actions: [
      { label: 'OPEN CONTACT FORM', type: 'nav', target: 'contacts' },
      { label: 'EMAIL ME', type: 'link', target: `mailto:${CONTACT_EMAIL}` },
      { label: 'RESUME PDF 📄', type: 'link', target: RESUME_URL }
    ],
    quick: 'Resume'
  }
];

// Deep Knowledge Base entries powering NICO-BOT (chat-only so #faq stays concise)
const CHAT_EXTRAS = [
  {
    id: 'greeting',
    answer: `Hey there! 👋 I'm ${BOT_NAME}, Nico's AI assistant. Ask me about any of his 13 projects (like Vocaboo, EventRegister, ChromaProof, ContextSwitch, BookBud, or CIT MedConnect+), his 500-hr OJT availability, technical architecture/bugs solved, awards, or credentials!`,
    strongKeywords: ['hello', 'hey', 'hi', 'good morning', 'good afternoon', 'good evening'],
    keywords: ['yo', 'sup', 'howdy', 'greetings'],
    actions: []
  },
  {
    id: 'thanks',
    answer: 'Anytime! 💥 Feel free to explore more projects or reach out to Nico directly.',
    strongKeywords: ['thank you', 'thanks'],
    keywords: ['thank', 'thx', 'ty', 'awesome', 'cool', 'great', 'nice'],
    actions: [{ label: 'CONTACT NICO', type: 'nav', target: 'contacts' }]
  },
  {
    id: 'bye',
    answer: 'See you around, hero! 🦸 Come back any time.',
    strongKeywords: ['goodbye', 'bye', 'see you'],
    keywords: ['later', 'cya'],
    actions: []
  },
  {
    id: 'projects',
    answer:
      "Nico has built and led 13 software & UI/UX projects across React, TypeScript, Spring Boot, Flutter, Kotlin Android, Python/Django, ServiceNow, and Figma:\n• Featured Showcase: Vocaboo (ICDTE 2026 Japan Best Presenter), EventRegister (Live Render QR Ticketing), BookBud (Web + Kotlin Android), CIT MedConnect+, ContextSwitch (MV3 Ext), & Mactan Newtown 360° (Figma)\n• Additional Shipped Work: ChromaProof (OKLCH/APCA Playground), Ocean Haven Hotel (ServiceNow), Wildcat Wayfinder (Figma), ReceiVo, SOAR, OpenCodeHub, & this Portfolio.\nAsk me by name about any specific project for stack & impact metrics!",
    strongKeywords: ['all projects', 'project list', '13 projects', 'show projects', 'portfolio projects'],
    keywords: [
      'project', 'projects', 'portfolio', 'work', 'works', 'demo', 'demos',
      'showcase', 'built', 'case study', 'examples'
    ],
    actions: [
      { label: 'VIEW PROJECTS', type: 'nav', target: 'projects' },
      { label: 'GITHUB PROFILE ↗', type: 'link', target: GITHUB_URL }
    ],
    quick: 'Projects'
  },
  {
    id: 'vocaboo',
    answer:
      "Vocaboo is Nico's CIT-U capstone & award-winning research platform (Team Lead, PM, Lead Full-Stack Dev, UI Designer, Documentation, SQA, & Presenter). It bridges Cebuano mother-tongue instruction to English for Grades 4–6 learners, tackling Bisaya phonological interference (/p/-/f/, /b/-/v/, /i/-/e/, /θ/) via a 4-module adaptive loop, 70/30 diagnostic refill, Deepgram ASR, Gemini AI Sandbox, and offline SQLite sync.\n• Stack: Flutter + SQLite, React Web Portal, Java 23 + Spring Boot 3.3.4, Supabase PostgreSQL 17 (HikariCP), Render.\n• Field Results (N=53): 96.0% lesson completion, 76.20 child SUS, 77.8% TAM, +77 learner NPS, 4.85/5 teacher rating (+100 NPS), & 44/44 mobile tests.\n• Award: Best Presenter at ICDTE 2026 (Okayama, Japan — Paper DE5016).",
    strongKeywords: ['vocaboo', 'okayama', 'de5016', 'cebuano research', 'leitner', 'bisaya', 'sus', 'pitchperfect', 'tekcon'],
    keywords: [
      'capstone', 'research', 'thesis', 'paper', 'indexed', 'best presenter', 'japan',
      'deepgram', 'gemini', 'grade 4', 'children', 'phonological', 'nps', 'tam'
    ],
    actions: [
      { label: 'VOCABOO REPO ↗', type: 'link', target: `${GITHUB_URL}/Vocaboo` },
      { label: 'ICDTE CERT PDF ↗', type: 'link', target: '/pdfs/ICDTE_2026_Certificate.pdf' }
    ],
    quick: 'Vocaboo'
  },
  {
    id: 'eventregister',
    answer:
      'EventRegister is a live full-stack event registration & QR check-in platform built by Nico:\n• Stack: React 19, TypeScript 5, Vite 6, Tailwind v4, TanStack Query v5, React Hook Form + Zod; Java 21, Spring Boot 4.2, Spring Security (JWT/BCrypt RBAC: ORGANIZER & DOOR_STAFF), Mailtrap SMTP, ZXing + html5-qrcode + qrcode.react, PostgreSQL 17 (Supabase), Flyway, deployed HTTPS on Render.\n• Highlights: Asia/Manila UTC+8 booking with PH 11-digit validation, HMAC-SHA256 signed QR passes (ER1.<ticketCode>.<hmac16>), live camera door scanning with undo, FIFO waitlist promotion, SELECT ... FOR UPDATE race locking, HTTP 429 rate limiting, and CSV attendee exports.',
    strongKeywords: ['eventregister', 'event register', 'qr check', 'boarding pass', 'door scanner', 'waitlist'],
    keywords: ['ticketing', 'rsvp', 'mailtrap', 'zxing', 'flyway', 'hmac', 'render', 'video walkthrough'],
    actions: [
      { label: 'LIVE APP ↗', type: 'link', target: 'https://event-registration-qr-checkin.onrender.com' },
      { label: 'GITHUB REPO ↗', type: 'link', target: `${GITHUB_URL}/event-registration-qr-checkin` }
    ]
  },
  {
    id: 'chromaproof',
    answer:
      'ChromaProof (Dec 2026) is a 100% client-side live UI & OKLCH color accessibility playground created by Nico using React, TypeScript, and Vite:\n• Test live themes across a 4-screen mini-app (Landing, Dashboard, Login, Pricing) in Light/Dark/Split View & Desktop/390px Mobile.\n• Includes perceptual OKLCH/HEX editing, real-time WCAG & APCA contrast checks, Color-Vision Deficiency (CVD) simulation, Smart Fix Contrast, CSS/Tailwind/shadcn token import with repair diffs, light-dark()/JSON export, X-Ray pins, undo/redo, and strict --cp-*/--pv-* token isolation.',
    strongKeywords: ['chromaproof', 'chroma proof', 'oklch', 'apca', 'color accessibility', 'smart fix contrast'],
    keywords: ['wcag', 'contrast', 'color', 'palette', 'cvd', 'shadcn', 'dark mode', 'theme'],
    actions: [
      { label: 'LAUNCH LIVE DEMO ↗', type: 'link', target: '/chromaproof/index.html' },
      { label: 'CHROMAPROOF REPO ↗', type: 'link', target: `${GITHUB_URL}/ChromaProof` },
      { label: 'GITHUB CHAPTER', type: 'nav', target: 'github' }
    ]
  },
  {
    id: 'contextswitch',
    answer:
      'ContextSwitch is a local-first workspace organizer & Chromium Manifest V3 extension (React 19, TypeScript, Vite, Chrome MV3 service worker/content script, localStorage):\n• Built to stop tab overload while studying. Features Smart Paste RegEx parsing (web URLs, file:// PDFs, Google Docs/Sheets, Notion), 1-click extension tab/PDF capture, Focus Bridge, Git-style Temporal Snapshots (up to 20 versions per capsule with diff & restore), and JSON offline backup.',
    strongKeywords: ['contextswitch', 'context switch', 'manifest v3', 'mv3', 'browser extension', 'chrome extension', 'capsules'],
    keywords: ['tabs', 'workspace', 'snapshots', 'smart paste', 'localStorage'],
    actions: [
      { label: 'VIEW IN PROJECTS', type: 'nav', target: 'projects' },
      { label: 'GITHUB REPO ↗', type: 'link', target: `${GITHUB_URL}/ContextSwitch` }
    ]
  },
  {
    id: 'bookbud',
    answer:
      'BookBud (IT342) is a cross-platform peer-to-peer book rental and resale marketplace built & designed by Nico:\n• Clients: React 19 Web Client (React Router v7, Axios, Stripe React JS), Native Kotlin Android App (Retrofit, Dagger-Hilt, Coroutines, CameraX/MLKit, Stripe SDK), plus a separate Admin Panel.\n• Backend: Java 21 + Spring Boot 3.5 REST API, Supabase PostgreSQL, JWT + Google OAuth, Stripe PaymentIntents + verified webhooks, and Google Books ISBN lookup.',
    strongKeywords: ['bookbud', 'book bud', 'it342', 'kotlin android', 'isbn', 'stripe'],
    keywords: ['rental', 'marketplace', 'retrofit', 'hilt', 'camerax', 'mlkit', 'oauth', 'android'],
    actions: [
      { label: 'VIEW IN PROJECTS', type: 'nav', target: 'projects' },
      { label: 'GITHUB REPO ↗', type: 'link', target: `${GITHUB_URL}/IT342-Colo-BookBud` }
    ]
  },
  {
    id: 'medconnect',
    answer:
      'CIT MedConnect+ (2025) digitizes campus clinic booking & electronic medical records (Full-Stack Dev, Figma UI/UX, & Project Manager):\n• Stack: React 18, React Router v6, Styled Components, Lucide Icons; Java 21, Spring Boot 4.0, Spring Security (BCrypt/RBAC), MySQL (citmedconnect_db).\n• Highlights: Institutional @cit.edu login, 3-step booking with backend collision locking (HTTP 409), 15-min weekly calendar, vitals/BMI tracking, prescriptions/allergies, staff announcements, and audit logs.',
    strongKeywords: ['medconnect', 'cit medconnect', 'campus clinic', 'medical records', '409'],
    keywords: ['clinic', 'appointment', 'vitals', 'bmi', 'mysql', 'citmedconnect'],
    actions: [
      { label: 'VIEW IN PROJECTS', type: 'nav', target: 'projects' },
      { label: 'GITHUB REPO ↗', type: 'link', target: `${GITHUB_URL}/Cit-MedConnect-` }
    ]
  },
  {
    id: 'mactan',
    answer:
      'Mactan Newtown 360° (Nov 2026) is a Responsive UI/UX Website Redesign Challenge in Figma (Desktop D01–D08, Tablet T01, Mobile M01–M06):\n• Built a "Modern Coastal Light" frosted-glass HUD (Poppins, Inter, Allura; navy #16233F & gold #C29A6B) to replace low-contrast white text chrome over bright skies.\n• Features a collapsible rail drawer, category filters, interactive 2D floor plan minimap with FOV cone, Guided Tour playback, mobile Viewing sheet, and a custom Figma plugin generator.',
    strongKeywords: ['mactan', 'newtown', '360', 'coastal light', 'ui/ux challenge', 'figma redesign'],
    keywords: ['mata', 'virtual tour', 'floor plan', 'guided tour', 'hud', 'auto layout'],
    actions: [{ label: 'VIEW SCREENS IN PROJECTS', type: 'nav', target: 'projects' }]
  },
  {
    id: 'servicenow',
    answer:
      'Nico built two ServiceNow-connected projects:\n• Ocean Haven Hotel Reservation System (ServiceNow CSIT342, Oct–Nov 2026): Built Booking Pages & Forms (Frontend Dev 2) using Service Portal widgets, ES2021 Script Includes, GlideAJAX, UI Policies, ACLs, URL room handoff, and PricingUtils.\n• ReceiVo (2025): Built a React 19 frontend digital receipt locker integrated with ServiceNow for Philippine healthcare retail.',
    strongKeywords: ['servicenow', 'ocean haven', 'hotel reservation', 'receivo', 'csit342', 'glideajax'],
    keywords: ['service portal', 'script include', 'acl', 'pricingutils', 'receipt'],
    actions: [{ label: 'ASK ABOUT STACK', type: 'nav', target: 'about' }]
  },
  {
    id: 'other_projects',
    answer:
      'Beyond the 6 featured cards, Nico also shipped:\n• Wildcat Wayfinder (2026 Figma): CIT-U campus navigation & safety mobile UI with maroon/gold kit & 8-pt spacing.\n• SOAR (2025): Frontend for Python Django student org registry & campus events.\n• OpenCodeHub (2024): Team Project Manager for a Python Django + Supabase code sharing hub.\n• my-portfolio (2026): Custom comic-book React 19 portfolio with pdfjs-dist showcase viewer, screen gallery, video modal, live GitHub API heatmap, & NICO-BOT.',
    strongKeywords: ['wildcat wayfinder', 'wayfinder', 'soar', 'opencodehub', 'other projects'],
    keywords: ['campus navigation', '8-point', 'organization registry', 'code sharing', 'pdfjs'],
    actions: [{ label: 'VIEW GITHUB ACTIVITY', type: 'nav', target: 'github' }]
  },
  {
    id: 'hardest_bug',
    answer:
      "Hardest engineering fix solved:\n• Vocaboo Production DB Pool & Query Bottleneck: Under concurrent mobile lesson submits + CSV exports on Supabase/Render, Hibernate N+1 queries exhausted connections. Nico fixed it with HikariCP (max-pool-size=5) + Supabase transaction pooler, @EntityGraph, @Transactional(readOnly = true), and chunked streaming CSV exports — cutting export latency by over 70%.\n• Plus in Vocaboo's Flutter app, handled flaky school Wi-Fi via an offline SQLite queue with idempotent backend syncing.\n• In EventRegister & CIT MedConnect+, used SELECT ... FOR UPDATE and HTTP 409 slot uniqueness constraints to stop double-booking races.",
    strongKeywords: ['hardest bug', 'toughest bug', 'hikaricp', 'n+1', 'connection pool', 'concurrency', 'race condition', 'security patterns'],
    keywords: ['bug', 'bottleneck', 'performance', 'latency', 'supabase', 'entitygraph', 'select for update', 'offline sync'],
    actions: [{ label: 'SEE VOCABOO DETAILS', type: 'nav', target: 'certificates' }],
    quick: 'Hardest bug'
  },
  {
    id: 'work_style',
    answer:
      "Why UI/UX + Code & Nico's Work Style:\n• Why both: Started with coding, saw how frustrating clunky apps feel, learned Figma & 8-pt design systems — now prototypes designs knowing exact component states, API edges, and responsiveness.\n• Problem-solving flow: Clarify 'done' & constraints → break into core path + edge cases → ship an early wireframe/working slice for feedback → polish, write tests, & document.\n• Teamwork example: On CIT MedConnect+, ran a quick spike settling a client-vs-backend slot filtering debate by proving backend queries + DB constraints prevent double-booking leaks.\n• Personal edge: Adaptability, self-discipline, low-ego ownership, & clear communication.",
    strongKeywords: ['work ethic', 'work style', 'why ui', 'conflict', 'teamwork', 'strength', 'strengths', 'weakness', 'grow next', 'differentiator'],
    keywords: ['approach', 'workflow', 'process', 'design and code', 'behavioral', 'personality', 'habit'],
    actions: [{ label: 'READ DOSSIER', type: 'nav', target: 'about' }]
  },
  {
    id: 'conferences',
    answer:
      'Conferences & Tech Events:\n• ICDTE 2026 (Okayama, Japan | Oct 30 – Nov 1, 2026): Presented Vocaboo (Paper ID: DE5016) in Online Session 1 (AI-Driven Intelligent Educational Platforms and Learning Analytics) and won Best Presenter.\n• TekCon 2026 & PitchPerfect (CIT-U IT411): Presented the Vocaboo research poster and 2-minute product/research pitch.\n• Cebu ICT Student Congress (Nov 2026) & GDG Cebu DevFest 2025 (Nov 2025).',
    strongKeywords: ['conference', 'conferences', 'tekcon', 'pitchperfect', 'devfest', 'ict student congress', 'tech events'],
    keywords: ['event', 'events', 'gdg', 'cebu ict', 'poster', 'pitch', 'presentation'],
    actions: [
      { label: 'ICDTE CERT PDF ↗', type: 'link', target: '/pdfs/ICDTE_2026_Certificate.pdf' },
      { label: 'BADGES CHAPTER', type: 'nav', target: 'certificates' }
    ]
  },
  {
    id: 'certificates',
    answer:
      'Nico holds 17+ verified credentials across Cloud, PM, UI/UX, AI & Security, led by:\n• Research Honor: Best Presenter — ICDTE 2026 (Okayama, Japan, Paper DE5016)\n• Cloud & Security: AWS Serverless Demonstrated (2026), AWS Academy Cloud Architecting, Cloud Foundations & Generative AI Foundations, IBM Cybersecurity Fundamentals, Cisco Linux Unhatched\n• PM & UI/UX: PMI CPMAI, PMI Predictive PM, PMI GenAI for Project Managers, IBM Enterprise Design Thinking, PM Fundamentals, Agile Explorer, Canva Design School\n• AI, Data & Comm: IBM AI Fundamentals, AI Ready ASEAN, Kaggle Data Visualization, Cisco Creating Compelling Reports & English for IT 1–2 (CEFR B2).',
    strongKeywords: ['certificates', 'certifications', 'badges', 'aws', 'pmi', 'ibm', 'cisco', 'canva', 'kaggle', 'cefr'],
    keywords: [
      'certificate', 'certification', 'certified', 'achievement', 'achievements', 'credentials',
      'credly', 'serverless', 'architecting', 'cpmai', 'design thinking'
    ],
    actions: [
      { label: 'VIEW BADGES CHAPTER', type: 'nav', target: 'certificates' },
      { label: 'ICDTE CERT PDF ↗', type: 'link', target: '/pdfs/ICDTE_2026_Certificate.pdf' }
    ],
    quick: 'Badges'
  },
  {
    id: 'github',
    answer: 'You can inspect Nico’s live pinned repositories (Vocaboo, ChromaProof, my-portfolio, Cit-MedConnect-) and 52-week contribution heatmap right in the GitHub chapter, or open his GitHub profile directly.',
    strongKeywords: ['github', 'repositories', 'heatmap'],
    keywords: ['git', 'repo', 'repos', 'repository', 'commits', 'commit', 'activity', 'code', 'source'],
    actions: [
      { label: 'GITHUB ACTIVITY', type: 'nav', target: 'github' },
      { label: 'GITHUB PROFILE ↗', type: 'link', target: GITHUB_URL }
    ]
  }
];

export const GREETING_MESSAGE = {
  text: `Hey there! 👋 I'm ${BOT_NAME}, Nico's AI assistant. Ask me about any of his 13 projects (Vocaboo, EventRegister, ChromaProof, BookBud, Mactan Newtown 360°...), his 500-hr OJT availability, hardest bugs solved, ICDTE Japan award, or tech stack!`,
  actions: []
};

export const FALLBACK_MESSAGE = {
  text: "Hmm, I didn't find an exact match for that yet 🤔 Try asking about a specific project (e.g., Vocaboo, EventRegister, ChromaProof, ContextSwitch, BookBud, Mactan Newtown), OJT availability, hardest bug, badges, or message Nico directly!",
  actions: [
    { label: 'VIEW PROJECTS', type: 'nav', target: 'projects' },
    { label: 'CONTACT NICO', type: 'nav', target: 'contacts' }
  ]
};

// Quick-reply chips shown in NICO-BOT
export const QUICK_REPLIES = [...FAQ_ITEMS, ...CHAT_EXTRAS]
  .filter((item) => item.quick)
  .map((item) => ({ id: item.id, label: item.quick }));

// ------------------------------------------------------------
// Weighted Knowledge-Base Matching Engine (runs in-browser)
// ------------------------------------------------------------
const normalize = (text) =>
  text
    .toLowerCase()
    .replace(/ñ/g, 'n')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const matchKeywordScore = (cleanKw, padded, tokens, phraseBonus, wordBonus) => {
  if (!cleanKw) return 0;

  if (cleanKw.includes(' ')) {
    if (padded.includes(` ${cleanKw} `)) return phraseBonus;
    return 0;
  }

  if (tokens.includes(cleanKw)) return wordBonus;

  if (
    cleanKw.length >= 5 &&
    tokens.some((t) => t.length >= 5 && (t.startsWith(cleanKw) || cleanKw.startsWith(t)))
  ) {
    return wordBonus * 0.75;
  }

  return 0;
};

// Pre-normalize keywords and searchable copy once on load for zero per-query regex overhead
const ALL_CANDIDATES = [...CHAT_EXTRAS, ...FAQ_ITEMS].map((item) => ({
  item,
  strong: (item.strongKeywords || []).map(normalize).filter(Boolean),
  normal: (item.keywords || []).map(normalize).filter(Boolean),
  searchable: normalize(`${item.question || ''} ${item.answer || ''}`)
}));

const CANDIDATES_BY_ID = new Map(ALL_CANDIDATES.map((entry) => [entry.item.id, entry.item]));

const scoreCandidate = (entry, normalized, tokens) => {
  const padded = ` ${normalized} `;
  let score = 0;

  entry.strong.forEach((kw) => {
    score += matchKeywordScore(kw, padded, tokens, 4.5, 3.2);
  });

  entry.normal.forEach((kw) => {
    score += matchKeywordScore(kw, padded, tokens, 2.2, 1.0);
  });

  // Subtle answer/question text scan for unexpected specific terms (e.g. "Flyway", "Mailtrap", "Hilt")
  tokens.forEach((tok) => {
    if (tok.length >= 5 && entry.searchable.includes(tok)) {
      score += 0.35;
    }
  });

  return score;
};

export const findAnswer = (rawText) => {
  const normalized = normalize(rawText);
  if (!normalized) return FALLBACK_MESSAGE;

  const tokens = normalized.split(' ').filter(Boolean);

  let best = null;
  let bestScore = 0;

  ALL_CANDIDATES.forEach((entry) => {
    const score = scoreCandidate(entry, normalized, tokens);
    if (score > bestScore) {
      best = entry.item;
      bestScore = score;
    }
  });

  if (!best || bestScore < 0.7) return FALLBACK_MESSAGE;
  return { text: best.answer, actions: best.actions || [] };
};

export const getAnswerById = (id) => {
  const item = CANDIDATES_BY_ID.get(id);
  return item ? { text: item.answer, actions: item.actions || [] } : FALLBACK_MESSAGE;
};

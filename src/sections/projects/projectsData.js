export const PROJECTS_DATA = [
  {
    id: 0,
    slug: 'vocaboo',
    questNumber: 'FLAGSHIP #01',
    category: 'Full-Stack • AI Research',
    filterCategories: ['Full-Stack', 'Mobile & Web'],
    role: 'Team Lead • PM & Full-Stack',
    metrics: ['ICDTE 2026 Best Presenter', '96% Completion • 76.2 SUS'],
    status: 'AWARDED • OKAYAMA, JAPAN',
    statusColor: '#0F4C81',
    statusTextColor: '#FFFFFF',
    title: 'Vocaboo',
    tagline: 'Cebuano-to-English Adaptive Vocabulary & Literacy Platform',
    summary:
      'Award-winning BSIT capstone (ICDTE 2026 Paper DE5016) helping Grades 4–6 learners transition from Cebuano mother-tongue instruction to English via L1 anchoring, Deepgram speech checks, and Gemini AI.',
    previewImage: '/projects/cover-vocaboo.png',
    previewAlt: 'Vocaboo adaptive Cebuano-to-English mobile app, web admin portal, and ICDTE 2026 benchmarks',
    cardTech: ['Flutter + SQLite', 'React 19', 'Spring Boot 3', 'PostgreSQL 17'],
    architecture: [
      { label: 'Mobile & Offline', value: 'Flutter (Android), SQLite offline queue & idempotent sync, Android KeyStore + R.A. 10173 zero-PII PIN onboarding' },
      { label: 'Teacher Web Portal', value: 'React Teacher/Admin Portal deployed on Render' },
      { label: 'Backend & Tuning', value: 'Java 23, Spring Boot 3.3.4, HikariCP transaction pooler tuning (max-pool-size=5), @EntityGraph & streaming CSV (>70% faster exports)' },
      { label: 'AI & Speech', value: 'Google Gemini AI Word Sandbox (offline fallback) & Deepgram ASR pronunciation feedback' }
    ],
    features: [
      '4-tier Leitner mastery loop (LEARNING → FAMILIAR → PROFICIENT → MASTERED) with 70/30 Diagnostic Check',
      'Addresses Bisaya phonological interference (/p/-/f/, /b/-/v/, /i/-/e/, /θ/) with L1 Cebuano audio anchoring',
      'Validated with N=53 learners & teachers: 96.0% lesson completion, 76.20 SUS score, 4.85/5 teacher rating, 44/44 mobile tests',
      'Won Best Presenter at the 10th Int’l Conf. on Digital Technology in Education (ICDTE 2026, Japan)'
    ],
    pdfUrl: '/pdfs/ICDTE_2026_Certificate.pdf',
    pdfFileName: 'ICDTE_2026_Certificate.pdf',
    pdfPages: 1,
    galleryHeading: 'Vocaboo — Mobile App, Web Portal & Field Proof',
    screens: [
      {
        id: 'voc-mobile',
        label: 'Flutter Quiz UI',
        src: '/projects/vocaboo/mobile-quiz.png',
        caption: 'Active Cebuano-to-English retrieval session on Android showing BIBO level badge, L1 Cebuano tip, and guided correction feedback.',
        uxNote: 'Large touch targets, Cebuano L1 hint framing, and high-contrast green/red feedback banners tailored for Grades 4–6 learners.'
      },
      {
        id: 'voc-admin',
        label: 'Admin Web Portal',
        src: '/projects/vocaboo/admin-signin.jpg',
        caption: 'Deployed React Teacher & Admin Web Management Panel hosted on Render (vocaboo-admin-uhxt.onrender.com).',
        uxNote: 'Unified role portal giving teachers direct CSV curriculum import, section management, and analytics exports.'
      },
      {
        id: 'voc-kpi',
        label: 'ICDTE KPI Results',
        src: '/projects/vocaboo/field-kpi.png',
        caption: 'Empirical classroom validation (N=53) from ICDTE 2026: 96.0% completion, 93.8% legibility, 76.20 child-adapted SUS, and 4.85/5 teacher rating.',
        uxNote: 'Measured touch-target ease (81.2%) and first-use independence gaps directly informed enlarged controls and audio cues.'
      },
      {
        id: 'voc-lab',
        label: 'Learner Field Test',
        src: '/projects/vocaboo/classroom-learner.jpg',
        caption: 'Public elementary school learner testing Vocaboo on Android during Phase 2 Cebuano-English validation.',
        uxNote: 'Field usability observation confirmed R.A. 10173 zero-PII PIN onboarding worked smoothly in shared classroom devices.'
      },
      {
        id: 'voc-teachers',
        label: 'Teacher Demo',
        src: '/projects/vocaboo/classroom-teachers.jpg',
        caption: 'Presenting live Vocaboo Teacher Analytics dashboard and classroom sync workflows to partner elementary educators.',
        uxNote: 'Direct teacher walkthrough sessions validated wrong-answer heatmaps and report card exports (+100 teacher NPS).'
      },
      {
        id: 'voc-arch',
        label: 'System Architecture',
        src: '/projects/vocaboo/architecture.png',
        caption: 'End-to-end architecture connecting Flutter + SQLite offline queue to Spring Boot, Supabase PostgreSQL, Deepgram ASR, and Gemini AI.',
        uxNote: 'Designed idempotent SQLite synchronization + HikariCP transaction-pool tuning so unstable classroom Wi-Fi never drops progress.'
      }
    ],
    liveUrl: 'https://vocaboo-admin-uhxt.onrender.com',
    codeUrl: 'https://github.com/NicoJohnColo/Vocaboo'
  },
  {
    id: 1,
    slug: 'cit-medconnect',
    questNumber: 'QUEST #02',
    category: 'Full-Stack',
    filterCategories: ['Full-Stack'],
    role: 'Full-Stack • UI/UX • Scrum Master',
    metrics: ['HTTP 409 Slot Locking', 'RBAC + Clinic EMR'],
    status: 'REACT • SPRING • MYSQL',
    statusColor: '#FF2E63',
    statusTextColor: '#FFFFFF',
    title: 'CIT MedConnect+',
    tagline: 'Campus Clinic Appointment & Medical Records Platform',
    summary:
      'Full-stack clinic platform for CIT-U students and staff featuring 3-step appointment booking, concurrency slot locking, digital medical records, vital-sign tracking, and campus announcements.',
    previewImage: '/projects/cover-cit-medconnect.png',
    previewAlt: 'CIT MedConnect+ Product Showcase cover page',
    cardTech: ['React 18', 'Spring Boot 4', 'Java 21', 'MySQL'],
    architecture: [
      { label: 'Frontend', value: 'React 18, React Router v6, Axios, Styled Components, Lucide Icons' },
      { label: 'Backend', value: 'Java 21, Spring Boot 4.0, Spring Data JPA, Spring Security (BCrypt & RBAC)' },
      { label: 'Database', value: 'MySQL (citmedconnect_db)' }
    ],
    features: [
      '3-step appointment booking with backend concurrency slot locking (HTTP 409 double-booking protection)',
      'Searchable appointments list, weekly 15-min calendar & status tracking (Pending → Completed)',
      'Digital medical records with vital signs (BP, HR, temp, weight, BMI), prescriptions & allergies',
      'Student notification inbox & clinic staff broadcast announcements + audit logs'
    ],
    pdfUrl: '/pdfs/CIT_MedConnect_Showcase.pdf',
    pdfFileName: 'CIT_MedConnect_Showcase.pdf',
    pdfPages: 6,
    codeUrl: 'https://github.com/NicoJohnColo/Cit-MedConnect-',
    secondaryCodeUrl: 'https://github.com/ortizanomarclouis/CitMedConnect',
    secondaryCodeLabel: 'BACKEND REPO ⚙️'
  },
  {
    id: 2,
    slug: 'bookbud',
    questNumber: 'QUEST #03',
    category: 'Full-Stack • Mobile',
    filterCategories: ['Full-Stack', 'Mobile & Web'],
    role: 'Full-Stack & UI/UX Designer',
    metrics: ['Web + Kotlin Android', 'Stripe Webhooks + ISBN'],
    status: 'WEB + ANDROID + API',
    statusColor: '#0077B6',
    statusTextColor: '#FFFFFF',
    title: 'BookBud',
    tagline: 'Peer-to-Peer Book Rental & Selling Marketplace',
    summary:
      'Cross-platform web and native Kotlin Android marketplace powered by a shared Spring Boot REST API with Google Books ISBN auto-fill, Stripe PaymentIntents, and live order tracking.',
    previewImage: '/projects/cover-bookbud.png',
    previewAlt: 'BookBud Product Showcase cover page',
    cardTech: ['React 19', 'Kotlin Android', 'Spring Boot 3.5', 'PostgreSQL'],
    architecture: [
      { label: 'Web Client', value: 'React 19, React Router v7, Axios, Stripe React JS' },
      { label: 'Mobile Client', value: 'Kotlin Android, Retrofit, Dagger-Hilt, Coroutines, CameraX/MLKit, Stripe SDK' },
      { label: 'Backend & DB', value: 'Spring Boot 3.5, Java 21, Spring Data JPA, JWT, PostgreSQL (Supabase)' },
      { label: 'Integrations', value: 'Stripe Payments & Webhooks, Google OAuth, Google Books ISBN API' }
    ],
    features: [
      'Catalog search & filter chips (type, genre, condition, price), wishlist & own-listing guard',
      'Book listing management with cover uploads & Google Books ISBN barcode auto-fill',
      '4-tap Rent or Buy checkout supporting Cash handoff and verified Stripe webhook state transitions',
      'Transaction lifecycle tracking with 1–5 star peer ratings, earnings ledger & alerts'
    ],
    pdfUrl: '/pdfs/BookBud_Showcase.pdf',
    pdfFileName: 'BookBud_Showcase.pdf',
    pdfPages: 6,
    codeUrl: 'https://github.com/NicoJohnColo/IT342-Colo-BookBud'
  },
  {
    id: 3,
    slug: 'contextswitch',
    questNumber: 'QUEST #04',
    category: 'Front-End • Extension',
    filterCategories: ['Front-End'],
    role: 'Solo Developer',
    metrics: ['Chrome Ext MV3', '20-Version Snapshots'],
    status: 'LOCAL-FIRST • MV3 EXT',
    statusColor: '#15803D',
    statusTextColor: '#FFFFFF',
    title: 'ContextSwitch',
    tagline: 'Versioned Workspaces & Tab Focus Browser Extension',
    summary:
      'Local-first React + TypeScript workspace and Manifest V3 browser extension that turns 20+ open tabs, PDFs, and docs into versioned, distraction-free Context Capsules.',
    previewImage: '/projects/cover-contextswitch.png',
    previewAlt: 'ContextSwitch Product Showcase cover page',
    cardTech: ['React 19', 'TypeScript', 'Vite', 'Chrome Ext MV3'],
    architecture: [
      { label: 'Web App', value: 'React 19, TypeScript, Vite, Custom CSS Design System' },
      { label: 'Extension', value: 'Chromium Companion Extension (Manifest V3), Service Worker & Content Script' },
      { label: 'Persistence', value: '100% Local-First (localStorage), RegEx URL/PDF/Docs Parser, JSON Backup' }
    ],
    features: [
      'Smart Paste parser for web links, local file:// PDFs, Google Docs/Sheets & Notion',
      '1-click Chromium Companion Extension capturing open tabs & PDFs via URL hash import',
      'Staged Focus Bridge drawer with primary workspace, reference queue & per-link notes',
      'Temporal Snapshots (up to 20 versions per capsule) with diffs, restore & JSON backup'
    ],
    pdfUrl: '/pdfs/ContextSwitch_Showcase.pdf',
    pdfFileName: 'ContextSwitch_Showcase.pdf',
    pdfPages: 10,
    codeUrl: 'https://github.com/NicoJohnColo/ContextSwitch'
  },
  {
    id: 4,
    slug: 'mactan-newtown',
    questNumber: 'QUEST #05',
    category: 'UI/UX Design',
    filterCategories: ['UI/UX Design'],
    role: 'UI/UX Designer (Figma)',
    metrics: ['12 Responsive Flows', 'Frosted-Glass HUD'],
    status: 'FIGMA • WEBSITE REDESIGN',
    statusColor: '#7C3AED',
    statusTextColor: '#FFFFFF',
    title: 'Mactan Newtown 360°',
    tagline: 'Modern Coastal Light Virtual Tour Redesign (mata.ph/mactannewtown)',
    summary:
      'Modern Coastal Light UI/UX redesign replacing bare low-contrast text and static chrome with frosted-glass wayfinding, category filters, interactive floor plans, Guided Tour mode, and responsive flows.',
    previewImage: '/projects/mactan-newtown/cover.png',
    previewAlt: 'Mactan Newtown Virtual Tour reimagined UI/UX Challenge cover page',
    cardTech: ['Figma', 'Glass HUD', 'Guided Tour', 'Desktop + Mobile'],
    caseStudy: {
      challenge:
        'The live virtual tour placed unbacked white labels directly over bright coastal skies, paired outdated italic fonts with dense static chrome, and hid room orientation on mobile.',
      solution:
        'Designed a Modern Coastal Light system (Poppins + Inter, navy #16233F & sand gold #C29A6B) with legible frosted-glass HUD pills, collapsible rail controls, breadcrumb trails, and synced 2D floorplan FOV radar.',
      outcome:
        'Delivered 15 cohesive Figma screens across Desktop (1440px), Tablet, and Mobile Auto Layout—adding Guided Tour mode, Accessibility disclosures, and a single-thumb Viewing Inquiry sheet.'
    },
    architecture: [
      { label: 'Design Tool', value: 'Figma (Desktop 1440px, Tablet & Mobile Responsive Auto Layout + Token System)' },
      { label: 'Navigation UX', value: 'Breadcrumb Trails, Property Category Filters & Collapsible Location Explorer' },
      { label: 'Key Flows', value: '360° Onboarding, Floor Plan Hotspot Map, Guided Tour Mode & Viewing Inquiry Drawer' }
    ],
    features: [
      'Replaced dense legacy overlays with clean breadcrumb navigation, search, and Residences/Hotels/Offices/Lifestyle filter chips',
      'Collapsible left explorer panel and bottom scene carousel with room progress indicator ("3 of 8 viewed")',
      'Interactive 2D floor plan minimap & modal synced with interior 360° hotspots plus accessibility & safety notes',
      'Step-by-step Guided Tour bar and integrated Schedule a Viewing inquiry flow across desktop, tablet, and mobile'
    ],
    figmaUrl:
      'https://www.figma.com/design/VFhCD1yn9Fua4shd2uVpS5/NicoJohn_Colo_UI-UX_Challenge?node-id=3-7989&t=GjLOBE7bFc9NPrl8-1',
    screens: [
      {
        id: 'cover',
        label: 'Cover',
        src: '/projects/mactan-newtown/cover.png',
        caption: 'Modern Coastal Light redesign cover for mata.ph/mactannewtown showcasing desktop & mobile flows.',
        uxNote: 'Establishes clear typographic hierarchy and dual desktop + mobile spatial preview before entering the tour.'
      },
      {
        id: 'd02',
        label: 'Aerial Explore',
        src: '/projects/mactan-newtown/desktop-explore.png',
        caption: 'Aerial township explorer with collapsible directory, category filter pills, and mini township map.',
        uxNote: 'Replaces floating white sky-text with semi-opaque frosted containers and adds Residences / Hotels / Offices filter pills.'
      },
      {
        id: 'd01',
        label: 'Welcome 360°',
        src: '/projects/mactan-newtown/desktop-welcome.png',
        caption: 'Clear onboarding splash card explaining touch/mouse controls and offering Start Exploring or Guided Tour.',
        uxNote: 'Reduces first-visit bounce by giving casual browsers a 1-click Guided Tour path alongside free 360° navigation.'
      },
      {
        id: 'd03',
        label: 'Property Panel',
        src: '/projects/mactan-newtown/desktop-property.png',
        caption: 'Selected property drawer for Costavida Residential Resort listing unit types, areas, and amenities.',
        uxNote: 'Groups floor areas, unit mix, and quick jump buttons inside a scannable left rail instead of hiding specs off-screen.'
      },
      {
        id: 'd04',
        label: 'Unit Interior',
        src: '/projects/mactan-newtown/desktop-interior.png',
        caption: '360° interior view pairing spatial navigation arrows, scene progress tracker, and synced floor plan radar.',
        uxNote: 'Adds room completion feedback ("3 of 8 viewed") and live orientation radar so visitors never feel lost inside suites.'
      },
      {
        id: 'd05',
        label: 'Floor Plan',
        src: '/projects/mactan-newtown/desktop-floorplan.png',
        caption: 'Interactive floor plan modal with clickable room pins, indicative specs, floor plan download, and viewing CTA.',
        uxNote: 'Synchronizes architectural floor plans with clickable room pins and pairs dimensions directly with inquiry conversion.'
      },
      {
        id: 'd07',
        label: 'Guided Tour',
        src: '/projects/mactan-newtown/desktop-guided-tour.png',
        caption: 'Distraction-free auto-advancing Guided Tour playback mode with progress bars and narration card.',
        uxNote: 'Hides heavy secondary panels during auto-playback, keeping only play/pause, progress, and concise narration in view.'
      },
      {
        id: 'd08',
        label: 'Hotel Suite',
        src: '/projects/mactan-newtown/desktop-belmont.png',
        caption: 'Belmont Hotel Mactan room tour surfacing Accessibility Features alongside amenities & room categories.',
        uxNote: 'Elevates step-free / accessibility info into primary room cards rather than burying compliance details in footnotes.'
      },
      {
        id: 'viewing',
        label: 'Viewing Drawer',
        src: '/projects/mactan-newtown/desktop-schedule-viewing.png',
        caption: 'Slide-over Schedule a Viewing drawer keeping context anchored to the selected unit.',
        uxNote: 'Pre-fills the active property unit inside a lightweight drawer so prospects inquire without losing their current view.'
      },
      {
        id: 't01',
        label: 'Tablet UI',
        src: '/projects/mactan-newtown/tablet-interior.png',
        caption: 'Compact rail navigation and floating scene switcher tailored cleanly for tablet screens.',
        uxNote: 'Adapts the left explorer into an icon rail on tablet viewports, reclaiming 360° viewport canvas width.'
      },
      {
        id: 'm02',
        label: 'Mobile UI',
        src: '/projects/mactan-newtown/mobile-explore.png',
        caption: 'Thumb-friendly mobile aerial explorer with scrollable category chips and bottom preview sheet.',
        uxNote: 'Moves filter chips and unit switchers into the lower thumb zone with swipeable bottom sheets.'
      },
      {
        id: 'm06',
        label: 'Mobile Inquiry',
        src: '/projects/mactan-newtown/mobile-inquiry.png',
        caption: 'Streamlined mobile Schedule a Viewing bottom sheet with quick Call / Email / Viber toggles.',
        uxNote: 'Offers instant Philippine-preferred Call, Email, or Viber channel toggles alongside compact form inputs.'
      }
    ]
  },
  {
    id: 5,
    slug: 'eventregister',
    questNumber: 'QUEST #06',
    category: 'Full-Stack',
    filterCategories: ['Full-Stack'],
    role: 'Solo Full-Stack Engineer',
    metrics: ['HMAC-SHA256 QR', 'Live Camera Check-In'],
    status: 'LIVE • SPRING + REACT',
    statusColor: '#1D4ED8',
    statusTextColor: '#FFFFFF',
    title: 'EventRegister',
    tagline: 'Cebu Event Registration & Signed QR Check-In Platform',
    summary:
      'Deployed full-stack event ticketing & QR check-in platform with capacity waitlist queues, HMAC-signed boarding passes via web and email, camera door scanning, CSV exports, and RBAC audit logs.',
    previewImage: '/projects/cover-eventregister.png',
    previewAlt: 'EventRegister QR check-in platform cover showcase',
    cardTech: ['React 19', 'TypeScript', 'Spring Boot 4', 'PostgreSQL'],
    architecture: [
      { label: 'Frontend', value: 'React 19, TypeScript 5, Vite 6, Tailwind v4, TanStack Query, React Hook Form + Zod' },
      { label: 'Scanning & QR', value: 'qrcode.react, html5-qrcode Camera Scanner, ZXing Server-Side QR PNG' },
      { label: 'Backend & Auth', value: 'Java 21, Spring Boot 4.2, Spring Security (JWT + BCrypt RBAC), Spring Mail' },
      { label: 'Database & Host', value: 'PostgreSQL 17 (Supabase) & Deployed HTTPS on Render' }
    ],
    features: [
      'Instant Cebu (Asia/Manila UTC+8) event booking with 11-digit PH mobile validation & automated HTML QR email passes',
      'SELECT ... FOR UPDATE race protection & automatic FIFO waitlist queue with one-click seat promotion',
      'Live rear-camera door scanner (ER1 HMAC-SHA256 verification, duplicate-scan guard & undo) + Organizer/Door Staff RBAC',
      'Operations dashboard tracking seat utilization, per-IP rate limiting (HTTP 429), CSV exports & timestamped audit logs'
    ],
    videoUrl: '/videos/EventRegister-Video-Demo.mp4',
    videoDriveUrl:
      'https://drive.google.com/file/d/14x25ZTbarMi-DhkukDmiBo9hg7eeSF0C/view?usp=sharing',
    videoCaption:
      'Complete Level 3 walkthrough: mobile RSVP, Mailtrap QR email, waitlist promotion, live camera check-in, CSV export & Supabase PostgreSQL verification.',
    liveUrl: 'https://event-registration-qr-checkin.onrender.com',
    codeUrl: 'https://github.com/NicoJohnColo/event-registration-qr-checkin'
  },
  {
    id: 6,
    slug: 'chromaproof',
    questNumber: 'QUEST #07',
    category: 'Front-End • UI Systems',
    filterCategories: ['Front-End', 'UI/UX Design'],
    role: 'Solo Creator • Frontend Engineer',
    metrics: ['OKLCH + WCAG/APCA', '4-Screen Live Preview'],
    status: 'FRONTEND • COLOR TOOLKIT',
    statusColor: '#0284C7',
    statusTextColor: '#FFFFFF',
    title: 'ChromaProof',
    tagline: 'Live UI & OKLCH Color Accessibility Playground',
    summary:
      '100% client-side TypeScript theme workbench where designers and developers test colors on a 4-screen live mini-website, catch WCAG/APCA contrast failures in OKLCH, and export Light/Dark tokens.',
    previewImage: '/projects/cover-chromaproof.png',
    previewAlt: 'ChromaProof live OKLCH and WCAG accessibility studio preview',
    cardTech: ['React', 'TypeScript', 'Vite', 'OKLCH / WCAG'],
    architecture: [
      { label: 'Architecture', value: 'Feature-sliced client app (app → features → shared) with strict --cp-* vs --pv-* CSS token isolation' },
      { label: 'Color Science', value: 'Perceptual OKLCH & HEX editing, Smart Fix Contrast lightness nudging, WCAG 2.1 + APCA + CVD simulation' },
      { label: 'Developer DX', value: 'Import CSS / Tailwind / shadcn tokens with repair diffs & export light-dark() CSS or JSON with Undo/Redo' }
    ],
    features: [
      'Live interactive 4-screen sandbox (Landing, Dashboard, Login, Pricing) in Light, Dark, or Split View & Mobile 390px',
      'Real-time WCAG & APCA contrast audits with Color-Vision Deficiency (protanopia/deuteranopia/tritanopia) simulation',
      'One-click Smart Fix Contrast and image swatch extractor preserving perceptual hue',
      'Clean CSS light-dark() and Tailwind/shadcn token import & export with X-Ray pin inspector'
    ],
    caseStudy: {
      challenge:
        'Flat 5-swatch palette tools hide contrast bugs on real buttons, form helpers, and dark surfaces, while host studio CSS frequently leaks into preview UIs.',
      solution:
        'Built an isolated --cp-* / --pv-* token boundary driving a live 4-screen mini-app (Landing, Dashboard, Login, Pricing) in perceptual OKLCH with live WCAG/APCA checks and one-click Smart Fix Lightness.',
      outcome:
        'Designers catch 18+ semantic contrast pairs simultaneously across Light/Dark & CVD modes and export copy-ready light-dark() CSS or Tailwind v4 tokens in seconds.'
    },
    galleryHeading: 'ChromaProof — OKLCH & Accessibility Studio',
    screens: [
      {
        id: 'cp-studio',
        label: 'OKLCH Studio UI',
        src: '/projects/chromaproof/studio.png',
        caption: 'Interactive workbench editing semantic OKLCH tokens live against Landing, Dashboard, Login & Pricing views with 18/18 contrast checks.',
        uxNote: 'Keeps semantic roles (Surface, Muted Text, Primary, On Primary) synced to Desktop & 390px Mobile frames without leaving the canvas.'
      },
      {
        id: 'cp-landing',
        label: 'Smart Fix L Demo',
        src: '/projects/chromaproof/landing.png',
        caption: 'Zero-signup guest entry featuring an interactive broken muted-gray demo card (2.56:1 Fail) fixed in one click via OKLCH lightness shifting.',
        uxNote: 'Lets visitors experience Smart Fix Contrast in 3 seconds on the landing screen before opening the full studio.'
      }
    ],
    liveUrl: '/chromaproof/index.html',
    codeUrl: 'https://github.com/NicoJohnColo/ChromaProof'
  },
  {
    id: 7,
    slug: 'ocean-haven-receivo',
    questNumber: 'QUEST #08',
    category: 'Enterprise • ServiceNow',
    filterCategories: ['Enterprise', 'Full-Stack'],
    role: 'Frontend Dev • Service Portal & React',
    metrics: ['ServiceNow ES2021', 'GlideAJAX + Receipts'],
    status: 'SERVICENOW • PORTAL',
    statusColor: '#0F766E',
    statusTextColor: '#FFFFFF',
    title: 'Ocean Haven & ReceiVo',
    tagline: 'ServiceNow Hotel Booking Portal & Digital Receipt Locker',
    summary:
      'Enterprise web workflows uniting the CSIT342 Ocean Haven ServiceNow reservation portal (GlideAJAX + PricingUtils widgets) and ReceiVo, a React 19 + ServiceNow digital receipt vault for healthcare claims.',
    previewImage: '/projects/cover-servicenow.png',
    previewAlt: 'Ocean Haven ServiceNow reservation portal and ReceiVo receipt locker preview',
    cardTech: ['ServiceNow Portal', 'ES2021 Scripts', 'GlideAJAX', 'React 19'],
    architecture: [
      { label: 'Ocean Haven', value: 'ServiceNow Service Portal Widgets, ECMAScript 2021 Script Includes, GlideAJAX, UI Policies & ACLs' },
      { label: 'Pricing & Flows', value: 'Dynamic PricingUtils summaries, URL-parameter room handoff & guest reservation lookup' },
      { label: 'ReceiVo', value: 'React 19 frontend integrated with ServiceNow backend for digital receipt previews & claim filtering' }
    ],
    features: [
      'Interactive Room Reservation & Sports Activity booking widgets for both guests and registered ServiceNow users',
      'Server-validated dynamic PricingUtils policy & rate calculations via asynchronous GlideAJAX calls',
      'Digital receipt image previews, keyword/date filtering, and audit-ready detail views for reimbursement claims',
      'Built for ServiceNow Enterprise Service Portal standards (ACLs, UI policies, modular Script Includes)'
    ],
    codeUrl: 'https://github.com/NicoJohnColo'
  }
];

export const CATEGORIES = [
  'ALL MISSIONS',
  'Full-Stack',
  'Mobile & Web',
  'Front-End',
  'UI/UX Design',
  'Enterprise'
];

import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import './Projects.css';
import PdfShowcaseModal from './PdfShowcaseModal';
import ScreenGalleryModal from './ScreenGalleryModal';
import VideoDemoModal from './VideoDemoModal';

const PROJECTS_DATA = [
  {
    id: 1,
    questNumber: 'QUEST #01',
    category: 'Full-Stack',
    filterCategories: ['Full-Stack'],
    status: 'REACT • SPRING • MYSQL',
    statusColor: '#FF2E63',
    statusTextColor: '#FFFFFF',
    title: 'CIT MedConnect+',
    tagline: 'Campus Clinic Appointment & Medical Records Platform',
    summary:
      'Full-stack clinic platform for CIT-U students and staff featuring 3-step appointment booking, digital medical records, vital-sign tracking, and campus announcements.',
    previewImage: '/projects/cover-cit-medconnect.png',
    previewAlt: 'CIT MedConnect+ Product Showcase cover page',
    cardTech: ['React 18', 'Spring Boot 4', 'Java 21', 'MySQL'],
    architecture: [
      { label: 'Frontend', value: 'React 18, React Router v6, Axios, Styled Components, Lucide Icons' },
      { label: 'Backend', value: 'Java 21, Spring Boot 4.0, Spring Data JPA, Spring Security (BCrypt & RBAC)' },
      { label: 'Database', value: 'MySQL (citmedconnect_db)' }
    ],
    features: [
      '3-step appointment booking with open clinic slots, reason & symptom notes',
      'Searchable appointments list, weekly calendar & status tracking (Pending → Completed)',
      'Digital medical records with vital signs (BP, HR, temp, weight), prescriptions & allergies',
      'Student notification inbox & clinic staff broadcast announcements + slot management'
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
    questNumber: 'QUEST #02',
    category: 'Full-Stack • Mobile',
    filterCategories: ['Full-Stack', 'Mobile & Web'],
    status: 'WEB + ANDROID + API',
    statusColor: '#0077B6',
    statusTextColor: '#FFFFFF',
    title: 'BookBud',
    tagline: 'Peer-to-Peer Book Rental & Selling Marketplace',
    summary:
      'Cross-platform web and Android marketplace powered by a Spring Boot REST API with Google Books ISBN auto-fill, Stripe checkouts, and live order tracking.',
    previewImage: '/projects/cover-bookbud.png',
    previewAlt: 'BookBud Product Showcase cover page',
    cardTech: ['React 19', 'Kotlin Android', 'Spring Boot 3.5', 'PostgreSQL'],
    architecture: [
      { label: 'Web Client', value: 'React 19, React Router v7, Axios, Stripe React JS' },
      { label: 'Mobile Client', value: 'Kotlin Android, Retrofit, Dagger-Hilt, Coroutines, Stripe SDK' },
      { label: 'Backend & DB', value: 'Spring Boot 3.5, Java 21, Spring Data JPA, JWT, PostgreSQL (Supabase)' },
      { label: 'Integrations', value: 'Stripe Payments, Google OAuth, Google Books ISBN API' }
    ],
    features: [
      'Catalog search & filter chips (type, genre, condition, price), wishlist & own-listing guard',
      'Book listing management with cover uploads & Google Books ISBN auto-fill',
      '4-tap Rent or Buy checkout supporting Cash handoff and Stripe PaymentIntent',
      'Transaction lifecycle tracking with 1–5 star peer ratings, earnings ledger & alerts'
    ],
    pdfUrl: '/pdfs/BookBud_Showcase.pdf',
    pdfFileName: 'BookBud_Showcase.pdf',
    pdfPages: 6,
    codeUrl: 'https://github.com/NicoJohnColo/IT342-Colo-BookBud'
  },
  {
    id: 3,
    questNumber: 'QUEST #03',
    category: 'Front-End • Extension',
    filterCategories: ['Front-End'],
    status: 'LOCAL-FIRST • MV3 EXT',
    statusColor: '#15803D',
    statusTextColor: '#FFFFFF',
    title: 'ContextSwitch',
    tagline: 'Versioned Workspaces & Tab Focus Browser Extension',
    summary:
      'Local-first React + TypeScript workspace and Manifest V3 browser extension that turns open tabs, PDFs, and docs into versioned, distraction-free Context Capsules.',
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
    questNumber: 'QUEST #04',
    category: 'UI/UX Design',
    filterCategories: ['UI/UX Design'],
    status: 'FIGMA • WEBSITE REDESIGN',
    statusColor: '#7C3AED',
    statusTextColor: '#FFFFFF',
    title: 'Mactan Newtown 360°',
    tagline: 'Modern Coastal Light Virtual Tour Redesign (mata.ph/mactannewtown)',
    summary:
      'Modern Coastal Light UI/UX redesign replacing bare low-contrast text and static chrome with frosted-glass wayfinding, category filters, interactive floor plans, Guided Tour mode, and responsive desktop + mobile flows.',
    previewImage: '/projects/mactan-newtown/cover.png',
    previewAlt: 'Mactan Newtown Virtual Tour reimagined UI/UX Challenge cover page',
    cardTech: ['Figma', 'Glass HUD', 'Guided Tour', 'Desktop + Mobile'],
    architecture: [
      { label: 'Design Tool', value: 'Figma (Desktop 1440px, Tablet & Mobile Responsive Auto Layout)' },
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
        caption: 'Modern Coastal Light redesign cover for mata.ph/mactannewtown showcasing desktop & mobile flows.'
      },
      {
        id: 'd02',
        label: 'Aerial Explore',
        src: '/projects/mactan-newtown/desktop-explore.png',
        caption: 'Aerial township explorer with collapsible directory, category filter pills, and mini township map.'
      },
      {
        id: 'd01',
        label: 'Welcome 360°',
        src: '/projects/mactan-newtown/desktop-welcome.png',
        caption: 'Clear onboarding splash card explaining touch/mouse controls and offering Start Exploring or Guided Tour.'
      },
      {
        id: 'd03',
        label: 'Property Panel',
        src: '/projects/mactan-newtown/desktop-property.png',
        caption: 'Selected property drawer for Costavida Residential Resort listing unit types, areas, and amenities.'
      },
      {
        id: 'd04',
        label: 'Unit Interior',
        src: '/projects/mactan-newtown/desktop-interior.png',
        caption: '360° interior view pairing spatial navigation arrows, scene progress tracker, and synced floor plan radar.'
      },
      {
        id: 'd05',
        label: 'Floor Plan',
        src: '/projects/mactan-newtown/desktop-floorplan.png',
        caption: 'Interactive floor plan modal with clickable room pins, indicative specs, floor plan download, and viewing CTA.'
      },
      {
        id: 'd07',
        label: 'Guided Tour',
        src: '/projects/mactan-newtown/desktop-guided-tour.png',
        caption: 'Distraction-free auto-advancing Guided Tour playback mode with progress bars and narration card.'
      },
      {
        id: 'd08',
        label: 'Hotel Suite',
        src: '/projects/mactan-newtown/desktop-belmont.png',
        caption: 'Belmont Hotel Mactan room tour surfacing Accessibility Features alongside amenities & room categories.'
      },
      {
        id: 'viewing',
        label: 'Viewing Drawer',
        src: '/projects/mactan-newtown/desktop-schedule-viewing.png',
        caption: 'Slide-over Schedule a Viewing drawer keeping context anchored to the selected unit.'
      },
      {
        id: 't01',
        label: 'Tablet UI',
        src: '/projects/mactan-newtown/tablet-interior.png',
        caption: 'Compact rail navigation and floating scene switcher tailored cleanly for tablet screens.'
      },
      {
        id: 'm02',
        label: 'Mobile UI',
        src: '/projects/mactan-newtown/mobile-explore.png',
        caption: 'Thumb-friendly mobile aerial explorer with scrollable category chips and bottom preview sheet.'
      },
      {
        id: 'm06',
        label: 'Mobile Inquiry',
        src: '/projects/mactan-newtown/mobile-inquiry.png',
        caption: 'Streamlined mobile Schedule a Viewing bottom sheet with quick Call / Email / Viber toggles.'
      }
    ]
  },
  {
    id: 5,
    questNumber: 'QUEST #05',
    category: 'Full-Stack',
    filterCategories: ['Full-Stack'],
    status: 'LIVE • SPRING + REACT',
    statusColor: '#1D4ED8',
    statusTextColor: '#FFFFFF',
    title: 'EventRegister',
    tagline: 'Cebu Event Registration & Signed QR Check-In Platform',
    summary:
      'Deployed full-stack event ticketing & QR check-in platform with capacity waitlist queues, HMAC-signed boarding passes via web and email, camera door scanning, CSV exports, and role-based audit logs.',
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
      'Automatic FIFO waitlist queue on sold-out events with one-click organizer seat promotion & cancellation',
      'Live camera door scanner (with undo & duplicate-scan guard) plus Organizer vs Door Staff RBAC permissions',
      'Operations dashboard tracking real-time seat levels, CSV attendee roster exports & timestamped audit logs'
    ],
    videoUrl: '/videos/EventRegister-Video-Demo.mp4',
    videoDriveUrl:
      'https://drive.google.com/file/d/14x25ZTbarMi-DhkukDmiBo9hg7eeSF0C/view?usp=sharing',
    videoCaption:
      'Complete Level 3 walkthrough: mobile RSVP, Mailtrap QR email, waitlist promotion, live camera check-in, CSV export & Supabase PostgreSQL verification.',
    liveUrl: 'https://event-registration-qr-checkin.onrender.com',
    codeUrl: 'https://github.com/NicoJohnColo/event-registration-qr-checkin'
  }
];

const CATEGORIES = ['ALL MISSIONS', 'Full-Stack', 'Mobile & Web', 'Front-End', 'UI/UX Design'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('ALL MISSIONS');
  const [selectedProject, setSelectedProject] = useState(null);
  const [pdfModalIndex, setPdfModalIndex] = useState(null);
  const [galleryProject, setGalleryProject] = useState(null);
  const [videoProject, setVideoProject] = useState(null);

  const trackRef = useRef(null);

  const pdfProjects = useMemo(() => PROJECTS_DATA.filter((p) => Boolean(p.pdfUrl)), []);

  const filteredProjects =
    activeFilter === 'ALL MISSIONS'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterCategories.includes(activeFilter));

  const openPdfModal = useCallback(
    (project) => {
      const idx = pdfProjects.findIndex((p) => p.id === project.id);
      if (idx !== -1) {
        setSelectedProject(null);
        setGalleryProject(null);
        setVideoProject(null);
        setPdfModalIndex(idx);
      }
    },
    [pdfProjects]
  );

  const openGalleryModal = useCallback((project) => {
    if (project?.screens?.length) {
      setSelectedProject(null);
      setPdfModalIndex(null);
      setVideoProject(null);
      setGalleryProject(project);
    }
  }, []);

  const openVideoModal = useCallback((project) => {
    if (project?.videoUrl) {
      setSelectedProject(null);
      setPdfModalIndex(null);
      setGalleryProject(null);
      setVideoProject(project);
    }
  }, []);

  const handleFilterChange = (cat) => {
    setActiveFilter(cat);
    if (trackRef.current && typeof trackRef.current.scrollTo === 'function') {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  };

  const scrollTrackBy = (offset) => {
    if (trackRef.current && typeof trackRef.current.scrollBy === 'function') {
      trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!selectedProject) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <div className="comic-projects-section">
      {/* Subtle Background Halftone */}
      <div className="comic-projects-bg" aria-hidden="true">
        <div className="projects-dots-screen" />
      </div>

      <div className="comic-projects-container">
        {/* Section Header */}
        <div className="comic-section-header">
          <div className="comic-header-badge">
            <span className="badge-issue">CHAPTER 03</span>
            <span className="badge-rule">SHIPPED PROJECTS</span>
          </div>

          <h2 className="comic-section-title">
            FEATURED <span className="title-highlight">MISSIONS</span>
          </h2>

          <p className="comic-section-subtitle">
            FULL-STACK PLATFORMS, MOBILE SYSTEMS &amp; PRODUCTIVITY TOOLS
          </p>

          {/* Category Filter Tabs & Track Stepper */}
          <div className="projects-controls-bar">
            <div className="comic-filter-tabs" role="tablist" aria-label="Filter projects by category">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === cat}
                  className={`comic-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                  onClick={() => handleFilterChange(cat)}
                >
                  <span className="filter-star">★</span>
                  <span className="filter-label">{cat}</span>
                </button>
              ))}
            </div>

            {filteredProjects.length > 4 && (
              <div className="projects-nav-arrows">
                <button
                  type="button"
                  className="projects-arrow-btn"
                  onClick={() => scrollTrackBy(-340)}
                  aria-label="Scroll projects left"
                >
                  &#9664; PREV
                </button>
                <button
                  type="button"
                  className="projects-arrow-btn"
                  onClick={() => scrollTrackBy(340)}
                  aria-label="Scroll projects right"
                >
                  NEXT &#9654;
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Project Cards Grid / Scrollable Runway */}
        <div
          ref={trackRef}
          className={`comic-projects-grid count-${filteredProjects.length}`}
        >
          {filteredProjects.map((project) => (
            <article key={project.id} className="comic-project-card">
              <div className="project-card-topbar">
                <span className="project-quest-tag">{project.questNumber}</span>
                <span
                  className="project-status-pill"
                  style={{
                    backgroundColor: project.statusColor,
                    color: project.statusTextColor || '#FFFFFF'
                  }}
                >
                  {project.status}
                </span>
              </div>

              <button
                type="button"
                className="comic-wireframe-frame"
                onClick={() =>
                  project.videoUrl ? openVideoModal(project) : setSelectedProject(project)
                }
                aria-label={
                  project.videoUrl
                    ? `Watch walkthrough video for ${project.title}`
                    : `Open mission brief for ${project.title}`
                }
              >
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  className="project-preview-img"
                />
                {project.videoUrl && (
                  <span className="project-video-badge" aria-hidden="true">
                    &#9654; VIDEO DEMO
                  </span>
                )}
              </button>

              <div className="project-card-body">
                <div className="project-heading-group">
                  <span className="project-category-flag">{project.category}</span>
                  <h3 className="project-card-title">{project.title}</h3>
                  <p className="project-card-tagline">{project.tagline}</p>
                </div>

                <p className="project-card-summary">{project.summary}</p>

                <div className="project-tech-badges">
                  {project.cardTech.map((tech, idx) => (
                    <span key={idx} className="comic-tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="project-actions-row">
                  <button
                    type="button"
                    className="comic-card-btn primary"
                    onClick={() => setSelectedProject(project)}
                  >
                    <span>BRIEF 📖</span>
                  </button>
                  {project.videoUrl ? (
                    <button
                      type="button"
                      className="comic-card-btn video-link"
                      onClick={() => openVideoModal(project)}
                      title={`Watch ${project.title} video walkthrough`}
                    >
                      <span>VIDEO 🎬</span>
                    </button>
                  ) : project.pdfUrl ? (
                    <button
                      type="button"
                      className="comic-card-btn pdf-link"
                      onClick={() => openPdfModal(project)}
                      title={`Open ${project.title} Product Showcase PDF`}
                    >
                      <span>PDF 📄</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="comic-card-btn pdf-link"
                      onClick={() => openGalleryModal(project)}
                      title={`Preview ${project.title} UI screens`}
                    >
                      <span>SCREENS 🖼️</span>
                    </button>
                  )}
                  {project.codeUrl ? (
                    <a
                      href={project.codeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="comic-card-btn secondary"
                      title={`View ${project.title} repository on GitHub`}
                    >
                      <span>CODE ⚡</span>
                    </a>
                  ) : (
                    <a
                      href={project.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="comic-card-btn secondary figma-link"
                      title={`Open ${project.title} design in Figma`}
                    >
                      <span>FIGMA 🎨</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Minimal, Functional Brief Modal */}
      {selectedProject && (
        <div
          className="comic-modal-overlay"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div className="comic-modal-card minimal-brief-card" onClick={(e) => e.stopPropagation()}>
            <div className="comic-modal-header">
              <div className="modal-header-tag">
                <span>
                  {selectedProject.questNumber} • {selectedProject.category}
                </span>
              </div>
              <button
                type="button"
                className="comic-modal-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Close modal"
              >
                ✕
              </button>
            </div>

            <div className="comic-modal-body">
              <h3 id="project-modal-title" className="modal-title">
                {selectedProject.title}
              </h3>
              <p className="modal-tagline">{selectedProject.tagline}</p>
              <p className="modal-summary-text">{selectedProject.summary}</p>

              <div className="modal-brief-panel">
                <h4>KEY FEATURES</h4>
                <ul className="modal-feature-list">
                  {selectedProject.features.map((feat, i) => (
                    <li key={i}>{feat}</li>
                  ))}
                </ul>
              </div>

              <div className="modal-brief-panel">
                <h4>TECH STACK</h4>
                <div className="modal-arch-list">
                  {selectedProject.architecture.map((layer, i) => (
                    <div key={i} className="modal-arch-row">
                      <strong>{layer.label}:</strong>
                      <span>{layer.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="modal-actions">
                {selectedProject.videoUrl && (
                  <button
                    type="button"
                    className="comic-card-btn video-link modal-action-link"
                    onClick={() => openVideoModal(selectedProject)}
                  >
                    <span>WATCH VIDEO 🎬</span>
                  </button>
                )}
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-card-btn primary modal-action-link"
                  >
                    <span>LIVE APP ↗</span>
                  </a>
                )}
                {selectedProject.pdfUrl && (
                  <button
                    type="button"
                    className="comic-card-btn pdf-link modal-action-link"
                    onClick={() => openPdfModal(selectedProject)}
                  >
                    <span>SHOWCASE PDF 📄</span>
                  </button>
                )}
                {selectedProject.screens && (
                  <button
                    type="button"
                    className="comic-card-btn pdf-link modal-action-link"
                    onClick={() => openGalleryModal(selectedProject)}
                  >
                    <span>UI SCREENS 🖼️</span>
                  </button>
                )}
                {selectedProject.codeUrl && (
                  <a
                    href={selectedProject.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-card-btn secondary modal-action-link"
                  >
                    <span>GITHUB REPO ⚡</span>
                  </a>
                )}
                {selectedProject.figmaUrl && (
                  <a
                    href={selectedProject.figmaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-card-btn secondary modal-action-link"
                  >
                    <span>FIGMA DESIGN 🎨</span>
                  </a>
                )}
                {selectedProject.secondaryCodeUrl && (
                  <a
                    href={selectedProject.secondaryCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-card-btn secondary modal-action-link"
                  >
                    <span>{selectedProject.secondaryCodeLabel}</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Minimal, Functional Interactive PDF Modal */}
      {pdfModalIndex !== null && (
        <PdfShowcaseModal
          projects={pdfProjects}
          activeIndex={pdfModalIndex}
          onSelectProject={setPdfModalIndex}
          onClose={() => setPdfModalIndex(null)}
        />
      )}

      {/* Minimal, Functional UI/UX Screen Gallery Modal */}
      {galleryProject && (
        <ScreenGalleryModal
          project={galleryProject}
          onClose={() => setGalleryProject(null)}
        />
      )}

      {/* Video Walkthrough Demo Modal (EventRegister) */}
      {videoProject && (
        <VideoDemoModal
          project={videoProject}
          onClose={() => setVideoProject(null)}
        />
      )}
    </div>
  );
};

export default Projects;

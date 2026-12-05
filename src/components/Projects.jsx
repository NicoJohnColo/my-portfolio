import React, { useState, useEffect, useCallback } from 'react';
import './Projects.css';
import PdfShowcaseModal from './PdfShowcaseModal';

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
    previewImage: '/projects/cit-medconnect.png',
    previewAlt: 'CIT MedConnect+ landing and authentication interface',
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
    previewImage: '/projects/bookbud.png',
    previewAlt: 'BookBud dashboard overview showing rentals, earnings, and book catalog',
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
    previewImage: '/projects/contextswitch.jpg',
    previewAlt: 'ContextSwitch landing page showcasing a versioned Context Capsule card',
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
  }
];

const CATEGORIES = ['ALL MISSIONS', 'Full-Stack', 'Mobile & Web', 'Front-End'];

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('ALL MISSIONS');
  const [selectedProject, setSelectedProject] = useState(null);
  const [pdfModalIndex, setPdfModalIndex] = useState(null);

  const filteredProjects =
    activeFilter === 'ALL MISSIONS'
      ? PROJECTS_DATA
      : PROJECTS_DATA.filter((p) => p.filterCategories.includes(activeFilter));

  const openPdfModal = useCallback((project) => {
    const idx = PROJECTS_DATA.findIndex((p) => p.id === project.id);
    if (idx !== -1) {
      setSelectedProject(null);
      setPdfModalIndex(idx);
    }
  }, []);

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

          {/* Category Filter Tabs */}
          <div className="comic-filter-tabs" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeFilter === cat}
                className={`comic-filter-btn ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                <span className="filter-star">★</span>
                <span className="filter-label">{cat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Clean 3-Column Project Cards Grid */}
        <div className={`comic-projects-grid count-${filteredProjects.length}`}>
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
                onClick={() => setSelectedProject(project)}
                aria-label={`Open mission brief for ${project.title}`}
              >
                <img
                  src={project.previewImage}
                  alt={project.previewAlt}
                  className="project-preview-img"
                  loading="lazy"
                />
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
                  <button
                    type="button"
                    className="comic-card-btn pdf-link"
                    onClick={() => openPdfModal(project)}
                    title={`Open ${project.title} Product Showcase PDF`}
                  >
                    <span>PDF 📄</span>
                  </button>
                  <a
                    href={project.codeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="comic-card-btn secondary"
                    title={`View ${project.title} repository on GitHub`}
                  >
                    <span>CODE ⚡</span>
                  </a>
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
                <button
                  type="button"
                  className="comic-card-btn pdf-link modal-action-link"
                  onClick={() => openPdfModal(selectedProject)}
                >
                  <span>SHOWCASE PDF 📄</span>
                </button>
                <a
                  href={selectedProject.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="comic-card-btn secondary modal-action-link"
                >
                  <span>GITHUB REPO ⚡</span>
                </a>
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
          projects={PROJECTS_DATA}
          activeIndex={pdfModalIndex}
          onSelectProject={setPdfModalIndex}
          onClose={() => setPdfModalIndex(null)}
        />
      )}
    </div>
  );
};

export default Projects;

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import './Portfolio.css';
import Hero from '../sections/hero/Hero';
import About from '../sections/about/About';
import Projects from '../sections/projects/Projects';
import Certificates from '../sections/certificates/Certificate';
import GithubActivity from '../sections/github/GithubActivity';
import FAQ from '../sections/faq/FAQ';
import Contacts from '../sections/contacts/Contacts';
import PdfShowcaseModal from '../sections/projects/PdfShowcaseModal';
import Chatbot from '../features/chatbot/Chatbot';
import CommandPalette from '../features/command-palette/CommandPalette';
import Toast from '../shared/components/Toast';
import { ArrowUpIcon } from '../shared/components/Icons';
import usePortfolioScroll from '../shared/hooks/usePortfolioScroll';
import useEscapeKey from '../shared/hooks/useEscapeKey';
import useToast from '../shared/hooks/useToast';
import { PROJECTS_DATA, CATEGORIES } from '../sections/projects/projectsData';
import { IDENTITY } from '../data/profile';
import './SectionFit.css'; // keep last so section-fit overrides win

// Ordered list of book chapters (drives nav, scrolling and keyboard navigation)
const SECTIONS = ['home', 'about', 'projects', 'github', 'certificates', 'faq', 'contacts'];

const RESUME_DOCS = [
  {
    id: 'resume',
    title: `${IDENTITY.fullName} — Resume`,
    pdfUrl: IDENTITY.resumeUrl,
    pdfFileName: 'Nico_John_Colo_Resume.pdf',
    pdfPages: 1
  }
];

const NOOP = () => {};

const Portfolio = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [requestedProjectId, setRequestedProjectId] = useState(null);
  const [requestedFilter, setRequestedFilter] = useState(null);

  const { toast, showToast, dismissToast } = useToast();

  const {
    activeSection,
    showBackToTop,
    sectionVisibility,
    progressBarRef,
    navbarRef,
    scrollToSection
  } = usePortfolioScroll(SECTIONS);

  // Resolve ?project=<slug|id> and ?filter=<category> deep links on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const filterParam = params.get('filter');
    const projectParam = params.get('project');
    let hasProjectRequest = false;

    if (filterParam) {
      const matchedCategory = CATEGORIES.find(
        (cat) => cat.toLowerCase() === filterParam.trim().toLowerCase()
      );
      if (matchedCategory) {
        setRequestedFilter(matchedCategory);
        hasProjectRequest = true;
      }
    }

    if (projectParam) {
      const key = projectParam.trim().toLowerCase();
      const matched = PROJECTS_DATA.find(
        (p) => (p.slug && p.slug.toLowerCase() === key) || String(p.id) === key
      );
      if (matched) {
        setRequestedProjectId(matched.id);
        hasProjectRequest = true;
      }
    }

    if (hasProjectRequest && !window.location.hash) {
      const t = setTimeout(() => scrollToSection('projects'), 250);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [scrollToSection]);

  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);
  useEscapeKey(mobileMenuOpen, closeMobileMenu);

  // Global Ctrl+K / Cmd+K shortcut for Quick Command Palette
  useEffect(() => {
    const onGlobalKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onGlobalKeyDown);
    return () => window.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  const handleViewProjects = useCallback(() => {
    scrollToSection('projects');
  }, [scrollToSection]);

  const handleLogoClick = useCallback(() => {
    setMobileMenuOpen(false);
    scrollToSection('home');
  }, [scrollToSection]);

  const handleOpenResume = useCallback(() => {
    setMobileMenuOpen(false);
    setIsResumeOpen(true);
  }, []);

  const handleCloseResume = useCallback(() => setIsResumeOpen(false), []);
  const handleCloseCmd = useCallback(() => setIsCmdOpen(false), []);
  const handleOpenChat = useCallback(() => setIsChatOpen(true), []);

  const handleOpenProjectFromCmd = useCallback(
    (projectId) => {
      scrollToSection('projects');
      setRequestedProjectId(projectId);
    },
    [scrollToSection]
  );

  const handleProjectRequestHandled = useCallback(() => {
    setRequestedProjectId(null);
    setRequestedFilter(null);
  }, []);

  const sectionItems = useMemo(
    () => [
      {
        id: 'home',
        content: (
          <Hero
            onViewWork={handleViewProjects}
            onNavigate={scrollToSection}
            onOpenResume={handleOpenResume}
          />
        )
      },
      { id: 'about', content: <About onOpenResume={handleOpenResume} /> },
      {
        id: 'projects',
        content: (
          <Projects
            requestedProjectId={requestedProjectId}
            requestedFilter={requestedFilter}
            onRequestHandled={handleProjectRequestHandled}
            onToast={showToast}
          />
        )
      },
      { id: 'github', content: <GithubActivity /> },
      { id: 'certificates', content: <Certificates /> },
      { id: 'faq', content: <FAQ onNavigate={scrollToSection} /> },
      { id: 'contacts', content: <Contacts onToast={showToast} /> }
    ],
    [
      handleViewProjects,
      handleOpenResume,
      scrollToSection,
      requestedProjectId,
      requestedFilter,
      handleProjectRequestHandled,
      showToast
    ]
  );

  return (
    <div className="portfolio-container">
      {/* GPU-Composited Scroll Progress Bar (updated via ref without re-rendering) */}
      <div ref={progressBarRef} className="scroll-progress-bar" />

      {/* Navigation Bar */}
      <nav ref={navbarRef} className="navbar">
        <div className="nav-content">
          <div
            className="comic-navbar-logo"
            onClick={handleLogoClick}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleLogoClick();
              }
            }}
            aria-label={`${IDENTITY.shortName} - Home`}
          >
            <div className="comic-logo-badge">
              <span className="comic-logo-text">{IDENTITY.displayName}</span>
              <span className="comic-logo-tag">DEV ★ PORTFOLIO</span>
            </div>
          </div>

          <div className="nav-right-controls">
            {/* Navigation Menu */}
            <ul className={`nav-menu ${mobileMenuOpen ? 'nav-menu-mobile-open' : ''}`} role="navigation">
              {SECTIONS.map((section, idx) => (
                <li key={section} className="nav-item">
                  <button
                    type="button"
                    className={`nav-btn ${activeSection === section ? 'nav-btn-active' : ''}`}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      scrollToSection(section);
                    }}
                    aria-current={activeSection === section ? 'page' : undefined}
                  >
                    <span className="nav-btn-num" aria-hidden="true">0{idx + 1}</span>
                    <span className="nav-btn-text">{section.toUpperCase()}</span>
                  </button>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="nav-cmd-btn"
              onClick={() => setIsCmdOpen(true)}
              aria-label="Open quick command palette"
              title="Quick Commands (Ctrl+K)"
            >
              <span className="nav-cmd-icon" aria-hidden="true">&#8984;K</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              className={`comic-mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
            >
              <span className="mobile-toggle-bars" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="mobile-toggle-label">{mobileMenuOpen ? 'CLOSE' : 'MENU ★'}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Backdrop for mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="comic-mobile-backdrop"
          onClick={closeMobileMenu}
          aria-hidden="true"
        />
      )}

      {/* Sections */}
      <main className="portfolio-main">
        {sectionItems.map(({ id, content }) => (
          <section
            key={id}
            id={id}
            className={`portfolio-section section-${sectionVisibility[id] || 'in-view'}`}
          >
            {content}
          </section>
        ))}
      </main>

      {/* Nico-Bot Chat Assistant */}
      <Chatbot isOpen={isChatOpen} onToggle={setIsChatOpen} onNavigate={scrollToSection} />

      {/* Inline Resume Viewer Modal */}
      {isResumeOpen && (
        <PdfShowcaseModal
          projects={RESUME_DOCS}
          activeIndex={0}
          onSelectProject={NOOP}
          onClose={handleCloseResume}
        />
      )}

      {/* Quick Command Palette (Ctrl+K / Cmd+K) */}
      <CommandPalette
        isOpen={isCmdOpen}
        onClose={handleCloseCmd}
        onNavigate={scrollToSection}
        onOpenProject={handleOpenProjectFromCmd}
        onOpenResume={handleOpenResume}
        onOpenChat={handleOpenChat}
        onToast={showToast}
      />

      {/* Global Toast Notification */}
      <Toast toast={toast} onDismiss={dismissToast} />

      {/* Back to Top Button */}
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'back-to-top-visible' : ''}`}
        onClick={() => scrollToSection('home')}
        aria-label="Scroll to top"
      >
        <ArrowUpIcon size={22} />
      </button>
    </div>
  );
};

export default Portfolio;

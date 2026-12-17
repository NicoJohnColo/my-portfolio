import React, { useState, useEffect, useLayoutEffect, useCallback, useMemo, useRef } from 'react';
import '../styles/tokens.css';
import '../styles/motion.css';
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
import SectionDivider from '../shared/components/SectionDivider';
import ComicIssueHud from '../shared/components/ComicIssueHud';
import { ArrowUpIcon, SunIcon, MoonIcon } from '../shared/components/Icons';
import usePortfolioScroll from '../shared/hooks/usePortfolioScroll';
import useEscapeKey from '../shared/hooks/useEscapeKey';
import useToast from '../shared/hooks/useToast';
import useTheme from '../shared/hooks/useTheme';
import {
  isSfxEnabled,
  toggleSfx,
  playPageTurn,
  playComicPop,
  playSheetClose
} from '../shared/utils/comicSfx';
import { updateQueryParam } from '../shared/utils/urlParams';
import { PROJECTS_DATA, ADDITIONAL_MISSIONS, CATEGORIES } from '../sections/projects/projectsData';
import { getRoleLens } from '../data/roleLenses';
import { IDENTITY, SOCIAL_PROFILES } from '../data/profile';
import './SectionFit.css'; // keep last so section-fit overrides win

// Ordered list of book chapters (drives nav, scrolling and keyboard navigation)
const SECTIONS = ['home', 'about', 'projects', 'github', 'certificates', 'faq', 'contacts'];

const SECTION_DIVIDER_LABELS = {
  about: 'CHAPTER 02 • ORIGIN DOSSIER',
  projects: 'CHAPTER 03 • FEATURED MISSIONS',
  github: 'CHAPTER 04 • CODE TELEMETRY',
  certificates: 'CHAPTER 05 • TROPHY VAULT',
  faq: 'CHAPTER 06 • FIELD MANUAL',
  contacts: 'CHAPTER 07 • HERO HOTLINE'
};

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
  const [sfxEnabled, setSfxEnabled] = useState(() => isSfxEnabled());
  const [activeRole, setActiveRole] = useState('all');
  const [requestedProjectId, setRequestedProjectId] = useState(null);
  const [requestedFilter, setRequestedFilter] = useState(null);
  const [navPill, setNavPill] = useState({ left: 0, width: 0, ready: false });

  const { isDark, toggleTheme } = useTheme();
  const { toast, showToast, dismissToast } = useToast();

  const navMenuRef = useRef(null);
  const navBtnRefs = useRef({});
  const mobileToggleRef = useRef(null);
  const wasMobileOpenRef = useRef(false);

  const {
    activeSection,
    showBackToTop,
    isCondensed,
    sectionVisibility,
    progressBarRef,
    navbarRef,
    scrollToSection
  } = usePortfolioScroll(SECTIONS);

  // Measure active desktop nav button relative to navMenuRef for GPU-sliding comic indicator pill
  const syncNavIndicator = useCallback(() => {
    const menuEl = navMenuRef.current;
    const activeBtn = navBtnRefs.current[activeSection];
    if (!menuEl || !activeBtn || (typeof window !== 'undefined' && window.innerWidth <= 960)) {
      setNavPill((prev) => (prev.ready ? { left: 0, width: 0, ready: false } : prev));
      return;
    }
    const menuRect = menuEl.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const left = Math.round(btnRect.left - menuRect.left);
    const width = Math.round(btnRect.width);
    if (width > 0) {
      setNavPill((prev) =>
        prev.left === left && prev.width === width && prev.ready
          ? prev
          : { left, width, ready: true }
      );
    }
  }, [activeSection]);

  useLayoutEffect(() => {
    syncNavIndicator();
    if (typeof window === 'undefined') return undefined;
    const rafId = window.requestAnimationFrame(syncNavIndicator);
    window.addEventListener('resize', syncNavIndicator);
    if (document.fonts?.ready) {
      document.fonts.ready.then(syncNavIndicator).catch(() => {});
    }
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', syncNavIndicator);
    };
  }, [syncNavIndicator]);

  // Resolve ?project=<slug|id>, ?filter=<category>, and ?role=<lens> deep links on load
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const filterParam = params.get('filter');
    const projectParam = params.get('project');
    const roleParam = params.get('role');
    let hasProjectRequest = false;

    if (roleParam) {
      const resolvedLens = getRoleLens(roleParam);
      if (resolvedLens.id !== 'all') {
        setActiveRole(resolvedLens.id);
      }
    }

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
      const matched = [...PROJECTS_DATA, ...ADDITIONAL_MISSIONS].find(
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

  // Mobile drawer body scroll lock & keyboard focus trap
  useEffect(() => {
    if (typeof document === 'undefined') return undefined;

    if (!mobileMenuOpen) {
      if (wasMobileOpenRef.current) {
        wasMobileOpenRef.current = false;
        mobileToggleRef.current?.focus();
      }
      return undefined;
    }

    wasMobileOpenRef.current = true;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const menuEl = navMenuRef.current;
    const firstBtn = menuEl?.querySelector('button:not([disabled])');
    const focusTimer = setTimeout(() => firstBtn?.focus(), 40);

    const handleTrapKeyDown = (e) => {
      if (e.key !== 'Tab' || !menuEl) return;
      const focusables = Array.from(
        menuEl.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (mobileToggleRef.current) focusables.push(mobileToggleRef.current);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (!focusables.includes(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener('keydown', handleTrapKeyDown);
    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleTrapKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [mobileMenuOpen]);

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

  const navigateToSection = useCallback(
    (sectionId) => {
      playPageTurn();
      scrollToSection(sectionId);
    },
    [scrollToSection]
  );

  const handleToggleSfx = useCallback(() => {
    const next = toggleSfx();
    setSfxEnabled(next);
    showToast(next ? 'Comic page SFX ON' : 'Comic page SFX muted', 'info');
  }, [showToast]);

  const handleToggleTheme = useCallback(() => {
    playComicPop();
    const nextDark = !isDark;
    toggleTheme();
    showToast(nextDark ? 'Night Variant Mode ON' : 'Day Paper Mode ON', 'info');
  }, [isDark, toggleTheme, showToast]);

  const handleViewProjects = useCallback(() => {
    navigateToSection('projects');
  }, [navigateToSection]);

  const handleLogoClick = useCallback(() => {
    setMobileMenuOpen(false);
    navigateToSection('home');
  }, [navigateToSection]);

  const handleOpenResume = useCallback(() => {
    setMobileMenuOpen(false);
    playComicPop();
    setIsResumeOpen(true);
  }, []);

  const handleCloseResume = useCallback(() => {
    playSheetClose();
    setIsResumeOpen(false);
  }, []);
  const handleCloseCmd = useCallback(() => {
    playSheetClose();
    setIsCmdOpen(false);
  }, []);
  const handleOpenChat = useCallback(() => {
    playComicPop();
    setIsChatOpen(true);
  }, []);

  const handleOpenProjectFromCmd = useCallback(
    (projectId) => {
      navigateToSection('projects');
      setRequestedProjectId(projectId);
    },
    [navigateToSection]
  );

  const handleSelectRole = useCallback((nextRole) => {
    const normalized = getRoleLens(nextRole).id;
    playComicPop();
    setActiveRole(normalized);
    updateQueryParam('role', normalized === 'all' ? '' : normalized);
  }, []);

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
            onNavigate={navigateToSection}
            onOpenResume={handleOpenResume}
            activeRole={activeRole}
            onSelectRole={handleSelectRole}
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
            activeRole={activeRole}
            onSelectRole={handleSelectRole}
            onRequestHandled={handleProjectRequestHandled}
            onToast={showToast}
          />
        )
      },
      { id: 'github', content: <GithubActivity /> },
      { id: 'certificates', content: <Certificates /> },
      { id: 'faq', content: <FAQ onNavigate={navigateToSection} onOpenChat={handleOpenChat} /> },
      { id: 'contacts', content: <Contacts onToast={showToast} /> }
    ],
    [
      handleViewProjects,
      handleOpenResume,
      handleOpenChat,
      navigateToSection,
      activeRole,
      handleSelectRole,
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
      <nav
        ref={navbarRef}
        className={`navbar ${isCondensed ? 'navbar-condensed' : ''}`}
        aria-label="Primary navigation"
      >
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
            {/* Navigation Menu (Desktop Bar + Full-Screen Mobile Comic Drawer) */}
            <div
              ref={navMenuRef}
              id="primary-nav-drawer"
              className={`nav-menu ${mobileMenuOpen ? 'nav-menu-mobile-open' : ''} ${
                navPill.ready ? 'has-sliding-pill' : ''
              }`}
              role="navigation"
              aria-label="Portfolio chapters"
            >
              {navPill.ready && (
                <span
                  className="nav-active-pill"
                  aria-hidden="true"
                  style={{
                    width: `${navPill.width}px`,
                    transform: `translate3d(${navPill.left}px, 0, 0)`
                  }}
                />
              )}

              <div className="mobile-drawer-header" aria-hidden={!mobileMenuOpen}>
                <span className="mobile-drawer-issue">ISSUE #01 • CHAPTER INDEX</span>
                <span className="mobile-drawer-edition">
                  {isDark ? 'NIGHT VARIANT' : 'DAY EDITION'}
                </span>
              </div>

              <ul className="nav-menu-list">
                {SECTIONS.map((section, idx) => (
                  <li key={section} className="nav-item">
                    <button
                      ref={(el) => {
                        navBtnRefs.current[section] = el;
                      }}
                      type="button"
                      className={`nav-btn ${activeSection === section ? 'nav-btn-active' : ''}`}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        navigateToSection(section);
                      }}
                      aria-current={activeSection === section ? 'page' : undefined}
                    >
                      <span className="nav-btn-num" aria-hidden="true">0{idx + 1}</span>
                      <span className="nav-btn-text">{section.toUpperCase()}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mobile-drawer-footer" aria-hidden={!mobileMenuOpen}>
                <button
                  type="button"
                  className="comic-btn btn-primary-explode mobile-drawer-action"
                  onClick={handleOpenResume}
                >
                  PREVIEW RESUME 📄
                </button>
                <button
                  type="button"
                  className="comic-btn btn-secondary-speech mobile-drawer-action"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleOpenChat();
                  }}
                >
                  ASK NICO-BOT ⚡
                </button>
              </div>
            </div>

            <button
              type="button"
              className={`nav-cmd-btn nav-theme-btn ${isDark ? 'is-night' : 'is-day'}`}
              onClick={handleToggleTheme}
              aria-label={isDark ? 'Switch to Day Mode' : 'Switch to Night Mode'}
              aria-pressed={isDark}
              title={isDark ? 'Switch to Day Mode (Cream Paper)' : 'Switch to Night Mode (Dark Ink)'}
            >
              {isDark ? <SunIcon size={14} /> : <MoonIcon size={14} />}
              <span className="nav-util-label">{isDark ? 'DAY' : 'NIGHT'}</span>
            </button>

            <button
              type="button"
              className={`nav-cmd-btn nav-sfx-btn ${sfxEnabled ? 'is-active' : 'is-muted'}`}
              onClick={handleToggleSfx}
              aria-label={sfxEnabled ? 'Mute comic sound effects' : 'Enable comic sound effects'}
              aria-pressed={sfxEnabled}
              title={sfxEnabled ? 'Comic SFX ON (click to mute)' : 'Comic SFX Muted (click to enable)'}
            >
              <span aria-hidden="true">{sfxEnabled ? '🔊' : '🔇'}</span>
              <span className="nav-util-label">SFX</span>
            </button>

            <button
              type="button"
              className="nav-cmd-btn nav-palette-btn"
              onClick={() => {
                playComicPop();
                setIsCmdOpen(true);
              }}
              aria-label="Open quick command palette"
              title="Quick Commands (Ctrl+K)"
            >
              <span className="nav-cmd-icon" aria-hidden="true">&#8984;K</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              ref={mobileToggleRef}
              type="button"
              className={`comic-mobile-toggle ${mobileMenuOpen ? 'active' : ''}`}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              aria-controls="primary-nav-drawer"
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
            {SECTION_DIVIDER_LABELS[id] && (
              <SectionDivider chapter={id} label={SECTION_DIVIDER_LABELS[id]} />
            )}
            {content}
          </section>
        ))}
      </main>

      {/* Neo-Comic Footer */}
      <footer className="portfolio-footer">
        <div className="footer-inner">
          <div className="footer-brand-block">
            <div className="footer-logo-row">
              <span className="footer-brand-badge">{IDENTITY.displayName}</span>
              <span className="footer-ojt-pill">500-HR OJT READY • JAN 2027</span>
            </div>
            <p className="footer-copy">
              4th-Year BSIT @ CIT-U Cebu City &bull; ICDTE 2026 Japan Best Presenter &bull; React 19, TypeScript, Spring Boot &amp; Figma
            </p>
            <div className="footer-meta-bar">
              <span className="footer-kbd-tip">TIP: PRESS ⌘K / CTRL+K FOR QUICK COMMANDS</span>
              <button
                type="button"
                className="footer-theme-chip"
                onClick={handleToggleTheme}
                aria-label={isDark ? 'Toggle Day Issue theme' : 'Toggle Night Variant theme'}
              >
                {isDark ? '☀️ DAY ISSUE' : '🌙 NIGHT VARIANT'}
              </button>
            </div>
          </div>

          <div className="footer-links-col">
            <span className="footer-col-heading">CHAPTERS</span>
            <nav className="footer-nav" aria-label="Footer chapter navigation">
              {SECTIONS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className="footer-nav-link"
                  onClick={() => navigateToSection(sec)}
                >
                  {sec.toUpperCase()}
                </button>
              ))}
              <button
                type="button"
                className="footer-nav-link accent"
                onClick={handleOpenResume}
              >
                RESUME 📄
              </button>
            </nav>
          </div>

          <div className="footer-connect-col">
            <span className="footer-col-heading">DIRECT CHANNELS</span>
            <div className="footer-socials">
              {SOCIAL_PROFILES.filter((p) => p.id !== 'resume').map((profile) => (
                <a
                  key={profile.id}
                  href={profile.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link"
                >
                  {profile.shortLabel} &#8599;
                </a>
              ))}
            </div>
            <a href={IDENTITY.emailHref} className="footer-email-link">
              {IDENTITY.email}
            </a>
            <span className="footer-copyright">
              &copy; {new Date().getFullYear()} {IDENTITY.fullName} &bull; Cebu, PH
            </span>
          </div>
        </div>
      </footer>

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
        onNavigate={navigateToSection}
        onOpenProject={handleOpenProjectFromCmd}
        onOpenResume={handleOpenResume}
        onOpenChat={handleOpenChat}
        sfxEnabled={sfxEnabled}
        onToggleSfx={handleToggleSfx}
        isDark={isDark}
        onToggleTheme={handleToggleTheme}
        onToast={showToast}
      />

      {/* Global Toast Notification */}
      <Toast toast={toast} onDismiss={dismissToast} />

      {/* Comic Issue Reader HUD (Quick Chapter Turn & Page Pips) */}
      <ComicIssueHud
        sections={SECTIONS}
        activeSection={activeSection}
        onNavigate={navigateToSection}
        isHidden={mobileMenuOpen || isChatOpen || isResumeOpen || isCmdOpen}
      />

      {/* Back to Top Button */}
      <button
        type="button"
        className={`back-to-top ${showBackToTop ? 'back-to-top-visible' : ''}`}
        onClick={() => navigateToSection('home')}
        aria-label="Scroll to top"
      >
        <ArrowUpIcon size={22} />
      </button>
    </div>
  );
};

export default Portfolio;

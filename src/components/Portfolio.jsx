import React, { useState, useEffect, useCallback } from 'react';
import './Portfolio.css';
import Hero from './Hero';
import About from './About';
import Projects from './Projects';
import Certificates from './Certificate';
import GithubActivity from './GithubActivity';
import FAQ from './FAQ';
import Contacts from './Contacts';
import Chatbot from './Chatbot';
import './SectionFit.css'; // keep last so section-fit overrides win

// Ordered list of book chapters (drives nav, scrolling and keyboard navigation)
const SECTIONS = ['home', 'about', 'projects', 'github', 'certificates', 'faq', 'contacts'];

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isBookOpen, setIsBookOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Remove any leftover dark mode classes on mount
  useEffect(() => {
    document.documentElement.classList.remove('dark');
    try {
      localStorage.removeItem('theme');
    } catch (e) {}
  }, []);

  // Simple smooth scroll using browser's native behavior
  const smoothScrollTo = useCallback((targetPosition) => {
    setIsScrolling(true);
    window.scrollTo({
      top: Math.round(targetPosition),
      behavior: 'smooth'
    });
    setTimeout(() => setIsScrolling(false), 700);
  }, []);

  // Scroll to section - aligns exact section box cleanly below fixed navbar
  const scrollToSection = useCallback((sectionId) => {
    if (sectionId !== 'home') {
      setIsBookOpen(true);
    }

    setTimeout(() => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      if (sectionId === 'home') {
        smoothScrollTo(0);
      } else {
        const navOffset = window.innerWidth <= 960 ? 64 : 72;
        const rect = element.getBoundingClientRect();
        const targetPosition = Math.max(0, window.pageYOffset + rect.top - navOffset);
        smoothScrollTo(targetPosition);
      }
      setActiveSection(sectionId);
      window.history.pushState(null, '', `#${sectionId}`);
    }, 80);
  }, [smoothScrollTo]);

  // Dedicated Close Book Handler (Returns to closed cover state)
  const handleCloseBook = useCallback(() => {
    setIsBookOpen(false);
    smoothScrollTo(0);
    setActiveSection('home');
    window.history.pushState(null, '', '#home');
  }, [smoothScrollTo]);

  // Scroll progress calculation
  const calculateScrollProgress = useCallback(() => {
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;
    const scrollTop = window.pageYOffset;
    const trackLength = documentHeight - windowHeight;
    const progress = trackLength > 0 ? (scrollTop / trackLength) * 100 : 0;
    setScrollProgress(Math.min(Math.max(progress, 0), 100));
  }, []);

  // Active section detection using viewport intersection
  const detectActiveSection = useCallback(() => {
    const offset = window.innerWidth <= 960 ? 96 : 112;
    const scrollPosition = window.pageYOffset + offset;

    for (let i = SECTIONS.length - 1; i >= 0; i--) {
      const section = SECTIONS[i];
      const element = document.getElementById(section);

      if (element) {
        const top = window.pageYOffset + element.getBoundingClientRect().top;
        if (scrollPosition >= top) {
          setActiveSection(section);
          break;
        }
      }
    }
  }, []);

  useEffect(() => {
    let timeoutId;

    const handleScroll = () => {
      calculateScrollProgress();
      detectActiveSection();

      clearTimeout(timeoutId);
      setIsScrolling(true);
      timeoutId = setTimeout(() => {
        setIsScrolling(false);
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [calculateScrollProgress, detectActiveSection]);

  // Handle keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || (e.target && e.target.isContentEditable)) return;

      if (isScrolling) return;

      const currentIndex = SECTIONS.indexOf(activeSection);

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentIndex < SECTIONS.length - 1) {
          scrollToSection(SECTIONS[currentIndex + 1]);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        if (currentIndex > 0) {
          scrollToSection(SECTIONS[currentIndex - 1]);
        }
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSection('home');
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSection('contacts');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isScrolling, scrollToSection]);

  // Handle initial hash navigation
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash && SECTIONS.includes(hash)) {
      setTimeout(() => scrollToSection(hash), 300);
    }
  }, [scrollToSection]);

  return (
    <div className="portfolio-container">
      {/* Scroll Progress Bar */}
      <div
        className="scroll-progress-bar"
        style={{
          width: `${scrollProgress}%`,
          opacity: scrollProgress > 0 ? 1 : 0
        }}
      />

      {/* Navigation Bar */}
      <nav className={`navbar ${isScrolling ? 'navbar-scrolling' : ''}`}>
        <div className="nav-content">
          <div
            className="comic-navbar-logo"
            onClick={() => {
              setMobileMenuOpen(false);
              scrollToSection('home');
            }}
            role="button"
            tabIndex={0}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                setMobileMenuOpen(false);
                scrollToSection('home');
              }
            }}
            aria-label="Nico John Colo - Home"
          >
            <div className="comic-logo-badge">
              <span className="comic-logo-text">NICO JOHN COLO</span>
              <span className="comic-logo-tag">DEV ★ PORTFOLIO</span>
            </div>
          </div>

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

          {/* Navigation Menu */}
          <ul className={`nav-menu ${mobileMenuOpen ? 'nav-menu-mobile-open' : ''}`} role="navigation">
            {SECTIONS.map((section, idx) => (
              <li key={section} className="nav-item">
                <button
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
        </div>
      </nav>

      {/* Backdrop for mobile drawer */}
      {mobileMenuOpen && (
        <div
          className="comic-mobile-backdrop"
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sections */}
      <main className={`portfolio-main ${isBookOpen ? 'book-state-opened' : 'book-state-closed'}`}>
        <section id="home" className="portfolio-section">
          <Hero
            isBookOpen={isBookOpen}
            onToggleBookOpen={setIsBookOpen}
            onCloseBook={handleCloseBook}
            onViewWork={() => scrollToSection('projects')}
            onNavigate={scrollToSection}
          />
        </section>

        {isBookOpen && (
          <>
            <section id="about" className="portfolio-section">
              <About />
            </section>

            <section id="projects" className="portfolio-section">
              <Projects />
            </section>

            <section id="github" className="portfolio-section">
              <GithubActivity />
            </section>

            <section id="certificates" className="portfolio-section">
              <Certificates />
            </section>

            <section id="faq" className="portfolio-section">
              <FAQ onNavigate={scrollToSection} />
            </section>

            <section id="contacts" className="portfolio-section">
              <Contacts />
            </section>
          </>
        )}
      </main>

      {/* Nico-Bot Chat Assistant */}
      <Chatbot isOpen={isChatOpen} onToggle={setIsChatOpen} onNavigate={scrollToSection} />

      {/* Back to Top Button */}
      <button
        className={`back-to-top ${scrollProgress > 10 ? 'back-to-top-visible' : ''}`}
        onClick={() => scrollToSection('home')}
        aria-label="Scroll to top"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
          <path d="M18 15l-6-6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </div>
  );
};

export default Portfolio;

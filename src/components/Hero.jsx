import React from 'react';
import './Hero.css';

const Hero = ({ onViewWork, onNavigate }) => {
  const scrollTo = (sectionId) => {
    if (onNavigate) {
      onNavigate(sectionId);
    } else {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleViewProjects = (e) => {
    if (e) e.preventDefault();
    if (onViewWork) {
      onViewWork();
    } else {
      scrollTo('projects');
    }
  };

  const handleMoreInfo = (e) => {
    if (e) e.preventDefault();
    scrollTo('about');
  };

  const handleContact = (e) => {
    if (e) e.preventDefault();
    scrollTo('contacts');
  };

  return (
    <section className="comic-hero-section" aria-label="Introduction and hero showcase">
      {/* Portfolio Signature Dual-Tone Comic Halftone Stage */}
      <div className="hero-stage-bg" aria-hidden="true">
        <div className="hero-stage-cyan">
          <div className="hero-stage-dots cyan-dots" />
        </div>
        <div className="hero-stage-yellow">
          <div className="hero-stage-dots yellow-dots" />
        </div>
        <svg className="hero-stage-slash" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <polygon points="476,0 489,0 339,1000 326,1000" fill="#FFFFFF" />
          <line x1="476" y1="0" x2="326" y2="1000" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
          <line x1="489" y1="0" x2="339" y2="1000" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* Main Centered Comic Splash Card */}
      <div className="hero-poster-frame">
        <div className="hero-split-body">
          {/* LEFT: Clean Paper Copy Panel */}
          <div className="hero-left-zone">
            <div className="hero-issue-badge">
              <span className="hero-issue-tag">ISSUE #01</span>
              <span className="hero-issue-edition">CREATIVE DEVELOPER EDITION</span>
            </div>

            <h1 className="hero-display-title">NICO JOHN COLO</h1>

            <p className="hero-display-subtitle">
              FULL-STACK DEVELOPER &bull; UI/UX SPECIALIST &bull; AGILE SCRUM
            </p>

            <p className="hero-lead-copy">
              I build clean <strong>React &amp; TypeScript</strong> apps and Spring Boot APIs
              &mdash; including <strong>Vocaboo</strong>, indexed research presented in{' '}
              <strong>Okayama, Japan</strong> (ICDTE 2026 Best Presenter).
            </p>

            <div className="hero-stack-pills" aria-label="Core technologies and milestone">
              <span className="hero-stack-pill">React 19</span>
              <span className="hero-stack-pill">Spring Boot</span>
              <span className="hero-stack-pill">MySQL &amp; Postgres</span>
              <button
                type="button"
                className="hero-stack-pill highlight"
                onClick={() => scrollTo('certificates')}
                title="View ICDTE 2026 Japan Best Presentation Award"
              >
                ★ ICDTE 2026 • Japan
              </button>
            </div>

            <div className="hero-cta-row">
              <button
                type="button"
                className="hero-primary-btn"
                onClick={handleViewProjects}
              >
                <span>VIEW PROJECTS</span>
                <span aria-hidden="true">&#9889;</span>
              </button>

              <button
                type="button"
                className="hero-secondary-btn"
                onClick={handleMoreInfo}
              >
                <span>MORE INFO</span>
                <span aria-hidden="true">&#8594;</span>
              </button>
            </div>
          </div>

          {/* RIGHT: Vivid Cyan Sky + Yellow Halftone Sunburst + Portrait Cutout */}
          <div className="hero-right-zone">
            {/* Diagonal Comic Seam Separating Paper Copy & Hero Art */}
            <svg
              className="hero-diagonal-seam"
              viewBox="0 0 72 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 14,0 56,600 0,600" fill="#FFFFFF" />
              <polygon points="14,0 26,0 68,600 56,600" fill="#FFE600" />
              <line x1="14" y1="0" x2="56" y2="600" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <line x1="26" y1="0" x2="68" y2="600" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
            </svg>

            <div className="hero-right-halftone-dome" aria-hidden="true" />

            {/* Subtle Comic Stars */}
            <svg className="hero-comic-star star-1" viewBox="0 0 40 40" aria-hidden="true">
              <polygon points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14" fill="#FFE600" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <svg className="hero-comic-star star-2" viewBox="0 0 40 40" aria-hidden="true">
              <polygon points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14" fill="#FFFFFF" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>

            <div className="hero-portrait-stage">
              <img
                src="/nicohome.png"
                alt="Nico John Colo - Full-Stack Developer and UI/UX Designer"
                className="hero-portrait-img"
              />
            </div>
          </div>
        </div>

        {/* Clean Comic Action & Social Footer Bar */}
        <div className="hero-card-footer">
          <div className="hero-status-pill">
            <span className="status-pulse-dot" aria-hidden="true" />
            <span>OPEN TO HIRE &bull; CEBU, PHILIPPINES</span>
          </div>

          <div className="hero-social-icons" role="group" aria-label="Social links">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-resume-pill"
              aria-label="View or download resume PDF"
              title="Resume PDF"
            >
              <span>RESUME</span>
              <span aria-hidden="true">&#8599;</span>
            </a>

            <a
              href="https://github.com/NicoJohnColo"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-circle"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://www.linkedin.com/in/nico-john-colo-694b1a3a3/"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-circle"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>

            <a
              href="https://www.instagram.com/niconhoj"
              target="_blank"
              rel="noopener noreferrer"
              className="hero-social-circle"
              aria-label="Instagram Profile"
              title="Instagram"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            <button
              type="button"
              className="hero-social-circle"
              onClick={handleContact}
              aria-label="Contact Nico"
              title="Contact"
            >
              <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

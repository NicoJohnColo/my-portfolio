import React, { useState, useRef, useCallback } from 'react';
import './Hero.css';

const CHAPTERS = [
  {
    id: 1,
    title: 'ORIGIN STORY',
    badge: 'ISSUE #01',
    headline: 'Project Management • Full Stack • UI/UX Design',
    intro:
      'Full-Stack Developer, UI Designer & Project Manager passionate about building end-to-end digital solutions from concept to delivery.',
    skills: [
      { name: 'Figma to Code', power: '99%', desc: '1:1 Vector fidelity to clean HTML/CSS/React' },
      { name: 'Full-Stack Architecture', power: '95%', desc: 'React, Spring Boot & Django microservices' },
      { name: 'Agile & Scrum Delivery', power: '96%', desc: 'Sprint execution with zero compromise on quality' }
    ],
    quote: '"Great software feels effortless: reliable, fast, and built around the people using it."'
  },
  {
    id: 2,
    title: 'SUPERPOWERS',
    badge: 'ISSUE #02',
    headline: 'Arsenal & Core Tech Stack',
    intro: 'Battle-tested tools used across production web apps, REST APIs, and cross-platform builds.',
    skills: [
      { name: 'React 19 & TypeScript', power: '98%', desc: 'Modern hooks, clean state & responsive UI systems' },
      { name: 'CSS & Interactive UI', power: '97%', desc: 'Smooth animations, crisp layouts & tactile craft' },
      { name: 'Spring Boot & SQL', power: '92%', desc: 'REST APIs, JWT/OAuth security & relational data' }
    ],
    quote: '"Design systems paired with dependable backend engineering."'
  },
  {
    id: 3,
    title: 'MISSION LOG',
    badge: 'ISSUE #03',
    headline: 'Shipped Systems & Product Builds',
    intro: 'Delivered full-stack campus platforms, peer-to-peer marketplaces, and browser productivity tools.',
    skills: [
      { name: 'Performance Optimization', power: '99%', desc: 'Fast load times & clean component architecture' },
      { name: 'Design System Engineering', power: '96%', desc: 'Reusable UI libraries & consistent design tokens' },
      { name: 'Cross-Device Responsiveness', power: '100%', desc: 'Smooth scaling from desktop displays to mobile screens' }
    ],
    quote: '"Every project is a chance to solve a real problem cleanly."'
  }
];

const Hero = ({
  isBookOpen = false,
  onToggleBookOpen,
  onCloseBook,
  onViewWork,
  onNavigate
}) => {
  const [isOrigamiFolded, setIsOrigamiFolded] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [touchStartX, setTouchStartX] = useState(null);

  const heroRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const nx = (x / rect.width) * 2 - 1;
    const ny = (y / rect.height) * 2 - 1;

    setTilt({
      rx: -(ny * 5),
      ry: nx * 5
    });
  }, []);

  const handleMouseLeave = useCallback(() => {
    setTilt({ rx: 0, ry: 0 });
  }, []);

  const handleOpenBook = (e) => {
    if (e) e.stopPropagation();
    if (onToggleBookOpen) {
      onToggleBookOpen(true);
    }
  };

  const handleCloseBook = (e) => {
    if (e) e.stopPropagation();
    if (onCloseBook) {
      onCloseBook();
    } else if (onToggleBookOpen) {
      onToggleBookOpen(false);
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches && e.touches.length > 0) {
      setTouchStartX(e.touches[0].clientX);
    }
  };

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return;
    if (e.changedTouches && e.changedTouches.length > 0) {
      const diffX = touchStartX - e.changedTouches[0].clientX;
      if (diffX > 40 && !isBookOpen) {
        handleOpenBook(e);
      } else if (diffX < -40 && isBookOpen) {
        handleCloseBook(e);
      }
    }
    setTouchStartX(null);
  };

  const handleExploreProjects = (e) => {
    if (e) e.stopPropagation();
    if (onViewWork) {
      onViewWork();
    } else if (onNavigate) {
      onNavigate('projects');
    }
  };

  const handleToggleOrigami = (e) => {
    if (e) e.stopPropagation();
    setIsOrigamiFolded((prev) => !prev);
  };

  const handleChapterSwitch = (index, e) => {
    if (e) e.stopPropagation();
    setActiveChapter(index);
  };

  const handleHireClick = (e) => {
    if (e) e.stopPropagation();
    if (onNavigate) {
      onNavigate('contacts');
    } else {
      const el = document.getElementById('contacts');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleScrollNext = (e) => {
    if (e) e.stopPropagation();
    if (onNavigate) {
      onNavigate('about');
    } else {
      const el = document.getElementById('about');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const currentChapter = CHAPTERS[activeChapter];

  return (
    <section
      ref={heroRef}
      className={`comic-hero-section ${isOrigamiFolded ? 'mode-origami' : 'mode-unfolded'}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 1. CLEAN DUAL-TONE COMIC SPLIT BACKGROUND */}
      <div className="comic-canvas-bg" aria-hidden="true">
        <div className="comic-half comic-blue-side">
          <div className="comic-dots-screen blue-dots" />
        </div>

        <div className="comic-half comic-yellow-side">
          <div className="halftone-screen-matrix" />
          <div className="yellow-sunburst-glow" />
        </div>

        <div className="comic-diagonal-slash">
          <div className="slash-ink-shadow" />
          <div className="slash-white-gutter" />
        </div>
      </div>

      {/* 2. CLEAN TOP-RIGHT AVAILABILITY STICKER */}
      {!isBookOpen && (
        <div className="comic-stickers-layer" aria-hidden="true">
          <button
            className="recruit-badge-sticker"
            onClick={handleHireClick}
            title="Recruit / Hire Nico John Colo"
            aria-label="Recruit Nico John Colo"
          >
            <span className="recruit-text">OPEN TO HIRE</span>
            <span className="recruit-tag">FULL-STACK &amp; UI/UX</span>
          </button>
        </div>
      )}

      {/* 3. INTERACTIVE 3D COMIC CENTERPIECE */}
      <div
        className="comic-stage-3d"
        style={{
          transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`
        }}
      >
        {/* Top Control Bar */}
        <div className={`comic-meta-bar ${isBookOpen ? 'meta-bar-open' : 'meta-bar-closed'}`}>
          <div className={`meta-comic-issue ${!isBookOpen ? 'centered-header' : ''}`}>
            <span className="issue-label">ISSUE #01</span>
            <span className="issue-rule">CREATIVE DEVELOPER EDITION</span>
          </div>
          {isBookOpen && (
            <div className="meta-actions">
              <button
                className="close-issue-btn"
                onClick={handleCloseBook}
                title="Close Comic Book Cover & Return to Front"
              >
                <span className="btn-icon">📕</span>
                <span className="btn-label">CLOSE COVER</span>
              </button>
              <button
                className={`origami-toggle-btn ${isOrigamiFolded ? 'active' : ''}`}
                onClick={handleToggleOrigami}
                title="Toggle 3D Origami Folding Paper Effect"
              >
                <span className="btn-icon">📐</span>
                <span className="btn-label">
                  {isOrigamiFolded ? 'UNFOLD 📖' : 'FOLD 3D 📐'}
                </span>
              </button>
            </div>
          )}
        </div>

        {/* 3D Book Wrapper */}
        <div
          className={`comic-book-wrapper ${isBookOpen ? 'book-state-opened' : 'book-state-closed'}`}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* CLOSED COMIC BOOK FRONT COVER */}
          <div
            className={`comic-front-cover-card ${isBookOpen ? 'cover-swung-open' : 'cover-facing-front'}`}
            onClick={!isBookOpen ? handleOpenBook : undefined}
            role={!isBookOpen ? 'button' : undefined}
            tabIndex={!isBookOpen ? 0 : -1}
            aria-label="Closed Comic Book Cover - Click to Open Issue"
            onKeyDown={(e) => {
              if (!isBookOpen && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                handleOpenBook(e);
              }
            }}
          >
            <div className="cover-spine-edge" aria-hidden="true">
              <div className="spine-staple staple-top" />
              <div className="spine-staple staple-bottom" />
              <div className="spine-crease-shadow" />
            </div>

            <div className="cover-face-body">
              <div className="cover-halftone-matrix" aria-hidden="true" />
              <div className="cover-sunburst-glow" aria-hidden="true" />

              {/* Clean Header Meta */}
              <div className="cover-header-meta">
                <div className="cover-publisher-banner">
                  <span className="pub-badge">COLO COMICS EDITION</span>
                  <span className="pub-edition">VOL. 01 &bull; PORTFOLIO</span>
                </div>
              </div>

              {/* Masthead */}
              <div className="cover-masthead-box">
                <h1 className="cover-hero-title">NICO JOHN COLO</h1>
                <div className="cover-hero-sub-banner">
                  <span>FULL-STACK DEVELOPER &bull; UI/UX &bull; SCRUM MASTER</span>
                </div>
              </div>

              {/* Clean Portrait Stage */}
              <div className="cover-center-stage">
                <div className="cover-avatar-sunburst" aria-hidden="true" />
                <div className="cover-avatar-frame">
                  <img
                    src="/nicohome.png"
                    alt="Nico John Colo - Creative Developer"
                    className="cover-avatar-img"
                  />
                </div>
              </div>

              {/* Intro Quote */}
              <div className="cover-speech-balloon">
                <p>
                  &ldquo;Welcome to my dev portfolio! Explore my full-stack systems, UI builds, and shipped projects inside.&rdquo;
                </p>
                <div className="cover-balloon-pointer" />
              </div>

              {/* Open CTA */}
              <div className="cover-open-action-bar">
                <button
                  className="cover-open-cta-btn"
                  onClick={handleOpenBook}
                  aria-label="Click to open portfolio"
                >
                  <span className="cta-bolt">⚡</span>
                  <span className="cta-label">OPEN PORTFOLIO</span>
                  <span className="cta-icon">📖</span>
                </button>
              </div>
            </div>

            <div className="cover-page-thickness" aria-hidden="true" />
          </div>

          {/* 3-FOLD INTERIOR COMIC BOOK SPREAD */}
          <div className={`comic-book-spread ${isOrigamiFolded ? 'origami-folded-mode' : 'unfolded-flat-mode'}`}>
            {/* PANEL 1: ORIGIN HERO AVATAR & DIALOGUE */}
            <div className="comic-panel panel-hero-origin">
              <div className="panel-badge-top">
                <span className="panel-stamp">CHARACTER PROFILE</span>
              </div>

              <div className="hero-avatar-comic-frame">
                <div className="halftone-avatar-burst" />
                <div className="avatar-comic-ring">
                  <img
                    src="/nicohome.png"
                    alt="Nico John Colo - Creative Developer"
                    className="avatar-photo"
                  />
                </div>
                <div className="hero-floating-tag">
                  <span>NICO JOHN COLO</span>
                </div>
              </div>

              <div className="avatar-speech-balloon">
                <p className="speech-quote">
                  &ldquo;I build clean, fast web apps and full-stack systems with strong UI craft.&rdquo;
                </p>
                <div className="speech-pointer-left" />
              </div>

              <div className="hero-specialty-tags">
                <span className="comic-pill blue">⚡ FIGMA ➔ CODE</span>
                <span className="comic-pill yellow">🛠️ FULL-STACK</span>
                <span className="comic-pill red">🚀 AGILE READY</span>
              </div>

              <div className="paper-crease-overlay crease-right" />
            </div>

            {/* PANEL 2: MAIN DISPATCH */}
            <div className="comic-panel panel-main-dispatch">
              <div className="dispatch-red-bar">
                <span className="red-bar-label">FEATURED SPOTLIGHT • ISSUE #01</span>
                <div className="dots-decoration">
                  <span /><span /><span />
                </div>
              </div>

              <div className="dispatch-body">
                <div className="comic-brand-box">
                  <h1 className="comic-brand-title">NICO COLO</h1>
                  <p className="comic-brand-subtitle">FULL-STACK &amp; UI PORTFOLIO</p>
                </div>

                <div className="hero-statement-box">
                  <p className="hero-lead">
                    I craft <strong>clean, responsive web applications</strong> backed by solid Java Spring Boot APIs, relational databases, and thoughtful UI engineering.
                  </p>
                </div>

                <div className="comic-actions-cluster">
                  <button
                    className="comic-btn btn-primary-explode"
                    onClick={handleExploreProjects}
                  >
                    <span className="btn-text">EXPLORE PROJECTS</span>
                    <span className="btn-burst-icon">💥</span>
                  </button>

                  <button
                    className="comic-btn btn-secondary-speech"
                    onClick={handleToggleOrigami}
                  >
                    <span className="btn-text">
                      {isOrigamiFolded ? 'UNFOLD COMIC 📖' : '3D ORIGAMI FOLD 📐'}
                    </span>
                  </button>
                </div>

                <div className="comic-caption-strip">
                  <span className="caption-tag">REACT 19</span>
                  <span className="caption-sep">★</span>
                  <span className="caption-tag">SPRING BOOT</span>
                  <span className="caption-sep">★</span>
                  <span className="caption-tag">MYSQL &amp; POSTGRES</span>
                </div>
              </div>

              <div className="paper-crease-overlay crease-left" />
              <div className="paper-crease-overlay crease-right" />
            </div>

            {/* PANEL 3: SUPERPOWERS & CHAPTER TABS */}
            <div className="comic-panel panel-superpowers">
              <div className="chapter-tabs-bar">
                {CHAPTERS.map((ch, idx) => (
                  <button
                    key={ch.id}
                    className={`chapter-tab-btn ${activeChapter === idx ? 'active' : ''}`}
                    onClick={(e) => handleChapterSwitch(idx, e)}
                  >
                    <span className="tab-idx">CH.{idx + 1}</span>
                    <span className="tab-title">{ch.title}</span>
                  </button>
                ))}
              </div>

              <div className="chapter-content-card">
                <div className="chapter-header">
                  <span className="chapter-badge">{currentChapter.badge}</span>
                  <h3 className="chapter-headline">{currentChapter.headline}</h3>
                </div>

                <p className="chapter-intro">{currentChapter.intro}</p>

                <div className="superpower-meter-list">
                  {currentChapter.skills.map((skill, sIdx) => (
                    <div key={sIdx} className="meter-item">
                      <div className="meter-header">
                        <span className="meter-name">{skill.name}</span>
                        <span className="meter-score">{skill.power}</span>
                      </div>
                      <div className="meter-track">
                        <div
                          className="meter-fill"
                          style={{ width: skill.power }}
                        />
                      </div>
                      <p className="meter-desc">{skill.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="chapter-comic-quote">
                  <p>{currentChapter.quote}</p>
                </div>
              </div>

              <div className="paper-crease-overlay crease-left" />
            </div>
          </div>
        </div>

        <div className="origami-ground-shadow" />
      </div>

      {/* 4. BOTTOM ACTION BAR */}
      <div className="comic-bottom-bar">
        <div className="comic-social-cluster" role="group" aria-label="Social connections">
          <a
            href="https://github.com/NicoJohnColo"
            target="_blank"
            rel="noopener noreferrer"
            className="social-comic-badge github"
            title="GitHub Profile"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/nico-john-colo-694b1a3a3/"
            target="_blank"
            rel="noopener noreferrer"
            className="social-comic-badge linkedin"
            title="LinkedIn Profile"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
            </svg>
          </a>

          <a
            href="https://www.instagram.com/niconhoj"
            target="_blank"
            rel="noopener noreferrer"
            className="social-comic-badge instagram"
            title="Instagram Profile"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>

          <button
            className="social-comic-badge contact"
            onClick={handleHireClick}
            title="Get in Touch"
            aria-label="Contact Nico"
          >
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" stroke="none">
              <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
            </svg>
          </button>
        </div>

        {isBookOpen && (
          <button
            className="to-be-continued-ribbon"
            onClick={handleScrollNext}
            title="Scroll down to explore the rest of the portfolio"
          >
            <span className="ribbon-text">EXPLORE CHAPTERS</span>
            <span className="ribbon-arrow">▼</span>
          </button>
        )}
      </div>
    </section>
  );
};

export default Hero;

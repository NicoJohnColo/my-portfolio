import React from 'react';
import './About.css';

const ATTRIBUTES = [
  { name: 'Front-End Mastery (React 19, Modern CSS, 3D)', score: '98%', rank: 'S-RANK', color: '#00C2FF' },
  { name: 'UI/UX & Figma-to-Code Fidelity', score: '97%', rank: 'S-RANK', color: '#FFE600' },
  { name: 'Agile & Scrum Delivery', score: '95%', rank: 'S-RANK', color: '#FF2E63' },
  { name: 'Back-End APIs (Spring Boot, Django, SQL)', score: '92%', rank: 'A-RANK', color: '#00E676' }
];

const ARSENAL_TAGS = [
  'React JS', 'TypeScript', 'JavaScript', 'Java Spring Boot',
  'Python & Django', 'Flutter', 'PostgreSQL', 'MySQL & SQL',
  'Figma UI/UX', 'RESTful APIs', 'Software QA', 'AI & Prompting'
];

const About = () => {
  return (
    <div className="comic-about-section">
      {/* Background Dots */}
      <div className="comic-about-bg" aria-hidden="true">
        <div className="about-dots-screen" />
      </div>

      <div className="comic-about-container">
        {/* Comic Section Header */}
        <div className="comic-section-header">
          <div className="comic-header-badge">
            <span className="badge-issue">CHAPTER 02</span>
            <span className="badge-rule">CHARACTER DOSSIER</span>
          </div>

          <h2 className="comic-section-title">
            ORIGIN STORY &amp; <span className="title-highlight">ATTRIBUTES</span>
          </h2>

          <p className="comic-section-subtitle">
            MEET NICO JOHN COLO — CREATIVE DEVELOPER, UI SPECIALIST &amp; AGILE SCRUM MASTER
          </p>
        </div>

        {/* Comic Spread: 2 Main Dossier Panels */}
        <div className="about-comic-spread">
          
          {/* ======================================================== */}
          {/* PANEL 1: HERO PROFILE & ORIGIN NARRATIVE                 */}
          {/* ======================================================== */}
          <div className="about-dossier-panel panel-left-profile">
            <div className="about-panel-toprow">
              <div className="dossier-panel-tag">
                <span>DOSSIER FILE: #001</span>
              </div>
              <span className="about-status-tag">
                <span className="about-status-dot" aria-hidden="true" />
                OPEN TO HIRE
              </span>
            </div>

            {/* Clean Profile Identity Header */}
            <div className="about-identity-strip">
              <div className="avatar-comic-border">
                <img
                  src="/nicohome.png"
                  alt="Nico John Colo"
                  className="about-avatar-img"
                />
              </div>
              <div className="about-identity-meta">
                <h3 className="about-identity-name">Nico John G. Colo</h3>
                <p className="about-identity-role">Full-Stack Developer &bull; UI/UX &bull; Scrum Master</p>
                <span className="about-honor-chip">&#9733; ICDTE 2026 Japan Best Presenter</span>
              </div>
            </div>

            {/* Clean Origin Bio Callout */}
            <div className="about-speech-bubble">
              <p className="about-quote">
                Fourth-year BSIT student at CIT-U who prototypes in Figma, builds full-stack apps
                with React, TypeScript &amp; Spring Boot, and brought our Vocaboo research to
                Okayama, Japan &mdash; earning Best Presenter (indexed paper DE5016) at ICDTE 2026.
              </p>
            </div>

            {/* Vitals & Bio Details */}
            <div className="about-vitals-card">
              <div className="vital-row">
                <strong className="vital-label">EDUCATION</strong>
                <span className="vital-value">4th Year BSIT (2023&ndash;2027) &bull; CIT-U</span>
              </div>
              <div className="vital-row">
                <strong className="vital-label">HONORS</strong>
                <span className="vital-value">Dean&rsquo;s List (2025) &bull; ICDTE 2026 Best Presenter (Japan)</span>
              </div>
              <div className="vital-row">
                <strong className="vital-label">BASE OF OPS</strong>
                <span className="vital-value">Cebu City, Central Visayas, Philippines</span>
              </div>
              <div className="vital-row">
                <strong className="vital-label">AVAILABILITY</strong>
                <span className="vital-value status-active">Internships, Junior Dev &amp; Full-Stack Projects</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="about-cta-cluster">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn btn-primary-explode"
              >
                <span>DOWNLOAD RESUME 📄</span>
              </a>
              <a
                href="#contacts"
                className="comic-btn btn-secondary-speech"
              >
                <span>CONTACT NICO ⚡</span>
              </a>
            </div>

            <div className="about-crease-overlay" />
          </div>

          {/* ======================================================== */}
          {/* PANEL 2: POWER GAUGES & TECH ARSENAL                     */}
          {/* ======================================================== */}
          <div className="about-dossier-panel panel-right-stats">
            <div className="dossier-panel-tag blue">
              <span>TACTICAL COMBAT SPECS</span>
            </div>

            {/* Attributes Power Bars */}
            <div className="attributes-box">
              <h3 className="comic-box-title">POWER ATTRIBUTES</h3>
              <div className="attributes-list">
                {ATTRIBUTES.map((attr, idx) => (
                  <div key={idx} className="attribute-gauge-item">
                    <div className="gauge-header">
                      <span className="gauge-name">{attr.name}</span>
                      <div className="gauge-score-wrap">
                        <span className="gauge-rank">{attr.rank}</span>
                        <span className="gauge-score">{attr.score}</span>
                      </div>
                    </div>
                    <div className="gauge-track">
                      <div 
                        className="gauge-fill" 
                        style={{ width: attr.score, backgroundColor: attr.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weapon Arsenal Badges */}
            <div className="arsenal-box">
              <h3 className="comic-box-title">EQUIPPED ARSENAL</h3>
              <div className="arsenal-pills-grid">
                {ARSENAL_TAGS.map((tech, idx) => (
                  <div key={idx} className="arsenal-sticker">
                    <span className="sticker-bolt">⚡</span>
                    <span className="sticker-label">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Values Comic Strip */}
            <div className="hero-code-strip">
              <div className="code-box">
                <span className="code-icon">🎯</span>
                <div className="code-info">
                  <strong>PIXEL-PERFECT FIDELITY</strong>
                  <p>1:1 translation from modern design mockups to responsive frontend code.</p>
                </div>
              </div>
              <div className="code-box">
                <span className="code-icon">⚡</span>
                <div className="code-info">
                  <strong>SPEED &amp; ARCHITECTURE</strong>
                  <p>Clean patterns, zero bloat, and performant user interactions on all devices.</p>
                </div>
              </div>
            </div>

            <div className="about-crease-overlay left" />
          </div>

        </div>
      </div>
    </div>
  );
};

export default About;
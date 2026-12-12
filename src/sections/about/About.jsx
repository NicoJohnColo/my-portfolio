import React from 'react';
import './About.css';
import SectionHeader from '../../shared/components/SectionHeader';
import { IDENTITY } from '../../data/profile';

const ATTRIBUTES = [
  { name: 'Front-End Mastery (React 19, Modern CSS, 3D)', score: '98%', rank: 'S-RANK', color: '#00C2FF' },
  { name: 'UI/UX & Figma-to-Code Fidelity', score: '97%', rank: 'S-RANK', color: '#FFE600' },
  { name: 'Project Management & Agile Delivery', score: '95%', rank: 'S-RANK', color: '#FF2E63' },
  { name: 'Back-End APIs (Spring Boot, Django, SQL)', score: '92%', rank: 'A-RANK', color: '#00E676' }
];

const ARSENAL_TAGS = [
  'React JS', 'TypeScript', 'JavaScript', 'Java Spring Boot',
  'Python & Django', 'Flutter', 'PostgreSQL', 'MySQL & SQL',
  'Figma UI/UX', 'RESTful APIs', 'Software QA', 'AI & Prompting'
];

const VITALS = [
  { label: 'EDUCATION', value: '4th Year BSIT (2023\u20132027) \u2022 CIT-U' },
  { label: 'HONORS', value: 'Dean\u2019s List (2025) \u2022 ICDTE 2026 Best Presenter (Japan)' },
  { label: 'BASE OF OPS', value: IDENTITY.location },
  { label: 'AVAILABILITY', value: '500-hr OJT (Jan 2027) & Full-Stack Roles', highlight: true }
];

const CORE_VALUES = [
  {
    icon: '🎯',
    title: 'PIXEL-PERFECT FIDELITY',
    description: '1:1 translation from modern design mockups to responsive frontend code.'
  },
  {
    icon: '⚡',
    title: 'SPEED & ARCHITECTURE',
    description: 'Clean patterns, zero bloat, and performant user interactions on all devices.'
  }
];

const MILESTONES = [
  {
    year: '2024',
    tag: 'SCRUM MASTER',
    title: 'OpenCodeHub Collaboration',
    detail: 'Led Agile sprint delivery for a Django & Supabase developer workspace.'
  },
  {
    year: '2025',
    tag: 'DEAN’S LIST + DEVFEST',
    title: 'CIT-U Honors & GDG DevFest',
    detail: 'Dean’s Lister while engineering CIT MedConnect+ & ServiceNow apps.'
  },
  {
    year: '2026',
    tag: 'PITCHPERFECT & ICT',
    title: 'TekCon & Cebu ICT Congress',
    detail: 'Showcased Vocaboo poster, EventRegister, ChromaProof & Mactan UX.'
  },
  {
    year: 'OCT 2026',
    tag: 'OKAYAMA, JAPAN',
    title: 'ICDTE 2026 Best Presenter',
    detail: 'Indexed paper DE5016 earned Top Presentation in AI EdTech track.',
    accent: true
  }
];

const About = ({ onOpenResume }) => {
  return (
    <div className="comic-about-section">
      {/* Background Dots */}
      <div className="comic-about-bg" aria-hidden="true">
        <div className="about-dots-screen" />
      </div>

      <div className="comic-about-container">
        <SectionHeader
          issue="CHAPTER 02"
          rule="CHARACTER DOSSIER"
          title="ORIGIN STORY &"
          highlight="ATTRIBUTES"
          subtitle="MEET NICO JOHN COLO — CREATIVE DEVELOPER, UI SPECIALIST & PROJECT MANAGER"
        />

        {/* Comic Spread: 2 Main Dossier Panels */}
        <div className="about-comic-spread">
          {/* PANEL 1: HERO PROFILE & ORIGIN NARRATIVE */}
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

            <div className="about-identity-strip">
              <div className="avatar-comic-border">
                <img
                  src="/nico-about.jpg"
                  alt={IDENTITY.shortName}
                  className="about-avatar-img"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="about-identity-meta">
                <h3 className="about-identity-name">{IDENTITY.fullName}</h3>
                <p className="about-identity-role">Full-Stack Developer &bull; UI/UX &bull; Project Manager</p>
                <span className="about-honor-chip">&#9733; ICDTE 2026 Japan Best Presenter</span>
              </div>
            </div>

            <div className="about-speech-bubble">
              <p className="about-quote">
                Fourth-year BSIT student at CIT-U who prototypes in Figma, builds full-stack apps
                with React, TypeScript &amp; Spring Boot, and brought our Vocaboo research to
                Okayama, Japan &mdash; earning Best Presenter (indexed paper DE5016) at ICDTE 2026.
              </p>
            </div>

            <div className="about-vitals-card">
              {VITALS.map((vital) => (
                <div key={vital.label} className="vital-row">
                  <strong className="vital-label">{vital.label}</strong>
                  <span className={`vital-value ${vital.highlight ? 'status-active' : ''}`}>
                    {vital.value}
                  </span>
                </div>
              ))}
            </div>

            <div className="about-cta-cluster">
              <a
                href={IDENTITY.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="comic-btn btn-primary-explode"
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && onOpenResume) {
                    e.preventDefault();
                    onOpenResume();
                  }
                }}
              >
                <span>PREVIEW RESUME 📄</span>
              </a>
              <a href="#contacts" className="comic-btn btn-secondary-speech">
                <span>CONTACT NICO ⚡</span>
              </a>
            </div>

            <div className="about-crease-overlay" />
          </div>

          {/* PANEL 2: POWER GAUGES & TECH ARSENAL */}
          <div className="about-dossier-panel panel-right-stats">
            <div className="dossier-panel-tag blue">
              <span>TACTICAL COMBAT SPECS</span>
            </div>

            <div className="attributes-box">
              <h3 className="comic-box-title">POWER ATTRIBUTES</h3>
              <div className="attributes-list">
                {ATTRIBUTES.map((attr) => (
                  <div key={attr.name} className="attribute-gauge-item">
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

            <div className="arsenal-box">
              <h3 className="comic-box-title">EQUIPPED ARSENAL</h3>
              <div className="arsenal-pills-grid">
                {ARSENAL_TAGS.map((tech) => (
                  <div key={tech} className="arsenal-sticker">
                    <span className="sticker-bolt">⚡</span>
                    <span className="sticker-label">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-code-strip">
              {CORE_VALUES.map((val) => (
                <div key={val.title} className="code-box">
                  <span className="code-icon">{val.icon}</span>
                  <div className="code-info">
                    <strong>{val.title}</strong>
                    <p>{val.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-crease-overlay left" />
          </div>
        </div>

        {/* Compact OJT Readiness + Milestones Strip */}
        <div className="about-ojt-banner" aria-label="OJT internship availability">
          <span className="ojt-badge">OJT READY • JAN 2027</span>
          <span className="ojt-details">
            <strong>500-Hour BSIT Internship</strong> &bull; Mon&ndash;Fri Flexible (6:00 AM&ndash;5:00 PM PHT) &bull; Cebu City Onsite, Hybrid, or Remote &bull; CIT-U Endorsement &amp; MOA Ready
          </span>
        </div>

        <div className="about-milestones-grid" aria-label="Leadership and conference milestones">
          {MILESTONES.map((step) => (
            <div key={step.year} className={`milestone-card ${step.accent ? 'is-accent' : ''}`}>
              <div className="milestone-top">
                <span className="milestone-year">{step.year}</span>
                <span className="milestone-tag">{step.tag}</span>
              </div>
              <strong className="milestone-title">{step.title}</strong>
              <p className="milestone-detail">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default React.memo(About);

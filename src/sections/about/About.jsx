import React, { useEffect, useRef, useState } from 'react';
import './About.css';
import SectionHeader from '../../shared/components/SectionHeader';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';
import { IDENTITY } from '../../data/profile';

const ATTRIBUTES = [
  { name: 'Front-End Mastery (React 19, Modern CSS, 3D)', score: '98%', ratio: 0.98, rank: 'S-RANK', color: '#00C2FF' },
  { name: 'UI/UX & Figma-to-Code Fidelity', score: '97%', ratio: 0.97, rank: 'S-RANK', color: '#FFE600' },
  { name: 'Project Management & Agile Delivery', score: '95%', ratio: 0.95, rank: 'S-RANK', color: '#FF2E63' },
  { name: 'Back-End APIs (Spring Boot, Django, SQL)', score: '92%', ratio: 0.92, rank: 'A-RANK', color: '#00E676' }
];

const ARSENAL_GROUPS = [
  {
    group: 'FRONTEND & UI',
    items: ['React JS', 'TypeScript', 'JavaScript', 'Flutter', 'Figma UI/UX']
  },
  {
    group: 'BACKEND & DATA',
    items: ['Java Spring Boot', 'Python & Django', 'RESTful APIs', 'PostgreSQL', 'MySQL & SQL']
  },
  {
    group: 'CRAFT & DELIVERY',
    items: ['Software QA', 'AI & Prompting']
  }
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
  const leftPanelSpot = useCardSpotlight(true);
  const rightPanelSpot = useCardSpotlight(true);
  const gaugesRef = useRef(null);
  const [barsFilled, setBarsFilled] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (typeof window.IntersectionObserver !== 'function') return true;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (barsFilled) return undefined;
    const node = gaugesRef.current;
    if (!node || typeof window.IntersectionObserver !== 'function') {
      setBarsFilled(true);
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setBarsFilled(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [barsFilled]);

  return (
    <div className="comic-about-section">
      {/* Subtle Ambient Wash + Halftone Parallax + Editorial Chapter Art */}
      <div className="comic-about-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="about-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="about" />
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
          <Reveal delay={0} className="about-reveal-slot">
            <div
              ref={leftPanelSpot.ref}
              className="about-dossier-panel panel-left-profile has-spotlight"
              {...leftPanelSpot.spotlightProps}
            >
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
                    width="68"
                    height="68"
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
          </Reveal>

          {/* PANEL 2: POWER GAUGES & TECH ARSENAL */}
          <Reveal delay={90} className="about-reveal-slot">
            <div
              ref={rightPanelSpot.ref}
              className="about-dossier-panel panel-right-stats has-spotlight"
              {...rightPanelSpot.spotlightProps}
            >
              <div className="dossier-panel-tag blue">
                <span>TACTICAL COMBAT SPECS</span>
              </div>

              <div ref={gaugesRef} className="attributes-box">
                <h3 className="comic-box-title">POWER ATTRIBUTES</h3>
                <div className="attributes-list">
                  {ATTRIBUTES.map((attr, idx) => (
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
                          className={`gauge-fill ${barsFilled ? 'is-filled' : ''}`}
                          style={{
                            width: attr.score,
                            backgroundColor: attr.color,
                            '--fill-ratio': attr.ratio,
                            '--fill-delay': `${idx * 90}ms`
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="arsenal-box">
                <h3 className="comic-box-title">EQUIPPED ARSENAL</h3>
                <div className="arsenal-groups-grid">
                  {ARSENAL_GROUPS.map((grp) => (
                    <div key={grp.group} className="arsenal-group-row">
                      <span className="arsenal-group-label">{grp.group}</span>
                      <div className="arsenal-pills-grid">
                        {grp.items.map((tech) => (
                          <div key={tech} className="arsenal-sticker">
                            <span className="sticker-bolt" aria-hidden="true">⚡</span>
                            <span className="sticker-label">{tech}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="hero-code-strip">
                {CORE_VALUES.map((val) => (
                  <div key={val.title} className="code-box">
                    <span className="code-icon" aria-hidden="true">{val.icon}</span>
                    <div className="code-info">
                      <strong>{val.title}</strong>
                      <p>{val.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="about-crease-overlay left" />
            </div>
          </Reveal>
        </div>

        {/* Compact OJT Readiness + Milestones Strip */}
        <Reveal delay={140}>
          <div className="about-ojt-banner" aria-label="OJT internship availability">
            <span className="ojt-badge">OJT READY • JAN 2027</span>
            <span className="ojt-details">
              <strong>500-Hour BSIT Internship</strong> &bull; Mon&ndash;Fri Flexible (6:00 AM&ndash;5:00 PM PHT) &bull; Cebu City Onsite, Hybrid, or Remote &bull; CIT-U Endorsement &amp; MOA Ready
            </span>
          </div>
        </Reveal>

        <div className="about-milestones-grid" aria-label="Leadership and conference milestones">
          {MILESTONES.map((step, idx) => (
            <Reveal key={step.year} delay={160 + idx * 55}>
              <div className={`milestone-card ${step.accent ? 'is-accent gradient-border-card' : ''}`}>
                <div className="milestone-top">
                  <span className="milestone-year">{step.year}</span>
                  <span className="milestone-tag">{step.tag}</span>
                </div>
                <strong className="milestone-title">{step.title}</strong>
                <p className="milestone-detail">{step.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
};

export default React.memo(About);

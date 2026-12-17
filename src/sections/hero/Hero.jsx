import React from 'react';
import './Hero.css';
import { IDENTITY, SOCIAL_PROFILES } from '../../data/profile';
import { getRoleLens } from '../../data/roleLenses';
import { MailIcon, SocialProfileIcon } from '../../shared/components/Icons';
import NicoAvatar from '../../shared/components/NicoAvatar';
import RoleLensBar from '../../shared/components/RoleLensBar';
import useCardSpotlight from '../../shared/hooks/useCardSpotlight';
import HeroSceneArt from './HeroSceneArt';

const HERO_SOCIAL_PROFILES = SOCIAL_PROFILES.filter((p) => p.id !== 'resume');

const HERO_METRICS = [
  { value: '8+', label: 'Shipped Systems' },
  { value: 'ICDTE ’26', label: 'Japan Best Presenter' },
  { value: 'JAN 2027', label: '500-Hr OJT Ready' }
];

const Hero = ({ onViewWork, onNavigate, onOpenResume, activeRole = 'all', onSelectRole }) => {
  const lens = getRoleLens(activeRole);
  const { ref: posterRef, spotlightProps } = useCardSpotlight(true);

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

  return (
    <section className="comic-hero-section" aria-label="Introduction and hero showcase">
      {/* Dual-Tone Comic Halftone Stage with Subtle Parallax & Soft Chromatic Wash */}
      <div className="hero-stage-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="comic-paper-grain" />
        <div className="hero-stage-cyan">
          <div className="hero-stage-dots cyan-dots has-halftone-parallax" />
        </div>
        <div className="hero-stage-yellow">
          <div className="hero-stage-dots yellow-dots has-halftone-parallax" />
        </div>
        <svg className="hero-stage-slash" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <polygon points="476,0 489,0 339,1000 326,1000" className="hero-slash-ribbon" />
          <line x1="476" y1="0" x2="326" y2="1000" className="hero-slash-line" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
          <line x1="489" y1="0" x2="339" y2="1000" className="hero-slash-line" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* Main Centered Comic Splash Poster Card */}
      <div
        ref={posterRef}
        className="hero-poster-frame gradient-border-card has-spotlight"
        {...spotlightProps}
      >
        <div className="hero-split-body">
          {/* LEFT: Crisp Paper Copy Panel */}
          <div className="hero-left-zone">
            <div className="hero-issue-badge">
              <span className="hero-issue-tag">ISSUE #01</span>
              <span className="hero-issue-edition">CREATIVE DEVELOPER EDITION</span>
            </div>

            <h1 className="hero-display-title">{IDENTITY.displayName}</h1>

            <p className="hero-display-subtitle">{lens.heroSubtitle}</p>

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

            <RoleLensBar activeRole={activeRole} onSelectRole={onSelectRole} className="hero-role-lens" />

            <div className="hero-cta-row">
              <button
                type="button"
                className="hero-primary-btn has-burst-trigger"
                onClick={handleViewProjects}
              >
                <span className="comic-burst-tag" aria-hidden="true">POW!</span>
                <span>VIEW PROJECTS</span>
                <span aria-hidden="true">&#9889;</span>
              </button>

              <button
                type="button"
                className="hero-secondary-btn"
                onClick={() => scrollTo('about')}
              >
                <span>MORE INFO</span>
                <span aria-hidden="true">&#8594;</span>
              </button>
            </div>

            {/* Compact Achievement Strip balancing Left Copy Density */}
            <div className="hero-metrics-strip" aria-label="Key career highlights">
              {HERO_METRICS.map((item) => (
                <div key={item.label} className="hero-metric-cell">
                  <strong className="hero-metric-value">{item.value}</strong>
                  <span className="hero-metric-label">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Lens-Reactive Scenic Backdrop + Sunburst + Speed Lines + Portrait */}
          <div className={`hero-right-zone lens-${activeRole}`} data-lens={activeRole}>
            <svg
              className="hero-diagonal-seam"
              viewBox="0 0 72 600"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <polygon points="0,0 14,0 56,600 0,600" className="hero-seam-paper" />
              <polygon points="14,0 26,0 68,600 56,600" fill="#FFE600" />
              <line x1="14" y1="0" x2="56" y2="600" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
              <line x1="26" y1="0" x2="68" y2="600" stroke="#111111" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
            </svg>

            <div className="hero-speed-lines" aria-hidden="true" />
            <div className="hero-right-rim-glow" aria-hidden="true" />
            <div className="hero-right-halftone-dome" aria-hidden="true" />

            <HeroSceneArt activeRole={activeRole} />

            <svg className="hero-comic-star star-1" viewBox="0 0 40 40" aria-hidden="true">
              <polygon points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14" fill="#FFE600" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <svg className="hero-comic-star star-2" viewBox="0 0 40 40" aria-hidden="true">
              <polygon points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14" fill="#FFFFFF" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>
            <svg className="hero-comic-star star-3" viewBox="0 0 40 40" aria-hidden="true">
              <polygon points="20,2 25,14 38,15 28,23 31,36 20,29 9,36 12,23 2,15 15,14" fill="#FF2E63" stroke="#111" strokeWidth="2.5" strokeLinejoin="round" />
            </svg>

            <span className="hero-portrait-caption" aria-hidden="true">
              CEBU CITY &bull; PH
            </span>

            <div className="hero-portrait-stage">
              <NicoAvatar
                variant="hero"
                decorative={false}
                alt="Nico John Colo - Full-Stack Developer and UI/UX Designer"
                className="hero-portrait-sprite"
              />
            </div>
          </div>
        </div>

        {/* Clean Comic Action & Social Footer Bar */}
        <div className="hero-card-footer">
          <div className="hero-status-pill">
            <span className="status-pulse-dot" aria-hidden="true" />
            <span>OPEN TO HIRE &bull; {IDENTITY.shortLocation}</span>
          </div>

          <div className="hero-social-icons" role="group" aria-label="Social links">
            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hero-resume-pill"
              onClick={(e) => {
                if (!e.metaKey && !e.ctrlKey && !e.shiftKey && onOpenResume) {
                  e.preventDefault();
                  onOpenResume();
                }
              }}
              aria-label="View or download resume PDF"
              title="Preview or download Resume PDF"
            >
              <span>RESUME</span>
              <span aria-hidden="true">&#8599;</span>
            </a>

            {HERO_SOCIAL_PROFILES.map((profile) => (
              <a
                key={profile.id}
                href={profile.href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-circle"
                aria-label={profile.ariaLabel}
                title={profile.label}
              >
                <SocialProfileIcon id={profile.id} />
              </a>
            ))}

            <button
              type="button"
              className="hero-social-circle"
              onClick={() => scrollTo('contacts')}
              aria-label="Contact Nico"
              title="Contact"
            >
              <MailIcon size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Hero);

import React, { useState, useCallback, useMemo } from 'react';
import './Certificate.css';
import CertificateCard from './CertificateCard';
import SectionHeader from '../../shared/components/SectionHeader';
import ScrollableTabStrip from '../../shared/components/ScrollableTabStrip';
import TrackNavControls from '../../shared/components/TrackNavControls';
import Reveal from '../../shared/components/Reveal';
import { ChapterBackdropScene } from '../../shared/components/ChapterSceneArtwork';
import useHorizontalScroll from '../../shared/hooks/useHorizontalScroll';
import { playPageTurn, playComicPop } from '../../shared/utils/comicSfx';
import { CERTIFICATES_DATA, CATEGORIES } from './certificatesData';

// Precompute badge counts per category once at module load
const CATEGORY_COUNTS = CERTIFICATES_DATA.reduce(
  (counts, cert) => {
    counts[cert.category] = (counts[cert.category] || 0) + 1;
    return counts;
  },
  { ALL: CERTIFICATES_DATA.length }
);

const NEXT_MERIT_GOALS = [
  'AWS Solutions Architect Associate',
  'BSIT Senior Capstone Defense',
  '500-Hr OJT Track • Jan 2027'
];

const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredCertificates = useMemo(
    () =>
      activeCategory === 'ALL'
        ? CERTIFICATES_DATA
        : CERTIFICATES_DATA.filter((cert) => cert.category === activeCategory),
    [activeCategory]
  );

  const isSparse = filteredCertificates.length <= 2;

  const {
    trackRef,
    canScrollLeft,
    canScrollRight,
    canCenter,
    isDragging,
    handleMouseDown,
    scrollBy,
    scrollReset
  } = useHorizontalScroll(filteredCertificates.length, {
    threshold: 10,
    dragSpeed: 1.5,
    ignoreInteractive: true
  });

  const handleCategoryChange = useCallback(
    (cat) => {
      playPageTurn();
      setActiveCategory(cat);
      scrollReset();
    },
    [scrollReset]
  );

  return (
    <div className="comic-certificates-section" id="trophy-vault">
      {/* Background Dots & Chromatic Wash */}
      <div className="comic-certificates-bg" aria-hidden="true">
        <div className="comic-ambient-wash" />
        <div className="certificates-dots-screen has-halftone-parallax" />
        <ChapterBackdropScene chapter="certificates" />
      </div>

      <div className="comic-certificates-container">
        <SectionHeader
          issue="TROPHY VAULT"
          rule={`${CERTIFICATES_DATA.length} OFFICIAL MERITS • ICDTE 2026 JAPAN HONOREE`}
          title="ACCREDITATIONS &"
          highlight="BADGES"
          subtitle="VERIFIED INDUSTRY CREDENTIALS FROM AWS, IBM, PMI, CISCO & CANVA"
        />

        {/* Category Filter Pills & Nav Arrows */}
        <div className="cert-filter-and-controls">
          <ScrollableTabStrip
            items={CATEGORIES}
            activeKey={activeCategory}
            ariaLabel="certificate category filters"
            listClassName="cert-category-filters"
            renderTab={(cat, _, revealChild) => (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat}
                className={`cert-filter-pill ${activeCategory === cat ? 'active' : ''}`}
                onClick={(e) => {
                  handleCategoryChange(cat);
                  revealChild(e.currentTarget);
                }}
              >
                <span className="filter-pill-text">{cat}</span>
                <span className="filter-pill-count">{CATEGORY_COUNTS[cat] || 0}</span>
              </button>
            )}
          />

          {!isSparse && (
            <TrackNavControls
              canScrollLeft={canScrollLeft}
              canScrollRight={canScrollRight}
              onPrev={() => {
                playComicPop();
                scrollBy(-380);
              }}
              onNext={() => {
                playComicPop();
                scrollBy(380);
              }}
              prevAriaLabel="Scroll credentials left"
              nextAriaLabel="Scroll credentials right"
              containerClassName="cert-nav-controls"
              buttonClassName="comic-arrow-btn"
            />
          )}
        </div>

        {/* Certificate Cards Runway (Expands gracefully when sparse; scrolls cleanly when full) */}
        <Reveal>
          <div
            className={`comic-certificates-horizontal-track ${isDragging ? 'is-dragging' : ''} ${
              canCenter || isSparse ? 'is-centered' : ''
            } ${isSparse ? 'is-sparse' : ''}`}
            ref={trackRef}
            onMouseDown={handleMouseDown}
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') scrollBy(-360);
              if (e.key === 'ArrowRight') scrollBy(360);
            }}
            aria-label="Horizontally scrollable certificates list"
          >
            {filteredCertificates.map((cert, idx) => (
              <CertificateCard
                key={`${activeCategory}-${cert.id}`}
                cert={cert}
                index={idx}
              />
            ))}

            {/* Roadmap In-Progress Slot at end of track */}
            <div
              className="comic-certificate-card-horizontal cert-card-in-progress comic-reflow-item"
              style={{ '--stagger-i': filteredCertificates.length }}
            >
              <div className="cert-in-progress-content">
                <div className="cert-plus-circle" aria-hidden="true">&#10133;</div>
                <span className="cert-in-progress-badge">BSIT SENIOR YEAR &bull; CIT-U</span>
                <h3 className="cert-in-progress-title">NEXT MERIT IN PROGRESS</h3>
                <p className="cert-in-progress-text">
                  Advancing cloud architecture, capstone delivery, and leadership credentials for 2026&ndash;2027:
                </p>
                <ul className="cert-roadmap-list">
                  {NEXT_MERIT_GOALS.map((goal) => (
                    <li key={goal}>{goal}</li>
                  ))}
                </ul>
                <div className="in-progress-status-strip">
                  <span className="comic-pill yellow">&#9733; EXPANDING TROPHY VAULT &#9733;</span>
                </div>
              </div>
              <div className="cert-paper-crease" />
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
};

export default React.memo(Certificates);

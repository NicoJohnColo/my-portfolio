import React, { useState, useCallback, useMemo } from 'react';
import './Certificate.css';
import CertificateCard from './CertificateCard';
import SectionHeader from '../../shared/components/SectionHeader';
import ScrollableTabStrip from '../../shared/components/ScrollableTabStrip';
import TrackNavControls from '../../shared/components/TrackNavControls';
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

const Certificates = () => {
  const [activeCategory, setActiveCategory] = useState('ALL');

  const filteredCertificates = useMemo(
    () =>
      activeCategory === 'ALL'
        ? CERTIFICATES_DATA
        : CERTIFICATES_DATA.filter((cert) => cert.category === activeCategory),
    [activeCategory]
  );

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
      {/* Background Dots */}
      <div className="comic-certificates-bg" aria-hidden="true">
        <div className="certificates-dots-screen" />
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
        </div>

        {/* Certificate Cards Horizontal Runway */}
        <div
          className={`comic-certificates-horizontal-track ${isDragging ? 'is-dragging' : ''} ${canCenter ? 'is-centered' : ''}`}
          ref={trackRef}
          onMouseDown={handleMouseDown}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') scrollBy(-360);
            if (e.key === 'ArrowRight') scrollBy(360);
          }}
          aria-label="Horizontally scrollable certificates list"
        >
          {filteredCertificates.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} />
          ))}

          {/* In-Progress Template Slot at end of track */}
          <div className="comic-certificate-card-horizontal cert-card-in-progress">
            <div className="cert-in-progress-content">
              <div className="cert-plus-circle">&#10133;</div>
              <span className="cert-in-progress-badge">BSIT SENIOR YEAR &bull; CIT-U</span>
              <h3 className="cert-in-progress-title">NEXT MERIT IN PROGRESS</h3>
              <p className="cert-in-progress-text">
                Continuous education, 4th Year BSIT Senior Capstone &amp; advanced cloud / project management accreditations currently underway.
              </p>
              <div className="in-progress-status-strip">
                <span className="comic-pill yellow">&#9733; EXPANDING TROPHY VAULT &#9733;</span>
              </div>
            </div>
            <div className="cert-paper-crease" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(Certificates);

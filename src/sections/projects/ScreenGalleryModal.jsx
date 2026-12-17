import React, { useState, useEffect, useCallback } from 'react';
import ScrollableTabStrip from '../../shared/components/ScrollableTabStrip';
import { MediaModalShell } from '../../shared/components/ComicModal';
import { playPageTurn, playComicPop } from '../../shared/utils/comicSfx';

const ScreenGalleryModal = ({ project, initialIndex = 0, onClose }) => {
  const screens = project?.screens || [];
  const [activeScreenIdx, setActiveScreenIdx] = useState(initialIndex);
  const [activeDrawer, setActiveDrawer] = useState(null); // null | 'ux' | 'specs'

  const currentScreen = screens[activeScreenIdx] || screens[0];

  const handlePrev = useCallback(() => {
    setActiveScreenIdx((idx) => {
      if (idx > 0) playPageTurn();
      return idx > 0 ? idx - 1 : idx;
    });
  }, []);

  const handleNext = useCallback(() => {
    setActiveScreenIdx((idx) => {
      if (idx < screens.length - 1) playPageTurn();
      return idx < screens.length - 1 ? idx + 1 : idx;
    });
  }, [screens.length]);

  useEffect(() => {
    const safeIdx = Math.min(Math.max(initialIndex || 0, 0), Math.max(screens.length - 1, 0));
    setActiveScreenIdx(safeIdx);
    setActiveDrawer(null);
  }, [project, initialIndex, screens.length]);

  if (!project || !currentScreen) return null;

  const toggleDrawer = (drawerKey) => {
    playComicPop();
    setActiveDrawer((prev) => (prev === drawerKey ? null : drawerKey));
  };

  return (
    <MediaModalShell
      titleId="screen-gallery-title"
      heading={<>{project.galleryHeading || `${project.title} — UI/UX Redesign Screens`}</>}
      closeLabel="Close screen gallery modal"
      stageClassName="gallery-stage"
      onClose={onClose}
      onPrev={handlePrev}
      onNext={handleNext}
      headerActions={
        <>
          {project.caseStudy && (
            <button
              type="button"
              className={`pdf-link-btn ${activeDrawer === 'ux' ? 'is-active' : ''}`}
              onClick={() => toggleDrawer('ux')}
              aria-expanded={activeDrawer === 'ux'}
            >
              {activeDrawer === 'ux' ? 'HIDE UX NOTES' : 'UX CASE STUDY'}
            </button>
          )}
          {project.designSpecs && (
            <button
              type="button"
              className={`pdf-link-btn ${activeDrawer === 'specs' ? 'is-active' : ''}`}
              onClick={() => toggleDrawer('specs')}
              aria-expanded={activeDrawer === 'specs'}
            >
              {activeDrawer === 'specs' ? 'HIDE SPECS' : 'DESIGN SPECS'}
            </button>
          )}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pdf-link-btn"
            >
              LIVE &#8599;
            </a>
          )}
          {project.figmaUrl && (
            <a
              href={project.figmaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pdf-link-btn"
            >
              FIGMA &#8599;
            </a>
          )}
          {project.codeUrl && (
            <a
              href={project.codeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pdf-link-btn"
            >
              CODE &#8599;
            </a>
          )}
        </>
      }
      tabsBar={
        <>
          <div className="gallery-tabs-bar">
            <ScrollableTabStrip
              items={screens}
              activeKey={activeScreenIdx}
              ariaLabel="UI screens"
              listClassName="pdf-tabs gallery-tabs-strip"
              shellClassName="dark"
              renderTab={(scr, idx, revealChild) => (
                <button
                  key={scr.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeScreenIdx}
                  className={`pdf-tab-btn ${idx === activeScreenIdx ? 'active' : ''}`}
                  onClick={(e) => {
                    if (idx !== activeScreenIdx) playPageTurn();
                    setActiveScreenIdx(idx);
                    revealChild(e.currentTarget);
                  }}
                >
                  {scr.label}
                </button>
              )}
            />
          </div>

          {activeDrawer === 'ux' && project.caseStudy && (
            <div className="gallery-case-study-drawer" role="region" aria-label="UI/UX Case Study Notes">
              <div className="case-study-grid">
                <div className="case-study-step">
                  <span className="case-study-label">PROBLEM</span>
                  <p>{project.caseStudy.challenge}</p>
                </div>
                <div className="case-study-step">
                  <span className="case-study-label">UX FIX</span>
                  <p>{project.caseStudy.solution}</p>
                </div>
                <div className="case-study-step">
                  <span className="case-study-label">OUTCOME</span>
                  <p>{project.caseStudy.outcome}</p>
                </div>
              </div>
            </div>
          )}

          {activeDrawer === 'specs' && project.designSpecs && (
            <div className="gallery-case-study-drawer" role="region" aria-label="UI Design Specs">
              <div className="case-study-grid">
                <div className="case-study-step">
                  <span className="case-study-label">COLOR SYSTEM</span>
                  <div className="design-spec-swatches">
                    {project.designSpecs.palette.map((sw) => (
                      <span key={sw.hex} className="design-swatch-chip">
                        <i className="design-swatch-dot" style={{ backgroundColor: sw.hex }} />
                        {sw.name} ({sw.hex})
                      </span>
                    ))}
                  </div>
                </div>
                <div className="case-study-step">
                  <span className="case-study-label">TYPOGRAPHY</span>
                  <p>{project.designSpecs.typography}</p>
                </div>
                <div className="case-study-step">
                  <span className="case-study-label">LAYOUT &amp; TOKENS</span>
                  <p>{project.designSpecs.system}</p>
                </div>
              </div>
            </div>
          )}
        </>
      }
      footer={
        <>
          <button
            type="button"
            className="pdf-step-btn"
            onClick={handlePrev}
            disabled={activeScreenIdx <= 0}
            aria-label="Previous screen"
          >
            &lsaquo; Prev
          </button>

          <span className="pdf-page-counter">
            Screen {activeScreenIdx + 1} / {screens.length}
          </span>

          <button
            type="button"
            className="pdf-step-btn primary"
            onClick={handleNext}
            disabled={activeScreenIdx >= screens.length - 1}
            aria-label="Next screen"
          >
            Next &rsaquo;
          </button>
        </>
      }
    >
      <img
        src={currentScreen.src}
        alt={`${project.title} — ${currentScreen.label}`}
        className="gallery-screen-img"
        decoding="async"
      />
      {currentScreen.caption && (
        <p className="gallery-screen-caption">{currentScreen.caption}</p>
      )}
      {currentScreen.uxNote && (
        <p className="gallery-ux-note">
          <strong>UX DECISION:</strong> {currentScreen.uxNote}
        </p>
      )}
    </MediaModalShell>
  );
};

export default React.memo(ScreenGalleryModal);

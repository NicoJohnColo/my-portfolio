import React, { useState, useEffect, useCallback } from 'react';

const ScreenGalleryModal = ({ project, onClose }) => {
  const screens = project?.screens || [];
  const [activeScreenIdx, setActiveScreenIdx] = useState(0);

  const currentScreen = screens[activeScreenIdx] || screens[0];

  const handlePrev = useCallback(() => {
    setActiveScreenIdx((idx) => (idx > 0 ? idx - 1 : idx));
  }, []);

  const handleNext = useCallback(() => {
    setActiveScreenIdx((idx) => (idx < screens.length - 1 ? idx + 1 : idx));
  }, [screens.length]);

  useEffect(() => {
    setActiveScreenIdx(0);
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose, handleNext, handlePrev]);

  if (!project || !currentScreen) return null;

  return (
    <div
      className="comic-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="screen-gallery-title"
    >
      <div className="comic-modal-card pdf-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="pdf-modal-header">
          <div className="pdf-header-left">
            <span id="screen-gallery-title" className="pdf-modal-heading">
              {project.title} &mdash; UI/UX Redesign Screens
            </span>
          </div>

          <div className="pdf-header-actions">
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
            <button
              type="button"
              className="comic-modal-close"
              onClick={onClose}
              aria-label="Close screen gallery modal"
            >
              &#10005;
            </button>
          </div>
        </div>

        <div className="gallery-tabs-bar">
          <div className="pdf-tabs gallery-tabs-strip" role="tablist" aria-label="UI screens">
            {screens.map((scr, idx) => (
              <button
                key={scr.id}
                type="button"
                role="tab"
                aria-selected={idx === activeScreenIdx}
                className={`pdf-tab-btn ${idx === activeScreenIdx ? 'active' : ''}`}
                onClick={() => setActiveScreenIdx(idx)}
              >
                {scr.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pdf-stage gallery-stage">
          <img
            src={currentScreen.src}
            alt={`${project.title} — ${currentScreen.label}`}
            className="gallery-screen-img"
          />
          {currentScreen.caption && (
            <p className="gallery-screen-caption">{currentScreen.caption}</p>
          )}
        </div>

        <div className="pdf-modal-footer">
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
        </div>
      </div>
    </div>
  );
};

export default ScreenGalleryModal;

import React from 'react';
import useEscapeKey from '../hooks/useEscapeKey';

/**
 * Accessible dialog shell with overlay click-to-close and Escape / Arrow key support.
 */
const ComicModal = ({
  onClose,
  titleId,
  cardClassName = '',
  onPrev,
  onNext,
  children
}) => {
  useEscapeKey(true, onClose, { onPrev, onNext });

  return (
    <div
      className="comic-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
    >
      <div
        className={`comic-modal-card ${cardClassName}`.trim()}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </div>
  );
};

/**
 * Reusable dark media modal chrome shared across PDF, Screen Gallery, and Video demos.
 */
export const MediaModalShell = ({
  titleId,
  heading,
  headerLeftExtra,
  headerActions,
  tabsBar,
  stageRef,
  stageClassName = '',
  children,
  footer,
  onClose,
  closeLabel = 'Close modal',
  onPrev,
  onNext
}) => (
  <ComicModal
    onClose={onClose}
    titleId={titleId}
    cardClassName="pdf-modal-card"
    onPrev={onPrev}
    onNext={onNext}
  >
    <div className="pdf-modal-header">
      <div className="pdf-header-left">
        <span id={titleId} className="pdf-modal-heading">
          {heading}
        </span>
        {headerLeftExtra}
      </div>

      <div className="pdf-header-actions">
        {headerActions}
        <button
          type="button"
          className="comic-modal-close"
          onClick={onClose}
          aria-label={closeLabel}
        >
          &#10005;
        </button>
      </div>
    </div>

    {tabsBar}

    <div className={`pdf-stage ${stageClassName}`.trim()} ref={stageRef}>
      {children}
    </div>

    {footer && <div className="pdf-modal-footer">{footer}</div>}
  </ComicModal>
);

export default React.memo(ComicModal);

import React from 'react';

const DEFAULT_CHAPTER_LABELS = {
  home: 'COVER',
  about: 'DOSSIER',
  projects: 'MISSIONS',
  github: 'CODE',
  certificates: 'TROPHIES',
  faq: 'MANUAL',
  contacts: 'SIGNAL'
};

/**
 * Floating Comic Issue Reader HUD showing current page number (e.g. PG 03/07),
 * interactive chapter pips, quick Prev/Next page-turn buttons, and keyboard hint.
 * Automatically clears away when modals, mobile drawer, or chat panel are open.
 */
const ComicIssueHud = ({
  sections,
  activeSection,
  onNavigate,
  isHidden = false
}) => {
  const currentIdx = Math.max(0, sections.indexOf(activeSection));
  const totalPages = sections.length;
  const pageNum = String(currentIdx + 1).padStart(2, '0');
  const totalNum = String(totalPages).padStart(2, '0');
  const currentLabel = DEFAULT_CHAPTER_LABELS[activeSection] || activeSection.toUpperCase();

  const atStart = currentIdx <= 0;
  const atEnd = currentIdx >= totalPages - 1;

  const goPrev = () => {
    if (!atStart) onNavigate(sections[currentIdx - 1]);
  };

  const goNext = () => {
    if (!atEnd) onNavigate(sections[currentIdx + 1]);
  };

  return (
    <aside
      className={`comic-issue-hud ${isHidden ? 'is-hidden' : ''}`}
      aria-label="Comic issue page navigator"
      aria-hidden={isHidden}
    >
      <button
        type="button"
        className="issue-hud-step-btn"
        onClick={goPrev}
        disabled={atStart}
        aria-label="Previous chapter"
        title="Previous chapter ([ or ArrowUp)"
      >
        <span aria-hidden="true">&#9664;</span>
      </button>

      <div className="issue-hud-status">
        <span className="issue-hud-issue-chip">ISSUE #01</span>
        <span className="issue-hud-counter">
          <span className="issue-hud-pg-prefix">PG </span>
          {pageNum}/{totalNum}
        </span>
        <span className="issue-hud-chapter-label">{currentLabel}</span>
      </div>

      <div className="issue-hud-pips" role="group" aria-label="Jump to chapter">
        {sections.map((secId, idx) => {
          const isCurrent = secId === activeSection;
          const label = DEFAULT_CHAPTER_LABELS[secId] || secId.toUpperCase();
          return (
            <button
              key={secId}
              type="button"
              className={`issue-hud-pip ${isCurrent ? 'is-current' : ''}`}
              onClick={() => onNavigate(secId)}
              aria-label={`Jump to page ${String(idx + 1).padStart(2, '0')}: ${label}`}
              aria-pressed={isCurrent}
              title={`PG 0${idx + 1}: ${label}`}
            />
          );
        })}
      </div>

      <span className="issue-hud-keys" aria-hidden="true" title="Use [ and ] keys to turn pages">
        [ / ]
      </span>

      <button
        type="button"
        className="issue-hud-step-btn"
        onClick={goNext}
        disabled={atEnd}
        aria-label="Next chapter"
        title="Next chapter (] or ArrowDown)"
      >
        <span aria-hidden="true">&#9654;</span>
      </button>
    </aside>
  );
};

export default React.memo(ComicIssueHud);

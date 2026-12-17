import React from 'react';
import { ChapterMiniEmblem } from './ChapterSceneArtwork';

/**
 * Signature comic chapter transition gutter separating major portfolio issues,
 * paired with a bespoke miniature illustration for the incoming chapter.
 */
const SectionDivider = ({ chapter, label }) => (
  <div className="comic-chapter-divider" aria-hidden="true">
    {label && (
      <span className="comic-divider-pill">
        <ChapterMiniEmblem chapter={chapter} />
        <span>{label}</span>
      </span>
    )}
  </div>
);

export default React.memo(SectionDivider);

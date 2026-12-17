import React from 'react';

/**
 * Miniature comic chapter emblem embedded inside SectionDivider pills.
 */
export const ChapterMiniEmblem = ({ chapter }) => {
  switch (chapter) {
    case 'about':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <polygon points="9,1 3,9 8,9 7,15 13,7 8,7" fill="currentColor" stroke="#111111" strokeWidth="1" strokeLinejoin="round" />
        </svg>
      );
    case 'projects':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <rect x="2" y="2.5" width="12" height="11" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <line x1="2" y1="6" x2="14" y2="6" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="5" cy="4.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case 'github':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="4.5" cy="3.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="11.5" cy="5.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="4.5" cy="12.5" r="2" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 5.5 V10.5 M4.5 8 C7 8 11.5 8 11.5 7.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
    case 'certificates':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 5 H14 M3.5 5 V14 M12.5 5 V14 M3.5 8 H12.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'faq':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M2 3 H7.5 V13 H2 Z M8.5 3 H14 V13 H8.5 Z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'contacts':
      return (
        <svg className="comic-divider-emblem" viewBox="0 0 16 16" aria-hidden="true">
          <circle cx="4" cy="12" r="1.8" fill="currentColor" />
          <path d="M4 8 A4 4 0 0 1 8 12 M4 4 A8 8 0 0 1 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    default:
      return <span className="comic-divider-dot" aria-hidden="true" />;
  }
};

/**
 * Editorial SVG corner/gutter comic scene synced cleanly to Day Paper & Night Variant tokens.
 */
export const ChapterBackdropScene = ({ chapter }) => {
  if (chapter === 'about') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        <svg className="chapter-scene-svg corner-tr" viewBox="0 0 220 220">
          <circle cx="150" cy="70" r="56" fill="none" strokeWidth="2" strokeDasharray="8 6" className="cb-stroke-ink" />
          <circle cx="150" cy="70" r="36" fill="none" strokeWidth="1.6" className="cb-stroke-cyan" />
          <path d="M150 6 V134 M86 70 H214" strokeWidth="1.5" className="cb-stroke-ink" />
          <polygon points="150,24 157,62 194,70 157,78 150,116 143,78 106,70 143,62" className="cb-fill-yellow cb-stroke-ink" strokeWidth="1.5" />
        </svg>
      </div>
    );
  }

  if (chapter === 'projects') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        <svg className="chapter-scene-svg corner-tr" viewBox="0 0 240 180">
          <rect x="64" y="18" width="156" height="108" rx="6" fill="none" strokeWidth="2" className="cb-stroke-ink" />
          <line x1="64" y1="42" x2="220" y2="42" strokeWidth="2" className="cb-stroke-ink" />
          <rect x="78" y="54" width="58" height="56" rx="3" className="cb-fill-cyan cb-stroke-ink" strokeWidth="1.5" />
          <line x1="146" y1="62" x2="206" y2="62" strokeWidth="2.5" className="cb-stroke-pink" />
          <line x1="146" y1="78" x2="196" y2="78" strokeWidth="2" className="cb-stroke-ink" />
          <line x1="146" y1="94" x2="184" y2="94" strokeWidth="2" className="cb-stroke-ink" />
        </svg>
      </div>
    );
  }

  if (chapter === 'github') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        <svg className="chapter-scene-svg corner-bl" viewBox="0 0 220 200">
          <path d="M26 20 V172 M26 68 C78 68 78 112 132 112 H178 M26 122 C66 122 86 154 148 154" fill="none" strokeWidth="2.5" className="cb-stroke-cyan" strokeLinecap="round" />
          <circle cx="26" cy="40" r="7" className="cb-fill-yellow cb-stroke-ink" strokeWidth="2" />
          <circle cx="26" cy="96" r="7" className="cb-fill-pink cb-stroke-ink" strokeWidth="2" />
          <circle cx="132" cy="112" r="7" className="cb-fill-green cb-stroke-ink" strokeWidth="2" />
          <circle cx="148" cy="154" r="7" className="cb-fill-cyan cb-stroke-ink" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (chapter === 'certificates') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        {/* Okayama Japan ICDTE '26 Torii Gate & Award Horizon Vignette */}
        <svg className="chapter-scene-svg corner-tr" viewBox="0 0 240 190">
          <circle cx="164" cy="64" r="38" className="cb-fill-pink" />
          <path d="M40 164 L108 108 L152 142 L226 88 L240 164 Z" className="cb-fill-cyan cb-stroke-ink" strokeWidth="1.8" />
          <path d="M114 54 Q164 40 214 54" fill="none" strokeWidth="6" className="cb-stroke-ink" strokeLinecap="round" />
          <line x1="126" y1="68" x2="202" y2="68" strokeWidth="3.5" className="cb-stroke-ink" />
          <line x1="138" y1="54" x2="138" y2="148" strokeWidth="4" className="cb-stroke-ink" />
          <line x1="190" y1="54" x2="190" y2="148" strokeWidth="4" className="cb-stroke-ink" />
        </svg>
      </div>
    );
  }

  if (chapter === 'faq') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        <svg className="chapter-scene-svg corner-bl" viewBox="0 0 220 190">
          <path d="M22 44 H146 A12 12 0 0 1 158 56 V118 A12 12 0 0 1 146 130 H64 L36 154 L42 130 H22 A12 12 0 0 1 10 118 V56 A12 12 0 0 1 22 44 Z" className="cb-fill-yellow cb-stroke-ink" strokeWidth="2.2" />
          <path d="M76 74 C76 62 104 62 104 76 C104 86 90 88 90 98" fill="none" strokeWidth="4" className="cb-stroke-ink" strokeLinecap="round" />
          <circle cx="90" cy="112" r="3" className="cb-fill-pink" />
        </svg>
      </div>
    );
  }

  if (chapter === 'contacts') {
    return (
      <div className={`chapter-backdrop-scene scene-${chapter}`} aria-hidden="true">
        <svg className="chapter-scene-svg corner-tr" viewBox="0 0 220 220">
          <circle cx="176" cy="48" r="8" className="cb-fill-pink cb-stroke-ink" strokeWidth="2" />
          <path d="M138 48 A38 38 0 0 0 176 86" fill="none" strokeWidth="2.4" className="cb-stroke-cyan" strokeLinecap="round" />
          <path d="M110 48 A66 66 0 0 0 176 114" fill="none" strokeWidth="2" className="cb-stroke-ink" strokeDasharray="6 5" strokeLinecap="round" />
          <path d="M82 48 A94 94 0 0 0 176 142" fill="none" strokeWidth="1.8" className="cb-stroke-pink" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return null;
};

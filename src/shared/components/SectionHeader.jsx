import React from 'react';

/**
 * Reusable comic-chapter header with issue pill badge, chromatic gradient headline word,
 * uppercase subtitle, and an optional slot for filter bars or controls.
 */
const SectionHeader = ({ issue, rule, title, highlight, subtitle, children }) => (
  <header className="comic-section-header">
    <div className="comic-header-badge">
      <span className="badge-issue">{issue}</span>
      <span className="badge-rule">{rule}</span>
    </div>

    <h2 className="comic-section-title">
      {title} <span className="title-highlight title-gradient-word">{highlight}</span>
    </h2>

    <p className="comic-section-subtitle">{subtitle}</p>

    {children}
  </header>
);

export default React.memo(SectionHeader);

import React from 'react';

/**
 * Reusable comic-chapter header with issue pill badge, highlighted headline,
 * uppercase subtitle, and an optional slot for filter bars or controls.
 */
const SectionHeader = ({ issue, rule, title, highlight, subtitle, children }) => (
  <div className="comic-section-header">
    <div className="comic-header-badge">
      <span className="badge-issue">{issue}</span>
      <span className="badge-rule">{rule}</span>
    </div>

    <h2 className="comic-section-title">
      {title} <span className="title-highlight">{highlight}</span>
    </h2>

    <p className="comic-section-subtitle">{subtitle}</p>

    {children}
  </div>
);

export default React.memo(SectionHeader);

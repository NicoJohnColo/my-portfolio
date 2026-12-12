import React from 'react';

/**
 * Renders either an in-page navigation button or an external/resource anchor link
 * from `{ label, type: 'nav' | 'link', target }`.
 */
const ActionLink = ({ action, className, onNavigate, suffix = '' }) => {
  if (action.type === 'nav') {
    return (
      <button
        type="button"
        className={className}
        onClick={() => onNavigate && onNavigate(action.target)}
      >
        {action.label}{suffix}
      </button>
    );
  }

  const openInNewTab = /^https?:/.test(action.target) || action.target.endsWith('.pdf');
  return (
    <a
      className={className}
      href={action.target}
      target={openInNewTab ? '_blank' : undefined}
      rel="noopener noreferrer"
    >
      {action.label}{suffix}
    </a>
  );
};

export default React.memo(ActionLink);

import React from 'react';
import { ROLE_LENSES } from '../../data/roleLenses';

/**
 * Shared compact pill selector allowing reviewers to tailor Hero focus
 * and Project priority to UI/UX, Agile PM, or Full-Stack roles.
 */
const RoleLensBar = ({
  activeRole = 'all',
  onSelectRole,
  label = 'HIRING LENS:',
  className = ''
}) => {
  if (!onSelectRole) return null;

  return (
    <div className={`role-lens-bar ${className}`.trim()} role="group" aria-label="Tailor portfolio by role">
      <span className="role-lens-label">{label}</span>
      <div className="role-lens-pills">
        {ROLE_LENSES.map((lens) => {
          const active = lens.id === activeRole;
          return (
            <button
              key={lens.id}
              type="button"
              aria-pressed={active}
              className={`role-lens-pill ${active ? 'is-active' : ''}`}
              onClick={() => onSelectRole(lens.id)}
            >
              {lens.shortLabel}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default React.memo(RoleLensBar);

import React from 'react';

const VARIANT_CLASS_MAP = {
  primary: 'btn-primary-explode',
  secondary: 'btn-secondary-speech',
  accent: 'btn-accent-pink'
};

/**
 * Reusable pressable comic button/link primitive with optional hover SFX/burst caption.
 */
const ComicButton = ({
  as = 'button',
  variant = 'primary',
  burst,
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  const variantClass = VARIANT_CLASS_MAP[variant] || VARIANT_CLASS_MAP.primary;
  const classes = [
    'comic-btn',
    variantClass,
    burst ? 'has-burst-trigger' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  if (as === 'a') {
    return (
      <a className={classes} {...rest}>
        {burst && (
          <span className="comic-burst-tag" aria-hidden="true">
            {burst}
          </span>
        )}
        {children}
      </a>
    );
  }

  return (
    <button type={type} className={classes} {...rest}>
      {burst && (
        <span className="comic-burst-tag" aria-hidden="true">
          {burst}
        </span>
      )}
      {children}
    </button>
  );
};

export default React.memo(ComicButton);

import React from 'react';

/**
 * Reusable comic label/badge primitive with semantic tone variants.
 */
const ComicBadge = ({
  as: Component = 'span',
  tone = 'neutral',
  className = '',
  children,
  ...rest
}) => (
  <Component className={`comic-badge comic-badge--${tone} ${className}`.trim()} {...rest}>
    {children}
  </Component>
);

export default React.memo(ComicBadge);

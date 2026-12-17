import React from 'react';
import useCardSpotlight from '../hooks/useCardSpotlight';

/**
 * Reusable comic panel primitive supporting pointer spotlight lighting
 * and animated chromatic border frames.
 */
const ComicPanel = ({
  as: Component = 'div',
  spotlight = true,
  gradientBorder = false,
  className = '',
  children,
  ...rest
}) => {
  const { ref, spotlightProps } = useCardSpotlight(spotlight);

  const classes = [
    'comic-panel',
    spotlight ? 'has-spotlight' : '',
    gradientBorder ? 'gradient-border-card' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <Component ref={ref} className={classes} {...spotlightProps} {...rest}>
      {children}
    </Component>
  );
};

export default React.memo(ComicPanel);

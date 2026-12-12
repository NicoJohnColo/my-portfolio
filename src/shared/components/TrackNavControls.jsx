import React from 'react';

/**
 * Reusable Prev / Next stepper button cluster for horizontal card runways.
 */
const TrackNavControls = ({
  canScrollLeft,
  canScrollRight,
  onPrev,
  onNext,
  prevAriaLabel,
  nextAriaLabel,
  containerClassName,
  buttonClassName
}) => (
  <div className={containerClassName}>
    <button
      type="button"
      className={`${buttonClassName} ${!canScrollLeft ? 'disabled' : ''}`}
      onClick={onPrev}
      disabled={!canScrollLeft}
      aria-label={prevAriaLabel}
    >
      <span>&#9664; PREV</span>
    </button>
    <button
      type="button"
      className={`${buttonClassName} ${!canScrollRight ? 'disabled' : ''}`}
      onClick={onNext}
      disabled={!canScrollRight}
      aria-label={nextAriaLabel}
    >
      <span>NEXT &#9654;</span>
    </button>
  </div>
);

export default React.memo(TrackNavControls);

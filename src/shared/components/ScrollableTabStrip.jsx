import React, { useEffect } from 'react';
import useHorizontalScroll from '../hooks/useHorizontalScroll';

/**
 * Reusable accessible horizontal tab strip supporting touch swipe,
 * mouse click-and-drag (including across tab buttons), visible slim scrollbars,
 * keyboard Left/Right navigation, and step chevrons whenever tabs overflow.
 */
const ScrollableTabStrip = ({
  items,
  renderTab,
  activeKey,
  ariaLabel,
  listClassName = '',
  shellClassName = '',
  stepAmount = 180
}) => {
  const {
    trackRef,
    canScrollLeft,
    canScrollRight,
    isScrollable,
    isDragging,
    handleMouseDown,
    handleClickCapture,
    scrollBy,
    revealChild,
    updateScrollState
  } = useHorizontalScroll(items.length);

  useEffect(() => {
    updateScrollState();
  }, [activeKey, updateScrollState]);

  const handleKeyDown = (e) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    const tabs = trackRef.current ? Array.from(trackRef.current.querySelectorAll('[role="tab"]')) : [];
    const currentIdx = tabs.indexOf(document.activeElement);
    if (currentIdx === -1) return;
    e.preventDefault();
    e.stopPropagation();
    const nextIdx =
      e.key === 'ArrowRight'
        ? Math.min(tabs.length - 1, currentIdx + 1)
        : Math.max(0, currentIdx - 1);
    const target = tabs[nextIdx];
    if (target) {
      target.focus();
      revealChild(target);
    }
  };

  return (
    <div className={`tab-scroll-shell ${isScrollable ? 'is-scrollable' : ''} ${shellClassName}`.trim()}>
      {isScrollable && (
        <button
          type="button"
          className="tab-scroll-chevron left"
          onClick={() => scrollBy(-stepAmount)}
          disabled={!canScrollLeft}
          aria-label={`Scroll ${ariaLabel || 'tabs'} left`}
        >
          &#8249;
        </button>
      )}

      <div
        ref={trackRef}
        className={`${listClassName} tab-scroll-track ${isDragging ? 'is-dragging' : ''}`.trim()}
        role="tablist"
        aria-label={ariaLabel}
        onMouseDown={handleMouseDown}
        onClickCapture={handleClickCapture}
        onKeyDown={handleKeyDown}
        onFocus={(e) => revealChild(e.target)}
      >
        {items.map((item, idx) => renderTab(item, idx, revealChild))}
      </div>

      {isScrollable && (
        <button
          type="button"
          className="tab-scroll-chevron right"
          onClick={() => scrollBy(stepAmount)}
          disabled={!canScrollRight}
          aria-label={`Scroll ${ariaLabel || 'tabs'} right`}
        >
          &#8250;
        </button>
      )}
    </div>
  );
};

export default ScrollableTabStrip;

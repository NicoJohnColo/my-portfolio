import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Shared horizontal scroll controller supporting touch swipe,
 * mouse click-and-drag (attaching window listeners only while dragging),
 * keyboard arrow stepping, and overflow state measurement.
 */
export default function useHorizontalScroll(syncKey, options = {}) {
  const {
    threshold = 4,
    dragSpeed = 1.25,
    ignoreInteractive = false
  } = options;

  const trackRef = useRef(null);
  const cleanupDragRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [canCenter, setCanCenter] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStateRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    scrollLeft: 0
  });

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const style =
      typeof window !== 'undefined' && typeof window.getComputedStyle === 'function'
        ? window.getComputedStyle(track)
        : null;
    if (style && style.overflowX === 'visible') {
      setCanScrollLeft(false);
      setCanScrollRight(false);
      setCanCenter(true);
      return;
    }
    const { scrollLeft, scrollWidth, clientWidth } = track;
    const maxScroll = scrollWidth - clientWidth;
    setCanScrollLeft(scrollLeft > threshold);
    setCanScrollRight(maxScroll > threshold && scrollLeft < maxScroll - threshold);
    setCanCenter(maxScroll <= 8);
  }, [threshold]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    updateScrollState();
    const rafId =
      typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function'
        ? window.requestAnimationFrame(updateScrollState)
        : null;

    track.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);

    let observer = null;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(updateScrollState);
      observer.observe(track);
    }

    return () => {
      if (rafId !== null && typeof window.cancelAnimationFrame === 'function') {
        window.cancelAnimationFrame(rafId);
      }
      track.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
      if (observer) observer.disconnect();
    };
  }, [updateScrollState, syncKey]);

  useEffect(() => () => {
    if (cleanupDragRef.current) cleanupDragRef.current();
  }, []);

  const handleMouseDown = useCallback(
    (e) => {
      const track = trackRef.current;
      if (e.button !== 0 || !track) return;
      if (ignoreInteractive && e.target.closest('a, button')) return;

      const style =
        typeof window !== 'undefined' && typeof window.getComputedStyle === 'function'
          ? window.getComputedStyle(track)
          : null;
      if ((style && style.overflowX === 'visible') || track.scrollWidth - track.clientWidth <= threshold) {
        return;
      }

      if (cleanupDragRef.current) cleanupDragRef.current();

      dragStateRef.current = {
        active: true,
        moved: false,
        startX: e.pageX,
        scrollLeft: track.scrollLeft
      };

      const handleMouseMove = (moveEvent) => {
        if (!dragStateRef.current.active || !trackRef.current) return;
        const deltaX = moveEvent.pageX - dragStateRef.current.startX;
        if (Math.abs(deltaX) > 6) {
          dragStateRef.current.moved = true;
          setIsDragging(true);
        }
        if (dragStateRef.current.moved) {
          moveEvent.preventDefault();
          trackRef.current.scrollLeft = dragStateRef.current.scrollLeft - deltaX * dragSpeed;
        }
      };

      const stopDrag = () => {
        if (!dragStateRef.current.active) return;
        dragStateRef.current.active = false;
        setIsDragging(false);
        if (cleanupDragRef.current) {
          cleanupDragRef.current();
          cleanupDragRef.current = null;
        }
      };

      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', stopDrag);
      window.addEventListener('blur', stopDrag);

      cleanupDragRef.current = () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('mouseup', stopDrag);
        window.removeEventListener('blur', stopDrag);
      };
    },
    [dragSpeed, ignoreInteractive, threshold]
  );

  const handleClickCapture = useCallback((e) => {
    if (dragStateRef.current.moved) {
      e.preventDefault();
      e.stopPropagation();
      dragStateRef.current.moved = false;
    }
  }, []);

  const scrollBy = useCallback((offset) => {
    if (trackRef.current && typeof trackRef.current.scrollBy === 'function') {
      trackRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  }, []);

  const scrollReset = useCallback(() => {
    if (trackRef.current && typeof trackRef.current.scrollTo === 'function') {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, []);

  const revealChild = useCallback((el) => {
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    }
  }, []);

  const isScrollable = canScrollLeft || canScrollRight;

  return {
    trackRef,
    canScrollLeft,
    canScrollRight,
    canCenter,
    isScrollable,
    isDragging,
    handleMouseDown,
    handleClickCapture,
    scrollBy,
    scrollReset,
    revealChild,
    updateScrollState
  };
}

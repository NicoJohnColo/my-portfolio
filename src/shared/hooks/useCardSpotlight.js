import { useCallback, useEffect, useRef } from 'react';

/**
 * Throttles pointer coordinates with requestAnimationFrame to update `--spot-x`,
 * `--spot-y`, and `--spot-active` CSS variables directly on the card element.
 * Caches bounding rect on pointerenter and invalidates on scroll/resize to avoid
 * synchronous layout reflows during pointer movement.
 */
export default function useCardSpotlight(enabled = true) {
  const ref = useRef(null);
  const rafRef = useRef(null);
  const latestRef = useRef(null);
  const rectRef = useRef(null);
  const allowedRef = useRef(true);

  useEffect(() => {
    if (typeof window === 'undefined' || !enabled) {
      allowedRef.current = false;
      return undefined;
    }
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(pointer: coarse)').matches;
    allowedRef.current = !reduced && !coarse;

    const invalidateRect = () => {
      rectRef.current = null;
    };

    window.addEventListener('scroll', invalidateRect, { passive: true });
    window.addEventListener('resize', invalidateRect, { passive: true });

    return () => {
      window.removeEventListener('scroll', invalidateRect);
      window.removeEventListener('resize', invalidateRect);
      if (rafRef.current !== null && typeof window !== 'undefined') {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, [enabled]);

  const onPointerEnter = useCallback(() => {
    if (!allowedRef.current || !ref.current) return;
    rectRef.current = ref.current.getBoundingClientRect();
  }, []);

  const onPointerMove = useCallback((e) => {
    if (!allowedRef.current || !ref.current) return;
    latestRef.current = { x: e.clientX, y: e.clientY };
    if (rafRef.current !== null) return;

    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      const el = ref.current;
      const point = latestRef.current;
      if (!el || !point) return;
      const rect = rectRef.current || el.getBoundingClientRect();
      rectRef.current = rect;
      if (!rect.width || !rect.height) return;
      el.style.setProperty('--spot-x', `${(point.x - rect.left).toFixed(1)}px`);
      el.style.setProperty('--spot-y', `${(point.y - rect.top).toFixed(1)}px`);
      el.style.setProperty('--spot-active', '1');
    });
  }, []);

  const onPointerLeave = useCallback(() => {
    if (rafRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    rectRef.current = null;
    if (ref.current) {
      ref.current.style.setProperty('--spot-active', '0');
    }
  }, []);

  return {
    ref,
    spotlightProps: enabled
      ? {
          onPointerEnter,
          onPointerMove,
          onPointerLeave
        }
      : {}
  };
}

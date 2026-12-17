import { useState, useEffect, useCallback, useRef } from 'react';

const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

/**
 * Coordinates portfolio scroll progress, condensed navbar state, active section detection,
 * snappy programmatic scrolling (locking active tab mid-flight to prevent nav jitter),
 * directional scroll fade-in / fade-out transitions, direct GPU parallax transforms
 * (avoiding :root style invalidations), keyboard navigation, and hash routing.
 */
export default function usePortfolioScroll(sections) {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [isCondensed, setIsCondensed] = useState(false);
  const [sectionVisibility, setSectionVisibility] = useState(() =>
    sections.reduce((acc, id, idx) => {
      acc[id] = idx === 0 ? 'in-view' : 'below';
      return acc;
    }, {})
  );

  const progressBarRef = useRef(null);
  const navbarRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTargetRef = useRef(null);
  const scrollAnimRafRef = useRef(null);
  const scrollMeasureRafRef = useRef(null);
  const sectionElsRef = useRef(null);
  const parallaxNodesRef = useRef(null);
  const lastParallaxPxRef = useRef(-1);
  const lastRatioRef = useRef(-1);

  const getSectionElements = useCallback(() => {
    if (
      !sectionElsRef.current ||
      sectionElsRef.current.length !== sections.length ||
      sectionElsRef.current.some((entry) => !entry.el || !entry.el.isConnected)
    ) {
      sectionElsRef.current = sections.map((id) => ({
        id,
        el: document.getElementById(id)
      }));
      parallaxNodesRef.current = Array.from(document.querySelectorAll('.has-halftone-parallax'));
    }
    return sectionElsRef.current;
  }, [sections]);

  const measureAndSync = useCallback(() => {
    if (typeof window === 'undefined') return;

    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1024;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight || 0;
    const trackLength = docHeight - vh;
    const ratio = trackLength > 0 ? Math.min(Math.max(scrollTop / trackLength, 0), 1) : 0;
    const roundedRatio = Math.round(ratio * 1000) / 1000;

    if (progressBarRef.current && lastRatioRef.current !== roundedRatio) {
      lastRatioRef.current = roundedRatio;
      progressBarRef.current.style.transform = `scaleX(${roundedRatio})`;
      progressBarRef.current.style.opacity = roundedRatio > 0 ? '1' : '0';
    }

    const nextCondensed = scrollTop > 24;
    setIsCondensed((prev) => (prev === nextCondensed ? prev : nextCondensed));

    const nextShowBackToTop = ratio * 100 > 8;
    setShowBackToTop((prev) => (prev === nextShowBackToTop ? prev : nextShowBackToTop));

    const sectionNodes = getSectionElements();
    const elements = sectionNodes.map(({ id, el }) => ({
      id,
      el,
      rect: el ? el.getBoundingClientRect() : null
    }));

    const navHeightPx = 56;
    const activeOffset = vw <= 960 ? 88 : 108;
    const scrollPosition = scrollTop + activeOffset;
    const hasOpenModal = Boolean(document.querySelector('.comic-modal-overlay'));

    // Smooth fade-out threshold near top navbar and bottom edge of viewport
    const exitTop = navHeightPx + Math.min(vh * 0.07, 48);
    const enterBottom = vh - Math.min(vh * 0.07, 48);

    // Update halftone parallax directly on visible nodes rather than mutating :root variables
    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reducedMotion && parallaxNodesRef.current?.length) {
      const parallaxPx = Math.round(Math.min(scrollTop * 0.04, 68));
      if (parallaxPx !== lastParallaxPxRef.current) {
        lastParallaxPxRef.current = parallaxPx;
        const transformVal = `translate3d(0, ${parallaxPx}px, 0)`;
        for (let i = 0; i < parallaxNodesRef.current.length; i += 1) {
          parallaxNodesRef.current[i].style.transform = transformVal;
        }
      }
    }

    // Hold target activeSection locked during programmatic scroll so sliding pill glides once cleanly;
    // ignore zero-height elements (e.g. non-layout JSDOM test environments) so manual stepping stays exact
    if (!isProgrammaticScrollRef.current) {
      for (let i = elements.length - 1; i >= 0; i -= 1) {
        const { id, rect } = elements[i];
        if (rect && rect.height > 0 && scrollPosition >= scrollTop + rect.top) {
          setActiveSection((prev) => (prev === id ? prev : id));
          break;
        }
      }
    }

    setSectionVisibility((prev) => {
      let changed = false;
      const next = { ...prev };

      for (let i = 0; i < elements.length; i += 1) {
        const { id, rect } = elements[i];
        if (!rect) continue;

        let state = 'in-view';
        const isLockedTarget =
          isProgrammaticScrollRef.current && programmaticTargetRef.current === id;
        if (rect.height > 0 && !isLockedTarget && !(hasOpenModal && id === 'projects')) {
          if (rect.bottom <= exitTop) state = 'above';
          else if (rect.top >= enterBottom) state = 'below';
        }

        if (prev[id] !== state) {
          next[id] = state;
          changed = true;
        }
      }

      return changed ? next : prev;
    });
  }, [getSectionElements]);

  const cancelScrollAnim = useCallback(() => {
    if (scrollAnimRafRef.current !== null && typeof window !== 'undefined') {
      window.cancelAnimationFrame(scrollAnimRafRef.current);
      scrollAnimRafRef.current = null;
    }
    isProgrammaticScrollRef.current = false;
    programmaticTargetRef.current = null;
  }, []);

  const smoothScrollTo = useCallback(
    (targetPosition, targetSectionId) => {
      if (typeof window === 'undefined') return;

      cancelScrollAnim();

      const destY = Math.max(0, Math.round(targetPosition));
      const startY = window.pageYOffset || document.documentElement.scrollTop || 0;
      const delta = destY - startY;

      const reducedMotion =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const maxScrollable =
        (document.documentElement.scrollHeight || 0) - (window.innerHeight || 0);

      // Instant jump for reduced-motion, negligible deltas, or non-layout JSDOM test environments
      if (reducedMotion || Math.abs(delta) < 4 || maxScrollable <= 0) {
        window.scrollTo(0, destY);
        measureAndSync();
        return;
      }

      isProgrammaticScrollRef.current = true;
      programmaticTargetRef.current = targetSectionId || null;

      // Snappy ~170ms-260ms ease-out chapter turn
      const duration = Math.min(260, Math.max(165, Math.round(Math.abs(delta) * 0.11)));
      const startTime =
        typeof performance !== 'undefined' && typeof performance.now === 'function'
          ? performance.now()
          : Date.now();

      const stopOnUserInput = () => {
        cancelScrollAnim();
        window.removeEventListener('wheel', stopOnUserInput);
        window.removeEventListener('touchstart', stopOnUserInput);
        measureAndSync();
      };

      window.addEventListener('wheel', stopOnUserInput, { passive: true, once: true });
      window.addEventListener('touchstart', stopOnUserInput, { passive: true, once: true });

      const step = (now) => {
        if (!isProgrammaticScrollRef.current) return;
        const currentNow =
          typeof now === 'number'
            ? now
            : typeof performance !== 'undefined' && typeof performance.now === 'function'
              ? performance.now()
              : Date.now();
        const elapsed = currentNow - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(progress);

        window.scrollTo(0, Math.round(startY + delta * eased));
        measureAndSync();

        if (progress < 1) {
          scrollAnimRafRef.current = window.requestAnimationFrame(step);
        } else {
          scrollAnimRafRef.current = null;
          isProgrammaticScrollRef.current = false;
          programmaticTargetRef.current = null;
          window.removeEventListener('wheel', stopOnUserInput);
          window.removeEventListener('touchstart', stopOnUserInput);
          window.scrollTo(0, destY);
          measureAndSync();
        }
      };

      scrollAnimRafRef.current = window.requestAnimationFrame(step);
    },
    [cancelScrollAnim, measureAndSync]
  );

  const scrollToSection = useCallback(
    (sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      setActiveSection(sectionId);
      setSectionVisibility((prev) =>
        prev[sectionId] === 'in-view' ? prev : { ...prev, [sectionId]: 'in-view' }
      );

      if (sectionId === sections[0]) {
        smoothScrollTo(0, sectionId);
      } else {
        const navOffset = 56;
        const rect = element.getBoundingClientRect();
        const targetPosition = Math.max(0, window.pageYOffset + rect.top - navOffset);
        smoothScrollTo(targetPosition, sectionId);
      }

      window.history.pushState(null, '', `#${sectionId}`);
    },
    [sections, smoothScrollTo]
  );

  useEffect(() => {
    const scheduleMeasure = () => {
      if (scrollMeasureRafRef.current !== null) return;
      scrollMeasureRafRef.current = window.requestAnimationFrame(() => {
        scrollMeasureRafRef.current = null;
        measureAndSync();
      });
    };

    window.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    measureAndSync();

    return () => {
      window.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      if (scrollMeasureRafRef.current !== null) {
        window.cancelAnimationFrame(scrollMeasureRafRef.current);
      }
      cancelScrollAnim();
    };
  }, [cancelScrollAnim, measureAndSync]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (document.querySelector('.comic-modal-overlay')) return;

      const currentIndex = sections.indexOf(activeSection);

      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ']') {
        e.preventDefault();
        if (currentIndex < sections.length - 1) scrollToSection(sections[currentIndex + 1]);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === '[') {
        e.preventDefault();
        if (currentIndex > 0) scrollToSection(sections[currentIndex - 1]);
      } else if (e.key === 'Home') {
        e.preventDefault();
        scrollToSection(sections[0]);
      } else if (e.key === 'End') {
        e.preventDefault();
        scrollToSection(sections[sections.length - 1]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, sections, scrollToSection]);

  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash || !sections.includes(hash)) return undefined;
    const t = setTimeout(() => scrollToSection(hash), 120);
    return () => clearTimeout(t);
  }, [sections, scrollToSection]);

  return {
    activeSection,
    showBackToTop,
    isCondensed,
    sectionVisibility,
    progressBarRef,
    navbarRef,
    scrollToSection
  };
}

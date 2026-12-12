import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * Coordinates portfolio scroll progress, active section detection,
 * directional section reveal states, keyboard navigation, and hash routing
 * inside a single requestAnimationFrame layout pass to avoid scroll jank.
 */
export default function usePortfolioScroll(sections) {
  const [activeSection, setActiveSection] = useState(sections[0]);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [sectionVisibility, setSectionVisibility] = useState(() =>
    sections.reduce((acc, id, idx) => {
      acc[id] = idx === 0 ? 'in-view' : 'below';
      return acc;
    }, {})
  );

  const progressBarRef = useRef(null);
  const navbarRef = useRef(null);
  const isProgrammaticScrollRef = useRef(false);
  const programmaticTimerRef = useRef(null);
  const scrollIdleTimerRef = useRef(null);
  const rafRef = useRef(null);

  const measureAndSync = useCallback(() => {
    if (typeof window === 'undefined') return;

    const vh = window.innerHeight || 800;
    const vw = window.innerWidth || 1024;
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
    const docHeight = document.documentElement.scrollHeight || 0;
    const trackLength = docHeight - vh;
    const ratio = trackLength > 0 ? Math.min(Math.max(scrollTop / trackLength, 0), 1) : 0;

    if (progressBarRef.current) {
      progressBarRef.current.style.transform = `scaleX(${ratio})`;
      progressBarRef.current.style.opacity = ratio > 0 ? '1' : '0';
    }

    const nextShowBackToTop = ratio * 100 > 10;
    setShowBackToTop((prev) => (prev === nextShowBackToTop ? prev : nextShowBackToTop));

    // Read all section bounds once before updating state
    const elements = sections.map((id) => ({
      id,
      rect: document.getElementById(id)?.getBoundingClientRect() || null
    }));

    const navOffset = vw <= 960 ? 56 : 60;
    const activeOffset = vw <= 960 ? 84 : 96;
    const scrollPosition = scrollTop + activeOffset;
    const exitTop = navOffset + vh * 0.12;
    const enterBottom = vh * 0.88;

    for (let i = elements.length - 1; i >= 0; i -= 1) {
      const { id, rect } = elements[i];
      if (rect && scrollPosition >= scrollTop + rect.top) {
        setActiveSection((prev) => (prev === id ? prev : id));
        break;
      }
    }

    setSectionVisibility((prev) => {
      let changed = false;
      const next = { ...prev };

      for (let i = 0; i < elements.length; i += 1) {
        const { id, rect } = elements[i];
        if (!rect) continue;

        let state = 'in-view';
        if (rect.height > 0) {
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
  }, [sections]);

  const smoothScrollTo = useCallback((targetPosition) => {
    isProgrammaticScrollRef.current = true;
    navbarRef.current?.classList.add('navbar-scrolling');
    window.scrollTo({
      top: Math.round(targetPosition),
      behavior: 'smooth'
    });
    clearTimeout(programmaticTimerRef.current);
    programmaticTimerRef.current = setTimeout(() => {
      isProgrammaticScrollRef.current = false;
      navbarRef.current?.classList.remove('navbar-scrolling');
    }, 700);
  }, []);

  const scrollToSection = useCallback(
    (sectionId) => {
      const element = document.getElementById(sectionId);
      if (!element) return;

      if (sectionId === sections[0]) {
        smoothScrollTo(0);
      } else {
        const navOffset = window.innerWidth <= 960 ? 56 : 60;
        const rect = element.getBoundingClientRect();
        const targetPosition = Math.max(0, window.pageYOffset + rect.top - navOffset);
        smoothScrollTo(targetPosition);
      }

      setActiveSection(sectionId);
      window.history.pushState(null, '', `#${sectionId}`);
    },
    [sections, smoothScrollTo]
  );

  useEffect(() => {
    const scheduleMeasure = () => {
      if (rafRef.current !== null) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        measureAndSync();
      });
    };

    const handleScroll = () => {
      scheduleMeasure();
      navbarRef.current?.classList.add('navbar-scrolling');
      clearTimeout(scrollIdleTimerRef.current);
      scrollIdleTimerRef.current = setTimeout(() => {
        if (!isProgrammaticScrollRef.current) {
          navbarRef.current?.classList.remove('navbar-scrolling');
        }
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });
    measureAndSync();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', scheduleMeasure);
      if (rafRef.current !== null) window.cancelAnimationFrame(rafRef.current);
      clearTimeout(scrollIdleTimerRef.current);
      clearTimeout(programmaticTimerRef.current);
    };
  }, [measureAndSync]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target && e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || e.target?.isContentEditable) {
        return;
      }
      if (isProgrammaticScrollRef.current) return;

      const currentIndex = sections.indexOf(activeSection);

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        if (currentIndex < sections.length - 1) scrollToSection(sections[currentIndex + 1]);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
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
    const t = setTimeout(() => scrollToSection(hash), 300);
    return () => clearTimeout(t);
  }, [sections, scrollToSection]);

  return {
    activeSection,
    showBackToTop,
    sectionVisibility,
    progressBarRef,
    navbarRef,
    scrollToSection
  };
}

import { useEffect } from 'react';

/**
 * Registers global keyboard listeners while active:
 * Escape always closes; optional onPrev/onNext handle Left/Right arrows.
 */
export default function useEscapeKey(active, onEscape, { onPrev, onNext } = {}) {
  useEffect(() => {
    if (!active) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onEscape();
      } else if (onNext && e.key === 'ArrowRight') {
        e.preventDefault();
        onNext();
      } else if (onPrev && e.key === 'ArrowLeft') {
        e.preventDefault();
        onPrev();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [active, onEscape, onPrev, onNext]);
}

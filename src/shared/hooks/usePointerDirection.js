import { useEffect, useState } from 'react';

const CENTER_DIR = [1, 1];
const OCTANT_COS = 0.3826834323650898; // cos(67.5deg) -> 8 equal 45deg sectors

/**
 * Maps window pointer movement around `targetRef` into discrete 3x3 sprite grid
 * coordinates `[col, row]` in {0, 1, 2} covering all 8 compass angles + center.
 * Respects `prefers-reduced-motion` and returns `[1, 1]` cleanly on blur/leave.
 */
export default function usePointerDirection(
  targetRef,
  { deadzone = 24, enabled = true } = {}
) {
  const [dir, setDir] = useState(CENTER_DIR);

  useEffect(() => {
    if (!enabled || typeof window === 'undefined') {
      setDir(CENTER_DIR);
      return undefined;
    }

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDir(CENTER_DIR);
      return undefined;
    }

    let rafId = null;
    let rafScheduled = false;
    let pendingPoint = null;

    const resolveDirection = () => {
      rafScheduled = false;
      rafId = null;
      const el = targetRef.current;
      if (!el || !pendingPoint) return;

      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      // Aim gaze reference near facial eye level (~42% down from top of bust)
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.42;
      const dx = pendingPoint.x - cx;
      const dy = pendingPoint.y - cy;
      const dist = Math.hypot(dx, dy);

      let nextCol = 1;
      let nextRow = 1;

      if (dist > deadzone) {
        const ux = dx / dist;
        const uy = dy / dist;
        nextCol = ux > OCTANT_COS ? 2 : ux < -OCTANT_COS ? 0 : 1;
        nextRow = uy > OCTANT_COS ? 2 : uy < -OCTANT_COS ? 0 : 1;
      }

      setDir((prev) => (prev[0] === nextCol && prev[1] === nextRow ? prev : [nextCol, nextRow]));
    };

    const handlePointerMove = (e) => {
      pendingPoint = { x: e.clientX, y: e.clientY };
      if (!rafScheduled) {
        rafScheduled = true;
        const id = window.requestAnimationFrame(resolveDirection);
        if (rafScheduled) rafId = id;
      }
    };

    const handleReset = () => {
      pendingPoint = null;
      rafScheduled = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      setDir(CENTER_DIR);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handleReset);
    window.addEventListener('blur', handleReset);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handleReset);
      window.removeEventListener('blur', handleReset);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [targetRef, deadzone, enabled]);

  return dir;
}

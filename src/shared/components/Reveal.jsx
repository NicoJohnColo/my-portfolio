import React, { useEffect, useRef, useState } from 'react';

const OBSERVER_POOL = new Map();
const REVEAL_CALLBACKS = new WeakMap();

/**
 * Lazily retrieves or creates a single shared IntersectionObserver per threshold/margin key,
 * preventing duplicate observer allocations across dozens of comic reveal containers.
 */
function observeSharedReveal(node, threshold, rootMargin, onReveal) {
  const key = `${threshold}|${rootMargin}`;
  let entry = OBSERVER_POOL.get(key);

  if (!entry) {
    const observer = new window.IntersectionObserver(
      (entries) => {
        for (let i = 0; i < entries.length; i += 1) {
          const item = entries[i];
          if (item.isIntersecting || item.boundingClientRect.top < window.innerHeight) {
            const cb = REVEAL_CALLBACKS.get(item.target);
            observer.unobserve(item.target);
            REVEAL_CALLBACKS.delete(item.target);
            if (cb) cb();
          }
        }
      },
      { threshold, rootMargin }
    );
    entry = { observer };
    OBSERVER_POOL.set(key, entry);
  }

  REVEAL_CALLBACKS.set(node, onReveal);
  entry.observer.observe(node);

  return () => {
    REVEAL_CALLBACKS.delete(node);
    entry.observer.unobserve(node);
  };
}

/**
 * Shared-observer comic panel-slam reveal wrapper.
 * Falls back immediately to visible when reduced motion is active or
 * IntersectionObserver is unsupported (e.g., SSR / unit test environments).
 */
const Reveal = ({
  as: Component = 'div',
  delay = 0,
  threshold = 0.08,
  className = '',
  children,
  ...rest
}) => {
  const ref = useRef(null);
  const [revealed, setRevealed] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (typeof window.IntersectionObserver !== 'function') return true;
    if (
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  useEffect(() => {
    if (revealed) return undefined;
    const node = ref.current;
    if (!node || typeof window.IntersectionObserver !== 'function') {
      setRevealed(true);
      return undefined;
    }

    return observeSharedReveal(node, threshold, '0px 0px 80px 0px', () => {
      setRevealed(true);
    });
  }, [revealed, threshold]);

  return (
    <Component
      ref={ref}
      className={`comic-reveal ${revealed ? 'is-revealed' : ''} ${className}`.trim()}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default React.memo(Reveal);

import React, { useEffect, useRef, useState } from 'react';
import usePointerDirection from '../../shared/hooks/usePointerDirection';
import './NicoAvatar.css';

const THINKING_SEQUENCE = [
  [0, 0],
  [1, 0],
  [2, 0],
  [1, 0]
];

/**
 * Interactive frame-by-frame directional Superhero Nico portrait driven by
 * the pre-aligned 3x3 sprite sheet (`/nico-hero-grid.png`).
 * Supports compact circular badge mode (`variant="badge"`) and full hero bust (`variant="hero"`).
 */
const NicoAvatar = ({
  size = 44,
  variant = 'badge',
  isThinking = false,
  isExcited = false,
  deadzone,
  className = '',
  alt = 'Nico John Colo - Superhero Developer Portrait',
  decorative = true
}) => {
  const stageRef = useRef(null);
  const [thinkStep, setThinkStep] = useState(0);

  const effectiveDeadzone = deadzone ?? (variant === 'hero' ? 46 : 18);
  const [cursorCol, cursorRow] = usePointerDirection(stageRef, {
    deadzone: effectiveDeadzone,
    enabled: !isThinking
  });

  useEffect(() => {
    if (!isThinking) {
      setThinkStep(0);
      return undefined;
    }
    const timer = setInterval(() => {
      setThinkStep((prev) => (prev + 1) % THINKING_SEQUENCE.length);
    }, 320);
    return () => clearInterval(timer);
  }, [isThinking]);

  const [col, row] = isThinking ? THINKING_SEQUENCE[thinkStep] : [cursorCol, cursorRow];
  const translateX = -(col * 100) / 3;
  const translateY = -(row * 100) / 3;

  const classes = [
    'nico-sprite-stage',
    `nico-sprite-${variant}`,
    isThinking ? 'is-thinking' : '',
    isExcited ? 'is-excited' : '',
    className
  ]
    .filter(Boolean)
    .join(' ');

  const inlineStyle = variant === 'badge' ? { width: size, height: size } : undefined;

  return (
    <div
      ref={stageRef}
      className={classes}
      style={inlineStyle}
      data-gaze-col={col}
      data-gaze-row={row}
      aria-hidden={decorative ? 'true' : undefined}
    >
      <div className="nico-sprite-viewport">
        <img
          src="/nico-hero-grid.png"
          alt={decorative ? '' : alt}
          className="nico-sprite-sheet"
          decoding="async"
          draggable={false}
          style={{
            transform: `translate3d(${translateX.toFixed(4)}%, ${translateY.toFixed(4)}%, 0)`
          }}
        />
      </div>
    </div>
  );
};

export default React.memo(NicoAvatar);

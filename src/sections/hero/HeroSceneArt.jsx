import React from 'react';

const SCENE_CONFIGS = {
  all: {
    stamp: 'ISSUE #01 • FULL DECK',
    leftTitle: 'CORE STACK',
    rightTitle: '3-TRACK HERO'
  },
  uiux: {
    stamp: 'LENS • PIXEL CRAFT',
    leftTitle: 'VECTOR CANVAS',
    rightTitle: '8PX TOKEN SPEC'
  },
  pm: {
    stamp: 'LENS • SHIP ON TIME',
    leftTitle: 'SPRINT BOARD',
    rightTitle: 'QA TELEMETRY'
  },
  fullstack: {
    stamp: 'LENS • DEPLOY 200 OK',
    leftTitle: 'REST & JSON',
    rightTitle: 'SYSTEM PIPES'
  }
};

const renderLeftPropSvg = (role) => {
  if (role === 'uiux') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
        <rect x="3" y="3" width="106" height="16" rx="4" className="scene-fill-pink" />
        <line x1="3" y1="19" x2="109" y2="19" className="scene-ink-stroke" strokeWidth="2" />
        <circle cx="14" cy="11" r="2.6" fill="#FFFFFF" />
        <circle cx="22" cy="11" r="2.6" fill="#FFE600" />
        <text x="32" y="13.5" className="scene-header-text">FIGMA BEZIER</text>
        <path
          d="M 16 58 C 28 24, 58 64, 92 28"
          fill="none"
          className="scene-ink-stroke"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <line x1="16" y1="58" x2="30" y2="28" className="scene-stroke-cyan" strokeWidth="1.5" strokeDasharray="3 2" />
        <line x1="92" y1="28" x2="72" y2="54" className="scene-stroke-cyan" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="13" y="55" width="6" height="6" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.5" />
        <rect x="89" y="25" width="6" height="6" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.5" />
        <circle cx="30" cy="28" r="3.2" className="scene-fill-cyan scene-ink-stroke" strokeWidth="1.5" />
        <circle cx="72" cy="54" r="3.2" className="scene-fill-cyan scene-ink-stroke" strokeWidth="1.5" />
        <polygon points="62,40 73,45 67,48 66,54" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }

  if (role === 'pm') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
        <rect x="3" y="3" width="106" height="16" rx="4" className="scene-fill-ink" />
        <text x="10" y="13.5" className="scene-header-yellow">KANBAN • SPRINT 04</text>
        <rect x="9" y="24" width="28" height="44" rx="2" className="scene-fill-sunken scene-ink-stroke" strokeWidth="1.5" />
        <rect x="42" y="24" width="28" height="44" rx="2" className="scene-fill-sunken scene-ink-stroke" strokeWidth="1.5" />
        <rect x="75" y="24" width="28" height="44" rx="2" className="scene-fill-sunken scene-ink-stroke" strokeWidth="1.5" />
        <rect x="12" y="28" width="22" height="9" rx="1.5" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.2" />
        <rect x="12" y="40" width="22" height="9" rx="1.5" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.2" />
        <rect x="45" y="28" width="22" height="9" rx="1.5" className="scene-fill-cyan scene-ink-stroke" strokeWidth="1.2" />
        <rect x="45" y="40" width="22" height="9" rx="1.5" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.2" />
        <rect x="78" y="28" width="22" height="12" rx="1.5" className="scene-fill-green scene-ink-stroke" strokeWidth="1.2" />
        <path d="M 84 34 L 87 37 L 94 31" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="78" y="43" width="22" height="12" rx="1.5" className="scene-fill-green scene-ink-stroke" strokeWidth="1.2" />
        <path d="M 84 49 L 87 52 L 94 46" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (role === 'fullstack') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-fill-ink scene-ink-stroke" strokeWidth="2.5" />
        <circle cx="14" cy="12" r="2.8" className="scene-fill-pink" />
        <circle cx="23" cy="12" r="2.8" className="scene-fill-yellow" />
        <circle cx="32" cy="12" r="2.8" className="scene-fill-green" />
        <text x="44" y="14.5" className="scene-header-yellow">API // 200 OK</text>
        <line x1="8" y1="20" x2="104" y2="20" stroke="#334155" strokeWidth="1.2" />
        <text x="11" y="33" className="scene-code-cyan">&gt; GET /api/v1</text>
        <text x="11" y="46" className="scene-code-green">&#123; status: 200 &#125;</text>
        <text x="11" y="59" className="scene-code-white">SQL POOL: 18ms</text>
        <rect x="88" y="53" width="7" height="10" className="scene-fill-yellow" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
      <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
      <rect x="3" y="3" width="106" height="16" rx="4" className="scene-fill-yellow" />
      <line x1="3" y1="19" x2="109" y2="19" className="scene-ink-stroke" strokeWidth="2" />
      <text x="12" y="13.5" className="scene-header-ink">HERO ORIGIN DECK</text>
      <path d="M 36 33 L 22 46 L 36 59" fill="none" className="scene-stroke-cyan" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 76 33 L 90 46 L 76 59" fill="none" className="scene-stroke-cyan" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <polygon points="58,28 48,47 56,47 52,65 65,44 57,44" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  );
};

const renderRightPropSvg = (role) => {
  if (role === 'uiux') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
        <text x="11" y="17" className="scene-label-mono">DESIGN TOKENS</text>
        <rect x="11" y="23" width="24" height="18" rx="3" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.8" />
        <rect x="44" y="23" width="24" height="18" rx="3" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.8" />
        <rect x="77" y="23" width="24" height="18" rx="3" className="scene-fill-cyan scene-ink-stroke" strokeWidth="1.8" />
        <rect x="11" y="47" width="90" height="20" rx="3" className="scene-fill-ink" />
        <text x="18" y="60.5" className="scene-header-yellow">Aa • 8PX • WCAG AA</text>
      </svg>
    );
  }

  if (role === 'pm') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
        <text x="10" y="16" className="scene-label-mono">VELOCITY + QA</text>
        <polyline
          points="12,56 32,48 50,51 68,36 96,24"
          fill="none"
          className="scene-stroke-pink"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="96" cy="24" r="3.8" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.6" />
        <rect x="10" y="54" width="48" height="14" rx="2.5" className="scene-fill-green scene-ink-stroke" strokeWidth="1.5" />
        <text x="15" y="64" className="scene-header-ink">79/79 PASS</text>
        <rect x="64" y="54" width="38" height="14" rx="2.5" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.5" />
        <text x="70" y="64" className="scene-header-ink">N=53</text>
      </svg>
    );
  }

  if (role === 'fullstack') {
    return (
      <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
        <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
        <text x="10" y="16" className="scene-label-mono">STACK PIPELINE</text>
        <line x1="28" y1="38" x2="84" y2="38" className="scene-ink-stroke" strokeWidth="2.2" strokeDasharray="4 2" />
        <rect x="10" y="27" width="24" height="22" rx="3" className="scene-fill-cyan scene-ink-stroke" strokeWidth="1.8" />
        <text x="15" y="41.5" className="scene-header-ink">UI</text>
        <rect x="44" y="27" width="24" height="22" rx="3" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.8" />
        <text x="48.5" y="41.5" className="scene-header-ink">API</text>
        <rect x="78" y="27" width="24" height="22" rx="3" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.8" />
        <text x="83" y="41.5" className="scene-header-white">DB</text>
        <rect x="10" y="55" width="92" height="13" rx="2" className="scene-fill-ink" />
        <text x="18" y="64.5" className="scene-header-yellow">SPRING • POSTGRES</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 112 78" className="scene-svg-art" aria-hidden="true">
      <rect x="3" y="3" width="106" height="72" rx="5" className="scene-card-surface" strokeWidth="2.5" />
      <text x="10" y="16" className="scene-label-mono">SKILL RADAR</text>
      <circle cx="56" cy="45" r="22" fill="none" className="scene-ink-stroke" strokeWidth="1.6" strokeDasharray="4 3" />
      <circle cx="56" cy="45" r="12" fill="none" className="scene-stroke-pink" strokeWidth="1.8" />
      <polygon points="56,25 74,45 56,64 38,45" className="scene-fill-cyan-soft scene-ink-stroke" strokeWidth="1.6" />
      <circle cx="56" cy="25" r="3" className="scene-fill-yellow scene-ink-stroke" strokeWidth="1.4" />
      <circle cx="74" cy="45" r="3" className="scene-fill-pink scene-ink-stroke" strokeWidth="1.4" />
      <circle cx="38" cy="45" r="3" className="scene-fill-green scene-ink-stroke" strokeWidth="1.4" />
    </svg>
  );
};

const renderAuraSvg = (role) => {
  if (role === 'uiux') {
    return (
      <svg viewBox="0 0 260 260" className="hero-scene-aura-svg" aria-hidden="true">
        <circle cx="130" cy="130" r="118" fill="none" className="scene-aura-ring" strokeWidth="1.8" strokeDasharray="6 6" />
        <rect x="36" y="36" width="188" height="188" fill="none" className="scene-aura-ring-alt" strokeWidth="1.5" strokeDasharray="5 5" transform="rotate(45 130 130)" />
        <circle cx="130" cy="12" r="4.5" className="scene-fill-pink" />
        <circle cx="248" cy="130" r="4.5" className="scene-fill-yellow" />
      </svg>
    );
  }
  if (role === 'pm') {
    return (
      <svg viewBox="0 0 260 260" className="hero-scene-aura-svg" aria-hidden="true">
        <circle cx="130" cy="130" r="116" fill="none" className="scene-aura-ring" strokeWidth="2" strokeDasharray="16 8" />
        <circle cx="130" cy="130" r="96" fill="none" className="scene-aura-ring-alt" strokeWidth="1.4" />
        <polygon points="130,8 136,20 124,20" className="scene-fill-yellow" />
      </svg>
    );
  }
  if (role === 'fullstack') {
    return (
      <svg viewBox="0 0 260 260" className="hero-scene-aura-svg" aria-hidden="true">
        <polygon
          points="130,12 232,71 232,189 130,248 28,189 28,71"
          fill="none"
          className="scene-aura-ring"
          strokeWidth="2"
          strokeDasharray="10 6"
        />
        <circle cx="130" cy="130" r="102" fill="none" className="scene-aura-ring-alt" strokeWidth="1.4" strokeDasharray="3 5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 260 260" className="hero-scene-aura-svg" aria-hidden="true">
      <circle cx="130" cy="130" r="118" fill="none" className="scene-aura-ring" strokeWidth="1.8" strokeDasharray="12 8" />
    </svg>
  );
};

/**
 * Lens-reactive bespoke comic SVG artwork stage framing Nico's Hero portrait.
 * Synchronizes sky silhouettes, aura geometry, and role props across Day & Night themes.
 */
const HeroSceneArt = ({ activeRole = 'all' }) => {
  const roleKey = SCENE_CONFIGS[activeRole] ? activeRole : 'all';
  const cfg = SCENE_CONFIGS[roleKey];

  return (
    <div className={`hero-scene-art lens-${roleKey}`} data-scene-role={roleKey} aria-hidden="true">
      {/* Horizon Silhouette Layer (Cebu arch & cityscape rim) */}
      <svg
        className="hero-scene-skyline"
        viewBox="0 0 420 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,120 L0,86 L34,86 L34,62 L62,62 L62,92 L92,92 L92,48 L116,38 L140,48 L140,88 L178,88 L178,74 Q215,52 252,74 L252,92 L286,92 L286,44 L318,44 L318,78 L348,78 L348,54 L384,54 L384,84 L420,84 L420,120 Z"
          className="scene-skyline-fill"
        />
      </svg>

      {/* Concentric Geometric Aura Behind Portrait */}
      <div className="hero-scene-aura">
        {renderAuraSvg(roleKey)}
      </div>

      {/* Role-Specific Illustrated Left & Right Comic Props */}
      <div key={`left-${roleKey}`} className="hero-scene-prop hero-scene-prop-left" title={cfg.leftTitle}>
        {renderLeftPropSvg(roleKey)}
      </div>

      <div key={`right-${roleKey}`} className="hero-scene-prop hero-scene-prop-right" title={cfg.rightTitle}>
        {renderRightPropSvg(roleKey)}
      </div>

      {/* Lens Action Caption Stamp */}
      <span key={`stamp-${roleKey}`} className="hero-scene-stamp">
        {cfg.stamp}
      </span>
    </div>
  );
};

export default React.memo(HeroSceneArt);

/**
 * Synthesized comic-book Web Audio sound effects (zero external audio files).
 * Emulates printed comic sheet turns, ink pops, electric zaps, and modal tucks.
 */

const SFX_STORAGE_KEY = 'nico-comic-sfx';
let sharedAudioCtx = null;

function readStoredPreference() {
  if (typeof window === 'undefined') return true;
  try {
    const raw = window.localStorage.getItem(SFX_STORAGE_KEY);
    if (raw === 'false') return false;
    return true;
  } catch (err) {
    return true;
  }
}

export function isSfxEnabled() {
  return readStoredPreference();
}

export function setSfxEnabled(enabled) {
  const next = Boolean(enabled);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(SFX_STORAGE_KEY, String(next));
    } catch (err) {
      // Ignore storage quota / privacy mode errors
    }
  }
  return next;
}

export function toggleSfx() {
  const next = setSfxEnabled(!readStoredPreference());
  if (next) {
    playComicZap({ force: true });
  }
  return next;
}

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctor = window.AudioContext || window.webkitAudioContext;
  if (!Ctor) return null;

  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctor();
  }
  if (sharedAudioCtx.state === 'suspended' && typeof sharedAudioCtx.resume === 'function') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

function createNoiseBuffer(ctx, durationSec) {
  const length = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    // Taper noise envelope toward zero cleanly to avoid clicks
    const progress = i / length;
    const envelope = Math.sin(progress * Math.PI);
    data[i] = (Math.random() * 2 - 1) * envelope;
  }
  return buffer;
}

/**
 * Crispy printed comic-sheet flip sound ("FWIP!") for opening briefs, stepping PDFs/screens, and switching sections.
 */
export function playPageTurn({ force = false } = {}) {
  if (!force && !readStoredPreference()) return false;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const duration = 0.13;

    // 1. Paper-rustle filtered noise sweep
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1150, now);
    filter.frequency.exponentialRampToValueAtTime(2950, now + duration);
    filter.Q.setValueAtTime(1.3, now);

    const noiseGain = ctx.createGain();
    noiseGain.gain.setValueAtTime(0.001, now);
    noiseGain.gain.linearRampToValueAtTime(0.11, now + 0.02);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(noiseGain);
    noiseGain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);

    // 2. Subtle cardstock crease snap
    const snap = ctx.createOscillator();
    const snapGain = ctx.createGain();
    snap.type = 'triangle';
    snap.frequency.setValueAtTime(420, now + 0.015);
    snap.frequency.exponentialRampToValueAtTime(150, now + 0.055);
    snapGain.gain.setValueAtTime(0.035, now + 0.015);
    snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    snap.connect(snapGain);
    snapGain.connect(ctx.destination);
    snap.start(now + 0.015);
    snap.stop(now + 0.065);

    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Playful neo-comic ink stamp / bubble pop ("POW!") for filters, drawers, and buttons.
 */
export function playComicPop({ force = false } = {}) {
  if (!force && !readStoredPreference()) return false;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(92, now + 0.075);

    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.085);

    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Crisp rising chime ("ZAP!") for copying links, dispatching messages, and enabling SFX.
 */
export function playComicZap({ force = false } = {}) {
  if (!force && !readStoredPreference()) return false;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(520, now);
    osc.frequency.exponentialRampToValueAtTime(980, now + 0.085);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.095);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.1);

    return true;
  } catch (err) {
    return false;
  }
}

/**
 * Soft downward paper brush ("WHOOSH!") when closing modals/sheets.
 */
export function playSheetClose({ force = false } = {}) {
  if (!force && !readStoredPreference()) return false;
  try {
    const ctx = getAudioContext();
    if (!ctx) return false;

    const now = ctx.currentTime;
    const duration = 0.09;
    const noise = ctx.createBufferSource();
    noise.buffer = createNoiseBuffer(ctx, duration);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(2200, now);
    filter.frequency.exponentialRampToValueAtTime(850, now + duration);
    filter.Q.setValueAtTime(1.1, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.075, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration);

    return true;
  } catch (err) {
    return false;
  }
}

export function __resetSfxForTesting() {
  sharedAudioCtx = null;
}

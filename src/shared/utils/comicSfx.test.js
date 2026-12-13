import {
  isSfxEnabled,
  setSfxEnabled,
  toggleSfx,
  playPageTurn,
  playComicPop,
  playComicZap,
  playSheetClose,
  __resetSfxForTesting
} from './comicSfx';

describe('comicSfx Web Audio synthesizer', () => {
  const originalAudioContext = window.AudioContext;

  afterEach(() => {
    window.AudioContext = originalAudioContext;
    window.localStorage.clear();
    __resetSfxForTesting();
    jest.restoreAllMocks();
  });

  test('fails gracefully when AudioContext is unavailable', () => {
    delete window.AudioContext;
    expect(playPageTurn()).toBe(false);
    expect(playComicPop()).toBe(false);
    expect(playComicZap()).toBe(false);
    expect(playSheetClose()).toBe(false);
  });

  test('synthesizes page turn, pop, zap, and close effects cleanly when AudioContext exists', () => {
    const startSpy = jest.fn();
    const stopSpy = jest.fn();
    const connectSpy = jest.fn();

    window.AudioContext = jest.fn(() => ({
      state: 'running',
      currentTime: 0,
      sampleRate: 44100,
      destination: {},
      createBuffer: jest.fn(() => ({
        getChannelData: () => new Float32Array(2048)
      })),
      createBufferSource: jest.fn(() => ({
        buffer: null,
        connect: connectSpy,
        start: startSpy,
        stop: stopSpy
      })),
      createBiquadFilter: jest.fn(() => ({
        type: 'bandpass',
        frequency: { setValueAtTime: jest.fn(), exponentialRampToValueAtTime: jest.fn() },
        Q: { setValueAtTime: jest.fn() },
        connect: connectSpy
      })),
      createOscillator: jest.fn(() => ({
        type: 'sine',
        frequency: { setValueAtTime: jest.fn(), exponentialRampToValueAtTime: jest.fn() },
        connect: connectSpy,
        start: startSpy,
        stop: stopSpy
      })),
      createGain: jest.fn(() => ({
        gain: { setValueAtTime: jest.fn(), linearRampToValueAtTime: jest.fn(), exponentialRampToValueAtTime: jest.fn() },
        connect: connectSpy
      }))
    }));

    expect(isSfxEnabled()).toBe(true);
    expect(playPageTurn()).toBe(true);
    expect(playComicPop()).toBe(true);
    expect(playComicZap()).toBe(true);
    expect(playSheetClose()).toBe(true);
    expect(startSpy).toHaveBeenCalled();

    setSfxEnabled(false);
    expect(isSfxEnabled()).toBe(false);
    expect(playPageTurn()).toBe(false);

    expect(toggleSfx()).toBe(true);
    expect(isSfxEnabled()).toBe(true);
  });
});

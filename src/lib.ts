export const W = 1920;
export const H = 1080;
export const FPS = 30;

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
/** deterministic pseudo random 0..1 */
export const rnd = (seed: number) => {
  const x = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};
export const pick = <T,>(arr: T[], seed: number): T => arr[Math.floor(rnd(seed) * arr.length) % arr.length];

export const pad = (n: number, l = 2) => String(Math.floor(n)).padStart(l, '0');
export const fmtHMS = (secs: number) => {
  const s = Math.max(0, Math.floor(secs));
  return `${Math.floor(s / 3600)}:${pad((s % 3600) / 60)}:${pad(s % 60)}`;
};

export const PAL = {
  ink: '#16121b',
  skin: '#ece9f6',
  skinShade: '#c6c0dc',
  gold: '#ffc83a',
  goldSoft: '#ffe28a',
  wallDark: '#2b2f3f',
  wallMid: '#454a5f',
  wallLight: '#6b7088',
  floor: '#8d8ba2',
  purple: '#6b3f86',
  navy: '#1c2340',
  dusk1: '#2f2c55',
  dusk2: '#8a4f7d',
  dusk3: '#f0a070',
};

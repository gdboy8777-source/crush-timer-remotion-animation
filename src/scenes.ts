import type {CharProps, Expr, OrbSpec} from './Char';
import type {TitleSpec} from './fx';

export type CS = Partial<Omit<CharProps, 'frame' | 'kind' | 'expr'>> & {k: string; x: number; y: number; e?: Expr};
export type EnvName =
  | 'cafe' | 'hall' | 'lib' | 'audit' | 'audience' | 'bus' | 'street' | 'house' | 'galaxy'
  | 'bedroom' | 'class' | 'spot' | 'wire' | 'notebook' | 'phone' | 'study' | 'four' | 'speed' | 'lab';

export type SceneDef = {
  s: number; // start (seconds, from the original SRT/video timeline)
  env: EnvName;
  v?: string; // env variant
  blur?: number; // depth-of-field blur on the background plate
  cam?: 'push' | 'pull' | 'panL' | 'panR' | 'rise' | 'drift' | 'still';
  z?: number; // base zoom
  chars?: CS[];
  table?: number; // draw foreground table whose top edge is at y
  fx?: {dust?: number; bokeh?: boolean; rays?: boolean; page?: boolean; snow?: boolean; sparkles?: boolean};
  tint?: string;
  tintAmt?: number;
  vig?: number;
  title?: TitleSpec;
  src?: string;
  dots?: number;
  flash?: boolean;
  trans?: 'fade' | 'cut' | 'whip';
};

const ymd = (y: string, hms: string, size = 0.7): OrbSpec => ({ymd: y, sub: hms, size});
const tm = (label: string, size = 1): OrbSpec => ({label, size});
const live = (from: number, dir: 1 | -1, size = 1): OrbSpec => ({live: {from, dir}, size});
const plain = (size = 0.8): OrbSpec => ({size});

const COOL = '#7a82b8';
const WARM = '#c9a27a';
const NIGHT = '#232a5c';
const PURPLE = '#6a4a9a';

export const SCENES: SceneDef[] = [
  // ---------- COLD OPEN: cafeteria, four golden lights ----------
  {s: 0, env: 'cafe', blur: 2, cam: 'push', tint: COOL, chars: [{k: 'tess', x: 1010, y: 1180, s: 1.7, e: 'smirk', sit: true, pose: 'sit', orb: plain(1), seed: 2}], table: 830, fx: {dust: 30}},
  {s: 8, env: 'cafe', blur: 16, cam: 'drift', tint: COOL, chars: [{k: 'tess', x: 960, y: 2260, s: 2.7, e: 'neutral', orb: live(5, 1, 1), seed: 1}], fx: {dust: 26, bokeh: true}},
  {s: 16, env: 'cafe', blur: 12, cam: 'push', tint: COOL, chars: [{k: 'hero', x: 1130, y: 1580, s: 2.05, e: 'smirk', look: 0.15}], fx: {dust: 24, bokeh: true}},
  {s: 24, env: 'cafe', blur: 5, cam: 'panR', tint: COOL, chars: [
    {k: 'hero', x: 560, y: 1470, s: 1.9, e: 'smile', look: 0.3, seed: 4},
    {k: 'tess', x: 1380, y: 1130, s: 1.35, e: 'smirk', sit: true, pose: 'sit', look: -0.2, orb: plain(0.9), seed: 5},
  ], table: 880},
  {s: 32, env: 'cafe', blur: 16, cam: 'push', tint: WARM, tintAmt: 0.18, chars: [{k: 'hero', x: 820, y: 1890, s: 2.75, e: 'blush', look: 0.2}], fx: {dust: 20, bokeh: true}},
  {s: 40, env: 'cafe', blur: 10, cam: 'pull', tint: COOL, chars: [
    {k: 'hero', x: 900, y: 1500, s: 2.0, e: 'wink', sparkle: true, look: 0.1},
    {k: 'tess', x: 1790, y: 1700, s: 2.5, back: true, e: 'neutral'},
  ], fx: {dust: 20}},
  {s: 48, env: 'cafe', blur: 0, cam: 'push', z: 1, tint: COOL, chars: [
    {k: 'hero', x: 600, y: 940, s: 0.78, e: 'smirk', sit: true, pose: 'sit', look: 0.3, seed: 3},
    {k: 'tess', x: 1000, y: 920, s: 0.7, e: 'neutral', sit: true, pose: 'sit', orb: ymd('3 YEARS · 2 MONTHS · 11 DAYS', '15:27:20', 0.8), seed: 7},
    {k: 'ginger', x: 1500, y: 1080, s: 1.1, e: 'neutral', back: true, sit: true},
  ], fx: {dust: 24}},
  {s: 56, env: 'cafe', blur: 0, cam: 'pull', tint: COOL, chars: [], fx: {dust: 30}, vig: 0.85, title: {at: 'top', rot: -2, lines: [
    {text: 'What if you could see who finds you', size: 62},
    {text: 'attractive…', color: '#ffc83a', size: 70},
    {text: '…and for how long', size: 66},
  ]}},
  {s: 64, env: 'cafe', blur: 14, cam: 'push', tint: COOL, chars: [{k: 'hero', x: 800, y: 1660, s: 2.3, e: 'surprised', look: -0.2}], fx: {dust: 20, bokeh: true}},
  {s: 72, env: 'cafe', blur: 14, cam: 'drift', tint: COOL, chars: [
    {k: 'hero', x: 560, y: 1520, s: 1.95, e: 'neutral', talk: true, look: 0.3, seed: 8},
    {k: 'tess', x: 1430, y: 1660, s: 2.3, e: 'unamused', look: -0.4, orb: plain(0.7), seed: 9},
  ]},
  {s: 80, env: 'cafe', blur: 9, cam: 'panL', tint: COOL, chars: [
    {k: 'hero', x: 640, y: 1400, s: 1.6, e: 'closed', look: 0.5, orb: ymd('3 YEARS · 2 MONTHS · 11 DAYS', '15:27:20', 0.9), seed: 10},
    {k: 'tess', x: 1330, y: 1720, s: 2.4, back: true, e: 'neutral', seed: 11},
  ]},
  {s: 88, env: 'cafe', blur: 5, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 620, y: 1380, s: 1.7, e: 'smirk', look: 0.3, seed: 12},
    {k: 'tess', x: 1380, y: 1160, s: 1.4, e: 'smirk', talk: true, sit: true, pose: 'sit', look: -0.3, orb: plain(0.9), seed: 13},
  ], table: 880, fx: {rays: true}},

  // ---------- BUS: sleeping on the shoulder ----------
  {s: 96, env: 'bus', v: 'dusk', blur: 10, cam: 'push', tint: WARM, tintAmt: 0.15, chars: [
    {k: 'tess', x: 640, y: 1590, s: 2.15, e: 'closed', tilt: 5, seed: 14},
    {k: 'hero', x: 1130, y: 1530, s: 2.15, e: 'unamused', look: -0.1, seed: 15},
  ], fx: {dust: 20}},
  {s: 104, env: 'bus', v: 'night', blur: 4, cam: 'panR', tint: NIGHT, chars: [
    {k: 'hero', x: 770, y: 1200, s: 1.3, e: 'neutral', dim: 0.25, seed: 16},
    {k: 'tess', x: 1060, y: 1230, s: 1.3, e: 'closed', dim: 0.25, orb: plain(0.8), seed: 17},
  ], fx: {dust: 24, snow: true}},
  {s: 112, env: 'bus', v: 'night', blur: 6, cam: 'drift', tint: NIGHT, chars: [
    {k: 'tess', x: 1380, y: 1420, s: 1.8, e: 'closed', tilt: 8, orb: ymd('0 YEARS · 0 MONTHS · 0 DAYS', '18:34:17', 0.9), seed: 18},
    {k: 'hero', x: 1850, y: 1520, s: 2.0, e: 'neutral', look: -0.4, seed: 19},
  ]},
  {s: 120, env: 'audience', v: 'wide', blur: 5, cam: 'panL', tint: '#4a5aa8', tintAmt: 0.4, chars: [
    {k: 'tess', x: 1500, y: 1450, s: 1.9, e: 'closed', seed: 20},
    {k: 'hero', x: 1780, y: 1520, s: 2.2, e: 'unamused', look: -0.3, seed: 21},
  ], fx: {dust: 40, snow: true}},
  {s: 128, env: 'audience', v: 'wide', blur: 6, cam: 'push', tint: '#4a5aa8', tintAmt: 0.45, chars: [
    {k: 'hero', x: 700, y: 1510, s: 2.0, e: 'happy', glow: '#9ab0ff', seed: 22},
    {k: 'glasses', x: 1300, y: 1400, s: 1.6, e: 'smile', look: -0.3, seed: 23},
  ], fx: {dust: 40, snow: true}},
  {s: 136, env: 'bus', v: 'night', blur: 5, cam: 'push', tint: NIGHT, chars: [
    {k: 'tess', x: 700, y: 1560, s: 2.05, e: 'closed', tilt: 6, orb: ymd('2 YEARS · 2 MONTHS · 11 DAYS', '18:34:17', 0.85), seed: 24},
    {k: 'hero', x: 1180, y: 1520, s: 2.05, e: 'sleepy', seed: 25},
  ]},

  // ---------- HALLWAY: first examples ----------
  {s: 144, env: 'hall', blur: 10, cam: 'push', tint: COOL, chars: [{k: 'glasses', x: 860, y: 1760, s: 2.45, e: 'smirk', orb: live(41, -1, 0.8), seed: 26}], fx: {dust: 20, bokeh: true}},
  {s: 152, env: 'hall', v: 'doors', blur: 0, cam: 'push', tint: COOL, chars: [
    {k: 'mia', x: 520, y: 760, s: 0.32, e: 'neutral', orb: plain(0.9), seed: 27},
    {k: 'hero', x: 1130, y: 1030, s: 0.82, e: 'neutral', bob: 7, seed: 28},
  ], fx: {dust: 14}},
  {s: 160, env: 'hall', v: 'doors', blur: 12, cam: 'push', tint: COOL, chars: [{k: 'hero', x: 700, y: 1580, s: 2.0, e: 'smile', look: 0.15, pose: 'hold', seed: 29}], fx: {dust: 20, bokeh: true}},

  // ---------- CAFETERIA again: Tess + lunch line ----------
  {s: 168, env: 'cafe', blur: 3, cam: 'push', tint: COOL, chars: [
    {k: 'tess', x: 880, y: 1450, s: 1.7, e: 'unamused', look: 0.2, seed: 30},
    {k: 'goalie', x: 1620, y: 1000, s: 0.7, e: 'neutral', seed: 31},
  ], fx: {dust: 20}},
  {s: 176, env: 'cafe', blur: 2, cam: 'panL', tint: COOL, chars: [], fx: {dust: 24, page: true}},
  {s: 184, env: 'cafe', blur: 0, cam: 'push', tint: COOL, chars: [
    {k: 'tess', x: 420, y: 1130, s: 1.2, e: 'unamused', sit: true, pose: 'sit', seed: 32},
    {k: 'goalie', x: 1020, y: 1080, s: 0.95, e: 'neutral', orb: ymd('4 MINUTES', '00:04:12', 0.7), seed: 33},
    {k: 'kid', x: 1400, y: 1000, s: 0.7, e: 'neutral', seed: 34},
    {k: 'ginger', x: 1740, y: 1010, s: 0.7, e: 'smile', orb: plain(0.6), seed: 35},
  ]},
  {s: 192, env: 'cafe', blur: 6, cam: 'push', tint: COOL, chars: [{k: 'tess', x: 720, y: 1570, s: 2.1, e: 'smirk', look: 0.2, orb: plain(0.7), seed: 36}], fx: {dust: 20, rays: true}},

  // ---------- Research: Princeton, Moreland & Beach, retracted study ----------
  {s: 200, env: 'lab', blur: 0, cam: 'push', tint: PURPLE, tintAmt: 0.2, src: 'Princeton University, 2006', chars: [{k: 'kid', x: 1050, y: 1430, s: 1.7, back: true, sit: true, pose: 'hold', e: 'neutral', seed: 37}]},
  {s: 208, env: 'lib', blur: 0, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 480, y: 720, s: 0.36, e: 'neutral', seed: 38},
    {k: 'blond', x: 1420, y: 1040, s: 0.62, e: 'neutral', sit: true, pose: 'sit', orb: plain(0.8), seed: 39},
  ], fx: {dust: 40, rays: true}},
  {s: 216, env: 'lib', blur: 2, cam: 'push', tint: COOL, dots: 8, chars: [
    {k: 'hero', x: 340, y: 760, s: 0.34, e: 'neutral', seed: 40},
    {k: 'blond', x: 1680, y: 1650, s: 2.1, back: true, e: 'neutral', seed: 41},
  ], fx: {dust: 36, rays: true}},
  {s: 224, env: 'lib', blur: 8, cam: 'panR', tint: COOL, chars: [{k: 'hero', x: 700, y: 1580, s: 1.95, e: 'unamused', look: 0.65, seed: 42}], fx: {dust: 30}},
  {s: 232, env: 'study', v: '4', cam: 'push', src: 'Moreland & Beach, 1992', tint: COOL, chars: []},
  {s: 240, env: 'phone', v: 'headline', cam: 'drift', src: 'RETRACTED, 2020', tint: WARM, tintAmt: 0.1, chars: [], fx: {dust: 16}},

  // ---------- Hallway: violin case, friends ----------
  {s: 248, env: 'hall', v: 'doors', blur: 9, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 620, y: 1420, s: 1.8, e: 'unamused', prop: 'violin', seed: 43},
    {k: 'plaid', x: 1420, y: 1540, s: 2.05, e: 'unamused', look: -0.3, seed: 44},
  ], fx: {dust: 24}},
  {s: 256, env: 'hall', blur: 10, cam: 'pull', tint: WARM, tintAmt: 0.12, chars: [
    {k: 'ginger', x: 460, y: 1320, s: 1.5, back: true, e: 'neutral', seed: 45},
    {k: 'hero', x: 900, y: 1280, s: 1.25, e: 'smile', prop: 'violin', orb: plain(0.7), seed: 46},
    {k: 'spiky', x: 1360, y: 1330, s: 1.55, e: 'smile', orb: plain(0.7), look: -0.2, seed: 47},
  ], fx: {dust: 30, rays: true}},
  {s: 264, env: 'hall', blur: 3, cam: 'push', tint: COOL, chars: [
    {k: 'mia', x: 1180, y: 860, s: 0.5, e: 'neutral', orb: plain(0.8), seed: 48},
    {k: 'hero', x: 720, y: 1300, s: 1.35, e: 'neutral', prop: 'violin', bob: 8, seed: 49},
  ]},
  {s: 272, env: 'hall', blur: 2, cam: 'panL', tint: COOL, chars: [
    {k: 'tess', x: 960, y: 980, s: 0.78, e: 'neutral', prop: 'paper', bob: 9, orb: plain(0.8), seed: 50},
    {k: 'hero', x: 1530, y: 1560, s: 2.05, e: 'neutral', look: -0.2, seed: 51},
  ]},
  {s: 280, env: 'hall', blur: 0, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 860, y: 880, s: 0.34, e: 'neutral', prop: 'violin', seed: 52},
    {k: 'mia', x: 1080, y: 790, s: 0.22, e: 'neutral', orb: plain(0.9), seed: 53},
    {k: 'glasses', x: 1160, y: 790, s: 0.22, e: 'neutral', orb: plain(0.9), seed: 54},
    {k: 'goalie', x: 1240, y: 790, s: 0.22, e: 'neutral', orb: plain(0.9), seed: 55},
  ], fx: {dust: 20}},
  {s: 288, env: 'wire', cam: 'push', tint: '#aab', tintAmt: 0.1, chars: [
    {k: 'goalie', x: 700, y: 900, s: 0.5, e: 'neutral', dim: 0.4, seed: 56},
    {k: 'plaid', x: 860, y: 920, s: 0.55, e: 'neutral', dim: 0.4, seed: 57},
    {k: 'mia', x: 1300, y: 940, s: 0.75, e: 'neutral', bob: 8, orb: tm('0:00:03', 0.7), seed: 58},
  ]},
  {s: 296, env: 'audience', v: 'dense', blur: 9, cam: 'drift', tint: PURPLE, tintAmt: 0.25, chars: [
    {k: 'glasses', x: 480, y: 1420, s: 1.7, e: 'laugh', look: 0.3, seed: 59, pose: 'hold'},
    {k: 'hero', x: 960, y: 1150, s: 1.2, e: 'smile', glow: '#ffd47a', seed: 60},
  ], fx: {bokeh: true, dust: 30}},
  {s: 304, env: 'study', v: '3', cam: 'push', src: 'Pierce et al., 2010', tint: COOL, chars: []},
  {s: 312, env: 'notebook', v: 'chart', cam: 'push', tint: PURPLE, tintAmt: 0.15, chars: [], fx: {dust: 14}},

  // ---------- AUDITORIUM: the empty theatre, rehearsal ----------
  {s: 320, env: 'audit', v: 'seats', blur: 0, cam: 'push', tint: PURPLE, tintAmt: 0.2, chars: [], fx: {dust: 40}},
  {s: 328, env: 'audit', v: 'stage', blur: 3, cam: 'pull', tint: PURPLE, tintAmt: 0.2, chars: [{k: 'hero', x: 1400, y: 1520, s: 1.9, e: 'unamused', look: -0.4, seed: 61}], fx: {dust: 30, rays: true}},
  {s: 336, env: 'audit', v: 'stage', blur: 7, cam: 'push', tint: PURPLE, tintAmt: 0.2, chars: [
    {k: 'tess', x: 250, y: 930, s: 0.6, e: 'neutral', prop: 'paper', seed: 62},
    {k: 'hero', x: 780, y: 1330, s: 1.75, e: 'smile', look: 0.25, seed: 63},
    {k: 'mia', x: 1330, y: 1470, s: 2.0, e: 'smile', look: -0.3, orb: live(30, -1, 0.7), seed: 64},
  ], fx: {dust: 24}},
  {s: 344, env: 'bedroom', blur: 0, cam: 'push', tint: PURPLE, tintAmt: 0.2, chars: [
    {k: 'hero', x: 600, y: 1030, s: 0.8, e: 'neutral', prop: 'guitar', sit: true, seed: 65},
    {k: 'plaid', x: 1390, y: 1010, s: 0.75, e: 'closed', sit: true, pose: 'sit', seed: 66},
  ], fx: {dust: 16}},
  {s: 352, env: 'audit', v: 'seats', blur: 0, cam: 'pull', tint: NIGHT, tintAmt: 0.5, vig: 0.9, chars: [], fx: {dust: 30}},
  {s: 360, env: 'audit', v: 'stage', blur: 6, cam: 'panR', tint: NIGHT, tintAmt: 0.45, chars: [
    {k: 'hero', x: 480, y: 1190, s: 1.45, e: 'unamused', seed: 67},
    {k: 'tess', x: 1380, y: 1330, s: 1.65, e: 'neutral', look: -0.6, prop: 'paper', orb: plain(0.7), seed: 68},
  ], fx: {dust: 26}},
  {s: 368, env: 'notebook', v: 'list', cam: 'push', tint: WARM, tintAmt: 0.2, chars: [], fx: {dust: 20}},
  {s: 376, env: 'audit', v: 'stage', blur: 8, cam: 'push', tint: NIGHT, tintAmt: 0.4, chars: [{k: 'tess', x: 960, y: 1640, s: 2.15, e: 'neutral', prop: 'paper', look: 0.2, orb: plain(0.6), seed: 69}], fx: {dust: 20, rays: true}},
  {s: 384, env: 'audit', v: 'stage', blur: 9, cam: 'drift', tint: NIGHT, tintAmt: 0.4, chars: [
    {k: 'hero', x: 520, y: 1500, s: 2.0, e: 'happy', talk: true, seed: 70},
    {k: 'tess', x: 1400, y: 1560, s: 2.05, e: 'neutral', look: -0.5, seed: 71},
  ]},
  {s: 392, env: 'audit', v: 'stage', blur: 9, cam: 'push', tint: NIGHT, tintAmt: 0.4, chars: [
    {k: 'tess', x: 820, y: 1670, s: 2.2, e: 'smile', talk: true, look: 0.2, seed: 72},
  ], fx: {dust: 20}},
  {s: 400, env: 'notebook', v: 'zoom', cam: 'push', tint: WARM, tintAmt: 0.15, chars: []},
  {s: 408, env: 'audit', v: 'stage', blur: 20, cam: 'pull', tint: NIGHT, tintAmt: 0.35, chars: [{k: 'hero', x: 1250, y: 1610, s: 2.25, e: 'unamused', look: -0.3, seed: 73}], fx: {bokeh: true, dust: 30}},

  // ---------- THE AUDIENCE: a theatre full of golden lights ----------
  {s: 416, env: 'audience', v: 'dense', blur: 3, cam: 'push', tint: PURPLE, tintAmt: 0.25, chars: [
    {k: 'glasses', x: 560, y: 1420, s: 1.5, e: 'smile', orb: plain(0.8), seed: 74},
    {k: 'ginger', x: 1000, y: 1540, s: 1.8, e: 'happy', orb: plain(0.8), seed: 75},
    {k: 'kid', x: 1450, y: 1380, s: 1.4, e: 'neutral', orb: plain(0.8), seed: 76},
  ]},
  {s: 424, env: 'audience', v: 'wide', blur: 1, cam: 'push', tint: PURPLE, tintAmt: 0.3, vig: 0.85, chars: [{k: 'hero', x: 960, y: 560, s: 0.3, e: 'neutral', seed: 77, orb: plain(0.9)}], fx: {dust: 30, rays: true}},
  {s: 432, env: 'audience', v: 'dense', blur: 5, cam: 'drift', tint: PURPLE, tintAmt: 0.25, chars: [{k: 'glasses', x: 860, y: 1520, s: 1.7, e: 'laugh', orb: plain(0.9), seed: 78}], fx: {bokeh: true}},
  {s: 440, env: 'spot', v: 'wide', cam: 'push', chars: [{k: 'hero', x: 960, y: 1010, s: 0.66, e: 'neutral', prop: 'guitar', orb: plain(0.8), seed: 79}], fx: {dust: 20}},
  {s: 448, env: 'audience', v: 'wide', blur: 2, cam: 'pull', tint: PURPLE, tintAmt: 0.35, vig: 0.9, chars: [{k: 'hero', x: 960, y: 420, s: 0.25, e: 'neutral', prop: 'guitar', seed: 80}], fx: {rays: true, dust: 36}},
  {s: 456, env: 'audience', v: 'dense', blur: 15, cam: 'drift', tint: WARM, tintAmt: 0.2, chars: [{k: 'ginger', x: 960, y: 1840, s: 2.5, e: 'closed', orb: tm('0:00:33', 0.9), seed: 81}], fx: {bokeh: true, dust: 40}},
  {s: 464, env: 'spot', v: 'close', cam: 'push', chars: [{k: 'hero', x: 960, y: 1640, s: 2.25, e: 'smirk', seed: 82}], fx: {dust: 24}},
  {s: 472, env: 'audit', v: 'stage', blur: 0, cam: 'push', tint: NIGHT, tintAmt: 0.5, chars: [{k: 'tess', x: 960, y: 760, s: 0.38, e: 'neutral', orb: plain(0.9), seed: 83}], fx: {dust: 20}},
  {s: 480, env: 'audit', v: 'stage', blur: 0, cam: 'rise', tint: NIGHT, tintAmt: 0.5, vig: 0.9, chars: [{k: 'hero', x: 960, y: 700, s: 0.24, e: 'neutral', seed: 84}], fx: {dust: 20}},

  // ---------- PROM ----------
  {s: 488, env: 'hall', blur: 11, cam: 'push', tint: COOL, chars: [{k: 'mia', x: 720, y: 1740, s: 2.4, e: 'closed', orb: ymd('2 DAYS · 18 HOURS', '18:00:17', 0.55), seed: 85}], fx: {dust: 20, bokeh: true}},
  {s: 496, env: 'cafe', blur: 9, cam: 'pull', tint: COOL, chars: [
    {k: 'hero', x: 780, y: 1300, s: 1.55, e: 'smile', seed: 86},
    {k: 'mia', x: 1330, y: 1340, s: 1.6, e: 'smile', prop: 'prom', orb: plain(0.7), seed: 87},
  ], table: 920},
  {s: 504, env: 'notebook', v: 'list', cam: 'drift', tint: WARM, tintAmt: 0.15, chars: []},
  {s: 512, env: 'hall', v: 'doors', blur: 0, cam: 'push', tint: WARM, tintAmt: 0.12, chars: [
    {k: 'ginger', x: 860, y: 780, s: 0.42, e: 'neutral', seed: 88}, {k: 'blond', x: 930, y: 760, s: 0.4, e: 'neutral', seed: 89},
    {k: 'spiky', x: 1000, y: 770, s: 0.41, e: 'neutral', seed: 90}, {k: 'glasses', x: 1070, y: 760, s: 0.4, e: 'neutral', seed: 91},
    {k: 'plaid', x: 1130, y: 765, s: 0.4, e: 'neutral', seed: 92},
  ], fx: {dust: 20}},
  {s: 520, env: 'house', blur: 0, cam: 'push', tint: NIGHT, tintAmt: 0.4, vig: 0.9, chars: [], fx: {dust: 14, snow: true}},
  {s: 528, env: 'hall', blur: 10, cam: 'push', tint: COOL, chars: [{k: 'mia', x: 700, y: 1770, s: 2.45, e: 'laugh', orb: live(18 * 60 + 58, -1, 0.9), seed: 93}], fx: {dust: 20, bokeh: true}},
  {s: 536, env: 'hall', blur: 5, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 640, y: 1280, s: 1.5, e: 'unamused', prop: 'violin', seed: 94},
    {k: 'mia', x: 1260, y: 1330, s: 1.55, e: 'smile', prop: 'bluebook', pose: 'point', look: -0.2, seed: 95},
  ]},
  {s: 544, env: 'cafe', blur: 3, cam: 'push', tint: COOL, chars: [{k: 'lunch', x: 960, y: 1340, s: 1.55, e: 'unamused', pose: 'wave', sit: true, seed: 96}], table: 940, fx: {dust: 20}},
  {s: 552, env: 'hall', blur: 0, cam: 'push', tint: COOL, chars: [
    {k: 'kid', x: 800, y: 780, s: 0.4, e: 'neutral', bob: 9, seed: 97},
    {k: 'goalie', x: 1100, y: 800, s: 0.5, e: 'neutral', bob: 8, seed: 98},
    {k: 'hero', x: 1420, y: 1560, s: 2.1, back: true, e: 'neutral', seed: 99},
  ]},
  {s: 560, env: 'notebook', v: 'list', cam: 'push', z: 1.1, tint: WARM, tintAmt: 0.1, chars: []},

  // ---------- CLASSROOM / BUS home ----------
  {s: 568, env: 'class', blur: 4, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 640, y: 1290, s: 1.45, e: 'unamused', sit: true, pose: 'sit', seed: 100},
    {k: 'tess', x: 1280, y: 1290, s: 1.45, e: 'unamused', sit: true, pose: 'sit', seed: 101},
  ], table: 960, fx: {dust: 20}},
  {s: 576, env: 'class', blur: 10, cam: 'push', tint: COOL, chars: [
    {k: 'hero', x: 220, y: 1500, s: 2.0, e: 'neutral', look: 0.7, seed: 102},
    {k: 'tess', x: 1130, y: 1640, s: 2.15, e: 'unamused', seed: 103},
  ]},
  {s: 584, env: 'study', v: '3', cam: 'push', src: 'Eastwick & Hunt, 2014', tint: COOL, chars: []},
  {s: 592, env: 'street', v: 'stop', blur: 3, cam: 'push', tint: WARM, tintAmt: 0.1, chars: [{k: 'tess', x: 760, y: 1320, s: 1.65, e: 'neutral', look: 0.25, seed: 104}], fx: {dust: 24}},
  {s: 600, env: 'street', v: 'stop', blur: 12, cam: 'pull', tint: WARM, tintAmt: 0.12, chars: [{k: 'tess', x: 900, y: 1660, s: 2.25, e: 'smile', seed: 105}], fx: {dust: 24, bokeh: true}},
  {s: 608, env: 'bus', v: 'dusk', blur: 3, cam: 'panR', tint: WARM, tintAmt: 0.12, chars: [{k: 'hero', x: 1140, y: 1120, s: 0.9, e: 'unamused', look: -0.2, seed: 106}]},
  {s: 616, env: 'speed', trans: 'whip', cam: 'still', chars: [], tint: PURPLE, tintAmt: 0.1},
  {s: 624, env: 'bus', v: 'dusk', blur: 10, cam: 'push', tint: WARM, tintAmt: 0.1, chars: [{k: 'hero', x: 1100, y: 1470, s: 1.95, e: 'unamused', look: -0.3, seed: 107}], fx: {dust: 18}},
  {s: 632, env: 'notebook', v: 'tess', cam: 'push', tint: PURPLE, tintAmt: 0.2, chars: []},
  {s: 640, env: 'bus', v: 'dusk', blur: 14, cam: 'push', tint: WARM, tintAmt: 0.1, chars: [{k: 'hero', x: 720, y: 1930, s: 2.85, e: 'unamused', look: 0.1, seed: 108}]},

  // ---------- REHEARSAL REPLAY / spotlight tests ----------
  {s: 648, env: 'audit', v: 'stage', blur: 0, cam: 'push', tint: NIGHT, tintAmt: 0.4, chars: [{k: 'tess', x: 960, y: 760, s: 0.32, e: 'neutral', orb: plain(0.9), seed: 109}], fx: {dust: 20}},
  {s: 656, env: 'four', cam: 'push', chars: []},
  {s: 664, env: 'phone', v: 'stage', cam: 'drift', tint: NIGHT, tintAmt: 0.2, chars: [], fx: {dust: 16}},
  {s: 672, env: 'street', blur: 0, cam: 'push', tint: WARM, tintAmt: 0.1, chars: [{k: 'hero', x: 960, y: 1030, s: 0.82, e: 'neutral', bob: 7, seed: 110}], fx: {dust: 20}},
  {s: 680, env: 'audit', v: 'stage', blur: 8, cam: 'push', tint: NIGHT, tintAmt: 0.4, chars: [{k: 'tess', x: 700, y: 1610, s: 2.05, e: 'smile', talk: true, look: 0.2, seed: 111}], fx: {dust: 20, rays: true}},
  {s: 688, env: 'audit', v: 'stage', blur: 10, cam: 'drift', tint: NIGHT, tintAmt: 0.4, chars: [{k: 'tess', x: 900, y: 1840, s: 2.45, e: 'closed', seed: 112}]},
  {s: 696, env: 'bus', v: 'night', blur: 10, cam: 'push', tint: NIGHT, tintAmt: 0.35, chars: [
    {k: 'tess', x: 640, y: 1570, s: 2.1, e: 'sleepy', tilt: 5, seed: 113},
    {k: 'hero', x: 1250, y: 1590, s: 2.1, e: 'unamused', look: -0.2, seed: 114},
  ], fx: {dust: 20, snow: true}},
  {s: 704, env: 'audit', v: 'stage', blur: 8, cam: 'panL', tint: NIGHT, tintAmt: 0.45, chars: [
    {k: 'hero', x: 450, y: 1330, s: 1.65, e: 'unamused', seed: 115},
    {k: 'tess', x: 1450, y: 1330, s: 1.65, e: 'unamused', look: -0.5, seed: 116},
  ]},
  {s: 712, env: 'spot', v: 'wide', cam: 'push', chars: [{k: 'hero', x: 960, y: 1110, s: 0.95, e: 'neutral', prop: 'guitar', orb: plain(0.7), seed: 117}], fx: {dust: 20}},
  {s: 720, env: 'audit', v: 'stage', blur: 8, cam: 'push', tint: NIGHT, tintAmt: 0.4, chars: [{k: 'tess', x: 1000, y: 1570, s: 1.95, e: 'neutral', seed: 118}], fx: {dust: 20, rays: true}},
  {s: 728, env: 'spot', v: 'close', cam: 'push', tint: NIGHT, tintAmt: 0.2, chars: [{k: 'hero', x: 960, y: 1600, s: 1.55, e: 'sad', orb: plain(0.8), seed: 119}], fx: {dust: 20}},
  {s: 736, env: 'spot', v: 'close', cam: 'pull', tint: NIGHT, tintAmt: 0.2, chars: [{k: 'hero', x: 960, y: 1240, s: 1.15, e: 'sad', orb: plain(0.7), seed: 120}], fx: {dust: 20}},
  {s: 744, env: 'class', v: 'empty', blur: 0, cam: 'push', tint: COOL, chars: [], fx: {dust: 24, rays: true}},

  // ---------- FINALE: bus ride home ----------
  {s: 752, env: 'street', v: 'stop', blur: 0, cam: 'push', tint: WARM, tintAmt: 0.1, chars: [{k: 'hero', x: 1130, y: 1010, s: 0.6, e: 'neutral', seed: 121}], fx: {dust: 20}},
  {s: 760, env: 'bus', v: 'dusk', blur: 6, cam: 'push', tint: WARM, tintAmt: 0.08, chars: [
    {k: 'tess', x: 700, y: 1420, s: 1.8, e: 'neutral', look: 0.55, seed: 122},
    {k: 'glasses', x: 1480, y: 1330, s: 1.4, e: 'smile', seed: 123},
    {k: 'ginger', x: 1780, y: 1330, s: 1.4, e: 'neutral', seed: 124},
  ], fx: {dust: 20}},
  {s: 768, env: 'bus', v: 'dusk', blur: 7, cam: 'still', tint: '#bcc4ee', tintAmt: 0.2, chars: [], fx: {dust: 20}, vig: 0.4, title: {at: 'center', style: 'outline', lines: [
    {text: '0 years', size: 92}, {text: '0 months', size: 92}, {text: '0 days', size: 92},
  ]}},
  {s: 776, env: 'galaxy', cam: 'push', src: undefined, chars: [], fx: {dust: 10}},
  {s: 784, env: 'bus', v: 'night', blur: 4, cam: 'push', tint: NIGHT, tintAmt: 0.3, chars: [
    {k: 'tess', x: 740, y: 1250, s: 1.5, e: 'closed', tilt: 5, seed: 125},
    {k: 'hero', x: 1130, y: 1230, s: 1.5, e: 'sleepy', seed: 126},
  ], fx: {dust: 20, snow: true}},
  {s: 792, env: 'bus', v: 'night', blur: 10, cam: 'push', tint: NIGHT, tintAmt: 0.3, chars: [{k: 'tess', x: 1400, y: 1890, s: 2.7, e: 'smirk', look: 0.8, seed: 127}], fx: {dust: 20, snow: true}},
  {s: 800, env: 'bus', v: 'night', blur: 6, cam: 'drift', tint: NIGHT, tintAmt: 0.25, chars: [
    {k: 'tess', x: 520, y: 1730, s: 2.05, e: 'smile', orb: tm('0:00:01', 0.9), seed: 128},
    {k: 'hero', x: 1480, y: 1770, s: 2.05, e: 'surprised', seed: 129},
  ], fx: {dust: 24}},
  {s: 808, env: 'bus', v: 'night', blur: 6, cam: 'push', tint: NIGHT, tintAmt: 0.2, chars: [
    {k: 'tess', x: 700, y: 1580, s: 2.0, e: 'smile', orb: live(4, -1, 0.8), seed: 130},
    {k: 'hero', x: 1230, y: 1590, s: 2.1, e: 'smirk', seed: 131},
  ], fx: {dust: 24}},
  {s: 816, env: 'street', v: 'stop', blur: 0, cam: 'push', tint: NIGHT, tintAmt: 0.35, vig: 0.8, chars: [
    {k: 'hero', x: 760, y: 1000, s: 0.62, e: 'neutral', orb: ymd('2 YEARS · 8 MONTHS · 7 DAYS', '19:56:11', 0.8), seed: 132},
    {k: 'tess', x: 1130, y: 1030, s: 0.58, e: 'neutral', orb: live(11, -1, 0.8), seed: 133},
  ], fx: {dust: 26}, title: {at: 'topleft', lines: [
    {text: 'Do you tell them?', size: 44}, {text: 'Or do you say,', size: 44}, {text: '“Not …', size: 44},
  ]}},
];

export const TOTAL_SECONDS = 829;

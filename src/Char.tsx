import React from 'react';
import {FPS, PAL, fmtHMS, rnd} from './lib';

export type Expr =
  | 'neutral' | 'smirk' | 'smile' | 'happy' | 'surprised' | 'sleepy'
  | 'sad' | 'unamused' | 'laugh' | 'wink' | 'closed' | 'blush';
export type Pose = 'down' | 'hip' | 'hold' | 'wave' | 'cross' | 'point' | 'sit' | 'book';
export type OrbSpec = {
  /** static label e.g. "0:00:05" */
  label?: string;
  /** live timer: starts at `from` seconds, direction +1/-1 */
  live?: {from: number; dir: 1 | -1};
  /** "3 YEARS · 2 MONTHS · 11 DAYS" style */
  ymd?: string;
  sub?: string;
  size?: number;
  hide?: boolean;
};

type Preset = {
  hair: 'curl' | 'bunfringe' | 'long' | 'short' | 'spiky' | 'bob' | 'none' | 'messy' | 'bun';
  hairC: string;
  top: string;
  shade: string;
  pants: string;
  style: 'hoodie' | 'jacket' | 'cardigan' | 'plaid' | 'tee';
  glasses?: boolean;
  pencil?: boolean;
};

export const PRESETS: Record<string, Preset> = {
  hero: {hair: 'curl', hairC: '#d9d5e6', top: '#e2a62a', shade: '#b27f18', pants: '#3a4572', style: 'hoodie'},
  tess: {hair: 'bunfringe', hairC: '#6b4a38', top: '#1f7a62', shade: '#145546', pants: '#232d38', style: 'jacket', pencil: true},
  mia: {hair: 'long', hairC: '#b4693b', top: '#c8423f', shade: '#8f2d2c', pants: '#3a4572', style: 'cardigan'},
  goalie: {hair: 'short', hairC: '#4a3326', top: '#7d9150', shade: '#566a33', pants: '#3a4572', style: 'jacket'},
  plaid: {hair: 'messy', hairC: '#5a3b2c', top: '#a8453a', shade: '#7a2f27', pants: '#2b3350', style: 'plaid'},
  blond: {hair: 'long', hairC: '#e0b94e', top: '#8c8fa8', shade: '#666982', pants: '#3a4572', style: 'tee'},
  glasses: {hair: 'bob', hairC: '#5a4030', top: '#7a56a8', shade: '#563a80', pants: '#2b3350', style: 'tee', glasses: true},
  spiky: {hair: 'spiky', hairC: '#1f1f29', top: '#7d8cae', shade: '#5a6788', pants: '#2b3350', style: 'hoodie'},
  ginger: {hair: 'short', hairC: '#c7662f', top: '#8a6bb5', shade: '#664a90', pants: '#2b3350', style: 'tee'},
  kid: {hair: 'short', hairC: '#3b2c27', top: '#5d6b8d', shade: '#44506e', pants: '#2b3350', style: 'tee'},
  lunch: {hair: 'messy', hairC: '#e6c75a', top: '#a9a7b9', shade: '#7f7d94', pants: '#2b3350', style: 'tee'},
};

export type CharProps = {
  kind?: keyof typeof PRESETS | string;
  x: number;
  y: number;
  s?: number;
  flip?: boolean;
  expr?: Expr;
  look?: number; // -1..1 horizontal facing
  talk?: boolean;
  back?: boolean;
  pose?: Pose;
  tilt?: number;
  prop?: 'violin' | 'guitar' | 'book' | 'prom' | 'bluebook' | 'paper';
  sit?: boolean; // torso only (hidden behind table)
  orb?: OrbSpec | null;
  seed?: number;
  sparkle?: boolean;
  glow?: string; // rim light colour
  dim?: number; // 0..1 darkness overlay
  bob?: number; // walking bob
  frame: number;
};

const OL = PAL.ink;
const POSES: Record<Pose, {L: [number, number]; R: [number, number]}> = {
  down: {L: [6, 3], R: [6, 3]},
  hip: {L: [38, -22], R: [38, -22]},
  hold: {L: [24, -100], R: [24, -100]},
  wave: {L: [6, 3], R: [62, 150]},
  cross: {L: [10, -125], R: [10, -125]},
  point: {L: [6, 3], R: [78, 78]},
  sit: {L: [22, -70], R: [22, -70]},
  book: {L: [20, -85], R: [28, -60]},
};

const dir = (side: number, a: number): [number, number] => {
  const r = (a * Math.PI) / 180;
  return [side * Math.sin(r), Math.cos(r)];
};

const Arm: React.FC<{side: number; a1: number; a2: number; color: string; shade: string; sit?: boolean}> = ({side, a1, a2, color, shade, sit}) => {
  const sx = side * 76;
  const sy = -378;
  const [d1x, d1y] = dir(side, a1);
  const ex = sx + d1x * 98;
  const ey = sy + d1y * 98;
  const [d2x, d2y] = dir(side, a2);
  const hx = ex + d2x * 92;
  const hy = ey + d2y * 92;
  return (
    <g>
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={OL} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${sx} ${sy} L${ex} ${ey} L${hx} ${hy}`} stroke={color} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={`M${ex} ${ey} L${hx} ${hy}`} stroke={shade} strokeOpacity={0.35} strokeWidth={10} strokeLinecap="round" fill="none" />
      <circle cx={hx + d2x * 8} cy={hy + d2y * 8} r={sit ? 19 : 21} fill={PAL.skin} stroke={OL} strokeWidth={6} />
    </g>
  );
};

const Eye: React.FC<{x: number; open: number; kind: Expr; side: number}> = ({x, open, kind, side}) => {
  const y = -492;
  if (kind === 'happy' || kind === 'laugh') {
    return <path d={`M${x - 15} ${y + 6} Q${x} ${y - 16} ${x + 15} ${y + 6}`} stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
  if (kind === 'closed' || (kind === 'wink' && side > 0) || kind === 'sleepy') {
    return <path d={`M${x - 15} ${y - 2} Q${x} ${y + 12} ${x + 15} ${y - 2}`} stroke={OL} strokeWidth={7} fill="none" strokeLinecap="round" />;
  }
  const ry = (kind === 'surprised' ? 19 : 13.5) * open;
  const lid = kind === 'smirk' || kind === 'unamused' || kind === 'blush' ? 0.42 : 0;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={kind === 'surprised' ? 13 : 10} ry={Math.max(1.5, ry)} fill={OL} />
      <ellipse cx={x + 3} cy={y - ry * 0.35} rx={3.4} ry={Math.max(0.8, ry * 0.26)} fill="#fff" opacity={0.9} />
      {lid > 0 && <rect x={x - 16} y={y - 18} width={32} height={18 * lid * 2 - 4 + 8} fill={PAL.skin} />}
      {lid > 0 && <path d={`M${x - 15} ${y - 18 + 18 * lid * 2 + 4} L${x + 15} ${y - 18 + 18 * lid * 2 + 4}`} stroke={OL} strokeWidth={6} strokeLinecap="round" />}
    </g>
  );
};

const Mouth: React.FC<{kind: Expr; talk: boolean; f: number}> = ({kind, talk, f}) => {
  const y = -440;
  if (talk) {
    const o = 0.25 + 0.75 * Math.abs(Math.sin(f * 0.9) * Math.cos(f * 0.37));
    return (
      <g>
        <ellipse cx={0} cy={y + 4} rx={16 + o * 4} ry={3 + o * 14} fill="#3a1218" stroke={OL} strokeWidth={5} />
        {o > 0.5 && <ellipse cx={0} cy={y + 10 + o * 4} rx={9} ry={4} fill="#d8566a" />}
      </g>
    );
  }
  switch (kind) {
    case 'smile':
    case 'blush':
      return <path d={`M-22 ${y - 2} Q0 ${y + 22} 22 ${y - 2}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case 'smirk':
      return <path d={`M-18 ${y + 6} Q4 ${y + 10} 22 ${y - 8}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case 'happy':
    case 'laugh':
    case 'wink':
      return (
        <g>
          <path d={`M-26 ${y - 6} Q0 ${y + 4} 26 ${y - 6} Q22 ${y + 34} 0 ${y + 34} Q-22 ${y + 34} -26 ${y - 6} Z`} fill="#3a1218" stroke={OL} strokeWidth={5} strokeLinejoin="round" />
          <ellipse cx={0} cy={y + 24} rx={12} ry={6} fill="#e0627a" />
        </g>
      );
    case 'surprised':
      return <ellipse cx={0} cy={y + 8} rx={10} ry={13} fill="#3a1218" stroke={OL} strokeWidth={5} />;
    case 'sad':
      return <path d={`M-18 ${y + 12} Q0 ${y - 6} 18 ${y + 12}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />;
    case 'sleepy':
      return <path d={`M-12 ${y + 4} Q0 ${y + 10} 12 ${y + 4}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />;
    default:
      return <path d={`M-14 ${y + 4} L14 ${y + 4}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />;
  }
};

const Brows: React.FC<{kind: Expr; f: number}> = ({kind, f}) => {
  const y = -526;
  const bob = Math.sin(f / 18) * 1.5;
  const L = (a: number, b: number, c: number, d: number, key: string) => (
    <path key={key} d={`M${a} ${b + bob} Q${(a + c) / 2} ${Math.min(b, d) + bob - 8} ${c} ${d + bob}`} stroke={OL} strokeWidth={6} fill="none" strokeLinecap="round" />
  );
  switch (kind) {
    case 'surprised':
      return <g>{L(-52, y - 14, -18, y - 20, 'l')}{L(18, y - 20, 52, y - 14, 'r')}</g>;
    case 'smirk':
      return <g>{L(-52, y + 4, -18, y, 'l')}{L(18, y - 14, 52, y - 6, 'r')}</g>;
    case 'unamused':
      return <g>{L(-52, y + 2, -18, y + 8, 'l')}{L(18, y + 8, 52, y + 2, 'r')}</g>;
    case 'sad':
      return <g>{L(-52, y + 6, -18, y - 6, 'l')}{L(18, y - 6, 52, y + 6, 'r')}</g>;
    case 'happy':
    case 'laugh':
      return <g>{L(-52, y - 4, -18, y - 12, 'l')}{L(18, y - 12, 52, y - 4, 'r')}</g>;
    case 'sleepy':
    case 'closed':
      return null;
    default:
      return <g>{L(-50, y, -18, y - 6, 'l')}{L(18, y - 6, 50, y, 'r')}</g>;
  }
};

const HairBack: React.FC<{p: Preset}> = ({p}) => {
  if (p.hair === 'long')
    return <path d={`M-108 -520 Q-130 -430 -118 -330 Q-60 -300 0 -310 Q60 -300 118 -330 Q130 -430 108 -520 Q0 -620 -108 -520 Z`} fill={p.hairC} stroke={OL} strokeWidth={7} strokeLinejoin="round" />;
  if (p.hair === 'bob')
    return <path d={`M-108 -520 Q-122 -440 -108 -400 Q-60 -388 0 -392 Q60 -388 108 -400 Q122 -440 108 -520 Q0 -620 -108 -520 Z`} fill={p.hairC} stroke={OL} strokeWidth={7} strokeLinejoin="round" />;
  return null;
};

const HairFront: React.FC<{p: Preset; f: number; seed: number}> = ({p, f, seed}) => {
  const c = p.hairC;
  const sw = {stroke: OL, strokeWidth: 7, strokeLinejoin: 'round' as const};
  switch (p.hair) {
    case 'curl': {
      const rot = Math.sin(f / 14 + seed) * 5 + Math.sin(f / 5.3) * 1.5;
      return (
        <g transform={`rotate(${rot} 0 -590)`}>
          <path d="M0 -586 C0 -615 18 -626 28 -642 C40 -660 20 -676 6 -666 C-4 -659 3 -645 13 -648" stroke={OL} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      );
    }
    case 'bunfringe':
      return (
        <g>
          <circle cx={84} cy={-584} r={30} fill={c} {...sw} />
          {true && (
            <g>
              <path d="M70 -588 L120 -650" stroke={OL} strokeWidth={13} strokeLinecap="round" />
              <path d="M70 -588 L120 -650" stroke="#e9c34a" strokeWidth={7} strokeLinecap="round" />
              <path d="M113 -641 L120 -650" stroke="#e58aa0" strokeWidth={8} strokeLinecap="round" />
            </g>
          )}
          <path d="M-98 -495 A98 98 0 0 1 98 -495 Q74 -540 0 -536 Q-74 -540 -98 -495 Z" fill={c} {...sw} />
          <path d="M-40 -540 Q-10 -560 30 -545" stroke="#fff" strokeOpacity={0.18} strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      );
    case 'bun':
      return (
        <g>
          <circle cx={0} cy={-604} r={32} fill={c} {...sw} />
          <path d="M-98 -495 A98 98 0 0 1 98 -495 Q60 -535 0 -530 Q-60 -535 -98 -495 Z" fill={c} {...sw} />
        </g>
      );
    case 'long':
      return <path d="M-98 -495 A98 98 0 0 1 98 -495 Q76 -535 18 -552 Q-40 -526 -98 -450 Z" fill={c} {...sw} />;
    case 'short':
      return <path d="M-98 -495 A98 98 0 0 1 98 -495 Q92 -530 66 -516 L40 -542 L12 -516 L-20 -542 L-50 -512 L-80 -530 Q-92 -515 -98 -495 Z" fill={c} {...sw} />;
    case 'messy':
      return <path d="M-100 -495 A100 100 0 0 1 100 -495 Q98 -545 70 -526 Q50 -568 22 -530 Q-6 -574 -34 -528 Q-64 -556 -76 -520 Q-96 -516 -100 -495 Z" fill={c} {...sw} />;
    case 'spiky':
      return (
        <path
          d="M-98 -470 L-112 -560 L-70 -534 L-60 -620 L-24 -552 L0 -632 L26 -552 L62 -620 L72 -534 L112 -560 L98 -470 Q70 -520 0 -524 Q-70 -520 -98 -470 Z"
          fill={c}
          {...sw}
        />
      );
    case 'bob':
      return <path d="M-100 -495 A100 100 0 0 1 100 -495 Q84 -544 0 -540 Q-84 -544 -100 -495 Z" fill={c} {...sw} />;
    default:
      return null;
  }
};

const Orb: React.FC<{spec: OrbSpec; f: number; seed: number}> = ({spec, f, seed}) => {
  if (spec.hide) return null;
  const t = f / FPS;
  const bob = Math.sin(t * 2.2 + seed) * 7;
  const pulse = 0.85 + Math.sin(t * 3.1 + seed) * 0.15;
  const size = spec.size ?? 1;
  let label = spec.label;
  if (spec.live) label = fmtHMS(spec.live.from + spec.live.dir * t);
  return (
    <g transform={`translate(0 ${-700 + bob}) scale(${size})`}>
      <circle r={120} fill="url(#orbHalo)" opacity={0.75 * pulse} />
      <circle r={30} fill="url(#orbCore)" />
      <circle r={13} fill="#fff7d6" opacity={0.95} />
      {[0, 1, 2].map((i) => {
        const a = t * 1.3 + i * 2.1 + seed;
        return <circle key={i} cx={Math.cos(a) * (46 + i * 8)} cy={Math.sin(a * 1.2) * (30 + i * 6)} r={3.2} fill="#ffe9a0" opacity={0.7} />;
      })}
      {spec.ymd && (
        <text y={72} textAnchor="middle" fontFamily="Montserrat, sans-serif" fontWeight={800} fontSize={34} fill="#f3f0ea" stroke="#16121b" strokeWidth={5} paintOrder="stroke" letterSpacing={1}>
          {spec.ymd}
        </text>
      )}
      {spec.sub && (
        <text y={spec.ymd ? 106 : 72} textAnchor="middle" fontFamily="Roboto, sans-serif" fontWeight={700} fontSize={26} fill="#f3f0ea" stroke="#16121b" strokeWidth={4} paintOrder="stroke">
          {spec.sub}
        </text>
      )}
      {label && (
        <text y={86} textAnchor="middle" fontFamily="Roboto, sans-serif" fontWeight={900} fontSize={64} fill="#f4f0e6" stroke="#2a2430" strokeWidth={10} paintOrder="stroke" letterSpacing={1}>
          {label}
        </text>
      )}
    </g>
  );
};

const Prop: React.FC<{kind: string}> = ({kind}) => {
  switch (kind) {
    case 'violin':
      return (
        <g transform="translate(-150 -60) rotate(-78)">
          <path d="M0 0 Q-40 -30 -34 -70 Q-30 -100 -4 -104 Q-30 -130 -20 -170 Q0 -200 30 -170 Q40 -130 14 -104 Q40 -100 38 -70 Q40 -30 0 0 Z" fill="#17352b" stroke={OL} strokeWidth={6} />
          <path d="M-14 -60 L16 -60 M-16 -140 L18 -140" stroke="#2b5545" strokeWidth={6} />
        </g>
      );
    case 'guitar':
      return (
        <g transform="translate(130 -150) rotate(28)">
          <ellipse cx={0} cy={0} rx={62} ry={74} fill="#c47a2c" stroke={OL} strokeWidth={6} />
          <circle cx={0} cy={0} r={18} fill="#2a1a10" />
          <rect x={-9} y={-190} width={18} height={120} fill="#5c3a22" stroke={OL} strokeWidth={5} />
        </g>
      );
    case 'book':
      return <rect x={-40} y={-300} width={80} height={104} rx={6} fill="#5a6aa8" stroke={OL} strokeWidth={6} />;
    case 'bluebook':
      return <rect x={-26} y={-250} width={60} height={78} rx={5} fill="#2c4b97" stroke={OL} strokeWidth={5} />;
    case 'prom':
      return (
        <g transform="translate(40 -270)">
          <rect x={-40} y={-50} width={80} height={104} rx={6} fill="#4a2c6b" stroke={OL} strokeWidth={5} />
          <text y={8} textAnchor="middle" fontFamily="Montserrat" fontWeight={800} fontSize={22} fill="#ffe9f2">PROM</text>
        </g>
      );
    case 'paper':
      return <rect x={-34} y={-290} width={70} height={90} fill="#f1e9d2" stroke={OL} strokeWidth={4} transform="rotate(8 0 -250)" />;
    default:
      return null;
  }
};

export const Char: React.FC<CharProps> = (p) => {
  const pr = PRESETS[p.kind ?? 'hero'] ?? PRESETS.hero;
  const f = p.frame;
  const seed = p.seed ?? 0;
  const s = p.s ?? 1;
  const expr = p.expr ?? 'neutral';
  const look = p.look ?? 0;
  const breathe = 1 + Math.sin(f / 22 + seed) * 0.008;
  const headBob = Math.sin(f / 31 + seed * 2) * 3;
  const sway = Math.sin(f / 47 + seed) * 1.4 + (p.tilt ?? 0);
  // blink
  const per = 96 + Math.floor(rnd(seed + 3) * 50);
  const bf = (f + Math.floor(rnd(seed + 9) * per)) % per;
  const open = bf < 5 ? Math.abs(bf - 2.5) / 2.5 * 0.9 + 0.1 : 1;
  const pose = POSES[p.pose ?? 'down'];
  const wig = Math.sin(f / 19 + seed) * 3;
  const talkSwing = p.talk ? Math.sin(f / 6.5) * 10 : 0;
  const walk = p.bob ? Math.sin(f / p.bob) * 6 : 0;
  const faceShift = look * 40;
  const faceScale = 1 - Math.abs(look) * 0.18;
  const sitLegs = !p.sit;
  const cheeks = expr === 'blush' || expr === 'smile' || expr === 'smirk' || expr === 'happy';
  const gl = p.glow;
  return (
    <g transform={`translate(${p.x} ${p.y + walk}) scale(${s}) rotate(${sway} 0 0)`}>
      <g transform={`scale(${p.flip ? -1 : 1} 1)`}>
        {gl && <ellipse cx={0} cy={-300} rx={140} ry={360} fill={gl} opacity={0.08} />}
        {/* legs */}
        {sitLegs && (
          <g>
            {[-30, 30].map((x, i) => (
              <g key={i}>
                <rect x={x - 24} y={-212} width={48} height={196} rx={16} fill={pr.pants} stroke={OL} strokeWidth={7} />
                <ellipse cx={x + (i ? 6 : -6)} cy={-8} rx={36} ry={15} fill="#26212d" stroke={OL} strokeWidth={6} />
              </g>
            ))}
          </g>
        )}
        {/* torso */}
        <g transform={`scale(${breathe} ${breathe}) `}>
          {p.prop === 'violin' && <Prop kind="violin" />}
          <path
            d={p.sit ? 'M-80 -392 Q-86 -300 -72 -214 L72 -214 Q86 -300 80 -392 Q0 -424 -80 -392 Z' : 'M-80 -392 Q-86 -300 -68 -200 L68 -200 Q86 -300 80 -392 Q0 -424 -80 -392 Z'}
            fill={pr.top}
            stroke={OL}
            strokeWidth={7}
            strokeLinejoin="round"
          />
          <path d="M-70 -300 Q-76 -250 -64 -210 L-40 -212 Q-48 -260 -46 -330 Z" fill={pr.shade} opacity={0.35} />
          {pr.style === 'hoodie' && (
            <g>
              <path d="M-52 -394 Q0 -352 52 -394 Q0 -420 -52 -394 Z" fill={pr.shade} stroke={OL} strokeWidth={6} />
              <path d="M-14 -372 L-18 -318 M14 -372 L18 -318" stroke="#f4efe2" strokeWidth={4} strokeLinecap="round" />
              <path d="M-52 -268 L52 -268 L60 -214 L-60 -214 Z" fill={pr.shade} opacity={0.5} stroke={OL} strokeWidth={5} strokeLinejoin="round" />
            </g>
          )}
          {pr.style === 'jacket' && (
            <g>
              <path d="M-28 -396 L0 -330 L28 -396" fill="#101820" stroke={OL} strokeWidth={5} />
              <path d="M0 -330 L0 -204" stroke={OL} strokeWidth={5} />
              <path d="M-56 -400 L-8 -334 L-34 -388 Z M56 -400 L8 -334 L34 -388 Z" fill={pr.shade} stroke={OL} strokeWidth={4} />
            </g>
          )}
          {pr.style === 'cardigan' && (
            <g>
              <path d="M-30 -396 L0 -318 L30 -396 Z" fill="#f2eef8" stroke={OL} strokeWidth={5} />
              <circle cx={0} cy={-280} r={5} fill="#f6d6a0" /><circle cx={0} cy={-240} r={5} fill="#f6d6a0" />
            </g>
          )}
          {pr.style === 'plaid' && (
            <g stroke={pr.shade} strokeWidth={6} opacity={0.75}>
              {[-50, -20, 10, 40].map((x) => <path key={x} d={`M${x} -392 L${x} -204`} />)}
              {[-350, -310, -270, -230].map((y) => <path key={y} d={`M-80 ${y} L80 ${y}`} />)}
            </g>
          )}
          {p.prop && p.prop !== 'violin' && p.prop !== 'guitar' && <Prop kind={p.prop} />}
        </g>
        {/* arms */}
        <Arm side={-1} a1={pose.L[0] + wig} a2={pose.L[1] + wig * 0.5 + (p.talk ? 0 : 0)} color={pr.top} shade={pr.shade} sit={p.sit} />
        <Arm side={1} a1={pose.R[0] - wig + (p.pose === 'wave' ? Math.sin(f / 5) * 8 : 0)} a2={pose.R[1] - wig * 0.5 + talkSwing} color={pr.top} shade={pr.shade} sit={p.sit} />
        {p.prop === 'guitar' && <Prop kind="guitar" />}
        {/* neck */}
        <rect x={-20} y={-412} width={40} height={30} fill={PAL.skinShade} stroke={OL} strokeWidth={6} />
        <path d="M-24 -398 L24 -398" stroke={OL} strokeWidth={5} />
        {/* head */}
        <g transform={`translate(0 ${headBob}) rotate(${Math.sin(f / 40 + seed) * 1.8} 0 -420)`}>
          <HairBack p={pr} />
          <circle cx={0} cy={-495} r={97} fill="url(#skinGrad)" stroke={OL} strokeWidth={9} />
          <path d="M70 -560 A100 100 0 0 1 96 -480" stroke="#fff" strokeOpacity={0.55} strokeWidth={6} fill="none" strokeLinecap="round" />
          {p.back ? (
            <circle cx={0} cy={-495} r={95} fill={pr.hair === 'curl' ? '#cfc9e2' : pr.hairC} stroke={OL} strokeWidth={9} />
          ) : (
            <g transform={`translate(${faceShift} 0) scale(${faceScale} 1)`}>
              {cheeks && <><ellipse cx={-56} cy={-462} rx={18} ry={10} fill="#f08aa8" opacity={0.5} /><ellipse cx={56} cy={-462} rx={18} ry={10} fill="#f08aa8" opacity={0.5} /></>}
              <Brows kind={expr} f={f} />
              <Eye x={-34} open={open} kind={expr} side={-1} />
              <Eye x={34} open={open} kind={expr} side={1} />
              {pr.glasses && (
                <g stroke={OL} strokeWidth={5} fill="#fff" fillOpacity={0.12}>
                  <circle cx={-34} cy={-492} r={28} /><circle cx={34} cy={-492} r={28} /><path d="M-6 -492 L6 -492" />
                </g>
              )}
              <Mouth kind={expr} talk={!!p.talk} f={f} />
            </g>
          )}
          <HairFront p={pr} f={f} seed={seed} />
        </g>
      </g>
      {p.sparkle &&
        [0, 1, 2].map((i) => {
          const a = ((f / 40 + i * 0.33) % 1);
          const px = [-130, 130, 150][i];
          const py = [-640, -600, -520][i];
          const sc = Math.sin(a * Math.PI) * 1.2;
          return (
            <path key={i} transform={`translate(${px} ${py}) scale(${sc})`} d="M0 -22 Q3 -3 22 0 Q3 3 0 22 Q-3 3 -22 0 Q-3 -3 0 -22 Z" fill="#fff6c8" />
          );
        })}
      {p.orb && <Orb spec={p.orb} f={f} seed={seed} />}
      {p.dim ? <rect x={-200} y={-760} width={400} height={780} fill="#0a0814" opacity={p.dim} style={{mixBlendMode: 'multiply'}} /> : null}
    </g>
  );
};

/** Shared SVG gradients — render once inside every <svg> that contains characters */
export const CharDefs: React.FC = () => (
  <defs>
    <radialGradient id="skinGrad" cx="0.38" cy="0.32" r="0.9">
      <stop offset="0" stopColor="#fbfaff" />
      <stop offset="0.7" stopColor="#e6e2f2" />
      <stop offset="1" stopColor="#bfb8d8" />
    </radialGradient>
    <radialGradient id="orbCore" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#fff2b0" />
      <stop offset="0.6" stopColor="#ffc83a" />
      <stop offset="1" stopColor="#e08a10" />
    </radialGradient>
    <radialGradient id="orbHalo" cx="0.5" cy="0.5" r="0.5">
      <stop offset="0" stopColor="#ffd96a" stopOpacity="0.9" />
      <stop offset="0.35" stopColor="#ffc83a" stopOpacity="0.35" />
      <stop offset="1" stopColor="#ffc83a" stopOpacity="0" />
    </radialGradient>
  </defs>
);

/** Cheap background extra (for crowds) */
export const Extra: React.FC<{x: number; y: number; s: number; hair: string; top: string; seed: number; frame: number; orb?: boolean; skinTone?: string; style?: number}> = ({
  x, y, s, hair, top, seed, frame, orb, style = 0,
}) => {
  const bob = Math.sin(frame / 25 + seed * 3) * 3 * s;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${s})`}>
      <path d="M-70 0 Q-72 -90 -50 -130 Q0 -150 50 -130 Q72 -90 70 0 Z" fill={top} stroke={OL} strokeWidth={6} />
      {style % 3 === 2 && <path d="M-92 -150 Q-110 -80 -84 -60 L84 -60 Q110 -80 92 -150 Z" fill={hair} stroke={OL} strokeWidth={6} />}
      <circle cx={0} cy={-205} r={72} fill="#ebe8f5" stroke={OL} strokeWidth={7} />
      <path
        d={style % 3 === 1 ? 'M-74 -196 A75 75 0 0 1 74 -196 Q60 -250 0 -246 Q-60 -250 -74 -196 Z' : 'M-74 -204 A75 75 0 0 1 74 -204 Q50 -260 0 -250 Q-50 -260 -74 -204 Z'}
        fill={hair}
        stroke={OL}
        strokeWidth={6}
      />
      <ellipse cx={-26} cy={-200} rx={7} ry={9} fill={OL} />
      <ellipse cx={26} cy={-200} rx={7} ry={9} fill={OL} />
      <path d="M-12 -170 Q0 -162 12 -170" stroke={OL} strokeWidth={5} fill="none" strokeLinecap="round" />
      {orb && (
        <g transform="translate(0 -340)">
          <circle r={70} fill="url(#orbHalo)" opacity={0.8} />
          <circle r={18} fill="url(#orbCore)" />
        </g>
      )}
    </g>
  );
};

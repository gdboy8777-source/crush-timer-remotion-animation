import React from 'react';
import {AbsoluteFill, interpolate} from 'remotion';
import {loadFont as loadMontserrat} from '@remotion/google-fonts/Montserrat';
import {loadFont as loadRoboto} from '@remotion/google-fonts/Roboto';
import {loadFont as loadBengali} from '@remotion/google-fonts/NotoSansBengali';
import {loadFont as loadCaveat} from '@remotion/google-fonts/Caveat';
import {W, H, rnd, clamp, easeOut} from './lib';
import subs from './subs.json';

export const fonts = {
  mont: loadMontserrat('normal', {weights: ['700', '800', '900'], subsets: ['latin']}).fontFamily,
  roboto: loadRoboto('normal', {weights: ['700', '900'], subsets: ['latin']}).fontFamily,
  bn: loadBengali('normal', {weights: ['600', '700'], subsets: ['bengali', 'latin']}).fontFamily,
  caveat: loadCaveat('normal', {weights: ['600'], subsets: ['latin']}).fontFamily,
};

/** floating light dust + soft bokeh */
export const Dust: React.FC<{frame: number; count?: number; bokeh?: boolean; color?: string}> = ({frame, count = 40, bokeh, color = '#fff6d8'}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, pointerEvents: 'none'}}>
    {Array.from({length: count}).map((_, i) => {
      const sp = 0.15 + rnd(i + 2) * 0.5;
      const x = (rnd(i) * W + frame * sp * 1.3 + Math.sin(frame / 40 + i) * 20) % W;
      const y = (rnd(i + 50) * H - frame * sp * 0.9 + H * 4) % H;
      const r = bokeh ? 8 + rnd(i + 4) * 34 : 1 + rnd(i + 4) * 2.4;
      const a = (bokeh ? 0.08 + rnd(i + 6) * 0.14 : 0.25 + rnd(i + 6) * 0.5) * (0.6 + 0.4 * Math.sin(frame / 25 + i));
      return <circle key={i} cx={x} cy={y} r={r} fill={color} opacity={a} />;
    })}
  </svg>
);

export const Rays: React.FC<{frame: number; x?: number; color?: string; opacity?: number}> = ({frame, x = 1500, color = '#ffe9c0', opacity = 0.16}) => (
  <svg width={W} height={H} style={{position: 'absolute', inset: 0, mixBlendMode: 'screen', pointerEvents: 'none'}}>
    <defs>
      <linearGradient id="rayG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={color} stopOpacity="0.9" /><stop offset="1" stopColor={color} stopOpacity="0" /></linearGradient>
    </defs>
    {[0, 1, 2, 3].map((i) => (
      <path key={i} d={`M${x + i * 110 - 60} -40 L${x + i * 110 + 20} -40 L${x + i * 110 - 500 + i * 60} ${H} L${x + i * 110 - 700 + i * 60} ${H} Z`} fill="url(#rayG)" opacity={opacity * (0.6 + 0.4 * Math.sin(frame / 70 + i * 1.7))} />
    ))}
  </svg>
);

export const Vignette: React.FC<{strength?: number}> = ({strength = 0.7}) => (
  <AbsoluteFill style={{background: `radial-gradient(ellipse at 50% 50%, rgba(0,0,0,0) 45%, rgba(8,6,16,${strength}) 100%)`, pointerEvents: 'none'}} />
);

const noiseSvg = encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' width='256' height='256'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.55 0'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>`,
);
export const Grain: React.FC<{frame: number}> = ({frame}) => (
  <AbsoluteFill
    style={{
      backgroundImage: `url("data:image/svg+xml,${noiseSvg}")`,
      backgroundPosition: `${(frame * 97) % 256}px ${(frame * 57) % 256}px`,
      opacity: 0.07,
      mixBlendMode: 'overlay',
      pointerEvents: 'none',
    }}
  />
);

export const Grade: React.FC<{tint: string; amount?: number}> = ({tint, amount = 0.28}) => (
  <AbsoluteFill style={{background: tint, opacity: amount, mixBlendMode: 'multiply', pointerEvents: 'none'}} />
);

export type TitleSpec = {
  lines: {text: string; color?: string; size?: number}[];
  at?: 'center' | 'top' | 'topleft' | 'bottom';
  style?: 'bold' | 'outline';
  rot?: number;
  delay?: number;
};

export const Title: React.FC<{spec: TitleSpec; f: number; dur: number}> = ({spec, f, dur}) => {
  const style = spec.style ?? 'bold';
  const out = interpolate(f, [dur - 12, dur], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const pos: React.CSSProperties =
    spec.at === 'top' ? {top: 110, alignItems: 'center'} :
    spec.at === 'topleft' ? {top: 60, left: 80, alignItems: 'flex-start'} :
    spec.at === 'bottom' ? {bottom: 200, alignItems: 'center'} : {top: 0, bottom: 0, justifyContent: 'center', alignItems: 'center'};
  return (
    <div style={{position: 'absolute', left: 0, right: 0, display: 'flex', flexDirection: 'column', gap: 6, transform: `rotate(${spec.rot ?? 0}deg)`, opacity: out, ...pos}}>
      {spec.lines.map((l, i) => {
        const t = clamp((f - (spec.delay ?? 6) - i * 14) / 14);
        return (
          <div
            key={i}
            style={{
              fontFamily: fonts.mont,
              fontWeight: 800,
              fontSize: l.size ?? 78,
              letterSpacing: 4,
              textTransform: 'uppercase',
              color: style === 'outline' ? 'rgba(220,222,245,0.28)' : l.color ?? '#efece6',
              WebkitTextStroke: style === 'outline' ? '5px #dfe1f5' : undefined,
              textShadow: style === 'bold' ? '0 4px 18px rgba(0,0,0,0.65), 0 0 2px rgba(0,0,0,0.9)' : '0 0 30px rgba(120,120,200,0.6)',
              opacity: easeOut(t),
              transform: `translateY(${(1 - easeOut(t)) * 40}px) scale(${0.96 + 0.04 * easeOut(t)})`,
              whiteSpace: 'nowrap',
            }}
          >
            {l.text}
          </div>
        );
      })}
    </div>
  );
};

export const Source: React.FC<{text: string; f: number}> = ({text, f}) => (
  <div style={{position: 'absolute', left: 40, bottom: 34, fontFamily: fonts.roboto, fontWeight: 700, fontSize: 21, color: '#fff', opacity: 0.8 * clamp(f / 12), textShadow: '0 2px 6px #000'}}>{text}</div>
);

export const Subtitle: React.FC<{t: number}> = ({t}) => {
  const active = (subs as {s: number; e: number; t: string}[]).filter((c) => t >= c.s - 0.02 && t < c.e);
  if (!active.length) return null;
  const lines = active.slice(-2);
  return (
    <div style={{position: 'absolute', left: 0, right: 0, bottom: 56, display: 'flex', justifyContent: 'center'}}>
      <div style={{background: 'rgba(8,6,16,0.62)', padding: '12px 32px', borderRadius: 16, textAlign: 'center', backdropFilter: 'blur(2px)'}}>
        {lines.map((l, i) => (
          <div key={i} style={{fontFamily: fonts.bn, fontWeight: 700, fontSize: 46, lineHeight: 1.35, color: '#fff', textShadow: '0 2px 8px #000'}}>
            {l.t.replace(/^>>\s*/, '')}
          </div>
        ))}
      </div>
    </div>
  );
};

export const FlashOverlay: React.FC<{f: number; color?: string}> = ({f, color = '#fff'}) => {
  const o = interpolate(f, [0, 3, 10], [0.9, 0.5, 0], {extrapolateRight: 'clamp'});
  return <AbsoluteFill style={{background: color, opacity: o, pointerEvents: 'none'}} />;
};

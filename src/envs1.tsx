import React from 'react';
import {W, H, rnd, lerp} from './lib';
import {CharDefs, Extra} from './Char';

export type EnvProps = {frame: number; blur?: number; children?: React.ReactNode; p: number; v?: string};

export const Shell: React.FC<{
  blur?: number;
  bg: React.ReactNode;
  fg?: React.ReactNode;
  children?: React.ReactNode;
  defs?: React.ReactNode;
  mid?: React.ReactNode;
}> = ({blur = 0, bg, fg, children, defs, mid}) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', inset: 0}}>
    <CharDefs />
    {defs}
    <g style={blur ? {filter: `blur(${blur}px)`} : undefined}>{bg}</g>
    {mid}
    {children}
    {fg}
  </svg>
);

const HAIRS = ['#2a2230', '#b86a3a', '#e0b84e', '#5a4030', '#c7662f', '#3b2c27', '#8a5a3a'];
const TOPS = ['#7a56a8', '#5d6b8d', '#8c8fa8', '#4d6a5a', '#a05a6a', '#6a7aa8'];

/** ------------------------------ CAFETERIA ------------------------------ */
export const Cafeteria: React.FC<EnvProps> = ({frame, blur = 0, children, p}) => {
  const rows = [0, 1, 2, 3];
  const crowd: React.ReactNode[] = [];
  rows.forEach((r) => {
    const sc = 0.22 + r * 0.17;
    const y = 585 + r * 105;
    for (let i = 0; i < 9 + r * 2; i++) {
      const seed = r * 40 + i;
      const x = (i + 0.5) * (W / (9 + r * 2)) + (rnd(seed) - 0.5) * 60;
      if (r === 3 && x > 600 && x < 1300) continue;
      crowd.push(
        <Extra key={seed} x={x} y={y} s={sc} hair={HAIRS[Math.floor(rnd(seed + 1) * HAIRS.length)]} top={TOPS[Math.floor(rnd(seed + 2) * TOPS.length)]} seed={seed} frame={frame} style={Math.floor(rnd(seed + 5) * 3)} orb={rnd(seed + 8) > 0.9} />,
      );
    }
  });
  const bg = (
    <g>
      <defs>
        <linearGradient id="cfWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4e63" /><stop offset="1" stopColor="#30344a" /></linearGradient>
        <linearGradient id="cfFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#585c73" /><stop offset="1" stopColor="#3a3d52" /></linearGradient>
        <linearGradient id="cfWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d9dff2" /><stop offset="0.6" stopColor="#b8bfdc" /><stop offset="1" stopColor="#d3a8b5" /></linearGradient>
        <radialGradient id="lampGlow"><stop offset="0" stopColor="#ffb14a" stopOpacity="0.9" /><stop offset="1" stopColor="#ffb14a" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={600} fill="url(#cfWall)" />
      <rect y={440} width={W} height={160} fill="#26304a" />
      <rect y={436} width={W} height={8} fill="#171c2d" />
      {[90, 420, 750].map((x, i) => (
        <g key={i}>
          <rect x={x} y={110} width={290} height={330} fill="url(#cfWin)" stroke="#1d2133" strokeWidth={10} />
          <path d={`M${x + 145} 110 V440 M${x} 270 H${x + 290}`} stroke="#1d2133" strokeWidth={8} />
          <path d={`M${x + 20} 440 L${x + 120} 110 L${x + 170} 110 L${x + 70} 440 Z`} fill="#fff" opacity={0.18} />
        </g>
      ))}
      <rect x={1180} y={150} width={200} height={140} fill="#36394c" stroke="#1d2133" strokeWidth={6} />
      <rect x={1440} y={140} width={170} height={300} fill="#222638" stroke="#14172a" strokeWidth={8} />
      <rect x={1460} y={170} width={50} height={100} fill="#8da0c8" opacity={0.7} /><rect x={1540} y={170} width={50} height={100} fill="#8da0c8" opacity={0.7} />
      <rect y={600} width={W} height={H - 600} fill="url(#cfFloor)" />
      {crowd}
      {/* tables rows */}
      {[0, 1, 2, 3].map((r) => {
        const y = 620 + r * 105;
        const hh = 28 + r * 22;
        const inset = 380 - r * 140;
        return (
          <g key={r} opacity={r === 3 ? 1 : 1}>
            <path d={`M${inset} ${y + 20} L${W - inset} ${y + 20} L${W - inset + 60} ${y + 20 + hh} L${inset - 60} ${y + 20 + hh} Z`} fill="#dcdbe8" stroke="#8f8ca5" strokeWidth={3} />
            <path d={`M${inset - 60} ${y + 20 + hh} L${W - inset + 60} ${y + 20 + hh} L${W - inset + 60} ${y + 30 + hh * 1.3} L${inset - 60} ${y + 30 + hh * 1.3} Z`} fill="#2a2e43" />
          </g>
        );
      })}
      {/* stools */}
      {Array.from({length: 22}).map((_, i) => (
        <ellipse key={i} cx={(i * 197 + 70) % W} cy={650 + ((i * 131) % 380)} rx={26} ry={9} fill="#5a2d63" opacity={0.85} />
      ))}
      {/* lamps */}
      {[260, 640, 1020, 1400, 1760].map((x, i) => (
        <g key={i}>
          <path d={`M${x} 0 V${52 + (i % 2) * 14}`} stroke="#14172a" strokeWidth={4} />
          <path d={`M${x - 36} ${86 + (i % 2) * 14} L${x - 12} ${52 + (i % 2) * 14} L${x + 12} ${52 + (i % 2) * 14} L${x + 36} ${86 + (i % 2) * 14} Z`} fill="#16182a" />
          <ellipse cx={x} cy={96 + (i % 2) * 14} rx={90} ry={50} fill="url(#lampGlow)" opacity={0.55 + Math.sin(frame / 40 + i) * 0.05} />
        </g>
      ))}
    </g>
  );
  void p;
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ HALLWAY ------------------------------ */
export const Hallway: React.FC<EnvProps> = ({frame, blur = 0, children, v}) => {
  const vx = 960;
  const tunnel = {x1: 690, x2: 1230, y1: 330, y2: 640};
  const lockers: React.ReactNode[] = [];
  const N = 14;
  const pos = (i: number) => {
    const t = 1 - Math.pow(0.82, i);
    return t / (1 - Math.pow(0.82, N));
  };
  for (let i = 0; i < N; i++) {
    const a = pos(i);
    const b = pos(i + 1);
    const xa = lerp(0, tunnel.x1, a);
    const xb = lerp(0, tunnel.x1, b);
    const ya1 = lerp(0, tunnel.y1, a);
    const yb1 = lerp(0, tunnel.y1, b);
    const ya2 = lerp(H, tunnel.y2, a);
    const yb2 = lerp(H, tunnel.y2, b);
    const door = v === 'doors' && i % 5 === 3;
    lockers.push(
      <path key={'l' + i} d={`M${xa} ${ya1 + (ya2 - ya1) * 0.18} L${xb} ${yb1 + (yb2 - yb1) * 0.18} L${xb} ${yb2} L${xa} ${ya2} Z`} fill={door ? '#c9a77a' : i % 2 ? '#2c4768' : '#33506f'} stroke="#142034" strokeWidth={3} />,
    );
    lockers.push(
      <path key={'s' + i} d={`M${lerp(xa, xb, 0.3)} ${lerp(ya1 + (ya2 - ya1) * 0.28, yb1 + (yb2 - yb1) * 0.28, 0.3)} L${lerp(xa, xb, 0.7)} ${lerp(ya1 + (ya2 - ya1) * 0.28, yb1 + (yb2 - yb1) * 0.28, 0.7)}`} stroke="#0d1626" strokeWidth={4} />,
    );
    // right side wall panels
    const rxa = W - xa;
    const rxb = W - xb;
    lockers.push(
      <path key={'r' + i} d={`M${rxa} ${ya1} L${rxb} ${yb1} L${rxb} ${yb2} L${rxa} ${ya2} Z`} fill={i % 5 === 2 ? '#6b2a2a' : i % 2 ? '#585c70' : '#4f5368'} stroke="#232638" strokeWidth={3} />,
    );
    if (i % 4 === 1) {
      lockers.push(
        <path key={'bd' + i} d={`M${rxa} ${lerp(ya1, ya2, 0.28)} L${rxb} ${lerp(yb1, yb2, 0.28)} L${rxb} ${lerp(yb1, yb2, 0.5)} L${rxa} ${lerp(ya1, ya2, 0.5)} Z`} fill="#8c4a42" opacity={0.8} />,
      );
    }
  }
  const floor: React.ReactNode[] = [];
  const cols = 12;
  const rowsN = 12;
  const pt = (u: number, vv: number) => {
    const vv2 = Math.pow(vv, 1.9);
    const y = lerp(H, tunnel.y2, vv2);
    const xl = lerp(0, tunnel.x1, vv2);
    const xr = lerp(W, tunnel.x2, vv2);
    return [lerp(xl, xr, u), y];
  };
  for (let r = 0; r < rowsN; r++)
    for (let c = 0; c < cols; c++) {
      const a = pt(c / cols, r / rowsN);
      const b = pt((c + 1) / cols, r / rowsN);
      const cc = pt((c + 1) / cols, (r + 1) / rowsN);
      const d = pt(c / cols, (r + 1) / rowsN);
      floor.push(<path key={r * 20 + c} d={`M${a} L${b} L${cc} L${d} Z`} fill={(r + c) % 2 ? '#8e91a8' : '#b4b6c8'} />);
    }
  const bg = (
    <g>
      <rect width={W} height={H} fill="#303448" />
      {/* ceiling */}
      <path d={`M0 0 H${W} L${tunnel.x2} ${tunnel.y1} H${tunnel.x1} Z`} fill="#3c4054" />
      {[0.1, 0.3, 0.5, 0.68, 0.82].map((t, i) => {
        const y = lerp(0, tunnel.y1, t);
        const wd = lerp(520, 40, t);
        const hh = lerp(40, 5, t);
        return <rect key={i} x={vx - wd / 2} y={y + 10} width={wd} height={hh} rx={4} fill="#f4f5ff" opacity={0.95 - t * 0.25} />;
      })}
      {floor}
      <rect x={tunnel.x1} y={tunnel.y1} width={tunnel.x2 - tunnel.x1} height={tunnel.y2 - tunnel.y1} fill="#8a8fa8" />
      <rect x={tunnel.x1 + 120} y={tunnel.y1 + 40} width={90} height={240} fill="#d0d8f0" opacity={0.85} />
      <rect x={tunnel.x1 + 330} y={tunnel.y1 + 40} width={90} height={240} fill="#d0d8f0" opacity={0.85} />
      {lockers}
      <ellipse cx={vx} cy={470} rx={420} ry={260} fill="#ffd9a0" opacity={0.08} />
    </g>
  );
  void frame;
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ LIBRARY ------------------------------ */
export const Library: React.FC<EnvProps> = ({frame, blur = 0, children, p}) => {
  const shelves: React.ReactNode[] = [];
  const books = (x1: number, y1: number, x2: number, y2: number, idx: number, side: number) => {
    const n = 16;
    for (let k = 0; k < n; k++) {
      const t0 = k / n;
      const t1 = (k + 1) / n;
      const xa = lerp(x1, x2, t0);
      const xb = lerp(x1, x2, t1);
      const topA = lerp(y1, y2, t0);
      const topB = lerp(y1, y2, t1);
      const hA = lerp(380, 120, t0);
      const hB = lerp(380, 120, t1);
      shelves.push(
        <path key={`${idx}-${k}`} d={`M${xa} ${topA} L${xb} ${topB} L${xb} ${topB + hB} L${xa} ${topA + hA} Z`} fill={['#3b2a2e', '#4a3326', '#2f2b3c', '#503a2e'][(k + idx) % 4]} stroke="#150f14" strokeWidth={3} />,
      );
      for (let r = 1; r < 5; r++) {
        shelves.push(<path key={`${idx}-${k}-${r}`} d={`M${xa} ${topA + (hA * r) / 5} L${xb} ${topB + (hB * r) / 5}`} stroke="#150f14" strokeWidth={3} opacity={0.8} />);
      }
    }
    void side;
  };
  books(0, 80, 640, 330, 0, 0);
  books(W, 80, W - 640, 330, 1, 1);
  const beamA = 0.14 + Math.sin(frame / 80) * 0.02;
  const bg = (
    <g>
      <rect width={W} height={H} fill="#262a3e" />
      <rect y={330} width={W} height={H - 330} fill="#323649" />
      <rect x={760} y={170} width={400} height={400} fill="#cdd6f2" opacity={0.92} />
      <path d="M960 170 V570 M760 370 H1160" stroke="#242a40" strokeWidth={10} />
      {shelves}
      <path d="M760 570 L1160 570 L1500 1080 L420 1080 Z" fill="#dfe6ff" opacity={beamA} />
      <path d="M0 640 L520 560 L1400 560 L1920 640 L1920 1080 L0 1080 Z" fill="#2c3042" opacity={0.0} />
      {/* desk */}
      <path d="M1180 760 L1700 760 L1760 830 L1120 830 Z" fill="#4a3426" stroke="#150f14" strokeWidth={4} />
      <rect x={1200} y={830} width={20} height={150} fill="#3a281d" /><rect x={1660} y={830} width={20} height={150} fill="#3a281d" />
      <circle cx={1280} cy={740} r={70} fill="#ffcf7a" opacity={0.22} /><path d="M1280 760 L1300 700 L1330 690" stroke="#caa" strokeWidth={5} fill="none" />
    </g>
  );
  void p;
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

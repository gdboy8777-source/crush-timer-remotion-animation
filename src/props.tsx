import React from 'react';
import {W, H, rnd, lerp} from './lib';
import {Extra, Char} from './Char';
import {EnvProps, Shell} from './envs1';

const squiggle = (x: number, y: number, w: number, seed: number) => {
  let d = `M${x} ${y}`;
  const n = Math.max(3, Math.floor(w / 14));
  for (let i = 1; i <= n; i++) d += ` q${7} ${(rnd(seed + i) - 0.5) * 26} ${14} ${(rnd(seed + i * 3) - 0.5) * 8}`;
  return d;
};

/** ------------------------------ NOTEBOOK ------------------------------ */
export const Notebook: React.FC<EnvProps> = ({frame, blur = 0, children, p, v = 'list'}) => {
  const rot = v === 'zoom' ? 0 : -3 + p * 2;
  const penX = 1180 + Math.sin(frame / 9) * 40 + p * 100;
  const penY = 360 + Math.cos(frame / 7) * 18 + p * 120;
  const lines = v === 'tess' ? 6 : 14;
  const bg = (
    <g>
      <rect width={W} height={H} fill="#2b2336" />
      <rect width={W} height={H} fill="#d9a56a" opacity={v === 'tess' ? 0 : 0.0} />
      <g transform={`rotate(${rot} 960 540)`}>
        <rect x={140} y={70} width={1640} height={960} rx={14} fill="#1e2a36" />
        <rect x={160} y={86} width={1600} height={930} rx={10} fill="#f4f0dc" />
        <rect x={940} y={86} width={30} height={930} fill="#d8d2b8" opacity={0.7} />
        {Array.from({length: 15}).map((_, i) => <path key={i} d={`M190 ${170 + i * 58} H920 M990 ${170 + i * 58} H1730`} stroke="#9ab6d6" strokeWidth={3} />)}
        <path d="M245 86 V1016" stroke="#d67a7a" strokeWidth={3} />
        {v === 'tess' ? (
          <g>
            <text x={1250} y={240} fontSize={92} fontFamily="Caveat, cursive, sans-serif" fill="#37457a" transform="rotate(-3 1250 240)">TESS</text>
            {Array.from({length: 4}).map((_, i) => <path key={i} d={squiggle(1100, 320 + i * 58, 400 - i * 40, i * 7)} stroke="#37457a" strokeWidth={4} fill="none" strokeLinecap="round" />)}
          </g>
        ) : v === 'chart' ? (
          <g>
            <text x={210} y={150} fontSize={34} fontWeight={700} fill="#37457a" fontFamily="Montserrat">WHAT WE CHANGED  |  SECONDS</text>
            {Array.from({length: lines - 4}).map((_, i) => <path key={i} d={squiggle(270, 200 + i * 58, 380, i * 5)} stroke="#37457a" strokeWidth={4} fill="none" />)}
            {['4 s', '9 s', '31 s'].map((t, i) => (
              <g key={i}>
                <rect x={760} y={190 + i * 118} width={110} height={56} fill="none" stroke="#37457a" strokeWidth={3} />
                <text x={700} y={235 + i * 118} fontSize={34} fill="#37457a" fontFamily="Caveat, cursive">{t}</text>
              </g>
            ))}
            <path d="M1300 200 Q1330 520 1500 620 Q1560 640 1680 600" stroke="#37457a" strokeWidth={5} fill="none" />
            {[0, 1, 2].map((i) => <path key={i} d={`M${1330 + i * 40} ${680 + i * 14} Q${1480} ${760 + i * 20} ${1650 - i * 40} ${690 + i * 14}`} stroke="#37457a" strokeWidth={3} fill="none" />)}
          </g>
        ) : (
          <g>
            {Array.from({length: lines}).map((_, i) => (
              <g key={i}>
                <text x={270} y={200 + i * 58} fontSize={36} fontWeight={800} fill="#2b3a6a" fontFamily="Caveat, cursive">{'TRLDNB'[i % 6]}.</text>
                <path d={squiggle(330, 200 + i * 58, 320 + rnd(i) * 140, i * 11)} stroke="#2b3a6a" strokeWidth={4} fill="none" strokeLinecap="round" />
                <path d={squiggle(760, 200 + i * 58, 100 + rnd(i + 4) * 60, i * 13)} stroke="#2b3a6a" strokeWidth={4} fill="none" strokeLinecap="round" />
                <path d={squiggle(1010, 200 + i * 58, 300 + rnd(i + 9) * 200, i * 17)} stroke="#2b3a6a" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.8} />
              </g>
            ))}
          </g>
        )}
        {/* pen */}
        <g transform={`translate(${penX} ${penY}) rotate(32)`}>
          <rect x={-10} y={-340} width={22} height={300} rx={8} fill="#4a5ca8" stroke="#16121b" strokeWidth={5} />
          <path d="M-10 -40 L12 -40 L2 0 Z" fill="#cfcfe0" stroke="#16121b" strokeWidth={4} />
          <rect x={-3} y={-330} width={8} height={170} fill="#fff" opacity={0.25} />
        </g>
        {/* yellow sleeve hand */}
        <g transform={`translate(${penX + 230} ${penY - 270}) rotate(32)`}>
          <rect x={-60} y={-60} width={400} height={120} rx={60} fill="#e2a62a" stroke="#16121b" strokeWidth={7} />
          <circle cx={-40} cy={10} r={58} fill="#ece9f6" stroke="#16121b" strokeWidth={7} />
        </g>
      </g>
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ PHONE ------------------------------ */
export const Phone: React.FC<EnvProps> = ({frame, blur = 0, children, p, v = 'headline'}) => {
  const bob = Math.sin(frame / 30) * 6;
  const bg = (
    <g>
      <defs>
        <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#c07a56" /><stop offset="1" stopColor="#8e5a44" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="url(#wood)" />
      {Array.from({length: 14}).map((_, i) => <path key={i} d={`M0 ${i * 90} H${W}`} stroke="#6a3a2c" strokeWidth={3} opacity={0.35} />)}
      <path d="M0 0 L540 0 L420 560 L0 460Z" fill="#6aa088" opacity={0.65} />
      <g transform={`translate(${960} ${560 + bob}) rotate(${-4 + p * 3})`}>
        <rect x={-270} y={-490} width={540} height={1000} rx={64} fill="#1f1b2b" stroke="#0a0810" strokeWidth={8} />
        <rect x={-246} y={-466} width={492} height={952} rx={46} fill="#f5f4fb" />
        <rect x={-60} y={-452} width={120} height={30} rx={15} fill="#111" />
        {v === 'stage' ? (
          <g>
            <rect x={-246} y={-466} width={492} height={952} rx={46} fill="#06050c" />
            <circle cx={0} cy={-100} r={120} fill="#c5c8d8" opacity={0.85} />
            <rect x={-200} y={380} width={400} height={8} rx={4} fill="#fff" opacity={0.8} />
            <circle cx={-200 + 400 * p} cy={384} r={14} fill="#fff" />
          </g>
        ) : (
          <g>
            <rect x={-200} y={-380} width={400} height={230} rx={14} fill="#8d94b6" />
            <path d="M-80 -250 Q0 -330 90 -260 L90 -200 L-80 -190Z" fill="#14281f" />
            <text y={-60} textAnchor="middle" fontFamily="Montserrat" fontWeight={900} fontSize={46} fill="#16121b">TWICE AS MANY</text>
            {Array.from({length: 7}).map((_, i) => <rect key={i} x={-190} y={-10 + i * 34} width={380 - (i % 3) * 60} height={14} rx={7} fill="#c2c4d4" />)}
          </g>
        )}
        <rect x={-210} y={470} width={420} height={0} />
      </g>
      <g transform={`translate(0 ${bob})`}>
        <rect x={470} y={800} width={230} height={420} rx={110} fill="#e2a62a" stroke="#16121b" strokeWidth={7} transform="rotate(-18 580 900)" />
        <circle cx={700} cy={760} r={52} fill="#ece9f6" stroke="#16121b" strokeWidth={7} />
        <rect x={1250} y={800} width={230} height={420} rx={110} fill="#e2a62a" stroke="#16121b" strokeWidth={7} transform="rotate(18 1360 900)" />
        <circle cx={1220} cy={760} r={52} fill="#ece9f6" stroke="#16121b" strokeWidth={7} />
      </g>
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ STUDY SCREEN (lecture w/ portrait cards) ------------------------------ */
export const StudyScreen: React.FC<EnvProps> = ({frame, blur = 0, children, p, v = '3'}) => {
  const n = parseInt(v, 10) || 3;
  const cards = Array.from({length: n}).map((_, i) => i);
  const cw = 190;
  const gap = 48;
  const total = n * cw + (n - 1) * gap;
  const heads = Array.from({length: 7}).map((_, i) => i);
  const bg = (
    <g>
      <rect width={W} height={H} fill="#15162b" />
      <path d="M0 0 L520 260 V620 L0 760Z M1920 0 L1400 260 V620 L1920 760Z" fill="#1d1f3a" />
      <path d="M760 0 L560 360 H1360 L1160 0Z" fill="#fff" opacity={0.05} />
      <rect x={560} y={260} width={800} height={340} fill="#252a4a" stroke="#4a4f78" strokeWidth={6} />
      <rect x={580} y={278} width={760} height={304} fill="#303a64" />
      {cards.map((i) => (
        <g key={i} transform={`translate(${960 - total / 2 + i * (cw + gap)} 312)`}>
          <rect width={cw} height={236} rx={12} fill="#d6d9ea" stroke="#0e1020" strokeWidth={5} />
          <rect x={14} y={14} width={cw - 28} height={cw - 28} fill="#8f98c0" />
          <g transform="translate(95 150) scale(0.6)">
            <circle cx={0} cy={-60} r={64} fill="#ebe8f5" stroke="#16121b" strokeWidth={6} />
            <path d="M-66 -62 A66 66 0 0 1 66 -62 Q40 -112 0 -108 Q-40 -112 -66 -62Z" fill={['#5a4030', '#b86a3a', '#2a2230', '#e0b84e'][i % 4]} stroke="#16121b" strokeWidth={5} />
            <ellipse cx={-22} cy={-58} rx={6} ry={8} fill="#16121b" /><ellipse cx={22} cy={-58} rx={6} ry={8} fill="#16121b" />
          </g>
          {v === '4' && <text x={cw / 2} y={226} textAnchor="middle" fontFamily="Roboto" fontWeight={700} fontSize={26} fill="#16121b">{[0, 5, 5, 5][i]}</text>}
        </g>
      ))}
      {/* hands up (raised) */}
      {v === '3' && p > 0.4 && [0, 1].map((i) => <path key={i} d={`M${760 + i * 400} 840 L${770 + i * 400} ${640 - Math.sin(frame / 12) * 10}`} stroke="#e2a62a" strokeWidth={26} strokeLinecap="round" />)}
      {/* audience silhouettes */}
      {heads.map((i) => (
        <Extra key={i} x={100 + i * 270} y={1090 + (i % 2) * 20} s={1.1} hair={['#5a4030', '#b86a3a', '#2a2230', '#e0b84e'][i % 4]} top="#2a2d4a" seed={i} frame={frame} />
      ))}
      <rect y={800} width={W} height={280} fill="#0b0b18" opacity={0.65} />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ FOUR PANEL ------------------------------ */
export const FourPanel: React.FC<EnvProps> = ({frame, blur = 0, p}) => {
  const kinds = ['tess', 'hero', 'goalie', 'mia'];
  const poses = ['cross', 'down', 'hold', 'wave'] as const;
  const bg = (
    <g>
      <rect width={W} height={H} fill="#0a0912" />
      {kinds.map((k, i) => {
        const x = 130 + i * 430;
        const show = p * 4 > i * 0.5;
        return (
          <g key={k} opacity={show ? 1 : 0.15}>
            <rect x={x} y={150} width={390} height={780} fill="#3a3c48" stroke="#14151e" strokeWidth={5} />
            <path d={`M${x + 195} 150 L${x + 40} 930 H${x + 350}Z`} fill="#fff" opacity={0.07} />
            <circle cx={x + 195} cy={520} r={170} fill="#d9dbe6" opacity={0.85} />
            <path d={`M${x + 195} 340 V700 M${x + 15} 520 H${x + 375}`} stroke="#14151e" strokeWidth={2} opacity={0.6} />
            <circle cx={x + 195} cy={520} r={190} fill="none" stroke="#14151e" strokeWidth={2} />
            <g transform={`translate(${x + 195} 760) scale(0.62)`}>
              <svg />
              <Char kind={k} x={0} y={0} s={1} frame={frame + i * 7} pose={poses[i]} expr="neutral" seed={i} />
            </g>
          </g>
        );
      })}
    </g>
  );
  return <Shell blur={blur} bg={bg} />;
};

/** ------------------------------ SPEED LINES (bus ride whip) ------------------------------ */
export const SpeedLines: React.FC<EnvProps> = ({frame, blur = 0}) => {
  const bands = Array.from({length: 26}).map((_, i) => i);
  const bg = (
    <g>
      <rect width={W} height={H} fill="#3a355a" />
      {bands.map((i) => {
        const y = (i / 26) * H;
        const off = ((frame * (20 + rnd(i) * 40)) % 2400) - 400;
        return (
          <g key={i}>
            <rect x={off - 1200} y={y} width={1600 + rnd(i + 3) * 800} height={H / 26 + 2} fill={['#7a5a8a', '#c88a8a', '#4a4a7a', '#e8b078', '#2e3a5a'][i % 5]} opacity={0.65} />
            <rect x={off} y={y + 8} width={500 + rnd(i + 8) * 700} height={6} fill="#fff" opacity={0.2} />
          </g>
        );
      })}
    </g>
  );
  return <Shell blur={blur} bg={bg} />;
};

/** ------------------------------ COMPUTER LAB (Princeton 2006) ------------------------------ */
export const ComputerLab: React.FC<EnvProps> = ({frame, blur = 0, children}) => {
  const bg = (
    <g>
      <rect width={W} height={H} fill="#6a6a90" />
      <path d="M0 0 H1920 V120 L0 320Z" fill="#5a5a80" />
      <rect x={1400} y={0} width={520} height={340} fill="#1c2150" />
      <rect x={1440} y={30} width={460} height={290} fill="#262b66" opacity={0.7} />
      <circle cx={1180} cy={110} r={46} fill="#ddd" stroke="#333" strokeWidth={6} /><path d="M1180 110 V80 M1180 110 L1200 124" stroke="#333" strokeWidth={5} />
      <path d="M0 1080 V560 L1200 560 L1920 700 V1080Z" fill="#8a8aae" />
      <rect x={300} y={500} width={1100} height={60} fill="#e6e6f2" stroke="#2a2a44" strokeWidth={5} />
      <path d="M300 560 L1400 560 L1500 720 L200 720Z" fill="#cfcfe4" stroke="#2a2a44" strokeWidth={5} />
      <rect x={560} y={230} width={380} height={320} rx={14} fill="#c2c2d6" stroke="#2a2a44" strokeWidth={6} />
      <rect x={590} y={256} width={320} height={236} fill="#0e1220" />
      <rect x={604} y={270} width={292} height={208} fill={'#3a5a8a'} opacity={0.9 + Math.sin(frame / 20) * 0.05} />
      <circle cx={750} cy={350} r={42} fill="#ece9f6" stroke="#16121b" strokeWidth={5} /><path d="M704 350 A46 46 0 0 1 796 350 Q770 318 750 322 Q730 318 704 350Z" fill="#5a4030" />
      <rect x={720} y={550} width={60} height={30} fill="#aaa" />
      <path d="M440 520 L470 430 L540 410" stroke="#222" strokeWidth={9} fill="none" /><path d="M520 405 L570 420 L540 450Z" fill="#222" />
      <rect x={430} y={660} width={80} height={40} rx={10} fill="#4a2a6a" />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

export const lerpExport = lerp;

import React from 'react';
import {W, H, rnd, lerp} from './lib';
import {Extra} from './Char';
import {EnvProps, Shell} from './envs1';

const HAIRS = ['#2a2230', '#b86a3a', '#e0b84e', '#5a4030', '#c7662f', '#3b2c27', '#8a5a3a'];
const TOPS = ['#7a56a8', '#5d6b8d', '#8c8fa8', '#4d6a5a', '#a05a6a', '#6a7aa8'];

/** ------------------------------ AUDITORIUM ------------------------------ */
export const Auditorium: React.FC<EnvProps> = ({frame, blur = 0, children, v = 'seats'}) => {
  const seatRows: React.ReactNode[] = [];
  const rows = 16;
  const top = v === 'stage' ? 640 : 520;
  for (let r = 0; r < rows; r++) {
    const t = r / rows;
    const y = lerp(top, 1060, Math.pow(t, 1.8));
    const sc = lerp(0.18, 1.6, Math.pow(t, 1.8));
    const n = 9;
    for (const side of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const x = 960 + side * (60 * sc + i * 62 * sc);
        seatRows.push(
          <g key={`${r}-${side}-${i}`} transform={`translate(${x} ${y}) scale(${sc})`}>
            <rect x={-26} y={-52} width={52} height={50} rx={12} fill="#5b2f78" stroke="#2a1338" strokeWidth={3} />
            <rect x={-26} y={-8} width={52} height={14} rx={5} fill="#7a4a9c" />
          </g>,
        );
      }
    }
    seatRows.push(<rect key={`a${r}`} x={960 - 50 * sc} y={y - 6 * sc} width={100 * sc} height={8 * sc} fill="#0f0a18" opacity={0.6} />);
  }
  const bg = (
    <g>
      <defs>
        <linearGradient id="auWall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#14152c" /><stop offset="1" stopColor="#2a2650" /></linearGradient>
        <radialGradient id="spot" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#fff" stopOpacity="0.9" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#auWall)" />
      {v === 'stage' ? (
        <g>
          <rect x={300} y={140} width={1320} height={460} fill="#0d0a14" />
          <rect x={300} y={120} width={1320} height={40} fill="#7c1f2b" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={300 + i * 30} y={160} width={22} height={440} fill="#6a1623" opacity={0.9} />)}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <rect key={i} x={1380 + i * 30} y={160} width={22} height={440} fill="#6a1623" opacity={0.9} />)}
          <path d="M300 600 L1620 600 L1760 700 L160 700 Z" fill="#3a2a2e" />
          <path d="M960 0 L760 600 L1160 600 Z" fill="#fff" opacity={0.1 + Math.sin(frame / 60) * 0.015} />
          <ellipse cx={960} cy={640} rx={260} ry={40} fill="url(#spot)" opacity={0.7} />
          <rect x={1550} y={90} width={90} height={34} fill="#0b3a24" /><text x={1595} y={115} fontSize={22} fill="#7dffb0" textAnchor="middle" fontFamily="Roboto">EXIT</text>
        </g>
      ) : (
        <g>
          <rect x={780} y={150} width={360} height={120} fill="#1d1e38" stroke="#0a0a14" strokeWidth={5} />
          <circle cx={960} cy={210} r={26} fill="#fff" opacity={0.6} />
          <rect x={160} y={340} width={90} height={32} fill="#0b3a24" /><rect x={1670} y={340} width={90} height={32} fill="#0b3a24" />
          <path d="M0 0 L520 460 L520 560 L0 700 Z" fill="#191a38" /><path d="M1920 0 L1400 460 L1400 560 L1920 700 Z" fill="#191a38" />
        </g>
      )}
      <rect y={top} width={W} height={H - top} fill="#1a1630" />
      {seatRows}
      <g opacity={0.5}>
        {Array.from({length: 18}).map((_, i) => <circle key={i} cx={960 + (i % 2 ? 1 : -1) * 40} cy={top + 30 + i * 28} r={3} fill="#ffe6a0" />)}
      </g>
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ AUDIENCE (rows of heads) ------------------------------ */
export const Audience: React.FC<EnvProps> = ({frame, blur = 0, children, v = 'dense'}) => {
  const heads: React.ReactNode[] = [];
  const rowsN = v === 'wide' ? 9 : 6;
  for (let r = 0; r < rowsN; r++) {
    const t = r / (rowsN - 1);
    const y = lerp(300, 1180, Math.pow(t, 1.4));
    const sc = lerp(v === 'wide' ? 0.3 : 0.55, v === 'wide' ? 1.2 : 1.9, Math.pow(t, 1.4));
    const n = Math.round(lerp(14, 7, t));
    for (let i = -1; i <= n; i++) {
      const seed = r * 60 + i + 3;
      heads.push(
        <Extra key={seed} x={((i + 0.5) / n) * W + (rnd(seed) - 0.5) * 30} y={y} s={sc} hair={HAIRS[Math.floor(rnd(seed) * HAIRS.length)]} top={TOPS[Math.floor(rnd(seed + 1) * TOPS.length)]} seed={seed} frame={frame} style={Math.floor(rnd(seed + 2) * 3)} orb={rnd(seed + 4) > 0.55} />,
      );
    }
  }
  const bg = (
    <g>
      <rect width={W} height={H} fill="#17142a" />
      <ellipse cx={960} cy={140} rx={800} ry={200} fill="#ffb55a" opacity={0.08} />
      {heads}
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ BUS INTERIOR ------------------------------ */
export const BusInterior: React.FC<EnvProps> = ({frame, blur = 0, children, v = 'dusk'}) => {
  const night = v === 'night';
  const winW = 400;
  const scroll = (frame * 3) % 520;
  const panes = [0, 1, 2, 3, 4];
  const bg = (
    <g>
      <defs>
        <linearGradient id="busSky" x1="0" y1="0" x2="0" y2="1">
          {night ? (
            <>
              <stop offset="0" stopColor="#14163a" /><stop offset="0.7" stopColor="#3a2a66" /><stop offset="1" stopColor="#7a4a8a" />
            </>
          ) : (
            <>
              <stop offset="0" stopColor="#5a4f8a" /><stop offset="0.6" stopColor="#c27a9a" /><stop offset="1" stopColor="#f2b27a" />
            </>
          )}
        </linearGradient>
        <clipPath id="winclip">{panes.map((i) => <rect key={i} x={30 + i * (winW + 12)} y={200} width={winW} height={430} />)}</clipPath>
      </defs>
      <rect width={W} height={H} fill="#2e3248" />
      <rect width={W} height={190} fill="#5a5f78" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={40 + i * 500} y={30} width={430} height={110} fill="#8c92ad" stroke="#40445a" strokeWidth={4} />)}
      <rect y={190} width={W} height={10} fill="#d7d8e4" />
      <g clipPath="url(#winclip)">
        <rect y={200} width={W} height={430} fill="url(#busSky)" />
        {night && Array.from({length: 40}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={210 + rnd(i + 9) * 250} r={1.4 + rnd(i + 2) * 1.6} fill="#fff" opacity={0.7} />)}
        <g transform={`translate(${-scroll} 0)`}>
          {Array.from({length: 10}).map((_, i) => (
            <g key={i} transform={`translate(${i * 260} 0)`}>
              <ellipse cx={80} cy={520} rx={70} ry={110} fill={night ? '#0e1226' : '#26294a'} />
              <rect x={74} y={560} width={12} height={90} fill="#0e1226" />
              <rect x={150} y={440 + (i % 3) * 20} width={80} height={150} fill={night ? '#0c1022' : '#3a3358'} />
              <rect x={170} y={470} width={14} height={20} fill="#ffcf7a" opacity={night ? 0.95 : 0.0} />
            </g>
          ))}
        </g>
        {night && Array.from({length: 26}).map((_, i) => (
          <circle key={i} cx={(rnd(i + 30) * W + frame * 4 * (0.5 + rnd(i))) % W} cy={(rnd(i + 50) * 430 + frame * (1.5 + rnd(i + 2))) % 430 + 200} r={2.2} fill="#fff" opacity={0.75} />
        ))}
      </g>
      {panes.map((i) => <rect key={i} x={30 + i * (winW + 12)} y={200} width={winW} height={430} fill="none" stroke="#d7d8e4" strokeWidth={14} />)}
      <rect y={630} width={W} height={40} fill="#444a63" />
      <rect y={670} width={W} height={H - 670} fill="#2a2e44" />
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <rect x={60 + i * 640} y={720} width={540} height={400} rx={46} fill="#2f6a50" stroke="#14281f" strokeWidth={6} />
          <rect x={90 + i * 640} y={750} width={480} height={90} rx={28} fill="#3b7e61" opacity={0.7} />
        </g>
      ))}
      {/* window reflection sheen */}
      <path d="M200 200 L330 200 L150 630 L20 630 Z M720 200 L780 200 L600 630 L540 630 Z" fill="#fff" opacity={0.05} />
      {night && <rect width={W} height={H} fill="#101434" opacity={0.28} />}
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ DUSK STREET ------------------------------ */
export const Street: React.FC<EnvProps> = ({frame, blur = 0, children, p, v}) => {
  const bx = v === 'stop' ? 1250 : lerp(1000, 900, p);
  const bg = (
    <g>
      <defs>
        <linearGradient id="stSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2f2c58" /><stop offset="0.45" stopColor="#8a4f7d" /><stop offset="0.75" stopColor="#e9907a" /><stop offset="1" stopColor="#f6c08a" />
        </linearGradient>
        <radialGradient id="hl"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={620} fill="url(#stSky)" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={300 + i * 520 + Math.sin(frame / 200 + i) * 30} cy={180 + (i % 2) * 70} rx={320} ry={34} fill="#a7587f" opacity={0.55} />)}
      <rect y={440} width={W} height={60} fill="#3b2f55" opacity={0.7} />
      {/* houses */}
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${i * 400 - 60} 0)`}>
          <rect x={0} y={400} width={260} height={170} fill={['#a9c0b6', '#c8b0a0', '#b0b6cc', '#cdbfa4', '#9ab0b0'][i]} />
          <path d="M-20 400 L130 320 L280 400 Z" fill="#6a5a6e" />
          <rect x={30} y={450} width={50} height={60} fill="#2c2c48" /><rect x={160} y={450} width={50} height={60} fill="#ffcf7a" opacity={0.75} />
        </g>
      ))}
      {[250, 900, 1560].map((x, i) => (
        <g key={i}>
          <rect x={x - 8} y={380} width={16} height={230} fill="#2a2036" />
          <circle cx={x} cy={350} r={90} fill="#3f8a4a" /><circle cx={x - 50} cy={390} r={60} fill="#357a40" /><circle cx={x + 55} cy={395} r={55} fill="#3b8446" />
        </g>
      ))}
      <rect y={600} width={W} height={120} fill="#4a8a4e" />
      <rect y={700} width={W} height={380} fill="#3e3a52" />
      <path d="M0 700 H1920" stroke="#cbc3d8" strokeWidth={8} />
      <path d="M0 880 H1920" stroke="#e6e0a0" strokeWidth={8} strokeDasharray="90 70" />
      {/* bus */}
      <g transform={`translate(${bx} 480)`}>
        <rect x={0} y={0} width={620} height={230} rx={34} fill="#f2b92a" stroke="#2a2030" strokeWidth={7} />
        <rect x={20} y={30} width={560} height={86} fill="#2a3150" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={26 + i * 79} y={36} width={70} height={74} fill="#8c99c4" opacity={0.7} stroke="#2a2030" strokeWidth={4} />)}
        <circle cx={120} cy={236} r={44} fill="#1c1828" /><circle cx={500} cy={236} r={44} fill="#1c1828" />
        <circle cx={604} cy={170} r={80} fill="url(#hl)" opacity={0.85} /><circle cx={604} cy={170} r={14} fill="#fff" />
      </g>
      <rect width={W} height={H} fill="#201a3a" opacity={0.18} />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ HOUSE NIGHT ------------------------------ */
export const HouseNight: React.FC<EnvProps> = ({frame, blur = 0, children}) => {
  const bg = (
    <g>
      <rect width={W} height={H} fill="#1a1d36" />
      <rect x={260} y={40} width={1400} height={1040} fill="#2a2e4c" />
      <rect x={260} y={440} width={1400} height={640} fill="#232742" />
      {[[360, 120], [1200, 120], [360, 640], [1200, 640]].map(([x, y], i) => (
        <g key={i}>
          <rect x={x} y={y} width={360} height={260} fill={i === 1 ? '#a8a6f2' : '#0f1224'} stroke="#12152a" strokeWidth={10} />
          {i === 1 && <rect x={x + 20} y={y + 20} width={310} height={220} fill="#bdb9ff" opacity={0.6 + Math.sin(frame / 50) * 0.04} />}
          <path d={`M${x + 180} ${y} V${y + 260}`} stroke="#12152a" strokeWidth={8} />
        </g>
      ))}
      <rect x={800} y={700} width={320} height={380} fill="#0d101e" />
      <path d="M720 700 L1200 700 L1240 760 L680 760 Z" fill="#14182a" />
      <path d="M0 0 H260 V1080 H0 Z" fill="#101324" />
      <path d="M80 1080 L90 600 M90 700 L150 640 M88 800 L30 740" stroke="#06070f" strokeWidth={8} />
      <path d="M760 760 L1160 760 L1500 1080 L420 1080Z" fill="#fff" opacity={0.03} />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ GALAXY ------------------------------ */
export const Galaxy: React.FC<EnvProps> = ({frame, blur = 0, children}) => {
  const bg = (
    <g>
      <defs>
        <radialGradient id="gcore"><stop offset="0" stopColor="#fff2d8" /><stop offset="0.25" stopColor="#d9b0ff" stopOpacity="0.9" /><stop offset="1" stopColor="#4a4fd0" stopOpacity="0" /></radialGradient>
        <radialGradient id="gbg" cx="0.5" cy="0.5" r="0.7"><stop offset="0" stopColor="#2a2f6a" /><stop offset="1" stopColor="#080a1c" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="url(#gbg)" />
      {Array.from({length: 160}).map((_, i) => <circle key={i} cx={rnd(i) * W} cy={rnd(i + 99) * H} r={0.6 + rnd(i + 7) * 2} fill="#fff" opacity={0.3 + 0.7 * Math.abs(Math.sin(frame / (20 + rnd(i) * 40) + i))} />)}
      <g transform={`translate(960 520) rotate(${-24 + frame * 0.01})`}>
        {[1, 0.8, 0.6, 0.45].map((s, i) => <ellipse key={i} rx={560 * s} ry={150 * s} fill={['#4a56c8', '#7a6adc', '#a58ae8', '#d9c0ff'][i]} opacity={0.22 + i * 0.05} />)}
        <ellipse rx={260} ry={90} fill="url(#gcore)" />
      </g>
      <text x={40} y={1040} fontSize={20} fill="#fff" opacity={0.5} fontFamily="Roboto">NASA</text>
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ BEDROOM ------------------------------ */
export const Bedroom: React.FC<EnvProps> = ({frame, blur = 0, children}) => {
  const bg = (
    <g>
      <rect width={W} height={H} fill="#4a5578" />
      <path d="M0 0 L480 220 L480 760 L0 1080 Z" fill="#3e4868" />
      <path d="M1920 0 L1440 220 L1440 760 L1920 1080 Z" fill="#3a4464" />
      <rect x={480} y={220} width={960} height={540} fill="#59658c" />
      <path d="M0 1080 L480 760 L1440 760 L1920 1080 Z" fill="#7a3a68" />
      <rect x={900} y={300} width={420} height={250} fill="#e7e2ee" stroke="#e8b6c0" strokeWidth={10} />
      <rect x={910} y={310} width={400} height={230} fill="#b4bcd8" />
      <path d="M910 540 Q1100 470 1310 540 L1310 540 L910 540Z" fill="#2c2c44" /><path d="M960 540 V440 M1010 540 V420 M1150 540 V450 M1250 540 V430" stroke="#3a2a3a" strokeWidth={5} />
      <path d="M1110 310 V540" stroke="#e8b6c0" strokeWidth={8} />
      <rect x={580} y={330} width={110} height={150} fill="#e8e0d6" /><circle cx={620} cy={390} r={18} fill="#c84a5a" /><circle cx={650} cy={420} r={14} fill="#304a8a" />
      <rect x={1180} y={600} width={190} height={20} fill="#6a3a2a" /><rect x={1200} y={620} width={14} height={140} fill="#5a2f22" /><rect x={1340} y={620} width={14} height={140} fill="#5a2f22" />
      <rect x={1240} y={540} width={110} height={70} fill="#222436" stroke="#14152a" strokeWidth={4} />
      <path d="M1180 600 L1160 540 L1200 520" stroke="#d98a3a" strokeWidth={7} fill="none" />
      <circle cx={1200} cy={522} r={60} fill="#ffb454" opacity={0.18 + Math.sin(frame / 50) * 0.01} />
      <rect x={520} y={560} width={80} height={200} fill="#8a4a2a" />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ CLASSROOM ------------------------------ */
export const Classroom: React.FC<EnvProps> = ({frame, blur = 0, children, v}) => {
  const empty = v === 'empty';
  const bg = (
    <g>
      <defs>
        <linearGradient id="clWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f1f4ff" /><stop offset="1" stopColor="#b6c0d8" /></linearGradient>
      </defs>
      <rect width={W} height={H} fill="#4a4c5c" />
      <rect y={620} width={W} height={H - 620} fill={empty ? '#3a3f55' : '#2f3244'} />
      <rect x={empty ? 760 : 420} y={90} width={empty ? 400 : 520} height={empty ? 560 : 520} fill="url(#clWin)" stroke="#d9dbe6" strokeWidth={14} />
      <path d={`M${empty ? 960 : 680} 90 V${empty ? 650 : 610} M${empty ? 760 : 420} 330 H${empty ? 1160 : 940}`} stroke="#d9dbe6" strokeWidth={10} />
      <circle cx={empty ? 940 : 700} cy={300} r={110} fill="#4e8a54" opacity={0.7} /><circle cx={empty ? 880 : 640} cy={380} r={80} fill="#3f7a48" opacity={0.7} />
      <path d={`M${empty ? 780 : 440} 610 L${empty ? 880 : 640} 330 L${empty ? 930 : 700} 330 L${empty ? 840 : 500} 610 Z`} fill="#fff" opacity={0.15} />
      {empty ? (
        <g>
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <rect x={100 + i * 460} y={700} width={420} height={60} fill="#5a4a3e" stroke="#1a1218" strokeWidth={4} />
              <path d={`M${160 + i * 460} 700 V560 M${200 + i * 460} 700 V560 M${420 + i * 460} 700 V560 M${460 + i * 460} 700 V560 M${150 + i * 460} 560 H${480 + i * 460}`} stroke="#22181c" strokeWidth={10} />
            </g>
          ))}
          <path d="M760 1080 L1160 1080 L1100 760 L820 760Z" fill="#cfd8ff" opacity={0.18} />
        </g>
      ) : (
        <g>
          <rect x={60} y={760} width={420} height={90} fill="#2a2c3a" /><rect x={1440} y={760} width={420} height={90} fill="#2a2c3a" />
          <rect x={0} y={880} width={W} height={200} fill="#3a2e2a" stroke="#1a1218" strokeWidth={6} />
          <rect x={1100} y={90} width={600} height={300} fill="#2b4a3a" stroke="#c9a86a" strokeWidth={10} opacity={0.0} />
        </g>
      )}
      <rect width={W} height={H} fill="#10121f" opacity={0.12 + Math.sin(frame / 90) * 0.01} />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ SPOTLIGHT VOID ------------------------------ */
export const Spotlight: React.FC<EnvProps> = ({frame, blur = 0, children, v}) => {
  const bg = (
    <g>
      <defs>
        <radialGradient id="spVoid" cx="0.5" cy="0.45" r="0.55"><stop offset="0" stopColor="#d9dbe8" stopOpacity="0.95" /><stop offset="0.45" stopColor="#c0c3d6" stopOpacity="0.9" /><stop offset="0.46" stopColor="#6a6d84" stopOpacity="0.35" /><stop offset="1" stopColor="#05040c" stopOpacity="0" /></radialGradient>
      </defs>
      <rect width={W} height={H} fill="#07060f" />
      <path d="M0 -40 L960 560 L-0 300Z" fill="#fff" opacity={0.06} />
      <circle cx={960} cy={500} r={v === 'wide' ? 330 : 440} fill="url(#spVoid)" />
      <circle cx={960} cy={500} r={v === 'wide' ? 330 : 440} fill="none" stroke="#9a9cb4" strokeWidth={10} opacity={0.4} />
      {Array.from({length: 40}).map((_, i) => <circle key={i} cx={560 + rnd(i) * 800} cy={(rnd(i + 3) * 900 + frame * (0.4 + rnd(i + 5))) % 1000} r={1.5 + rnd(i + 8) * 2.5} fill="#fff" opacity={0.3 + rnd(i + 11) * 0.5} />)}
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

/** ------------------------------ WHITE WIREFRAME VOID ------------------------------ */
export const Wireframe: React.FC<EnvProps> = ({frame, blur = 0, children}) => {
  const lines: React.ReactNode[] = [];
  for (let i = 0; i <= 12; i++) lines.push(<path key={'a' + i} d={`M${960 + (i - 6) * 40} 480 L${(i - 6) * 330 + 960} 1080`} stroke="#8a8da0" strokeWidth={2} />);
  for (let j = 0; j < 9; j++) lines.push(<path key={'b' + j} d={`M0 ${480 + Math.pow(j / 8, 2) * 600} H${W}`} stroke="#8a8da0" strokeWidth={2} />);
  const bg = (
    <g>
      <rect width={W} height={H} fill="#e8e9f0" />
      <rect y={0} width={W} height={480} fill="#dfe0ea" />
      {lines}
      <path d="M0 0 L560 300 L560 480 L0 640Z M1920 0 L1360 300 L1360 480 L1920 640Z" fill="#fff" opacity={0.7} stroke="#8a8da0" strokeWidth={3} />
      <rect x={560} y={300} width={800} height={180} fill="#f4f4f8" stroke="#8a8da0" strokeWidth={3} />
      <rect width={W} height={H} fill="#fff" opacity={0.15 * Math.sin(frame / 20) + 0.0} />
    </g>
  );
  return <Shell blur={blur} bg={bg}>{children}</Shell>;
};

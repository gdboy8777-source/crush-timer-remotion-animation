import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Char} from './Char';
import {Cafeteria, Hallway, Library, EnvProps} from './envs1';
import {Auditorium, Audience, BusInterior, Street, HouseNight, Galaxy, Bedroom, Classroom, Spotlight, Wireframe} from './envs2';
import {Notebook, Phone, StudyScreen, FourPanel, SpeedLines, ComputerLab} from './props';
import {Dust, Rays, Vignette, Grain, Grade, Title, Source, FlashOverlay, fonts} from './fx';
import {SceneDef, EnvName} from './scenes';
import {FPS, W, H, lerp, easeInOut, clamp} from './lib';

const ENVS: Record<EnvName, React.FC<EnvProps>> = {
  cafe: Cafeteria, hall: Hallway, lib: Library, audit: Auditorium, audience: Audience, bus: BusInterior,
  street: Street, house: HouseNight, galaxy: Galaxy, bedroom: Bedroom, class: Classroom, spot: Spotlight,
  wire: Wireframe, notebook: Notebook, phone: Phone, study: StudyScreen, four: FourPanel, speed: SpeedLines, lab: ComputerLab,
};

export const FADE = 8;

const camTransform = (type: SceneDef['cam'], p: number, z: number, f: number) => {
  const e = easeInOut(clamp(p));
  let s = z;
  let tx = 0;
  let ty = 0;
  switch (type) {
    case 'push': s = z * lerp(1, 1.1, e); break;
    case 'pull': s = z * lerp(1.1, 1, e); break;
    case 'panL': s = z * 1.08; tx = lerp(40, -40, e); break;
    case 'panR': s = z * 1.08; tx = lerp(-40, 40, e); break;
    case 'rise': s = z * 1.06; ty = lerp(30, -30, e); break;
    case 'drift': s = z * 1.05; tx = Math.sin(f / 90) * 22; ty = Math.cos(f / 110) * 14; break;
    default: break;
  }
  // subtle handheld micro-motion
  tx += Math.sin(f / 7.3) * 1.6 + Math.sin(f / 3.1) * 0.7;
  ty += Math.cos(f / 8.7) * 1.4;
  return `translate(${tx}px, ${ty}px) scale(${s})`;
};

export const SceneView: React.FC<{sc: SceneDef; dur: number; fadeIn: number}> = ({sc, dur, fadeIn}) => {
  const lf = useCurrentFrame();
  const f = Math.max(0, lf - fadeIn);
  const p = clamp(f / Math.max(1, dur));
  const Env = ENVS[sc.env];
  const opacity = sc.trans === 'cut' ? 1 : clamp(lf / Math.max(1, fadeIn));
  const whip = sc.trans === 'whip' ? (1 - clamp(lf / 10)) * 160 : 0;
  const tint = sc.tint ?? '#7a82b8';
  return (
    <AbsoluteFill style={{opacity, background: '#000', overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: camTransform(sc.cam, p, sc.z ?? 1, f) + ` translateX(${whip}px)`, transformOrigin: '50% 50%', filter: whip ? `blur(${whip / 12}px)` : undefined}}>
        <Env frame={f} p={p} v={sc.v} blur={sc.blur}>
          {(sc.chars ?? []).map((c, i) => {
            const {k, e, ...rest} = c;
            return <Char key={i} kind={k} expr={e} frame={f} {...rest} />;
          })}
          {sc.table != null && (
            <g>
              <path d={`M-40 ${sc.table} L${W + 40} ${sc.table} L${W + 40} ${H + 40} L-40 ${H + 40} Z`} fill="#d7d6e6" stroke="#8f8ca5" strokeWidth={4} />
              <path d={`M-40 ${sc.table} L${W + 40} ${sc.table}`} stroke="#fff" strokeWidth={6} opacity={0.7} />
              <rect x={-40} y={sc.table + 6} width={W + 80} height={H} fill="#0d0f1c" opacity={0.18} />
            </g>
          )}
        </Env>
        {sc.fx?.page && (
          <div style={{position: 'absolute', left: -60, top: 120, width: 640, height: 760, background: '#f2efe6', transform: 'rotate(-8deg) skewY(2deg)', filter: 'blur(14px)', opacity: 0.9, boxShadow: '0 0 60px rgba(0,0,0,0.5)'}} />
        )}
        {sc.dots != null && (
          <svg width={W} height={H} style={{position: 'absolute', inset: 0}}>
            {Array.from({length: sc.dots}).map((_, i) => {
              const lit = f / FPS > i * 0.5;
              return <circle key={i} cx={560 + i * 44} cy={1008} r={12} fill={lit ? '#fff2cc' : '#4a4a5a'} stroke="#16121b" strokeWidth={3} />;
            })}
            <circle cx={560 + sc.dots * 44} cy={1008} r={13} fill="none" stroke="#fff" strokeWidth={3} />
          </svg>
        )}
      </AbsoluteFill>
      {sc.fx?.rays && <Rays frame={f} />}
      {sc.fx?.dust != null && <Dust frame={f} count={sc.fx.dust} bokeh={sc.fx.bokeh} />}
      {sc.fx?.bokeh && !sc.fx.dust && <Dust frame={f} count={18} bokeh />}
      {sc.fx?.snow && <Dust frame={f} count={30} color="#ffffff" />}
      <Grade tint={tint} amount={sc.tintAmt ?? 0.28} />
      <Vignette strength={sc.vig ?? 0.7} />
      <Grain frame={lf} />
      {sc.title && <Title spec={sc.title} f={f} dur={dur} />}
      {sc.src && <Source text={sc.src} f={f} />}
      {sc.flash && <FlashOverlay f={f} />}
      <div style={{display: 'none', fontFamily: fonts.mont}} />
    </AbsoluteFill>
  );
};

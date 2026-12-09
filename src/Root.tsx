import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {SCENES, TOTAL_SECONDS} from './scenes';
import {SceneView, FADE} from './Scene';
import {Subtitle} from './fx';
import {FPS, W, H} from './lib';

export type MainProps = {showSubs: boolean; withAudio: boolean};

const fi = (i: number) => (i === 0 || SCENES[i].trans === 'cut' ? 0 : FADE);

export const Main: React.FC<MainProps> = ({showSubs, withAudio}) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: '#000'}}>
      {SCENES.map((sc, i) => {
        const start = Math.round(sc.s * FPS);
        const end = i + 1 < SCENES.length ? Math.round(SCENES[i + 1].s * FPS) : Math.round(TOTAL_SECONDS * FPS);
        const fadeIn = fi(i);
        const nextFade = i + 1 < SCENES.length ? fi(i + 1) : 0;
        return (
          <Sequence key={i} from={start - fadeIn} durationInFrames={end - start + fadeIn + nextFade} layout="none">
            <SceneView sc={sc} dur={end - start} fadeIn={fadeIn} />
          </Sequence>
        );
      })}
      {showSubs && <Subtitle t={frame / FPS} />}
      {withAudio && <Audio src={staticFile('narration.webm')} />}
    </AbsoluteFill>
  );
};

export const RemotionRoot: React.FC = () => (
  <Composition
    id="CrushTimer"
    component={Main}
    durationInFrames={Math.round(TOTAL_SECONDS * FPS)}
    fps={FPS}
    width={W}
    height={H}
    defaultProps={{showSubs: true, withAudio: true}}
  />
);

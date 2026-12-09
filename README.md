# Crush Timer — Remotion reverse-engineered animation

A full re-creation (reverse engineering) of the animated explainer video
**"What If You Could See How Long Someone Has Crush on You?"** (13:43, 1080p/30fps, Bangla narration)
built with [Remotion](https://github.com/remotion-dev/remotion) + React + SVG.

Everything is code — characters, environments, camera, FX, titles, subtitles — so you can reuse the
engine to build many more videos in the same style.

## Run

```bash
npm install
npm start                       # Remotion Studio
npm run render                  # -> out/crush-timer.mp4 (1920x1080, with narration + subtitles)
npx remotion still CrushTimer --frame=1500 out/frame.png
```

Props (`--props='{"showSubs":false,"withAudio":true}'`):
`showSubs` burns the Bangla SRT into the video, `withAudio` mounts `public/narration.webm`
(audio track extracted from the source video).

Rendering locally is slow on small machines, so `.github/workflows/render.yml` renders the
video in 8 parallel chunks on GitHub Actions, muxes the narration and publishes a Release.

## Architecture (how the original video was decomposed)

| File | What it is |
|---|---|
| `src/subs.json`, `public/original.bn.srt` | The SRT (380 cues) — the master timeline |
| `src/scenes.ts` | **Shot list**: ~100 scenes keyed to SRT seconds — environment, camera move, characters, expressions, orbs/timers, titles, sources |
| `src/Char.tsx` | Character rig: round-head cartoon style, curl antenna, expressions, blink, lip-sync, poses (FK arms), hair/outfit presets, props, golden **orb timers** |
| `src/envs1.tsx`, `src/envs2.tsx` | Environments: cafeteria, hallway, library, auditorium, audience, bus interior, dusk street, house, galaxy, bedroom, classroom, spotlight void, wireframe |
| `src/props.tsx` | Close-up inserts: notebook, phone, study screen, 4-panel spotlight, speed lines, computer lab |
| `src/fx.tsx` | Dust/bokeh, light rays, vignette, film grain, colour grade, kinetic titles, source captions, Bangla subtitles |
| `src/Scene.tsx` | Scene renderer: camera push/pull/pan/drift + handheld jitter, depth-of-field blur, cross-fades, whip transition |

### Visual language of the original
- Flat 2D "cartoon explainer" look: thick dark outlines, white-lavender round heads, saturated hoodie colours
- Moody blue-grey grading, heavy vignette, film grain, soft dust and bokeh, depth-of-field on the background plate
- **Golden orb** floating above a head = someone's crush; label under it = how long it has been lit
  (`H:MM:SS` or `Y YEARS · M MONTHS · D DAYS`)
- Slow push-ins/pull-outs on every shot, close-ups with blurred backgrounds, cut-ins to notebooks/phone/study screens

### Make a new video
1. Put your SRT in `src/subs.json` (`[{i,s,e,t}]`) and your narration in `public/`.
2. Write a new shot list like `src/scenes.ts` (one row per scene).
3. Add environments/characters if needed and render.

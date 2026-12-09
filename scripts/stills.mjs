import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import path from 'path';
const times = process.argv.slice(2).map(Number);
const entry = path.resolve('src/index.ts');
const serveUrl = await bundle({entryPoint: entry, publicDir: path.resolve('public')});
const props = {showSubs: false, withAudio: false};
const comp = await selectComposition({serveUrl, id: 'CrushTimer', inputProps: props});
for (const t of times) {
  const frame = Math.round(t * 30);
  await renderStill({composition: comp, serveUrl, frame, output: `out/still_${String(t).padStart(3, '0')}.jpg`, inputProps: props, imageFormat: 'jpeg', jpegQuality: 80, scale: 0.5, timeoutInMS: 120000});
  console.log('done', t);
}

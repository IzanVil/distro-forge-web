import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const [recording, bootDir, outDir, bootSecondsArg] = process.argv.slice(2);
if (!recording || !bootDir || !outDir) throw new Error('usage: make-video.mjs <recording dir> <boot shots dir> <out dir> [boot seconds]');
const bootSeconds = bootSecondsArg ? Number(bootSecondsArg) : Infinity;
const { frames, marks } = JSON.parse(readFileSync(join(recording, 'frames.json'), 'utf8'));
const BUILD_SECONDS = 14;
const BUILD_FPS = 8;
const BOOT_STEP = 0.15;
const HOLD = 2.5;
const MAX_STILL = 1.2;

const entries = [];
const add = (file, duration) => entries.push({ file: resolve(file), duration });
const frame = (f) => join(recording, 'frames', f.file);
const between = (from, to) => frames.filter((f) => f.t >= from && f.t < to);

const wizard = between(marks.start, marks.build);
wizard.forEach((f, i) => add(frame(f), Math.min(MAX_STILL, (wizard[i + 1]?.t ?? marks.build) - f.t)));

const build = between(marks.build, marks.done);
const picks = BUILD_SECONDS * BUILD_FPS;
for (let i = 0; i < picks; i++) {
  const at = marks.build + ((marks.done - marks.build) * i) / picks;
  const shown = build.filter((f) => f.t <= at).at(-1) ?? build[0];
  add(frame(shown), 1 / BUILD_FPS);
}

const done = between(marks.done, marks.end + 1);
const posterFrame = frame(done.find((f) => f.t >= marks.done + 1.5) ?? done.at(-1));
done.forEach((f, i) => add(frame(f), Math.max(0.04, Math.min(MAX_STILL, (done[i + 1]?.t ?? marks.end) - f.t))));

const ff = (args) => execFileSync('ffmpeg', ['-hide_banner', '-loglevel', 'error', '-y', ...args], { stdio: 'inherit' });
const bootJpg = join(recording, 'boot-jpg');
mkdirSync(bootJpg, { recursive: true });
const boot = readdirSync(bootDir).filter((f) => f.endsWith('.png')).sort().slice(0, bootSeconds);
for (const f of boot) ff(['-i', join(bootDir, f), '-q:v', '2', join(bootJpg, f.replace(/\.png$/, '.jpg'))]);
boot.forEach((f) => add(join(bootJpg, f.replace(/\.png$/, '.jpg')), BOOT_STEP));
add(join(bootJpg, boot.at(-1).replace(/\.png$/, '.jpg')), HOLD);

mkdirSync(outDir, { recursive: true });
const list = join(recording, 'concat.txt');
writeFileSync(list, `ffconcat version 1.0\n${entries.map((e) => `file '${e.file}'\nduration ${e.duration.toFixed(3)}`).join('\n')}\nfile '${entries.at(-1).file}'\n`);
const total = entries.reduce((sum, e) => sum + e.duration, 0);
console.log(`segments: wizard ${wizard.length} frames, build ${picks}, done ${done.length}, boot ${boot.length}; ${total.toFixed(1)} s`);

for (const width of [1280, 720]) {
  const height = Math.round((width * 10) / 16 / 2) * 2;
  const vf = `scale=${width}:${height}:flags=lanczos,fps=30,format=yuv420p`;
  const input = ['-f', 'concat', '-safe', '0', '-i', list];
  ff([...input, '-vf', vf, '-an', '-c:v', 'libx264', '-preset', 'slow', '-crf', width === 1280 ? '24' : '26', '-movflags', '+faststart', join(outDir, `build-${width}.mp4`)]);
  ff([...input, '-vf', vf, '-an', '-c:v', 'libvpx-vp9', '-b:v', '0', '-crf', width === 1280 ? '34' : '36', '-row-mt', '1', '-deadline', 'good', '-cpu-used', '2', join(outDir, `build-${width}.webm`)]);
  ff(['-i', posterFrame, '-vf', `scale=${width}:${height}:flags=lanczos`, '-c:v', 'libwebp', '-quality', '82', join(outDir, `poster-${width}.webp`)]);
}

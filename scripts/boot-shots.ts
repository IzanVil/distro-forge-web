import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { createConnection, type Socket } from 'node:net';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const [iso, outPrefix, secondsArg, keyArg] = process.argv.slice(2);
if (!iso || !outPrefix || !secondsArg) throw new Error('usage: boot-shots.ts <iso> <out-prefix> <seconds> [<second>:<qcode>[+<qcode>]]');
const seconds = Number(secondsArg);
const [width, height] = (process.env.BOOT_SIZE ?? '1280x800').split('x');
const [keySecond, keyCode] = keyArg ? [Number(keyArg.split(':')[0]), keyArg.split(':')[1]] : [-1, ''];
const dir = mkdtempSync(join(tmpdir(), 'boot-shots-'));
const socketPath = join(dir, 'qmp.sock');

const qemu = spawn(
  'qemu-system-x86_64',
  ['-enable-kvm', '-cpu', 'host', '-m', '4096', '-smp', '4', '-cdrom', resolve(iso), '-boot', 'd', '-display', 'none',
   '-device', `VGA,edid=on,xres=${width},yres=${height}`, '-qmp', `unix:${socketPath},server=on,wait=off`, '-no-reboot'],
  { stdio: ['ignore', 'inherit', 'inherit'] },
);

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

async function connect(): Promise<Socket> {
  for (let i = 0; i < 50; i++) {
    try {
      return await new Promise<Socket>((done, fail) => {
        const socket = createConnection(socketPath, () => done(socket));
        socket.once('error', fail);
      });
    } catch {
      await wait(100);
    }
  }
  throw new Error('QMP socket never opened');
}

const socket = await connect();
let buffer = '';
const waiting: ((reply: Record<string, unknown>) => void)[] = [];
socket.on('data', (chunk) => {
  buffer += chunk.toString();
  let end;
  while ((end = buffer.indexOf('\n')) >= 0) {
    const line = buffer.slice(0, end).trim();
    buffer = buffer.slice(end + 1);
    if (!line) continue;
    const reply = JSON.parse(line) as Record<string, unknown>;
    if ('return' in reply || 'error' in reply) waiting.shift()?.(reply);
  }
});
const command = (execute: string, args?: Record<string, unknown>) =>
  new Promise<Record<string, unknown>>((done) => {
    waiting.push(done);
    socket.write(`${JSON.stringify(args ? { execute, arguments: args } : { execute })}\n`);
  });

await command('qmp_capabilities');
for (let s = 0; s < seconds; s++) {
  const started = Date.now();
  if (s === keySecond) await command('send-key', { keys: keyCode.split('+').map((data) => ({ type: 'qcode', data })) });
  const file = resolve(`${outPrefix}-${String(s).padStart(4, '0')}.png`);
  const reply = await command('screendump', { filename: file, format: 'png' });
  if ('error' in reply) console.error(JSON.stringify(reply.error));
  await wait(Math.max(0, 1000 - (Date.now() - started)));
}
await command('quit').catch(() => undefined);
socket.destroy();
qemu.kill('SIGTERM');
rmSync(dir, { recursive: true, force: true });

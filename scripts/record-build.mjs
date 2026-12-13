import { chromium } from '@playwright/test';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const [localesPath, outDir, base = 'http://127.0.0.1:8484'] = process.argv.slice(2);
if (!localesPath || !outDir) throw new Error('usage: record-build.mjs <app locales en.json> <out dir> [base url]');
const t = JSON.parse(readFileSync(localesPath, 'utf8'));
const PAUSE = 900;
mkdirSync(join(outDir, 'frames'), { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, colorScheme: 'light', baseURL: base });
await context.addInitScript(() => localStorage.setItem('distro-forge.language', 'en'));
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
const frames = [];
const marks = {};
cdp.on('Page.screencastFrame', ({ data, metadata, sessionId }) => {
  const file = `${String(frames.length).padStart(6, '0')}.jpg`;
  writeFileSync(join(outDir, 'frames', file), Buffer.from(data, 'base64'));
  frames.push({ file, t: metadata.timestamp });
  cdp.send('Page.screencastFrameAck', { sessionId }).catch(() => {});
});
const mark = (name) => {
  marks[name] = Date.now() / 1000;
};
const save = () => writeFileSync(join(outDir, 'frames.json'), JSON.stringify({ frames, marks }, null, 1));

const next = async (step) => {
  await page.waitForTimeout(PAUSE);
  await page.getByRole('button', { name: t.wizard.next.replace('{{step}}', t.steps[step].nav) }).click();
  await page.getByRole('heading', { level: 1, name: t.steps[step].title }).waitFor();
};

await page.goto('/#/doctor');
await page.getByText(t.doctor.allOk).waitFor();
await cdp.send('Page.startScreencast', { format: 'jpeg', quality: 92, maxWidth: 1280, maxHeight: 800, everyNthFrame: 1 });
mark('start');
await page.waitForTimeout(1500);
await page.getByRole('button', { name: t.doctor.continue }).click();
await page.getByRole('heading', { level: 1, name: t.steps.base.title }).waitFor();
const name = page.getByLabel(t.base.name.label);
await name.clear();
await name.pressSequentially('Forge Lab', { delay: 80 });
await next('desktop');
await next('packages');
const search = page.getByRole('combobox', { name: t.packages.add.search });
await search.pressSequentially('htop', { delay: 90 });
await page.getByRole('option', { name: /^htop\s/ }).click();
await next('appearance');
await next('system');
const hostname = page.getByLabel(t.system.hostname.label);
await hostname.clear();
await hostname.pressSequentially('forge-lab', { delay: 80 });
await next('scripts');
await next('review');
await page.waitForTimeout(1500);
await page.getByRole('button', { name: t.review.build }).click();
await page.getByRole('list', { name: t.progress.phases }).waitFor();
mark('build');
save();
await page.getByRole('link', { name: new RegExp(t.progress.download) }).waitFor({ timeout: 60 * 60 * 1000 });
mark('done');
await page.waitForTimeout(3000);
await cdp.send('Page.stopScreencast');
mark('end');
save();
console.log(JSON.stringify({ frames: frames.length, marks, url: page.url() }));
await browser.close();

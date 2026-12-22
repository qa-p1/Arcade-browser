// The popup page itself (dist/chromium), with a stand-in for the background: its keyboard, and what it says when
// something fails. It needs neither the helper nor an Arcade app.

import { after, before, beforeEach, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer, type Server } from 'node:http';
import { extname, join } from 'node:path';
import { chromium, type Browser, type Page } from 'playwright';

const dist = join(import.meta.dirname, '../../dist/chromium');
const TYPES: Record<string, string> = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };

let server: Server;
let origin: string;
let browser: Browser;
let page: Page;

/** Runs in the page before its script: the parts of `chrome` the popup uses. */
function standIn(): void {
  const offer = (ref: string, title: string, more = {}) => ({ ref, title, appName: 'Arcade Box', action: ref, enabled: true, rank: 1, ...more });
  const entries = [
    { offer: offer('box/resize-old', 'Resize video', { enabled: false, reason: 'Needs FFmpeg' }), item: { type: 'file/video' } },
    { offer: offer('box/resize', 'Resize image'), item: { type: 'file/image' } },
    { offer: offer('box/resize-text', 'Resize text box'), item: { type: 'text/plain' } },
    { offer: offer('box/broken', 'Broken action'), item: { type: 'text/plain' } },
  ];
  const jobs = [
    { id: 1, title: 'Read a QR code', app: 'Arcade Box', status: 'done', texts: ['https://example.com'] },
    { id: 2, title: 'Compress video', app: 'Arcade Box', status: 'running', fraction: 0.4, message: '40%' },
  ];
  const answers: Record<string, (m: { ref?: string; job?: number }) => unknown> = {
    status: () => ({ state: 'connected', detail: '', hello: { apps: [{ installed: true }, { installed: true }] }, jobs, tools: '#', hostAccess: true, target: 'chromium' }),
    catalog: () => ({ entries }),
    prefs: () => ({ pinned: [], hidden: [], defaults: {} }),
    form: (m) => (m.ref === 'box/broken' ? { error: 'Arcade Box didn’t answer' } : { title: entries.find((e) => e.offer.ref === m.ref)!.offer.title, app: 'Arcade Box', options: { controls: [] } }),
    cancel: () => ({ error: 'That job is already done' }),
  };
  Object.defineProperty(globalThis, 'chrome', {
    value: {
      runtime: { sendMessage: async (m: { type: string; ref?: string; job?: number }) => answers[m.type]?.(m) ?? {}, onMessage: { addListener() {} } },
      storage: { local: { get: async () => ({}) } },
      tabs: { query: async () => [{ url: 'https://example.com/', title: 'Example' }] },
    },
  });
}

before(async () => {
  server = createServer((request, response) => {
    const path = new URL(request.url!, 'http://x').pathname;
    readFile(join(dist, path)).then(
      (body) => response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' }).end(body),
      () => response.writeHead(404).end(),
    );
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  origin = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHROMIUM ? undefined : 'chromium', executablePath: process.env.PLAYWRIGHT_CHROMIUM });
});

after(async () => {
  await browser?.close();
  server?.close();
});

beforeEach(async () => {
  await page?.close();
  page = await browser.newPage({ viewport: { width: 380, height: 600 }, permissions: ['clipboard-write', 'clipboard-read'], colorScheme: process.env.SHOTS_DARK ? 'dark' : 'light' });
  await page.addInitScript(standIn);
  await page.goto(`${origin}/popup.html`);
  await page.waitForSelector('#search');
});

const focused = () => page.evaluate(() => document.activeElement?.closest('[data-ref]')?.getAttribute('data-ref') ?? document.activeElement?.id);
const shot = async (name: string) => {
  if (process.env.SHOTS) await page.screenshot({ path: join(process.env.SHOTS, `${name}.png`) });
};

test('Enter in the search opens the first action that can run', async () => {
  await page.fill('#search', 'resize');
  await shot('search');
  await page.press('#search', 'Enter');
  await page.waitForSelector('#input-file');
  assert.equal(await page.textContent('#body .t-title-sm'), 'Resize image');
  await shot('form');
});

test('the arrow keys walk from the search through the actions and back', async () => {
  await page.fill('#search', 'resize');
  await page.press('#search', 'ArrowDown');
  assert.equal(await focused(), 'box/resize');
  await page.keyboard.press('ArrowDown');
  assert.equal(await focused(), 'box/resize-text', 'the action that can’t run is passed over');
  await page.keyboard.press('ArrowDown');
  assert.equal(await focused(), 'box/resize-text');
  await page.keyboard.press('ArrowUp');
  await page.keyboard.press('ArrowUp');
  assert.equal(await focused(), 'search');
});

test('Enter with nothing typed runs nothing', async () => {
  await page.press('#search', 'Enter');
  assert.equal(await page.locator('form').count(), 0);
});

test('an action that can’t be opened says why, and the next success clears it', async () => {
  await page.fill('#search', 'broken');
  await page.press('#search', 'Enter');
  await page.waitForFunction(() => document.querySelector('#problem')?.textContent === 'Arcade Box didn’t answer');
  await shot('problem');
  await page.click('[data-job="2"] >> text=Cancel');
  await page.waitForFunction(() => document.querySelector('#problem')?.textContent === 'That job is already done');
  await page.click('#clear');
  await page.waitForFunction(() => document.querySelector('#problem')?.textContent === '');
});

test('Copy says it copied', async () => {
  await shot('home');
  assert.equal(await page.locator('text=https://example.com').count(), 1, 'the result is shown once');
  await page.click('[data-job="1"] >> text=Copy');
  await page.waitForSelector('text=Copied');
  assert.equal(await page.evaluate(() => navigator.clipboard.readText()), 'https://example.com');
});

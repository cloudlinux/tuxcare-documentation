#!/usr/bin/env node
/**
 * Client-side navigation smoke check.
 *
 * Guards the bug where switching layout (HomeLayout <-> Layout <-> NotFound)
 * emptied the page: Vue removed #app and only a full reload brought the site
 * back. Also checks the chunk-load-error recovery that a deploy triggers for
 * tabs opened before it.
 *
 * Usage:
 *   yarn vuepress build docs
 *   node scripts/nav-smoke.mjs            # serves dist/ itself on a free port
 *   node scripts/nav-smoke.mjs http://localhost:8080   # or an already-served site
 */
import { chromium } from 'playwright';
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const DIST = fileURLToPath(new URL('../docs/.vuepress/dist/', import.meta.url));
const TYPES = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.pdf': 'application/pdf',
};

function serveDist() {
  if (!existsSync(DIST)) {
    console.error(`No build found at ${DIST}\nRun: yarn vuepress build docs`);
    process.exit(2);
  }
  const server = createServer((req, res) => {
    let path;
    try { path = decodeURIComponent(req.url.split('?')[0]); } catch { res.writeHead(400).end('Bad Request'); return; }
    let p = join(DIST, normalize(path));
    if (!p.startsWith(DIST)) { res.writeHead(403).end(); return; }
    if (existsSync(p) && statSync(p).isDirectory()) p = join(p, 'index.html');
    if (!existsSync(p)) { res.writeHead(404).end('Not Found'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[extname(p)] || 'application/octet-stream' });
    createReadStream(p).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => resolve({ server, base: `http://127.0.0.1:${server.address().port}` }));
  });
}

const external = process.argv[2]?.replace(/\/+$/, '');
const { server, base } = external ? { server: null, base: external } : await serveDist();
const pathOf = (p) => new URL(p.url()).pathname;

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const ctx = await browser.newContext();
// Third-party tags are irrelevant here and are not reachable from CI.
await ctx.route('**://*.cookiebot.com/**', (r) => r.abort());
await ctx.route('**://*.googletagmanager.com/**', (r) => r.abort());

const results = [];
const check = (name, pass, detail) => {
  results.push({ name, pass, detail });
  console.log(`${pass ? '  ok  ' : ' FAIL '} ${name}${detail ? ` - ${detail}` : ''}`);
};

// Registered on the context so every page opened below is watched, not just the first.
const pageErrors = [];
ctx.on('page', (p) => p.on('pageerror', (e) => pageErrors.push(`${pathOf(p)}: ${e.message}`)));
const page = await ctx.newPage();

const state = () => page.evaluate(() => ({
  app: !!document.getElementById('app'),
  textLen: document.body.innerText.trim().length,
}));

// --- client-side navigation across every layout boundary ---
const NAVS = [
  ['/', '/eportal/', 'home -> section'],
  ['/', '/els-for-os/', 'home -> section'],
  ['/', '/securechain/', 'home -> section'],
  ['/els-for-os/', '/els-for-os/amazon-linux-2-els/', 'section -> page in section'],
  ['/els-for-os/', '/', 'section -> home'],
  ['/eportal/', '/', 'section -> home'],
];

for (const [from, to, label] of NAVS) {
  await page.goto(base + from, { waitUntil: 'networkidle' });
  const link = page.locator(`a[href="${to}"]`).first();
  if ((await link.count()) === 0) { check(`${label}: ${from} -> ${to}`, false, 'no link on page'); continue; }
  await link.click({ force: true });
  await page.waitForTimeout(1500);
  const s = await state();
  check(`${label}: ${from} -> ${to}`,
    s.app && s.textLen > 500 && pathOf(page) === to,
    `#app=${s.app} text=${s.textLen} url=${pathOf(page)}`);
}

// NotFound is a layout switch too, but it cannot be reached client-side:
// VuePress only emits a RouterLink for a link that resolves to a real route,
// so a link to a missing path stays a plain <a> and reloads the document.

// --- the drawer still ends up under <body>, not inside the header ---
await page.goto(base + '/', { waitUntil: 'networkidle' });
{
  const inBody = await page.evaluate(() =>
    [...document.body.children].some((el) =>
      el.id !== 'app' && (el.matches('[role="dialog"]') || !!el.querySelector('[role="dialog"]'))));
  check('search drawer is teleported to <body>', inBody);
}

// --- same journey at mobile width (HeaderProducts has its own body teleport) ---
{
  const m = await ctx.newPage();
  await m.setViewportSize({ width: 390, height: 844 });
  for (const [from, to] of [['/', '/els-for-os/'], ['/els-for-os/', '/']]) {
    await m.goto(base + from, { waitUntil: 'networkidle' });
    const link = m.locator(`a[href="${to}"]`).first();
    if ((await link.count()) === 0) { check(`mobile ${from} -> ${to}`, false, 'no link on page'); continue; }
    await link.click({ force: true });
    await m.waitForTimeout(1500);
    const s = await m.evaluate(() => ({ app: !!document.getElementById('app'), textLen: document.body.innerText.trim().length }));
    check(`mobile ${from} -> ${to}`, s.app && s.textLen > 500 && pathOf(m) === to,
      `#app=${s.app} text=${s.textLen} url=${pathOf(m)}`);
  }
  await m.close();
}

// --- a deploy deletes the old chunks: the click must still land ---
{
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  let broken = false;
  await p.route('**/assets/**', (route) => (broken ? route.fulfill({ status: 404, body: 'gone' }) : route.continue()));
  broken = true;
  await p.locator('a[href="/els-for-os/"]').first().click({ force: true });
  await p.waitForTimeout(4000);
  check('stale chunk after deploy recovers by reload',
    pathOf(p) === '/els-for-os/', `url=${pathOf(p)}`);
  await p.close();
}

// --- Back/Forward after a deploy need no chunk: every page already visited in
// this tab has its chunk in the module map, so they stay client-side ---
{
  const p = await ctx.newPage();
  await p.goto(base + '/', { waitUntil: 'networkidle' });
  await p.locator('a[href="/els-for-os/"]').first().click({ force: true });
  await p.waitForURL('**/els-for-os/');
  await p.waitForLoadState('networkidle');
  const before = await p.evaluate(() => history.length);
  await p.route('**/assets/**', (route) => route.fulfill({ status: 404, body: 'gone' }));
  await p.evaluate(() => { window.__sameDocument = true; });
  await p.goBack();
  await p.waitForTimeout(1500);
  const back = await p.evaluate(() => ({ same: !!window.__sameDocument, len: history.length, text: document.body.innerText.trim().length }));
  check('Back after deploy stays client-side',
    back.same && pathOf(p) === '/' && back.len === before && back.text > 500,
    `same-document=${back.same} url=${pathOf(p)} history=${before}->${back.len} text=${back.text}`);
  await p.goForward();
  await p.waitForTimeout(1500);
  const fwd = await p.evaluate(() => !!window.__sameDocument);
  check('Forward after deploy stays client-side', fwd && pathOf(p) === '/els-for-os/', `same-document=${fwd} url=${pathOf(p)}`);
  await p.close();
}

check('no uncaught page errors', pageErrors.length === 0, pageErrors.slice(0, 3).join(' | '));

await browser.close();
if (server) server.close();

const failed = results.filter((r) => !r.pass);
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);

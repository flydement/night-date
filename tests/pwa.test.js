'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const http = require('http');
const path = require('path');
const { launch, cleanup } = require('./helpers');

const root = path.join(__dirname, '..');
let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

function startServer() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp' };
  const server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    if (pathname === '/other.html') {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end('<h1>Other</h1>');
      return;
    }
    const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
    const file = path.join(root, rel);
    if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
      if (req.url === '/index.html?source=test') res.setHeader('X-Test-Version', 'updated');
      res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
      res.end(data);
    });
  });
  return new Promise(resolve => server.listen(0, '127.0.0.1', () => resolve(server)));
}

test('PWA 资源完整，联网缓存后离线可重新打开', async () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'manifest.webmanifest'), 'utf8'));
  assert.equal(manifest.display, 'standalone');
  for (const icon of manifest.icons) assert.ok(fs.existsSync(path.join(root, icon.src)), icon.src);
  assert.ok(fs.existsSync(path.join(root, 'icons', 'icon-180.png')));

  const server = await startServer();
  const base = `http://127.0.0.1:${server.address().port}/`;
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    await context.addInitScript(() => localStorage.setItem('night_date_mvp_age_ok_v1', '1'));
    await page.goto(base + 'other.html');
    await page.evaluate(async () => {
      const other = await caches.open('other-app');
      await other.put('./index.html', new Response('Other'));
      const legacy = await caches.open('night-date-shell-v1');
      await legacy.put('./', new Response('Old'));
      await legacy.put('./index.html', new Response('Old'));
      await legacy.put('./another/index.html', new Response('Another'));
    });
    await page.goto(base);
    const initial = await page.evaluate(() => performance.getEntriesByType('resource').map(r => new URL(r.name).pathname));
    assert.ok(initial.includes('/game.js'));
    assert.ok(!initial.includes('/story-pack.js'));
    assert.ok(initial.includes('/src/assets/scenes/living.webp'));
    assert.ok(!initial.includes('/src/assets/scenes/garden.webp'));
    assert.equal(await page.locator('#loading').count(), 0);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => !!navigator.serviceWorker.controller);
    const cached = await page.evaluate(async () => {
      const paths = async name => (await (await caches.open(name)).keys()).map(r => new URL(r.url).pathname);
      const shell = (await caches.keys()).find(key => key.startsWith('night-date-shell-v3:'));
      return {
        shell: await paths(shell),
        legacy: await paths('night-date-shell-v1'),
        other: await paths('other-app')
      };
    });
    assert.deepEqual(cached.shell.filter(p => p === '/' || p.endsWith('.html')), ['/index.html']);
    assert.ok(cached.shell.includes('/game.js'));
    assert.ok(cached.shell.includes('/story-pack.js'));
    assert.ok(cached.shell.includes('/src/assets/scenes/garden.webp'));
    assert.deepEqual(cached.legacy, ['/another/index.html']);
    assert.deepEqual(cached.other, ['/index.html']);

    const manifestHref = await page.getAttribute('link[rel="manifest"]', 'href');
    assert.equal(manifestHref, 'manifest.webmanifest');
    assert.equal(await page.getAttribute('link[rel="apple-touch-icon"]', 'href'), 'icons/icon-180.png');

    await page.goto(base + 'index.html?source=test');
    await page.waitForFunction(async () => {
      const name = (await caches.keys()).find(key => key.startsWith('night-date-shell-v3:'));
      const response = await caches.match('./index.html', { cacheName: name });
      return response?.headers.get('X-Test-Version') === 'updated';
    }, null, { polling: 100, timeout: 5000 });
    assert.match(await page.textContent('h1'), /客厅/);
    await page.goto(base + 'other.html');
    assert.equal(await page.textContent('h1'), 'Other');

    await context.setOffline(true);
    const offline = await page.goto(base);
    assert.equal(offline.headers()['x-test-version'], 'updated');
    assert.match(await page.textContent('h1'), /客厅/);
    await page.goto(base + 'index.html?source=offline');
    assert.match(await page.textContent('h1'), /客厅/);
    assert.equal(await page.evaluate(async () => {
      const img = document.getElementById('sceneBgImg');
      await img.decode();
      return img.naturalWidth > 0;
    }), true);
    await page.getByText('跳过开场').click();
    await page.click('[data-tab="archive"]');
    await page.click('#btnViewEnding');
    await page.locator('#endingEpilogues button').first().click();
    await page.waitForFunction(() => window.nightStories && document.getElementById('momentText').textContent.length > 0);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

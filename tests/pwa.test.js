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
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.png': 'image/png' };
  const server = http.createServer((req, res) => {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    const rel = pathname === '/' ? 'index.html' : pathname.replace(/^\//, '');
    const file = path.join(root, rel);
    if (!file.startsWith(root + path.sep) && file !== path.join(root, 'index.html')) { res.writeHead(403); res.end(); return; }
    fs.readFile(file, (err, data) => {
      if (err) { res.writeHead(404); res.end(); return; }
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
    await page.goto(base);
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForTimeout(500);
    await page.reload();
    await page.waitForTimeout(500);
    const controlled = await page.evaluate(() => !!navigator.serviceWorker.controller);
    assert.equal(controlled, true);

    const manifestHref = await page.getAttribute('link[rel="manifest"]', 'href');
    assert.equal(manifestHref, 'manifest.webmanifest');
    assert.equal(await page.getAttribute('link[rel="apple-touch-icon"]', 'href'), 'icons/icon-180.png');

    await context.setOffline(true);
    await page.reload();
    await page.waitForTimeout(500);
    assert.match(await page.textContent('h1'), /客厅/);
    assert.deepEqual(errors, []);
  } finally {
    await context.close();
    await new Promise(resolve => server.close(resolve));
  }
});

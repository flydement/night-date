'use strict';
// 文字大小：四档循环，字号跟着变，刷新和重新开始后仍保留
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup, serve } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

const bodySize = page => page.evaluate(() => parseFloat(getComputedStyle(document.body).fontSize));

test('文字大小四档循环，字号随之变化，刷新后保留', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await skipOpening(page);
  assert.equal(await bodySize(page), 14);
  await page.click('#btnOpenSave');
  await page.waitForTimeout(150);
  const seen = [];
  for (let i = 0; i < 4; i++) {
    await page.click('#btnTextSize');
    seen.push([await page.textContent('#textSizeLabel'), await bodySize(page)]);
  }
  assert.deepEqual(seen.map(x => x[0]), ['大', '特大', '小', '标准']);
  assert.ok(Math.abs(seen[0][1] - 16.1) < 0.05, '大：' + seen[0][1]);
  assert.ok(Math.abs(seen[2][1] - 12.6) < 0.05, '小：' + seen[2][1]);
  assert.equal(seen[3][1], 14);

  await page.click('#btnTextSize');
  await page.waitForTimeout(300);
  await page.reload();
  await page.waitForTimeout(600);
  assert.equal(await page.textContent('#textSizeLabel'), '大');
  assert.ok(Math.abs(await bodySize(page) - 16.1) < 0.05);
  assert.deepEqual(errors, []);
  await context.close();
});

test('每一档都不让页面横向溢出', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await skipOpening(page);
  for (const size of ['s', 'l', 'xl']) {
    const over = await page.evaluate(sz => {
      const root = document.documentElement;
      ['s', 'l', 'xl'].forEach(k => root.classList.toggle('fs-' + k, k === sz));
      return document.documentElement.scrollWidth - window.innerWidth;
    }, size);
    assert.ok(over <= 1, size + ' 档横向溢出 ' + over + 'px');
  }
  assert.deepEqual(errors, []);
  await context.close();
});

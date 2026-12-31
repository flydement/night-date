'use strict';
// 读屏与对比度的回归检查：弹层要有名字，徽章的读屏文字要包含显示的字，常用文字颜色对比度够 4.5。
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

test('打开菜单后，弹层有可读的名字', async () => {
  const { context, page, errors } = await newPage(browser);
  await skipOpening(page);
  await page.click('#btnOpenSave');
  await page.waitForTimeout(150);
  const name = await page.evaluate(() => {
    const d = document.querySelector('[role="dialog"][aria-modal="true"]:not(.hidden)');
    const id = d && d.getAttribute('aria-labelledby');
    return id ? document.getElementById(id).textContent.trim() : d && d.getAttribute('aria-label');
  });
  assert.ok(name, '弹层没有名字');
  assert.deepEqual(errors, []);
  await context.close();
});

test('顶部徽章的读屏文字包含显示的字', async () => {
  const { context, page } = await newPage(browser);
  await skipOpening(page);
  const pairs = await page.evaluate(() => ['hudClockBadge', 'hudModifierBadge'].map(id => {
    const el = document.getElementById(id);
    return [el.textContent.trim(), el.getAttribute('aria-label') || ''];
  }));
  for (const [text, label] of pairs) {
    assert.ok(text, '徽章没有文字');
    assert.ok(label.includes(text), label + ' 不含 ' + text);
  }
  await context.close();
});

test('夜间与白天的常用文字颜色对比度至少 4.5', async () => {
  const { context, page } = await newPage(browser);
  const ratios = await page.evaluate(() => {
    const rgb = c => c.match(/\d+(\.\d+)?/g).slice(0, 3).map(Number);
    const lum = c => { const v = rgb(c).map(x => x / 255).map(x => x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
    const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
    const shell = document.getElementById('appShell');
    const probe = document.createElement('span');
    shell.appendChild(probe);
    const read = name => { probe.style.color = 'var(' + name + ')'; return getComputedStyle(probe).color; };
    const out = {};
    for (const day of [false, true]) {
      shell.classList.toggle('is-day', day);
      probe.style.background = 'var(--raise)';
      const bg = getComputedStyle(probe).backgroundColor;
      for (const v of ['--ink', '--soft', '--faint', '--rose']) out[(day ? '白天' : '夜间') + v] = ratio(read(v), bg);
    }
    shell.classList.remove('is-day');
    probe.remove();
    return out;
  });
  for (const [k, r] of Object.entries(ratios)) assert.ok(r >= 4.5, k + ' 对比度 ' + r.toFixed(2));
  await context.close();
});

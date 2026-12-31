'use strict';
// 雨夜谜题「旧值班室」：结案后才出现；答错从头来并花 5 分钟；全对后开门、降风声与警觉、得徽章、刷新后仍开着
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup, serve } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

const spot = page => page.evaluate(() => [...document.querySelectorAll('#hotspotLayer .spot')].some(b => b.textContent === '旧值班室'));
const choose = (page, label) => page.evaluate(l => {
  const b = [...document.querySelectorAll('#momentChoices button')].find(x => x.textContent.startsWith(l));
  if (!b) throw new Error('没有选项 ' + l);
  b.click();
}, label);

async function setup(page) {
  await skipOpening(page);
  await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.night = 2; s.phase = 'night'; s.minutes = 30; s.player.zone = 'basement'; s.rumor = 30;
    s.characters.forEach(c => { c.alert = 40; c.zone = 'living'; });
    t.saveState(); t.renderUI();
  });
}

test('没结案「消失的楼梯」时看不到旧值班室', async () => {
  const { context, page, errors } = await newPage(browser);
  await setup(page);
  assert.equal(await spot(page), false);
  await page.evaluate(() => { window.__test.st().caseResults = { key: 'public' }; window.__test.renderUI(); });
  assert.equal(await spot(page), true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('答错一道就弹回，花 5 分钟，从第一道重来', async () => {
  const { context, page, errors } = await newPage(browser);
  await setup(page);
  await page.evaluate(() => { window.__test.st().caseResults = { key: 'public' }; window.__test.openDutyRoom(); });
  assert.match(await page.textContent('#momentTitle'), /第1道/);
  await choose(page, '陆昭');
  assert.match(await page.textContent('#momentTitle'), /第2道/);
  await choose(page, '许诺');
  const r = await page.evaluate(() => ({ min: window.__test.st().minutes, open: window.__test.st().dutyRoom, hidden: document.getElementById('moment').classList.contains('hidden') }));
  assert.deepEqual(r, { min: 35, open: null, hidden: true });
  await page.evaluate(() => window.__test.openDutyRoom());
  assert.match(await page.textContent('#momentTitle'), /第1道/);
  assert.deepEqual(errors, []);
  await context.close();
});

test('三道全对：开门、风声 -10、警觉 -6、得徽章，刷新后仍开着', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await setup(page);
  await page.evaluate(() => { window.__test.st().caseResults = { key: 'public' }; window.__test.openDutyRoom(); });
  await choose(page, '陆昭');
  await choose(page, '沈微');
  await choose(page, '二楼套房');
  const r = await page.evaluate(() => {
    const s = window.__test.st();
    return { open: s.dutyRoom, rumor: s.rumor, alert: s.characters.map(c => c.alert), badge: window.__test.loadAlbum().badges.includes('duty_room'), text: document.getElementById('momentText').textContent };
  });
  assert.equal(r.open, 'open');
  assert.equal(r.rumor, 20);
  assert.ok(r.alert.every(a => a === 34), r.alert.join(','));
  assert.equal(r.badge, true);
  assert.match(r.text, /值班日志/);
  await page.waitForTimeout(300);
  await page.reload();
  await page.waitForTimeout(600);
  assert.equal(await page.evaluate(() => window.__test.st().dutyRoom), 'open');
  assert.deepEqual(errors, []);
  await context.close();
});

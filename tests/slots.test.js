'use strict';
// 三个手动存档位：存、读、覆盖要点两次、读档前留底、坏档不能读
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup, serve } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

async function openMenu(page) {
  await page.click('#btnOpenSave');
  await page.waitForTimeout(150);
}

test('存到存档位后可以读回，读之前的进度留作上一份', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await skipOpening(page);
  await page.evaluate(() => { const s = window.__test.st(); s.night = 3; s.minutes = 40; window.__test.saveState(); });
  await openMenu(page);
  assert.equal(await page.locator('[data-slot-load="1"]').isDisabled(), true, '空存档位不能读');
  await page.click('[data-slot-save="1"]');
  assert.match(await page.locator('#saveSlots .slot').first().textContent(), /第3晚 21:40/);

  await page.evaluate(() => { const s = window.__test.st(); s.night = 5; s.minutes = 90; window.__test.saveState(); });
  await page.click('[data-slot-load="1"]');
  await page.waitForTimeout(150);
  const r = await page.evaluate(() => {
    const s = window.__test.st();
    return { night: s.night, minutes: s.minutes, prev: JSON.parse(localStorage.getItem('night_date_v1_0_prev')).night, saved: JSON.parse(localStorage.getItem('night_date_v1_0')).night };
  });
  assert.deepEqual(r, { night: 3, minutes: 40, prev: 5, saved: 3 });
  assert.deepEqual(errors, []);
  await context.close();
});

test('覆盖已有的存档位要再点一次', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await skipOpening(page);
  await page.evaluate(() => { window.__test.st().night = 2; });
  await openMenu(page);
  await page.click('[data-slot-save="2"]');
  await page.evaluate(() => { window.__test.st().night = 4; });
  await page.click('[data-slot-save="2"]');
  const slotNight = () => page.evaluate(() => JSON.parse(localStorage.getItem('night_date_v1_0_slot2')).state.night);
  assert.equal(await slotNight(), 2, '第一次点不应覆盖');
  assert.equal(await page.locator('[data-slot-save="2"]').textContent(), '再点覆盖');
  await page.click('[data-slot-save="2"]');
  assert.equal(await slotNight(), 4);
  assert.deepEqual(errors, []);
  await context.close();
});

test('坏掉的存档位显示读不出来，读取按钮不可用', async () => {
  const { context, page, errors } = await newPage(browser, { url: await serve() });
  await skipOpening(page);
  await page.evaluate(() => localStorage.setItem('night_date_v1_0_slot3', '{"at":1,"state":{"player":{}}}'));
  await openMenu(page);
  assert.match(await page.locator('#saveSlots .slot').nth(2).textContent(), /读不出来/);
  assert.equal(await page.locator('[data-slot-load="3"]').isDisabled(), true);
  assert.deepEqual(errors, []);
  await context.close();
});

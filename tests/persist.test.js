'use strict';
const fs = require('node:fs');
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

// 每种「进行中」的状态都要能存档、刷新、原样读回，不能被当成坏档
const CASES = {
  '未处理的房间机会': s => { s.chance = { zone: 'living', charId: null, key: 3 }; },
  '有人在场的房间机会': s => { s.chance = { zone: 'living', charId: 'lin', key: 3 }; },
  '她们之间': s => { s.chance = { zone: 'study', duo: ['lin', 'shen'], charId: null, key: 3 }; },
  '个人小线第一段': s => { s.chance = { zone: 'study', charId: 'lin', personal: 1, key: 3 }; },
  '个人小线第二段': s => { s.personalSeen = { lin: 'ask' }; s.chance = { zone: 'study', charId: 'lin', personal: 2, key: 3 }; },
  '旧版个人小线标记': s => { s.chance = { zone: 'study', charId: 'lin', personal: true, key: 3 }; },
  '礼物与图鉴字段': s => { s.items.book = 2; s.giftKnown = { lin: { book: 'like' } }; s.plot = { 0: 'keep' }; s.duoSeen = { 'lin+shen': 'listen' }; },
  '走动额度与提示': s => { s.patrolDebt = 12; s.tipsSeen = { swipe: true }; },
  '登场队列': s => { s.arrivalQueue = []; s.arrivalDeferred = null; }
};

for (const [name, setup] of Object.entries(CASES)) {
  test('刷新后进度保留：' + name, async () => {
    const { context, page, errors } = await newPage(browser);
    await skipOpening(page);
    const before = await page.evaluate((src) => {
      const t = window.__test, s = t.st();
      s.night = 2; s.phase = 'night'; s.minutes = 125;
      (new Function('s', 'return (' + src + ')(s)'))(s);
      if (s.chance) s.chance.key = t.phaseIndex();
      s.characters.forEach(c => { if (c.id === 'lin' || c.id === 'shen') c.zone = s.chance ? s.chance.zone : c.zone; });
      s.player.zone = s.chance ? s.chance.zone : s.player.zone;
      t.saveState();
      return { night: s.night, minutes: s.minutes, chance: JSON.stringify(s.chance || null) };
    }, setup.toString());
    // 先确认存档已写入，再给浏览器一点时间落盘：刚启动的浏览器在写入后立刻刷新，偶尔会读到写入前的值
    assert.equal(await page.evaluate(() => JSON.parse(localStorage.getItem('night_date_v1_0')).minutes), before.minutes);
    await page.waitForTimeout(300);
    await page.reload();
    await page.waitForTimeout(600);
    const r = await page.evaluate(() => {
      const s = window.__test.st();
      return { night: s.night, minutes: s.minutes, chance: JSON.stringify(s.chance || null), bad: !!localStorage.getItem('night_date_v1_0_bad') };
    });
    assert.equal(r.bad, false, '存档被当成坏档');
    assert.equal(r.night, before.night);
    assert.equal(r.minutes, before.minutes);
    assert.equal(r.chance, before.chance);
    assert.deepEqual(errors, []);
    await context.close();
  });
}

test('读档失败另存的进度，菜单里可以找回；当前进度留作上一份', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    if (sessionStorage.seeded) return;
    sessionStorage.seeded = 1;
    localStorage.setItem('night_date_mvp_age_ok_v1', '1');
  });
  const { testFile } = require('./helpers');
  await page.goto('file://' + testFile); await page.waitForTimeout(500);
  // 造一份「被旧版本误判为坏档」的正常进度
  await page.evaluate(() => {
    const s = JSON.parse(JSON.stringify(window.__test.st()));
    s.night = 4; s.phase = 'day'; s.minutes = 200;
    localStorage.setItem('night_date_v1_0_bad', JSON.stringify(s));
  });
  await page.reload(); await page.waitForTimeout(600);
  const shown = await page.evaluate(() => ({ visible: !document.getElementById('btnRescueSave').classList.contains('hidden'), label: document.getElementById('rescueLabel').textContent }));
  assert.deepEqual(shown, { visible: true, label: '第4天' });
  await page.evaluate(() => document.getElementById('btnRescueSave').click());
  const r = await page.evaluate(() => ({ night: window.__test.st().night, minutes: window.__test.st().minutes, badLeft: !!localStorage.getItem('night_date_v1_0_bad'), backup: !!localStorage.getItem('night_date_v1_0_prev'), hidden: document.getElementById('btnRescueSave').classList.contains('hidden') }));
  assert.deepEqual(r, { night: 4, minutes: 200, badLeft: false, backup: true, hidden: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('真正损坏的另存不会出现找回按钮', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.addInitScript(() => { localStorage.setItem('night_date_mvp_age_ok_v1', '1'); localStorage.setItem('night_date_v1_0_bad', '{not json'); });
  const { testFile } = require('./helpers');
  await page.goto('file://' + testFile); await page.waitForTimeout(500);
  assert.equal(await page.evaluate(() => document.getElementById('btnRescueSave').classList.contains('hidden')), true);
  await context.close();
});

test('本机空间不足时可临时保存、下载文件，并在新的浏览器环境导入', async () => {
  const { context, page, errors } = await newPage(browser);
  await skipOpening(page);
  await page.addInitScript(() => {
    const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function (key, value) {
      if (this === localStorage && key.startsWith('night_date_v1_0')) throw new DOMException('full', 'QuotaExceededError');
      return set.call(this, key, value);
    };
  });
  await page.reload();
  await page.evaluate(() => { window.__test.st().minutes = 135; });
  await page.click('#btnOpenSave');
  await page.click('#btnSaveNow');
  assert.match(await page.textContent('#saveStatus'), /临时保存/);
  await page.reload();
  assert.equal(await page.evaluate(() => window.__test.st().minutes), 135);
  await page.click('#btnOpenSave');
  const downloading = page.waitForEvent('download');
  await page.click('#btnExportSave');
  const download = await downloading;
  assert.match(download.suggestedFilename(), /^night-date-.*\.txt$/);
  const data = fs.readFileSync(await download.path());
  assert.equal(JSON.parse(Buffer.from(data.toString(), 'base64').toString()).minutes, 135);
  const fresh = await newPage(browser);
  await skipOpening(fresh.page);
  await fresh.page.click('#btnOpenSave');
  await fresh.page.setInputFiles('#saveFile', { name: download.suggestedFilename(), mimeType: 'text/plain', buffer: data });
  await fresh.page.waitForFunction(() => window.__test.st().minutes === 135);
  await fresh.page.reload();
  assert.equal(await fresh.page.evaluate(() => window.__test.st().minutes), 135);
  assert.deepEqual([...errors, ...fresh.errors], []);
  await fresh.context.close();
  await context.close();
});

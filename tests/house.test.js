'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');
let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

async function play(t) {
  const { context, page, errors } = await newPage(browser, { viewport: { width: 320, height: 660 } });
  t.after(async () => { await context.close(); assert.deepEqual(errors, []); });
  await skipOpening(page);
  await page.evaluate(() => { window.__test.st().patrolPaused = true; });
  return page;
}

test('小屏找人、邀请、请离、反锁和快捷保存', async t => {
  const p = await play(t);
  await p.evaluate(() => {
    const g = window.__test;
    g.getChar('shen').trust = 100;
    g.renderUI();
  });
  await p.click('#locate');
  assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await p.locator('.guest-line').filter({ hasText: '沈微' }).getByText('邀请').click();
  await p.locator('.guest-line').filter({ hasText: '林澈' }).getByText('交流').click();
  await p.getByText('一键请离 2 人').click();
  assert.match(await p.textContent('#sheetGuests'), /没有其他人在场.*暴露风险/);
  await p.click('[data-close-sheet="sheetAction"]');
  await p.evaluate(() => window.__test.movePlayerTo('study'));
  await p.click('#quickLock');
  await p.click('#quickSave');
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.night_date_v1_0).lockedRooms.study), true);
});

test('探索两处线索后可双向通过暗道，切换难度影响暴露风险', async t => {
  const p = await play(t);
  await p.click('#quickExplore');
  for (const [zone, label] of [['living', '壁炉架'], ['study', '书柜']]) {
    await p.evaluate(z => window.__test.movePlayerTo(z), zone);
    await p.locator('#exploration button').filter({ hasText: label }).click();
    await p.click('#btnMomentClose');
  }
  await p.getByText('穿过暗道去花园').click();
  await p.getByText('穿过暗道去书房').click();
  const result = await p.evaluate(() => {
    const g = window.__test, s = g.st();
    const risk = ['easy','normal','hard'].map(d => { s.difficulty = d; return g.computeExposure('living'); });
    return [s.minutes, s.player.zone, risk[0] < risk[1] && risk[1] < risk[2]];
  });
  assert.deepEqual(result, [19, 'study', true]);
});

test('五份滚动记录与独立命名存档可读回，重要选择前保存', async t => {
  const p = await play(t);
  const times = await p.evaluate(() => {
    const g = window.__test, s = g.st();
    for (let i = 1; i <= 7; ++i) { s.minutes = 5*i; g.saveState(); }
    g.saveState();
    return g.readHistory().map(x => x.game.minutes);
  });
  assert.deepEqual(times, [35,30,25,20,15]);
  await p.click('#btnOpenSave');
  await p.fill('#slotName', '雨后');
  await p.click('[data-slot-save="1"]');
  assert.match(await p.textContent('#saveSlots'), /雨后.*客厅.*信任/);
  await p.click('#historyPanel summary');
  await p.locator('#historyList button').last().click();
  assert.equal(await p.evaluate(() => window.__test.st().minutes), 15);
  await p.evaluate(() => {
    window.__test.openNightReport();
    document.querySelector('#reportEventChoices button').click();
  });
  assert.ok(await p.evaluate(() => window.__test.readHistory().some(row => row.resume === 'report' && row.game.minutes === 15)));
});

test('后续分支进入尾声，自由模式提供相约和双人选择', async t => {
  const p = await play(t);
  await p.evaluate(() => {
    const g = window.__test, s = g.st();
    g.getChar('gu').zone = 'garden';
    s.stories.lin = { step: 3, picks: [0,1,0], at: 1 };
    g.openLetter('lin');
  });
  await p.locator('#momentChoices button').first().click();
  await p.click('#btnMomentClose');
  await p.evaluate(() => { const g = window.__test; g.st().dawnEnded = true; g.openEndingModal(); g.showFate(0); });
  assert.match(await p.textContent('#momentText'), /旧砖拓印/);
  await p.click('#btnMomentClose');
  await p.click('#freePlay');
  await p.evaluate(() => {
    const g = window.__test;
    for (const c of g.st().characters) { c.trust = 90; c.alert = 0; }
    g.planEncounters(); g.renderUI();
  });
  assert.ok(await p.isVisible('#visitOffer'));
  await p.click('#pairOffer');
  await p.locator('#momentChoices button').first().click();
  assert.ok(await p.evaluate(() => Object.keys(window.__test.st().pairShift).length === 1));
});

test('省电与已读跳过保留新过场和选择', async t => {
  const p = await play(t);
  await p.click('#btnOpenSave');
  await p.click('#powerMode');
  await p.click('#skipRead');
  await p.click('[data-close-sheet="sheetSave"]');
  const seen = await p.evaluate(async () => {
    const g = window.__test, visible = () => !document.getElementById('moment').classList.contains('hidden');
    const result = [document.body.classList.contains('low-power')];
    for (const text of ['一','一','二']) {
      g.showMoment('', '测试', text, null, true);
      await Promise.resolve();
      result.push(visible());
      g.closeSheet('moment');
    }
    g.openingStep('', '测试', '一', [['选择', '', () => {}]]);
    await Promise.resolve();
    return [...result, visible()];
  });
  assert.deepEqual(seen, [true,true,false,true,true]);
});

test('首局可选难度，开始后与读档保持一致', async t => {
  const context = await browser.newContext({ viewport: { width: 320, height: 650 } });
  t.after(() => context.close());
  const page = await context.newPage();
  await page.goto(await require('./helpers').serve());
  await page.selectOption('#initialDifficulty', 'hard');
  await page.click('#btnConfirmAge');
  await skipOpening(page);
  await page.reload();
  assert.equal(await page.evaluate(() => window.__test.difficultyRules().name), '挑战');
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
});

test('八位宾客各有两个后续结局，事件池新增四种情况', async t => {
  const p = await play(t);
  const data = await p.evaluate(() => {
    const g = window.__test, s = g.st();
    const endings = [];
    for (const id of Object.keys(g.ASSETS.chars)) {
      for (const i of [1, 2]) {
        s.letters = { [id]: i };
        endings.push(g.letterEnding(id));
      }
    }
    return [new Set(endings).size, endings.every(x => x.length > 10), g.NIGHT_EVENTS.filter(e => e.id.startsWith('house_')).length];
  });
  assert.deepEqual(data, [16, true, 4]);
});

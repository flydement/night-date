'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

async function freshPage() {
  const ctx = await newPage(browser);
  await skipOpening(ctx.page);
  return ctx;
}

test('十二个房间都有机会内容，且与已有房间一一对应', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, bad = [];
    const zones = Object.keys(t.ROOM_CHANCES);
    for (const z of zones) {
      const c = t.ROOM_CHANCES[z];
      if (!t.ROOMS[z]) bad.push(z + ':no room');
      for (const k of ['title', 'text', 'gentle', 'bold', 'honest']) if (!c.pair[k]) bad.push(z + ':pair.' + k);
      for (const k of ['title', 'text', 'a', 'b']) if (!c.solo[k]) bad.push(z + ':solo.' + k);
      if (c.pair.text('测试').indexOf('测试') < 0) bad.push(z + ':name unused');
      if (!t.ROOM_FX[z]) bad.push(z + ':no fx');
    }
    const styles = Object.values(t.CHAR_STYLE);
    return { count: zones.length, bad, tones: [...new Set(styles)].sort() };
  });
  assert.equal(r.count, 12);
  assert.deepEqual(r.bad, []);
  assert.deepEqual(r.tones, ['bold', 'gentle', 'honest']);
  assert.deepEqual(errors, []);
  await context.close();
});

test('有人在场时三种态度各有结果：合习惯更好，冒进会让警觉高的人后退', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const reset = (id, patch) => {
      s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; });
      const c = s.characters.find(x => x.id === id);
      Object.assign(c, { zone: 'pool', trust: 40, dependency: 10, alert: 30, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 }, patch || {});
      s.player.zone = 'pool'; s.minutes = 0; s.chance = { zone: 'pool', charId: id, key: t.phaseIndex() };
      return c;
    };
    const lin = reset('lin');
    t.chooseChance('gentle'); out.match = [lin.trust, lin.dependency, lin.alert];
    reset('lin'); t.chooseChance('honest'); out.mismatch = [lin.trust, lin.dependency, lin.alert];
    reset('lin', { alert: 60 }); t.chooseChance('bold'); out.bristle = [lin.trust, lin.alert];
    out.minutes = s.minutes; out.cleared = s.chance === null;
    return out;
  });
  assert.ok(r.match[0] > r.mismatch[0] && r.match[1] > r.mismatch[1] && r.match[2] < r.mismatch[2]);
  assert.ok(r.bristle[0] <= 40 && r.bristle[1] > 60);
  assert.equal(r.minutes, 10);
  assert.equal(r.cleared, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('独自一人时，机会给出小的取舍并只触发一次', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; });
    s.player.zone = 'kitchen'; s.minutes = 0; s.items.coffee = 0; s.rumor = 30;
    s.chance = { zone: 'kitchen', charId: null, key: t.phaseIndex() };
    t.chooseChanceSolo(0);
    const coffee = s.items.coffee;
    s.chance = { zone: 'kitchen', charId: null, key: t.phaseIndex() };
    t.chooseChanceSolo(1);
    return { coffee, rumor: s.rumor, minutes: s.minutes, cleared: s.chance === null };
  });
  assert.equal(r.coffee, 1);
  assert.equal(r.rumor, 27);
  assert.equal(r.minutes, 20);
  assert.equal(r.cleared, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('每时段最多两次机会，同一房间不重复，换时段后失效', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.chance = null; s.chanceRolls = null; s.negotiation = s.share = s.orders = null;
    const seen = [];
    for (const z of ['living', 'garden', 'pool', 'kitchen']) {
      s.player.zone = z; s.chance = null;
      t.rollRoomChance(true);
      seen.push(!!s.chance);
    }
    s.player.zone = 'living'; s.chance = null; t.rollRoomChance(true);
    const repeat = !!s.chance;
    s.chance = { zone: 'living', charId: null, key: t.phaseIndex() - 1 };
    return { seen, repeat, stale: t.liveChance() };
  });
  assert.deepEqual(r.seen, [true, true, false, false]);
  assert.equal(r.repeat, false);
  assert.equal(r.stale, null);
  assert.deepEqual(errors, []);
  await context.close();
});

test('场景里出现「房间机会」入口，点开有选项', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; });
    s.player.zone = 'bar'; s.minutes = 0;
    s.chance = { zone: 'bar', charId: null, key: t.phaseIndex() };
    t.renderUI();
    const bar = document.getElementById('chanceBar');
    const shown = !bar.classList.contains('hidden');
    bar.click();
    return { shown, text: bar.textContent, choices: document.getElementById('momentChoices').children.length, title: document.getElementById('momentTitle').textContent };
  });
  assert.equal(r.shown, true);
  assert.match(r.text, /杯垫背面有字/);
  assert.equal(r.choices, 2);
  assert.equal(r.title, '杯垫背面有字');
  assert.deepEqual(errors, []);
  await context.close();
});

test('五段主线按白天推进，选择被记住并写进天亮', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    out.count = t.CHAPTERS.length;
    s.plot = {}; s.negotiation = s.share = s.orders = null; s.phase = 'day'; s.night = 2;
    t.startChapter();
    out.title = document.getElementById('momentTitle').textContent;
    out.choices = document.getElementById('momentChoices').children.length;
    document.getElementById('momentChoices').children[0].click();
    out.flag = s.plot[0];
    t.startChapter(); // 已选过，不再重复
    out.again = document.getElementById('momentTitle').textContent;
    for (let i = 0; i < 5; i++) s.plot[i] = 'keep';
    out.keepEnd = t.plotEpilogue().includes('从来没有真正对你开过门');
    for (let i = 0; i < 5; i++) s.plot[i] = 'open';
    out.openEnd = t.plotEpilogue().includes('没有秘密的早晨');
    s.plot = {};
    out.empty = t.plotEpilogue();
    return out;
  });
  assert.equal(r.count, 5);
  assert.equal(r.title, '门厅里的请柬');
  assert.equal(r.choices, 2);
  assert.equal(r.flag, 'keep');
  assert.notEqual(r.again, '');
  assert.equal(r.keepEnd, true);
  assert.equal(r.openEnd, true);
  assert.equal(r.empty, '');
  assert.deepEqual(errors, []);
  await context.close();
});

test('房间光效与情绪色调随场景变化', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), hero = document.getElementById('cinematicStageBox');
    s.characters.forEach(c => { c.zone = 'garden'; });
    s.player.zone = 'rooftop'; t.renderUI(); const rain = hero.dataset.fx;
    s.player.zone = 'living'; t.renderUI(); const ember = hero.dataset.fx;
    const fxHeight = document.getElementById('heroFx').getBoundingClientRect().height;
    return { rain, ember, fxHeight: fxHeight > 0 };
  });
  assert.equal(r.rain, 'rain');
  assert.equal(r.ember, 'ember');
  assert.equal(r.fxHeight, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('左右滑动可切换底部页面，弹层打开时不切换', async () => {
  const { context, page, errors } = await freshPage();
  const swipe = async (dx) => {
    await page.evaluate(([dx]) => {
      const main = document.querySelector('main');
      const mk = (type, x) => new TouchEvent(type, { bubbles: true, cancelable: true, touches: type === 'touchend' ? [] : [new Touch({ identifier: 1, target: main, clientX: x, clientY: 300 })], changedTouches: [new Touch({ identifier: 1, target: main, clientX: x, clientY: 300 })] });
      main.dispatchEvent(mk('touchstart', 200));
      main.dispatchEvent(mk('touchend', 200 + dx));
    }, [dx]);
  };
  await page.evaluate(() => { const s = window.__test.st(); s.activeTab = 'network'; window.__test.renderUI(); });
  await swipe(-140);
  const next = await page.evaluate(() => window.__test.st().activeTab);
  await swipe(140);
  const back = await page.evaluate(() => window.__test.st().activeTab);
  await page.evaluate(() => document.getElementById('sheetSave').classList.remove('hidden'));
  await swipe(-140);
  const blocked = await page.evaluate(() => window.__test.st().activeTab);
  assert.equal(next, 'archive');
  assert.equal(back, 'network');
  assert.equal(blocked, 'network');
  assert.deepEqual(errors, []);
  await context.close();
});

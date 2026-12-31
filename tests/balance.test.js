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

test('常规关系涨幅到本时段上限后停止', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.night = 5; s.phase = 'night';
    const at = t.phaseIndex();
    const mk = (id, metAt) => ({ id, metAt, trust: 0, dependency: 0, alert: 0, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 });
    const out = {};
    for (const [id, metAt] of [['lu', at], ['jiang', at], ['lin', 0]]) {
      const c = mk(id, metAt);
      t.gainTrust(c, 100); t.gainDep(c, 100);
      out[id] = [c.trust, c.dependency];
    }
    return out;
  });
  assert.deepEqual(result, { lu: [48, 60], jiang: [32, 40], lin: [16, 20] });
  assert.deepEqual(errors, []);
  await context.close();
});

test('归还把柄要当面并花 10 分钟，收益降低', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    const lin = Object.assign(s.characters[0], { id: 'lin', name: '林澈', zone: 'garden', trust: 40, dependency: 10, alert: 50, metAt: 0, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 });
    s.player.zone = 'living'; s.minutes = 0;
    s.records = [{ id: 'r1', type: 'leverage', holderId: 'player', targetId: 'lin', resolved: false, summary: 'x' }];
    t.tradeLeverage('r1');
    const away = { resolved: s.records[0].resolved, minutes: s.minutes };
    lin.zone = 'living';
    t.tradeLeverage('r1');
    return { away, near: { resolved: s.records[0].resolved, minutes: s.minutes, trust: lin.trust, dep: lin.dependency, alert: lin.alert } };
  });
  assert.deepEqual(result.away, { resolved: false, minutes: 0 });
  assert.equal(result.near.resolved, true);
  assert.equal(result.near.minutes, 10);
  assert.ok(result.near.trust > 40 && result.near.trust <= 52);
  assert.ok(result.near.dep > 10);
  assert.equal(result.near.alert, 38);
  assert.deepEqual(errors, []);
  await context.close();
});

test('临场反锁不完成委托，正常反锁才完成', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.player.zone = 'study';
    s.lockedRooms = { study: false, basement: false, balcony: false };
    s.quest = { kind: 'lock', charId: 'lin', label: '反锁一次房门', done: false };
    document.getElementById('btnNegQuickLock').click();
    const quick = { locked: s.lockedRooms.study, done: s.quest.done };
    s.lockedRooms.study = false;
    document.getElementById('btnToggleDoorLock').click();
    return { quick, normal: { locked: s.lockedRooms.study, done: s.quest.done } };
  });
  assert.deepEqual(result.quick, { locked: true, done: false });
  assert.deepEqual(result.normal, { locked: true, done: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('哄醋意只修复关系，不再增加依赖', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    const c = s.characters[0];
    Object.assign(c, { id: 'lin', zone: 'living', trust: 40, dependency: 30, alert: 40, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 });
    s.player.zone = 'living'; s.minutes = 0;
    s.envy = { id: 'lin', about: 'shen', kind: 'sulk', at: t.phaseIndex() - 1 };
    s.dmThreads.lin = s.dmThreads.lin || { unread: 0, msgs: [], replied: false };
    t.envyCoax();
    return { trust: c.trust, dep: c.dependency, alert: c.alert, minutes: s.minutes, cleared: !s.envy };
  });
  assert.deepEqual(result, { trust: 43, dep: 30, alert: 35, minutes: 20, cleared: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('心事仍按每个时段一段推进', async () => {
  const { context, page, errors } = await freshPage();
  const ready = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.night = 5; s.phase = 'night'; s.records = [];
    const at = t.phaseIndex();
    s.stories = { lu: { step: 0, picks: [], at } };
    Object.assign(s.characters[1], { id: 'lu', trust: 80, alert: 10, restrained: false, metAt: at });
    return t.storyReady(s.characters[1]);
  });
  assert.equal(ready, false);
  assert.deepEqual(errors, []);
  await context.close();
});

test('私下结案可支持信任结局，并把调查写进尾声', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    const idx = s.characters.findIndex(c => c.id === 'shen');
    const c = s.characters[idx];
    Object.assign(c, { trust: 55, dependency: 0, restrained: false, intimacyCount: 0 });
    s.records = [];
    s.caseResults = { ink: 'private' };
    const withCase = t.fateOf(c);
    s.caseResults = {};
    const withoutCase = t.fateOf(c);
    s.caseResults = { ink: 'private' };
    t.showFate(idx);
    return { withCase, withoutCase, hasReply: document.getElementById('momentText').textContent.includes(t.CASES.find(x => x.id === 'ink').reply) };
  });
  assert.equal(result.withCase, 'trust');
  assert.equal(result.withoutCase, 'far');
  assert.equal(result.hasReply, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('串联调查和委托会改变终局路线', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.trust = 40; c.dependency = 10; c.restrained = false; });
    s.records = []; s.discoveredClues = []; s.questsDone = 0;
    s.caseResults = {};
    t.CASES.forEach(x => { s.caseResults[x.id] = 'public'; });
    const cases = t.computeRouteEval().title;
    s.caseResults = {}; s.questsDone = 8;
    s.characters.forEach(c => { c.trust = 50; });
    const quests = t.computeRouteEval().title;
    return { cases, quests };
  });
  assert.equal(result.cases, '雨夜拼图');
  assert.equal(result.quests, '长夜守灯人');
  assert.deepEqual(errors, []);
  await context.close();
});

test('第 5 晚之后还有一晚，第 7 天清晨才结算', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(async () => {
    const t = window.__test, s = t.st();
    s.quest = null; s.seenEvents = []; s.negotiation = s.share = s.orders = null; s.dawnEnded = false;
    s.night = 5; s.phase = 'night'; s.minutes = 0;
    t.openNightReport();
    document.querySelector('#reportEventChoices button').click();
    await new Promise(r => setTimeout(r, 50));
    const afterNight5 = { night: s.night, phase: s.phase, ending: !document.getElementById('endingModal').classList.contains('hidden') };
    s.night = 6; s.phase = 'night'; s.seenEvents = []; s.minutes = 0;
    t.openNightReport();
    document.querySelector('#reportEventChoices button').click();
    await new Promise(r => setTimeout(r, 50));
    return { afterNight5, afterNight6: { night: s.night, phase: s.phase, dawnEnded: s.dawnEnded, ending: !document.getElementById('endingModal').classList.contains('hidden') } };
  });
  assert.deepEqual(result.afterNight5, { night: 6, phase: 'day', ending: false });
  assert.deepEqual(result.afterNight6, { night: 7, phase: 'day', dawnEnded: true, ending: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('调参后的规则：同行结局门槛、陆昭的初始信任与放松下限', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    const c = s.characters[0];
    Object.assign(c, { trust: 75, dependency: 46, intimacyCount: 1, restrained: false });
    s.records = [];
    const love = t.fateOf(c);
    c.dependency = 44;
    const notYet = t.fateOf(c);
    return { love, notYet, luTrust: t.GUESTS.find(g => g.id === 'lu').trust };
  });
  assert.equal(r.love, 'love');
  assert.notEqual(r.notYet, 'love');
  assert.equal(r.luTrust, 44);
  assert.deepEqual(errors, []);
  await context.close();
});

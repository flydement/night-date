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

test('八对宾客各有一段「她们之间」，文字完整且顺序固定', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, bad = [];
    const ids = Object.keys(t.DUO_SCENES);
    for (const k of ids) {
      const sc = t.DUO_SCENES[k], [a, b] = k.split('+');
      if (t.pairKey(b, a) !== k) bad.push(k + ':key');
      for (const f of ['title', 'mediate', 'listen', 'leave']) if (!sc[f]) bad.push(k + ':' + f);
      const txt = sc.text('甲', '乙');
      if (!txt.includes('甲') || !txt.includes('乙')) bad.push(k + ':names');
    }
    return { count: ids.length, bad };
  });
  assert.equal(r.count, 8);
  assert.deepEqual(r.bad, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('两人同在时出现双人机会，三种处理改变同盟分，每对只发生一次', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const setup = () => {
      s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; c.alert = 30; c.trust = 40; });
      ['lin', 'shen'].forEach(id => { s.characters.find(c => c.id === id).zone = 'study'; });
      s.player.zone = 'study'; s.minutes = 0; s.negotiation = s.share = s.orders = null; s.chanceRolls = null; s.duoSeen = {};
    };
    setup();
    out.picked = t.pickDuo(s.characters.filter(c => c.zone === 'study'));
    s.chance = { zone: 'study', duo: out.picked, charId: null, key: t.phaseIndex() };
    t.renderUI();
    out.bar = document.getElementById('chanceBar').textContent;
    document.getElementById('chanceBar').click();
    out.choices = document.getElementById('momentChoices').children.length;
    const before = t.pairScore('lin', 'shen');
    document.getElementById('momentChoices').children[0].click();
    out.mediateDelta = t.pairScore('lin', 'shen') - before;
    out.seen = !!s.duoSeen['lin+shen'];
    out.cleared = s.chance === null;
    out.again = t.pickDuo(s.characters.filter(c => c.zone === 'study'));
    // listen raises trust, leave on a hostile pair pushes them apart
    setup(); s.chance = { zone: 'study', duo: ['lin', 'shen'], charId: null, key: t.phaseIndex() };
    const lin = s.characters.find(c => c.id === 'lin'), shen = s.characters.find(c => c.id === 'shen');
    const t0 = [lin.trust, shen.trust]; t.chooseDuo('listen'); out.listen = [lin.trust - t0[0] > 0, shen.trust - t0[1] > 0];
    // hostile pair: gu + shen starts at -30, leaving drifts further apart
    s.characters.forEach(c => { c.zone = 'garden'; });
    ['gu', 'shen'].forEach(id => { s.characters.find(c => c.id === id).zone = 'study'; });
    s.duoSeen = {}; s.chanceRolls = null; s.minutes = 0;
    s.chance = { zone: 'study', duo: ['gu', 'shen'], charId: null, key: t.phaseIndex() };
    const b2 = t.pairScore('gu', 'shen'); t.chooseDuo('leave'); out.leaveHostile = t.pairScore('gu', 'shen') - b2;
    return out;
  });
  assert.deepEqual(r.picked, ['lin', 'shen']);
  assert.match(r.bar, /两个安静的人/);
  assert.equal(r.choices, 3);
  assert.equal(r.mediateDelta, 6);
  assert.equal(r.seen, true);
  assert.equal(r.cleared, true);
  assert.equal(r.again, null);
  assert.deepEqual(r.listen, [true, true]);
  assert.equal(r.leaveHostile, -2);
  assert.deepEqual(errors, []);
  await context.close();
});

test('八人各有一段个人小线，发生在她常去的房间', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, bad = [];
    for (const [id, sc] of Object.entries(t.PERSONAL_SCENES)) {
      if (t.HAUNTS[id] !== sc.zone) bad.push(id + ':zone');
      if (!t.ROOMS[sc.zone]) bad.push(id + ':room');
      for (const f of ['title', 'ask', 'wait']) if (!sc[f]) bad.push(id + ':' + f);
      if (!sc.text('甲').includes('甲')) bad.push(id + ':name');
    }
    return { count: Object.keys(t.PERSONAL_SCENES).length, bad };
  });
  assert.equal(r.count, 8);
  assert.deepEqual(r.bad, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('个人小线需要信任与不太高的警觉，只发生一次，两种做法结果不同', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const setup = (patch) => {
      s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; });
      const lin = s.characters.find(c => c.id === 'lin');
      Object.assign(lin, { zone: 'study', trust: 50, dependency: 10, alert: 30, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 }, patch || {});
      s.player.zone = 'study'; s.minutes = 0; s.negotiation = s.share = s.orders = null; s.personalSeen = {}; s.chanceRolls = null; s.chance = null;
      return lin;
    };
    let lin = setup({ trust: 30 }); out.lowTrust = t.pickPersonal('study', [lin]);
    lin = setup({ alert: 80 }); out.highAlert = t.pickPersonal('study', [lin]);
    lin = setup(); out.ok = t.pickPersonal('study', [lin]) === lin;
    out.wrongRoom = t.pickPersonal('garden', [lin]);
    // ask vs wait
    s.chance = { zone: 'study', charId: 'lin', personal: true, key: t.phaseIndex() };
    t.renderUI(); document.getElementById('chanceBar').click();
    out.title = document.getElementById('momentTitle').textContent;
    out.choices = document.getElementById('momentChoices').children.length;
    t.choosePersonal('ask'); const ask = [lin.trust, lin.dependency, lin.alert]; out.askSeen = s.personalSeen.lin;
    lin = setup(); s.chance = { zone: 'study', charId: 'lin', personal: true, key: t.phaseIndex() };
    t.choosePersonal('wait'); const wait = [lin.trust, lin.dependency, lin.alert];
    out.waitHigherTrust = wait[0] > ask[0]; out.askHigherDep = ask[1] > wait[1]; out.waitLowerAlert = wait[2] < ask[2];
    out.again = t.pickPersonal('study', [lin]);
    out.minutes = s.minutes;
    return out;
  });
  assert.equal(r.lowTrust, null);
  assert.equal(r.highAlert, null);
  assert.equal(r.ok, true);
  assert.equal(r.wrongRoom, null);
  assert.equal(r.title, '图纸角落的小字');
  assert.equal(r.choices, 2);
  assert.equal(r.askSeen, 'ask');
  assert.equal(r.waitHigherTrust, true);
  assert.equal(r.askHigherDep, true);
  assert.equal(r.waitLowerAlert, true);
  assert.equal(r.again, null);
  assert.equal(r.minutes, 10);
  assert.deepEqual(errors, []);
  await context.close();
});

test('主线后一段会提起上一段的选择', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    out.entries = t.CHAPTER_RECALL.length;
    s.negotiation = s.share = s.orders = null; s.phase = 'day'; s.night = 3;
    s.plot = { 0: 'keep' };
    t.startChapter();
    out.keep = document.getElementById('momentText').textContent.startsWith('你想起昨天悄悄收起的那张请柬');
    document.getElementById('moment').classList.add('hidden');
    s.plot = { 0: 'open' }; s.night = 3;
    t.startChapter();
    out.open = document.getElementById('momentText').textContent.includes('摊在餐桌上的请柬');
    s.plot = {}; s.night = 2; document.getElementById('moment').classList.add('hidden');
    t.startChapter();
    out.first = document.getElementById('momentText').textContent.startsWith('清晨的门厅很冷');
    return out;
  });
  assert.equal(r.entries, 5);
  assert.equal(r.keep, true);
  assert.equal(r.open, true);
  assert.equal(r.first, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('个人小线第二段：八人都有，开头提起第一段的做法', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, bad = [];
    for (const id of Object.keys(t.PERSONAL_SCENES)) {
      const sc = t.PERSONAL_SCENES_2[id];
      if (!sc) { bad.push(id + ':missing'); continue; }
      for (const f of ['title', 'stay', 'promise']) if (!sc[f]) bad.push(id + ':' + f);
      for (const k of ['ask', 'wait']) if (!sc.recall[k]) bad.push(id + ':recall ' + k);
      if (!sc.text('甲').includes('甲')) bad.push(id + ':name');
    }
    return bad;
  });
  assert.deepEqual(r, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('第二段要在第一段之后、信任 65、隔一个时段才出现，只出现一次', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const lin = s.characters.find(c => c.id === 'lin');
    const setup = patch => {
      s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; });
      Object.assign(lin, { zone: 'study', trust: 70, dependency: 20, alert: 20, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 }, patch || {});
      s.player.zone = 'study'; s.minutes = 0; s.negotiation = s.share = s.orders = null; s.chance = null;
    };
    setup(); s.personalSeen = {}; s.personalSeen2 = {}; s.personalAt = {};
    out.firstStage = t.personalStage(lin);
    s.chance = { zone: 'study', charId: 'lin', personal: 1, key: t.phaseIndex() };
    t.choosePersonal('wait');
    out.samePhase = t.personalStage(lin);                 // 刚看完第一段，同一时段不出现第二段
    s.personalAt.lin = t.phaseIndex() - 1;
    setup({ trust: 60 }); out.lowTrust = t.personalStage(lin);
    setup(); out.ready = t.personalStage(lin);
    s.chance = { zone: 'study', charId: 'lin', personal: 2, key: t.phaseIndex() };
    t.renderUI(); document.getElementById('chanceBar').click();
    out.title = document.getElementById('momentTitle').textContent;
    out.recall = document.getElementById('momentText').textContent.startsWith('上次那行小字');
    out.choices = document.getElementById('momentChoices').children.length;
    const before = [lin.trust, lin.dependency];
    document.getElementById('momentChoices').children[1].click();   // promise
    out.promise = [lin.dependency - before[1] > lin.trust - before[0], s.personalSeen2.lin];
    out.after = t.personalStage(lin);
    out.minutes = s.minutes;
    return out;
  });
  assert.equal(r.firstStage, 1);
  assert.equal(r.samePhase, 0);
  assert.equal(r.lowTrust, 0);
  assert.equal(r.ready, 2);
  assert.equal(r.title, '那扇门');
  assert.equal(r.recall, true);
  assert.equal(r.choices, 2);
  assert.deepEqual(r.promise, [true, 'promise']);
  assert.equal(r.after, 0);
  assert.equal(r.minutes, 10);
  assert.deepEqual(errors, []);
  await context.close();
});

test('旧存档里第一段记成 true 的，读档后仍能正常走到第二段', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('night_date_v1_0') || 'null') || window.__test.st();
    s.personalSeen = { lin: 'ask' }; delete s.personalSeen2; delete s.personalAt;
    s.chance = { zone: 'study', charId: 'lin', personal: true, key: 0 };
    localStorage.setItem('night_date_v1_0', JSON.stringify(s));
  });
  await page.reload(); await page.waitForTimeout(600);
  const r = await page.evaluate(() => { const s = window.__test.st(); return { seen2: s.personalSeen2, at: s.personalAt, bad: !!localStorage.getItem('night_date_v1_0_bad') }; });
  assert.deepEqual(r, { seen2: {}, at: {}, bad: false });
  assert.deepEqual(errors, []);
  await context.close();
});

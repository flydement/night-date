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

const NEW = { act: ['hands', 'brush', 'lean', 'dance'], pace: ['pause', 'follow', 'sync', 'alternate', 'restbeat'], toy: ['blanket', 'candle', 'music', 'earbuds', 'paper', 'handwarmer', 'prism', 'cards'], scene: ['rainwatch', 'lights', 'toast', 'shadows', 'echoes', 'secretword'] };

test('动作、节奏、道具和场面，八人都有明确态度和四种反应', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate((NEW) => {
    const t = window.__test, bad = [];
    const ids = ['lin', 'shen', 'gu', 'xu', 'jiang', 'su', 'wen', 'lu'];
    const lists = { act: t.MORE_ACTS, pace: t.PACES, toy: t.TOYS, scene: t.SCENES }, tables = { act: t.MORE_PREF, pace: t.PACE_PREF, toy: t.TOY_PREF, scene: t.SCENE_PREF };
    for (const kind of Object.keys(NEW)) for (const id of NEW[kind]) {
      if (!lists[kind].some(x => x.id === id)) bad.push(kind + ':' + id + ':missing');
      for (const c of ids) {
        const hit = ['like', 'ok', 'cool', 'no'].filter(k => tables[kind][c][k].includes(id));
        if (hit.length !== 1) bad.push(c + ':' + id + ':' + hit.join('/'));
      }
      for (const k of ['like', 'ok', 'cool', 'no']) if (typeof t.SOFT_REACT[id][k] !== 'function' || !t.SOFT_REACT[id][k]('甲')) bad.push(id + ':react ' + k);
    }
    return { bad, acts: t.MORE_ACTS.length, paces: t.PACES.length, toys: t.TOYS.length };
  }, NEW);
  assert.deepEqual(r.bad, []);
  assert.deepEqual([r.acts, r.paces, r.toys], [8, 8, 12]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('每个新选项都有人喜欢，也有人不合，不会全员一样', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate((NEW) => {
    const t = window.__test, out = {}, ids = ['lin', 'shen', 'gu', 'xu', 'jiang', 'su', 'wen', 'lu'];
    const tables = { act: t.MORE_PREF, pace: t.PACE_PREF, toy: t.TOY_PREF, scene: t.SCENE_PREF };
    for (const kind of Object.keys(NEW)) for (const id of NEW[kind]) {
      const kinds = new Set(ids.map(c => t.prefKind(tables[kind], c, id)));
      out[id] = [...kinds].sort().join(',');
    }
    return out;
  }, NEW);
  for (const [id, kinds] of Object.entries(r)) {
    assert.ok(kinds.includes('like'), id + ' 没有人喜欢：' + kinds);
    assert.ok(kinds.split(',').length >= 3, id + ' 反应太单一：' + kinds);
  }
  assert.deepEqual(errors, []);
  await context.close();
});

test('「梳发」被拒绝时给出拒绝文字并可换一种；牵手合意时信任上升', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const lin = s.characters.find(c => c.id === 'lin'), xu = s.characters.find(c => c.id === 'xu');
    const mk = (c, patch) => Object.assign(c, { zone: 'living', trust: 50, dependency: 20, alert: 30, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 }, patch || {});
    const nego = c => ({ targetId: c.id, step: 2, compliance: 80, tension: 40, noise: 10, forced: false, terms: [], actTried: [] });
    s.player.zone = 'living';
    mk(xu); const n1 = nego(xu); s.negotiation = n1;
    t.resolveAsk(n1, xu, 'brush', 'no', 'actTried', 'act', 'actMood');
    out.refuse = { act: n1.act || null, tried: n1.actTried, text: n1.dialogue };
    mk(lin); const n2 = nego(lin); s.negotiation = n2;
    const before = lin.trust;
    t.resolveAsk(n2, lin, 'hands', t.prefKind(t.MORE_PREF, 'lin', 'hands'), 'actTried', 'act', 'actMood');
    out.hands = { act: n2.act, mood: n2.actMood, trust: lin.trust - before, text: n2.dialogue };
    s.negotiation = null;
    return out;
  });
  assert.equal(r.refuse.act, null);
  assert.deepEqual(r.refuse.tried, ['brush']);
  assert.match(r.refuse.text, /别碰我的头发/);
  assert.equal(r.hands.act, 'hands');
  assert.equal(r.hands.mood, 'like');
  assert.ok(r.hands.trust > 0);
  assert.match(r.hands.text, /指缝/);
  assert.deepEqual(errors, []);
  await context.close();
});

test('「停一停」被接受时张力下降、信任上升；被拒绝时不生效', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const lin = s.characters.find(c => c.id === 'lin');
    Object.assign(lin, { zone: 'living', trust: 50, dependency: 20, alert: 30, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 });
    s.player.zone = 'living';
    const nego = () => ({ targetId: 'lin', step: 2, compliance: 80, tension: 50, noise: 10, forced: false, terms: [], paceTried: [] });
    let n = nego(); s.negotiation = n; const t0 = lin.trust;
    t.resolveAsk(n, lin, 'pause', 'like', 'paceTried', 'pace', 'paceMood');
    out.like = { tension: n.tension, trust: lin.trust - t0, pace: n.pace };
    n = nego(); s.negotiation = n;
    t.resolveAsk(n, lin, 'pause', 'no', 'paceTried', 'pace', 'paceMood');
    out.no = { tension: n.tension, pace: n.pace || null };
    s.negotiation = null;
    return out;
  });
  assert.ok(r.like.tension < 50, '张力应下降：' + r.like.tension);
  assert.ok(r.like.trust > 0);
  assert.equal(r.like.pace, 'pause');
  assert.equal(r.no.tension, 50);
  assert.equal(r.no.pace, null);
  assert.deepEqual(errors, []);
  await context.close();
});

test('谈话界面里新选项可见，且每类按钮数量正确', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; });
    const lin = s.characters.find(c => c.id === 'lin');
    Object.assign(lin, { zone: 'living', trust: 80, dependency: 50, alert: 10 });
    s.player.zone = 'living';
    s.minutes = 0; t.startNegotiation('lin', [], false, false);
    Object.assign(s.negotiation, { step: 2, compliance: 90, tension: 40, askTab: 'act' });
    t.renderUI();
    const count = tab => { s.negotiation.askTab = tab; t.renderUI(); return [...document.querySelectorAll('#negChoicesStack .act-row button')].map(b => b.textContent); };
    const act = count('act'), pace = count('pace'), toy = count('toy');
    s.negotiation = null; t.renderUI();
    return { act, pace, toy };
  });
  assert.equal(r.act.length, 13);
  assert.ok(['牵手', '梳发', '依偎', '慢舞'].every(x => r.act.some(b => b.startsWith(x))));
  assert.equal(r.pace.length, 8);
  assert.ok(r.pace.some(b => b.startsWith('停一停')));
  assert.equal(r.toy.length, 12);
  assert.ok(['毯子', '烛光', '音乐盒'].every(x => r.toy.some(b => b.startsWith(x))));
  assert.deepEqual(errors, []);
  await context.close();
});

test('房间与昼夜让新选项更合适或更勉强，但不改变拒绝，也不制造拒绝', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const at = (zone, phase) => { s.player.zone = zone; s.phase = phase; };
    at('living', 'night'); out.candleNight = t.softFit('candle');
    at('living', 'day'); out.candleDay = t.softFit('candle');
    at('music', 'night'); out.danceMusic = t.softFit('dance');
    at('gym', 'night'); out.danceGym = t.softFit('dance'); out.musicGym = t.softFit('music');
    at('garden', 'day'); out.handsPublicDay = t.softFit('hands');
    at('balcony', 'night'); out.handsPrivate = t.softFit('hands'); out.blanketBalcony = t.softFit('blanket');
    at('study', 'night'); out.none = t.softFit('pause');
    out.shift = {
      upCool: t.softShift('cool', 'up'), upOk: t.softShift('ok', 'up'), upLike: t.softShift('like', 'up'), upNo: t.softShift('no', 'up'),
      downLike: t.softShift('like', 'down'), downOk: t.softShift('ok', 'down'), downCool: t.softShift('cool', 'down'), downNo: t.softShift('no', 'down')
    };
    // 经过完整的偏置函数：烛光在夜里的客厅，原本「可接受」的人会升为「合意」；白天则降为「勉强」
    at('living', 'night'); out.biasUp = t.applySceneBias('ok', 'candle');
    at('living', 'day'); out.biasDown = t.applySceneBias('ok', 'candle');
    at('living', 'day'); out.biasNo = t.applySceneBias('no', 'candle');
    return out;
  });
  assert.equal(r.candleNight, 'up');
  assert.equal(r.candleDay, 'down');
  assert.equal(r.danceMusic, 'up');
  assert.equal(r.danceGym, 'down');
  assert.equal(r.musicGym, 'down');
  assert.equal(r.handsPublicDay, 'down');
  assert.equal(r.handsPrivate, 'up');
  assert.equal(r.blanketBalcony, 'up');
  assert.equal(r.none, null);
  assert.deepEqual(r.shift, { upCool: 'ok', upOk: 'like', upLike: 'like', upNo: 'no', downLike: 'ok', downOk: 'cool', downCool: 'cool', downNo: 'no' });
  assert.equal(r.biasUp, 'like');
  assert.equal(r.biasDown, 'cool');
  assert.equal(r.biasNo, 'no');
  assert.deepEqual(errors, []);
  await context.close();
});

test('按钮上会提示这里合适或勉强', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; });
    Object.assign(s.characters[0], { zone: 'living', trust: 80, dependency: 50, alert: 10 });
    s.player.zone = 'living'; s.phase = 'night'; s.minutes = 0;
    t.startNegotiation(s.characters[0].id, [], false, false);
    Object.assign(s.negotiation, { step: 2, compliance: 90, tension: 40, askTab: 'toy' });
    t.renderUI();
    const find = (label) => [...document.querySelectorAll('#negChoicesStack .act-row button')].find(b => b.textContent.startsWith(label));
    const candle = find('烛光'), music = find('音乐盒');
    const night = { candle: candle.textContent, fit: candle.dataset.fit };
    s.phase = 'day'; t.renderUI();
    const day = { candle: find('烛光').textContent, fit: find('烛光').dataset.fit };
    s.negotiation = null; s.phase = 'night'; t.renderUI();
    return { night, day, musicNeutral: music.dataset.fit || null };
  });
  assert.match(r.night.candle, /这里合适/);
  assert.equal(r.night.fit, 'up');
  assert.match(r.day.candle, /这里勉强/);
  assert.equal(r.day.fit, 'down');
  assert.equal(r.musicNeutral, 'up');
  assert.deepEqual(errors, []);
  await context.close();
});

test('书房可听雨并降低声响，不能选择泳池回声', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; });
    Object.assign(t.getChar('lin'), { zone: 'study', trust: 80, alert: 10 });
    s.player.zone = 'study';
    t.startNegotiation('lin', [], false, false);
    const n = s.negotiation;
    Object.assign(n, { step: 2, compliance: 90, tension: 40, noise: 12, askTab: 'scene' });
    t.renderUI();
    const labels = document.querySelector('#negChoicesStack .act-row').textContent;
    t.playNegMove('scene:echoes');
    const blocked = !n.scene;
    t.playNegMove('scene:rainwatch');
    return { labels, blocked, scene: n.scene, noise: n.noise };
  });
  assert.match(result.labels, /听雨/);
  assert.doesNotMatch(result.labels, /试回声/);
  assert.ok(result.blocked);
  assert.equal(result.scene, 'rainwatch');
  assert.equal(result.noise, 7);
  assert.deepEqual(errors, []);
  await context.close();
});

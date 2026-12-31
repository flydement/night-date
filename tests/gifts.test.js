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

test('礼物表完整：八人各有喜欢与不喜欢，每件礼物至少有人喜欢', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, bad = [], liked = new Set();
    for (const [id, p] of Object.entries(t.GIFT_PREF)) {
      if (p.like.length < 2 || !p.dislike.length) bad.push(id + ':size');
      for (const k of [...p.like, ...p.dislike]) if (!t.GIFT_ITEMS[k]) bad.push(id + ':item ' + k);
      if (p.like.some(k => p.dislike.includes(k))) bad.push(id + ':overlap');
      p.like.forEach(k => liked.add(k));
      if (!t.GIFT_LINE[id] || !t.GIFT_LINE[id].like('甲').includes('甲') || !t.GIFT_LINE[id].dislike('甲').includes('甲')) bad.push(id + ':line');
    }
    const unliked = Object.keys(t.GIFT_ITEMS).filter(k => !liked.has(k));
    const defaults = Object.keys(t.GIFT_ITEMS).filter(k => !(k in t.st().items));
    return { people: Object.keys(t.GIFT_PREF).length, bad, unliked, defaults };
  });
  assert.equal(r.people, 8);
  assert.deepEqual(r.bad, []);
  assert.deepEqual(r.unliked, []);
  assert.deepEqual(r.defaults, []);
  assert.deepEqual(errors, []);
  await context.close();
});

test('送礼：喜欢 > 一般 > 不喜欢，耗 5 分钟、扣物品，每时段只收一件', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    const setup = () => {
      s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; });
      const c = s.characters.find(x => x.id === 'lin');
      Object.assign(c, { zone: 'study', trust: 40, dependency: 10, alert: 30, giftKey: undefined, gainKey: -1, gained: { trust: 0, dep: 0 }, talks: 0 });
      s.player.zone = 'study'; s.minutes = 0; s.negotiation = s.share = s.orders = null;
      s.items.book = 2; s.items.coffee = 2; s.items.wine = 2;
      return c;
    };
    s.giftKnown = {};
    let c = setup(); t.giveGift('lin', 'book'); const like = [c.trust, c.dependency, c.alert]; out.minutes = s.minutes; out.stock = s.items.book;
    out.second = (() => { const before = s.items.coffee; t.giveGift('lin', 'coffee'); return before === s.items.coffee; })();
    c = setup(); t.giveGift('lin', 'coffee'); const neutral = [c.trust, c.dependency, c.alert];
    c = setup(); t.giveGift('lin', 'wine'); const dislike = [c.trust, c.dependency, c.alert];
    out.order = like[0] > neutral[0] && neutral[0] > dislike[0];
    out.dislike = dislike;
    out.alert = like[2] < neutral[2] && neutral[2] < dislike[2];
    out.known = { book: s.giftKnown.lin.book, coffee: s.giftKnown.lin.coffee, wine: s.giftKnown.lin.wine };
    out.hints = [t.giftHint('lin', 'book'), t.giftHint('lin', 'wine'), t.giftHint('lin', 'shell')];
    return out;
  });
  assert.equal(r.minutes, 5);
  assert.equal(r.stock, 1);
  assert.equal(r.second, true);
  assert.equal(r.order, true);
  assert.ok(r.dislike[0] < 40 && r.dislike[2] > 30);
  assert.equal(r.alert, true);
  assert.deepEqual(r.known, { book: 'like', coffee: 'neutral', wine: 'dislike' });
  assert.deepEqual(r.hints, ['她喜欢', '她不太喜欢', '送给她']);
  assert.deepEqual(errors, []);
  await context.close();
});

test('必须当面、没有物品或她被限制时不能送', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.negotiation = s.share = s.orders = null; s.minutes = 0;
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; });
    const c = s.characters.find(x => x.id === 'lin'); c.giftKey = undefined;
    s.player.zone = 'study'; s.items.book = 1;
    const away = t.canGift(c);
    c.zone = 'study'; const near = t.canGift(c);
    c.restrained = true; const held = t.canGift(c); c.restrained = false;
    s.items.book = 0; t.giveGift('lin', 'book'); const empty = s.minutes;
    s.items.book = 1; t.giveGift('lin', 'nothing'); const unknown = s.items.book;
    return { away, near, held, empty, unknown };
  });
  assert.deepEqual(r, { away: false, near: true, held: false, empty: 0, unknown: 1 });
  assert.deepEqual(errors, []);
  await context.close();
});

test('谈话页出现送礼入口，礼物能从房间机会里拿到', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    s.negotiation = s.share = s.orders = null; s.minutes = 0;
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; });
    const c = s.characters.find(x => x.id === 'lin'); Object.assign(c, { zone: 'study', giftKey: undefined });
    s.player.zone = 'study'; s.items.book = 1; s.items.tea = 0;
    t.openActionSheet('lin');
    const rows = [...document.querySelectorAll('#sheetBtnContainer button')].filter(b => b.textContent.includes('送礼'));
    out.rows = rows.length; out.text = rows[0] && rows[0].textContent; out.enabled = rows[0] && !rows[0].disabled;
    document.getElementById('sheetAction').classList.add('hidden');
    return out;
  });
  assert.equal(r.rows, 1);
  assert.match(r.text, /送礼 · 旧书 ×1/);
  assert.match(r.text, /送给她/);
  assert.equal(r.enabled, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('四种新礼物都能从房间机会里获得', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), got = {};
    s.characters.forEach(x => { x.zone = 'garden'; });
    for (const [zone, item] of [['study', 'book'], ['balcony', 'tea'], ['pool', 'shell'], ['gym', 'scarf']]) {
      s.player.zone = zone; s.minutes = 0; s.negotiation = s.share = s.orders = null; s.items[item] = 0;
      s.chance = { zone, charId: null, key: t.phaseIndex() };
      t.chooseChanceSolo(1);
      got[item] = s.items[item];
      document.getElementById('moment').classList.add('hidden');
    }
    return got;
  });
  assert.deepEqual(r, { book: 1, tea: 1, shell: 1, scarf: 1 });
  assert.deepEqual(errors, []);
  await context.close();
});

test('图鉴里记下的礼物喜好，新一局直接显示；这一局试出的优先', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.giftKnown = {};
    const fresh = t.giftHint('gu', 'scarf');
    t.markAlbum('gifts', 'gu:scarf:dislike');
    const remembered = t.giftHint('gu', 'scarf');
    s.giftKnown = { gu: { scarf: 'neutral' } };
    const thisRun = t.giftHint('gu', 'scarf');
    return { fresh, remembered, thisRun, memory: t.giftMemory('gu', 'scarf') };
  });
  assert.deepEqual(r, { fresh: '送给她', remembered: '她不太喜欢', thisRun: '她觉得还好', memory: 'dislike' });
  assert.deepEqual(errors, []);
  await context.close();
});

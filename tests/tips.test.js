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

test('第一晚的主引导优先，情境提示不抢位置', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.night = 1; s.guideStep = 0; s.tipsSeen = {}; s.items.book = 1; s.negotiation = null;
    s.characters.forEach(c => { c.zone = 'living'; });
    t.renderUI();
    return { text: document.getElementById('guideText').textContent, mainFirst: t.GUIDE[0].text };
  });
  assert.equal(r.text, r.mainFirst);
  assert.deepEqual(errors, []);
  await context.close();
});

test('主引导结束后，满足条件的情境提示依次出现，点跳过后不再出现', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    s.night = 3; s.phase = 'night'; s.guideStep = t.GUIDE.length; s.tipsSeen = {}; s.negotiation = s.share = s.orders = null;
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; });
    s.player.zone = 'living'; s.chance = null; s.items.book = 0; s.items.wine = 0; s.items.coffee = 0; s.items.flower = 0; s.items.sheetmusic = 0;
    t.renderUI();
    out.first = document.getElementById('guideText').textContent;      // swipe
    document.getElementById('btnGuideSkip').click();
    out.afterSkip = document.getElementById('guide').classList.contains('hidden');
    out.seen = !!s.tipsSeen.swipe;
    s.chance = { zone: 'living', charId: null, key: t.phaseIndex() }; t.renderUI();
    out.chanceTip = document.getElementById('guideText').textContent;
    s.chance = null; s.items.book = 1; s.characters[0].zone = 'living'; t.renderUI();
    out.giftTip = document.getElementById('guideText').textContent;
    return out;
  });
  assert.match(r.first, /左右滑动/);
  assert.equal(r.seen, true);
  assert.equal(r.afterSkip, true);
  assert.match(r.chanceTip, /房间里有一件小事/);
  assert.match(r.giftTip, /送礼/);
  assert.deepEqual(errors, []);
  await context.close();
});

test('用过的功能会自动标记，提示不再出现', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    s.night = 3; s.phase = 'night'; s.guideStep = t.GUIDE.length; s.tipsSeen = { swipe: true, codex: true }; s.negotiation = s.share = s.orders = null; s.minutes = 0;
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.alert = 20; c.trust = 60; });
    s.characters[0].zone = 'living'; s.player.zone = 'living'; s.items.wine = 1;
    t.giveGift(s.characters[0].id, 'wine');
    out.gift = !!s.tipsSeen.gift;
    s.chance = { zone: 'living', charId: null, key: t.phaseIndex() }; s.minutes = 0;
    document.getElementById('moment').classList.add('hidden');
    t.renderUI(); document.getElementById('chanceBar').click(); out.chance = !!s.tipsSeen.chance;
    document.getElementById('moment').classList.add('hidden');
    s.activeTab = 'archive'; t.renderUI(); out.codex = !!s.tipsSeen.codex;
    return out;
  });
  assert.deepEqual(r, { gift: true, chance: true, codex: true });
  assert.deepEqual(errors, []);
  await context.close();
});

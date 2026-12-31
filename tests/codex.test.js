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

test('图鉴一开始全是空的，显示总数与「尚未发现」', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test; t.st().activeTab = 'archive'; t.renderUI();
    const html = document.getElementById('codexView').innerHTML;
    return { prog: t.codexProgress().map(x => x[1] + '/' + x[2]), cards: (html.match(/album-card full/g) || []).length, undiscovered: (html.match(/尚未发现/g) || []).length, summary: document.getElementById('codexProgress').textContent };
  });
  assert.deepEqual(r.prog, ['0/48', '0/16', '0/8', '0/5', '0/64', '0/12']);
  assert.equal(r.cards, 9);
  assert.ok(r.undiscovered >= 17);
  assert.equal(r.summary, '0 / 153');
  assert.deepEqual(errors, []);
  await context.close();
});

test('做过的事会记进图鉴：礼物、个人小线、她们之间、房间机会、主线', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.negotiation = s.share = s.orders = null; s.minutes = 0; s.phase = 'night'; s.night = 3;
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.following = false; c.alert = 20; c.trust = 60; });
    const lin = s.characters.find(c => c.id === 'lin'), shen = s.characters.find(c => c.id === 'shen');
    Object.assign(lin, { zone: 'study' }); Object.assign(shen, { zone: 'study' });
    s.player.zone = 'study'; s.items.book = 1; s.items.wine = 1;
    t.giveGift('lin', 'book');
    s.minutes = 0; lin.giftKey = undefined; t.giveGift('lin', 'wine');
    s.chance = { zone: 'study', charId: 'lin', personal: true, key: t.phaseIndex() }; s.minutes = 0; t.choosePersonal('ask');
    s.chance = { zone: 'study', duo: ['lin', 'shen'], charId: null, key: t.phaseIndex() }; s.minutes = 0; t.chooseDuo('listen');
    s.chance = { zone: 'study', charId: null, key: t.phaseIndex() }; s.minutes = 0; t.chooseChanceSolo(1);
    document.getElementById('moment').classList.add('hidden');
    s.phase = 'day'; s.night = 2; s.plot = {}; t.startChapter(); document.getElementById('momentChoices').children[0].click();
    document.getElementById('moment').classList.add('hidden');
    s.activeTab = 'archive'; t.renderUI();
    const alb = t.loadAlbum(), html = document.getElementById('codexView').innerHTML;
    return {
      gifts: alb.gifts, personals: alb.personals, duos: alb.duos, chances: alb.chances, chapters: alb.chapters,
      eventsInflated: (alb.events || []).some(x => String(x).startsWith('chapter:')),
      prog: t.codexProgress().map(x => x[1]),
      showsLike: html.includes('喜欢的礼物：旧书'), showsDislike: html.includes('不太喜欢：红酒'), showsPersonal: html.includes('图纸角落的小字'),
      showsDuo: html.includes('沈微'), showsPlot: html.includes('门厅里的请柬') && html.includes('收起来')
    };
  });
  assert.deepEqual(r.gifts.sort(), ['lin:book:like', 'lin:wine:dislike']);
  assert.deepEqual(r.personals, ['lin']);
  assert.deepEqual(r.duos, ['lin+shen']);
  assert.deepEqual(r.chances, ['study']);
  assert.deepEqual(r.chapters, ['0:keep']);
  assert.equal(r.eventsInflated, false);
  assert.deepEqual(r.prog, [0, 1, 1, 1, 2, 1]);
  assert.equal(r.showsLike && r.showsDislike && r.showsPersonal && r.showsDuo && r.showsPlot, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('图鉴跨周目保留：重新开始后仍在，结局也计入', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    t.markAlbum('personals', 'shen'); t.markFate('lin:love'); t.markFate('lin:far');
    const key = 'night_date_album_v1';
    const stored = JSON.parse(localStorage.getItem(key));
    s.activeTab = 'archive'; t.renderUI();
    const html = document.getElementById('codexView').innerHTML;
    return { stored: stored.personals, ending: t.codexProgress()[0][1], html: html.includes('结局 2 / 6') };
  });
  assert.deepEqual(r.stored, ['shen']);
  assert.equal(r.ending, 2);
  assert.equal(r.html, true);
  await page.reload();
  await page.waitForTimeout(500);
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('night_date_album_v1')).personals);
  assert.deepEqual(after, ['shen']);
  assert.deepEqual(errors, []);
  await context.close();
});

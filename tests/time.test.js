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

// 让所有人「马上就该走动」，这样只要游戏允许走动，下一次结算就会走
const arm = () => {
  const t = window.__test, s = t.st();
  s.negotiation = s.share = s.orders = null; s.patrolPaused = false; s.patrolDebt = 0; s.lockedRooms = { study: false, basement: false, balcony: false };
  s.invite = null; s.envy = null; s.chat = null;
  document.getElementById('moment').classList.add('hidden');
  s.characters.forEach(c => { c.restrained = false; c.following = false; c.standing = null; c.tipZone = null; c.patrolCd = 0.01; c.zone = 'garden'; });
  s.player.zone = 'living';
  return s.characters.map(c => c.zone).join(',');
};

test('游戏时间不推进时，人物不会自己换房间（真实时间流逝也不会）', async () => {
  const { context, page, errors } = await freshPage();
  const before = await page.evaluate(arm);
  await page.waitForTimeout(2500);
  const after = await page.evaluate(() => window.__test.st().characters.map(c => c.zone).join(','));
  assert.equal(after, before);
  assert.equal(await page.evaluate(() => window.__test.st().patrolDebt), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('游戏时间推进后，人物才会走动，且每次推进每人最多走一步', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(arm);
  await page.evaluate(() => { window.__test.advanceMinutes(20); });
  await page.waitForTimeout(1200);
  const r = await page.evaluate(() => { const s = window.__test.st(); return { moved: s.characters.filter(c => c.zone !== 'garden').length, debt: s.patrolDebt, minutes: s.minutes }; });
  assert.ok(r.moved >= 1, '推进时间后应有人走动');
  assert.equal(r.debt, 0);
  assert.equal(r.minutes, 20);
  // 再等一会儿，没有新的时间推进，就不再有人走动
  const snapshot = await page.evaluate(() => window.__test.st().characters.map(c => c.zone).join(','));
  await page.waitForTimeout(2000);
  assert.equal(await page.evaluate(() => window.__test.st().characters.map(c => c.zone).join(',')), snapshot);
  assert.deepEqual(errors, []);
  await context.close();
});

test('暂停走动、打开弹层时额度保留，不会丢也不会偷偷走', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(arm);
  await page.evaluate(() => { const s = window.__test.st(); s.patrolPaused = true; window.__test.advanceMinutes(15); });
  await page.waitForTimeout(1000);
  const paused = await page.evaluate(() => { const s = window.__test.st(); return { moved: s.characters.filter(c => c.zone !== 'garden').length, debt: s.patrolDebt }; });
  assert.equal(paused.moved, 0);
  assert.ok(paused.debt > 0);
  await page.evaluate(() => { window.__test.st().patrolPaused = false; });
  await page.waitForTimeout(1200);
  assert.ok(await page.evaluate(() => window.__test.st().characters.some(c => c.zone !== 'garden')));
  assert.deepEqual(errors, []);
  await context.close();
});

test('走动额度有上限，换时段时清零，旧存档按 0 处理', async () => {
  const { context, page, errors } = await freshPage();
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), out = {};
    s.patrolPaused = true; s.patrolDebt = 0;
    for (let i = 0; i < 10; i++) { s.minutes = 0; t.advanceMinutes(30); }
    out.cap = s.patrolDebt;
    s.negotiation = s.share = s.orders = null; s.seenEvents = []; s.minutes = 0;
    t.openNightReport(); document.querySelector('#reportEventChoices button').click();
    out.afterPhase = s.patrolDebt;
    return out;
  });
  assert.equal(r.cap, 40);
  assert.equal(r.afterPhase, 0);
  // 旧存档没有这个字段
  const loaded = await page.evaluate(() => {
    const s = JSON.parse(localStorage.getItem('night_date_v1_0')); delete s.patrolDebt; localStorage.setItem('night_date_v1_0', JSON.stringify(s));
    return true;
  });
  assert.equal(loaded, true);
  await page.reload(); await page.waitForTimeout(600);
  assert.equal(await page.evaluate(() => window.__test.st().patrolDebt), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('私密话题耗尽时间时，可直接换时段，也可先回答再结算', async () => {
  for (const phase of ['night', 'day']) {
    const { page, context, errors } = await freshPage();
    try {
      await page.evaluate(phase => {
        const t = window.__test, s = t.st(), c = t.getChar('shen');
        s.phase = phase;
        s.minutes = t.PHASE_LIMIT - 15;
        s.player.zone = c.zone = 'study';
        s.characters.forEach(o => { if (o !== c) o.zone = 'garden'; });
        c.trust = 70;
        s.bonds = { shen: { n: 1 } };
        s.privateTalks = { shen: { want: true } };
        t.openPrivateTalk('shen');
      }, phase);
      assert.match(await page.textContent('#momentTitle'), /没有录下来的那一段/);
      if (phase === 'day') await page.locator('#momentChoices button').first().tap();
      const advance = page.locator('#btnMomentAdvance');
      assert.equal(await advance.isVisible(), true);
      await advance.tap({ timeout: 3000 });
      assert.equal(await page.isVisible('#moment'), false);
      assert.equal(await page.isVisible('#nightReportModal'), true);
      assert.equal(await page.evaluate(() => !!window.__test.st().privateTalks.shen.after), phase === 'day');
      await page.locator('#reportEventChoices button').first().tap({ timeout: 3000 });
      assert.equal(await page.evaluate(() => window.__test.st().phase), phase === 'night' ? 'day' : 'night');
      assert.deepEqual(errors, []);
    } finally { await context.close(); }
  }
});

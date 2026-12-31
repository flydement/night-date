'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup, serve } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

async function freshPage(options) {
  const ctx = await newPage(browser, { url: await serve(), ...options });
  await skipOpening(ctx.page);
  return ctx;
}

test('新开局可以进入，人物面板和私密话题不报错', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach(c => { c.zone = 'garden'; c.restrained = false; c.trust = 60; });
    s.characters[0].zone = 'living'; s.player.zone = 'living';
    t.openActionSheet(s.characters[0].id);
    return {
      privateTalks: !!s.privateTalks,
      sheetOpen: !document.getElementById('sheetAction').classList.contains('hidden'),
      privateTalk: [...document.querySelectorAll('#sheetBtnContainer button')].some(b => b.textContent.includes('私密话题'))
    };
  });
  assert.deepEqual(result, { privateTalks: true, sheetOpen: true, privateTalk: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('本地坏档会另存并恢复到可玩状态', async () => {
  const context = await browser.newContext();
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => {
    localStorage.setItem('night_date_mvp_age_ok_v1', '1');
    localStorage.setItem('night_date_v1_0', JSON.stringify({ player: { zone: 'nowhere' }, characters: [{ id: 'zzz' }], dmThreads: {} }));
  });
  await page.goto(await serve());
  await page.waitForTimeout(600);
  const title = await page.textContent('h1');
  const backup = await page.evaluate(() => !!localStorage.getItem('night_date_v1_0_bad'));
  assert.match(title, /客厅/);
  assert.equal(backup, true);
  await context.close();
  assert.deepEqual(errors, []);
});

test('弹层有对话框语义、焦点陷阱，Esc 后焦点回到页面', async () => {
  const { context, page, errors } = await freshPage();
  await page.click('#btnOpenSave');
  await page.waitForTimeout(150);
  const state = await page.evaluate(() => {
    const panel = document.querySelector('#sheetSave .sheet');
    return {
      role: panel.getAttribute('role'),
      modal: panel.getAttribute('aria-modal'),
      inert: document.getElementById('appShell').inert,
      focusInside: panel.contains(document.activeElement)
    };
  });
  assert.deepEqual(state, { role: 'dialog', modal: 'true', inert: true, focusInside: true });
  for (let i = 0; i < 12; i++) {
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.querySelector('#sheetSave .sheet').contains(document.activeElement)), true);
  }
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  assert.equal(await page.evaluate(() => document.getElementById('sheetSave').classList.contains('hidden')), true);
  assert.equal(await page.evaluate(() => document.getElementById('appShell').inert), false);
  assert.deepEqual(errors, []);
  await context.close();
});

test('renderUI 重建后保留键盘焦点', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.activeTab = 'network';
    t.renderUI();
    const btn = document.querySelector('[data-portrait]');
    btn.focus();
    t.renderUI();
    return { id: document.activeElement.dataset.portrait, tag: document.activeElement.tagName };
  });
  assert.deepEqual(result, { id: 'lin', tag: 'BUTTON' });
  assert.deepEqual(errors, []);
  await context.close();
});

test('关系图可用键盘打开私信', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.activeTab = 'network';
    t.renderUI();
    const g = document.querySelector('#networkSvg [data-dm-jump]');
    const attrs = { role: g.getAttribute('role'), tabindex: g.getAttribute('tabindex'), label: g.getAttribute('aria-label') };
    g.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    return { ...attrs, tab: s.activeTab, dm: s.activeDmId };
  });
  assert.equal(result.role, 'button');
  assert.equal(result.tabindex, '0');
  assert.equal(result.label, '私信林澈');
  assert.equal(result.tab, 'messages');
  assert.equal(result.dm, 'lin');
  assert.deepEqual(errors, []);
  await context.close();
});

test('长按按钮支持键盘', async () => {
  const { context, page, errors } = await freshPage();
  const done = await page.evaluate(async () => {
    const btn = document.createElement('button');
    btn.innerHTML = '<div class="hold-fill"></div>';
    document.body.appendChild(btn);
    let count = 0;
    window.__test.bindHoldButton(btn, () => count++);
    btn.focus();
    btn.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
    await new Promise(r => setTimeout(r, 550));
    btn.dispatchEvent(new KeyboardEvent('keyup', { key: 'Enter', bubbles: true, cancelable: true }));
    btn.remove();
    return count;
  });
  assert.equal(done, 1);
  assert.deepEqual(errors, []);
  await context.close();
});

test('改天再认识会保留到下一晚，跳过则不再出现', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.opening = 1; s.night = 2; s.phase = 'night';
    s.arrival = null; s.arrivalQueue = []; s.arrivalDeferred = null;
    t.arriveGuests();
    t.startArrival();
    const options = [...document.getElementById('momentChoices').children].map(b => b.textContent);
    t.deferArrival();
    const deferred = { arrival: s.arrival, deferred: s.arrivalDeferred };
    s.night = 3;
    t.arriveGuests();
    const next = { arrival: s.arrival, queue: [...s.arrivalQueue] };
    t.startArrival();
    const title = document.getElementById('momentTitle').textContent;
    t.skipArrival();
    s.night = 4;
    t.arriveGuests();
    return { options, deferred, next, title, afterSkip: { arrival: s.arrival, queue: [...s.arrivalQueue] } };
  });
  assert.ok(result.options.some(x => x.includes('改天再认识她')));
  assert.ok(result.options.some(x => x.includes('跳过她的登场')));
  assert.deepEqual(result.deferred, { arrival: null, deferred: 'jiang' });
  assert.deepEqual(result.next, { arrival: 'jiang', queue: ['su'] });
  assert.equal(result.title, '雨里来的琴师');
  assert.deepEqual(result.afterSkip, { arrival: 'su', queue: ['wen'] });
  assert.deepEqual(errors, []);
  await context.close();
});

test('存储被禁时给出可见警告，不假装保存成功', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test;
    const real = window.localStorage;
    Object.defineProperty(window, 'localStorage', { configurable: true, value: { getItem: () => null, setItem: () => { throw new DOMException('full', 'QuotaExceededError'); }, removeItem: () => {} } });
    const ok = t.saveState();
    t.renderUI();
    const menu = document.getElementById('menuSummary').textContent;
    const warned = [...document.querySelectorAll('.toast')].some(x => x.textContent.includes('无法写入'));
    Object.defineProperty(window, 'localStorage', { configurable: true, value: real });
    return { ok, menu, warned };
  });
  assert.equal(result.ok, false);
  assert.match(result.menu, /^未保存 · /);
  assert.equal(result.warned, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('十二房消遣都有完整内容与热点，人物喜好生效', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st(), missing = [];
    for (const [id, d] of Object.entries(t.TOGETHER)) {
      for (const k of ['cost', 'trust', 'dep', 'alert', 'alone', 'with', 'liked', 'disliked', 'likes', 'dislikes']) if (!(k in d)) missing.push(id + ':' + k);
      if (!Object.values(t.ROOM_HOTSPOTS).some(list => list.some(h => h.action === id))) missing.push(id + ':no hotspot');
    }
    s.night = 3; s.phase = 'night'; s.minutes = 0; s.player.zone = 'music'; s.togetherKey = {}; s.logs = [];
    const jiang = Object.assign({}, s.characters[0], { id: 'jiang', name: '江晚', zone: 'music', trust: 50, dependency: 20, alert: 30, traitKey: 'devoted' });
    const gu = Object.assign({}, s.characters[1], { id: 'gu', name: '顾言', zone: 'music', trust: 50, dependency: 20, alert: 30, traitKey: 'leveraged' });
    s.characters = [jiang, gu, ...s.characters.slice(2)];
    s.characters.forEach(c => { if (c !== jiang && c !== gu) c.zone = 'garden'; });
    t.doTogether('play_piano');
    return { count: Object.keys(t.TOGETHER).length, missing, jiang: [jiang.trust, jiang.dependency, jiang.alert], gu: [gu.trust, gu.dependency, gu.alert] };
  });
  assert.equal(result.count, 12);
  assert.deepEqual(result.missing, []);
  assert.ok(result.jiang[0] > 50 && result.jiang[1] > 20);
  assert.ok(result.gu[0] < 50 && result.gu[2] > 30);
  assert.deepEqual(errors, []);
  await context.close();
});

test('委托优先给最需要的人，四项尽量不重复，收益不同', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.night = 3; s.phase = 'night'; s.records = [];
    s.characters.forEach((c, i) => { c.trust = 80 - i * 5; c.alert = 10 + i * 5; c.craving = false; c.neglect = 0; });
    const first = s.characters[0];
    first.trust = 20; first.alert = 70; first.craving = true;
    const qs = t.questOptions();
    const shen = s.characters.find(c => c.id === 'shen');
    Object.assign(shen, { trust: 30, dependency: 10, alert: 50 });
    s.quest = { kind: 'coffee', charId: 'shen', label: '送一杯现磨咖啡', done: false };
    s.rumor = 50; s.questsDone = 0;
    s.dmThreads.shen = s.dmThreads.shen || { unread: 0, msgs: [], replied: false };
    t.checkQuest('coffee', 'shen');
    return {
      givers: qs.map(q => q.charId), firstIsNeedy: qs[0].charId === first.id, distinct: new Set(qs.map(q => q.charId)).size === qs.length,
      reward: { done: s.quest.done, rumor: s.rumor, trust: shen.trust, dep: shen.dependency, alert: shen.alert }
    };
  });
  assert.equal(result.firstIsNeedy, true);
  assert.equal(result.distinct, true);
  assert.equal(result.reward.done, true);
  assert.equal(result.reward.rumor, 44);
  assert.ok(result.reward.trust > 30 && result.reward.dep > 10 && result.reward.alert < 50);
  assert.deepEqual(errors, []);
  await context.close();
});

test('数值提示关闭后，事件选项只保留方向，实际文字不变', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.immersive = false;
    const normal = t.eventChoiceText('私下交给林澈换取信任（林澈信任+14，全员警觉+5）');
    s.immersive = true;
    const immersive = t.eventChoiceText('私下交给林澈换取信任（林澈信任+14，全员警觉+5）');
    const mixed = t.eventChoiceText('留作备份（获顾言旧把柄，沈微信任-6、警觉+6）');
    s.night = 1; s.phase = 'night'; s.seenEvents = []; s.pendingEvent = null; s.pendingMod = null;
    t.openNightReport();
    const text = document.getElementById('reportEventChoices').textContent;
    return { normal, immersive, mixed, noNumbers: !/[+-]\d/.test(text), hasDirection: /上升|下降/.test(text) };
  });
  assert.equal(result.normal, '私下交给林澈换取信任（林澈信任+14，全员警觉+5）');
  assert.equal(result.immersive, '私下交给林澈换取信任（林澈信任上升，全员警觉上升）');
  assert.equal(result.mixed, '留作备份（获顾言旧把柄，沈微信任下降、警觉上升）');
  assert.equal(result.noNumbers, true);
  assert.equal(result.hasDirection, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('委托预览不消耗涨幅，按实际额度和剩余时间提示', async () => {
  const { context, page, errors } = await freshPage();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st(), c = t.getChar('shen');
    Object.assign(c, { trust: 30, dependency: 20, alert: 3, gainKey: t.phaseIndex(), gained: { trust: 15, dep: 20 }, zone: 'study' });
    s.rumor = 2;
    s.minutes = t.PHASE_LIMIT - 5;
    const q = { kind: 'coffee', charId: c.id, label: '咖啡', zone: 'kitchen' };
    const estimate = t.questEstimate(q);
    s.items.coffee = 1;
    const ready = t.questEstimate(q);
    const before = JSON.stringify(c);
    const preview = t.questRewardText(q);
    s.immersive = true;
    const hidden = t.questRewardText(q);
    const unchanged = before === JSON.stringify(c);
    s.quest = q;
    t.checkQuest(q.kind, c.id);
    return { estimate, ready, preview, hidden, unchanged, after: [c.trust, c.dependency, c.alert, s.rumor] };
  });
  assert.equal(result.estimate, '约 20 分钟 · 仅剩 5 分钟');
  assert.equal(result.ready, '约 10 分钟 · 仅剩 5 分钟');
  assert.equal(result.preview, '信任+1 · 警觉-3 · 风声-2');
  assert.equal(result.hidden, '信任↑ · 警觉↓ · 风声↓');
  assert.equal(result.unchanged, true);
  assert.deepEqual(result.after, [31, 20, 0, 0]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('从委托栏前往未锁房间并反锁，刷新后只结算一次', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.patrolPaused = true;
    s.lockedRooms.study = true;
    t.renderUI();
  });
  await page.click('#btnFoldQuest');
  await page.click('[data-quest="lock"]');
  assert.match(await page.textContent('#questText'), /约 10 分钟/);
  await page.click('#btnQuestCheck');
  assert.equal(await page.textContent('#btnQuestCheck'), '反锁房门 · 5 分钟');
  await page.click('#btnQuestCheck');
  await page.reload();
  const result = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    t.checkQuest('lock');
    return [s.player.zone !== 'study', s.lockedRooms[s.player.zone], s.quest.done, s.questsDone, s.minutes];
  });
  assert.deepEqual(result, [true, true, true, 1, 10]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('人物面板可请离旁人，保留已选择的条件并即时更新独处选项', async () => {
  const { context, page, errors } = await freshPage();
  await page.click('[data-open-char="lin"]');
  await page.click('#sheetCondGrid button:first-child');
  assert.match(await page.textContent('#sheetGuests'), /客厅.*顾言/);
  await page.click('#sheetGuests [data-dismiss-guest="gu"]');
  assert.match(await page.textContent('#sheetGuests'), /没有其他人在场/);
  assert.equal(await page.getAttribute('#sheetCondGrid button:first-child', 'aria-pressed'), 'true');
  assert.equal(await page.locator('#sheetGuests button').count(), 0);
  assert.deepEqual(errors, []);
  await context.close();
});

test('交流中请离旁人，保留谈话、门锁和目击记录，刷新后仍有效', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.player.zone = 'study';
    for (const c of s.characters) c.zone = 'study';
    t.getChar('gu').following = true;
    t.getChar('xu').restrained = true;
    s.lockedRooms.study = true;
    t.startNegotiation('lin', [], false, false);
    s.negotiation.witnesses = ['顾言'];
    t.renderUI();
  });
  const panel = page.locator('#talkGuests');
  assert.match(await panel.textContent(), /书房.*已反锁.*另有 3 人/);
  assert.equal(await panel.locator('[data-dismiss-guest="lin"]').count(), 0);
  assert.equal(await panel.locator('[data-dismiss-guest="xu"]').isDisabled(), true);
  await panel.locator('[data-dismiss-guest="gu"]').click();
  await page.reload();
  assert.match(await panel.textContent(), /另有 2 人/);
  assert.doesNotMatch(await panel.textContent(), /顾言/);
  const data = await page.evaluate(() => {
    const t = window.__test, s = t.st(), gu = t.getChar('gu');
    gu.patrolCd = 0; s.patrolDebt = 10;
    t.stepNpcPatrol(1);
    return [s.negotiation.targetId, s.negotiation.witnesses, s.lockedRooms.study, gu.following, gu.zone, gu.patrolCd];
  });
  assert.deepEqual(data, ['lin', ['顾言'], true, false, 'living', 0]);
  assert.deepEqual(errors, []);
  await context.close();
});

test('多人交流只显示旁人，明确提示婉拒邀约后再请离', async () => {
  const { context, page, errors } = await freshPage();
  await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.patrolPaused = true;
    for (const id of ['lin', 'shen', 'gu']) Object.assign(t.getChar(id), { zone: 'living', trust: 95, alert: 0 });
    s.invite = { id: 'gu', zone: 'living', knock: false, done: false };
    t.proposeShare('lin', 'shen', 'share');
  });
  const button = page.locator('#talkGuests button');
  assert.equal(await button.count(), 1);
  assert.match(await button.textContent(), /顾言.*婉拒邀约并请离/);
  await button.click();
  assert.match(await page.textContent('#talkGuests'), /没有其他人在场/);
  assert.equal(await page.evaluate(() => window.__test.st().invite.done), true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('菜单一键满额只改变已登场宾客的三项关系值并留存操作前备份', async () => {
  const { context, page, errors } = await freshPage();
  const before = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.characters.forEach((c, i) => { c.trust = 30 + i; c.dependency = 15 + i; c.alert = 60 + i; });
    t.saveState(); t.renderUI();
    return { chars: structuredClone(s.characters), minutes: s.minutes, records: structuredClone(s.records), bonds: structuredClone(s.bonds) };
  });
  await page.click('#btnOpenSave');
  await page.click('#btnMaxRelations');
  const after = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    return { chars: structuredClone(s.characters), minutes: s.minutes, records: structuredClone(s.records), bonds: structuredClone(s.bonds),
      backup: t.readHistory().find(r => r.label === '一键满额之前')?.game.characters,
      pref: [t.actPrefKind('shen', 'sex'), t.actPrefKind('shen', 'anal'), t.actPrefKind('lin', 'anal')],
      saved: document.getElementById('saveStatus').textContent };
  });
  // 地图朝向动画独立刷新，不是关系值或存档业务变更。
  const stable = chars => chars.map(({ facing, ...c }) => c);
  assert.deepEqual(stable(after.chars), stable(before.chars).map(c => ({ ...c, trust: 100, dependency: 100, alert: 0 })));
  assert.deepEqual(stable(after.backup), stable(before.chars));
  assert.equal(after.minutes, before.minutes);
  assert.deepEqual(after.records, before.records);
  assert.deepEqual(after.bonds, before.bonds);
  assert.deepEqual(after.pref, ['cool', 'cool', 'no']);
  assert.match(after.saved, /已保存到本机/);
  await page.reload();
  const persisted = await page.evaluate(() => window.__test.st().characters.map(c => [c.trust, c.dependency, c.alert]));
  assert.deepEqual(persisted, before.chars.map(() => [100, 100, 0]));
  assert.deepEqual(errors, []);
  await context.close();
});

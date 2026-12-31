'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

test('隐藏页面不重建，但切过去时显示最新内容', async () => {
  const { context, page, errors } = await newPage(browser);
  await skipOpening(page);
  const r = await page.evaluate(() => {
    const t = window.__test, s = t.st(), $ = id => document.getElementById(id), out = {};
    s.activeTab = 'network'; t.renderUI();
    s.activeTab = 'scene'; t.renderUI();
    const dossierBefore = $('charDossierList').innerHTML;
    // 在老宅页改动数据：信任、新记录、新日志
    s.characters[0].trust = 91;
    s.records.push({ id: 'rx', type: 'debt', holderId: 'lin', targetId: 'player', night: 1, summary: '测试用的跨晚记录', resolved: false });
    t.renderUI();
    out.hiddenUntouched = $('charDossierList').innerHTML === dossierBefore;
    s.activeTab = 'network'; t.renderUI();
    out.networkFresh = $('charDossierList').textContent.includes('91');
    s.activeTab = 'archive'; t.renderUI();
    out.archiveFresh = $('recordsList').textContent.includes('测试用的跨晚记录');
    return out;
  });
  assert.deepEqual(r, { hiddenUntouched: true, networkFresh: true, archiveFresh: true });
  assert.deepEqual(errors, []);
  await context.close();
});

test('不在档案页时，可结案的提示仍会亮起', async () => {
  const { context, page, errors } = await newPage(browser);
  await skipOpening(page);
  const lit = await page.evaluate(() => {
    const t = window.__test, s = t.st();
    s.activeTab = 'scene'; s.caseResults = {};
    s.discoveredClues = [t.ROOM_CLUES.living.id, t.ROOM_CLUES.study.id];
    t.renderUI();
    return document.querySelector('[data-tab="archive"]').classList.contains('new');
  });
  assert.equal(lit, true);
  assert.deepEqual(errors, []);
  await context.close();
});

test('内容不变时不重写，变化时立即更新', async () => {
  const { context, page, errors } = await newPage(browser);
  await skipOpening(page);
  const r = await page.evaluate(() => {
    const t = window.__test, el = document.createElement('div'); let writes = 0;
    const desc = Object.getOwnPropertyDescriptor(Element.prototype, 'innerHTML');
    Object.defineProperty(el, 'innerHTML', { set(v) { writes++; desc.set.call(this, v); }, get() { return desc.get.call(this); } });
    t.setHTML(el, '<b>a</b>'); t.setHTML(el, '<b>a</b>'); t.setHTML(el, '<b>b</b>');
    return { writes, text: el.textContent };
  });
  assert.deepEqual(r, { writes: 2, text: 'b' });
  assert.deepEqual(errors, []);
  await context.close();
});

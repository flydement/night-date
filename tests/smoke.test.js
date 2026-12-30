'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

// 确定性的伪随机，失败时可重现
function rng(seed) { let x = seed >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }

for (const seed of [1, 7, 42]) {
  test('整局冒烟：随机走完 7 天，不报错且能到达结局（种子 ' + seed + '）', async () => {
    const { context, page, errors } = await newPage(browser);
    await skipOpening(page);
    const result = await page.evaluate(async (seed) => {
      let x = seed >>> 0; const rand = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
      const t = window.__test, s = t.st(), pick = arr => arr[Math.floor(rand() * arr.length)];
      const sleep = ms => new Promise(r => setTimeout(r, ms));
      const dismiss = () => {
        // 处理所有过场：随机点一个选项，没有选项就点继续
        for (let guard = 0; guard < 12; guard++) {
          const m = document.getElementById('moment');
          if (m.classList.contains('hidden')) return;
          const opts = [...document.querySelectorAll('#momentChoices button')];
          if (opts.length) pick(opts).click();
          else { const more = document.getElementById('btnMomentMore'), close = document.getElementById('btnMomentClose'); (more && !more.classList.contains('hidden') && rand() < 0.3 ? more : close).click(); }
        }
        document.getElementById('moment').classList.add('hidden');
      };
      const rooms = ['living', 'kitchen', 'study', 'garden', 'pool', 'bar', 'music', 'gaming', 'gym', 'rooftop', 'balcony', 'basement'];
      let phases = 0, actions = 0, chances = 0;
      while (!s.dawnEnded && phases < 16) {
        dismiss();
        for (let i = 0; i < 6; i++) {
          if (s.negotiation || s.share || s.orders) { s.negotiation = s.share = s.orders = null; }
          const z = pick(rooms);
          try { t.movePlayerTo(z); } catch (e) { return { error: 'move:' + e.message }; }
          dismiss(); actions++;
          if (t.liveChance()) { document.getElementById('chanceBar').click(); chances++; dismiss(); }
          const here = s.characters.filter(c => c.zone === s.player.zone);
          if (here.length) { t.openActionSheet(pick(here).id); document.getElementById('sheetAction').classList.add('hidden'); }
          t.renderUI();
        }
        document.getElementById('sheetAction').classList.add('hidden');
        s.negotiation = s.share = s.orders = null;
        t.openNightReport();
        const evt = [...document.querySelectorAll('#reportEventChoices button')];
        if (!evt.length) return { error: 'no event choices at phase ' + phases };
        pick(evt).click();
        await sleep(30);
        dismiss();
        phases++;
      }
      return { dawnEnded: s.dawnEnded, night: s.night, phase: s.phase, phases, actions, chances, chars: s.characters.length, logs: s.logs.length };
    }, seed);
    assert.equal(result.error, undefined, JSON.stringify(result));
    assert.equal(result.dawnEnded, true, JSON.stringify(result));
    assert.equal(result.night, 7);
    assert.equal(result.chars, 8);
    assert.deepEqual(errors, []);
    // 存档能读回，且仍是可玩状态
    await page.reload();
    await page.waitForTimeout(500);
    assert.match(await page.textContent('h1'), /.+/);
    await context.close();
  });
}

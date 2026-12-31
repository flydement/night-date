'use strict';
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup } = require('./helpers');

test('再来一次完成后另计，普通重复仍受时段限制，中途停止保留第一轮', async () => {
  const browser = await launch();
  try {
    const { page, errors } = await newPage(browser);
    await skipOpening(page);
    const counts = await page.evaluate(() => {
      const t = window.__test, s = t.st(), c = s.characters[0];
      s.minutes = 0;
      s.characters.forEach(o => { o.zone = o === c ? 'study' : 'garden'; });
      s.player.zone = 'study';
      const result = [];
      function start() {
        return s.negotiation = { targetId: c.id, step: 4, held: true, tempted: true,
          act: 'kiss', actMood: 'like', conditions: [], violated: [] };
      }
      function record() { result.push(t.bondOf(c.id).n); }
      for (const stopped of [false, true]) {
        const n = start();
        t.afterMove(n, c, 'again');
        record();
        Object.assign(n, { step: 4, act: 'kiss', actMood: 'like', stopped });
        t.playNegMove('finish_warm');
        record();
        start();
        t.playNegMove('finish_cold');
        record();
        s.night++;
      }
      return result;
    });
    assert.deepEqual(counts, [1, 2, 2, 3, 3, 3]);
    assert.deepEqual(errors, []);
  } finally { await browser.close(); cleanup(); }
});

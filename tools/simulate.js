#!/usr/bin/env node
// 平衡模拟：用几种固定玩法各自从第一晚玩到结局，输出关系数值、结局分布、走动频率与图鉴完成度。
// 只用于调参，不是测试；结果受随机数种子影响，换种子跑几次再下结论。
// 用法：PLAYWRIGHT_MODULE=... CHROMIUM_PATH=... node tools/simulate.js [种子数=4]
'use strict';
const { launch, newPage, skipOpening, cleanup } = require('../tests/helpers');

const STRATEGIES = {
  // 只闲逛：随机换房，处理遇到的过场，不主动做事
  wander: '闲逛',
  // 陪伴：找人陪她、聊私密话题、听心事、送礼、处理房间机会
  companion: '陪伴',
  // 委托：每个时段接一项委托并尽量完成，其余时间闲逛
  quester: '委托',
  // 亲近：在陪伴之外，信任够时在私密房间里谈话，只选她合意的克制动作（吻、抱、牵手、依偎），走完整个流程
  close: '陪伴 + 双方情愿的亲近'
};

async function play(page, strategy, seed) {
  return page.evaluate(async ([strategy, seed]) => {
    let x = seed >>> 0;
    const rand = () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; };
    Math.random = rand; // 让游戏内的随机也可重现
    const t = window.__test, s = t.st(), pick = a => a[Math.floor(rand() * a.length)];
    const moment = () => document.getElementById('moment');
    const dismiss = () => {
      for (let g = 0; g < 12 && !moment().classList.contains('hidden'); g++) {
        const opts = [...document.querySelectorAll('#momentChoices button')];
        if (opts.length) pick(opts).click(); else document.getElementById('btnMomentClose').click();
      }
      moment().classList.add('hidden');
      document.getElementById('sheetAction').classList.add('hidden');
    };
    const rooms = ['living', 'kitchen', 'study', 'garden', 'pool', 'bar', 'music', 'gaming', 'gym', 'rooftop', 'balcony', 'basement'];
    const moves = {}, phasesSeen = {};
    let lastZones = s.characters.map(c => c.id + ':' + c.zone);
    const countMoves = () => {
      moment().classList.add('hidden'); t.stepNpcPatrol(0);
      const now = s.characters.map(c => c.id + ':' + c.zone);
      now.forEach(k => { if (!lastZones.includes(k)) { const id = k.split(':')[0]; moves[id] = (moves[id] || 0) + 1; } });
      lastZones = now;
    };
    const wait = ms => new Promise(r => setTimeout(r, ms));
    let phases = 0, gifts = 0, talks = 0, stories = 0, chances = 0, intimacies = 0;
    while (!s.dawnEnded && phases < 16) {
      dismiss();
      let guard = 0;
      while (s.minutes < 350 && guard++ < 40) {
        s.negotiation = s.share = s.orders = null;
        if (strategy === 'quester' && !s.quest) {
          const q = t.questOptions()[0]; if (q) s.quest = q;
        }
        const target = strategy === 'quester' && s.quest && !s.quest.done ? (s.quest.kind === 'visit' ? t.st().characters.find(c => c.id === s.quest.charId).zone : s.quest.zone || pick(rooms)) : null;
        const here0 = s.characters.filter(c => c.zone === s.player.zone && !c.restrained);
        const goTo = target || ((strategy === 'companion' || strategy === 'close') && here0.length ? s.player.zone : pick(rooms));
        if (strategy === 'close' && here0.length === 1 && here0[0].trust >= 60 && here0[0].bondKey !== t.phaseIndex()) {
          const c = here0[0], before = c.intimacyCount;
          t.startNegotiation(c.id, [], false, false);
          const n = s.negotiation;
          if (n) {
            for (const m of ['soothe', 'whisper', 'window_breeze', 'touch_hair']) { if (n.compliance >= 70) break; t.playNegMove(m); }
            for (let k = 0; k < 2 && n.step < 2; k++) t.playNegMove('advance');
            if (n.step === 2) {
              const soft = ['kiss', 'hold', 'hands', 'lean'].filter(a => t.MORE_PREF[c.id].like.includes(a));
              if (soft.length) t.playNegMove('act:' + soft[0]);
              for (let k = 0; k < 3 && n.tension < 70; k++) t.playNegMove('linger');
              if (n.act) t.playNegMove('advance');
            }
            if (s.negotiation) { t.playNegMove(n.act && n.step >= 3 ? 'finish_warm' : 'stop'); if (s.negotiation && s.negotiation.step < 4) t.playNegMove('advance'); }
            if (s.negotiation) { t.playNegMove('finish_warm'); }
            s.negotiation = null;
            if (c.intimacyCount > before) intimacies++;
          }
          dismiss();
        }
        if (goTo !== s.player.zone) { t.movePlayerTo(goTo); dismiss(); }
        await wait(0); countMoves();
        if (t.liveChance() && strategy !== 'wander') { document.getElementById('chanceBar').click(); chances++; dismiss(); }
        const here = s.characters.filter(c => c.zone === s.player.zone && !c.restrained);
        if ((strategy === 'companion' || strategy === 'close') && here.length) {
          const c = pick(here);
          const before = s.minutes;
          if (t.storyReady(c) && here.length === 1) { t.openStory(c.id); const b = document.querySelector('#momentChoices button'); if (b) { b.click(); stories++; } dismiss(); }
          else if (t.privateTalkOffer(c) && t.privateTalkOffer(c).ok) { t.openPrivateTalk(c.id); const b = document.querySelector('#momentChoices button'); if (b) { b.click(); talks++; } dismiss(); }
          else if (t.canGift(c) && Object.keys(t.GIFT_ITEMS).some(k => s.items[k] > 0)) { t.giveGift(c.id, Object.keys(t.GIFT_ITEMS).find(k => s.items[k] > 0)); gifts++; }
          else if (t.canWarm(c)) t.warmUp(c.id);
          dismiss();
          if (s.minutes === before) t.advanceMinutes(10);
        }
        if (strategy === 'quester' && s.quest && !s.quest.done) {
          const q = s.quest, c = t.st().characters.find(x => x.id === q.charId);
          if (q.kind === 'coffee') { if (s.player.zone === 'kitchen') s.items.coffee = Math.max(1, s.items.coffee); if (c.zone === s.player.zone && s.items.coffee) { s.items.coffee--; t.checkQuest('coffee', c.id); } }
          if (q.kind === 'visit' && c.zone === s.player.zone) t.checkQuest('visit', c.id);
          if (q.kind === 'lock' && t.ROOMS[s.player.zone].lockable) { s.lockedRooms[s.player.zone] = true; t.checkQuest('lock'); }
          if (q.kind === 'clue' && s.player.zone === q.zone) t.checkQuest('clue', q.zone);
          t.advanceMinutes(5);
        }
        await wait(0); countMoves();
      }
      phasesSeen[t.phaseIndex()] = true;
      s.negotiation = s.share = s.orders = null;
      t.openNightReport();
      const evt = [...document.querySelectorAll('#reportEventChoices button')];
      if (!evt.length) return { error: 'no event' };
      pick(evt).click();
      await wait(0);
      dismiss(); phases++;
    }
    const prog = t.codexProgress().map(([n, v, total]) => n + ' ' + v + '/' + total);
    return {
      phases, gifts, talks, stories, chances, intimacies,
      guests: s.characters.map(c => ({ id: c.id, name: c.name, trust: c.trust, dep: c.dependency, alert: c.alert, fate: t.fateOf(c), moves: moves[c.id] || 0 })),
      codex: prog
    };
  }, [strategy, seed]);
}

(async () => {
  const seeds = Number(process.argv[2]) || 4;
  const browser = await launch();
  const all = {};
  for (const key of Object.keys(STRATEGIES)) {
    all[key] = [];
    for (let seed = 1; seed <= seeds; seed++) {
      const { context, page, errors } = await newPage(browser);
      await skipOpening(page);
      await page.evaluate(() => { localStorage.removeItem('night_date_album_v1'); localStorage.removeItem('night_date_endings_v1'); });
      const r = await play(page, key, seed * 7919);
      r.errors = errors;
      all[key].push(r);
      await context.close();
    }
  }
  await browser.close();
  cleanup();
  for (const [key, runs] of Object.entries(all)) {
    console.log('\n## ' + STRATEGIES[key] + '（' + runs.length + ' 局）');
    const errs = runs.flatMap(r => r.errors || []);
    if (errs.length) console.log('报错：' + errs.slice(0, 3).join(' | '));
    const ids = runs[0].guests.map(g => g.id);
    console.log('人物      信任  依赖  警觉  走动/时段  结局');
    for (const id of ids) {
      const rows = runs.map(r => r.guests.find(g => g.id === id));
      const avg = k => Math.round(rows.reduce((a, g) => a + g[k], 0) / rows.length);
      const fates = {};
      rows.forEach(g => { fates[g.fate] = (fates[g.fate] || 0) + 1; });
      const perPhase = (rows.reduce((a, g) => a + g.moves, 0) / rows.length / runs[0].phases).toFixed(1);
      console.log((rows[0].name + '　　').slice(0, 4) + '  ' + String(avg('trust')).padStart(4) + '  ' + String(avg('dep')).padStart(4) + '  ' + String(avg('alert')).padStart(4) + '  ' + perPhase.padStart(8) + '   ' + Object.entries(fates).map(([k, v]) => k + '×' + v).join(' '));
    }
    const m = k => (runs.reduce((a, r) => a + r[k], 0) / runs.length).toFixed(1);
    console.log('平均每局：亲近 ' + m('intimacies') + '，私密话题 ' + m('talks') + '，心事 ' + m('stories') + '，送礼 ' + m('gifts') + '，房间机会 ' + m('chances'));
    console.log('图鉴（第 1 局）：' + runs[0].codex.join('，'));
  }
})().catch(e => { console.error(e); process.exit(1); });

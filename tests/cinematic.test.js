'use strict';
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const { launch, newPage, skipOpening, cleanup, serve } = require('./helpers');
let browser;
before(async () => { browser = await launch(); });
after(async () => { if (browser) await browser.close(); cleanup(); });

for (const [width, height] of [[320,568],[390,844],[844,390],[1280,900]]) {
  test('电影过场 · ' + width + '×' + height + ' · 琴房选择与结算可操作', async () => {
    const { context, page, errors } = await newPage(browser, { url: await serve(), viewport: { width, height }, screen: { width, height } });
    await skipOpening(page);
    if (width === 320) await page.evaluate(() => window.__test.applyTextSize('xl'));
    await page.evaluate(() => {
      const t = window.__test, s = t.st();
      s.night = 2; s.phase = 'night'; s.minutes = 0; t.arriveGuests();
      s.arrival = null; s.arrivalQueue = [];
      s.characters.forEach(c => { c.zone = c.id === 'jiang' ? 'music' : 'garden'; c.restrained = false; c.following = false; });
      s.player.zone = 'music'; s.chance = { zone: 'music', charId: 'jiang', key: t.phaseIndex() };
      t.renderUI();
    });
    await page.click('#chanceBar');
    await page.locator('.cinema-portrait img').evaluate(img => img.decode());
    await page.locator('.cinema-bg').evaluate(img => img.decode());
    const visual = await page.evaluate(() => {
      const t = window.__test, art = document.getElementById('momentArt'), panel = document.getElementById('moment'), inner = art.nextElementSibling;
      const a = art.getBoundingClientRect(), p = panel.getBoundingClientRect();
      return { active: panel.classList.contains('cinema-moment'), title: document.getElementById('momentTitle').textContent, count: document.getElementById('momentChoices').children.length,
        location: art.querySelector('.cinema-location').textContent, overflow: inner.scrollWidth > inner.clientWidth + 1,
        artH:a.height, panel: p.bottom <= innerHeight + 1, time:t.st().minutes, img: art.querySelector('.cinema-bg').naturalWidth };
    });
    assert.equal(visual.active,true);
    assert.match(visual.title,/琴盖/);
    assert.match(visual.location,/琴房/);
    assert.equal(visual.count,3);
    assert.ok(visual.artH >= 130);
    assert.ok(visual.panel);
    assert.equal(visual.overflow,false);
    assert.equal(visual.time,0);
    assert.ok(visual.img>0);
    await page.getByRole('button',{name:/放轻一点，陪着她/}).click();
    const state = await page.evaluate(() => {
      const t=window.__test,s=t.st();
      return { minutes:s.minutes, cleared:s.chance===null, active:document.getElementById('moment').classList.contains('cinema-moment'), count:document.getElementById('momentChoices').children.length };
    });
    assert.deepEqual(state,{minutes:10,cleared:true,active:true,count:1});
    await page.getByRole('button',{name:/收下这一刻/}).click();
    assert.ok(await page.locator('#moment').evaluate(e=>e.classList.contains('hidden')));
    assert.deepEqual(errors,[]);
    await context.close();
  });
}

test('电影过场省电/减少动态效果与原版提示图切换', async () => {
  const {context,page,errors}=await newPage(browser,{url:await serve(),reducedMotion:'reduce'});
  await skipOpening(page);
  const r=await page.evaluate(()=>{
    const t=window.__test;
    t.showMoment(t.cinematicArt('study',['lin','shen'],'她们之间'),'测试','普通叙事',null,true);
    const motion=getComputedStyle(document.querySelector('.cinema-bg')).animationName;
    const portraits=document.querySelectorAll('.cinema-portrait').length;
    t.showMoment(t.artDoor(),'原版提示图','测试',null,true);
    const original=!document.getElementById('moment').classList.contains('cinema-moment') && !!document.querySelector('#momentArt svg');
    return {motion,portraits,original};
  });
  assert.deepEqual(r,{motion:'none',portraits:2,original:true});
  await page.emulateMedia({reducedMotion:'no-preference'});
  const low=await page.evaluate(()=>{
    const t=window.__test; t.st().powerMode=true; t.renderUI();
    t.showMoment(t.cinematicArt('study',['lin'],'她的小线'),'测试','测试',null,true);
    return { mode:document.body.classList.contains('low-power'), motion:getComputedStyle(document.querySelector('.cinema-bg')).animationName };
  });
  assert.deepEqual(low,{mode:true,motion:'none'});
  assert.deepEqual(errors,[]);
  await context.close();
});

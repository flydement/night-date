'use strict';
const { test,before,after }=require('node:test');
const assert=require('node:assert/strict');
const {launch,newPage,skipOpening,cleanup,serve}=require('./helpers');
let browser;
before(async()=>{browser=await launch();});
after(async()=>{await browser.close();cleanup();});
for(const [width,height] of [[320,568],[390,844],[844,390],[1280,900]]){
  test('真实人物交流界面 '+width+'×'+height,async()=>{
    const {context,page,errors}=await newPage(browser,{url:await serve(),viewport:{width,height},screen:{width,height}});
    await skipOpening(page);
    const init=await page.evaluate(()=>{
      const t=window.__test,s=t.st();s.player.zone='study';s.minutes=0;
      s.characters.forEach(c=>{c.zone=c.id==='lin'?'study':'garden';c.restrained=false;});
      const c=t.getChar('lin');c.trust=75;c.alert=12;
      t.startNegotiation('lin',[],false,false);
      return { step:s.negotiation.step, minutes:s.minutes, dialogue:s.negotiation.dialogue };
    });
    await page.locator('#interactionCast img').evaluate(img=>img.decode());
    const visual=await page.evaluate(()=>{
      const t=window.__test,s=t.st(),box=document.getElementById('interactionCast'),pic=box.querySelector('img'),stage=document.getElementById('cinematicStageBox');
      const same=pic===box.querySelector('img'); t.renderUI();
      return {active:stage.classList.contains('portrait-scene'),shot:box.dataset.shot,key:box.dataset.key,loaded:pic.naturalWidth>0,same:same&&pic===box.querySelector('img'),
        background:document.getElementById('sceneBgImg').getAttribute('src')===t.ASSETS.scenes.study,
        art:document.getElementById('heroArt').innerHTML,buttons:document.querySelectorAll('#negChoicesStack button').length,
        minutes:s.minutes,overflow:document.documentElement.scrollWidth>innerWidth+1};
    });
    assert.equal(init.step,0);
    assert.equal(visual.active,true);
    assert.equal(visual.shot,'dialogue');
    assert.match(visual.key,/lin/);
    assert.equal(visual.loaded,true);assert.equal(visual.same,true);
    assert.equal(visual.background,true);
    assert.equal(visual.art,'');
    assert.ok(visual.buttons>0);
    assert.equal(visual.minutes,init.minutes);
    assert.equal(visual.overflow,false);
    // 测试展示分镜，不执行私密行为。
    const fade=await page.evaluate(()=>{
      const t=window.__test,s=t.st(),n=s.negotiation;
      n.step=2;t.renderUI();
      const box=document.getElementById('interactionCast'),stage=document.getElementById('cinematicStageBox');
      const out={shot:box.dataset.shot,fade:stage.classList.contains('portrait-fade'),imgs:box.querySelectorAll('img').length,art:document.getElementById('heroArt').innerHTML,minutes:s.minutes};
      n.step=0;t.renderUI();return out;
    });
    assert.deepEqual(fade,{shot:'fade',fade:true,imgs:0,art:'',minutes:init.minutes});
    await page.reload();
    assert.equal(await page.locator('#interactionCast').evaluate(e=>e.dataset.shot),'dialogue');
    assert.deepEqual(errors,[]);
    await context.close();
  });
}
test('双人肖像、减少动态效果，以及退出后清理显示',async()=>{
  const {context,page,errors}=await newPage(browser,{url:await serve(),reducedMotion:'reduce'});
  await skipOpening(page);
  const r=await page.evaluate(()=>{
    const t=window.__test,s=t.st(),room=t.ROOMS.living;
    // 直接测试纯展示函数，不改变游戏的关系或同意逻辑。
    t.renderInteractionCast(room,null,{a:'lin',b:'shen',stage:'ask'},null);
    const box=document.getElementById('interactionCast'),mode=box.dataset.shot,photos=box.querySelectorAll('img').length;
    const reduced=getComputedStyle(box.querySelector('img')).animationName;
    t.renderInteractionCast(room,null,{a:'lin',b:'shen',stage:'during'},null);
    const fade=box.dataset.shot,fadeImgs=box.querySelectorAll('img').length;
    t.renderInteractionCast(room,null,{a:'lin',b:'shen',stage:'after'},null);
    const outro=box.dataset.shot,outroImgs=box.querySelectorAll('img').length;
    t.renderInteractionCast(room,null,null,null);
    return {mode,photos,reduced,fade,fadeImgs,outro,outroImgs,cleared:box.classList.contains('hidden')&&!box.children.length&&!box.dataset.shot};
  });
  assert.deepEqual(r,{mode:'dialogue',photos:2,reduced:'none',fade:'fade',fadeImgs:0,outro:'outro',outroImgs:2,cleared:true});
  assert.deepEqual(errors,[]);
  await context.close();
});

test('花园结算：大幅肖像与持续光影，淡出镜头不显示头像',async()=>{
  const {context,page,errors}=await newPage(browser,{url:await serve(),viewport:{width:390,height:844},screen:{width:390,height:844}});
  await skipOpening(page);
  const start=await page.evaluate(()=>{
    const t=window.__test,s=t.st(); s.player.zone='garden';s.phase='night';s.minutes=0;
    s.characters.forEach(c=>{c.zone=c.id==='shen'?'garden':'study';c.restrained=false;});
    const c=t.getChar('shen');c.trust=75;c.alert=12;
    t.startNegotiation('shen',[],false,false);
    const n=s.negotiation;n.step=2;
    const before=JSON.stringify(s);t.renderUI();
    const box=document.getElementById('interactionCast'),stage=document.getElementById('cinematicStageBox');
    const fade={shot:box.dataset.shot,imgs:box.querySelectorAll('img').length,lights:box.querySelectorAll('.interaction-atmosphere i').length,
      animation:getComputedStyle(document.getElementById('sceneBgImg')).animationName,unchanged:JSON.stringify(s)===before};
    n.step=3;t.renderUI();
    return fade;
  });
  assert.deepEqual(start,{shot:'fade',imgs:0,lights:2,animation:'interaction-drift',unchanged:true});
  await page.locator('#interactionCast img').evaluate(img=>img.decode());
  const info=await page.evaluate(()=>{
    const box=document.getElementById('interactionCast'),stage=document.getElementById('cinematicStageBox'),person=box.querySelector('.interaction-person'),img=person.querySelector('img');
    const rect=person.getBoundingClientRect(),frame=stage.getBoundingClientRect();
    return {shot:box.dataset.shot,classes:stage.className,large:rect.width>frame.width*.65&&rect.height>frame.height*.7,animation:getComputedStyle(img).animationName,
      animationLight:getComputedStyle(box.querySelector('.interaction-atmosphere i')).animationName,
      key:box.dataset.key,transform:getComputedStyle(document.getElementById('sceneBgImg')).transform,
      loaded:img.naturalWidth>0,
      background:document.getElementById('sceneBgImg').getAttribute('src')===window.__test.ASSETS.scenes.garden,
      overflow:document.documentElement.scrollWidth>innerWidth+1};
  });
  assert.equal(info.shot,'outro');assert.match(info.classes,/portrait-outro/);assert.ok(info.large);
  assert.equal(info.animation,'interaction-portrait-drift');assert.equal(info.animationLight,'interaction-glow');
  assert.ok(info.loaded);assert.ok(info.background);assert.equal(info.overflow,false);
  await page.waitForTimeout(420);
  const motion=await page.evaluate(()=>{
    window.__test.renderUI();
    return {key:document.getElementById('interactionCast').dataset.key,transform:getComputedStyle(document.getElementById('sceneBgImg')).transform};
  });
  assert.equal(info.key,motion.key);assert.notEqual(info.transform,motion.transform);
  await page.emulateMedia({reducedMotion:'reduce'});
  assert.equal(await page.locator('#sceneBgImg').evaluate(e=>getComputedStyle(e).animationName),'none');
  assert.equal(await page.locator('#interactionCast img').evaluate(e=>getComputedStyle(e).animationName),'none');
  assert.deepEqual(errors,[]);
  await context.close();
});

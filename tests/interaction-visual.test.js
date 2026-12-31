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
    assert.deepEqual(fade,{shot:'fade',fade:true,imgs:1,art:'',minutes:init.minutes});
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
    const fade=box.dataset.shot;
    t.renderInteractionCast(room,null,null,null);
    return {mode,photos,reduced,fade,cleared:box.classList.contains('hidden')&&!box.children.length};
  });
  assert.deepEqual(r,{mode:'dialogue',photos:2,reduced:'none',fade:'fade',cleared:true});
  assert.deepEqual(errors,[]);
  await context.close();
});

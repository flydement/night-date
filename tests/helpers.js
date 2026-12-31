'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || 'playwright');

const root = path.join(__dirname, '..');
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'night-date-test-'));
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const marker = '    })();\n  </script>';
if (!source.includes(marker)) throw new Error('无法在 index.html 中注入测试接口');
const testFile = path.join(tmpDir, 'index.html');
fs.writeFileSync(testFile, source.replace(marker, `      window.__test = {
        st: () => state,
        GUESTS, ARRIVAL, CASES, ENDINGS, TOGETHER, ROOM_HOTSPOTS,
        saveState, keepBackup, renderUI, openActionSheet, openSheet, closeSheet,
        arriveGuests, startArrival, deferArrival, skipArrival, skipOpening,
        gainTrust, gainDep, tradeLeverage, handoverLeverage, leakLeverage,
        envyCoax, raiseEnvy, settleEnvy, fateOf, showFate, computeRouteEval,
        storyReady, storyOf, phaseIndex, openNightReport, confirmNightNext,
        doTogether, questOptions, questNeed, checkQuest, eventChoiceText,
        bindHoldButton, advanceMinutes,
        ROOM_CHANCES, CHAR_STYLE, ROOM_FX, CHAPTERS, rollRoomChance, liveChance, openChance, chooseChance, chooseChanceSolo, startChapter, plotEpilogue, movePlayerTo, ROOMS,
        DUO_SCENES, chooseDuo, pickDuo, duoScene, pairScore, pairKey,
        PERSONAL_SCENES, pickPersonal, choosePersonal, CHAPTER_RECALL, HAUNTS,
        GIFT_ITEMS, GIFT_PREF, GIFT_LINE, giveGift, canGift, giftKind, giftHint,
        MORE_ACTS, PACES, TOYS, MORE_PREF, PACE_PREF, TOY_PREF, SOFT_PREF, SOFT_REACT, moreReact, resolveAsk, prefKind, actLabel, startNegotiation, softFit, softShift, applySceneBias,
        renderCodex, codexProgress, loadAlbum, markAlbum, seenFates, markFate, NIGHT_EVENTS,
        TIPS, GUIDE, renderGuide, markTip, setHTML, ROOM_CLUES,
        warmUp, canWarm, openPrivateTalk, privateTalkOffer, openStory, stepNpcPatrol, playNegMove, willing, MORE_PREF,
        PERSONAL_SCENES_2, personalStage, choosePersonal2, giftMemory, normalizeState, validShape
      };
${marker}`));

const launchOptions = { args: ['--disable-crash-reporter', '--disable-crashpad'] };
if (process.env.CHROMIUM_PATH) launchOptions.executablePath = process.env.CHROMIUM_PATH;

async function launch() {
  return chromium.launch(launchOptions);
}

async function newPage(browser, options = {}) {
  const context = await browser.newContext({ ...devices['iPhone 13'], ...options });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(() => localStorage.setItem('night_date_mvp_age_ok_v1', '1'));
  await page.goto('file://' + testFile);
  await page.waitForTimeout(500);
  return { context, page, errors };
}

async function skipOpening(page) {
  await page.evaluate(() => {
    const b = [...document.querySelectorAll('#momentChoices button')].find(x => x.textContent.includes('跳过'));
    if (b) b.click();
  });
  await page.waitForTimeout(150);
}

function cleanup() {
  fs.rmSync(tmpDir, { recursive: true, force: true });
}

module.exports = { launch, newPage, skipOpening, cleanup, testFile };

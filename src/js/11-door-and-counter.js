      // ===== 门外的脚步：亲近到一半，有人停在门口 =====
      const SCARE_SECONDS = 9;
      function held(c) { return !!(c.restrained && c.coerced); }
      function willing(n) { return !held(getChar(n.targetId)) && !n.forced && !n.crossed && !n.stopped; }
      function hasWatcher() { return state.characters.some(c => c.standing === 'watch' && !c.restrained && !inTalk(c.id)); }
      function scareMaxSec() { return SCARE_SECONDS + (hasWatcher() ? 3 : 0); }
      function maybeScare() {
        const n = state.negotiation;
        if (!n || !willing(n) || n.scare || n.witnesses.length || state.patrolPaused || (n.scares || 0) >= 2) return;
        if (Math.random() * 100 >= Math.min(65, 15 + computeExposure(state.player.zone) * 0.6)) return;
        const pool = state.characters.filter(c => c.zone !== state.player.zone && !excusedFromTalk(c.id) && !c.restrained && !c.following && c.standing !== 'stay' && c.standing !== 'avoid');
        if (!pool.length) return;
        const feared = n.conditions.includes('hide') && pool.find(c => c.id === CHAR_TERMS[n.targetId].hideFrom);
        const who = feared && Math.random() < 0.5 ? feared : pool[Math.floor(Math.random() * pool.length)];
        n.scare = { who: who.id, left: scareMaxSec(), max: scareMaxSec() }; n.scares = (n.scares || 0) + 1;
        playTone('step'); vibrate([30, 90, 30]);
      }
      function scareRisk(kind) {
        const n = state.negotiation;
        const base = { hold: 12, close: 28, ignore: 52, freeze: 45 }[kind];
        return Math.round(Math.max(5, Math.min(92, base + n.noise * 0.4 - (state.lockedRooms[state.player.zone] ? 18 : 0) - (hasWatcher() ? 15 : 0))));
      }
      function resolveScare(kind) {
        const n = state.negotiation;
        if (!n || !n.scare) return;
        const char = getChar(n.targetId), who = getChar(n.scare.who), caught = Math.random() * 100 < scareRisk(kind);
        n.scare = null;
        if (caught) {
          const locked = state.lockedRooms[state.player.zone];
          if (locked) state.lockedRooms[state.player.zone] = false;
          who.zone = state.player.zone;
          const pos = roomCenter(who.zone, state.characters.indexOf(who) + 1);
          who.tx = pos.nx; who.ty = pos.ny; who.patrolCd = 8;
          n.expr = '猛地退开半步，来不及整理衣领';
          n.dialogue = (locked ? '锁舌没有卡到底，门开了。' : '门开了。') + who.name + '站在光里，把一切都看在眼里。';
          witnessNegotiation(who); vibrate([60, 40, 90]);
        } else {
          if (kind === 'hold' || kind === 'freeze') { gainTrust(char, 4); n.tension = Math.min(100, n.tension + 10); }
          else if (kind === 'close') { gainDep(char, 10); n.tension = Math.min(100, n.tension + 20); n.compliance = Math.min(98, n.compliance + 8); }
          else { gainDep(char, 16); n.tension = Math.min(100, n.tension + 32); n.compliance = Math.min(98, n.compliance + 8); }
          n.expr = '侧耳听着脚步声远去，忽然无声地笑了';
          n.dialogue = kind === 'close' ? HEAT[char.id].close + '\n脚步声远了。她没有松手。'
            : kind === 'ignore' ? '谁都没有停。门把转了半圈，又转了回去。她咬住你的肩，把声音咽了下去。'
            : '你们一动不动，听着' + who.name + '的脚步声慢慢远去。她这才呼出那口气，落在你颈边，烫得惊人。';
          addLog(who.name + '在门外停了片刻，走开了。', 'info'); playTone('ok');
          checkEvolution(char);
        }
        saveState(); renderUI();
      }
      function tickScare(dt) {
        const sc = state.negotiation && state.negotiation.scare;
        if (!sc || document.hidden || state.calmMode || anyLayer()) return;
        const before = Math.floor(sc.left);
        sc.left -= dt;
        const bar = document.getElementById('scareBar');
        if (bar) bar.style.transform = 'scaleX(' + Math.max(0, sc.left / (sc.max || SCARE_SECONDS)) + ')';
        if (Math.floor(sc.left) < before) { playTone('beat'); vibrate(18); }
        if (sc.left <= 0) resolveScare('freeze');
      }

      // ===== 反将：看见你们的人，会拿这件事来找你 =====
      function raiseThreat() {
        const old = state.threat;
        if (old) { state.threat = null; const rec = state.records.find(x => x.id === old.recId); if (rec && !rec.resolved) spillThreat(old, rec); }
        if (state.phase !== 'night') return;
        const pool = state.records.filter(x => x.type === 'leverage' && !x.resolved && x.holderId !== 'player' && x.summary.includes('因目击掌握了') && !getChar(x.holderId).restrained);
        if (!pool.length || Math.random() >= 0.6) return;
        const rec = pool[Math.floor(Math.random() * pool.length)];
        state.threat = { id: rec.holderId, about: rec.targetId, recId: rec.id };
        pushIncomingDm(rec.holderId, '那晚你和' + getChar(rec.targetId).name + '，我看得很清楚。想让我忘掉，今晚就空一个小时出来，只陪我。天亮之前给我答复。');
        addLog('【反将】' + getChar(rec.holderId).name + '拿着你和' + getChar(rec.targetId).name + '的事，向你提了条件。', 'danger');
      }
      function spillThreat(th, rec) {
        rec.resolved = true;
        bump(th.about, { trust: -12, alert: 18 });
        everyone({ alert: 4 }, th.about);
        pushIncomingDm(th.about, '现在所有人都知道了。你本来可以拦住她的。');
        addLog('【反将】' + getChar(th.id).name + '把你和' + getChar(th.about).name + '的事说了出去。', 'danger');
        playTone('danger');
      }
      function answerThreat(kind) {
        const th = state.threat, rec = th && state.records.find(x => x.id === th.recId);
        if (!rec) { state.threat = null; renderUI(); return; }
        const who = getChar(th.id);
        if (kind === 'yield') {
          if (!advanceMinutes(60)) return;
          rec.resolved = true; bump(th.id, { trust: 8, dep: 10, alert: -6 });
          pushIncomingDm(th.id, '一个小时，一分钟都没少。……其实到后来，我已经忘了是在要挟你。');
          addLog('【反将】你把一个小时给了' + who.name + '，她替你保守了秘密。', 'warn');
        } else if (kind === 'counter') {
          const mine = getPlayerLeverages(th.id)[0];
          if (!mine) return;
          mine.resolved = true; rec.resolved = true; bump(th.id, { trust: -8, alert: 12 });
          pushIncomingDm(th.id, '……你手里也有。好，这一局算平手。下次别让我先看见。');
          addLog('【反将】你亮出' + who.name + '的把柄，两件事就此抵消。', 'warn');
        } else spillThreat(th, rec);
        state.threat = null; state.dmThreads[th.id].unread = 0;
        saveState(); renderUI();
      }

      function witnessNegotiation(w) {
        const n = state.negotiation, target = getChar(n.targetId);
        if (n.witnesses.includes(w.name)) return;
        handleWitness(w, target, STEP_NAMES[n.step]);
        n.witnesses.push(w.name);
        breakCondition(target, 'secret', '（被' + w.name + '撞见）');
        if (CHAR_TERMS[target.id].hideFrom === w.id) breakCondition(target, 'hide', '（被' + w.name + '撞见）');
      }

      // 顾言警觉较高且未立「互保默契」时，每时段最多一次把你的位置告诉别人，对方会立刻过来查看
      function maybeGuTip(gu) {
        if (gu.alert < 50 || (state.rules && state.rules.gu)) return;
        const key = state.night + state.phase, zone = state.player.zone;
        if (state.guTipKey === key || Math.random() >= 0.3) return;
        const pool = state.characters.filter(c => c.id !== 'gu' && !c.restrained && !c.following && c.zone !== zone &&
          !inTalk(c.id) && !excusedFromTalk(c.id) && !(c.traitKey === 'risk_averse' && zone === 'rooftop'));
        if (!pool.length) return;
        const to = pool[Math.floor(Math.random() * pool.length)];
        state.guTipKey = key;
        to.tipZone = zone; to.patrolCd = 1.5; to.alert = clamp100(to.alert + 5);
        addLog('【行踪泄露】顾言把你在' + ROOMS[zone].name + '的消息告诉了' + to.name + '。', 'warn');
        playTone('warn'); showToast('顾言向' + to.name + '透露了你的行踪', 'warn');
        saveState(); renderUI();
      }

      function evaluateCompliance(char, conds, useLev) {
        let val = Math.round(char.trust * 0.55 + char.dependency * 0.45 - char.alert * 0.35 + 28);
        if (char.restrained) val += 24;
        if (char.talkKey === phaseIndex()) val -= char.talks * 14;
        if (useLev) val += char.traitKey === 'observer' ? 10 : 30;
        if (char.traitKey === 'dominant' && !char.evolvedTrait) val -= 6;
        if (char.traitKey === 'devoted') val += 6;
        val += conds.length * 10;
        val -= Math.min(24, openDebts(char.id).length * 12);
        if (char.traitKey === 'risk_averse' && computeExposure(state.player.zone) >= 60) val -= 26;
        if (char.traitKey === 'submissive') val += 14;
        if (char.id === 'gu' && state.rules && state.rules.gu) val += 15;
        if (storyOf(char).step === 3) val += 6;
        return Math.max(8, Math.min(98, val));
      }

      function startNegotiation(charId, conds, useLev, forceMode) {
        const char = getChar(charId);
        if (!char) return;
        if (busy() || outOfTime()) return;
        const terms = conds.map(id => {
          const reason = refusalReason(char, id);
          return { id, by: 'player', status: reason ? 'rejected' : 'accepted', reason };
        });
        const agreed = terms.filter(x => x.status === 'accepted').map(x => x.id);
        const comp = evaluateCompliance(char, agreed, useLev);
        if (comp < 52 && !forceMode) {
          char.alert = Math.min(100, char.alert + 3);
          addLog(char.name + (char.talkKey === phaseIndex() ? '说今天已经聊得够多了' : '神色戒备地拒绝了你的试探') + '（配合度 ' + comp + '%）。', 'warn');
          playTone('warn');
          showToast(char.talkKey === phaseIndex() ? char.name + '有些累了，下个时段再来' : char.name + '还不想谈，先陪她待一会儿，或向她承诺条件', 'warn');
          saveState(); renderUI(); return;
        }
        if (!advanceMinutes(25)) return;
        if (forceMode) {
          char.trust = Math.max(0, char.trust - 16); char.alert = Math.min(100, char.alert + 22);
          addRecord('transgression', 'player', char.id, '越界记录：在' + ROOMS[state.player.zone].name + '无视' + char.name + '拒绝强行推进。');
          addLog('【越界】无视' + char.name + '的退意，强行展开博弈。', 'danger');
          playTone('danger'); vibrate([50, 35, 60]);
        } else {
          if (useLev) { char.trust = Math.max(0, char.trust - 8); addLog('亮出把柄筹码，' + char.name + '沉默片刻后勉强同意。', 'warn'); }
          else { addLog('在' + ROOMS[state.player.zone].name + '与' + char.name + '展开深度边界对话。', 'info'); }
          playTone('ok');
        }
        char.talks = char.talkKey === phaseIndex() ? char.talks + 1 : 1; char.talkKey = phaseIndex();
        const pack = getDialoguePack(char, 0, state.player.zone);
        const refused = terms.filter(x => x.status === 'rejected');
        refused.forEach(x => addLog('【条件协商】' + char.name + '拒绝了你提出的「' + condLabel(x.id, char.id) + '」。', 'warn'));
        if (!forceMode && char.trust < 75) {
          CHAR_TERMS[char.id].demand.filter(id => !agreed.includes(id)).forEach(id => terms.push({ id, by: 'npc', status: 'pending' }));
        }
        state.negotiation = {
          targetId: char.id, step: 0, compliance: forceMode ? Math.max(45, comp) : comp,
          tension: forceMode ? 65 : 30, noise: state.player.zone === 'basement' ? 10 : 28,
          forced: !!(forceMode || useLev), terms, conditions: agreed, violated: [], witnesses: [], stopped: false, expr: pack.expr,
          dialogue: refused.length ? refused[0].reason : pack.text
        };
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      const CHAR_PREFS = {
        lin:   ['soothe', 'window_breeze'],
        shen:  ['offer_coffee', 'give_flower'],
        gu:    ['offer_wine', 'whisper'],
        xu:    ['use_noise', 'window_breeze'],
        jiang: ['play_music', 'give_flower'],
        su:    ['offer_wine', 'touch_hair'],
        wen:   ['offer_coffee', 'window_breeze'],
        lu:    ['use_noise', 'soothe']
      };

      // 谈话中的招式：哪些可以命中偏爱，哪些要消耗道具
      const NEG_PREF_MOVES = ['soothe', 'whisper', 'offer_wine', 'use_noise', 'play_music', 'offer_coffee', 'give_flower', 'window_breeze', 'touch_hair', 'flash_leverage', 'pressure'];
      const NEG_MOVE_ITEM = { offer_wine: 'wine', use_noise: 'noisebox', play_music: 'sheetmusic', offer_coffee: 'coffee', give_flower: 'flower' };
      // 安抚、耳语、施压时各人的反应
      const NEG_SOOTHE_LINES = {
        lin:  { expr: '轻轻点了点头，指尖松开毛衣袖口', text: '“你这样放慢节奏，我反而更容易听你的……你说下一步怎么做，我就照做。”' },
        shen: { expr: '紧绷的肩膀微微塌下，目光柔和了些', text: '“谢谢你没有催我……刚才我一直很怕自己应付不来这种场合。”' },
        gu:   { expr: '摘下眼镜轻拭镜片，嘴角露出一丝玩味', text: '“懂得留余地的人，往往比咄咄逼人的更难对付。好吧，我听听你的条件。”' },
        xu:   { expr: '审视地看了你两秒，防备稍降', text: '“你比今晚客厅里那些人沉得住气。只要门外安全，我可以再留一会儿。”' },
        jiang: { expr: '眼睛亮了一下', text: '“你在照顾我？……我还以为应该是反过来。”' },
        su:    { expr: '笑着碰了碰你的杯沿', text: '“慢一点也好，好酒都要等。”' },
        wen:   { expr: '轻轻点头，呼吸放缓', text: '“你先安抚自己，再来安抚我。顺序是对的。”' },
        lu:    { expr: '绷着的下颌松了些', text: '“……行。这样说话，我听得进去。”' }
      };
      const NEG_WHISPER_LINES = {
        lin:  { expr: '耳尖微红，呼吸明显停顿了一拍', text: '“你靠得这么近说话……我听得见。如果你要我配合，我不会躲开。”' },
        shen: { expr: '呼吸一滞，下意识攥住你的衣袖边缘', text: '“声音再轻一点……我心跳太快了，别让走廊里的人听见。”' },
        gu:   { expr: '没有后退半寸，反而迎上你的视线', text: '“贴这么近是在试探我的底线，还是想确认我有没有藏录音设备？”' },
        xu:   { expr: '迅速侧耳听向门外，指尖微凉', text: '“压低声线倒是个好习惯。你想用这种距离换我哪一条情报？”' },
        jiang: { expr: '整个人静了下来，只听你说', text: '“再说一遍，好不好？我想记住这个声音。”' },
        su:    { expr: '侧过脸，故意靠得更近', text: '“说得这么小声，是怕别人听见，还是想让我靠过来？”' },
        wen:   { expr: '没有躲，睫毛动了一下', text: '“这个距离，我就没办法客观了。你是故意的。”' },
        lu:    { expr: '身体一僵，却没有退', text: '“靠这么近的人，一般已经被我按在墙上了。你例外。”' }
      };
      const NEG_PRESSURE_LINES = {
        lin:  { expr: '垂下长睫，顺从地让出主导权', text: '“……我知道了，我会按你的要求来。只求你别把测绘图的事告诉别人。”' },
        shen: { expr: '咬住下唇，眼神里有几分无措', text: '“你明知道我没什么经验，还要这样逼我表态……别闹出动静。”' },
        gu:   { expr: '镜片后掠过一丝冷意，却未抽身', text: '“你很清楚怎么踩在我的软肋上。可以，但这笔账我会记着。”' },
        xu:   { expr: '眉心微蹙，声音压得像冰一样冷', text: '“用气势压我没用，但我承认你挑的时机很刁钻。再进一步，看你兜不兜得住。”' },
        jiang: { expr: '笑容僵了一下，还是点头', text: '“你别生气……我照做就是了。”' },
        su:    { expr: '笑意淡了下去', text: '“这么说话，酒就不好喝了。我可以让一步，只有一步。”' },
        wen:   { expr: '平静地看着你加重语气', text: '“你在用力，说明你没有把握。我可以配合，但我会记得。”' },
        lu:    { expr: '眼神骤然锋利', text: '“你确定要跟我比这个？……这次我让，别有下次。”' }
      };

      // 谈话里每种招式的处理；返回 false 表示这一步没有生效，不存档也不重画
      const NEG_MOVES = {
        'soothe'(n, char, move, noiseMult) {
          const bonus = (char.id === 'shen' && state.discoveredClues.includes('clue_living')) ? 8 : 0;
          n.compliance = Math.min(98, n.compliance + 16 + bonus); n.tension = Math.max(12, n.tension - 10); n.noise = Math.max(4, n.noise - 8);
          gainTrust(char, 7); gainDep(char, 8);
          const l = NEG_SOOTHE_LINES[char.id] || NEG_SOOTHE_LINES.lin;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('你放缓语调安抚了' + char.name + '。', 'info'); playTone('ok');
        },
        'whisper'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + (char.trust >= 45 ? 15 : 8));
          n.tension = Math.min(100, n.tension + 16);
          n.noise = Math.max(4, n.noise - 4);
          gainDep(char, 11);
          if (char.trust < 42) char.alert = Math.min(100, char.alert + 6);
          const l = NEG_WHISPER_LINES[char.id] || NEG_WHISPER_LINES.lin;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('你压低声音贴近' + char.name + '耳侧试探，室内张力骤升。', 'info'); playTone('ok'); vibrate(20);
        },
        'offer_wine'(n, char, move, noiseMult) {
          if (!state.items || state.items.wine <= 0) { showToast('当前没有红酒，可在客厅「醒酒器」斟酒', 'warn'); return false; }
          state.items.wine -= 1;
          n.compliance = Math.min(98, n.compliance + 18); n.tension = Math.max(15, n.tension - 6); n.noise = Math.max(4, n.noise - 10);
          gainTrust(char, 10); char.alert = Math.max(0, char.alert - 12);
          n.expr = '接过酒杯轻抿一口，指尖温度回暖';
          n.dialogue = '“这种雨夜喝一点正好压压惊……你倒是比我想象的细心。”';
          addLog('【道具互动】你向' + char.name + '递上红酒，她的警觉明显下降。', 'info'); playTone('ok');
        },
        'offer_coffee'(n, char, move, noiseMult) {
          if (!state.items || state.items.coffee <= 0) { showToast('当前没有咖啡，可在餐厨「现磨咖啡」', 'warn'); return false; }
          state.items.coffee -= 1;
          n.compliance = Math.min(98, n.compliance + 15); n.tension = Math.max(10, n.tension - 8); n.noise = Math.max(4, n.noise - 6);
          gainTrust(char, 9); char.alert = Math.max(0, char.alert - 10);
          n.expr = '捧着温热杯壁，神情放松下来';
          n.dialogue = '“刚好有点凉，谢谢。和你待着比我想象的轻松。”';
          addLog('【道具互动】你向' + char.name + '递上一杯热咖啡。', 'info'); playTone('ok');
          checkQuest('coffee', char.id);
        },
        'give_flower'(n, char, move, noiseMult) {
          if (!state.items || state.items.flower <= 0) { showToast('当前没有花束，可在花园「修剪绣球」', 'warn'); return false; }
          state.items.flower -= 1;
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 8);
          gainTrust(char, 8); gainDep(char, 10);
          n.expr = '低头轻嗅花瓣，唇角忍不住上扬';
          n.dialogue = '“刚剪的？……你连这种小事都记得。”';
          addLog('【道具互动】你将绣球花束递给' + char.name + '，她的依赖明显提升。', 'info'); playTone('ok');
        },
        'use_noise'(n, char, move, noiseMult) {
          if (!state.items || state.items.noisebox <= 0) return false;
          state.items.noisebox -= 1;
          n.noise = Math.max(2, n.noise - 24);
          char.alert = Math.max(0, char.alert - 8);
          n.expr = '听着细微的白噪音，微微松了口气';
          n.dialogue = '“……这个声音刚好能盖住我们说话。你准备得挺周到。”';
          addLog('【道具互动】你打开了白噪音器，房间声响骤降。', 'info'); playTone('ok');
        },
        'play_music'(n, char, move, noiseMult) {
          if (!state.items || state.items.sheetmusic <= 0) return false;
          state.items.sheetmusic -= 1;
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 14);
          gainDep(char, 8); char.alert = Math.max(0, char.alert - 6);
          n.expr = '跟着旋律放慢了呼吸';
          n.dialogue = '“这首旧曲子很久没听到了……别关，再放一会儿吧。”';
          addLog('【道具互动】你放起旧唱片，室内氛围迅速升温。', 'info'); playTone('ok');
        },
        'window_breeze'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + 11); n.tension = Math.max(12, n.tension - 8); n.noise = Math.max(4, n.noise - 5);
          gainTrust(char, 6); char.alert = Math.max(0, char.alert - 6);
          n.expr = '并肩望向窗外，肩线放松了些';
          n.dialogue = '“站在这里吹会儿风，脑子清醒多了。你不用急着说什么。”';
          addLog('你邀' + char.name + '走到窗边透气，气氛柔和下来。', 'info'); playTone('ok');
        },
        'touch_hair'(n, char, move, noiseMult) {
          const ok = char.trust >= 48 || char.dependency >= 40;
          if (ok) { n.compliance = Math.min(98, n.compliance + 13); n.tension = Math.min(100, n.tension + 15); gainDep(char, 9); n.expr = '没有躲开，耳尖微红'; n.dialogue = '“……别碰太久。”她嘴上这么说，却往你这边偏了一点。'; }
          else { n.compliance = Math.max(8, n.compliance - 6); char.alert = clamp100(char.alert + 8); n.expr = '略微偏头避开，神色警惕'; n.dialogue = '“我们还没熟到可以这样。”'; }
          addLog(ok ? '你替' + char.name + '拂开耳边碎发，她没有躲开。' : '你试图整理' + char.name + '的发丝，但她退开了半步。', ok ? 'info' : 'warn'); playTone(ok ? 'ok' : 'warn');
        },
        'flash_leverage'(n, char, move, noiseMult) {
          const levs = getPlayerLeverages(char.id);
          if (levs.length === 0) { showToast('你目前没有掌握她的把柄', 'warn'); return false; }
          n.compliance = Math.min(98, n.compliance + 26); n.tension = Math.min(100, n.tension + 22);
          char.alert = Math.min(100, char.alert + 8);
          n.expr = '瞳孔骤然一缩，呼吸停滞半秒';
          n.dialogue = '“你连这件事都查到了……别在这里说出口，我配合你就是了。”';
          addLog('【亮牌施压】你低声点出「' + levs[0].summary.slice(0, 18) + '…」，' + char.name + '被迫妥协。', 'warn');
          playTone('warn'); vibrate(35);
        },
        'pressure'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 20); n.noise = Math.min(100, Math.round(n.noise + 14 * noiseMult));
          char.alert = Math.min(100, char.alert + 10);
          const l = NEG_PRESSURE_LINES[char.id] || NEG_PRESSURE_LINES.gu;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('步步紧逼试探底线，' + char.name + '在压力下让步。', 'warn'); playTone('warn');
        },
        'act:'(n, char, move, noiseMult) {
          const actId = move.slice(4);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.act || !(ACTS.some(x => x.id === actId) || MORE_ACTS.some(x => x.id === actId))) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, actPrefKind(char.id, actId)), actId), 'actTried', 'act', 'actMood');
        },
        'pace:'(n, char, move, noiseMult) {
          const actId = move.slice(5);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.pace || !PACES.some(x => x.id === actId)) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, prefKind(PACE_PREF, char.id, actId)), actId), 'paceTried', 'pace', 'paceMood');
        },
        'toy:'(n, char, move, noiseMult) {
          const actId = move.slice(4);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.toy || !TOYS.some(x => x.id === actId)) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, prefKind(TOY_PREF, char.id, actId)), actId), 'toyTried', 'toy', 'toyMood');
        },
        'scene:'(n, char, move, noiseMult) {
          const actId = move.slice(6);
          const scene = SCENES.find(x => x.id === actId);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.scene || !scene || !sceneAvailable(scene)) return false;
          resolveAsk(n, char, actId, applySceneBias(prefKind(SCENE_PREF, char.id, actId), actId), 'sceneTried', 'scene', 'sceneMood');
          if (n.scene === 'expose') n.noise = Math.min(100, n.noise + 10);
          if (n.scene === actId && scene.noise) n.noise = Math.max(0, Math.min(100, n.noise + scene.noise));
          if (n.scene === actId && SCENE_AFTER[actId] && n.sceneMood !== 'cool') showMoment(artRoomScene(state.player.zone, char.id), char.name + ' · ' + scene.label, moreReact(char, actId, n.sceneMood));
        },
        'advance'(n, char, move, noiseMult) {
          if (n.compliance < 55 && n.step < 2) { showToast('当前配合度不足 55%，请先用安抚、耳语、递酒或亮牌提升配合度', 'warn'); playTone('warn'); return false; }
          if (n.step === 2 && willing(n) && n.compliance >= 55 && !n.act) { showToast('先选她愿意的方式，或就此停下', 'warn'); playTone('warn'); return false; }
          n.step += 1; n.noise = Math.min(100, Math.round(n.noise + (state.player.zone === 'basement' ? 6 : 16) * noiseMult));
          const pack = getDialoguePack(char, n.step, state.player.zone);
          n.expr = pack.expr; n.dialogue = pack.text;
          bondGreeting(n, char);
          if (n.step === 4 && n.rounds === 2 && willing(n)) { n.dialogue = AFTER[char.id].twice; n.expr = '累得不想动，也不肯松手'; }
          spawnRipple(char.nx, char.ny, CHAR_COLORS[char.id]);
          if (n.step === 1 || n.step === 2) {
            state.characters.filter(c => c.zone === state.player.zone && c.id !== char.id).forEach(witnessNegotiation);
          }
          playTone('ok');
          if (n.step === 1 || n.step === 2) maybeScare();
          if (n.step === 3 && willing(n) && n.tension >= 70) {
            const warm = n.actMood === 'like';
            gainTrust(char, warm ? 6 : n.actMood === 'cool' ? 1 : 4); gainDep(char, warm ? 8 : n.actMood === 'cool' ? 3 : 6);
            const extra = [n.pace && ('节奏：' + actLabel(n.pace)), n.toy && ('道具：' + actLabel(n.toy)), n.scene && ('场面：' + actLabel(n.scene))].filter(Boolean).join(' · ');
            const again = recalls(char.id) && !bondOf(char.id).n && !!n.act && n.actMood !== 'cool';
            if (again) char.echoDm = true;
            const peak = roomMoodLine() + '\n' + (n.envy ? '憋了很久的那口气，全化在你怀里了。\n' : '') + (again ? ECHO[char.id].after + '\n' : '') + (extra ? extra + '\n' : '') + (n.sceneMood !== 'cool' && SCENE_AFTER[n.scene] ? SCENE_AFTER[n.scene] + '\n' : '') + (n.actMood === 'cool' || n.sceneMood === 'cool' ? '她到了，却像隔着一层没有化开的雨。\n' : '') + (n.found ? '你又回到她的' + findNamed(TOUCH, TOUCH_SECRET[char.id]).label + '。她早就在等。\n' : '') + ((n.sceneDone || []).length > 1 ? (n.scene === 'sm' ? '那个约好的词，她一直没有用上。' : n.sceneDone.includes('free') ? '她手腕上那圈浅红，成了今夜唯一的首饰。' : '带子还系着。她说，先别解。') + '\n' : '') + heatOf(char.id).peak;
            n.dialogue = (warm ? '她伏在你肩上，比刚才更近。\n' : '她伏在你肩上，很久没有说话，心跳还没有慢下来。\n') + pack.text;
            if (n.act && n.actMood !== 'cool') keepsake(char.id, keepOf(char.id).first && bondTier(char.id) >= 3 ? 'deep' : 'first', ['lamp'], dayText(peak));
            if (state.momentsOff) n.dialogue = peak + '\n' + pack.text;
            else showMoment(artLampOut(char.id), '灯灭了', dayText(peak));
          } else if (n.step === 3 && willing(n) && n.act && n.actMood === 'cool') {
            n.dialogue = '她整理衣袖，语气淡了些。“下次，先问我想要哪一种。”\n' + pack.text;
          }
        },
        'her_way'(n, char, move, noiseMult) {
          if (n.step !== 1 || !n.invited || n.herWay || !willing(n)) return false;
          n.herWay = true; n.dialogue = INVITE[char.id].lead; n.expr = '目光一刻也没有离开你';
          n.tension = Math.min(100, n.tension + 18); gainDep(char, 5); gainTrust(char, 2); playTone('beat'); vibrate([20, 60, 20]);
        },
        'wish'(n, char, move, noiseMult) {
          if (n.step !== 2 || !n.wish || n.act || !willing(n) || n.compliance < 55) return false;
          resolveAsk(n, char, n.wish, 'like', 'actTried', 'act', 'actMood');
          gainTrust(char, 3); gainDep(char, 3); n.expr = '得偿所愿，笑意藏也藏不住';
        },
        'play:'(n, char, move, noiseMult) {
          doSceneStep(n, char, move.slice(5));
        },
        'touch:'(n, char, move, noiseMult) {
          doTouch(n, char, move.slice(6));
        },
        'lead:'(n, char, move, noiseMult) {
          const who = move.slice(5);
          if (n.step !== 2 || n.lead || !n.act || !willing(n) || n.compliance < 55 || !LEAD_LINE[char.id][who]) return false;
          const like = LEAD_LIKE[char.id] === who;
          n.lead = who; n.dialogue = LEAD_LINE[char.id][who]; n.expr = like ? '眼神暗下来，不再等了' : '有些意外，却没有拒绝';
          n.tension = Math.min(100, n.tension + (like ? 18 : 10)); gainDep(char, like ? 7 : 4); if (like) gainTrust(char, 3);
          playTone('beat'); vibrate([20, 60, 20]);
        },
        'hold'(n, char, move, noiseMult) {
          if (n.step !== 4 || n.held || n.stopped || !willing(n) || !advanceMinutes(10)) return false;
          n.held = true; n.dialogue = n.envy ? ENVY[char.id].after : PILLOW[char.id]; n.expr = '眼睛半闭着，不想动';
          gainTrust(char, 4); gainDep(char, 5); char.alert = clamp100(char.alert - 8); playTone('ok');
        },
        'after:'(n, char, move, noiseMult) {
          afterMove(n, char, move.slice(6));
        },
        'linger'(n, char, move, noiseMult) {
          n.linger = n.linger || 0;
          if (n.step !== 2 || n.linger >= 3 || !willing(n) || n.compliance < 55) return false;
          n.dialogue = heatOf(char.id).linger[n.linger]; n.expr = ['视线落在你的唇上', '呼吸越来越乱', '指尖收紧，不肯松开'][n.linger];
          n.linger += 1; n.tension = Math.min(100, n.tension + 14); n.noise = Math.min(100, Math.round(n.noise + 12 * noiseMult));
          gainDep(char, 7); gainTrust(char, 3); checkEvolution(char);
          playTone('beat'); vibrate([20, 60, 20]);
          maybeScare();
        },
        'violate'(n, char, move, noiseMult) {
          const cid = n.conditions.find(x => !n.violated.includes(x));
          char.trust = Math.max(0, char.trust - 18); char.alert = Math.min(100, char.alert + 18);
          n.crossed = true;
          if (cid) {
            const clbl = condLabel(cid, char.id);
            breakCondition(char, cid, '');
            addRecord('transgression', 'player', char.id, '越界记录：违背约定「' + clbl + '」。');
            addLog('【越界违约】违背「' + clbl + '」，' + char.name + '记下跨晚债务。', 'danger');
          } else {
            addRecord('transgression', 'player', char.id, '越界记录：未经' + char.name + '同意越过边界（无约定条件）。');
            addLog('【越界】你越过了' + char.name + '的边界，她的信任骤降。', 'danger');
          }
          n.step = 3; const pack = getDialoguePack(char, 3, state.player.zone);
          n.expr = '目光骤冷，沉默记账'; n.dialogue = pack.text;
          playTone('danger'); vibrate([50, 30, 50]);
        },
        'stop'(n, char, move, noiseMult) {
          n.step = 3; n.stopped = true; n.expr = '长舒一口气，目光柔和';
          n.dialogue = '“谢谢你停在这里……至少我知道你还会顾及我的界限。”';
          gainTrust(char, 10);
          addLog('主动在越线前止步，' + char.name + '信任度提升。', 'info'); playTone('ok');
        },
        'finish_warm'(n, char, move, noiseMult) {
          if (!n.stopped) char.intimacyCount += 1;
          if (move === 'finish_warm') { gainTrust(char, 8); gainDep(char, 14); if (willing(n) && !n.crossed && char.bondKey !== phaseIndex()) char.alert = Math.max(Math.min(char.alert, 20), char.alert - 8); }
          else { gainDep(char, 6); char.alert = Math.min(100, char.alert + 8); }
          if (willing(n) && n.act && n.actMood !== 'cool') deepenBond(n, char);
          if (willing(n) && n.act && n.actMood !== 'cool') state.afterglow = [...(state.afterglow || []).filter(x => x !== char.id), char.id];
          checkEvolution(char);
          addRecord('intimacy', 'player', char.id, '在' + ROOMS[state.player.zone].name + '与' + char.name + (n.stopped ? '的交互中途止步' : '完成边界交互') +
            (n.violated.length ? '（违约）' : n.crossed ? '（越界）' : n.stopped ? '' : '（履约）') +
            (n.act ? '，动作：' + actLabel(n.act) : '') +
            (n.pace ? '，节奏：' + actLabel(n.pace) : '') +
            (n.toy ? '，道具：' + actLabel(n.toy) : '') +
            (n.scene ? '，场面：' + actLabel(n.scene) : '') + (n.rounds === 2 ? '，又来了一次' : '') +
            (n.conditions.length ? '，约定：' + n.conditions.map(id => condLabel(id, char.id)).join('、') : '') + '。');
          addLog('【归档】与' + char.name + '的本轮交互已写入跨晚档案。', 'info');
          if (!n.stopped && !n.crossed) { checkJealousy([char.id], willing(n) && n.act && n.actMood !== 'cool'); checkQuest('visit', char.id); }
          if (n.crossed) bumpRumor(12, '越界违约');
          evaluateBadges();
          state.negotiation = null; showToast('已归档至跨晚档案', 'info'); playTone('ok');
        },
      };
      NEG_MOVES['finish_cold'] = NEG_MOVES['finish_warm'];
      function playNegMove(move) {
        const n = state.negotiation;
        if (!n) return;
        if (pendingTerm()) { showToast('请先回应她提出的条件', 'warn'); return; }
        if (n.scare) return;
        const char = getChar(n.targetId);
        if (NEG_PREF_MOVES.includes(move)) {
          n.moves = n.moves || [];
          if (n.moves.includes(n.step + move)) return;
          const need = NEG_MOVE_ITEM[move], canUse = !need || (state.items && state.items[need] > 0);
          if (canUse) {
            n.moves.push(n.step + move);
            if ((CHAR_PREFS[char.id] || []).includes(move)) {
              n.compliance = Math.min(98, n.compliance + 4);
              gainTrust(char, 3);
              showToast('契合' + char.name + '的偏好（配合+4 信任+3）', 'info');
            }
          }
        }
        const noiseMult = ((state.player.zone === 'basement' && state.perks && state.perks.basementSoundproof) ? 0.5 : 1.0) * (state.modifierId === 'storm' ? 0.65 : 1.0);
        if (state.intenseTone && (move === 'whisper' || move === 'linger')) { n.tension = Math.min(100, n.tension + 4); vibrate([16, 42, 16]); }

        const colon = move.indexOf(':'), handler = NEG_MOVES[colon > 0 ? move.slice(0, colon + 1) : move];
        if (handler && handler(n, char, move, noiseMult) === false) return;
        saveState(); renderUI();
      }


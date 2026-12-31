      // ===== AMBIENT RAIN AUDIO + UI TONES =====
      function initAmbientRain() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          if (!audioCtx) audioCtx = new AC();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          if (!rainGainNode) {
            const bufSize = audioCtx.sampleRate * 2;
            const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
            const noise = audioCtx.createBufferSource();
            noise.buffer = buf;
            noise.loop = true;

            rainFilterNode = audioCtx.createBiquadFilter();
            rainFilterNode.type = 'lowpass';
            rainFilterNode.frequency.value = ROOMS[state.player.zone].rainCutoff;

            rainGainNode = audioCtx.createGain();
            rainGainNode.gain.value = state.soundEnabled ? ROOMS[state.player.zone].rainVol : 0;

            noise.connect(rainFilterNode);
            rainFilterNode.connect(rainGainNode);
            rainGainNode.connect(audioCtx.destination);
            noise.start();
          }
          updateRainAcoustics();
        } catch (e) {}
      }

      function updateRainAcoustics() {
        if (!audioCtx || !rainGainNode || !rainFilterNode) return;
        const r = ROOMS[state.player.zone];
        const now = audioCtx.currentTime;
        const stormMult = state.modifierId === 'storm' ? 1.6 : 1.0;
        rainFilterNode.frequency.setTargetAtTime(r.rainCutoff, now, 0.25);
        rainGainNode.gain.setTargetAtTime(state.soundEnabled && !document.hidden && !disguised() ? r.rainVol * stormMult : 0, now, disguised() || document.hidden ? 0.02 : 0.25);
      }

      function playTone(type) {
        if (!state.soundEnabled || disguised()) return;
        try {
          initAmbientRain();
          if (!audioCtx) return;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain); gain.connect(audioCtx.destination);
          const now = audioCtx.currentTime;
          if (type === 'beat' || type === 'step') {
            osc.type = 'sine'; osc.frequency.setValueAtTime(type === 'beat' ? 62 : 96, now); osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
            gain.gain.setValueAtTime(0.22, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now); osc.stop(now + 0.21);
          } else if (type === 'danger') {
            osc.type = 'sawtooth'; osc.frequency.setValueAtTime(195, now); osc.frequency.exponentialRampToValueAtTime(115, now + 0.22);
            gain.gain.setValueAtTime(0.065, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now); osc.stop(now + 0.26);
          } else if (type === 'warn') {
            osc.type = 'triangle'; osc.frequency.setValueAtTime(460, now); osc.frequency.setValueAtTime(360, now + 0.08);
            gain.gain.setValueAtTime(0.045, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
            osc.start(now); osc.stop(now + 0.18);
          } else {
            osc.type = 'sine'; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(480, now + 0.08);
            gain.gain.setValueAtTime(0.038, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
            osc.start(now); osc.stop(now + 0.12);
          }
        } catch (e) {}
      }

      function vibrate(p) { try { if (!disguised() && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
      function spawnRipple(nx, ny, color) { if (ripples.length < 12) ripples.push({ nx, ny, r: 4, alpha: 0.85, color: color || '#ffffff' }); }

      function showToast(msg, level) {
        if (disguised()) return;
        const box = document.getElementById('toastContainer');
        const el = document.createElement('div');
        el.className = 'toast ' + (level || 'info');
        el.textContent = msg;
        box.appendChild(el);
        if (level === 'danger') {
          document.getElementById('appShell').classList.add('shake');
          setTimeout(() => document.getElementById('appShell').classList.remove('shake'), 480);
        }
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2900);
      }

      function addLog(text, level) {
        const ts = dayLabel() + ' ' + formatClock(state.minutes);
        state.logs.unshift({ id: 'l_' + Date.now() + Math.random().toString(36).slice(2, 5), timeLabel: ts, text, level: level || 'normal' });
        if (state.logs.length > 90) state.logs.pop();
      }

      function addRecord(type, holderId, targetId, summary, condId) {
        state.records.unshift({
          id: 'r_' + Date.now() + Math.random().toString(36).slice(2, 5),
          night: state.night, phase: state.phase, type, holderId, targetId, zone: state.player.zone, summary, condId: condId || null, resolved: false
        });
      }

      function pushIncomingDm(charId, text) {
        const th = state.dmThreads[charId];
        if (!th) return;
        th.msgs.push({ from: 'them', time: formatClock(state.minutes), text });
        if (th.msgs.length > 80) th.msgs.splice(0, th.msgs.length - 80);
        if (state.activeTab !== 'messages' || state.activeDmId !== charId) th.unread += 1;
        th.replied = false;
      }

      function computeExposure(zoneId) {
        const r = ROOMS[zoneId];
        const mod = getMod();
        let risk = r.baseExposure[state.phase] + mod.expDelta;
        if (zoneId === 'rooftop' && state.discoveredClues.includes('clue_rooftop')) risk -= 15;
        if (zoneId === 'rooftop' && state.perks && state.perks.rooftopScouted) risk -= 10;
        if (zoneId === 'study' && state.perks && state.perks.studyDimmed) risk -= 12;
        if (state.perks && state.perks['dim_' + zoneId]) risk -= 12;
        if (zoneId === 'pool' && state.perks && state.perks.poolDimmed) risk -= 14;
        if (zoneId === 'balcony' && state.perks && state.perks.curtainDrawn) risk -= 12;
        if (state.rules && state.rules.xu) risk -= 10;
        if (state.rules && state.rules.jiang && (zoneId === 'living' || zoneId === 'study')) risk -= 12;
        if (state.lockedRooms[zoneId]) risk -= (zoneId === 'basement' && state.discoveredClues.includes('clue_basement')) ? 26 : 18;
        const others = state.characters.filter(c => c.zone === zoneId && !inTalk(c.id));
        if (others.length > 0) risk += 28;
        if (state.negotiation && zoneId === state.player.zone) risk += Math.round(state.negotiation.noise * 0.35);
        risk += Math.round((state.rumor || 0) * 0.15);
        return Math.max(4, Math.min(98, risk));
      }

      function checkEvolution(char) {
        if (char.evolvedTrait) { markAlbum('traits', char.id + ':' + char.evolvedTrait); return; }
        if (char.traitKey === 'inexperienced' && char.dependency >= 60) {
          char.evolvedTrait = '情感依赖';
          addLog('【倾向演变】沈微由「无经验」演变为「情感依赖」。', 'warn');
        } else if (char.traitKey === 'inexperienced' && char.alert >= 80) {
          char.evolvedTrait = '高度戒备';
          addLog('【倾向演变】沈微由「无经验」演变为「高度戒备」。', 'warn');
        } else if (char.traitKey === 'submissive' && char.dependency >= 72) {
          char.evolvedTrait = '深度顺从';
          addLog('【倾向演变】林澈演变为「深度顺从」。', 'warn');
        } else if (char.traitKey === 'risk_averse' && char.trust >= 70) {
          char.evolvedTrait = '有限同盟';
          addLog('【倾向演变】许诺演变为「有限同盟」，开始向你敞开情报。', 'info');
        } else {
          const to = { leveraged: char.trust >= 68 && !getPlayerLeverages(char.id).length && '平等盟友',
            devoted: (char.dependency >= 72 && '情感依赖') || (char.trust >= 75 && '学会拒绝'),
            hedonist: char.dependency >= 58 && '动了真心',
            observer: char.trust >= 72 && '坦诚相待',
            dominant: ((char.obey || 0) >= 50 || char.trust >= 75) && '放下戒备' }[char.traitKey];
          if (to) { char.evolvedTrait = to; addLog('【倾向演变】' + char.name + '由「' + char.trait + '」演变为「' + to + '」。', 'warn'); }
        }
        if (char.evolvedTrait) { markAlbum('traits', char.id + ':' + char.evolvedTrait); addMemory(char.id, '与你的关系演变为「' + char.evolvedTrait + '」'); }
      }

      function triggerManualBlackout() {
        if (state.modifierId === 'blackout') {
          showToast('老宅已处于局部停电状态', 'info'); return;
        }
        if (!advanceMinutes(10)) return;
        state.modifierId = 'blackout';
        bumpRumor(-12);
        state.characters.forEach(c => c.alert = Math.min(100, c.alert + 10));
        addLog('【环境操控】你在地下室拉下了老式配电闸！全宅陷入昏暗，暴露风险骤降 22%，但全员警觉上升。', 'warn');
        pushIncomingDm('xu', '刚刚跳闸了？你在地下室动了配电箱吧。别玩太火。');
        playTone('warn'); vibrate(40);
        showToast('已拉闸制造停电！全宅暴露风险 -22%', 'warn');
        saveState(); renderUI();
      }

      // 房间里的消遣：和在场的人一起做，每个时段一次；一个人也能做，只是安静些
      const TOGETHER = {
        play_piano: { cost: 15, trust: 4, dep: 2, alert: -6, alone: '你独自弹完一支慢曲，楼里的闲话也跟着低了下去。', with: n => '你弹了一支慢曲。' + n + '靠着琴，等最后一个音落尽才抬头。' },
        play_duel:  { cost: 20, trust: 5, dep: 2, alert: -4, alone: '你一个人打完了那局没人收场的比赛。', with: n => '你和' + n + '挤在同一块屏幕前。输的那一刻，她先笑了。' },
        work_out:   { cost: 20, trust: 4, dep: 3, alert: -5, alone: '你独自练完一组，镜子里只剩起伏的呼吸。', with: n => '你替' + n + '扶住最后一下。她松开手，呼吸还没平，先看了你一眼。' }
      };
      function doTogether(action) {
        if (busy()) return;
        const d = TOGETHER[action];
        state.togetherKey = state.togetherKey || {};
        if (state.togetherKey[action] === phaseIndex()) { showToast('这个时段已经玩过了', 'info'); return; }
        if (!advanceMinutes(d.cost)) return;
        state.togetherKey[action] = phaseIndex();
        const here = state.characters.filter(c => c.zone === state.player.zone && !c.restrained);
        const lines = [];
        let anyDislike = false;
        here.forEach(c => {
          const liked = (d.likes || []).includes(c.id), disliked = (d.dislikes || []).includes(c.id);
          if (liked) {
            gainTrust(c, d.trust + 2); gainDep(c, d.dep + 1); c.alert = clamp100(c.alert + d.alert - 2);
            addMemory(c.id, '和你一起做过「' + findActivityLabel(action) + '」');
          } else if (disliked) {
            anyDislike = true;
            c.trust = clamp100(c.trust - 2); c.alert = clamp100(c.alert + 4);
          } else {
            gainTrust(c, d.trust); gainDep(c, d.dep); c.alert = clamp100(c.alert + d.alert);
          }
          checkEvolution(c);
          lines.push(liked ? d.liked(c.name) : disliked ? d.disliked(c.name) : d.with(c.name));
        });
        if (!here.length) bumpRumor(-3);
        const line = here.length ? lines.join(' ') : d.alone;
        addLog('【' + ROOMS[state.player.zone].name + '】' + line, anyDislike ? 'warn' : 'info');
        playTone(anyDislike ? 'warn' : 'ok'); showToast(line, anyDislike ? 'warn' : 'info'); saveState(); renderUI();
      }
      function handleHotspotSpecial(action) {
        if (action === 'pour_wine') {
          if (state.items.wine >= 2) { showToast('手里已经端着两杯红酒了', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items.wine += 1;
          addLog('【细节互动 · ' + ROOMS[state.player.zone].name + '】你斟了一杯红酒，面对面博弈时可递给对方缓和气氛。', 'info');
          playTone('ok'); showToast('获得随身道具：红酒（互动时可递酒缓和）', 'info');
          saveState(); renderUI();
        } else if (action === 'dim_study') {
          state.perks.studyDimmed = !state.perks.studyDimmed;
          addLog('【细节互动 · 书房】你将黄铜台灯' + (state.perks.studyDimmed ? '旋暗至最低档，书房暴露风险 -12%。' : '重新调亮。'), 'info');
          playTone('ok'); showToast(state.perks.studyDimmed ? '书房灯光已调暗（暴露 -12%）' : '书房灯光已恢复', 'info');
          saveState(); renderUI();
        } else if (action === 'peek_hall') {
          const locs = state.characters.map(c => c.name + '→' + ROOMS[c.zone].name).join(' · ');
          state.exactLocPhase = phaseIndex();
          state.characters.forEach(c => spawnRipple(c.nx, c.ny, CHAR_COLORS[c.id]));
          addLog('【雨窗倒影】透过高窗反光确认了全宅动向：' + locs + '。', 'info');
          playTone('ok'); showToast('倒影洞察：' + locs, 'info');
          saveState(); renderUI();
        } else if (action === 'take_record') {
          if ((state.items.sheetmusic || 0) >= 1) { showToast('手里已经带着一张旧唱片了', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items.sheetmusic = 1;
          addLog('【细节互动 · ' + ROOMS[state.player.zone].name + '】你挑了一张慢板唱片，谈话时可用来缓和氛围。', 'info');
          playTone('ok'); showToast('获得随身道具：旧唱片（互动时可播放）', 'info');
          saveState(); renderUI();
        } else if (action === 'take_noisebox') {
          if ((state.items.noisebox || 0) >= 1) { showToast('手里已经带着一台白噪音器了', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items.noisebox = 1;
          addLog('【细节互动 · 书房】你收起了桌角那台旧收音机，谈话时可打开它制造白噪音掩盖声响。', 'info');
          playTone('ok'); showToast('获得随身道具：白噪音器（互动时降声响）', 'info');
          saveState(); renderUI();
        } else if (action === 'hidden_door') {
          if (state.perks.hiddenDoorReady) { showToast('暗门已虚掩，今晚地下室可规避一次目击', 'info'); return; }
          if (!advanceMinutes(10)) return;
          state.perks.hiddenDoorReady = true;
          addLog('【地下室 · 壁后暗门】你依图纸扣开了壁后暗门，今晚地下室若被撞见可躲避一次目击。', 'info');
          playTone('ok'); showToast('暗门已备好：地下室可规避一次目击', 'info');
          saveState(); renderUI();
        } else if (action === 'soundproof') {
          if (state.perks.basementSoundproof) { showToast('地下室石壁隔音垫已检查妥当', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.perks.basementSoundproof = true;
          addLog('【细节互动 · 地下室】你扣紧了门框边缘的毛毡隔音垫，地下室互动声响增幅减半。', 'info');
          playTone('ok'); showToast('地下室隔音已加固（互动声响减半）', 'info');
          saveState(); renderUI();
        } else if (action === 'scout_rooftop') {
          if (state.perks.rooftopScouted) { showToast('已记住对楼盲区角度（天台暴露 -10%）', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.perks.rooftopScouted = true;
          addLog('【细节互动 · 天台】你观察了对楼亮灯窗口，锁定了水箱左侧的视线死角（天台暴露 -10%）。', 'info');
          playTone('ok'); showToast('已锁定对楼盲区（天台暴露 -10%）', 'info');
          saveState(); renderUI();
        } else if (action === 'pick_flower') {
          if ((state.items.flower || 0) >= 2) { showToast('手里已经有一束绣球了', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items.flower = (state.items.flower || 0) + 1;
          addLog('【细节互动 · 花园】你在廊下剪了一枝浅蓝绣球，谈话时可送给对方缓和气氛。', 'info');
          playTone('ok'); showToast('获得随身道具：绣球花束', 'info');
          saveState(); renderUI();
        } else if (action === 'dim_bar' || action === 'dim_gaming') {
          const on = state.perks[action] = !state.perks[action], name = ROOMS[state.player.zone].name;
          addLog('【细节互动 · ' + name + '】你把灯' + (on ? '调暗了一档，' + name + '暴露风险 -12%。' : '重新调亮。'), 'info');
          playTone('ok'); showToast(name + (on ? '灯光已调暗（暴露 -12%）' : '灯光已恢复'), 'info');
          saveState(); renderUI();
        } else if (TOGETHER[action]) {
          doTogether(action);
        } else if (action === 'dim_pool') {
          state.perks.poolDimmed = !state.perks.poolDimmed;
          addLog('【细节互动 · 泳池】你将池畔暖灯' + (state.perks.poolDimmed ? '调暗至水下微光档，泳池暴露风险 -14%。' : '恢复明亮。'), 'info');
          playTone('ok'); showToast(state.perks.poolDimmed ? '池灯已调暗（暴露 -14%）' : '池灯已恢复', 'info');
          saveState(); renderUI();
        } else if (action === 'brew_coffee') {
          if ((state.items.coffee || 0) >= 2) { showToast('手里已经端着两杯热咖啡了', 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items.coffee = (state.items.coffee || 0) + 1;
          addLog('【细节互动 · 餐厨】你现磨了一杯手冲热咖啡，面对面互动时可递给对方。', 'info');
          playTone('ok'); showToast('获得随身道具：热咖啡', 'info');
          saveState(); renderUI();
        } else if (action === 'draw_curtain') {
          state.perks.curtainDrawn = !state.perks.curtainDrawn;
          addLog('【细节互动 · 露台】你将二楼白色纱帘' + (state.perks.curtainDrawn ? '拉合遮挡视线，露台暴露风险 -12%。' : '重新拉开通风。'), 'info');
          playTone('ok'); showToast(state.perks.curtainDrawn ? '纱帘已拉合（暴露 -12%）' : '纱帘已拉开', 'info');
          saveState(); renderUI();
        } else if (action === 'rest_nap') {
          if (!advanceMinutes(30)) return;
          bumpRumor(-6);
          settleAlert();
          addLog('【主卧小憩】你在你的主卧休息了 30 分钟，宅内风声稍有平息。', 'info');
          playTone('ok'); showToast('小憩 30 分钟，风声 -6', 'info');
          saveState(); renderUI();
        } else if (action === 'explore_private') {
          const z = state.player.zone, sec = PRIVATE_SECRETS[z];
          if (!sec) return;
          state.exploredRooms = state.exploredRooms || [];
          if (state.exploredRooms.includes(z)) { showToast('这里已经翻看过了', 'info'); return; }
          if (!advanceMinutes(15)) return;
          state.exploredRooms.push(z);
          addRecord('leverage', 'player', sec.target, sec.summary);
          const owner = getChar(sec.target);
          if (owner && (owner.zone === z || owner.trust < 55)) {
            owner.alert = clamp100(owner.alert + 10);
            bumpRumor(6, '翻找私室');
          }
          addLog('【私室探索 · ' + ROOMS[z].name + '】' + sec.summary, 'warn');
          playTone('ok'); showToast(sec.toast, 'info');
          evaluateBadges(); saveState(); renderUI();
        } else if (action === 'hide_secret') {
          const z = state.player.zone;
          const lev = state.records.find(r => r.type === 'leverage' && r.holderId === 'player' && !r.resolved && !r.hiddenIn);
          if (!lev) { showToast('目前没有可藏匿的未结把柄或隐私', 'info'); return; }
          if (!advanceMinutes(5)) return;
          lev.hiddenIn = z;
          state.hiddenCache = state.hiddenCache || {};
          state.hiddenCache[z] = (state.hiddenCache[z] || 0) + 1;
          bumpRumor(-8);
          addLog('【藏匿隐私 · ' + ROOMS[z].name + '】你将一份把柄秘密藏进了' + ROOMS[z].name + '，宅内风声随之回落。', 'info');
          playTone('ok'); showToast('已藏进' + ROOMS[z].name + '（风声 -8）', 'info');
          saveState(); renderUI();
        } else if (action === 'retrieve_secret') {
          const z = state.player.zone;
          const hidden = state.records.filter(r => r.type === 'leverage' && !r.resolved && r.hiddenIn === z);
          if (!hidden.length) { showToast('这里没有藏匿的隐私', 'info'); return; }
          hidden.forEach(r => { r.hiddenIn = null; });
          if (state.hiddenCache) state.hiddenCache[z] = 0;
          addLog('【取回隐私 · ' + ROOMS[z].name + '】你取回了藏在' + ROOMS[z].name + '的 ' + hidden.length + ' 份秘密。', 'info');
          playTone('ok'); showToast('已取回 ' + hidden.length + ' 份秘密', 'info');
          saveState(); renderUI();
        }
      }

      function establishRule(charId) {
        const char = getChar(charId);
        const rInfo = CHAR_RULES[charId];
        if (!char || !rInfo || state.rules[charId]) return;
        const ok = char.trust >= 60 || char.dependency >= 50 || getPlayerLeverages(charId).length > 0;
        if (!ok) {
          showToast('需信任 ≥ 60、依赖 ≥ 50 或掌握把柄才能立下长期约定', 'warn');
          playTone('warn'); return;
        }
        if (!advanceMinutes(10)) return;
        state.rules[charId] = true;
        gainDep(char, 10);
        checkEvolution(char);
        addRecord('intimacy', 'player', charId, '长期约定：与' + char.name + '立下「' + rInfo.title + '」——' + rInfo.desc);
        addLog('【长期约定】与' + char.name + '达成「' + rInfo.title + '」规则。', 'info');
        pushIncomingDm(charId, '既然我们定下了「' + rInfo.title + '」，今晚我会按你说的做。');
        playTone('ok'); showToast('已立下长期约定：' + rInfo.title, 'info');
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      function tradeLeverage(recId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId);
        if (!target || target.zone !== state.player.zone) { showToast('要当面归还，先去她在的地方', 'warn'); return; }
        if (busy() || !advanceMinutes(10)) return;
        rec.resolved = true;
        if (target) {
          gainTrust(target, 12);
          target.alert = Math.max(0, target.alert - 12);
          gainDep(target, 6);
          const debt = state.records.find(r => r.type === 'debt' && r.holderId === target.id && !r.resolved);
          if (debt) debt.resolved = true;
          bumpRumor(-4);
          checkEvolution(target);
          pushIncomingDm(target.id, '你真的愿意把这件事压下去？……好，算我欠你一个人情。');
          addLog('【私下交易】你向' + target.name + '归还了把柄筹码，换取了信任与人情。', 'info');
          showToast('已与' + target.name + '归还把柄（10 分钟，信任与依赖上升，警觉下降）', 'info');
        }
        playTone('ok'); saveState(); renderUI();
      }

      function handoverLeverage(recId, toId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId), to = getChar(toId);
        if (!to || to.id === rec.targetId) return;
        if (to.zone !== state.player.zone) { showToast('要当面转交，先去她在的地方', 'warn'); return; }
        if (busy() || !advanceMinutes(10)) return;
        rec.holderId = to.id;
        rec.summary = to.name + '从你手里接过了' + (target ? target.name : '目标') + '的把柄。';
        gainTrust(to, 10); to.alert = clamp100(to.alert - 4); checkEvolution(to);
        if (target) { shiftPair(target.id, to.id, -14); target.alert = clamp100(target.alert + 8); }
        const hintClue = Object.values(ROOM_CLUES).find(c => !state.discoveredClues.includes(c.id));
        if (hintClue) {
          pushIncomingDm(to.id, '你这份东西很有分量。作为回报，去看看' + ROOMS[Object.keys(ROOMS).find(z => ROOM_CLUES[z] === hintClue)].name + '的「' + hintClue.title + '」。');
        } else {
          everyone({ alert: -3 }, rec.targetId);
          pushIncomingDm(to.id, '我收下了。你放心，这几天我会替你留意动静。');
        }
        addLog('【把柄转交】你将' + (target ? target.name : '目标') + '的把柄转交给了' + to.name + '，两人关系生出裂痕。', 'warn');
        showToast('已将把柄转交给' + to.name, 'info');
        levHandoverId = null;
        playTone('ok'); saveState(); renderUI();
      }

      function searchCurrentRoom() {
        if (busy()) { showToast('请先结束当前谈话再调查', 'warn'); return; }
        const clue = ROOM_CLUES[state.player.zone];
        if (!clue) return;
        if (state.discoveredClues.includes(clue.id)) {
          showToast('此处证物已收入背包：' + clue.title, 'info'); return;
        }
        if (!advanceMinutes(15)) return;
        state.discoveredClues.push(clue.id);
        markAlbum('clues', clue.id);
        if (clue.id === 'clue_basement') { state.perks = state.perks || {}; state.perks.hiddenDoorUnlocked = true; }
        addRecord('leverage', 'player', clue.grantLeverageTarget, clue.leverageSummary);
        addLog('【搜查证物 · ' + ROOMS[state.player.zone].name + '】找到「' + clue.title + '」——' + clue.desc, 'info');
        if (clue.id === 'clue_study') {
          pushIncomingDm('gu', '我刚才路过书房，发现书架上的文件夹动过。是你拿的吗？');
        } else if (clue.id === 'clue_basement') {
          addLog('【暗门解锁】依测绘图标注，地下室出现可交互的「壁后暗门」。', 'info');
        }
        spawnRipple(state.player.nx, state.player.ny, '#fbbf24');
        playTone('ok');
        showToast('获得证物：' + clue.title + '（-15分钟）', 'info');
        checkQuest('clue', state.player.zone); evaluateBadges();
        saveState(); renderUI();
      }

      function getDialoguePack(char, step, zoneId) {
        const z = ROOMS[zoneId].name;
        const packs = {
          lin: [
            { expr: '眼神低垂，双手规矩垂在身侧', text: '“在' + z + '吗……如果你确认不会被打扰，我可以听你的安排。只是我们定好的条件，能算数吗？”' },
            { expr: '呼吸轻缓，没有躲开你的视线', text: '“我习惯了按别人画好的线走。只要你不突然打破约定，我不会抗拒。”' },
            { expr: '在昏暗光影中保持沉默配合', text: '林澈没有再开口，只在你每一次停顿确认时微微点头，把主导权交到你手里。' },
            { expr: '缓缓吐出一口气，神情有些恍惚', text: '“结束了吗……刚才我一直听着门外的雨声，生怕有人推门进来。”' },
            { expr: '安静整理好毛衣袖口，抬头看你', text: '“如果明晚你还在，我也可以继续配合你。只要别把我画图纸的事说出去。”' }
          ],
          shen: [
            { expr: '指尖攥紧西装下摆，频频瞥向门口', text: '“在' + z + '聊这些是不是太冒险了？我很少来这种场合……至少先答应我的条件。”' },
            { expr: '压低声音，显得局促而敏感', text: '“等一下，刚才楼梯口好像有动静……你确定顾言不会突然过来吗？”' },
            { expr: '紧绷着肩线，时刻留意你的分寸', text: '沈微显得小心翼翼，全程都在观察你是否真正遵守着事先约定的界限。' },
            { expr: '迅速退开半步，指尖仍在微颤', text: '“先停在这里吧……我得确认没有留下任何容易被看出来的痕迹。”' },
            { expr: '低头整理大衣口袋，目光闪躲', text: '“今晚的事，请务必替我保密。我不想再多一个被人拿捏的理由。”' }
          ],
          gu: [
            { expr: '镜片反着冷光，嘴角挂着克制的笑', text: '“在' + z + '试探我的底线？可以，但你手里那张牌最好真的够分量。”' },
            { expr: '声音沉稳，却暗藏反制锋芒', text: '“控制好分寸和声响。如果让许诺拍到或听到什么，我们俩都收不了场。”' },
            { expr: '始终维持着近乎冷静的自控', text: '顾言没有流露慌乱，反而在每一次交换条件时冷静地评估着你的软肋。' },
            { expr: '从容整理领口，恢复疏离姿态', text: '“契约精神我懂，但如果你刚才越了线，这笔账我会记到明晚。”' },
            { expr: '抬腕看了一眼表盘，语气平淡', text: '“今晚就到这里。至于那份保证金的事，看你接下来怎么收场。”' }
          ],
          xu: [
            { expr: '视线迅速扫过门锁与视野死角', text: '“你选在' + z + '谈，有没有算过这里的暴露风险？我从不做亏本的冒险。”' },
            { expr: '眼神锐利，声音压得极低', text: '“记住我的底线：一旦出现第三个人，一切立刻中止，我不会替任何人兜底。”' },
            { expr: '在高度警觉中保持着危险的平衡', text: '许诺全程耳听八方，在紧绷的风险张力里精准试探着你的真实目的。' },
            { expr: '第一时间查看门外与窗外动静', text: '“还好没惊动其他人。刚才那一瞬间，我差点以为顾言要上来了。”' },
            { expr: '拉紧风衣领口，若有所思地看着你', text: '“你比我想象的更有分寸。如果明晚有新线索，也许我们可以交换一下。”' }
          ],
          jiang: [
            { expr: '双手交叠，微微前倾', text: '“在' + z + '就我们两个？太好了……你想要我怎么做，直接说就好。”' },
            { expr: '指尖无意识地敲着节拍', text: '“我做得对吗？你要是不满意，一定要告诉我。”' },
            { expr: '呼吸跟着你的节奏慢下来', text: '江晚一直看着你的眼睛，像在读一张怕弹错的谱子。' },
            { expr: '急着想先照顾你', text: '“你累不累？……哦，你问我？没有人这样问过我。”' },
            { expr: '把琴谱抱在胸前，舍不得走', text: '“明天你还会来听我弹琴吧？不来也没关系，我就是问问。”' }
          ],
          su: [
            { expr: '晃着酒杯，笑得坦荡', text: '“在' + z + '？好地方。要是有人看见，就请她也喝一杯。”' },
            { expr: '放下酒杯，靠近了半步', text: '“你比酒醒得慢。别急，我喜欢慢慢来的。”' },
            { expr: '收起玩笑，眼神专注', text: '苏棠难得安静下来，只在你停顿的时候，轻轻抬一下眉。' },
            { expr: '懒懒地靠回椅背', text: '“不错，回味很长。”她停了停，“我说的是酒，也不全是。”' },
            { expr: '披上外套，回头看你', text: '“下回换你挑酒。挑错了也没事，我陪你喝完。”' }
          ],
          wen: [
            { expr: '合上笔记，静静等你先说', text: '“你选了' + z + '，也选了这个时间。这两件事里，哪一件是你真正想好的？”' },
            { expr: '目光停在你的手上', text: '“你在紧张。没关系，我也是，只是我藏得比较久。”' },
            { expr: '不再观察，只是在场', text: '温以宁把笔放远了。这一次，她没有打算记录任何东西。' },
            { expr: '缓慢地整理袖扣', text: '“刚才有一刻，我忘了自己在想什么。这很少见。”' },
            { expr: '重新戴好眼镜，神情柔和', text: '“这一页我不会写。算是我送你的。”' }
          ],
          lu: [
            { expr: '背对墙站着，视线越过你看向门', text: '“' + z + '有几个出口，你数过吗？我数过。说吧，你想要什么。”' },
            { expr: '抱着的手臂放了下来', text: '“别试着压我，没用。好好说，我会听。”' },
            { expr: '肩膀一点点松开', text: '陆昭没有让出主导，却在每一次你停下来询问时，点了点头。' },
            { expr: '先去确认了一遍门锁', text: '“没人来过。……你刚才做得还行。”' },
            { expr: '戴上手套，又摘了下来', text: '“走廊我来看。你先走，慢一点，别像做了亏心事。”' }
          ]
        };
        return (packs[char.id] || packs.lin)[step];
      }

      function handleWitness(witnessChar, targetChar, actionLabel) {
        if (state.player.zone === 'basement' && state.perks && state.perks.hiddenDoorReady) {
          state.perks.hiddenDoorReady = false;
          addLog('【暗门庇护】' + witnessChar.name + '推门而入的瞬间，你与' + targetChar.name + '退进了壁后暗门，躲过一次目击。', 'info');
          showToast('暗门庇护生效，躲过' + witnessChar.name + '的目击', 'info');
          playTone('ok');
          return;
        }
        const msg = witnessChar.name + '在' + ROOMS[state.player.zone].name + '撞见了你与' + targetChar.name + '的「' + actionLabel + '」';
        addLog('【目击】' + msg, 'danger');
        addRecord('witness', witnessChar.id, targetChar.id, msg);
        const known = state.records.some(x => x.type === 'leverage' && !x.resolved && x.holderId === witnessChar.id && x.targetId === targetChar.id);
        if (!known) addRecord('leverage', witnessChar.id, targetChar.id, witnessChar.name + '因目击掌握了' + targetChar.name + '的把柄。');
        gainAlert(witnessChar, known ? 4 : 10);
        gainAlert(targetChar, known ? 6 : 14);
        pushIncomingDm(witnessChar.id, '刚才在' + ROOMS[state.player.zone].name + '那一幕我全都看到了。我们最好找时间谈谈。');
        spawnRipple(witnessChar.nx, witnessChar.ny, '#fb7185');
        playTone('danger'); vibrate([45, 35, 65]);
        bumpRumor(14, '有人目击');
        showToast('' + witnessChar.name + '目击了现场！把柄已写入图谱', 'danger');
      }

      function movePlayerTo(zoneId) {
        if (busy()) { showToast('谈话还没结束，暂时不能离开', 'warn'); return; }
        if (zoneId === state.player.zone) return;
        const targetRoom = ROOMS[zoneId];
        if (!targetRoom) return;
        if (targetRoom.isPersonal && targetRoom.owner !== 'player') {
          const owner = getChar(targetRoom.owner);
          if (owner && owner.zone === zoneId && owner.trust < 50 && !willingToMeet(owner) && !(liveInvite() && state.invite.id === owner.id && state.invite.zone === zoneId)) {
            owner.alert = clamp100(owner.alert + 4);
            addLog('【敲门被拒】' + owner.name + '在「' + targetRoom.name + '」内婉拒了你。', 'warn');
            showToast(owner.name + '现在不想让人进她的房间', 'warn');
            playTone('warn'); saveState(); renderUI(); return;
          }
        }
        if (!advanceMinutes(5)) return;
        state.player.zone = zoneId;
        const dst = roomCenter(zoneId, 0);
        state.player.tx = dst.nx; state.player.ty = dst.ny;
        spawnRipple(dst.nx, dst.ny, '#ffffff');
        const followers = [], date = liveInvite();
        // 去赴约时，随行的人会留在原处
        if (date && date.zone === zoneId) {
          const left = state.characters.filter(c => c.following && !c.restrained && c.id !== date.id);
          left.forEach(c => { c.following = false; });
          if (left.length) addLog(left.map(c => c.name).join('、') + '看出你要去见谁，没有跟上来。', 'info');
        }
        state.characters.forEach((c, idx) => {
          if (c.following && !c.restrained) {
            c.zone = zoneId;
            const cDst = roomCenter(zoneId, idx + 1);
            c.tx = cDst.nx; c.ty = cDst.ny;
            followers.push(c.name);
            if (c.trust < 55 && !(c.id === 'lin' && state.rules && state.rules.lin)) c.alert = clamp100(c.alert + 3);
          }
        });
        addLog('前往' + ROOMS[zoneId].name + (targetRoom.isPersonal && targetRoom.owner !== 'player' ? '，' + ownerName(targetRoom) + '的房间' : '') + (followers.length ? '（' + followers.join('、') + '随行）' : '') + '。', 'info');
        updateRainAcoustics();
        rollRoomChance();
        playTone('ok'); saveState(); renderUI();
        meetInvite();
        const only = state.characters.filter(c => c.following && !c.restrained);
        if (only.length === 1) walkScene(only[0].id);
      }

      // 没在谈话时，她们会来找你：越依赖你越常来，正等你回应的更急，警觉高的会避开
      function drawToPlayer(c) {
        if (busy() || c.alert > 78) return 0;
        const company = state.characters.filter(o => o.zone === state.player.zone).length;
        return Math.max(0, 0.1 + c.dependency * 0.003 + (c.craving ? 0.15 : 0) - (c.alert > 60 ? 0.05 : 0)) / (1 + company * 1.5);
      }
      const ENTER_LINES = {
        lin: ['“……我没有打扰你吧？”', '“这间屋子的门，比图纸上窄两厘米。”'],
        shen: ['“原来有人在。那我……可以坐一会儿吗？”', '“外面太安静了，我有点待不住。”'],
        gu: ['“别紧张，我只是路过。”', '“你总能挑到最值钱的位置。”'],
        xu: ['“这里没有别人？那正好。”', '“继续，当我不存在。”'],
        jiang: ['“我听见脚步声，猜是你。”', '“可以只待着，不说话吗？”'],
        su: ['“一个人多没意思，算我一个。”', '“我就知道你在这儿。”'],
        wen: ['“你看起来在等人。”', '“不用起身，我自己找地方坐。”'],
        lu: ['“例行看看。……好吧，也不全是例行。”', '“门没锁。下次记得。”']
      };
      // 走动只跟着游戏时间走：每次推进时间会累积「走动额度」，真实时间流逝不会让她们自己换房间。
      // 额度在没有弹层、没有受惊时才结算，结算后清零；每人一次结算最多走一步。
      const PATROL_PER_MINUTE = 0.35, PATROL_DEBT_MAX = 40;
      function stepNpcPatrol(dt) {
        tickScare(dt);
        if (state.patrolPaused || anyLayer() || (state.negotiation && state.negotiation.scare)) return;
        dt = state.patrolDebt || 0;
        if (dt <= 0) return;
        state.patrolDebt = 0;
        // 人多时各自走动更慢，谈话期间更慢，免得房间里总有人进出
        const speedMult = getMod().patrolSpeed * Math.min(1, 4 / state.characters.length) * (busy() ? 0.35 : 1);
        const zoneIds = PUBLIC_ROOM_IDS;
        state.characters.forEach((c, idx) => {
          if (c.restrained || c.following || (c.standing === 'stay' && !c.tipZone)) return;
          if (inTalk(c.id) || (liveChat() && state.chat.id === c.id)) return;
          const inv = liveInvite();
          if (inv && inv.id === c.id && !inv.knock) return;
          const env = liveEnvy();
          if (env && env.id === c.id) return;
          // 门从里面反锁着，屋里的人不会自己离开
          if (c.zone === state.player.zone && state.lockedRooms[c.zone]) { c.tipZone = null; return; }
          c.patrolCd -= dt * speedMult;
          if (c.patrolCd <= 0) {
            c.patrolCd = 6.0 + Math.random() * 5.0;
            let candidates = zoneIds.filter(z => z !== c.zone);
            if (c.traitKey === 'risk_averse') candidates = candidates.filter(z => z !== 'rooftop');
            if (c.standing === 'avoid') candidates = candidates.filter(z => !state.characters.some(o => o.zone === z && o.alert >= 65));
            candidates = candidates.filter(z => !state.lockedRooms[z] || c.alert > 78);
            if (inv) candidates = candidates.filter(z => z !== inv.zone);
            const tip = c.tipZone && !(inv && inv.zone === c.tipZone) && c.tipZone !== c.zone && (!state.lockedRooms[c.tipZone] || c.tipZone === state.player.zone) ? c.tipZone : null;
            c.tipZone = null;
            if (!tip && candidates.length === 0) return;
            const haunt = HAUNTS[c.id];
            const come = candidates.includes(state.player.zone) && !state.lockedRooms[state.player.zone] && Math.random() < drawToPlayer(c);
            const nextZ = tip || (come ? state.player.zone : candidates.includes(haunt) && Math.random() < 0.28 ? haunt : candidates[Math.floor(Math.random() * candidates.length)]);
            if (state.lockedRooms[nextZ] && nextZ === state.player.zone) {
              addLog('门外传来' + c.name + '轻拧门把的声响，但房门已反锁。', 'warn');
              spawnRipple(ROOMS[nextZ].x + ROOMS[nextZ].w * 0.5, ROOMS[nextZ].y, '#fbbf24');
              playTone('warn'); showToast('' + c.name + '在门外试探，幸好已反锁', 'warn');
              renderUI(); return;
            }
            if (nextZ === state.player.zone && busy() && c.id !== 'lu' && state.rules && state.rules.lu && getChar('lu').zone !== nextZ && !getChar('lu').restrained && Math.random() < 0.5) {
              addLog('陆昭在门口拦下了' + c.name + '。', 'info'); showToast('陆昭替你拦下了' + c.name, 'info'); saveState(); return;
            }
            const left = c.zone === state.player.zone;
            c.zone = nextZ;
            if (left) { addLog(c.name + '离开了' + ROOMS[state.player.zone].name + '。', 'info'); showToast(c.name + '离开了房间', 'info'); }
            if (state.quest && !state.quest.done && state.quest.charId === c.id) renderQuest();
            const p = roomCenter(nextZ, idx + 1);
            c.tx = p.nx; c.ty = p.ny;
            if (c.id === 'gu') maybeGuTip(c);
            if (nextZ === state.player.zone) {
              spawnRipple(p.nx, p.ny, CHAR_COLORS[c.id]);
              if (state.negotiation && state.negotiation.step >= 1 && state.negotiation.step <= 2) {
                witnessNegotiation(c);
              } else if (state.share && state.share.stage === 'during') {
                witnessShare(c);
              } else if (state.orders && state.orders.stage !== 'after') {
                witnessOrders(c);
              } else {
                const lines = ENTER_LINES[c.id], say = lines[Math.floor(Math.random() * lines.length) % lines.length];
                c.patrolCd = 10 + Math.random() * 6;
                addLog(c.name + '走进了' + ROOMS[nextZ].name + '：' + say, 'info');
                if (!busy()) showToast(c.name + '：' + say, 'info');
              }
              saveState(); renderUI();
            } else if (c.id === 'shen' && state.rules && state.rules.shen && Math.random() < 0.65) {
              pushIncomingDm('shen', '按约定报备一下：我刚走到' + ROOMS[nextZ].name + '，走廊暂时没人。');
              saveState(); renderUI();
            } else if (left) { saveState(); renderUI(); }
          }
        });
      }

      function applyRuleEffects() {
        if (state.rules.su) state.items.wine = 2;
        if (state.rules.wen) {
          const top = state.characters.filter(c => c.id !== 'wen').sort((a, b) => b.alert - a.alert)[0];
          top.alert = clamp100(top.alert - 8);
          pushIncomingDm('wen', '和' + top.name + '聊了一会儿。她绷得最紧，现在好些了。');
        }
      }

      // 数值越高越难再涨：60 以上减半，80 以上只剩两成
      function slower(now, n) { return Math.round(n * (now < 60 ? 1 : now < 80 ? 0.5 : 0.2)); }
      // 同一时段反复找同一个人，收获只剩三分之一
      function tired(c) { return c.talkKey === phaseIndex() && c.talks > 1 ? 1 / 3 : 1; }
      // 一个时段里，关系只能走这么远：超出上限的常规涨幅不再计入，免得一晚就到头
      const PHASE_GAIN = { trust: 16, dep: 20 };
      // 新登场的宾客前两个时段更容易升温；第 4、5 晚到来的人加成更高，补回相处时间
      function freshBoost(c) {
        const d = phaseIndex() - Number(c.metAt);
        if (!Number.isFinite(d) || d < 0 || d > 1) return 1;
        const g = GUESTS.find(x => x.id === c.id);
        if (!g) return 1;
        return g.night >= 4 ? 3 : 2;
      }
      function paced(c, k, n) {
        if (c.gainKey !== phaseIndex()) { c.gainKey = phaseIndex(); c.gained = { trust: 0, dep: 0 }; }
        const got = c.gained[k], free = Math.max(0, Math.min(n, PHASE_GAIN[k] * (recalls(c.id) ? 1.5 : 1) * freshBoost(c) - got));
        c.gained[k] = got + n;
        return free;
      }
      function gainTrust(c, n) { c.trust = clamp100(c.trust + slower(c.trust, paced(c, 'trust', n * tired(c)))); }
      function gainAlert(c, n) { c.alert = clamp100(c.alert + slower(c.alert, n)); }

      // 每过一个时段，没有债务的人会慢慢放松；信任越高，能放松到越低
      // 陆昭初始警觉最高，又最晚到；信任她以后让她能放松到和许诺差不多的程度
      const CALM = { lin: 20, shen: 48, gu: 55, xu: 68, lu: 46 };
      function settleAlert() {
        state.characters.forEach(c => {
          if (openDebts(c.id).length) return;
          const base = CALM[c.id] ?? GUESTS.find(g => g.id === c.id).alert;
          const rest = Math.max(10, base - Math.max(0, c.trust - 40) * 0.6 - bondTier(c.id) * 6);
          if (c.alert > rest) c.alert = Math.round(c.alert - (c.alert - rest) * 0.4);
        });
      }

      function clamp100(v) { return Math.max(0, Math.min(100, v)); }
      function openDebts(charId) { return state.records.filter(r => r.type === 'debt' && r.holderId === charId && !r.resolved); }

      // 是否愿意单独赴约 / 随行（私信约见与邀请跟随共用）
      function willingToMeet(char) {
        return !!(char.id === 'lin' && state.rules && state.rules.lin) ||
          char.trust + char.dependency - char.alert - openDebts(char.id).length * 10 >= 25 ||
          getPlayerLeverages(char.id).length > 0;
      }


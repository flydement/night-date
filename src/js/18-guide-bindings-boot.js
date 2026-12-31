      // 新手引导：一次只提示一件事，做完自动换下一条
      const GUIDE = [
        { text: '点画面里发光的物件，看看这里藏着什么', done: () => state.discoveredClues.length > 0 },
        { text: '点一位宾客，和她谈一谈', done: () => state.records.some(x => x.type === 'intimacy') || !!state.negotiation },
        { text: '有人发来消息。去私信里回应她', done: () => Object.values(state.dmThreads).some(x => x.msgs.some(m => m.from === 'me')) },
        { text: '去书房、琴房或地下室，反锁房门，再谈会更安全', done: () => Object.values(state.lockedRooms).some(Boolean) },
        { text: '准备好了，就结束今晚', done: () => state.night > 1 }
      ];
      // 新手引导结束后的情境提示：每条只在用得上的时候出现一次，用过或点「跳过」就不再出现
      const TIPS = [
        { id: 'chance', text: '房间里有一件小事等你。点「去看看」，态度没有对错，只看她习惯怎样被对待', when: () => !!liveChance() && !busy() },
        { id: 'gift', text: '带着东西时，谈话页可以送礼。每个人喜好不同，送过才知道', when: () => !busy() && Object.keys(GIFT_ITEMS).some(k => (state.items[k] || 0) > 0) && state.characters.some(c => c.zone === state.player.zone && !c.restrained) },
        { id: 'pause', text: '想先说几句话？节奏里的「停一停」会让气氛放缓，她也更信你', when: () => !!state.negotiation && state.negotiation.step === 2 && !state.negotiation.pace },
        { id: 'swipe', text: '在手机上，左右滑动可以切换老宅、私信、关系和档案', when: () => state.night >= 2 && !busy() },
        { id: 'codex', text: '档案里有「图鉴」，记着你见过的人、她们的喜好，和你做过的选择', when: () => state.night >= 2 && !busy() && loadAlbum().gifts && loadAlbum().gifts.length > 0 }
      ];
      let guideTip = null;
      function markTip(id) { if (!state.tipsSeen || !state.tipsSeen[id]) state.tipsSeen = Object.assign({}, state.tipsSeen, { [id]: true }); }
      function renderGuide() {
        if (state.night > 1) state.guideStep = GUIDE.length;
        while ((state.guideStep || 0) < GUIDE.length && GUIDE[state.guideStep || 0].done()) state.guideStep = (state.guideStep || 0) + 1;
        // 她正等着你赴约时，先不插话
        const step = liveInvite() && state.invite.first ? null : GUIDE[state.guideStep || 0];
        guideTip = null;
        let shown = step;
        if (!step && state.guideStep >= GUIDE.length && !(liveInvite() && state.invite.first)) {
          guideTip = TIPS.find(t => !(state.tipsSeen && state.tipsSeen[t.id]) && t.when()) || null;
          shown = guideTip;
        }
        document.getElementById('guide').classList.toggle('hidden', !shown);
        if (shown) document.getElementById('guideText').textContent = shown.text;
      }

      // 每种场面第一次出现时，在选项下方解释一句
      const TALK_TIPS = {
        talk: '配合到 55 才能继续。每种说法在同一阶段只管用一次；答应的条件要守住，违背会成为债务。亲近之后可选动作、节奏、道具和场面，都要她点头，随时可以停下。',
        scare: '声响越低越安全，反锁房门也有帮助。线烧完之前，选一个。',
        share: '两个人都可以随时停下。有人迟疑时，先问她。',
        orders: '她可以拒绝任何一条。尊重她的“不”，她会更信任你；强迫会让约定作废。'
      };
      function renderTalkTip() {
        const kind = state.negotiation ? (state.negotiation.scare ? 'scare' : 'talk') : state.share ? 'share' : state.orders ? 'orders' : null;
        if (!state.tipsDone) state.tipsDone = state.records.some(x => x.type === 'intimacy') ? ['talk'] : [];
        if (state.tipNow && state.tipNow !== kind) { state.tipsDone.push(state.tipNow); state.tipNow = null; }
        const show = kind && !state.tipsDone.includes(kind);
        if (show) state.tipNow = kind;
        document.getElementById('talkTip').classList.toggle('hidden', !show);
        if (show) document.getElementById('talkTip').textContent = TALK_TIPS[kind];
      }

      const logSearch = document.getElementById('logSearch');
      const logsList = document.getElementById('logsList');
      function renderLogs() {
        const query = logSearch.value.trim().toLowerCase();
        const matches = state.logs.filter(l => {
          if (state.logFilter === 'danger' && !['danger', 'warn'].includes(l.level)) return false;
          if (state.logFilter === 'info' && l.level !== 'info') return false;
          return (l.timeLabel + ' ' + l.text).toLowerCase().includes(query);
        });
        document.getElementById('logCount').textContent = matches.length + ' / ' + state.logs.length;
        logsList.replaceChildren(...matches.map(l => {
          const row = document.createElement('div');
          row.className = 'log ' + l.level;
          row.appendChild(document.createElement('small')).textContent = l.timeLabel;
          row.append(l.text);
          return row;
        }));
        if (!matches.length) {
          const empty = logsList.appendChild(document.createElement('p'));
          empty.className = 'empty';
          empty.textContent = query ? '没有匹配的经过，试试其他关键词或分类。' : '暂无记录。';
        }
        document.querySelectorAll('.log-filter-btn').forEach(b => {
          const active = b.dataset.logFilter === state.logFilter;
          b.classList.toggle('on', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }
      logSearch.oninput = () => { logsList.scrollTop = 0; renderLogs(); };

      const $id = id => document.getElementById(id);
      const activeLeverages = () => state.records.filter(x => x.type === 'leverage' && !x.resolved);
      // 关系页：关系图、把柄、人物档案。只在关系页可见时调用
      function renderNetworkTab() {
        const $ = $id, activeLevs = activeLeverages(), kept = loadKeep();
        renderNetworkSvg();

        const shownLevs = state.levFilter === 'mine' ? activeLevs.filter(x => x.holderId === 'player') : activeLevs;
        const levList = $('leverageActionList');
        levList.innerHTML = shownLevs.length ? '' : '<p class="empty">' + (state.levFilter === 'mine' ? '你手里目前没有把柄。' : '还没有人的把柄。') + '</p>';
        shownLevs.forEach(rec => {
          const row = document.createElement('div');
          row.className = 'item';
          const hidNote = rec.hiddenIn && ROOMS[rec.hiddenIn] ? '（藏于' + ROOMS[rec.hiddenIn].name + '）' : '';
          row.innerHTML = '<div><p>' + rec.summary.replace(/^[^：]{2,6}：/, '') + (hidNote ? '<span class="brass">' + hidNote + '</span>' : '') + '</p></div>';
          if (rec.holderId === 'player' && !rec.hiddenIn) {
            if (levHandoverId === rec.id) {
              const pick = document.createElement('div');
              pick.className = 'pair'; pick.style.flexWrap = 'wrap'; pick.style.gap = '10px 14px';
              state.characters.filter(c => c.id !== rec.targetId).forEach(c => {
                const b = document.createElement('button');
                b.type = 'button'; b.textContent = '交给' + c.name;
                b.addEventListener('click', () => handoverLeverage(rec.id, c.id));
                pick.appendChild(b);
              });
              const cancel = document.createElement('button');
              cancel.type = 'button'; cancel.className = 'soft'; cancel.textContent = '取消';
              cancel.addEventListener('click', () => { levHandoverId = null; renderUI(); });
              pick.appendChild(cancel);
              row.firstChild.appendChild(pick);
            } else {
              const pair = document.createElement('div');
              pair.className = 'pair';
              [['归还换信任', '', () => tradeLeverage(rec.id)], ['转交', '', () => { levHandoverId = rec.id; renderUI(); }], ['公开', 'rose', () => leakLeverage(rec.id)]].forEach(([t, cls, fn]) => {
                const b = document.createElement('button');
                b.type = 'button'; b.className = cls; b.textContent = t;
                b.addEventListener('click', fn);
                pair.appendChild(b);
              });
              row.firstChild.appendChild(pair);
            }
          }
          levList.appendChild(row);
        });

        setHTML($('charDossierList'), state.characters.map(c => {
          const pr = CHAR_PRIVATE_ROOMS[c.id];
          const mems = (state.memories && state.memories[c.id]) || [];
          const memHtml = mems.length ? '<p class="note" style="margin-top:4px">' + mems.slice(0, 2).map(m => '· ' + m).join('<br>') + '</p>' : '';
          const fresh = freshBoost(c) > 1 ? ' <span class="brass">初来乍到</span>' : '';
          return '<div class="item" style="align-items:flex-start"><button type="button" class="face" data-portrait="' + c.id + '" aria-label="查看' + c.name + '立绘"><img class="face" src="' + ASSETS.chars[c.id] + '" alt="" /></button><div><h3>' + c.name + '<small>' + c.role + ' · ' +
          (c.evolvedTrait ? c.trait + ' → ' + c.evolvedTrait : c.trait) + (pr ? ' · ' + pr.name : '') + fresh + '</small></h3><p>' + c.bio + '</p>' + memHtml + statsHtml(c) + '<p class="note fate-hint" style="margin-top:4px">天亮以前 · ' + fateHint(c) + '</p>' + (bondTier(c.id) ? '<p class="note" style="margin-top:4px">亲近 ' + bondOf(c.id).n + ' 次 · ' + BOND_NAMES[bondTier(c.id)] + '</p>' : '') + (storyOf(c).step ? '<button type="button" class="reread" data-reread="' + c.id + '">' + storyHint(c) + ' · 重读</button>' : '<p class="note" style="margin-top:4px">' + storyHint(c) + '</p>') + '<button type="button" class="reread" data-keep="' + c.id + '">回忆 ' + keepCount(c.id, kept) + ' / ' + KEEP.length + '</button></div></div>';
        }).join(''));
      }

      // 档案页：路线、调查、证物、图鉴、徽章、经过、跨晚记录。只在档案页可见时调用
      function renderArchiveTab() {
        const $ = $id, activeLevs = activeLeverages(), kept = loadKeep();
        const route = computeRouteEval();
        $('routeBadge').textContent = route.title;
        $('routeDesc').textContent = route.desc;
        $('archiveStats').textContent = '风声 ' + (state.rumor || 0) + ' · 证物 ' + state.discoveredClues.length + '/' + Object.keys(ROOM_CLUES).length + ' · 越界与债务 ' + state.records.filter(x => x.type === 'transgression' || (x.type === 'debt' && !x.resolved)).length + ' · 把柄 ' + activeLevs.length;
        setHTML($('cluesFoundList'), state.discoveredClues.map(cid => {
          const c = Object.values(ROOM_CLUES).find(x => x.id === cid);
          return c ? '<div class="item"><div><h3>' + c.title + '</h3><p>' + c.desc + '</p><p class="note">' + c.effectText + '</p></div></div>' : '';
        }).join('') || '<p class="empty">还没有找到证物。</p>');

        renderCodex();
        const alb = loadAlbum();
        const badgeNames = BADGES.filter(b => (alb.badges || []).includes(b.id)).map(b => b.label);
        setHTML($('albumView'), '<div class="album-box">' +
          '<div class="album-card"><b>证物收集</b><strong>' + alb.clues.length + ' / ' + Object.keys(ROOM_CLUES).length + '</strong></div>' +
          '<div class="album-card"><b>夜末事件</b><strong>' + alb.events.length + ' / ' + NIGHT_EVENTS.length + '</strong></div>' +
          '<div class="album-card"><b>成就徽章</b><strong>' + badgeNames.length + ' / ' + BADGES.length + '</strong></div>' +
          '<div class="album-card"><b>她们的心事</b><strong>' + (alb.stories || []).length + ' / 24</strong></div>' +
          '<div class="album-card"><b>回忆</b><strong>' + Object.keys(ASSETS.chars).reduce((s, id) => s + keepCount(id, kept), 0) + ' / 96</strong></div>' +
          '<div class="album-card"><b>终局路线</b><strong>' + alb.endings.length + ' 项</strong></div>' +
          '<div class="album-card full"><b>已解锁徽章</b><span>' + (badgeNames.length ? badgeNames.join(' · ') : '尚未解锁') + '</span></div>' +
          '<div class="album-card full"><b>过场剪影 · ' + alb.moments.length + ' 幕</b><span>' + (alb.moments.length ? alb.moments.join('、') : '尚未解锁') + '</span></div>' +
          (alb.endings.length ? '<div class="album-card full"><b>已达成终局</b><span>' + alb.endings.join('、') + '</span></div>' : '') +
          '</div>');

        renderLogs();
        const typeLabels = { intimacy: '往来', share: '分享', order: '指令', debt: '债务', restraint: '限制', witness: '目击', transgression: '越界', leverage: '把柄' };
        setHTML($('recordsList'), state.records.map(x => '<div class="log"><small>第' + x.night + '晚 · ' + (typeLabels[x.type] || x.type) + (x.resolved ? ' · 已结' : '') + '</small>' + x.summary + '</div>').join(''));
      }

      let renderedGame;
      let renderedTab;
      const tabOffsets = new Map();
      let wasTalking = false;
      // ===== renderUI 的各个部分：每块只管一片界面 =====
      // 随身物品与已布置的房间状态，按显示顺序排列
      const HELD_ITEMS = [['wine', '红酒'], ['coffee', '咖啡'], ['flower', '花束'], ['noisebox', '白噪音器'], ['sheetmusic', '旧唱片'], ['book', '旧书'], ['tea', '热茶'], ['scarf', '围巾'], ['shell', '贝壳']];
      const PERK_NOTES = [['studyDimmed', '书房已调暗'], ['dim_bar', () => ROOMS.bar.name + '已调暗'], ['dim_gaming', () => ROOMS.gaming.name + '已调暗'], ['poolDimmed', '池灯已调暗'], ['curtainDrawn', '露台已拉帘'], ['basementSoundproof', '地下室已隔音'], ['hiddenDoorReady', '暗门庇护就绪'], ['rooftopScouted', '已知天台盲区']];
      function renderHud() {
        const $ = id => document.getElementById(id);
        const clockText = dayLabel() + ' ' + formatClock(state.minutes), modText = getMod().label;
        $('hudClockBadge').textContent = clockText;
        $('hudClockBadge').setAttribute('aria-label', clockText + '，查看剩余行动时间');
        $('hudModifierBadge').textContent = modText;
        $('hudModifierBadge').setAttribute('aria-label', modText + '，查看今夜天气');
        $('viewModeLabel').textContent = state.viewMode === 'cinematic' ? '实景' : '平面图';
        $('toneLabel').textContent = state.intenseTone ? '浓郁' : '克制';
        $('immersiveLabel').textContent = state.immersive ? '关' : '开';
        $('menuSummary').textContent = (saveFailed ? '未保存 · ' : '') + dayLabel() + ' · 风声 ' + (state.rumor || 0) + ' · 证物 ' + state.discoveredClues.length + '/' + Object.keys(ROOM_CLUES).length + ' · 委托 ' + (state.questsDone || 0);
        $('btnMaxRelations').disabled = busy();
        $('maxRelationsHint').textContent = busy() ? '请先结束当前互动' : '已登场 ' + state.characters.length + ' 人：信任、依赖 100 · 警觉 0；不代替本人同意';
        $('calmLabel').textContent = state.calmMode ? '关' : '开';
        $('momentsLabel').textContent = state.momentsOff ? '关' : '开';
        $('soundLabel').textContent = state.soundEnabled ? '开' : '关';
        $('btnTogglePausePatrol').textContent = state.patrolPaused ? '恢复走动' : '暂停走动';
      }
      // 面对面叙事：以当前房间实景和现有肖像呈现人物身份，
      // 淡出只保留会动的环境；结算恢复大幅肖像与缓慢运镜，不叠加具体身体动作。
      function renderInteractionCast(room, n, s, o) {
        const cast = document.getElementById('interactionCast');
        const stage = document.getElementById('cinematicStageBox');
        const ids = o || n?.scare ? [] : n ? [n.targetId] : s ? [s.a, s.b] : [];
        const people = [...new Set(ids)].filter(id => Object.hasOwn(ASSETS.chars, id) && getChar(id));
        const blocked = n && (n.forced || n.crossed || n.stopped) || s && (s.crossed || s.stopped) || people.some(id => getChar(id).restrained);
        const privateFrame = n?.step === 2 || s?.stage === 'during';
        const closingFrame = n?.step === 3 || s?.stage === 'after';
        const mode = !people.length || blocked ? '' : privateFrame ? 'fade' : closingFrame ? 'outro' : 'dialogue';
        stage.classList.toggle('portrait-scene', !!mode);
        stage.classList.toggle('portrait-fade', mode === 'fade');
        stage.classList.toggle('portrait-outro', mode === 'outro');
        cast.classList.toggle('hidden', !mode);
        if (!mode) {
          if (cast.dataset.key) { cast.dataset.key = ''; cast.dataset.shot = ''; cast.replaceChildren(); }
          return false;
        }
        const key = [room.id, state.phase, mode, ...people].join(':');
        // 心率、数值更新时不重建肖像；只在换场、换人或分镜变化时淡入。
        if (cast.dataset.key !== key) {
          cast.dataset.key = key;
          cast.dataset.shot = mode;
          cast.replaceChildren();
          const title = cast.appendChild(document.createElement('div'));
          title.className = 'interaction-kicker';
          title.textContent = room.name + ' · ' + (mode === 'fade' ? '流动光影' : mode === 'outro' ? '余韵' : '面对面');
          if (mode !== 'dialogue') {
            const atmosphere = cast.appendChild(document.createElement('div'));
            atmosphere.className = 'interaction-atmosphere';
            atmosphere.appendChild(document.createElement('i'));
            atmosphere.appendChild(document.createElement('i'));
          }
          if (mode === 'fade') return true;
          const photos = cast.appendChild(document.createElement('div'));
          photos.className = 'interaction-photos' + (people.length > 1 ? ' interaction-duo' : '');
          for (const id of people) {
            const frame = photos.appendChild(document.createElement('div'));
            frame.className = 'interaction-person';
            const img = frame.appendChild(document.createElement('img'));
            img.src = ASSETS.chars[id];
            img.alt = '';
            img.decoding = 'async';
          }
        }
        return true;
      }

      function renderCaption(r, talking) {
        const $ = id => document.getElementById(id);
        const s = state.share, o = state.orders, n = state.negotiation;
        const exp = computeExposure(r.id);
        if (s) {
          $('sceneZoneName').textContent = getChar(s.a).name + '与' + getChar(s.b).name;
          $('sceneAtmosphereText').textContent = SHARE_MODES[s.mode] + '，在' + r.name;
          $('sceneExposurePct').textContent = '暴露 ' + exp + '%';
        } else if (o) {
          const c = getChar(o.id);
          $('sceneZoneName').textContent = c.name;
          $('sceneAtmosphereText').textContent = c.restrained ? '行动受限，仍可随时说不' : '她随时可以说不';
          $('sceneExposurePct').textContent = '指令 · 暴露 ' + exp + '%';
        } else if (n) {
          const bpm = Math.min(126, Math.round(68 + n.tension * 0.42 + n.step * 5 + (getChar(n.targetId).alert > 65 ? 8 : 0)));
          $('sceneZoneName').textContent = getChar(n.targetId).name;
          $('sceneAtmosphereText').textContent = n.expr;
          $('sceneExposurePct').textContent = STEP_NAMES[n.step] + ' · 心率 ' + bpm;
        } else {
          $('sceneZoneName').innerHTML = r.name + '<span class="priv-tag ' + r.privacy + '">' + (r.isPersonal ? (r.owner === 'player' ? '你的房间' : ownerName(r) + '的房间') : PRIVACY_LABEL[r.privacy]) + '</span>';
          const hereChars = state.characters.filter(c => c.zone === r.id);
          let banter = '';
          if (hereChars.length >= 2) {
            for (let i = 0; i < hereChars.length && !banter; i++) {
              for (let j = i + 1; j < hereChars.length; j++) {
                if (pairScore(hereChars[i].id, hereChars[j].id) >= 6) {
                  banter = hereChars[i].name + '与' + hereChars[j].name + '正聊得投机。';
                  break;
                }
              }
            }
          }
          $('sceneAtmosphereText').textContent = state.phase === 'day' && r.atmoDay ? r.atmoDay : r.atmo;
          $('sceneBanter').textContent = banter; $('sceneBanter').classList.toggle('hidden', !banter);
          $('sceneExposurePct').textContent = (state.lockedRooms[r.id] ? '已反锁 · ' : '') + '暴露 ' + exp + '%';
        }
        $('sceneExposurePct').className = !talking && exp >= 65 ? 'rose' : '';
      }
      function renderHotspots(r, talking) {
        const $ = id => document.getElementById(id);
        const hsLayer = $('hotspotLayer');
        const key = JSON.stringify([r.id, talking, state.perks.hiddenDoorUnlocked, state.hiddenCache?.[r.id],
          dutyRoomFound(), state.dutyRoom, state.exploredRooms, state.discoveredClues]);
        if (hsLayer.dataset.layout === key) return;
        hsLayer.dataset.layout = key;
        hsLayer.innerHTML = '';
        if (!talking) (ROOM_HOTSPOTS[r.id] || []).filter(hs => !hs.req || (hs.req === 'hiddenDoor' && state.perks && state.perks.hiddenDoorUnlocked) || (hs.req === 'hasHidden' && state.hiddenCache && state.hiddenCache[r.id] > 0) || (hs.req === 'dutyRoom' && dutyRoomFound())).forEach(hs => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.style.left = hs.x; btn.style.top = hs.y;
          const isDone = (hs.action === 'search' && ROOM_CLUES[r.id] && state.discoveredClues.includes(ROOM_CLUES[r.id].id)) ||
            (hs.action === 'explore_private' && (state.exploredRooms || []).includes(r.id)) || (hs.action === 'duty_room' && state.dutyRoom === 'open');
          btn.className = 'spot' + (isDone ? ' done' : '');
          btn.textContent = hs.label;
          btn.addEventListener('click', () => {
            if (hs.action === 'search') searchCurrentRoom();
            else if (hs.action === 'blackout') triggerManualBlackout();
            else if (hs.action !== 'inspect') handleHotspotSpecial(hs.action);
            else { playTone('ok'); showToast(hs.msg, 'info'); addLog('【观察 · ' + r.name + '】' + hs.msg, 'info'); saveState(); renderUI(); }
          });
          hsLayer.appendChild(btn);
        });
      }
      function renderRoomPills(r) {
        const $ = id => document.getElementById(id);
        const pillsEl = $('quickRoomPills');
        const key = JSON.stringify([r.id, state.characters.map(c => [c.id, c.zone]), state.hiddenCache]);
        if (pillsEl.dataset.layout === key) return;
        pillsEl.dataset.layout = key;
        pillsEl.innerHTML = '';
        PUBLIC_ROOM_IDS.forEach(zid => {
          const cnt = state.characters.filter(c => c.zone === zid).length;
          const b = document.createElement('button');
          b.type = 'button'; b.className = zid === r.id ? 'on' : '';
          b.innerHTML = ROOMS[zid].name + (cnt ? '<sup>' + cnt + '</sup>' : '');
          b.addEventListener('click', () => movePlayerTo(zid));
          pillsEl.appendChild(b);
        });

        const privEl = $('privateRoomPills');
        privEl.innerHTML = '';
        ['room_player', ...state.characters.map(c => 'room_' + c.id).filter(zid => ROOMS[zid])].forEach(zid => {
          const rm = ROOMS[zid];
          const cnt = state.characters.filter(c => c.zone === zid).length;
          const hid = (state.hiddenCache && state.hiddenCache[zid]) || 0;
          const b = document.createElement('button');
          b.type = 'button'; b.className = zid === r.id ? 'on' : '';
          const mine = rm.owner === 'player', home = state.characters.some(c => c.id === rm.owner && c.zone === zid);
          b.innerHTML = rm.name + '<small class="' + (cnt ? 'in' : '') + '">' + (mine ? '可以小憩' : ownerName(rm) + '的房间') + (home ? ' · 她在' : cnt ? ' · ' + cnt + ' 人' : '') + (hid ? ' · 藏' + hid : '') + '</small>';
          b.addEventListener('click', () => { homeFold = null; movePlayerTo(zid); });
          privEl.appendChild(b);
        });
      }
      function renderHeldItems() {
        const $ = id => document.getElementById(id);
        const items = state.items || {}, perks = state.perks || {};
        const held = HELD_ITEMS.filter(([k]) => items[k] > 0).map(([k, name]) => name + ' ' + items[k]);
        const totalHid = state.records.filter(x => x.type === 'leverage' && !x.resolved && x.hiddenIn).length;
        if (totalHid > 0) held.push('已藏隐私 ' + totalHid);
        PERK_NOTES.forEach(([k, note]) => { if (perks[k]) held.push(typeof note === 'function' ? note() : note); });
        $('activeItemsBar').classList.toggle('hidden', !held.length);
        $('activeItemsBar').innerHTML = held.join(' · ');
      }
      function renderPresentChars(r, talking) {
        const $ = id => document.getElementById(id);
        const pList = $('presentCharsList');
        const present = state.characters.filter(c => c.zone === r.id);
        pList.innerHTML = present.length ? '' : '<p class="empty">这里没有别人。可以查看画面中的物件，或在私信里约人过来。</p>';
        present.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'item'; b.dataset.openChar = c.id; b.disabled = talking;
          const tags = [c.evolvedTrait || c.trait];
          if (c.restrained) tags.push('受限'); else if (c.following) tags.push('随行');
          if (c.standing) tags.push(dueCheck(c) ? '等你检查' : STANDING[c.standing].title);
          if (c.craving) tags.push('在等你');
          if (liveEnvy() && state.envy.id === c.id) tags.push('在吃醋');
          if (dreamReady(c)) tags.push('好像记得你'); else if (soreReady(c)) tags.push('在怕你');
          if (storyReady(c) || letterReady(c)) tags.push('有话想说');
          if (state.dmThreads[c.id] && state.dmThreads[c.id].unread > 0) tags.push('新私信');
          if (openDebts(c.id).length) tags.push('欠她 ' + openDebts(c.id).length + ' 笔');
          b.innerHTML = '<img class="face' + (c.restrained ? ' held' : '') + '" src="' + ASSETS.chars[c.id] + '" alt="" /><div><h3>' + c.name + '<small>' + tags.join(' · ') + '</small></h3>' + statsHtml(c) + '</div>';
          b.addEventListener('click', () => openActionSheet(c.id));
          pList.appendChild(b);
        });
      }

      function renderUI() {
        const focusPath = captureFocusPath();
        const r = ROOMS[state.player.zone];
        const n = state.negotiation;
        const $ = id => document.getElementById(id);
        if (renderedGame !== state) {
          renderedGame = state;
          renderedTab = null;
          tabOffsets.clear();
          logSearch.value = '';
          logsList.scrollTop = 0;
          dmDivertOpen = false;
        }
        if (renderedTab) tabOffsets.set(renderedTab, window.scrollY);
        const isDayPhase = state.phase === 'day';
        $('appShell').classList.toggle('is-day', isDayPhase);
        document.body.classList.toggle('is-day', isDayPhase);
        renderHud();
        renderExtras();
        if (!busy() && state.activeTab === 'scene') renderQuest();

        // 谈话时只留人物、台词与选项
        const s = state.share, o = state.orders, talking = !!(n || s || o);
        $('appShell').classList.toggle('talking', talking && state.activeTab === 'scene');
        if (talking && !wasTalking) { state.activeTab = 'scene'; $('appShell').classList.add('talking'); tabOffsets.set('scene', 0); window.scrollTo(0, 0); }
        wasTalking = talking;
        const showMap = state.viewMode === 'map' && !talking;
        const wasMapHidden = $('canvasStageBox').classList.contains('hidden');
        $('cinematicStageBox').classList.toggle('hidden', showMap);
        $('canvasStageBox').classList.toggle('hidden', !showMap);
        if (showMap && wasMapHidden) setTimeout(resizeCanvas, 20);
        const bgKey = r.bgScene || r.id;
        $('cinematicStageBox').classList.toggle('talk', !!(n || o));
        $('cinematicStageBox').classList.toggle('day-src', !talking && ['garden', 'pool', 'kitchen', 'balcony'].includes(bgKey));
        $('cinematicStageBox').classList.toggle('dark', !talking && state.modifierId === 'blackout');
        $('cinematicStageBox').dataset.fx = ROOM_FX[r.id] || '';
        const moodChar = n ? getChar(n.targetId) : null;
        $('cinematicStageBox').dataset.mood = moodChar ? (moodChar.alert >= 65 ? 'tense' : moodChar.trust >= 70 ? 'warm' : '') : '';
        const realistic = renderInteractionCast(r, n, s, o);
        const src = realistic ? ASSETS.scenes[bgKey] || ASSETS.scenes.living : n || o ? ASSETS.chars[n ? n.targetId : o.id] : ASSETS.scenes[bgKey];
        if ($('sceneBgImg').getAttribute('src') !== src) $('sceneBgImg').src = src;

        renderCaption(r, talking);
        if (state.activeTab === 'scene') {
          renderHotspots(r, talking);
          if (!talking) renderRoomPills(r);
        }

        const lockBtn = $('btnToggleDoorLock');
        lockBtn.classList.toggle('hidden', !r.lockable);
        lockBtn.textContent = state.lockedRooms[r.id] ? '解除反锁' : '反锁房门';
        $('btnAdvancePhase').textContent = state.phase === 'night' ? '结束今晚' : '等到入夜';

        renderHeldItems();

        $('negotiationPanel').classList.toggle('hidden', !talking);
        if (talking) renderRoomGuests($('talkGuests'));
        if (n) renderNegotiation();
        else if (talking) { if (s) renderShare(); else renderOrders(); $('btnNegQuickLock').classList.toggle('hidden', !(r.lockable && !state.lockedRooms[r.id])); }

        if (!(state.negotiation && state.negotiation.scare)) $('appShell').classList.remove('tense');
        if (!busy()) setHero('');
        renderGuide();
        renderTalkTip();
        renderInvite();
        renderChance();
        if (!talking && state.activeTab === 'scene') renderPresentChars(r, talking);

        $('loopBox').classList.toggle('hidden', !state.dawnEnded); if (state.dawnEnded) $('loopNote').textContent = loopHint();
        // 关系与档案只在可见时重建：其余时候只更新标签上的提示，省下手机上的重绘
        if (state.activeTab === 'network') renderNetworkTab();
        renderCases();
        if (state.activeTab === 'archive') renderArchiveTab();

        rememberReadingPosition();
        [['tabScene', 'scene'], ['tabMessages', 'messages'], ['tabNetwork', 'network'], ['tabArchive', 'archive']].forEach(([id, k]) => $(id).classList.toggle('hidden', state.activeTab !== k));
        renderDmTab();
        if (renderedTab !== state.activeTab) {
          renderedTab = state.activeTab;
          window.scrollTo(0, tabOffsets.get(renderedTab) || 0);
        }
        document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.toggle('on', b.dataset.tab === state.activeTab));
        document.querySelectorAll('.lev-filter-btn').forEach(b => b.classList.toggle('on', b.dataset.levFilter === (state.levFilter || 'all')));
        restoreFocusPath(focusPath);
      }

      document.addEventListener('DOMContentLoaded', () => {
        canvas = document.getElementById('mansionCanvas');
        ctx = canvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        canvas.addEventListener('click', e => {
          const rect = canvas.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width;
          const ny = (e.clientY - rect.top) / rect.height;
          const hit = Object.values(ROOMS).find(r => nx >= r.x && nx <= r.x + r.w && ny >= r.y && ny <= r.y + r.h);
          if (hit) movePlayerTo(hit.id);
        });
        if (animId) cancelAnimationFrame(animId);
        animId = requestAnimationFrame(drawCanvas);
        renderUI();
        document.getElementById('loading').remove();
      });

      document.getElementById('hudClockBadge').addEventListener('click', () => {
        const left = Math.max(0, PHASE_LIMIT - state.minutes);
        showToast(dayLabel() + '剩余行动时间：' + left + ' 分钟（至 ' + formatClock(PHASE_LIMIT) + '）', left <= 45 ? 'warn' : 'info');
      });
      const modBadge = document.getElementById('hudModifierBadge');
      modBadge.style.cursor = 'pointer';
      modBadge.addEventListener('click', () => {
        const m = getMod();
        showToast(m.label + '：' + m.desc, 'info');
      });
      document.getElementById('btnToggleViewMode').addEventListener('click', () => { state.viewMode = state.viewMode === 'cinematic' ? 'map' : 'cinematic'; saveState(); renderUI(); });
      document.getElementById('btnToggleTone').addEventListener('click', () => { state.intenseTone = !state.intenseTone; showToast(state.intenseTone ? '已切换为「浓郁」氛围模式' : '已切换为「克制」氛围模式', 'info'); saveState(); renderUI(); });
      document.getElementById('btnToggleImmersive').addEventListener('click', () => { state.immersive = !state.immersive; showToast(state.immersive ? '已隐藏事件选项的具体数值' : '已显示事件选项的具体数值', 'info'); saveState(); renderUI(); });
      document.getElementById('btnQuestCheck').onclick = () => {
        const q = state.quest;
        if (!q || q.done || busy()) return;
        const zone = questZone(q);
        if (zone !== state.player.zone) return movePlayerTo(zone);
        if (q.kind === 'lock') return toggleDoorLock();
        if (q.kind === 'clue') return searchCurrentRoom();
        if (q.kind === 'coffee' && !state.items.coffee) return handleHotspotSpecial('brew_coffee');
        if (q.kind !== 'visit' && q.kind !== 'coffee') return;
        const c = getChar(q.charId);
        if (c.restrained) return showToast('她现在行动受限，请先解除限制', 'warn');
        const cost = q.kind === 'visit' ? 10 : 5;
        if (state.minutes + cost > PHASE_LIMIT) return showToast('本时段剩余时间不足', 'warn');
        if (!advanceMinutes(cost)) return;
        if (q.kind === 'coffee') state.items.coffee--;
        checkQuest(q.kind, c.id);
        playTone('ok'); saveState(); renderUI();
      };
      document.getElementById('networkSvg').addEventListener('click', e => {
        const g = e.target.closest('[data-dm-jump]');
        if (!g) return;
        openDm(g.dataset.dmJump);
      });
      document.getElementById('networkSvg').addEventListener('keydown', e => {
        const g = e.target.closest('[data-dm-jump]');
        if (!g || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        openDm(g.dataset.dmJump);
      });
      document.querySelectorAll('.lev-filter-btn').forEach(b => b.addEventListener('click', () => { state.levFilter = b.dataset.levFilter; saveState(); renderUI(); }));
      document.getElementById('btnGuideSkip').addEventListener('click', () => { if (guideTip) markTip(guideTip.id); else state.guideStep = GUIDE.length; saveState(); renderUI(); });
      document.getElementById('btnMomentClose').addEventListener('click', () => document.getElementById('moment').classList.add('hidden'));
      document.getElementById('btnToggleCalm').addEventListener('click', () => { state.calmMode = !state.calmMode; saveState(); renderUI(); });
      document.getElementById('inviteBar').addEventListener('click', () => { const v = liveInvite(); if (v) { if (state.player.zone === v.zone) meetInvite(); else movePlayerTo(v.zone); return; } const e = liveEnvy(); if (!e) return; const z = getChar(e.id).zone; if (state.player.zone !== z) movePlayerTo(z); if (state.player.zone === z) meetEnvy(); });
      document.getElementById('btnToggleMoments').addEventListener('click', () => { state.momentsOff = !state.momentsOff; if (state.momentsOff) state.skipRead = false; saveState(); renderUI(); });
      document.getElementById('btnReportBack').addEventListener('click', () => { pendingNextPhase = null; closeSheet('nightReportModal'); });
      document.getElementById('btnBackToScene').addEventListener('click', () => { state.viewMode = 'cinematic'; saveState(); renderUI(); });
      document.querySelectorAll('#sheetAction, #sheetSave').forEach(v => v.addEventListener('click', e => { if (e.target === v) closeSheet(v.id); }));
      document.getElementById('btnDmSummon').addEventListener('click', summonViaDm);
      document.getElementById('btnViewEnding').addEventListener('click', openEndingModal);
      document.getElementById('btnCloseEnding').addEventListener('click', () => document.getElementById('endingModal').classList.add('hidden'));
      document.getElementById('btnTogglePausePatrol').addEventListener('click', () => { state.patrolPaused = !state.patrolPaused; saveState(); renderUI(); });
      document.getElementById('btnNegQuickLock').addEventListener('click', () => {
        const z = state.player.zone;
        if (!ROOMS[z].lockable || state.lockedRooms[z]) return;
        state.lockedRooms[z] = true;
        addLog('【临场反应】你在互动间隙顺手反锁了' + ROOMS[z].name + '房门，阻断了走廊巡逻。', 'info');
        playTone('ok'); showToast('已顺手反锁' + ROOMS[z].name + '房门', 'info');
        saveState(); renderUI();
      });
      function toggleDoorLock() {
        const z = state.player.zone;
        if (!ROOMS[z].lockable) return;
        if (!advanceMinutes(5)) return;
        state.lockedRooms[z] = !state.lockedRooms[z];
        addLog(ROOMS[z].name + (state.lockedRooms[z] ? '已反锁，可阻挡常规巡逻推门。' : '已解除反锁。'), 'info');
        if (state.lockedRooms[z]) checkQuest('lock');
        playTone('ok'); saveState(); renderUI();
      }
      document.getElementById('btnToggleDoorLock').addEventListener('click', toggleDoorLock);
      document.getElementById('btnFoldRooms').addEventListener('click', () => toggleFold('rooms'));
      document.getElementById('btnFoldQuest').addEventListener('click', () => toggleFold('quest'));
      document.getElementById('btnListenStep').addEventListener('click', () => {
        if (!advanceMinutes(5)) return;
        const exact = state.exactLocPhase === phaseIndex() || state.characters.some(c => c.standing === 'report');
        if (exact) {
          const nearby = state.characters.filter(c => c.zone !== state.player.zone).map(c => c.name + '(' + ROOMS[c.zone].name + ')');
          showToast('听声辨位：' + (nearby.length ? nearby.join(' · ') : '所有人都在当前房间'), 'info');
        } else {
          const counts = {};
          state.characters.filter(c => c.zone !== state.player.zone).forEach(c => { counts[c.zone] = (counts[c.zone] || 0) + 1; });
          const hints = Object.keys(counts).map(z => ROOMS[z].name + '有动静(' + counts[z] + ')');
          showToast('隐约听见：' + (hints.length ? hints.join(' · ') : '楼内很安静') + '（书房雨窗可看清具体是谁）', 'info');
        }
        state.characters.forEach(c => spawnRipple(c.nx, c.ny, CHAR_COLORS[c.id]));
        playTone('ok'); saveState(); renderUI();
      });
      document.getElementById('btnAdvancePhase').addEventListener('click', openNightReport);
      document.getElementById('btnMomentAdvance').addEventListener('click', () => {
        if (state.minutes < PHASE_LIMIT || busy() || openingOn || !isOpen('moment')) return;
        stopFuse();
        closeSheet('moment');
        openNightReport();
      });
      document.getElementById('btnToggleSound').addEventListener('click', () => { state.soundEnabled = !state.soundEnabled; updateRainAcoustics(); saveState(); renderUI(); });
      document.getElementById('btnOpenSave').addEventListener('click', () => openSheet('sheetSave'));
      document.getElementById('btnDisguise').addEventListener('click', () => {
        document.getElementById('disguiseOverlay').classList.remove('hidden');
        document.getElementById('toastContainer').innerHTML = ''; document.title = '备忘录'; updateRainAcoustics();
      });
      document.getElementById('btnExitDisguise').addEventListener('click', () => {
        document.getElementById('disguiseOverlay').classList.add('hidden'); document.title = PAGE_TITLE; updateRainAcoustics();
      });
      document.addEventListener('visibilitychange', updateRainAcoustics);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('portrait').open) goBack(); });
      // 部分手机端网页查看器和受限浏览器不允许修改历史，不能因此影响进入游戏
      function armBackTrap() { try { history.pushState({ in: 1 }, ''); } catch (e) {} }
      armBackTrap();
      window.addEventListener('popstate', () => { if (goBack()) armBackTrap(); else { try { history.back(); } catch (e) {} } });
      document.querySelectorAll('[data-close-sheet]').forEach(b => b.addEventListener('click', () => closeSheet(b.dataset.closeSheet)));
      document.querySelectorAll('.nav-tab-btn').forEach(b => b.addEventListener('click', () => {
        state.activeTab = b.dataset.tab;
        if (state.activeTab === 'messages') {
          openDm(state.activeDmId);
          return;
        }
        saveState(); renderUI();
      }));
      document.querySelectorAll('.log-filter-btn').forEach(b => b.addEventListener('click', () => { state.logFilter = b.dataset.logFilter; logsList.scrollTop = 0; saveState(); renderLogs(); }));

      document.getElementById('btnSaveNow').addEventListener('click', () => {
        saveState();
        renderUI();
        showToast(document.getElementById('saveStatus').textContent, saveFailed ? 'warn' : 'info');
      });

      // 菜单测试辅助：只改当前已登场角色三项数值，不改变其他关系状态或互动确认。
      document.getElementById('btnMaxRelations').addEventListener('click', () => {
        if (busy()) { showToast('请先结束当前互动', 'warn'); return; }
        checkpoint('一键满额之前');
        const count = state.characters.length;
        state.characters.forEach(c => { c.trust = 100; c.dependency = 100; c.alert = 0; });
        const saved = saveState();
        renderUI();
        renderHistory();
        renderSaveSlots();
        showToast('已调整 ' + count + ' 人的关系数值' + (saved ? ' · 已保存' : ' · ' + document.getElementById('saveStatus').textContent), saved ? 'info' : 'warn');
      });

      function saveCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); }
      document.getElementById('btnShowCode').addEventListener('click', () => {
        const input = document.getElementById('saveCodeInput');
        input.value = saveCode();
        input.select();
      });
      document.getElementById('btnExportSave').addEventListener('click', () => {
        const link = document.createElement('a');
        const stamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        link.download = 'night-date-' + stamp + '.txt';
        link.href = URL.createObjectURL(new Blob([saveCode()], { type: 'text/plain' }));
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
        showToast('已请求下载，请检查下载列表。若未下载，可展开「使用存档码」。', 'info');
      });

      // 导入与重新开始都会先留一份旧进度，可以换回来
      const BACKUP_KEY = STORAGE_KEY + '_prev';
      function readBackup() { return readProgress(BACKUP_KEY); }
      function showBackup() { document.getElementById('btnRestoreSave').classList.toggle('hidden', !readBackup()); }
      function keepBackup() {
        const mode = writeProgress(BACKUP_KEY, JSON.stringify(state));
        showBackup();
        if (mode === 'session') showToast('上一份进度仅保留在当前标签页，请及时导出。', 'warn');
        if (mode === 'failed') showToast('无法备份当前进度，请先导出存档。', 'warn');
        return mode !== 'failed';
      }

      function replaceProgress(next, message, restoreRaw = null) {
        if (!keepBackup() && !window.confirm('当前进度无法备份。继续将替换当前进度，确定继续吗？')) return false;
        state = next;
        const saved = saveState();
        // 换回旧档时，若本机写入失败，保留原来的持久备份。
        if (!saved && restoreRaw) writeProgress(BACKUP_KEY, restoreRaw);
        renderUI();
        closeSheet('sheetSave');
        showToast(saved ? message + dayLabel() + '的进度' : document.getElementById('saveStatus').textContent, saved ? 'info' : 'warn');
        return saved;
      }
      document.getElementById('btnRestoreSave').addEventListener('click', () => {
        try {
          const raw = readBackup();
          const old = normalizeState(JSON.parse(raw));
          if (!validSave(old)) throw new Error('bad');
          replaceProgress(old, '已换回', raw);
        } catch (e) { showToast('旧进度无法读取', 'danger'); }
      });
      showBackup();

      // 读档失败时原存档另存在 _bad 里。旧版本曾把正常存档误判为坏档，这里检查它现在能不能读回
      const BAD_KEY = STORAGE_KEY + '_bad';
      function rescuable() {
        try {
          const raw = localStorage.getItem(BAD_KEY);
          if (!raw) return null;
          const p = JSON.parse(raw);
          if (!(p && p.player && Array.isArray(p.characters) && p.dmThreads)) return null;
          const next = normalizeState(p);
          return validShape(next) ? next : null;
        } catch (e) { return null; }
      }
      function showRescue() {
        const found = rescuable();
        document.getElementById('btnRescueSave').classList.toggle('hidden', !found);
        if (found) document.getElementById('rescueLabel').textContent = '第' + found.night + (found.phase === 'day' ? '天' : '晚');
        return found;
      }
      document.getElementById('btnRescueSave').addEventListener('click', () => {
        const found = rescuable();
        if (!found) { showRescue(); showToast('那份进度已经读不回来了', 'danger'); return; }
        if (!replaceProgress(found, '已找回')) return;
        try { localStorage.removeItem(BAD_KEY); } catch (e) {}
        showRescue();
      });
      if (showRescue()) setTimeout(() => showToast('之前的进度可以找回：打开菜单，点「找回之前的进度」', 'warn'), 1200);

      function importSave(raw) {
        if (!raw) { showToast('请先粘贴存档码', 'warn'); return; }
        try {
          const dec = JSON.parse(decodeURIComponent(escape(atob(raw))));
          if (!dec || !dec.player || !Array.isArray(dec.characters) || !dec.dmThreads) throw new Error('bad');
          const next = normalizeState(dec);
          if (!validSave(next)) throw new Error('bad');
          replaceProgress(next, '已导入');
        } catch (e) { showToast('存档码无效', 'danger'); }
      }
      document.getElementById('btnImportSave').addEventListener('click', () => {
        importSave(document.getElementById('saveCodeInput').value.trim());
      });
      const saveFile = document.getElementById('saveFile');
      document.getElementById('btnImportFile').addEventListener('click', () => saveFile.click());
      saveFile.addEventListener('change', async () => {
        const file = saveFile.files[0];
        if (!file) return;
        saveFile.value = '';
        try { importSave((await file.text()).trim()); }
        catch (e) { showToast('文件读取失败，请选择导出的存档文件', 'danger'); }
      });

      document.getElementById('chanceBar').addEventListener('click', openChance);
      // 左右滑动切换底部页面：只在页面内容区、没有弹层、没有横向滚动时生效
      (function bindSwipeTabs() {
        const order = ['scene', 'messages', 'network', 'archive'];
        let sx = 0, sy = 0, st = 0, ok = false;
        const main = document.querySelector('main');
        main.addEventListener('touchstart', e => {
          const t = e.touches[0];
          sx = t.clientX; sy = t.clientY; st = Date.now();
          ok = e.touches.length === 1 && !anyLayer() && !busy() && !e.target.closest('textarea, input, #networkSvg, #dmThreadMessages, .spot, svg');
        }, { passive: true });
        main.addEventListener('touchend', e => {
          if (!ok) return;
          const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
          if (Date.now() - st > 600 || Math.abs(dx) < 80 || Math.abs(dy) > 45 || Math.abs(dx) < Math.abs(dy) * 2) return;
          const i = order.indexOf(state.activeTab), next = order[i + (dx < 0 ? 1 : -1)];
          if (!next) return;
          state.activeTab = next; markTip('swipe');
          if (next === 'messages') { openDm(state.activeDmId); return; }
          saveState(); renderUI();
        }, { passive: true });
      })();
      initDialogA11y();
      bindHoldButton(document.getElementById('btnLoopEnd'), startLoop);
      bindHoldButton(document.getElementById('btnLoop'), startLoop);
      bindHoldButton(document.getElementById('btnResetGame'), () => {
        if (!keepBackup()) return;
        const next = normalizeState(createInitialState());
        next.difficulty = document.getElementById('difficulty').value;
        next.powerMode = state.powerMode;
        next.skipRead = state.skipRead;
        state = next; saveState(); renderUI(); closeSheet('sheetSave'); showToast('已重置到第 1 晚 21:00', 'info'); startOpening();
      });

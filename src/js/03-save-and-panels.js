      // 存档要完整、人物和房间可识别
      function validShape(p) {
        return !!(p && p.player && ROOMS[p.player.zone] && Array.isArray(p.characters) && p.characters.length >= 4 && Array.isArray(p.records) && Array.isArray(p.logs) && p.dmThreads &&
          p.characters.every(c => ASSETS.chars[c.id] && ROOMS[c.zone] && p.dmThreads[c.id] && Array.isArray(p.dmThreads[c.id].msgs)));
      }
      // 外来的存档码另外不能含标签字符
      function validSave(p) {
        return validShape(p) && !/[<>]/.test(JSON.stringify(p));
      }

      // 临时副本只在本地版本未变化时有效，避免旧标签页遮住更新的存档。
      function readProgress(key) {
        let local = null;
        try { local = localStorage.getItem(key); } catch (e) {}
        try {
          const temp = JSON.parse(sessionStorage.getItem(key));
          if (temp && temp.base === local && typeof temp.raw === 'string') {
            if (key === STORAGE_KEY) saveFailed = true;
            return temp.raw;
          }
          if (temp) sessionStorage.removeItem(key);
        } catch (e) {}
        return local;
      }

      function writeProgress(key, raw) {
        try {
          localStorage.setItem(key, raw);
          try { sessionStorage.removeItem(key); } catch (e) {}
          return 'local';
        } catch (e) {
          let base = null;
          try { base = localStorage.getItem(key); } catch (err) {}
          try {
            sessionStorage.setItem(key, JSON.stringify({ base, raw }));
            return 'session';
          } catch (err) { return 'failed'; }
        }
      }

      function setSaveStatus(mode) {
        saveFailed = mode !== 'local';
        document.getElementById('saveStatus').textContent = mode === 'local'
          ? '已保存到本机 · ' + dayLabel() + ' ' + formatClock(state.minutes)
          : mode === 'session' ? '仅当前标签页临时保存，关闭前请导出存档'
          : '未保存，请立即导出存档';
      }

      // 本地存档损坏时从头开始，原存档另存一份，不直接覆盖
      function loadState() {
        let raw = null;
        try {
          raw = readProgress(STORAGE_KEY);
          if (raw) {
            const p = JSON.parse(raw);
            if (p && p.player && Array.isArray(p.characters) && p.dmThreads) {
              const next = normalizeState(p);
              if (validShape(next)) return next;
            }
          }
        } catch (e) {}
        if (raw) { try { localStorage.setItem(STORAGE_KEY + '_bad', raw); } catch (e) {} }
        return normalizeState(createInitialState());
      }

      let saveFailed = false, lastSaveWarn = 0;
      function saveState() {
        const raw = JSON.stringify(state);
        const mode = writeProgress(STORAGE_KEY, raw);
        if (mode === 'local') recordAction();
        setSaveStatus(mode);
        if (saveFailed && Date.now() - lastSaveWarn > 30000) {
          lastSaveWarn = Date.now();
          showToast('无法写入本机存储。' + document.getElementById('saveStatus').textContent, 'danger');
        }
        return !saveFailed;
      }
      function loadAlbum() {
        try {
          const raw = localStorage.getItem(ALBUM_KEY);
          if (raw) return Object.assign({ endings: [], events: [], traits: [], moments: [], clues: [], badges: [] }, JSON.parse(raw));
        } catch (e) {}
        return { endings: [], events: [], traits: [], moments: [], clues: [], badges: [] };
      }
      function markAlbum(cat, val) {
        if (!val) return;
        const a = loadAlbum();
        if (!Array.isArray(a[cat])) a[cat] = [];
        if (!a[cat].includes(val)) { a[cat].push(val); try { localStorage.setItem(ALBUM_KEY, JSON.stringify(a)); } catch (e) {} }
      }
      const BADGES = [
        { id: 'first_clue', label: '初探端倪', test: () => state.discoveredClues.length >= 1 },
        { id: 'all_cases', label: '雨夜拼图', test: () => CASES.every(entry => state.caseResults?.[entry.id]) },
        { id: 'duty_room', label: '旧值班室', test: () => state.dutyRoom === 'open' },
        { id: 'all_clues', label: '蛛丝马迹', test: () => state.discoveredClues.length >= Object.keys(ROOM_CLUES).length },
        { id: 'all_guests', label: '八人齐聚', test: () => state.characters.length >= 8 },
        { id: 'clean_run', label: '克制守界', test: () => state.records.filter(r => r.type === 'intimacy').length >= 2 && !state.records.some(r => r.type === 'transgression' || (r.type === 'debt' && !r.resolved)) },
        { id: 'secret_door', label: '暗门庇护', test: () => !!(state.perks && state.perks.hiddenDoorUnlocked) },
        { id: 'trust_bond', label: '卸下防备', test: () => state.characters.some(c => c.trust >= 85) },
        { id: 'quest_maker', label: '善解人意', test: () => (state.questsDone || 0) >= 2 },
        { id: 'dawn_reach', label: '熬过长夜', test: () => !!state.dawnEnded }
      ];
      function evaluateBadges() {
        const a = loadAlbum();
        let unlocked = 0;
        BADGES.forEach(b => {
          if (!a.badges.includes(b.id) && b.test()) {
            markAlbum('badges', b.id);
            unlocked += 1;
            showToast('解锁成就徽章：' + b.label, 'info');
          }
        });
        return unlocked;
      }
      function bumpRumor(delta, reason) {
        const before = state.rumor || 0;
        state.rumor = Math.max(0, Math.min(100, before + delta));
        if (before < 60 && state.rumor >= 60) {
          addLog('【宅内风声】传闻开始蔓延（风声 ' + state.rumor + '），各处暴露风险上升。' + (reason ? '（' + reason + '）' : ''), 'warn');
          showToast('宅内风声升至 ' + state.rumor + '，建议收敛或断电降温', 'warn');
        }
      }
      const CASES = [
        { id: 'ink', name: '折角的日期', zones: ['living', 'study'], contact: 'shen',
          finding: '邀请函折角压出的数字，正是信托凭证的签字日期。那晚有人想留下一份证词。',
          reply: '录音笔是我带的。我怕那天的话再也没人记得。谢谢你先来问我。',
          ending: '你只公布了两份日期。关于录音内容的猜测渐渐平息。' },
        { id: 'key', name: '消失的楼梯', zones: ['basement', 'garden'], contact: 'lin',
          finding: '把副卡编号对上测绘图，二楼套房下方露出一截没有入口的楼梯。',
          reply: '我画过那段楼梯。它通往旧值班室，我一直以为只有我发现了。',
          ending: '你把旧楼梯标回公用平面图，夜里的脚步声终于有了解释。' },
        { id: 'notes', name: '两份采访', zones: ['rooftop', 'balcony'], contact: 'xu',
          finding: '速记本里的提问顺序与访谈录完全相反。有人把回答抄在了问题之前。',
          reply: '那张纸不是采访原稿。我会重听录音，把错引的话一条条更正。',
          ending: '你贴出匿名勘误，几句被断章取义的回答恢复了原意。' },
        { id: 'score', name: '夜曲的尾款', zones: ['pool', 'kitchen'], contact: 'jiang',
          finding: '琴谱上的催款金额与酒单中多出的一笔恰好相同，两处都写着“返场”。',
          reply: '原来那笔演出费记在酒单里。明天我会带着谱子去对账。谢谢你。',
          ending: '你把演出费和酒水账分开列明，关于那笔钱的闲话终于停了。' },
        { id: 'tab', name: '第二种笔迹', zones: ['bar', 'gym'], contact: 'gu',
          finding: '签单的日期，正是值班表上被划掉的那一晚。有人冒用了顾言的名字，而陆昭替她压下了记录。',
          reply: '所以她早就知道那不是我签的……我欠她一句谢谢，也欠你一句。',
          ending: '你把那张签单作废。关于顾言酒后失言的传闻，再没有人提起。' },
        { id: 'duet', name: '周四的听众', zones: ['music', 'gaming'], contact: 'jiang',
          finding: '点播单上的网名，和主机里的语音是同一个人。每个周四，沈微都在听江晚弹琴。',
          reply: '原来一直是她。先别告诉她我知道了，好吗？我想把那一首，好好弹完。',
          ending: '你把点播单放回琴凳，只抹去了网名。周四的曲子照常响起。' }
      ];
      function hasClue(zone) {
        return state.discoveredClues.includes(ROOM_CLUES[zone].id);
      }
      function resolveCase(entry, privateReply) {
        if (busy() || state.caseResults?.[entry.id] || !entry.zones.every(hasClue)) return;
        const contact = getChar(entry.contact);
        if (privateReply && !contact) return;
        if (PHASE_LIMIT - state.minutes < 10) {
          showToast('核对需要 10 分钟，线索会保留到下一时段', 'warn');
          return;
        }
        checkpoint('调查结案');
        if (!advanceMinutes(10)) return;
        (state.caseResults ||= {})[entry.id] = privateReply ? 'private' : 'public';
        if (privateReply) {
          contact.trust = clamp100(contact.trust + 12);
          addMemory(contact.id, '你把「' + entry.name + '」的发现先告诉了她。');
          pushIncomingDm(contact.id, entry.reply);
          checkEvolution(contact);
        } else {
          bumpRumor(-15);
          state.characters.forEach(c => { c.alert = clamp100(c.alert - 4); });
        }
        const result = privateReply ? '私下告知' + contact.name + '，她发来了回信。' : entry.ending;
        addLog('【调查结案 · ' + entry.name + '】' + result, 'info');
        evaluateBadges();
        playTone('ok'); showToast(result, 'info');
        saveState(); renderUI();
      }

      function renderCases() {
        const ready = CASES.filter(entry => !state.caseResults?.[entry.id] && entry.zones.every(hasClue)).length;
        document.querySelector('[data-tab="archive"]').classList.toggle('new', ready > 0);
        if (state.activeTab !== 'archive') return;
        const list = document.getElementById('caseList');
        list.replaceChildren();
        let solved = 0;
        for (const entry of CASES) {
          const result = state.caseResults?.[entry.id];
          const missing = entry.zones.filter(z => !hasClue(z));
          const contact = getChar(entry.contact);
          const card = list.appendChild(document.createElement('section'));
          card.className = 'caseCard';
          card.dataset.case = entry.id;
          card.appendChild(document.createElement('small')).textContent = result ? '已结案' : missing.length ? (2 - missing.length) + ' / 2' : '可核对';
          card.appendChild(document.createElement('h3')).textContent = entry.name;
          const line = text => { card.appendChild(document.createElement('p')).textContent = text; };
          function choice(label, handler) {
            const btn = card.appendChild(document.createElement('button'));
            btn.type = 'button';
            btn.textContent = label;
            btn.onclick = handler;
            return btn;
          }
          line(entry.zones.map(z => hasClue(z) ? '✓ ' + ROOM_CLUES[z].title : ROOMS[z].name + ' · 待查').join(' ＋ '));
          if (missing.length) {
            for (const zone of missing) {
              const here = state.player.zone === zone;
              choice(here ? '就地搜查 · 15 分钟' : '前往' + ROOMS[zone].name + ' · 5 分钟', () => {
                if (busy()) return;
                if (here) searchCurrentRoom();
                else {
                  state.activeTab = 'scene';
                  tabOffsets.set('scene', 0);
                  movePlayerTo(zone);
                  if (state.player.zone !== zone) state.activeTab = 'archive';
                }
              });
            }
            continue;
          }
          line(entry.finding);
          if (result) {
            solved++;
            line(result === 'private' ? '已私下告知' + contact.name + ' · 回信见私信' : entry.ending);
            continue;
          }
          const label = contact ? '私下告知' + contact.name + ' · 信任 +12' : '等待钢琴师到访后可私下告知';
          choice(label, () => resolveCase(entry, true)).disabled = !contact;
          choice('匿名澄清 · 风声 −15，全员警觉 −4', () => resolveCase(entry, false));
        }
        document.getElementById('caseHeading').textContent = '串联调查 · 已结案 ' + solved + ' / ' + CASES.length;
      }

      const CONFIDENCES = {
        lin: '我小时候喜欢在图纸上给自己画一扇窗。现在画的每个房间都有窗，只有我自己的没有。',
        shen: '我把展览名单改了七遍，还是没敢把自己的名字写上去。',
        gu: '每次有人说“你算一下”，我都以为他们终于要问我那笔钱了。',
        xu: '我采访过上百个人。你是今晚第一个问我，录音关了以后我还想说什么的人。',
        jiang: '曲子停下来的时候，我总怕大家就要走了。你能陪我听一会儿雨吗？',
        su: '我记得每一瓶酒开过的日子。可上回和家里人吃饭是哪天，我竟想不起来了。',
        wen: '今天我想把本子合上。能不能让我做一回说话的人？',
        lu: '每晚巡完最后一扇门，我都在门外站一会儿。只有那几分钟不用替谁守着什么。'
      };

      const QUEST_REWARDS = {
        clue: { trust: 6, dep: 0, alert: -6, rumor: -12, text: '线索对上了，风声也低了些' },
        coffee: { trust: 10, dep: 4, alert: -8, rumor: -6, text: '她喝到了还热着的咖啡' },
        visit: { trust: 12, dep: 2, alert: -10, rumor: -6, text: '她把话说完，松了一口气' },
        lock: { trust: 8, dep: 6, alert: -8, rumor: -6, text: '门锁上以后，她安心了些' }
      };

      function applyQuestGains(c, reward) {
        gainTrust(c, reward.trust);
        gainDep(c, reward.dep);
        c.alert = Math.max(0, c.alert + reward.alert);
      }

      // 预览沿用结算逻辑，复制涨幅计数，避免查看列表消耗本时段额度。
      function questRewardText(q) {
        const c = getChar(q.charId), reward = QUEST_REWARDS[q.kind];
        const preview = { ...c, gained: { ...c.gained } };
        applyQuestGains(preview, reward);
        const changes = [
          ['信任', preview.trust - c.trust], ['依赖', preview.dependency - c.dependency],
          ['警觉', preview.alert - c.alert], ['风声', -Math.min(state.rumor || 0, -reward.rumor)]
        ];
        return changes.filter(([, n]) => n).map(([name, n]) =>
          name + (state.immersive ? (n > 0 ? '↑' : '↓') : (n > 0 ? '+' : '') + n)
        ).join(' · ') || '计入完成次数';
      }

      function questNeed(c) {
        return (100 - c.trust) * 0.5 + c.alert * 0.4 + (c.craving ? 30 : 0) + openDebts(c.id).length * 15 + (c.neglect || 0) * 10;
      }
      function questOptions() {
        const pool = state.characters.filter(c => !c.restrained);
        if (!pool.length) return [];
        const ranked = pool.slice().sort((a, b) => questNeed(b) - questNeed(a) || a.id.localeCompare(b.id));
        const offers = [];
        function offer(kind, label, zone) {
          const c = ranked[offers.length % ranked.length];
          offers.push({ kind, label, zone, charId: c.id, done: false });
        }
        const zone = Object.keys(ROOM_CLUES).find(z => !hasClue(z));
        if (zone) offer('clue', '调查' + ROOMS[zone].name + '的证物', zone);
        offer('coffee', '送一杯现磨咖啡', 'kitchen');
        offer('visit', '当面听听她的心事');
        offer('lock', '反锁一次房门', 'study');
        return offers;
      }

      function questZone(q) {
        if (q.kind === 'visit' || (q.kind === 'coffee' && state.items.coffee)) return getChar(q.charId).zone;
        if (q.kind === 'lock') {
          if (ROOMS[state.player.zone].lockable) return state.player.zone;
          if (state.lockedRooms[q.zone || 'study']) {
            const free = Object.values(ROOMS).find(r => r.lockable && !r.isPersonal && !state.lockedRooms[r.id]);
            if (free) return free.id;
          }
          return q.zone || 'study';
        }
        return q.zone;
      }

      function questEstimate(q) {
        const zone = questZone(q);
        let minutes = state.player.zone === zone ? 0 : 5;
        if (q.kind === 'coffee' && !state.items.coffee) {
          const c = getChar(q.charId);
          minutes += 5;
          if (!c.following && c.zone !== zone) minutes += 5;
        }
        if (q.kind === 'lock' && state.lockedRooms[zone]) minutes += 5;
        minutes += q.kind === 'clue' ? 15 : q.kind === 'visit' ? 10 : 5;
        const left = Math.max(0, PHASE_LIMIT - state.minutes);
        return '约 ' + minutes + ' 分钟' + (minutes > left ? ' · 仅剩 ' + left + ' 分钟' : '');
      }

      // 首页的两个折叠入口，同时只展开一个
      let homeFold = null;
      function toggleFold(which) { homeFold = homeFold === which ? null : which; renderFold(); }
      function renderFold() {
        const q = state.quest, rooms = document.getElementById('btnFoldRooms'), quest = document.getElementById('btnFoldQuest');
        if (q && homeFold === 'quest') homeFold = null;
        const inside = state.characters.filter(c => ROOMS[c.zone].isPersonal).length, here = ROOMS[state.player.zone];
        rooms.innerHTML = '私人房间' + (here.isPersonal ? '<i>' + here.name + '</i>' : inside ? '<i>' + inside + ' 人</i>' : '');
        rooms.setAttribute('aria-expanded', String(homeFold === 'rooms'));
        quest.textContent = !q ? '本时段委托' : q.done ? '委托已完成' : '委托进行中';
        quest.disabled = !!q; quest.setAttribute('aria-expanded', String(homeFold === 'quest'));
        document.getElementById('privateRoomPills').classList.toggle('hidden', homeFold !== 'rooms');
        document.getElementById('questOffers').classList.toggle('hidden', homeFold !== 'quest');
      }

      function renderQuest() {
        const q = state.quest;
        const options = document.getElementById('questOptions');
        document.getElementById('questActive').classList.toggle('hidden', !q || q.done);
        renderFold();
        if (!q) {
          options.replaceChildren();
          for (const task of questOptions()) {
            const button = options.appendChild(document.createElement('button'));
            button.type = 'button';
            button.dataset.quest = task.kind;
            button.className = 'opt';
            const title = button.appendChild(document.createElement('span'));
            title.textContent = task.label;
            title.appendChild(document.createElement('small')).textContent = getChar(task.charId).name + ' · ' + questEstimate(task);
            title.appendChild(document.createElement('small')).textContent = questRewardText(task);
            button.appendChild(document.createElement('em')).textContent = '接下';
            button.onclick = () => {
              if (state.quest || busy() || outOfTime()) return;
              state.quest = task;
              addLog('【接下委托】' + getChar(task.charId).name + ' · ' + task.label, 'info');
              saveState(); renderUI();
            };
          }
          if (!options.children.length) options.textContent = '暂无可接委托';
          return;
        }
        const c = getChar(q.charId);
        const action = document.getElementById('btnQuestCheck');
        const text = document.getElementById('questText');
        document.getElementById('questTitle').textContent = c.name + '的委托';
        const zone = questZone(q);
        const here = zone === state.player.zone;
        const deliver = q.kind === 'coffee' && state.items.coffee > 0;
        const hint = q.kind === 'visit' ? '听' + c.name + '讲讲她的心事' :
          deliver ? '咖啡已备好，面对面递给' + c.name :
          q.kind === 'coffee' ? '在餐厨点「现磨咖啡」' :
          q.kind === 'lock' ? '找一间能反锁的屋子，把门锁上' : '调查' + ROOMS[zone].name + '证物';
        text.textContent = q.done ? (q.kind === 'visit' ? '“' + CONFIDENCES[c.id] + '”' : q.label + ' · 下个时段可再接取') : hint + ' · ' + questEstimate(q);
        const local = {
          lock: state.lockedRooms[zone] ? '先解锁 · 5 分钟' : '反锁房门 · 5 分钟',
          clue: '搜查证物 · 15 分钟',
          visit: '坐下来听她说 · 10 分钟',
          coffee: deliver ? '递上咖啡 · 5 分钟' : '现磨咖啡 · 5 分钟'
        };
        action.classList.toggle('hidden', q.done || (here && !local[q.kind]));
        action.textContent = here ? local[q.kind] || '' : '前往' + ROOMS[zone].name + ' · 5 分钟';
      }

      function checkQuest(kind, targetId) {
        const q = state.quest;
        if (!q || q.done || q.kind !== kind) return;
        if (kind === 'clue' && targetId !== q.zone) return;
        if (kind === 'lock' && !ROOMS[state.player.zone].lockable) return;
        if (kind === 'coffee' && targetId !== q.charId) return;
        if (kind === 'visit' && targetId !== q.charId) return;
        if (kind === 'visit') addLog('【倾听】' + getChar(targetId).name + '：“' + CONFIDENCES[targetId] + '”', 'info');
        q.done = true;
        state.questsDone = (state.questsDone || 0) + 1;
        const c = getChar(q.charId);
        const reward = QUEST_REWARDS[kind];
        const result = questRewardText(q);
        if (c) {
          applyQuestGains(c, reward);
          addMemory(c.id, '替她完成了「' + q.label + '」');
          pushIncomingDm(c.id, '谢谢你记得这件事。今晚有你在，我安心多了。');
        }
        bumpRumor(reward.rumor);
        addLog('【委托完成】完成了「' + q.label + '」：' + reward.text + '。' + result, 'info');
        showToast('委托完成 · ' + result, 'info');
        evaluateBadges();
      }
      function pairKey(a, b) { return [a, b].sort().join('+'); }
      function pairScore(a, b) { const k = pairKey(a, b); return (PAIR_BIAS[k] || 0) + ((state.pairShift && state.pairShift[k]) || 0); }
      function shiftPair(a, b, delta) {
        if (!a || !b || a === b) return;
        state.pairShift = state.pairShift || {};
        const k = pairKey(a, b);
        state.pairShift[k] = Math.max(-40, Math.min(40, (state.pairShift[k] || 0) + delta));
      }
      function checkJealousy(withIds, deep) {
        if (deep) raiseEnvy(withIds[0]);
        const key = phaseIndex();
        const jealous = state.characters.filter(c => !withIds.includes(c.id) && (c.craving || c.dependency >= 65 || (state.envy && state.envy.id === c.id && state.envy.at === key)) && c.jealousKey !== key)
          .sort((x, y) => (state.envy ? (y.id === state.envy.id) - (x.id === state.envy.id) : 0));
        jealous.slice(0, 1).forEach(c => {
          c.jealousKey = key;
          c.alert = clamp100(c.alert + 5);
          c.trust = clamp100(c.trust - 3);
          withIds.forEach(oid => shiftPair(c.id, oid, -6));
          const otherName = withIds.map(id => getChar(id).name).join('和');
          const lines = {
            lin: '你刚才去找' + otherName + '了吗？……没事，我只是在等你说一声。',
            shen: '我一直在看手机，原来你在' + otherName + '那边。是我多想了。',
            gu: '挺忙啊，还有空陪' + otherName + '。下次别让我白等。',
            xu: '消息没回，人倒是在陪' + otherName + '。记下了。',
            jiang: '我弹完了一整首，你还是没来……原来' + otherName + '更需要你。',
            su: '酒都醒过头了，你倒好，陪' + otherName + '去了。罚你下回补上。',
            wen: '我知道自己在介意。你和' + otherName + '待得太久了。',
            lu: '走廊我都替你盯着，你倒是去找' + otherName + '了。……下次先说一声。'
          };
          pushIncomingDm(c.id, lines[c.id] || '你刚才是去陪' + otherName + '了吧？');
          addLog('【醋意】' + c.name + '察觉你刚才陪了' + otherName + '，心里有些介意。', 'warn');
        });
      }
      function getMod() { return NIGHT_MODIFIERS.find(m => m.id === state.modifierId) || NIGHT_MODIFIERS[0]; }
      function getChar(id) { return state.characters.find(c => c.id === id); }
      function getPlayerLeverages(charId) { return state.records.filter(r => r.type === 'leverage' && r.holderId === 'player' && r.targetId === charId && !r.resolved); }

      // 所有推进游戏时间的地方都经过这里：时钟前进，同时累积人物的走动额度
      function addClock(delta) {
        state.minutes = Math.min(PHASE_LIMIT, state.minutes + delta);
        state.patrolDebt = Math.min(PATROL_DEBT_MAX, (state.patrolDebt || 0) + delta * PATROL_PER_MINUTE);
      }
      function advanceMinutes(delta) {
        if (outOfTime()) return false;
        addClock(delta);
        if (state.minutes >= PHASE_LIMIT) showToast('已至 ' + formatClock(PHASE_LIMIT) + '，本时段行动时间用尽', 'warn');
        return true;
      }

      // 时段用尽后，所有耗时行动都不可用，只能结算进入下一时段
      function outOfTime() {
        if (state.minutes < PHASE_LIMIT) return false;
        showToast('已至 ' + formatClock(PHASE_LIMIT) + '，请' + (state.phase === 'night' ? '结束今晚' : '等到入夜') + '', 'warn');
        playTone('warn');
        return true;
      }


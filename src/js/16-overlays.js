      // 任何弹层打开时，宅内时间静止；返回键与 Esc 先关最上面一层
      const LAYERS = ['moment', 'sheetKeep', 'sheetAction', 'sheetSave', 'endingModal', 'nightReportModal'];
      function isOpen(id) { return !document.getElementById(id).classList.contains('hidden'); }
      function disguised() { return isOpen('disguiseOverlay'); }
      function anyLayer() { return disguised() || document.getElementById('portrait').open || isOpen('ageGateModal') || LAYERS.some(isOpen); }
      function goBack() {
        if (disguised() || isOpen('ageGateModal')) return true;
        const pic = document.getElementById('portrait');
        if (pic.open) { pic.close(); return true; }
        const top = LAYERS.find(isOpen);
        if (openingOn && top === 'moment') {
          if (state.arrival && GUESTS.some(g => g.id === state.arrival)) deferArrival(); else skipOpening();
          return true;
        }
        if (top) { document.getElementById(top).classList.add('hidden'); return true; }
        if (state.activeTab !== 'scene') { state.activeTab = 'scene'; saveState(); renderUI(); return true; }
        return false;
      }
      function closeSheet(id) { document.getElementById(id).classList.add('hidden'); }

      function openActionSheet(charId) {
        sheetSelectedConds = [];
        const char = getChar(charId);
        if (!char) return;
        document.getElementById('sheetCharImg').src = ASSETS.chars[char.id];
        const pRoom = CHAR_PRIVATE_ROOMS[char.id], zone = state.player.zone;
        document.getElementById('sheetCharTitle').textContent = char.name;
        document.getElementById('sheetCharBio').textContent = [char.evolvedTrait || char.trait, '信任 ' + char.trust, '依赖 ' + char.dependency, '警觉 ' + char.alert].join(' · ');

        const levChk = document.getElementById('chkSheetLev');
        levChk.checked = false;
        const levs = getPlayerLeverages(char.id);
        document.getElementById('sheetLevHint').textContent = '你掌握 ' + levs.length + ' 条，她更可能让步，但信任会降低';
        const box = document.getElementById('sheetBtnContainer'), urgent = document.getElementById('sheetUrgent'), tabs = document.getElementById('sheetTabs');
        let tab = 'talk';

        const make = (parent, cls, html, fn, holdMode) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = cls + (holdMode ? ' hold-btn' : '');
          b.innerHTML = holdMode ? '<div class="hold-fill"></div>' + (/^<span/.test(html) ? html : '<span>' + html + '</span>') : html;
          if (holdMode) bindHoldButton(b, fn); else if (fn) b.addEventListener('click', fn); else b.disabled = true;
          parent.appendChild(b);
        };
        // 一行一件事：左边是什么，右边是代价，或她此刻的态度
        const item = (name, desc, note, fn, opts = {}) => make(opts.to || box, 'opt' + (opts.no ? ' no' : ''), '<span>' + name + '<small>' + desc + '</small></span><em>' + note + '</em>', fn, opts.hold);
        const mind = (ok, cost) => ok ? cost || '她愿意' : '她会拒绝';

        // 开口之前，先看她现在愿不愿意（与实际判定同一套算法）
        const showWill = () => {
          const no = sheetSelectedConds.filter(id => refusalReason(char, id)), ok = sheetSelectedConds.filter(id => !no.includes(id));
          const v = evaluateCompliance(char, ok, levChk.checked), parts = [];
          parts.push('<span class="' + (v < 52 ? 'rose' : 'brass') + '">配合 ' + v + (v < 52 ? '，现在开口会被拒绝' : '，她愿意谈') + '</span>');
          if (no.length) parts.push('她不信「' + no.map(id => condLabel(id, char.id)).join('、') + '」');
          document.getElementById('sheetWill').innerHTML = parts.join(' · ');
        };
        const grid = document.getElementById('sheetCondGrid');
        grid.innerHTML = '';
        CONDITIONS.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = condLabel(c.id, char.id); b.setAttribute('aria-pressed', 'false');
          b.addEventListener('click', () => {
            const on = !sheetSelectedConds.includes(c.id);
            sheetSelectedConds = on ? [...sheetSelectedConds, c.id] : sheetSelectedConds.filter(x => x !== c.id);
            b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); showWill();
          });
          grid.appendChild(b);
        });


        const pages = {
          talk: () => {
            const pt = privateTalkOffer(char);
            if (pt) {
              const L = PRIVATE_TALKS[char.id][pt.stage];
              item('私密话题 · ' + L.title, pt.ok ? '有些话只在这个时候说' : '要等只剩你们两个', pt.ok ? '15 分钟' : '还有别人', pt.ok ? () => openPrivateTalk(char.id) : null);
            }
            Object.keys(GIFT_ITEMS).filter(k => (state.items[k] || 0) > 0).forEach(k => {
              const ok = canGift(char);
              item('送礼 · ' + GIFT_ITEMS[k] + ' ×' + state.items[k], giftHint(char.id, k), ok ? '5 分钟' : char.giftKey === phaseIndex() ? '本时段已收过' : '不能送', ok ? () => giveGift(char.id, k) : null);
            });
            const acts = document.createElement('div');
            acts.className = 'acts';
            if (canWarm(char)) item('陪她待一会儿', '不谈，也不问，只是靠近一点', '20 分钟', () => warmUp(char.id));
            make(acts, 'btn', '开始谈话', () => startNegotiation(char.id, sheetSelectedConds, levChk.checked, false));
            const force = document.createElement('div');
            make(force, 'rose', '长按无视拒绝，强行推进', () => startNegotiation(char.id, sheetSelectedConds, levChk.checked, true), true);
            acts.appendChild(force);
            box.appendChild(acts);
          },
          together: () => {
            if (char.restrained) { item('她此刻行动受限', '解除之后才能同行', '', null); return; }
            const base = evaluateCompliance(char, [], levChk.checked);
            if (zone === 'basement') item('长按施加限制', '跨晚保留，直到你解除', mind(base - 15 >= 52, '10 分钟'), () => toggleRestraint(char.id, levChk.checked), { hold: true, no: base - 15 < 52 });
            if (zone === 'rooftop') item('天台展示', '走到栏杆边，一步步来，随时可以收手', mind(base - displayFear(char) >= 52, '15 分钟'), () => triggerRooftopDisplay(char.id, levChk.checked), { no: base - displayFear(char) < 52 });
            if (char.following) item('取消跟随', '让她留在这里', '', () => toggleFollow(char.id));
            else item('邀请跟随', char.trust >= 55 ? '路上只有你们两个' : '你去哪里，她去哪里', mind(willingToMeet(char)), () => toggleFollow(char.id), { no: !willingToMeet(char) });
            if (pRoom && zone !== 'room_' + char.id) item('邀去' + pRoom.name, '她的房间，进去后会反锁', mind(char.trust >= 55 || willingToMeet(char), '10 分钟'), inviteRoom, { no: !(char.trust >= 55 || willingToMeet(char)) });
            const others = state.characters.filter(c => c.id !== char.id && c.zone === zone && !c.restrained);
            const asked = state.shareKey === phaseIndex();
            if (others.length) item('提议加入第三个人', '两人都同意才会开始，把柄在这里没有用', asked ? '本时段已提过' : '选择', asked ? null : () => { tab = 'third'; render(); });
          },
          third: () => {
            state.characters.filter(c => c.id !== char.id && c.zone === zone && !c.restrained).forEach(o => {
              item('与' + o.name + '，三人相处', '你们三个人一起', '10 分钟', () => proposeShare(char.id, o.id, 'share'));
              item('与' + o.name + '，交换独处', '她们单独相处，你守在门外；' + o.name + '用一条情报交换', '10 分钟', () => proposeShare(char.id, o.id, 'swap'));
            });
          },
          vow: () => {
            VOW_KEYS.forEach(k => item(STANDING[k].title, STANDING[k].desc, char.standing === k ? '解除' : '5 分钟', char.obey >= 50 ? () => setStanding(char.id, k) : null));
          },
          pact: () => {
            const rule = CHAR_RULES[char.id], has = state.rules && state.rules[char.id];
            const can = char.trust >= 60 || char.dependency >= 50 || levs.length > 0;
            if (rule) item('长期约定 · ' + rule.title, has || can ? rule.desc : rule.desc.replace(/。$/, '') + '。需信任 60 或依赖 50', has ? '已生效' : can ? '立约' : '还不行', has || !can ? null : () => establishRule(char.id));
            if (!char.pact) {
              if (!char.restrained) item('约定由你下指令', '她随时可以说不，把柄在这里没有用', mind(orderBase(char) >= 25, '10 分钟'), () => makePact(char.id), { no: orderBase(char) < 25 });
            } else {
              const done = char.orderKey === phaseIndex();
              item('下达指令', '默契 ' + char.obey + (done ? ' · 这个时段已经够了' : char.obey < 50 ? ' · 到 50 可立私密约定' : ''), '25 分钟', done ? null : () => startOrders(char.id));
              if (char.obey >= 50 || char.standing) item('私密约定' + (char.standing ? ' · ' + STANDING[char.standing].title : ''), char.standing ? '她带着它，夜里等你检查' : '她白天也带着，人前只有你们两个懂', char.standing ? '更换' : '选择', () => { tab = 'vow'; render(); });
            }
            if (char.dependency >= 40 && !isCooling(char)) item('拉开距离', '依赖 -20，今明两个时段不再加深，她会受伤', '15 分钟', () => breakDependency(char.id));
          }
        };
        const inviteRoom = () => {
          if (outOfTime()) return;
          if (char.trust < 55 && !willingToMeet(char)) {
            char.alert = clamp100(char.alert + 5);
            addLog('【私人区域】' + char.name + '婉拒了你前往她的「' + pRoom.name + '」。', 'warn');
            showToast(char.name + '还不愿带你进她的私人房间', 'warn');
            playTone('warn');
          } else {
            const pZone = ROOMS['room_' + char.id] ? 'room_' + char.id : pRoom.base;
            advanceMinutes(10);
            state.player.zone = pZone; char.zone = pZone; char.following = false;
            const dst = roomCenter(pZone, 0); state.player.tx = dst.nx; state.player.ty = dst.ny;
            const cdst = roomCenter(pZone, 1); char.tx = cdst.nx; char.ty = cdst.ny;
            if (ROOMS[pZone].lockable) state.lockedRooms[pZone] = true;
            gainTrust(char, 5); char.alert = Math.max(0, char.alert - 8);
            addMemory(char.id, '曾邀你进入「' + ROOMS[pZone].name + '」独处');
            addLog('【私人区域】' + char.name + '领你走进了她的「' + ROOMS[pZone].name + '」，关上门后外界声音渐远。', 'info');
            showToast('已受邀进入' + char.name + '的「' + ROOMS[pZone].name + '」', 'info');
            playTone('ok');
          }
          closeSheet('sheetAction'); saveState(); renderUI();
        };
        const render = () => {
          const page = tab === 'third' ? 'together' : tab === 'vow' ? 'pact' : tab;
          tabs.innerHTML = '';
          [['talk', '谈话'], ['together', '同行'], ['pact', '约定']].forEach(([k, name]) => {
            make(tabs, k === page ? 'on' : '', name, () => { tab = k; render(); });
            tabs.lastChild.setAttribute('aria-pressed', String(k === page));
          });
          document.getElementById('sheetTalkSetup').classList.toggle('hidden', tab !== 'talk');
          document.getElementById('sheetWill').classList.toggle('hidden', tab !== 'talk');
          const usesLev = tab === 'talk' || (tab === 'together' && !char.restrained && (zone === 'basement' || zone === 'rooftop'));
          document.getElementById('sheetLevBox').classList.toggle('hidden', !levs.length || !usesLev);
          box.innerHTML = '';
          pages[tab]();
          showWill();
        };
        levChk.onchange = render;

        const refreshSheet = () => {
          renderRoomGuests(document.getElementById('sheetGuests'), char.id, refreshSheet);
          if (tab === 'third' && !others(char).some(c => !c.restrained)) tab = 'together';
          // 需要你先回应的事，放在最上面
          urgent.innerHTML = '';
          if (char.restrained && zone === 'basement') item('解除限制', '她仍被束缚着', '松开', () => toggleRestraint(char.id), { to: urgent });
          if (liveEnvy() && state.envy.id === char.id && char.zone === zone) item('她在吃醋', '因为你和' + getChar(state.envy.about).name, '去她身边', meetEnvy, { to: urgent });
          if (canCue(char)) item('给她一个眼神', '当着' + others(char).map(o => o.name).join('、') + '的面，只有她懂', '10 分钟', () => giveCue(char.id), { to: urgent });
          if (vowReady(char) && dueCheck(char)) item('检查她有没有做到', '「' + STANDING[char.standing].title + '」' + (others(char).length ? '，要等只剩你们两个' : ''), others(char).length ? '还有别人' : '15 分钟', others(char).length ? null : () => checkVow(char.id), { to: urgent });
          if (char.craving) item('陪她一会儿', '她在等你回应，两次落空她会自己离开', '20 分钟', () => comfortChar(char.id), { to: urgent });
          if (dreamReady(char)) item('听她说一个梦', '她好像记得你' + (alone(char) ? '' : '，要等只剩你们两个'), alone(char) ? '15 分钟' : '还有别人', alone(char) ? () => hearDream(char.id) : null, { to: urgent });
          if (soreReady(char)) item('她在怕你', '她不记得为什么' + (alone(char) ? '' : '，要等只剩你们两个'), alone(char) ? '20 分钟' : '还有别人', alone(char) ? () => meetSore(char.id) : null, { to: urgent });
          if (letterReady(char)) item('听她说 · 后续', storyIndex[char.id].letter, alone(char) ? '15 分钟' : '还有别人', alone(char) ? () => openLetter(char.id) : null, { to: urgent });
          if (storyReady(char)) {
            const alone = !state.characters.some(o => o.id !== char.id && o.zone === zone);
            item('听她说', '「' + storyIndex[char.id].titles[storyOf(char).step] + '」' + (alone ? '' : '，要等只剩你们两个'), alone ? '20 分钟' : '还有别人', alone ? () => openStory(char.id) : null, { to: urgent });
          }
          const debts = openDebts(char.id);
          if (debts.length) item('偿还债务', debts[0].summary.replace(/^条件债务：/, ''), '20 分钟', () => repayDebt(char.id), { to: urgent });
          render();
        };
        refreshSheet();

        openSheet('sheetAction');
      }


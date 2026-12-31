      // 在不同房间找到钥匙和图纸，开启双向暗道。
      const FURNITURE = {
        living: ['壁炉架', '一把细小的铜钥匙藏在钟摆后，齿口还沾着书架的木屑。'],
        study: ['书柜夹层', '旧平面图上，书房与花园之间有一条细线。旁边画了一把铜钥匙。'],
        garden: ['石凳', '石缝里有一支压平的干花。石凳背后隐约可见一道门缝。', 'flower', '干花'],
        kitchen: ['茶柜', '瓷罐底还有一包没拆封的桂花茶。', 'tea', '茶叶'],
        music: ['琴凳', '翻开坐垫，一页手写的旋律掉到了地上。', 'sheetmusic', '乐谱'],
        balcony: ['藤椅', '毯子里卷着一条干净的围巾。', 'scarf', '围巾'],
        pool: ['储物柜', '柜子内侧粘着一枚彩色贝壳。', 'shell', '贝壳'],
        bar: ['吧台抽屉', '一瓶未开的红酒，上面写着明年再喝。', 'wine', '红酒']
      };
      function renderExploration() {
        const box = document.getElementById('exploration');
        if (box.classList.contains('hidden')) return;
        const zone = state.player.zone, seen = state.furniture || {}, entry = FURNITURE[zone];
        box.replaceChildren();
        box.appendChild(document.createElement('p')).textContent =
          '暗道 · ' + (seen.living ? '已得铜钥匙' : '去客厅找钥匙') + ' · ' + (seen.study ? '已得图纸' : '去书房找图纸');
        if (entry && !seen[zone]) {
          const [name, text, item, label] = entry;
          actionButton(box, '查看' + name, () => {
            if (busy() || state.player.zone !== zone || state.furniture?.[zone] || !advanceMinutes(5)) return;
            (state.furniture ||= {})[zone] = true;
            if (item) state.items[item] = (state.items[item] || 0) + 1;
            addLog('【' + name + '】' + text, 'info');
            saveState(); renderUI();
            showMoment(cinematicArt(zone, [], "探索发现", artDoor()), name, text, null, true);
          }, '5 分钟 · ' + (label || '暗道线索'));
        } else if (entry) box.appendChild(document.createElement('p')).textContent = entry[1];
        if (seen.living && seen.study && ['study', 'garden'].includes(zone)) {
          const to = zone === 'study' ? 'garden' : 'study';
          actionButton(box, '穿过暗道去' + ROOMS[to].name, () => movePlayerTo(to, 2), '2 分钟');
        }
        const here = state.characters.filter(c => c.zone === zone && !c.restrained);
        for (const spot of ROOM_HOTSPOTS[zone] || []) {
          const d = TOGETHER[spot.action];
          if (!d) continue;
          const used = state.togetherKey?.[spot.action] === phaseIndex();
          const reactions = here.map(c => c.name + (d.dislikes?.includes(c.id) ? '会不自在，信任下降' :
            d.likes?.includes(c.id) ? '喜欢，信任额外上升' : '信任上升'));
          const effect = reactions.join('、') || (state.immersive ? '风声下降' : '风声 -3');
          actionButton(box, spot.label, used ? null : () => doTogether(spot.action),
            used ? '本时段已完成' : d.cost + ' 分钟 · ' + effect);
        }
        if (ROOM_CLUES[zone] && !hasClue(zone)) actionButton(box, '搜查证物', searchCurrentRoom, '15 分钟');
        if (!box.querySelector('button') && !entry) box.appendChild(document.createElement('p')).textContent = '这间屋子没有新的发现。';
      }

      const HOUSE_EVENTS = [
        ['lights', '突然停电', '灯灭了。楼梯上有人停下脚步，摸索着找扶手。', '点亮应急灯', '全员警觉-4', () => everyone({ alert: -4 }), '去配电箱查原因', '风声-8', () => bumpRumor(-8)],
        ['knock', '三声轻叩', '门口放着一封没有收信人的信，信封上只有一朵花。', '交到前台', '风声-6', () => bumpRumor(-6), '逐个询问失主', '全员信任+2', () => everyone({ trust: 2 })],
        ['meeting', '楼梯间偶遇', '两个人抱着同一摞档案，一上一下，都笑了起来。', '帮忙整理', '全员信任+2', () => everyone({ trust: 2 }), '替她们守住秘密', '风声-7', () => bumpRumor(-7)],
        ['missing', '找不到的房卡', '雨伞桶里压着一张被水泡皱的房卡。', '擦干后挂回原处', '全员警觉-5', () => everyone({ alert: -5 }), '请管家换锁', '风声-9', () => bumpRumor(-9)]
      ];
      HOUSE_EVENTS.forEach(([id, title, text, a, x, first, b, y, second]) => {
        NIGHT_EVENTS.push({ id: 'house_' + id, title, text, choices: [[a,x,first],[b,y,second]].map(([label, hint, run]) => ({
          label: label + '（' + hint + '）', apply: () => { run(); addLog('【' + title + '】' + label, 'info'); }
        })) });
      });

      const PAIR_SCENES = {
        friends: ['一起修相册', '两人把褪色的照片排满长桌，想请你帮忙挑封面。', '一起挑一张', '友谊加深'],
        compete: ['同一把钥匙', '两个人都想第一个进档案室，谁也不肯让步。', '提议轮流保管', '缓和竞争'],
        mistake: ['拿错的信', '一封寄错的信让两人误以为对方在打听自己的事。', '请她们核对邮戳', '解开误会'],
        peace: ['迟来的道歉', '两人各自带来一杯茶，却谁都不好意思先坐下。', '腾出一张空桌', '促成和解']
      };
      function planEncounters() {
        state.visitOffer = null;
        state.pairOffer = null;
        const pool = state.characters.filter(c => !c.restrained && !c.following && c.id !== state.arrival &&
          c.id !== liveInvite()?.id && c.id !== liveChat()?.id && c.id !== liveEnvy()?.id);
        if (!state.arrival && !liveChat() && !liveInvite() && (state.freePlay || Math.random() < 0.45)) {
          const candidates = pool.filter(c => c.trust >= 50 && c.alert < 60 && c.zone !== state.player.zone && willingToMeet(c) && !openDebts(c.id).length);
          const c = candidates[Math.floor(Math.random() * candidates.length)];
          if (c) {
            const visit = c.trust >= 70 || Math.random() < 0.5;
            state.visitOffer = { id: c.id, visit };
            pushIncomingDm(c.id, visit ? '有件事想当面告诉你。我可以去找你吗？' : '我在' + ROOMS[c.zone].name + '，要过来喝杯茶吗？');
          }
        }
        const rest = pool.filter(c => c.id !== state.visitOffer?.id);
        if (rest.length < 2 || (!state.freePlay && Math.random() > 0.45)) return;
        const a = rest.splice(Math.floor(Math.random() * rest.length), 1)[0];
        const b = rest[Math.floor(Math.random() * rest.length)];
        const score = pairScore(a.id, b.id);
        const kind = score < 0 ? 'peace' : Math.random() < 0.35 ? 'mistake' : score >= 6 ? 'friends' : 'compete';
        state.pairOffer = { a: a.id, b: b.id, kind };
      }
      function renderEncounters() {
        const visit = document.getElementById('visitOffer'), pair = document.getElementById('pairOffer');
        const v = state.visitOffer, c = v && getChar(v.id);
        visit.classList.toggle('hidden', !c || c.restrained);
        if (c) {
          const here = c.zone === state.player.zone;
          visit.textContent = c.name + (here ? '在这里等你 · 交流' : v.visit ? '想来找你 · 邀请 5 分钟' : '邀你去' + ROOMS[c.zone].name + ' · 前往 5 分钟');
          visit.onclick = () => {
            if (busy() || v !== state.visitOffer || c.restrained) return;
            if (c.zone !== state.player.zone) {
              if (v.visit) inviteGuestHere(c.id); else movePlayerTo(c.zone);
            }
            if (c.zone !== state.player.zone) return;
            state.visitOffer = null;
            addLog('【相约】你和' + c.name + '在' + ROOMS[c.zone].name + '碰面了。', 'info');
            saveState(); renderUI();
            if (!anyLayer()) openActionSheet(c.id);
          };
        }
        const e = state.pairOffer, a = e && getChar(e.a), b = e && getChar(e.b);
        const scene = e && Object.hasOwn(PAIR_SCENES, e.kind) && PAIR_SCENES[e.kind];
        pair.classList.toggle('hidden', !scene || !a || !b || a.restrained || b.restrained);
        if (!scene || !a || !b) return;
        const title = a.name + '与' + b.name + ' · ' + scene[0];
        pair.textContent = title + ' ›';
        pair.onclick = () => {
          const resolve = help => {
            if (state.pairOffer !== e || busy()) return;
            if (help && state.minutes + 10 > PHASE_LIMIT) return showToast('需要 10 分钟，时间不够了', 'warn');
            checkpoint(title);
            if (help) advanceMinutes(10);
            const delta = help ? (e.kind === 'peace' ? 16 : 8) : (e.kind === 'friends' ? 2 : -6);
            shiftPair(a.id, b.id, delta);
            if (help) for (const person of [a,b]) gainTrust(person, 3);
            state.pairOffer = null;
            addLog('【' + title + '】' + (help ? scene[3] : '让她们自己决定') + '，关系' + (delta > 0 ? '好转' : '变冷') + '。', 'info');
            closeSheet('moment'); saveState(); renderUI();
          };
          openingStep(artDoor(), title, scene[1], [
            [scene[2], '10 分钟 · ' + scene[3] + ' · 双方信任上升', () => resolve(true)],
            ['让她们自己决定', e.kind === 'friends' ? '友谊略增' : '关系变冷', () => resolve(false)]
          ]);
        };
      }

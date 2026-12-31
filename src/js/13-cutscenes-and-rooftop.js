      // ===== 过场画面：只画物件与远影，不画人的状态 =====
      const RAIN = Array.from({ length: 26 }, (_, i) => { const x = (i * 71) % 400, y = (i * 113) % 400; return '<path d="M' + x + ' ' + y + 'l-5 26"/>'; }).join('');

      // 天台：对楼亮灯的窗越多，暴露越高；被看见时，其中一扇窗里站着人
      // 栏杆前的背影：披着外套、领口松开、外套滑下、被抱住、相吻
      function roofFigure(pose) {
        const head = x => '<circle cx="' + x + '" cy="246" r="11"/><path d="M' + (x - 11) + ' 246c-2-16 24-16 22 0 2 10 1 17-2 21h-18c-3-4-4-11-2-21z"/>';
        const slim = x => '<path d="M' + (x - 4) + ' 258h8l2 8c9 2 14 7 14 16l-3 28 5 48h-9l-9-40-5 0-9 40h-9l5-48-3-28c0-9 5-14 14-16z"/>';
        const man = (x, h) => '<circle cx="' + x + '" cy="' + h + '" r="11.500"/><path d="M' + (x - 5) + ' ' + (h + 11) + 'h10l3 8c14 3 19 11 20 26l3 44-3 ' + (364 - h - 89) + 'h-11l-9-34-9 34h-11l-3-' + (364 - h - 89) + ' -3-44c1-15 6-23 20-26z" transform="translate(0 0)"/>';
        const rim = d => '<path d="' + d + '" fill="none" stroke="#cda873" stroke-opacity=".55" stroke-width="1.200"/>';
        if (pose === 'slip') return '<g fill="#0a0a09">' + head(195) + slim(195) + '<path d="M176 288c-9 10-13 32-14 62h16c0-24 3-44 7-54zM214 288c9 10 13 32 14 62h-16c0-24-3-44-7-54z"/></g>' + rim('M180 268c-5 5-6 10-6 18M210 268c5 5 6 10 6 18');
        if (pose === 'hold') return '<g fill="#0a0a09">' + head(191) + '<path d="M176 262h30l8 96h-46z"/>' + man(203, 236) + '</g>' + rim('M181 262c-7 7-10 17-11 30M226 268c6 6 8 16 9 28');
        if (pose === 'kiss') return '<g fill="#0a0a09">' + '<g transform="rotate(7 184 300)">' + head(184) + slim(184) + '</g>' + man(210, 237) + '<path d="M192 272c12-6 26-8 38-4l-1 8c-12-3-24-1-35 5z"/></g>' + rim('M232 266c6 6 8 16 9 28');
        return '<g fill="#0a0a09">' + head(195) + '<path d="M190 258h10l3 8c12 3 17 10 18 24l5 58h-62l5-58c1-14 6-21 18-24z"/><path d="M182 346h9v18h-9zM199 346h9v18h-9z"/></g>' + rim('M176 268c-6 6-8 14-9 24l-4 54') + (pose === 'collar' ? rim('M186 262c4 6 14 6 18 0M213 268c7 6 9 14 10 24l3 40') : '');
      }
      function artRoof(risk, seen, pose, from) {
        const cells = Array.from({ length: 40 }, (_, i) => i), order = cells.slice().sort((a, b) => (a * 17) % 41 - (b * 17) % 41);
        const lit = new Set(order.slice(0, Math.round(risk / 100 * 34))), was = new Set(order.slice(0, Math.round((from == null ? risk : from) / 100 * 34))), watcher = 19;
        const windows = cells.map(i => {
          const x = 66 + (i % 8) * 33, y = 34 + Math.floor(i / 8) * 36, w = seen && i === watcher;
          return '<rect x="' + x + '" y="' + y + '" width="17" height="22" fill="' + (w ? '#f0c987' : lit.has(i) ? '#a9834f' : '#20262a') + '"' + (!w && lit.has(i) ? ' opacity=".62"' : '') + (!w && lit.has(i) && !was.has(i) ? '><animate attributeName="opacity" from="0" to=".62" begin="' + (0.3 + (i % 5) * 0.25) + 's" dur=".5s" fill="backwards"/></rect>' : '/>') +
            (w ? '<path d="M' + (x + 3) + ' ' + (y + 22) + 'c0-8 3-9 5.500-9s5.500 1 5.500 9z" fill="#17130f"/><circle cx="' + (x + 8.5) + '" cy="' + (y + 9) + '" r="3.400" fill="#17130f"/>' : '');
        }).join('');
        return '<svg viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3840"/><stop offset="1" stop-color="#12110f"/></linearGradient><radialGradient id="mPool"><stop offset="0" stop-color="#cda873" stop-opacity=".42"/><stop offset="1" stop-color="#cda873" stop-opacity="0"/></radialGradient></defs>' +
          '<rect width="390" height="400" fill="url(#mSky)"/><path d="M0 90h40v310H0zM346 60h44v340h-44z" fill="#1a2124"/><path d="M48 14h288v300H48z" fill="#171c1f"/>' + windows +
          '<ellipse cx="195" cy="352" rx="130" ry="34" fill="url(#mPool)"/><path d="M0 356h390v44H0z" fill="#12110f"/><path d="M0 322h390v5H0zM30 326h3v32h-3zM110 326h3v32h-3zM278 326h3v32h-3zM356 326h3v32h-3z" fill="#0d0d0c"/>' +
          roofFigure(pose) +
          '<g stroke="#cfd8da" stroke-opacity=".2">' + RAIN + '</g></svg>';
      }

      // 地下室：灯下的一把椅子。系着的带子表示受限，松开后垂落在地
      function artChair(tied) {
        return '<svg viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="mLamp" cx=".5" cy=".2" r=".75"><stop offset="0" stop-color="#8a6238"/><stop offset=".4" stop-color="#3a2b1e"/><stop offset="1" stop-color="#12110f"/></radialGradient></defs>' +
          '<rect width="390" height="400" fill="url(#mLamp)"/><g stroke="#0f0d0b" stroke-opacity=".5" fill="none"><path d="M0 70h390M0 140h390M0 210h390M0 280h390M60 0v70M170 0v70M300 0v70M20 70v70M120 70v70M250 70v70M350 70v70M70 140v70M320 140v70M20 210v70M120 210v70M280 210v70M370 210v70"/></g>' +
          '<path d="M195 0v52" stroke="#0a0a09" stroke-width="2"/><path d="M180 52h30l6 12h-42z" fill="#0a0a09"/><circle class="lamp" cx="195" cy="71" r="8" fill="#f3d3a0"/>' +
          '<path d="M0 310h390v90H0z" fill="#151210"/><ellipse cx="195" cy="352" rx="112" ry="18" fill="#0a0908" opacity=".7"/>' +
          '<g fill="none" stroke="#0b0a09" stroke-width="8" stroke-linecap="round"><path d="M152 150v200M238 150v200M152 156c26-10 60-10 86 0M152 196h86M152 262h86"/></g><path d="M144 256h102l12 18H132z" fill="#0b0a09"/><path d="M136 274v82M254 274v82" stroke="#0b0a09" stroke-width="8" stroke-linecap="round"/><path d="M148 150v104" stroke="#cda873" stroke-opacity=".5"/>' +
          (tied ? '<g fill="none" stroke="#b9605a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M150 214c28 8 62 8 90 0M150 224c28 8 62 8 90 0"/><path d="M195 224c-26-22-40-6-24 4 8 4 18 0 24-4zM195 224c26-22 40-6 24 4-8 4-18 0-24-4z"/><path d="M193 226c-6 18-14 26-12 44M197 226c6 16 16 24 12 50"/></g>'
            : '<g fill="none" stroke="#b9605a" stroke-width="5" stroke-linecap="round"><path d="M226 256c12 6 14 30 8 52-6 24 18 40 44 34 22-6 20-22 2-20-20 2-22 26 6 32 16 4 34 0 44-6"/></g>') + '</svg>';
      }

      // 等本轮按钮绑定结束再判断，任何含选择或后续操作的剧情都不能自动带过。
      let momentSerial = 0;
      function trackReading(title, text, more) {
        const serial = ++momentSerial;
        if (more) return;
        Promise.resolve().then(() => {
          const panel = document.getElementById('moment');
          if (serial !== momentSerial || panel.classList.contains('hidden') ||
              document.getElementById('momentChoices').childElementCount ||
              document.getElementById('btnMomentClose').classList.contains('hidden')) return;
          try {
            const key = STORAGE_KEY + '_read', token = JSON.stringify([title, text]);
            const seen = JSON.parse(localStorage.getItem(key) || '[]');
            if (seen.includes(token)) {
              if (state.skipRead) { closeSheet('moment'); showToast('已跳过 · ' + title, 'info'); }
            } else localStorage.setItem(key, JSON.stringify([...seen.slice(-149), token]));
          } catch (e) {}
        });
      }

      // 电影风格仅为普通叙事画面提供场景与现有头像，不替换特殊提示图或改变任何剧情选择。
      function cinematicArt(zone, ids = [], chapter = '老宅片刻', detail = '') {
        const room = ROOMS[zone] || ROOMS.living;
        const bg = room.bgScene || room.id;
        const key = ASSETS.scenes[bg] ? bg : 'living';
        const people = [...new Set(ids)].filter(id => Object.hasOwn(ASSETS.chars, id)).slice(0, 2);
        const day = state.phase === 'day';
        const portraits = people.map(id => '<figure class="cinema-portrait"><img src="' + ASSETS.chars[id] + '" alt="" decoding="async"></figure>').join('');
        const rain = !day && ['rain', 'water'].includes(ROOM_FX[key]);
        const phase = dayLabel() + ' · ' + room.name;
        return '<div class="cinema-art' + (day ? ' cinema-day' : '') + (rain ? ' cinema-wet' : '') + '" aria-hidden="true">' +
          '<img class="cinema-bg" src="' + ASSETS.scenes[key] + '" alt="" decoding="async">' +
          '<div class="cinema-shade"></div><div class="cinema-weather"></div>' +
          '<div class="cinema-kicker"><span>夜约</span><i></i><span>' + chapter + '</span></div>' +
          (people.length ? '<div class="cinema-cast' + (people.length > 1 ? ' cinema-duo' : '') + '">' + portraits + '</div>' : '') +
          (detail ? '<div class="cinema-detail">' + detail + '</div>' : '') +
          '<div class="cinema-location"><i></i>' + phase + '</div></div>';
      }

      function showMoment(art, title, text, more, always) {
        if (!always) markAlbum('moments', title);
        if (state.momentsOff && !always) { showToast(title, 'info'); return; }
        trackReading(title, text, more);
        const artBox = document.getElementById('momentArt');
        artBox.innerHTML = art;
        document.getElementById('moment').classList.toggle('cinema-moment', !!artBox.querySelector('.cinema-art'));
        // 切换分镜时还原文字阅读位置；按钮不延迟出现，不限制玩家操作。
        artBox.nextElementSibling.scrollTop = 0;
        document.getElementById('momentText').scrollTop = 0;
        document.getElementById('momentTitle').textContent = title;
        const copy = document.getElementById('momentText');
        copy.textContent = '';
        if (artBox.querySelector('.cinema-art')) {
          const line = document.createElement('span');
          line.className = 'cinema-copy';
          line.textContent = text;
          copy.appendChild(line);
        } else copy.textContent = text;
        document.getElementById('momentChoices').innerHTML = '';
        document.getElementById('btnMomentClose').textContent = '继续';
        document.getElementById('btnMomentClose').classList.remove('hidden');
        const advance = document.getElementById('btnMomentAdvance');
        advance.classList.toggle('hidden', state.minutes < PHASE_LIMIT || busy() || openingOn || isOpen('nightReportModal'));
        advance.textContent = state.phase === 'night' ? '时间已到 · 结束今晚' : '时间已到 · 等到入夜';
        const mb = document.getElementById('btnMomentMore');
        mb.classList.toggle('hidden', !more);
        if (more) { mb.textContent = more.label; mb.onclick = more.run; }
        document.getElementById('moment').classList.remove('hidden');
        document.getElementById('btnMomentClose').focus({ preventScroll: true });
      }

      function toggleRestraint(charId, useLev) {
        const char = getChar(charId);
        if (!char || state.player.zone !== 'basement') return;
        if (!char.restrained) {
          if (outOfTime()) return;
          const comp = evaluateCompliance(char, [], useLev) - 15;
          if (comp < 52) {
            char.alert = clamp100(char.alert + 10);
            addLog(char.name + '拒绝被限制行动（配合度 ' + Math.max(5, comp) + '%）。', 'warn');
            playTone('warn'); showToast(char.name + '不同意被限制，需先建立信任', 'warn');
            closeSheet('sheetAction'); saveState(); renderUI(); return;
          }
          advanceMinutes(10);
          char.restrained = true; char.coerced = !!useLev; char.following = false; char.alert = Math.min(100, char.alert + 15);
          addRecord('restraint', 'player', char.id, char.name + '在地下室处于限制状态（跨晚保留）。');
          addLog('【地下室限制】对' + char.name + '施加了限制状态。', 'warn');
          playTone('warn'); vibrate(45); showMoment(artChair(true), char.name + (useLev ? '没有看你' : '同意了'), useLev ? '她伸出手，只因为你握着那件事。带子系好了，谁都没有说话。' : '带子系好，留了两指宽的余地。只要她开口，你就会解开。');
        } else {
          // 解除限制不受时段用尽影响
          addClock(10);
          char.restrained = false;
          state.records.forEach(r => { if (r.type === 'restraint' && r.targetId === char.id && !r.resolved) r.resolved = true; });
          addLog('【解除限制】解除了' + char.name + '的限制状态。', 'info');
          playTone('ok'); showMoment(artChair(false), '带子松开了', char.name + '活动了一下手腕，没有急着离开。');
        }
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // 和你越熟，越敢站到栏杆边
      function displayFear(char) { return ({ risk_averse: 28, hedonist: -15 }[char.traitKey] ?? 10) - bondTier(char.id) * (char.traitKey === 'risk_averse' ? 14 : 5); }
      function triggerRooftopDisplay(charId, useLev) {
        const char = getChar(charId);
        if (!char || state.player.zone !== 'rooftop' || outOfTime()) return;
        const comp = evaluateCompliance(char, [], useLev) - displayFear(char);
        if (comp < 52) {
          char.alert = Math.min(100, char.alert + 10);
          addLog(char.name + '拒绝在雨夜天台冒险展示（配合度 ' + Math.max(5, comp) + '%）。', 'warn');
          playTone('warn'); showToast(char.name + '抗拒天台暴露，可先搜查天台速记本或地下室拉闸断电', 'warn');
          saveState(); renderUI(); return;
        }
        if (!advanceMinutes(15)) return;
        // 她情愿、又没有别人在场，才一步步来；被把柄逼来的只有冷冷的一幕
        if (!useLev && !char.coerced && !state.momentsOff && !state.characters.some(c => c.zone === 'rooftop' && c.id !== char.id)) { spawnRipple(char.nx, char.ny, '#22d3ee'); roofStart(char); return; }
        const risk = computeExposure('rooftop');
        addLog('【天台展示】' + char.name + '在夜风中完成高风险展示（暴露 ' + risk + '%）。', 'warn');
        spawnRipple(char.nx, char.ny, '#22d3ee');
        const presentW = state.characters.filter(c => c.zone === 'rooftop' && c.id !== char.id);
        let seenBy = presentW.map(w => w.name).join('、');
        if (presentW.length > 0) {
          presentW.forEach(w => handleWitness(w, char, '天台展示'));
        } else if (Math.floor(Math.random() * 100) < risk) {
          const others = state.characters.filter(c => c.id !== char.id);
          const w = others[Math.floor(Math.random() * others.length)];
          seenBy = w.name;
          handleWitness(w, char, '天台展示（远处目击）');
        } else {
          gainDep(char, 12); checkEvolution(char);
          playTone('ok');
        }
        showMoment(artRoof(risk, !!seenBy), seenBy ? '有人看见了' : '没有人看见',
          char.name + '解下围巾，站进灯光里，没有躲。' + (seenBy ? '你抬起头时，' + seenBy + '正看着这里。' : '对楼的灯亮着，窗后始终没有人影。'));
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // ===== 天台：走到栏杆边 → 露到哪里 → 停多久、怎么对她 → 有人影时躲不躲 → 收尾 =====
      // show 依次为：松开领口、外套滑下肩、外套底下什么也不留
      const ROOF = {
        lin: { rail: '她一步一步走到栏杆边，手扶上去，又缩回来，再扶上去。“四十扇窗，”她数完了，声音发紧，“每一扇都看得见这里。”她没有往后退，只是回头看你，等你说下一句。',
          show: ['她解开两颗扣子，雨丝落进去，她轻轻一抖。“这样……算露出来了吗？”她拿不准，低头看了看自己，又抬头看你的脸，从你脸上找到了答案。', '外套从她肩上滑下去，挂在臂弯里。她的肩胛骨收得紧紧的，像一对还没有学会打开的翅膀。你说，站直。它们就慢慢地，打开了。', '她把扣子从下往上解开，然后抓着衣襟，迟迟没有松手。底下什么也没有。“你说可以，我就松。”你说可以。风替她做完了剩下的。'],
          stay: '你往后退了一步，只是看着她。她孤零零地站在那片开阔里，手抬起来想遮，又自己放了下去。“我不挡，”她小声说，“你想看，我就不挡。”', hold: '你从背后把她裹进自己的外套里。她绷着的脊背一下子软了，整个人向后靠过来，后脑勺抵着你的下巴，长长地出了一口气：“……现在我谁也不怕了。”', kiss: '你把她转过来，让她背靠着栏杆。身后是四十扇窗，她却闭上了眼睛，踮着脚迎上来，吻得又笨又用力，忘了自己站在哪里。',
          bold: '她抖得厉害，却没有躲。她拉起你的手，按在自己敞开的衣襟里，对着那扇窗，把下巴一点一点抬了起来：“……看见就看见吧。我是他的。”', hide: '你一转身，把她整个人挡在怀里。她揪着你的衣服，一动不敢动，过了好久才闷声问：“走了吗？”你说走了。她没有松手：“再挡一会儿。”',
          after: '你把她带到水箱后面，那里谁也看不见。她背贴着墙，腿还是软的，眼睛却比刚才还要亮。“在外面的时候，”她抓着你的袖口，“我一直在想，要是没有别人……你会对我做什么。”' },
        shen: { rail: '“好高。”她两只手都抓着你的胳膊，往下看了一眼，马上把脸埋进你袖子里。过了一会儿，她自己探出头来，往前挪了半步，又半步：“……你别放手，我就敢过去。”',
          show: ['她解一颗，抬头看看对面，再解一颗，再看看。锁骨露出来的时候，她自己先“呀”了一声，伸手捂住，又从指缝里看你有没有在笑。', '她让外套滑下去，两条胳膊抱住自己，冷得直缩，肩头上起了一层小小的疙瘩。“你快说好看，”她牙齿打着架催你，“你说了我就不冷了。”', '她背过身去弄了很久，转回来的时候把外套裹得严严实实。“……里面没有了，”她脸红得要滴血，抓着你的手伸进衣襟里，“不信你摸。”'],
          stay: '你松开手，退了一步。她慌了一下，然后发现自己居然站住了。她慢慢张开手臂，衣襟跟着敞开，雨落在她身上，她仰起脸笑了：“我一点都不怕了！你看见了吗？我一点都不怕！”', hold: '你从后面抱住她，把她两只冰凉的手拢在掌心里。她往你怀里钻，钻到不能再钻，小小声地说：“我能听见你的心跳，它在替我数还有几盏灯。”', kiss: '你低头吻她，她“唔”了一声，两只手不知道往哪里放，最后一把抓住了身后的栏杆，把自己拉成一张小小的弓，全都递到了你面前。',
          bold: '“有人……”她吓得一哆嗦，却没有往你身后躲。她吸了吸鼻子，踮起脚来，当着那扇窗，在你唇上响亮地亲了一下：“我、我又没有做坏事。我喜欢他，怎么啦！”', hide: '你一把将她抱起来，转身蹲到矮墙后面。她整个人缩在你膝盖上，紧张得直喘，喘着喘着，忽然噗嗤笑了，赶紧咬住你的肩膀才没有出声。',
          after: '水箱后面又窄又黑，她却像回到了自己的被窝里，手脚一下子都活过来了。“刚才那么冷，”她把冰凉的鼻尖贴在你脖子上，不老实地往下蹭，“你要赔我。要赔很多很多。”' },
        gu: { rail: '她踩着高跟鞋走过去，像走向一张谈判桌，手肘往栏杆上一撑。“对面那栋楼，”她漫不经心地说，“有一半是我客户的。”你问她怕不怕。她转过身来，背靠着栏杆：“我在想，要不要涨价。”',
          show: ['她单手解开领口，一颗，两颗，停在一个可以说是热、也可以说是邀请的位置。“合规，”她瞥你一眼，“目前为止，还合规。”', '外套滑到臂弯，露出一整片背。她没有回头，只是从眼镜边上斜斜地看过来：“愣着做什么。最好的位置给了你，不看，是违约。”', '她把外套拢了拢，走到你面前，拉着你的手放在腰带上。“里面是空的，”她说得像在通报一个数字，睫毛却颤了一下，“你拆，还是我拆？”'],
          stay: '你退开一步，抱起手臂看着她。她任你看，从容地换了条腿站着。十秒，二十秒，那份从容出现了第一道裂缝，她咬住了嘴唇内侧：“……你打算，看到什么时候。”', hold: '你从身后贴上去，把下巴搁在她肩头。她僵了一下，没有说话，手却慢慢覆上来，扣住了你环在她腰间的手。“五分钟，”她说，“不许告诉别人，我让人这样抱过。”', kiss: '她先动的手，扯着你的领口把你拉过去，自己靠上栏杆。口红蹭花了，她用拇指抹了抹你的唇角，看着指腹上那点红：“证据，现在在你身上。”',
          bold: '她看见了那道人影，眯起眼睛认了认，反而笑了。她摘掉眼镜递给你，当着那扇窗，慢慢地把腿环上了你的腰：“既然要留把柄，就留个值钱的。”', hide: '你侧身挡住她，顺势把她按进怀里。对面的人只看得见你的背影。她在你胸前，把呼吸压得又低又稳，过了一会儿，轻轻咬了一口你的扣子：“反应很快。加分。”',
          after: '你把她拽到水箱的阴影里，她的背撞在墙上，发出一声闷响。她没有喊疼，抬手摘了发夹，头发散了一肩。“外面那些，是演给别人看的，”她的声音全哑了，“这里才是正文。”' },
        xu: { rail: '她先把四周的楼看了一圈，哪扇窗有长焦的角度，哪扇没有，看完脸色都变了。“这里是活靶子，”她说。你说那就回去。她站着没动，过了几秒，咬着牙朝栏杆走了过去：“……我拍过那么多别人。”',
          show: ['她拉下风衣的拉链，只拉到胸口。手停在那儿，像按着一道闸门。“就到这里，”她说。你看着她。她瞪着你，又往下，拉了一寸。', '风衣从她肩头滑落，她条件反射地要去抓，被你轻轻握住了手腕。她挣了一下，没有真的用力，露着的肩膀在雨里微微发抖，目光一直钉在对面。', '“疯了，我一定是疯了，”她小声嘟囔着，两手抓住风衣的两边，“三秒。只给你看三秒。”她拉开了。你数到七，她才想起来要合上。'],
          stay: '你退到一步之外，学她平时的样子，用手指比了一个取景框，把她框在里面。她又气又窘，耳朵都红了，过了一会儿，却对着那个框，慢慢地，把头发撩到了一边。', hold: '你从背后抱住她，用外套把两个人一起裹紧。她终于不再盯着那些窗了，闭上眼，后背一下一下地撞着你的胸口，全是心跳：“……你挡着，我就当没有人。”', kiss: '你把她压在栏杆上吻。她起初还睁着眼睛，越过你的肩膀去看对面，看着看着，那双眼睛就失了焦，手从你的衣领伸进去，再也不管什么角度了。',
          bold: '“有镜头。”她浑身一紧。你等着她躲。她却深深吸了口气，扳过你的脸吻下来，另一只手朝那扇窗，竖起了一根手指。“拍，”她喘着气笑，“这张我批准了。”', hide: '她比你更快，抓着你就往矮墙后面一滚。两个人叠在一起，她趴在你身上，侧着耳朵听了很久。“没有快门声，”她松了口气，低下头，才发现自己的风衣，根本没有拉上。',
          after: '水箱后面是死角，她亲自验过的。她把你推进去，自己也挤进来，心跳还没有慢下来，手已经在解你的扣子了。“别问，”她说，“我现在一个问题都不想回答。你动手就是了。”' },
        jiang: { rail: '她提着裙摆走过去，把手放在湿漉漉的栏杆上，像放在琴键上，从左到右轻轻地抚了一遍。“这么大的地方，”她仰起头听雨，“就只有我们两个的声音。”',
          show: ['她把领口的系带抽开，风钻进去，衣襟轻轻地拍着她的胸口。“像翻谱子的声音，”她笑着说，按住了它，又松开手，让它继续翻。', '披肩滑下来的时候，她顺着它的去势转了半圈，把整片肩背交给了雨。水珠顺着脊沟往下走，她数着，“一，二，三，”数到腰窝那里，声音就断了。', '“我上台之前，也是这样的，”她抓着披肩的两角，胸口起伏着，“怕得要命，又想让人听见。”她松开手，披肩落在脚边，她在雨里，朝你一个人，行了个谢幕礼。'],
          stay: '你退开一步，坐在台阶上，像唯一的听众。她望着你，慢慢地哼起一支曲子，随着调子轻轻摇晃，衣襟开了又合，合了又开，每到最高的那个音，就停下来，让你看个清楚。', hold: '你从后面环住她，她把你的手拉到自己身前，一根一根手指摆好位置，像在教你一个和弦。“按住这里，”她往后仰着头，靠在你肩上，“……别松，这个音，我想让它响久一点。”', kiss: '你吻她，她含着没有哼完的那半句，全送进了你嘴里。栏杆硌着她的背，她也不管，手指在你后颈上，弹得一塌糊涂。',
          bold: '她看见了那扇窗后的人，怔了怔，眼里却慢慢亮了起来。她拉着你转了个身，让自己站到最亮的地方，把头仰过去，唱出了声，一点都没有压着。“我不想躲了，”她说，“这首本来就很好听。”', hide: '你用披肩把两个人一起罩住。小小的一团黑暗里，只剩下她的呼吸，又急又热。“休止符，”她用气声说，嘴唇碰着你的嘴唇，“……不许出声的地方，最难忍了。”',
          after: '水箱后面，雨打在铁皮上，叮叮咚咚响成一片。她勾着你的脖子不肯松，发梢上的水一滴一滴落进你的衣领。“正好，”她红着脸说，“这么吵，我可以大声一点了。”' },
        su: { rail: '她三步并作两步蹿过去，一屁股坐上矮墙，晃着两条腿，冲对面那栋楼吹了声口哨。“观众席还挺满，”她扭头看你，拍拍栏杆，“快点呀导演，角儿都等不及了。”',
          show: ['她把领口一扯，扣子崩掉一颗，骨碌碌滚进雨水里。“哎，算了，不要了。”她又扯开一颗，“反正今天，也用不着它们。”', '她把外套往后一抖，露出两个圆润的肩头，左边晃晃，右边晃晃，雨落上去都站不住脚。晃着晃着对上你的眼睛，她脸上的笑，忽然就烧成了别的东西。', '“猜猜我里面穿了什么？”她裹着外套，凑过来让你猜。你猜了三样，她都摇头，然后抓起你的手，塞进衣襟里，笑得花枝乱颤：“什么都没穿！傻了吧！”'],
          stay: '你退后一步，叫她站着别动。她撑了五秒就开始扭，又被你一个眼神钉住。没有人陪她闹，她就只剩下自己，被雨浇着，被你看着，看到后来，她居然害羞了：“……你、你说句话呀。”', hold: '你从背后搂住她，按住她晃个不停的腿。她老实了，往后一靠，后脑勺在你肩窝里蹭来蹭去。“其实有点冷，”她嘟囔着，“我就是嘴硬。你再搂紧一点，别让人知道。”', kiss: '她两条腿一勾，把你拽到跟前，捧着你的脸就亲，亲得满脸是水，分不清是雨还是她。亲完了，她舔舔嘴唇，意犹未尽：“露天的，就是比屋里头香。”',
          bold: '“哟，来真的啦？”她不但没有躲，还朝那扇窗挥了挥手，转身跨坐到你腿上，搂着你的脖子，大声说：“看仔细点！老娘的男人，只许看，不许摸！”', hide: '你捂着她的嘴，把她拖到了矮墙底下。她在你手心里笑个不停，笑得浑身发颤，伸出舌尖舔了你一下，趁你松手，扑上来就咬住了你的下巴。',
          after: '还没走到水箱后面，她就跳到了你背上，咬着你耳朵催你快点。你把她放下来，抵在墙上。她还在笑，笑着笑着声音就矮了下去，贴着你说：“刚才演的都是假的。现在想要，是真的。”' },
        wen: { rail: '她收了伞，走到栏杆边，安静地站了一会儿。“被看见，是人最早的愿望，”她说，“也是最早的恐惧。”她把手伸给你，指尖很凉，“我教别人面对它，教了十年。今天，请你陪我试一次。”',
          show: ['她解开高领后面那颗小小的扣子，把领子一寸一寸折下来，露出从来没有给人看过的那段脖颈。“就这么一点，”她自己也觉得惊讶，“我的手，居然在抖。”', '她让开衫沿着手臂褪下去，没有掉落，挽在手肘上，像一幅还没有完全揭开的画。她转过头来看你，发髻边上落了几缕碎发：“你现在在想什么？不用告诉我。我看见了。”', '“我出门之前，做了一个决定，”她把你的手放在开衫的第一颗扣子上，“里面，我什么都没有穿。”她的眼睛很静，胸口却起伏得厉害，“从那时候到现在，一共四十分钟，我一直在等你发现。”'],
          stay: '你退开一步，坐下，双手交叠，什么也不说。她站在你平时站的位置，成了被看的那一个。沉默很长。她终于笑着摇了摇头，把挡在身前的手拿开了：“……好吧。这就是我。”', hold: '你从背后拥住她，她的头慢慢地，慢慢地，靠到了你的肩上，像终于肯放下一件拿了很久的东西。“别说话，”她闭着眼睛，“让我什么都不分析，就这样，三分钟。”', kiss: '你吻她的时候，她睁着眼睛，想记住每一个细节。第二次吻下来，她就忘了要记。发髻散了，簪子掉在地上，清脆的一声，她没有去捡。',
          bold: '她顺着你的目光看见了那个人。很久，她轻轻地呼出一口气，转过身去，正对着那扇窗，把你的手拉过来，放在自己身上。“我不想再做躲在玻璃后面的那个人了，”她说，“这一次，换我被看见。”', hide: '你撑开伞，伞面往外一斜，把两个人都遮在后面。伞下的地方很小，她的额头贴着你的额头，笑意和呼吸都是温的：“……原来躲起来，也可以是这种感觉。”',
          after: '水箱后面，她靠着墙站定，抬手把被雨打湿的头发拢到一边，声音和平时一样温柔，说出来的话却不是：“刚才在外面，我已经，”她停了停，换成了更诚实的说法，“已经忍不住了。你不要对我太有耐心。”' },
        lu: { rail: '她先检查了门锁，又检查了四周的视线，然后走到栏杆前，背着手，跨立。“制高点，没有掩体，”她报告说，“作为安保顾问，我反对。”她顿了一下，摘下了帽子，“作为我自己……请下令。”',
          show: ['她解开领口第一颗扣子，接着是第二颗，停住，双手放回裤缝。风把领子吹开，露出锁骨上一道旧伤。她目视前方：“……第三颗，等你命令。”', '她把制服脱到手肘，肩背上的线条像刀刻出来的，雨水顺着往下淌。她站得和仪仗队一样直，只有后颈，在你的目光里，一点一点地红了。', '她拉开制服的拉链，拉到底，里面只有皮肤和雨。“全部卸除，”她的声音绷得很紧，手放在两侧，没有去遮，“现在，我是整栋楼最没有防备的人。”'],
          stay: '你退后一步，说，稍息，不许动。她就那样敞着衣襟，站在雨里，一动不动。水珠从下巴滴到胸口，再往下，她一眼都没有看，只有腹部的肌肉，随着你的视线一寸一寸收紧。', hold: '你从背后抱住她。她本能地扣住你的手腕，那是擒拿的起手式，半秒之后，力气散了，她反手把你的手按得更紧：“后背，”她低声说，“从来没有交给过别人。”', kiss: '你扳过她的肩膀吻她。她的背撞在栏杆上，双手攥着横杆，攥得铁管吱呀作响，就是不敢来抱你，怕自己没有轻重。你说，准了。她几乎是立刻，就把你勒进了怀里。',
          bold: '“两点钟方向，有人。”她说完，却没有动。她看了那扇窗很久，抬起手，当着那个人的面，把剩下的扣子全解开了，然后低下头，把额头抵在你的手背上。“让她记住，”她抬起眼，“我归谁指挥。”', hide: '她一把将你按倒，用整个身体盖在你上面。雨打在她背上，她撑着手臂，一滴都没有让你淋到。“目标离开，”她低声说。过了很久，她还没有起来，“……警报，没有解除。”',
          after: '她拉着你退到水箱后面，三面是墙，她选的位置。她把敞开的制服整个脱下来，铺在地上，铺得平平整整，然后抬头看你，眼睛烧得发亮：“阵地，已经布置好了。请你，进攻。”' }
      };
      const ROOF_SHOW = [['只松开领口', 0, 6], ['让外套滑下肩', 8, 10], ['外套底下，什么也不留', 16, 14]];
      const ROOF_MOVE = { stay: ['退后一步，看着她', 14, 10, 0], kiss: ['让她靠着栏杆，吻她', 8, 8, 3], hold: ['从身后抱住她', -10, 4, 7] };

      // 对楼有人望过来的几率：按天台此刻的暴露打个折，再加上你们有多大胆
      function roofRisk(run, more) { return Math.max(3, Math.min(85, Math.round(computeExposure('rooftop') * 0.32) + run.heat + more)); }
      function roofStage(char, run, title, text, opts) {
        const risk = roofRisk(run, 0), from = run.lit == null ? risk : run.lit;
        run.lit = risk;
        saveState(); renderUI();
        openingStep(artRoof(Math.min(98, 12 + risk * 1.5), !!run.watched, run.pose, 12 + from * 1.5), title, text, opts);
      }
      function roofStart(char) {
        const run = { heat: 0, pose: 'coat', used: [], show: 0 };
        // 露得越多，越要她信你；及时行乐的人不用等
        const deep = char.trust >= 75 || char.traitKey === 'hedonist' || bondTier(char.id) >= 2;
        addLog('【天台展示】' + char.name + '走到了栏杆边。', 'info');
        closeSheet('sheetAction');
        roofStage(char, run, '栏杆边', ROOF[char.id].rail, [...ROOF_SHOW.slice(0, deep ? 3 : 2).map((x, k) => [x[0], roofRisk(run, x[1]) + '% 有人望过来', () => roofShow(char, run, k)]), ['就到这里，回去', '', () => roofCoat(char, run)]]);
      }
      function roofShow(char, run, k) {
        run.heat += ROOF_SHOW[k][1]; run.show = k; run.pose = ['collar', 'slip', 'slip'][k];
        gainDep(char, ROOF_SHOW[k][2]);
        roofRoll(char, run, ROOF[char.id].show[k]);
      }
      function roofMove(char, run, m) {
        if (!advanceMinutes(10)) return;
        run.used.push(m); run.heat = Math.max(-12, run.heat + ROOF_MOVE[m][1]);
        if (m !== 'stay') run.pose = m;
        gainDep(char, ROOF_MOVE[m][2]); if (ROOF_MOVE[m][3]) gainTrust(char, ROOF_MOVE[m][3]);
        roofRoll(char, run, ROOF[char.id][m]);
      }
      function roofRoll(char, run, text) {
        checkEvolution(char); playTone('beat'); vibrate([20, 60, 20]);
        if (Math.random() * 100 < roofRisk(run, 0)) {
          run.watched = true; run.heat += 10;
          roofStage(char, run, '对面多了一个人影', text + '\n有一扇窗，忽然比别的都亮。窗后站着一个人，正朝这边望。', [
            ['转身挡住她', '65% 认不出是谁', () => roofHide(char, run)], ['不躲，让那个人看', '会留下把柄，她会更投入', () => roofBold(char, run)]]);
          return;
        }
        roofNext(char, run, ['雨里', '更亮了', '还是没有人', '整栋楼都亮着'][Math.min(3, run.used.length)], text);
      }
      function roofNext(char, run, title, text) {
        const left = state.minutes + 10 <= PHASE_LIMIT ? Object.keys(ROOF_MOVE).filter(m => !run.used.includes(m)) : [];
        roofStage(char, run, title, text, [...left.map(m => [ROOF_MOVE[m][0], roofRisk(run, ROOF_MOVE[m][1]) + '% 有人望过来', () => roofMove(char, run, m)]),
          ['带她到没人看见的地方', '接着亲近', () => roofAfter(char, run)], ['替她披好外套', '+信任', () => roofCoat(char, run)]]);
      }
      function roofWitness(char) {
        const pool = state.characters.filter(c => c.id !== char.id && !c.restrained), w = pool[Math.floor(Math.random() * pool.length)];
        if (w) handleWitness(w, char, '天台展示（远处目击）');
        return w ? w.name : '有人';
      }
      function roofHide(char, run) {
        const safe = Math.random() < 0.65;
        run.watched = false; run.pose = 'hold'; run.heat -= 6; gainTrust(char, 5);
        const who = safe ? '' : roofWitness(char);
        roofNext(char, run, safe ? '那扇窗暗了' : '晚了一步', ROOF[char.id].hide + '\n' + (safe ? '等你再抬头，那扇窗已经暗了。' : '可是' + who + '已经认出了你们。'));
      }
      function roofBold(char, run) {
        const who = roofWitness(char);
        run.bold = true; run.watched = true; run.pose = 'kiss'; gainDep(char, 14); gainTrust(char, 4);
        addMemory(char.id, '在天台上，她当着别人的面，没有躲。');
        checkEvolution(char); saveState(); renderUI();
        roofNext(char, run, '她没有躲', ROOF[char.id].bold + '\n窗后的人是' + who + '，站了很久，才把灯关掉。');
        run.watched = false;
      }
      function roofKeep(char, run, text) { keepsake(char.id, 'roof', ['roof', run.pose, 40], ROOF[char.id].rail + '\n\n' + ROOF[char.id].show[run.show] + (text ? '\n\n' + text : '')); }
      function roofAfter(char, run) {
        roofKeep(char, run, ROOF[char.id].after);
        closeSheet('moment');
        addLog('【天台展示】' + char.name + '把你拉进了水箱后面的阴影里。', 'info');
        openedByHer(char, { step: 2, tension: Math.min(92, 60 + run.show * 6 + run.used.length * 5 + (run.bold ? 8 : 0)), expr: run.bold ? '还在发抖，却在笑' : '头发上全是雨', dialogue: ROOF[char.id].after });
      }
      function roofCoat(char, run) {
        if (run.pose !== 'coat') roofKeep(char, run, run.used.length ? ROOF[char.id][run.used[run.used.length - 1]] : '');
        gainTrust(char, run.used.length || run.show ? 6 : 3); char.alert = clamp100(char.alert - 5);
        addLog('【天台展示】你替' + char.name + '披好外套，一起下了楼梯。', 'info');
        playTone('ok'); closeSheet('moment'); saveState(); renderUI(); showToast('你替她披好外套，她靠了你一会儿', 'info');
      }

      function leakLeverage(recId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId);
        if (!advanceMinutes(10)) return;
        rec.resolved = true;
        if (target) { target.trust = Math.max(0, target.trust - 30); target.alert = Math.min(100, target.alert + 30); checkEvolution(target); }
        state.characters.forEach(c => { if (c.id !== rec.targetId) c.alert = Math.min(100, c.alert + 12); });
        addLog('【把柄泄露】关于' + (target ? target.name : '目标') + '的秘密在宅内传开，全员警觉飙升！', 'danger');
        bumpRumor(20, '把柄公开');
        if (target) pushIncomingDm(target.id, '是你把这件事捅出去的？好，这笔账我们慢慢算。');
        playTone('danger'); vibrate([50, 40, 70]); showToast('秘密已扩散！宅内关系网剧烈震荡', 'danger');
        saveState(); renderUI();
      }


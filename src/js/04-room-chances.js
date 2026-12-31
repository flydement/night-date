      // ===== 房间机会：走进一间房，偶尔会有一件只属于这里的小事 =====
      // 有人在场时是三种态度（放轻 / 靠近 / 说实话），她按自己的习惯回应；没人在场时是一次独自的小选择。
      const CHAR_STYLE = { lin: 'gentle', shen: 'gentle', jiang: 'gentle', gu: 'honest', xu: 'honest', wen: 'honest', su: 'bold', lu: 'bold' };
      const TONE_NOTE = { gentle: '放轻', bold: '靠近', honest: '说实话' };
      const ROOM_CHANCES = {
        rooftop: {
          pair: { title: '风把外套吹开了', text: n => '天台的风忽然转急，' + n + '的外套被掀起一角。她抬手去按，指尖却被你先握住了。',
            gentle: n => n + '没有抽回手。你替她把衣角压好，她望着对楼的灯，说：“这样就不冷了。”',
            bold: n => '你把她半拢进怀里挡风。' + n + '僵了一秒，随后慢慢靠上来，呼吸落在你颈侧。',
            honest: n => '“我想碰你，但先问一句。”你说。' + n + '看了你很久，才点头：“……谢谢你问。”' },
          solo: { title: '对楼有一扇窗亮了', text: '天台边缘能看见对楼的窗。有一扇亮了，又很快暗下去。',
            a: ['记下那扇窗的位置', '风声 -4', { rumor: -4 }, '你把窗的位置记在心里。以后在这里停留，会更有数。'],
            b: ['不去想，只吹一会儿风', '全员警觉 -2', { all: { a: -2 } }, '风把脑子里的杂念吹空了。回到楼里，你的神色松了一些。'] } },
        balcony: {
          pair: { title: '纱帘后的影子', text: n => '二楼露台的纱帘被夜风掀起，' + n + '站在后面，像是早就知道你会来。',
            gentle: n => '你没有说话，只是把另一把椅子拉到她身边。' + n + '坐下，轻声说：“我就想要这个。”',
            bold: n => '你伸手拨开纱帘，把她从影子里带了出来。' + n + '笑了一下，脸有点红。',
            honest: n => '“我不太会等人，所以直接来了。”你说。' + n + '愣了愣：“……这样也好。”' },
          solo: { title: '茶几上留着半杯茶', text: '露台茶几上有半杯早凉了的茶，杯沿印着一道很浅的唇印。',
            a: ['把杯子洗净放回去', '风声 -3', { rumor: -3 }, '你擦掉了不该留下的痕迹，茶几又恢复了整洁。'],
            b: ['闻一闻，带走一杯热茶', '获得热茶一杯', { item: 'tea' }, '茶里有一点苦橙皮的味道。你顺手把它续上热水，带在身边。'] } },
        living: {
          pair: { title: '壁炉快灭了', text: n => '客厅的壁炉只剩一点余烬，' + n + '蹲在炉边，用拨火棍一下一下挑着灰。',
            gentle: n => '你蹲到她旁边，把最后一根柴递过去。' + n + '接过，火苗重新亮起，映在她眼底。',
            bold: n => '你握住她拿拨火棍的手，一起把火拨旺。' + n + '没有挣开，只是耳尖热了。',
            honest: n => '“我今晚其实有点怕。”你说。' + n + '怔了怔，把靠垫分你一半：“那就坐近一点。”' },
          solo: { title: '留声机在空转', text: '旧留声机的唱针停在最后一圈，沙沙作响，像有人刚走开。',
            a: ['换一张慢板唱片', '全员警觉 -3', { all: { a: -3 } }, '唱片转起来，客厅里的人声不自觉放低了。'],
            b: ['关掉它，听雨声', '风声 -3', { rumor: -3 }, '屋子静下来，你听见雨一直没停。'] } },
        kitchen: {
          pair: { title: '最后一份宵夜', text: n => '餐厨的灯只开了一盏，' + n + '站在灶边，手里是只剩一份的宵夜。',
            gentle: n => '你把碗推回给她：“你先吃。”' + n + '抿了抿嘴，又把勺子分了你一半。',
            bold: n => '你直接拿她的勺子尝了一口。' + n + '瞪你一眼，却把碗往你那边推了推。',
            honest: n => '“我饿了，也想和你一起吃。”你说。' + n + '笑出声：“这句比什么都管用。”' },
          solo: { title: '咖啡机还热着', text: '咖啡机的指示灯还亮着，旁边有人留了一张便条：别倒掉。',
            a: ['接一杯带走', '获得咖啡一杯', { item: 'coffee' }, '你接了一杯，杯壁还烫手。'],
            b: ['把便条放回原位', '风声 -3', { rumor: -3 }, '你把便条放回去，没有人会知道你来过。'] } },
        bar: {
          pair: { title: '两杯同样的酒', text: n => '吧台上有两杯颜色一模一样的酒，' + n + '倚着台边，笑着问你：“猜猜哪杯没动过？”',
            gentle: n => '你说：“都不重要。”' + n + '怔了怔，把其中一杯推到你手里，自己拿起另一杯。',
            bold: n => '你把两杯都拿走，各抿一口，再递还给她。' + n + '挑眉：“你很会赖。”',
            honest: n => '“我猜不出来，但我想和你喝同一杯。”你说。' + n + '低头笑了，把杯子递过来。' },
          solo: { title: '杯垫背面有字', text: '吧台角落有一枚被酒渍浸软的杯垫，背面写着一行没写完的话。',
            a: ['擦掉字迹', '风声 -4', { rumor: -4 }, '字迹被擦成一片浅灰，不会再有人读懂。'],
            b: ['调一杯酒带走', '获得红酒一杯', { item: 'wine' }, '你顺手调了一杯，放进随身的口袋。'] } },
        music: {
          pair: { title: '琴盖上落着一片花瓣', text: n => '琴房里，' + n + '坐在琴凳边缘，手指悬在琴键上方，迟迟没有落下。',
            gentle: n => '你在她身边坐下，替她按下第一个音。' + n + '深吸一口气，接着弹了下去。',
            bold: n => '你握住她的手，带着她把那一小节弹完。' + n + '没有说话，指尖却一直在抖。',
            honest: n => '“我不会弹，但我想听你弹。”你说。' + n + '低头笑：“那你要听完。”' },
          solo: { title: '唱片架少了一张', text: '唱片架上空了一格，灰尘里有一个很新的指印。',
            a: ['把空格补上', '全员警觉 -2', { all: { a: -2 } }, '空格补上之后，房间的气氛没那么紧了。'],
            b: ['翻一翻谱子', '风声 -3', { rumor: -3 }, '谱子里夹着一张便条，写的是谁也不会在意的日期。'] } },
        study: {
          pair: { title: '一页没有读完的书', text: n => '书房的台灯下，' + n + '翻开一本旧书，目光却一直停在同一页。',
            gentle: n => '你搬来一张椅子，安静地陪她坐着。' + n + '翻过一页，低声说：“刚才一直没读进去。”',
            bold: n => '你抽走她手里的书，换成自己的手。' + n + '抬眼看你，没有抽开。',
            honest: n => '“我想知道你在想什么。”你说。' + n + '合上书：“那我告诉你一件小事。”' },
          solo: { title: '抽屉没有关严', text: '书桌最下面一层抽屉露着一道缝，里面有纸张的边角。',
            a: ['轻轻关上', '风声 -3', { rumor: -3 }, '你把抽屉推回去，像什么都没看见。'],
            b: ['抽出一本旧书带走', '获得旧书一本', { item: 'book' }, '你抽出一本书脊磨白的旧书，翻开的那页夹着一枚压平的花瓣。'] } },
        gaming: {
          pair: { title: '最后一局', text: n => '电竞房的屏幕亮着，' + n + '握着手柄，说：“再来一局，输的人听赢的人一件事。”',
            gentle: n => '你让了她两分，她察觉了，却没有拆穿。' + n + '最后赢得很安静：“我想让你多陪我一会儿。”',
            bold: n => '你毫不留情地赢了。' + n + '咬着唇瞪你，片刻后笑出来：“……你想要什么？”',
            honest: n => '“我会尽全力，你也别让我。”你说。' + n + '眼睛亮了：“好，这才有意思。”' },
          solo: { title: '主机没有关', text: '主机还停在上一局的暂停界面，游戏角色等着有人接着打。',
            a: ['替她打完这局', '全员警觉 -2', { all: { a: -2 } }, '你替那个看不见的人收了尾，房间里的紧张感少了一点。'],
            b: ['关掉主机', '风声 -3', { rumor: -3 }, '屏幕暗下去，你把痕迹也一并关掉。'] } },
        garden: {
          pair: { title: '雨点打在伞面上', text: n => '花园里，' + n + '撑着一把太小的伞，站在绣球旁，回头看你。',
            gentle: n => '你把伞往她那边偏了偏，自己肩膀湿了。' + n + '看见了，没说话，却把你拉近半步。',
            bold: n => '你直接钻进伞下，几乎贴着她。' + n + '低声笑：“这把伞太小了。”你说：“正好。”',
            honest: n => '“我想和你多走一会儿。”你说。' + n + '点头：“那就绕远一点。”' },
          solo: { title: '绣球被雨压弯了', text: '廊下的绣球被雨水压得垂下头，花瓣上全是水。',
            a: ['剪一枝带走', '获得绣球一束', { item: 'flower' }, '你剪了一枝浅蓝的绣球，水珠顺着花梗往下滴。'],
            b: ['把花扶起来', '风声 -3', { rumor: -3 }, '你扶起那一株，雨声里多了一点安静的响动。'] } },
        pool: {
          pair: { title: '水面的光', text: n => '泳池的灯调得很暗，' + n + '坐在池边，赤脚浸在水里，水面的光在她小腿上晃。',
            gentle: n => '你在她旁边坐下，也把脚放进水里。' + n + '没有说话，只是轻轻碰了碰你的脚踝。',
            bold: n => '你把她的脚从水里捞起来，放在自己膝上。' + n + '倒吸一口气，脸红得很明显。',
            honest: n => '“我想靠近你，但不想吓到你。”你说。' + n + '低头笑：“那就慢一点。”' },
          solo: { title: '池灯在闪', text: '池灯闪了两下，水面的光一阵碎一阵合，像有谁刚离开。',
            a: ['把灯调暗', '全员警觉 -2', { all: { a: -2 } }, '灯光沉下去，水声变得很轻。'],
            b: ['捡起池边的一枚贝壳', '获得贝壳一枚', { item: 'shell' }, '池边的瓷砖缝里卡着一枚小贝壳，被水磨得很光滑。你擦干，放进口袋。'] } },
        gym: {
          pair: { title: '镜子里的两个人', text: n => '健身房的镜墙前，' + n + '正在拉伸，从镜子里看见了你。',
            gentle: n => '你替她扶住横杆，什么也没说。' + n + '呼出一口气，轻轻说：“这样刚好。”',
            bold: n => '你绕到她身后，替她压住肩。' + n + '稳了稳呼吸，镜子里的眼神很亮。',
            honest: n => '“我想陪你练，不是来比的。”你说。' + n + '笑了：“那你得跟上我的节奏。”' },
          solo: { title: '储物柜的锁没扣', text: '储物柜的锁没扣，露出一角叠得整整齐齐的毛巾。',
            a: ['递一条毛巾给最近的人', '全员警觉 -2', { all: { a: -2 } }, '一条毛巾，几句没有目的的闲话，气氛缓了下来。'],
            b: ['拿走柜里被遗忘的围巾', '获得围巾一条', { item: 'scarf' }, '柜子最里面压着一条叠好的灰色围巾，上面还有一点洗衣皂的味道。'] } },
        basement: {
          pair: { title: '一盏没有灯罩的灯', text: n => '地下室的灯没有灯罩，光很硬。' + n + '站在门边，双手抱着手臂，像在判断自己是不是该留下。',
            gentle: n => '你先把灯调暗，又把门开了一半。' + n + '松了一口气：“谢谢你给我留了出口。”',
            bold: n => '你直接关上门，却把钥匙放在她手里。' + n + '怔了怔，攥紧钥匙，又慢慢松开：“……你想说什么？”',
            honest: n => '“你随时可以走，我不会拦你。”你说。' + n + '沉默片刻，选择留下：“那我再待一会儿。”' },
          solo: { title: '墙边多了一只箱子', text: '地下室的墙边多了一只没有标签的箱子，表面落了一层新灰。',
            a: ['不碰，原样放好', '风声 -4', { rumor: -4 }, '你什么也没碰，让它保持原样。'],
            b: ['整理出一条通道', '全员警觉 -2', { all: { a: -2 } }, '你清出了一条路，下次不用摸黑。'] } }
      };

      function chanceCandidates(zone) {
        const spec = ROOM_CHANCES[zone];
        if (!spec) return null;
        const present = state.characters.filter(c => c.zone === zone && !c.restrained && !c.following);
        return { spec, present };
      }
      function rollRoomChance(force) {
        if (state.chance || busy() || anyLayer()) return;
        const zone = state.player.zone, cand = chanceCandidates(zone);
        if (!cand) return;
        const key = phaseIndex();
        state.chanceRolls = state.chanceRolls && state.chanceRolls.key === key ? state.chanceRolls : { key, n: 0, zones: [] };
        if (state.chanceRolls.n >= 2 || state.chanceRolls.zones.includes(zone)) return;
        if (!force && Math.random() > 0.5) return;
        state.chanceRolls.n++; state.chanceRolls.zones.push(zone);
        const personal = pickPersonal(zone, cand.present);
        if (personal && (force || Math.random() < 0.8)) {
          state.chance = { zone, charId: personal.id, personal: personalStage(personal), key };
          addLog('【房间机会】' + personal.name + '在' + ROOMS[zone].name + '里，好像有话想说。', 'info');
          return;
        }
        const duo = cand.present.length >= 2 && Math.random() < 0.6 ? pickDuo(cand.present) : null;
        const c = !duo && cand.present.length ? cand.present[Math.floor(Math.random() * cand.present.length)] : null;
        state.chance = duo ? { zone, duo, charId: null, key } : { zone, charId: c ? c.id : null, key };
        addLog('【房间机会】' + ROOMS[zone].name + '里有一件小事等你。', 'info');
      }
      function liveChance() {
        const ch = state.chance;
        if (!ch) return null;
        if (!ROOM_CHANCES[ch.zone]) return null;
        if (ch.duo && !DUO_SCENES[pairKey(ch.duo[0], ch.duo[1])]) return null;
        if (ch.personal && !(ch.personal === 2 ? PERSONAL_SCENES_2 : PERSONAL_SCENES)[ch.charId]) return null;
        if (ch.personal === 2 && !(state.personalSeen && state.personalSeen[ch.charId])) return null;
        if (ch.key !== phaseIndex() || ch.zone !== state.player.zone) return null;
        if (ch.charId && (!getChar(ch.charId) || getChar(ch.charId).zone !== ch.zone)) return null;
        if (ch.duo && !ch.duo.every(id => getChar(id) && getChar(id).zone === ch.zone && !getChar(id).restrained)) return null;
        return ch;
      }
      function chanceTitle(ch) {
        if (ch.duo) return duoScene(ch.duo[0], ch.duo[1]).title;
        if (ch.personal) return (ch.personal === 2 ? PERSONAL_SCENES_2 : PERSONAL_SCENES)[ch.charId].title;
        const spec = ROOM_CHANCES[ch.zone];
        return ch.charId ? spec.pair.title : spec.solo.title;
      }
      function renderChance() {
        const bar = document.getElementById('chanceBar');
        if (!bar) return;
        if (state.chance && state.chance.key !== phaseIndex()) state.chance = null;
        const ch = liveChance();
        bar.classList.toggle('hidden', !ch || busy());
        if (!ch) return;
        const c = ch.charId ? getChar(ch.charId) : null;
        const who = ch.duo ? ch.duo.map(id => getChar(id).name).join('和') + '在这里' : c ? c.name + '在这里' : '只有你一个人';
        bar.innerHTML = '<span>' + chanceTitle(ch) + '<small>' + who + ' · 10 分钟</small></span><em>去看看</em>';
      }
      function chooseChance(tone) {
        const ch = liveChance();
        if (!ch || !ch.charId || ch.personal || busy() || !advanceMinutes(10)) return;
        const c = getChar(ch.charId), spec = ROOM_CHANCES[ch.zone].pair;
        const match = CHAR_STYLE[c.id] === tone;
        const bristle = tone === 'bold' && !match && c.alert >= 50;
        gainTrust(c, bristle ? 0 : match ? 7 : 3);
        gainDep(c, match ? 3 : 1);
        c.alert = clamp100(c.alert + (bristle ? 6 : match ? -5 : 0));
        if (bristle) c.trust = clamp100(c.trust - 2);
        checkEvolution(c);
        if (match) addMemory(c.id, '在' + ROOMS[ch.zone].name + '里，你懂她想怎样被对待');
        markAlbum('chances', ch.zone);
        addLog('【房间机会 · ' + ROOMS[ch.zone].name + '】' + spec.title + '：' + TONE_NOTE[tone] + '。' + (bristle ? c.name + '被你的靠近惊了一下。' : match ? c.name + '很受用。' : ''), bristle ? 'warn' : 'info');
        state.chance = null;
        playTone(bristle ? 'warn' : 'ok'); saveState(); renderUI();
        const reply = spec[tone](c.name) + (bristle ? '\n她轻轻后退了半步。“……太快了。”' : '');
        showMoment(artPair(c.id, match ? 2 : 1), c.name, reply, null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }
      function chooseChanceSolo(index) {
        const ch = liveChance();
        if (!ch || ch.charId || ch.duo || busy() || !advanceMinutes(10)) return;
        const spec = ROOM_CHANCES[ch.zone].solo, opt = spec[index ? 'b' : 'a'], fx = opt[2];
        if (fx.rumor) bumpRumor(fx.rumor);
        if (fx.all) state.characters.forEach(c => { c.alert = clamp100(c.alert + (fx.all.a || 0)); });
        if (fx.item) state.items[fx.item] = Math.min(2, (state.items[fx.item] || 0) + 1);
        markAlbum('chances', ch.zone);
        addLog('【房间机会 · ' + ROOMS[ch.zone].name + '】' + spec.title + '。' + opt[3], 'info');
        state.chance = null;
        playTone('ok'); saveState(); renderUI();
        showMoment(`<img src="${ASSETS.scenes[ch.zone]}" alt="" style="width:100%;height:100%;object-fit:cover;filter:brightness(.6)">`, spec.title, opt[3], null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }
      function openChance() {
        const ch = liveChance();
        if (!ch || busy() || outOfTime()) return;
        markTip('chance');
        const spec = ROOM_CHANCES[ch.zone];
        if (ch.personal === 2) {
          const c = getChar(ch.charId), sc = PERSONAL_SCENES_2[c.id], prev = state.personalSeen && state.personalSeen[c.id];
          showMoment(artPair(c.id, 2), sc.title, (sc.recall[prev] ? sc.recall[prev] + '\n\n' : '') + sc.text(c.name), null, true);
          momentOptions([['陪她把这件事做完', '信任更多，她放松一些', () => choosePersonal2('stay')], ['说一句你会记得的话', '依赖更多', () => choosePersonal2('promise')]]);
          return;
        }
        if (ch.personal) {
          const c = getChar(ch.charId), sc = PERSONAL_SCENES[c.id];
          showMoment(artPair(c.id, 1), sc.title, sc.text(c.name), null, true);
          momentOptions([['轻声问她', '靠近她的心事', () => choosePersonal('ask')], ['不问，给她空间', '她按自己的节奏', () => choosePersonal('wait')]]);
          return;
        }
        if (ch.duo) {
          const [ia, ib] = ch.duo, scene = duoScene(ia, ib), a = getChar(ia), b = getChar(ib);
          showMoment(artPair(ia, 1), scene.title, scene.text(a.name, b.name), null, true);
          momentOptions([['岔开话题', '她们会不会领情，要看她们之间', () => chooseDuo('mediate')], ['站在旁边，安静地听', '信任略升', () => chooseDuo('listen')], ['退开，留给她们', '看她们本来就合不合', () => chooseDuo('leave')]]);
          return;
        }
        if (ch.charId) {
          const c = getChar(ch.charId);
          showMoment(artPair(c.id, 1), spec.pair.title, spec.pair.text(c.name), null, true);
          const LABEL = { gentle: '放轻一点，陪着她', bold: '靠近一点，让她知道', honest: '直接说出你想要的' };
          momentOptions(['gentle', 'bold', 'honest'].map(tone => [LABEL[tone], TONE_NOTE[tone], () => chooseChance(tone)]));
        } else {
          showMoment(`<img src="${ASSETS.scenes[ch.zone]}" alt="" style="width:100%;height:100%;object-fit:cover;filter:brightness(.6)">`, spec.solo.title, spec.solo.text, null, true);
          momentOptions([[spec.solo.a[0], spec.solo.a[1], () => chooseChanceSolo(0)], [spec.solo.b[0], spec.solo.b[1], () => chooseChanceSolo(1)]]);
        }
      }

      // 每个房间的环境光效：只用 transform / opacity 动画，手机上也流畅
      const ROOM_FX = { rooftop: 'rain', balcony: 'rain', garden: 'rain', living: 'ember', study: 'dust', basement: 'dust', pool: 'water', bar: 'neon', gaming: 'neon', music: 'ember', kitchen: 'steam', gym: 'neon' };

      // ===== 她们之间：两个人同在一间房时，偶尔会有一段只属于她们的对话 =====
      // 你站在旁边。可以岔开话题、安静地听，或退开留给她们；每一对只发生一次，结果会改变两人的同盟分。
      const DUO_SCENES = {
        'lin+shen': { title: '两个安静的人', text: (a, b) => a + '在铺开的图纸边画线，' + b + '抱着画册坐在旁边。她们都没有说话，却在同一个节奏里翻页。',
          mediate: '你随口问起图纸上的一栋房子。两人几乎同时开口，又同时停住，笑了。',
          listen: '你听见其中一个低声解释一条线，另一个小声问了一个很笨的问题，也被认真回答了。',
          leave: '你轻轻退到门外。里面的翻页声没有停，像有人在替你守着那扇门。' },
        'jiang+su': { title: '琴与酒', text: (a, b) => a + '在琴边试一个和弦，' + b + '倚着琴盖，晃着杯子笑：“这一小节，该配一款更烈的酒。”',
          mediate: '你把话题引到下一首曲子。两人立刻争起来，一个要慢，一个要烈，最后各退一步。',
          listen: '你听她们为同一个音争了很久。争到最后，一个人哼了出来，另一个跟上了。',
          leave: '你不打扰她们。很快，琴声里多了一个杯沿轻碰的声音，节奏刚好合上。' },
        'shen+wen': { title: '观察与被观察', text: (a, b) => a + '把画册抱在胸前，' + b + '安静地看着她，像在读一页没写完的字。',
          mediate: '你替两人倒了茶。' + '她们同时说了谢谢，气氛一下子软了下来。',
          listen: '你听见咨询师问了一句很轻的话，助理沉默了很久，才答：“我怕说错。”',
          leave: '你退开几步。余光里，两个人并排坐着，其中一个终于把画册放下了。' },
        'gu+wen': { title: '账与笔记', text: (a, b) => a + '合上账本，' + b + '也合上笔记，两个人互相看了很久，谁也没有先开口。',
          mediate: '你笑着说：“你们两个，是不是在互相审计？”两人同时一怔，有一点想笑，又不愿先笑。',
          listen: '你听她们客气地交换了两句话，每一句都像在试探对方的底线。',
          leave: '你离开了。身后传来一声很轻的笔尖敲桌，像谁在重新算一笔账。' },
        'lu+su': { title: '门与酒窖', text: (a, b) => a + '站在门边检查锁，' + b + '抱着一瓶酒走过来，笑着问：“值夜辛苦，要不要来一口？”',
          mediate: '你抢先接过酒，说自己要尝。两人对视一眼，终于默契地各自让了一步。',
          listen: '你听她一个拒绝，一个坚持，来回三次，最后各自带着半口气散开。',
          leave: '你退开。门边的人没有接酒，但也没有马上走开。' },
        'lu+xu': { title: '巡逻与记者', text: (a, b) => a + '正在走廊巡视，' + b + '拿着相机，从另一端走过来，两个人在同一扇门前停住。',
          mediate: '你站到两人中间，说有事要问。两人都沉默了，各自后退半步。',
          listen: '你听她们客气地对话，每一句都像在互相确认对方有没有说谎。',
          leave: '你离开了。走廊里，两个脚步声各自走远，谁也没有回头。' },
        'gu+lu': { title: '两种规矩', text: (a, b) => a + '把文件袋按在桌上，' + b + '站在她面前，一只手压在腰间的对讲机上。屋里的空气像拉紧的线。',
          mediate: '你笑着说有人找她们。两人都没有马上动，但紧绷的肩膀松了一点。',
          listen: '你听她们对话，每个字都准确、冷静，也每个字都在划线。',
          leave: '你退到门外。门缝里，一个人收起文件，另一个人松开了对讲机。' },
        'gu+shen': { title: '冰面', text: (a, b) => a + '推了推眼镜，' + b + '低着头，手指紧紧攥着画册的边。房间里没有人说话，像一层很薄的冰。',
          mediate: '你把话题岔到天气上。' + '没有人接，但冰面上，好像裂了一道很小的缝。',
          listen: '你听顾言平静地说了一句话，沈微的肩膀轻轻颤了一下，什么也没有回。',
          leave: '你退了出去。你不知道她们后来有没有说话，只听见里面很久没有声音。' }
      };
      function duoScene(a, b) { return DUO_SCENES[pairKey(a, b)] || null; }
      function duoSeen(a, b) { return !!(state.duoSeen && state.duoSeen[pairKey(a, b)]); }
      function pickDuo(present) {
        const pairs = [];
        for (let i = 0; i < present.length; i++) for (let j = i + 1; j < present.length; j++) {
          if (duoScene(present[i].id, present[j].id) && !duoSeen(present[i].id, present[j].id)) pairs.push(pairKey(present[i].id, present[j].id).split('+'));
        }
        return pairs.length ? pairs[Math.floor(Math.random() * pairs.length)] : null;
      }
      function chooseDuo(kind) {
        const ch = liveChance();
        if (!ch || !ch.duo || busy() || !advanceMinutes(10)) return;
        const [ia, ib] = ch.duo, a = getChar(ia), b = getChar(ib), scene = duoScene(ia, ib), score = pairScore(ia, ib);
        let delta = 0, text = scene[kind];
        if (kind === 'mediate') {
          delta = score <= -20 ? 3 : 6;
          [a, b].forEach(c => { c.alert = clamp100(c.alert + (score <= -20 ? 3 : -3)); });
        } else if (kind === 'listen') {
          delta = score < 0 ? 1 : 2;
          gainTrust(a, 2); gainTrust(b, 2);
          addMemory(a.id, '旁听过她和' + b.name + '的一段对话'); addMemory(b.id, '旁听过她和' + a.name + '的一段对话');
        } else {
          delta = score >= 0 ? 2 : -2;
        }
        shiftPair(ia, ib, delta);
        state.duoSeen = Object.assign({}, state.duoSeen, { [pairKey(ia, ib)]: kind });
        markAlbum('duos', pairKey(ia, ib));
        addLog('【她们之间 · ' + a.name + '与' + b.name + '】' + scene.title + '：' + ({ mediate: '你岔开了话题', listen: '你安静地听', leave: '你退开了' })[kind] + '，她们的关系' + (delta > 0 ? '近了一点' : delta < 0 ? '远了一点' : '没有变化') + '。', 'info');
        state.chance = null;
        playTone('ok'); saveState(); renderUI();
        showMoment(artPair(ia, 2), a.name + ' · ' + b.name, text, null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }

      // ===== 她的小线：她常去的那间房，信任够了才会发生，每人一次 =====
      // 两种做法：问她（靠近她的心事）或给她空间（让她按自己的节奏）。结果不同，也都留在她的记忆里。
      const PERSONAL_SCENES = {
        lin: { zone: 'study', title: '图纸角落的小字', text: n => n + '把图纸翻过来，角落里有一行她用铅笔写的小字，被橡皮擦过几次，还是看得出来：“门朝哪边开，我想了很久。”',
          ask: '你轻声问那扇门朝哪边。她愣了一下，指着图纸上空白的一侧：“朝有人的那边。我以前总画朝外，没想过里面也可以有人。”',
          wait: '你什么也没问，只是把灯拧亮了一点。她盯着那行小字看了很久，最后把橡皮放下：“……不擦了。”' },
        shen: { zone: 'gaming', title: '连麦的网名', text: n => n + '握着手柄，屏幕右上角跳出一个熟悉的网名。她手指一抖，把音量按到了最低。',
          ask: '你问她那个人是谁。她小声说：“是我自己。只是在这里，我比较敢说话。”她抬头看你，眼睛很亮。',
          wait: '你假装没看见，只递给她一杯水。她握着杯子，过了很久才说：“……谢谢你没问。下次，我自己告诉你。”' },
        gu: { zone: 'bar', title: '那张签单', text: n => n + '把一张折过的签单压在杯垫下，指尖在上面敲了两下：“有一笔账，我一直没有结。”',
          ask: '你直接问是哪一笔。她沉默了几秒，推了推眼镜：“替别人垫的。我以为他们会还，其实我只是想被人需要。”',
          wait: '你把酒推到她手边，什么也没说。她握着杯子，把签单撕成两半：“这一笔，今晚不算了。”' },
        xu: { zone: 'gym', title: '相机里的照片', text: n => n + '靠在镜墙边翻相机，屏幕上是一张被删到一半的照片：一间亮着灯的窗，窗里有人影。',
          ask: '你问她为什么没删完。她抿了抿唇：“那是我第一次拍到我不想写的人。”她把相机屏幕按灭，“……但我也舍不得删。”',
          wait: '你站在她身后，看她一张一张地翻。翻到最后，她把相机放进包里：“有些东西，我想先留着，不发表。”' },
        jiang: { zone: 'music', title: '周四的点播', text: n => n + '手指悬在琴键上方，琴谱架上放着一张写着周四的纸条，纸条的边角被摸得发软。',
          ask: '你问她周四是什么日子。她低声说：“有个人每周四都听我弹同一首。我不知道他是谁，但我怕有一天他不来了。”',
          wait: '你在她身边坐下，等她自己开口。她弹了那首曲子，弹完说：“……其实我很想有人知道，我是为谁弹的。”' },
        su: { zone: 'bar', title: '被改过的酒标', text: n => n + '把一瓶酒放在吧台上，酒标的年份被改过，墨迹比其他地方新。她笑了笑：“要不要猜猜是哪一年？”',
          ask: '你直接说出了那个年份。她怔了一下，笑出声：“你真敢。……对，是我改的，不是为了卖，是想让它早一点变成好日子。”',
          wait: '你举杯，没有拆穿。她看了你一会儿，把酒标撕下来：“你这人，比酒还难懂。以后，我给你看真的。”' },
        wen: { zone: 'garden', title: '被雨打湿的笔记', text: n => n + '蹲在绣球旁，手里的笔记本被雨水洇开了一页。她没有擦，只是安静地看着字迹化开。',
          ask: '你问她写的是什么。她合上本子：“是一个人的名字。我一直想写下来，又怕写下来她就变成病例。”她抬眼，“你不是病例。”',
          wait: '你替她撑开伞，一句话也没说。她过了好一会儿，才轻轻说：“今晚的这一页，我不想写。”' },
        lu: { zone: 'gym', title: '旧伤', text: n => n + '拉伸时肩膀僵了一下，立刻若无其事地放下手臂。你注意到她的衣领下，有一道很长的旧疤。',
          ask: '你问她疼不疼。她沉默片刻，嘴角动了一下：“不疼了。只是下雨的时候，会想起那一天。”她抬头看你，“你问了，我不讨厌。”',
          wait: '你把毛巾递给她，没有看那道疤。她接过毛巾，轻轻吐出一口气：“……谢谢。大多数人只会盯着看。”' }
      };
      function personalSeen(id) { return !!(state.personalSeen && state.personalSeen[id]); }
      function pickPersonal(zone, present) {
        const c = present.find(x => PERSONAL_SCENES[x.id] && PERSONAL_SCENES[x.id].zone === zone && personalStage(x) > 0);
        return c || null;
      }
      function choosePersonal(kind) {
        const ch = liveChance();
        if (!ch || ch.personal !== 1 && ch.personal !== true || !ch.charId || busy() || !advanceMinutes(10)) return;
        const c = getChar(ch.charId), sc = PERSONAL_SCENES[c.id];
        if (kind === 'ask') { gainTrust(c, 5); gainDep(c, 5); c.alert = clamp100(c.alert + 2); }
        else { gainTrust(c, 8); gainDep(c, 1); c.alert = clamp100(c.alert - 6); }
        checkEvolution(c);
        state.personalSeen = Object.assign({}, state.personalSeen, { [c.id]: kind });
        state.personalAt = Object.assign({}, state.personalAt, { [c.id]: phaseIndex() });
        markAlbum('personals', c.id);
        addMemory(c.id, '在' + ROOMS[ch.zone].name + '，你见过她的「' + sc.title + '」');
        addLog('【她的小线 · ' + c.name + '】' + sc.title + '：' + (kind === 'ask' ? '你问了她。' : '你给了她空间。'), 'info');
        state.chance = null;
        playTone('ok'); saveState(); renderUI();
        showMoment(artPair(c.id, 2), c.name + ' · ' + sc.title, sc[kind], null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }

      // 她的小线第二段：第一段之后、信任到 65、至少隔一个时段，在同一间房里。开头会提起你第一段的做法
      const PERSONAL_SCENES_2 = {
        lin: { title: '那扇门', recall: { ask: '上次她说，门要朝有人的那边开。', wait: '上次那行小字，她没有再擦。' },
          text: n => n + '铺开一张新图纸，只画了一个房间，门的位置空着。“我想让你来定。”',
          stay: '你握着她的手，一起在空白处画下门。她画得很慢，最后在门边添了一扇小窗：“这样，在里面也看得见外面。”',
          promise: '你说：“门朝哪边都行，我会敲门。”她低头笑了，在门上画了一个很小的把手：“那我听得见。”' },
        shen: { title: '只有我们知道的词', recall: { ask: '上次她说，那个网名就是她自己。', wait: '上次你没有问那个网名，她说下次自己告诉你。' },
          text: n => n + '把手柄递给你，屏幕停在登录界面。“我想把密码改成一个只有我们知道的词。”',
          stay: '你们并排坐着，一个字一个字地试。她最后输入的是那晚停电的日期，眼睛很亮：“这个，我不会忘。”',
          promise: '你说：“我不会登你的号，但我会记得这个词。”她点点头，像终于把什么交了出去。' },
        gu: { title: '最后一笔', recall: { ask: '上次她说，那笔账是替别人垫的。', wait: '上次她把签单撕成了两半。' },
          text: n => n + '把账本推到你面前，最后一页只写了日期，金额空着。“这一笔，我不知道该记多少。”',
          stay: '你陪她把账本合上，什么也没写。她看着封面，很轻地说：“原来不记，也可以。”',
          promise: '你说：“记零吧。我不欠你，你也不欠我，只是想见你。”她推了推眼镜，没有反驳。' },
        xu: { title: '不用来写的照片', recall: { ask: '上次她说，那是她第一次拍到不想写的人。', wait: '上次她把照片留着，说先不发表。' },
          text: n => n + '举起相机，取景框里是你。“我想拍一张不用来写的照片。你愿意吗？”',
          stay: '你站好，她按下快门，又按了一次。她看着屏幕笑：“第二张你笑了。这张我留着。”',
          promise: '你说：“拍吧，但只给你自己看。”她放下相机，认真地点头：“这是我第一次答应别人这个。”' },
        jiang: { title: '自己点的那首', recall: { ask: '上次她说，她怕那个人有一天不来了。', wait: '上次她说，很想有人知道她是为谁弹的。' },
          text: n => n + '在琴凳上给你留了半边位置：“今天这首是我自己点的。你坐近一点。”',
          stay: '你坐下，她弹完整首，最后一个音停在你们之间。“这一次，不是为了等谁。”',
          promise: '你说：“以后每个周四，我都来听。”她手指一顿，弹错了一个音，笑着没有重来。' },
        su: { title: '真的那一年', recall: { ask: '上次你猜中了她改过的年份。', wait: '上次她撕下酒标，说以后给你看真的。' },
          text: n => n + '拿出一瓶没有标签的酒：“这瓶是真的。年份是我出生那年。我一直舍不得开。”',
          stay: '你们一起拔开木塞，她倒了两小杯，先闻了很久：“原来是这个味道。早知道就早点开。”',
          promise: '你说：“留着，等你想开的那天，我陪你。”她把酒放回去，拍了拍瓶身：“那就说好了。”' },
        wen: { title: '最后一页', recall: { ask: '上次她说，她不想把你写成病例。', wait: '上次她说，那一晚的那一页，她不想写。' },
          text: n => n + '把笔记本翻到最后一页，空着，递给你一支笔：“这一页你来写。写什么都可以。”',
          stay: '你写了一句很短的话。她看完，把本子合上抱在胸前：“这一页，我不分析。”',
          promise: '你把笔还给她：“你写，我在旁边看。”她犹豫了很久，写下了自己的名字。' },
        lu: { title: '换防', recall: { ask: '上次你问了她的旧伤，她说不讨厌。', wait: '上次你没有盯着那道疤看。' },
          text: n => n + '把一副拳套递给你：“陪我练一组。不是比赛，我想有人看着我的后背。”',
          stay: '你们练完一组，她靠着墙喘气，第一次没有站直：“谢谢。今天我不用一直守着。”',
          promise: '你说：“以后换我守一会儿。”她看了你很久，点头：“好。只此一次……以后也行。”' }
      };
      function personalStage(c) {
        const first = state.personalSeen && state.personalSeen[c.id];
        if (!first) return c.trust >= 45 && c.alert < 65 ? 1 : 0;
        const second = state.personalSeen2 && state.personalSeen2[c.id];
        const at = state.personalAt && state.personalAt[c.id];
        return !second && c.trust >= 65 && c.alert < 60 && at !== phaseIndex() ? 2 : 0;
      }
      function choosePersonal2(kind) {
        const ch = liveChance();
        if (!ch || ch.personal !== 2 || !ch.charId || busy() || !advanceMinutes(10)) return;
        const c = getChar(ch.charId), sc = PERSONAL_SCENES_2[c.id];
        if (kind === 'stay') { gainTrust(c, 6); gainDep(c, 3); c.alert = clamp100(c.alert - 4); }
        else { gainTrust(c, 3); gainDep(c, 7); }
        checkEvolution(c);
        state.personalSeen2 = Object.assign({}, state.personalSeen2, { [c.id]: kind });
        markAlbum('personals', c.id + ':2');
        addMemory(c.id, '你陪她走到了「' + sc.title + '」');
        addLog('【她的小线 · ' + c.name + '】' + sc.title + '：' + (kind === 'stay' ? '你陪她把这件事做完了。' : '你说了一句会记得的话。'), 'info');
        state.chance = null;
        playTone('ok'); saveState(); renderUI();
        showMoment(artPair(c.id, 3), c.name + ' · ' + sc.title, sc[kind], null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }

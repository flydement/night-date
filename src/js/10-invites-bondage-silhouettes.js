      // 她主动来找你：放得开以后，会约你去某处，或者在夜里来敲你的房门
      const INVITE_ZONES = { lin: ['music', 'room_lin'], shen: ['gaming', 'room_shen'], gu: ['bar', 'room_gu'], xu: ['gym', 'room_xu'], jiang: ['music', 'room_jiang'], su: ['bar', 'basement'], wen: ['study', 'room_wen'], lu: ['gym', 'room_lu'] };
      const INVITE = {
        lin: { dm: z => '我在' + z + '。灯只留了一盏。……你不来，我就把它关了。', knock: '你今晚回自己房间吗？……我可能会走错门。',
          wait: '她跪坐在那盏灯旁边，毛衣是反着穿的，自己还没发现。看见你，她松了口气，又立刻紧张起来：“我算过了，这里最不容易被人听见。”',
          door: '敲门声很轻，两下，隔了很久，又一下。她抱着图纸站在门口，图纸是倒着的：“我……来请教一扇门。”她看着你身后的床，声音越来越小，“怎么关。”',
          lead: '“别动，我想自己来。”她跪坐到你身前，把你的扣子当成图钉，一颗一颗起下来，每起一颗，就在那里落一个吻，做好记号，才肯去下一颗。',
          rest: '她枕着你的腿，听你翻完了整本图册。“这样也很好，”她说，“我以前不知道，什么都不做也可以算约会。”', miss: '灯我关了。没关系，我一个人也坐得挺好。……下次别让我等太久。' },
        shen: { dm: z => '我在' + z + '，一个人。我刚才对着门练了三遍怎么开口，还是发消息比较快：你来。', knock: '今晚打雷的话，我可以去你那里吗？……天气预报说不打雷。我就是问问。',
          wait: '她听见脚步就站了起来，又坐下，又站起来。最后她把心一横，走过来拉住你的衣襟：“我准备了很多话，看见你，全忘了。”',
          door: '你打开门，她披着外套，里面只有一条很薄的睡裙，光着脚。“没有打雷。”她仰头看你，眼睛亮亮的，“我骗你的。让我进去好不好？”',
          lead: '她把你按坐下来，自己站在你两膝之间，学着你从前的样子，先吻耳后，再吻颈侧。“我记得每一步，”她喘着说，“我是好学生。”',
          rest: '她钻进你外套里，只露出头顶。你们数了一会儿雨，数到两百多，她睡着了。', miss: '我等到第四首歌放完。不怪你，是我没有说清楚有多想见你。' },
        gu: { dm: z => z + '，现在。带上你自己，别的都不用。迟到按分钟计息。', knock: '今晚别锁门。不是请求，是通知。',
          wait: '她背对着你坐，长发已经放了下来，听见脚步也不回头，只抬手看了看表：“晚了两分钟。”她转过来，解开领口的第一颗扣子，“过来，还债。”',
          door: '她没有敲门，直接拧开了。衬衫扣得整整齐齐，可她也只穿了这一件衬衫。她把门在身后带上，挑眉：“看什么？我来对账。”',
          lead: '她抽掉你的领带，用它蒙住你的眼睛。“现在由我说了算。”接下来的每一下，都落在你完全没有想到的地方，而她在笑。',
          rest: '她靠在你肩上看完了一份报表，一个字都没看进去。“浪费时间。”她说着，又往你怀里挪了挪。', miss: '我等了四十分钟。这笔账我记下了，利息很高。你最好亲自来还。' },
        xu: { dm: z => z + '。我查过了，这个钟点没有人经过。别回消息，直接跑过来。', knock: '你房间的走廊有一段监控死角，我今晚刚好要去确认一下。',
          wait: '她从暗处一把将你拉过去，抵在墙上，先捂住你的嘴，听了三秒。“安全。”她松开手，换成了唇。',
          door: '门刚开一条缝，她就闪了进来，反手落锁，背靠着门喘气。“没人看见。”她把风衣解开，底下什么线索都没有，“现在，你可以随便搜了。”',
          lead: '她把你的双手拉到她腰后扣住：“不许动，不许问。”她的唇沿着你的颈线往下走，走得很慢，像在一行一行读一份只给她看的绝密文件。',
          rest: '她靠着你，把今天看见的事一件件说给你听，一件都没有打算发表。', miss: '那里后来有人来了。我躲在窗帘后面，还在想，要是你在，躲着也挺好。' },
        jiang: { dm: z => '我在' + z + '，弹了一首曲子，每次弹到该你进来的地方，我就停下来等。', knock: '你睡得着吗？我睡不着。我想，也许你那边的床，声音好听一点。',
          wait: '她听见你的脚步，手指在空中落下一个和弦。“你走路的节奏，我隔着两道门就能听出来。”她朝你张开手臂，“快一点，已经慢了一整个乐章了。”',
          door: '她抱着枕头站在门外，头发散着，像刚从一个梦里走出来：“我的房间太安静了。”她把脸埋进枕头，闷闷地说，“我想听你的声音。各种各样的。”',
          lead: '她让你躺好，长发垂下来，扫过你的胸口、小腹，像一支还没有落下的弓。“别出声，”她说，“……算了，出声吧。”然后她俯下去，拉响了第一弓。',
          rest: '她伏在你胸口，用指尖替你的心跳打拍子，越打越慢，最后和你一起睡着了。', miss: '那首曲子我弹完了，结尾留了空。等你来，再填上。' },
        su: { dm: z => '老娘在' + z + '，开了瓶最好的。你再不来，我就一个人喝完，然后去走廊里喊你名字。', knock: '今晚打烊早。老板娘亲自送货上门，概不退换。',
          wait: '她坐在高处晃着腿，鞋早就踢飞了一只。“哟，来啦。”她把酒杯举高，不给你，“想喝？自己上来拿。”',
          door: '她倚在门框上，一手拎着酒，一手拎着高跟鞋，睡袍的带子系得敷衍至极。“送货的。”她拿酒瓶点了点你的胸口，“签收吧，用嘴签。”',
          lead: '她把一点酒倒在你锁骨上，俯身，一滴一滴地收回去，收得很慢，还抬眼看你：“别抖啊。洒了的，还得重来。”',
          rest: '你们把那瓶酒喝完了，说了半宿没正经的话。最后她靠着你，忽然正经地说了句：“谢谢啊。”', miss: '行啊，放我鸽子。那瓶酒我喝了，你那份也喝了，现在头疼。你得来哄我。' },
        wen: { dm: z => '我在' + z + '。不谈话，不分析，也不喝茶。你明白我的意思。', knock: '临床上，深夜去敲一个人的门，通常说明当事人已经没有别的办法了。我今晚大概就是那位当事人。',
          wait: '她没有起身，只是把眼镜摘下来，合上，放到手够不着的地方。“我想了很多委婉的说法，”她看着你，“后来觉得，都不如你走近一点。”',
          door: '她站在门外，衣着得体，神情镇定，只有一只手把另一只手的手指都捏白了。“我数了走廊的步数，”她说，“四十七步，每一步都来得及回头。”她往前走了第四十八步。',
          lead: '她让你坐着别动，替你解开衣扣，一边解一边轻声告诉你，接下来她要碰哪里。她说到做到，只是每一次，都比说好的多停了一会儿。',
          rest: '她没有问你在想什么。你们各看各的书，脚在毯子底下挨着，一晚上也没有分开。', miss: '我等的时候想，也许你有别的事。我理解。……我不太想总是这么理解。' },
        lu: { dm: z => z + '。你来，我卸岗。不来，我守到天亮。', knock: '今晚我巡你那条走廊。你的门，我会多检查一遍。',
          wait: '她守在正中间，连影子都没有晃一下，听见你进来，肩膀明显松了下去。“你到了。”她说完，大步走过来，把你整个抱离了地面。',
          door: '三下敲门声，间隔分秒不差。她站在门外，额发还湿着，制服外套下只有背心。“例行检查，”她说，视线从你脸上慢慢滑了下去，“……里面。所有角落。”',
          lead: '她单手把你的手腕固定在头顶，另一只手沿着你的腰线慢慢巡过去，每到一处就低声问：“这里，可以？”听到你答，她才往下一处去，问得一次比一次轻。',
          rest: '她让你靠着，自己一动不动，一只手一直放在你头发上。你醒来时天快亮了，她的手还在。', miss: '守到天亮。没事，习惯了。……只是第一次觉得夜里很长。' }
      };
      function inviteZoneName(z) { return ROOMS[z].isPersonal ? (ROOMS[z].owner === 'player' ? '你的门口' : '我的房间') : ROOMS[z].name; }
      function inviteReady(c) { return bondTier(c.id) >= 2 && c.trust >= 60 && c.alert < 60 && !c.restrained && !openDebts(c.id).length && c.standing !== 'stay' && !isCooling(c); }
      function raiseInvite() {
        const old = state.invite;
        state.invite = null;
        if (old && !old.done) {
          const c = getChar(old.id);
          if (c && !c.restrained) { pushIncomingDm(c.id, INVITE[c.id].miss); c.trust = clamp100(c.trust - 2); addLog(c.name + '等了你很久，后来自己回去了。', 'info'); }
          return;
        }
        if (state.arrival) return;
        const kept = state.denied && getChar(state.denied);
        if (kept && !kept.restrained && !openDebts(kept.id).length) {
          const spots = INVITE_ZONES[kept.id].filter(z => ROOMS[z] && z !== state.player.zone), spot = spots[spots.length - 1];
          state.denied = null; state.lastInvite = kept.id; kept.following = false; state.invite = { id: kept.id, zone: spot, knock: false, done: false, kept: true };
          state.characters.filter(o => o.id !== kept.id && o.zone === spot && !o.restrained && !o.following).forEach(o => { o.zone = spot === 'living' ? 'garden' : 'living'; });
          kept.zone = spot; kept.tipZone = null;
          pushIncomingDm(kept.id, ORDER_PLAY[kept.id].dm); addLog(kept.name + '忍了很久，她在' + ROOMS[spot].name + '等你。', 'info');
          return;
        }
        state.denied = null;
        const list = state.characters.filter(inviteReady), fresh = list.filter(c => c.id !== state.lastInvite), pool = fresh.length ? fresh : list;
        if (!pool.length || Math.random() > 0.65) return;
        const c = pool[Math.floor(Math.random() * pool.length) % pool.length], knock = state.phase === 'night' && state.player.zone !== 'room_player' && Math.random() < 0.4;
        const zones = INVITE_ZONES[c.id].filter(z => ROOMS[z] && z !== state.player.zone), zone = knock ? 'room_player' : zones[Math.floor(Math.random() * zones.length) % zones.length];
        if (!zone) return;
        c.following = false; state.lastInvite = c.id; state.invite = { id: c.id, zone, knock, done: false };
        if (!knock) {
          // 她要的是独处，其他人先被支开
          state.characters.filter(o => o.id !== c.id && o.zone === zone && !o.restrained && !o.following).forEach(o => { o.zone = zone === 'living' ? 'garden' : 'living'; });
          c.zone = zone; c.tipZone = null;
        }
        pushIncomingDm(c.id, knock ? INVITE[c.id].knock : INVITE[c.id].dm(inviteZoneName(zone)));
        addLog(knock ? c.name + '问起你今晚睡在哪里。' : c.name + '约你去' + ROOMS[zone].name + '。', 'info');
      }
      function liveInvite() { const v = state.invite; return v && !v.done && getChar(v.id) && !getChar(v.id).restrained ? v : null; }
      function inviteBlocked(v) { return state.characters.some(o => o.id !== v.id && o.zone === v.zone); }
      function meetInvite() {
        const v = liveInvite();
        if (!v || busy() || state.player.zone !== v.zone) return;
        const c = getChar(v.id);
        if (!v.knock && c.zone !== v.zone) return;
        if (inviteBlocked(v)) { showToast(c.name + '看了一眼旁边的人，没有说话', 'info'); return; }
        closeSheet('sheetAction');
        showMoment(v.knock ? artDoor() : artPair(c.id, 1), c.name + (v.knock ? '来敲门了' : '在等你'), inviteText(v, c), null, true);
        momentOptions([[v.knock ? '让她进来' : '走过去', '15 分钟', () => acceptInvite(true)], ['什么也不做，抱着她', '20 分钟', () => acceptInvite(false)]]);
      }
      function inviteText(v, c) { return v.knock ? INVITE[c.id].door : v.first ? firstMeet(c.id).wait : v.chat ? chatLine(c.id, Number(v.chat) - 1, 'meet') : INVITE[c.id].wait; }
      function acceptInvite(stay) {
        const v = liveInvite();
        if (!v || busy() || !advanceMinutes(stay ? 15 : 20)) return;
        const c = getChar(v.id);
        v.done = true; c.zone = v.zone; c.craving = false; c.tipZone = null; state.dmThreads[c.id].unread = 0;
        const opened = v.chat ? chatLine(c.id, Number(v.chat) - 1, 'start') : v.kept ? ORDER_PLAY[c.id].come : v.first ? firstMeet(c.id).start : BOND[c.id].meet[Math.max(1, bondTier(c.id)) - 1];
        if (!v.first) keepsake(c.id, 'invite', ['pair', stay ? 2 : 3], inviteText(v, c) + '\n\n' + (stay ? opened : INVITE[c.id].rest));
        document.getElementById('moment').classList.add('hidden');
        if (!stay) {
          gainTrust(c, 7); gainDep(c, 4); c.alert = clamp100(c.alert - 10); checkEvolution(c);
          addMemory(c.id, '那晚你什么也没做，只是抱着她。'); addLog('你抱着' + c.name + '，待了很久。', 'info');
          saveState(); renderUI(); showMoment(artPair(c.id, 3), c.name, INVITE[c.id].rest, null, true); return;
        }
        addLog('这一次，是' + c.name + '先来找你的。', 'info');
        openedByHer(c, { tension: v.kept ? 80 : v.chat ? 74 : 52, dialogue: opened });
      }
      function declineInvite() {
        const v = liveInvite(); if (!v) return;
        v.done = true;
        const c = getChar(v.id); state.dmThreads[c.id].msgs.push({ from: 'me', time: formatClock(state.minutes), text: '这次不行。改天，我去找你。' });
        pushIncomingDm(c.id, '好。你说的，改天。'); state.dmThreads[c.id].unread = 0; saveState(); renderUI();
      }
      function renderInvite() {
        const v = liveInvite(), bar = document.getElementById('inviteBar');
        const e = v ? null : liveEnvy();
        bar.classList.toggle('hidden', !(v || e) || busy());
        if (e) {
          const w = getChar(e.id), near = w.zone === state.player.zone;
          bar.innerHTML = '<span>' + w.name + '在为' + getChar(e.about).name + '吃醋' + (near ? '' : '，她在' + (ROOMS[w.zone].isPersonal ? '私人房间' : ROOMS[w.zone].name)) + '</span><em>' + (near ? '去她身边' : '过去') + '</em>';
          return;
        }
        if (!v) return;
        const c = getChar(v.id), here = state.player.zone === v.zone;
        bar.innerHTML = '<span>' + (v.knock ? c.name + '今晚会来敲你的门' : c.name + '在' + (ROOMS[v.zone].isPersonal ? '她的房间' : ROOMS[v.zone].name) + '等你') + '</span><em>' + (here ? (inviteBlocked(v) ? '还有别人' : '去她身边') : v.knock ? '回主卧' : '过去') + '</em>';
      }

      // 束缚与支配：第一步总是先确认分寸，之后才谈别的
      const SCENE_STEPS = {
        bind: [['check', '试松紧'], ['wait', '让她等'], ['near', '差一点'], ['free', '解开她']],
        sm: [['word', '约个词'], ['count', '让她数'], ['still', '不许动'], ['beg', '让她说']]
      };
      const SCENE_PLAY = {
        bind: {
          lin: { check: '你把两根手指伸进带子和手腕之间。她低头看着，轻声报数：“一指半。……再紧一点点，也可以。”', wait: '你退后一步，只是看着她。她没有挣，胸口却越起越快：“你不说话的时候，我反而什么都想得到。”', near: '你的唇停在她颈边，不落下去。她追过来，带子轻轻绷住了她。她闷声说：“……你量得真准。”', free: '你解开最后一个结，在那圈浅红上落了一个吻。她没有收回手，反而攀上来，把你锁得比带子还紧。' },
          shen: { check: '她小声问：“我说停，你就会解开，对吗？”你当场解开一次给她看，又重新系上。她这才呼出那口气。', wait: '她闭着眼听你的脚步绕了一圈，每停一次，她的睫毛就颤一下：“你在哪儿……别走远。”', near: '你的呼吸扫过她耳后，却不碰她。她咬着唇忍了很久，终于带着哭腔叫了你的名字。', free: '带子一松，她立刻抱住你，抱得那么用力，好像刚才被绑住的是你，而她差一点就要失去你。' },
          gu: { check: '她转了转手腕，评估得很专业：“活结，三秒能解。你给我留了退路。”她靠回椅背，“聪明。我不打算用。”', wait: '你在她对面坐下，学她平时的样子交叠双手。她被晾了一分钟，终究先移开了视线：“……你到底要不要过来。”', near: '你替她一颗一颗解扣子，解到第三颗就停了。她抬起下巴瞪你，脚尖却勾住了你的小腿：“账，没有这么拖的。”', free: '她手一得自由，就揪住你的衣领把你拽过来：“利息。”她咬着你的下唇说，“从刚才开始算。”' },
          jiang: { check: '她让你把带子绕松一圈，又想了想，自己把那一圈收了回来：“这样，刚好弹不了琴。只能听你的。”', wait: '你随手按下一个音，再没有第二个。她绷着身子等那个不来的下一拍，等得眼尾都湿了。', near: '你的指尖在她脊背上弹到倒数第二个音，停住。她弓起身来追，喉咙里替你把最后一个音唱了出来。', free: '带子滑到地上。她的手第一件事，是摸索着找到你的手，扣住，十指像终于合上的和弦。' },
          su: { check: '她晃了晃手腕，笑得很野：“就这？我开酒瓶都比这紧。”等你真的收紧半分，她低头看了一眼，轻轻吹了声口哨。', wait: '你端起她的酒，当着她的面慢慢喝。她盯着你的喉结，舔了舔唇：“行，你行。……给我留一口，求你了。”', near: '你含着一口酒凑近，停在她够不着的地方。她往前挣，带子勒出一声轻响，酒顺着你的唇角滴到她胸口，她整个人都抖了一下。', free: '你刚解开一只手，她就用那只手把你按倒了：“另一只不用解。”她跨坐上来，喘着笑，“这样，公平。”' },
          wen: { check: '“我知道所有关于信任的理论，”她把手腕递过来，“从来没有做过这道题。”你系好，她试了试，点头：“……原来答案是痒的。”', wait: '你安静地看着她，像她平时看别人那样。她撑了很久，终于先开口：“好了，好了。被人这样看着，真的会想把什么都说出来。”', near: '你贴着她耳边，把自己想做的事一件一件说给她听，一件也不做。说到第三件，她的呼吸已经乱得听不清下文了。', free: '带子松开，她没有马上动。过了一会儿，她用还带着红痕的手捧住你的脸：“谢谢你，没有趁机分析我。”' },
          lu: { check: '她绷了绷手臂，带子纹丝不动，她眼里反而亮了一下：“可以。”她沉声说，“这次，我认输认得心甘情愿。”', wait: '你让她站着等。她站得笔直，像在受检阅，可汗从颈侧慢慢滑进领口，她一动也没有动。', near: '你的手掌从她腰侧往上，在每一道旧伤前面停一停。她咬紧牙关，肌肉在你手下绷成弦：“……你是故意的。”', free: '最后一个结松开，她膝盖一软，跪坐下来，额头抵着你的手。她很久没有说话，只是把你的手贴在自己脸上。' }
        },
        sm: {
          gu: { word: '“停的词，”她想了想，“‘平账’。我说了，你就立刻收手。”你重复了一遍。她满意地点头：“好，那从现在起，我不讲道理了。”', count: '你让她数自己的呼吸。她数到七，乱了；重来，数到四，又乱了。一个从不算错的人，伏在你肩上笑得发颤：“这题超纲。”', still: '“不许动。”她挑眉，真的没有动。只有你的指尖经过的地方，一处接一处地泛红，像一份藏不住的报表。', beg: '你停下来，等她。她忍了很久，久到指节发白，才偏过脸，几乎没有声音地说：“……求你。这一句，不许记账。”' },
          su: { word: '“停的词就叫‘打烊’。”她把腿一叠，“不过我先说好，我这家店，从来开到天亮。”', count: '你让她数到二十才许喝那口酒。她数到十五就开始耍赖，被你捏着下巴要她从头来。她眼睛亮得惊人：“……再凶一点。”', still: '你把她的双手按过头顶，让她别动。她嘴上不饶人，身子却听话得很，只剩脚趾悄悄蜷了起来。', beg: '“说清楚，要什么。”她附在你耳边，用最直白的话，一字一句地全说了。说完看着你红透的耳朵，得意地笑：“谁求谁啊？”' },
          lu: { word: '“‘收剑’。”她说得毫不犹豫，“我说了，或者你说了，都立刻停。”她单膝着地，抬头看你，“现在，下口令吧。”', count: '你让她报数，一声比一声低。报到十，气息已经全乱了，仍旧一个字不差：“……十。请继续。”', still: '你绕着她走了一圈，她目不斜视，只有喉咙轻轻滚动。你在她身后停住，什么也没做，她的呼吸先乱了。', beg: '她这辈子没有求过谁。你也没有催。过了很久，她拉住你的衣角，声音闷着，烫得厉害：“……请你。别让我再守着了。”' }
        }
      };
      function sceneSteps(n) { return n.step === 2 && willing(n) && n.compliance >= 55 && n.sceneMood !== 'cool' && SCENE_PLAY[n.scene] && SCENE_PLAY[n.scene][n.targetId] ? SCENE_STEPS[n.scene] : null; }
      function doSceneStep(n, char, id) {
        const steps = sceneSteps(n), done = n.sceneDone || [];
        if (!steps || !steps.some(x => x[0] === id) || done.includes(id) || (!done.length && id !== steps[0][0])) return;
        // 解开之后，这一段就结束了
        if (done.includes('free')) return;
        const k = steps.findIndex(x => x[0] === id);
        n.sceneDone = [...done, id]; n.dialogue = SCENE_PLAY[n.scene][char.id][id];
        n.expr = ['认真地看着你，点了点头', '呼吸越来越重，却没有喊停', '绷紧了，等着你', '最后一点防备也交了出来'][k];
        n.tension = Math.min(100, n.tension + [4, 10, 12, 14][k]);
        if (k === 0) { gainTrust(char, 6); char.alert = clamp100(char.alert - 6); } else { gainDep(char, 5); gainTrust(char, k === 3 ? 4 : 1); }
        addLog((n.scene === 'bind' ? '【束缚】' : '【支配】') + '你和' + char.name + '：' + steps[k][1] + '。', 'info');
        playTone(k ? 'beat' : 'ok'); vibrate(k ? [20, 60, 20] : 12);
      }

      // 三人：目光落在谁身上，另一个人都看得见
      const TRIO_FOCUS = {
        lin: '你先看向林澈。她被两道目光夹在中间，手足无措地笑了一下，然后像得到许可似的，把毛衣领口拉开了一点。', shen: '你先吻了沈微。她睁着眼，看见旁边的人也在看，整个人烫得像要化开，却没有躲：“……原来被看着，是这样的。”',
        gu: '你把顾言拉到中间。她扫了一眼另一个人，慢条斯理地摘下眼镜递过去：“拿着。好好学。”', xu: '你的手落在许诺腰上。她下意识去看门，另一个人替她把门锁转了一圈。她这才松开牙关，往你怀里倒下来。',
        jiang: '你吻江晚的时候，另一只手替她解开了发带。她分不清是谁的手，也不想分清，只是轻轻地哼出了声。', su: '苏棠一手揽一个，把你们的头按到一处，自己凑上来：“别争，”她笑得又坏又甜，“我喝得下两杯。”',
        wen: '你低头吻温以宁。她闭着眼，却伸手去牵另一个人：“别站在外面看。”她说，“我知道那种滋味。”', lu: '你抬手去解陆昭的领扣，她站着没动，任由另一双手从背后环上来。她深吸一口气：“……两面受敌。”顿了顿，“我投降。”'
      };
      const TRIO_WATCH = {
        lin: '林澈跪坐在一旁，看得很认真，手指却悄悄攥紧了自己的裙边。', shen: '沈微用手捂住了脸，指缝却越张越开。', gu: '顾言支着下巴看着，不动声色，只有交叠的腿换了一次，又换了一次。', xu: '许诺靠着墙，说自己只是放哨，可视线再也没有回到门上。',
        jiang: '江晚的指尖在床沿上轻轻敲着，越敲越快，替你们打着拍子。', su: '苏棠抿着酒看，舔掉唇上的一滴：“啧，看得我都渴了。”', wen: '温以宁看着你们，把那句职业习惯的“为什么”咽了回去。', lu: '陆昭立在床边，像在值守，握着床柱的手却收得发白。'
      };
      const TRIO_LEAD = {
        lin: n => '林澈转过身，学着你刚才的样子，很轻地吻了' + n + '。吻完回头看你，像在问：这样对吗？', shen: n => '沈微先碰了碰' + n + '的手指，又碰了碰她的唇。她做得那么小心，' + n + '反而先忍不住，把她抱住了。',
        gu: n => '顾言捏住' + n + '的下巴，偏头看你：“借用一下。”她吻得不紧不慢，眼睛始终没有离开你。', xu: n => '许诺盯着' + n + '看了几秒，像在核实什么，然后忽然吻了上去。分开时两个人都有些喘。“属实。”她说。',
        jiang: n => '江晚牵起' + n + '的手，引着它落在自己心口：“你听，是二重奏。”话没说完，尾音就被吻掉了。', su: n => '苏棠含了口酒，喂给' + n + '，酒从两个人的唇间漏下来。她朝你勾勾手指：“漏了的，归你。”',
        wen: n => '温以宁替' + n + '把散开的头发拢到耳后，凑过去说了一句什么。' + n + '的脸一下子红透，主动吻住了她。你始终没有问出那句话是什么。', lu: n => '陆昭把' + n + '整个抱了起来，像抱一件很轻的东西。' + n + '惊呼着搂紧她，声音很快低下去，变成别的。'
      };
      const TRIO_NEST = {
        lin: '林澈占了最小的一块地方，却把两个人的手都握着。', shen: '沈微缩在正中间，说这里最不怕打雷。', gu: '顾言嫌挤，说了三遍，一次也没有挪开。', xu: '许诺睡在靠门的一侧，手却搭在你们身上。',
        jiang: '江晚轻轻哼着歌，哼的是三个声部。', su: '苏棠把被子全卷走了，又笑着摊开，盖住了所有人。', wen: '温以宁数着三个人的呼吸，数到后来，变成了同一个。', lu: '陆昭伸长手臂，刚好把两个人都圈住：“今晚这一班，我守。”'
      };

      // 触碰：每个人都有一处自己不肯先说的地方，找到了，以后都会记得
      const TOUCH = [
        { id: 'wrist', label: '手腕' }, { id: 'ear', label: '耳后' }, { id: 'nape', label: '后颈' },
        { id: 'collar', label: '锁骨' }, { id: 'back', label: '脊背' }, { id: 'waist', label: '腰侧' }
      ];
      const TOUCH_SECRET = { lin: 'nape', shen: 'ear', gu: 'wrist', xu: 'collar', jiang: 'back', su: 'waist', wen: 'collar', lu: 'nape' };
      const TOUCH_LINE = {
        lin: {
          wrist: '她把手腕翻过来给你，脉搏贴着你的拇指，像一条细细的、标着尺寸的线。', ear: '你的呼吸碰到她耳后，她缩了一下，又自己靠回来：“……再近一点也可以。”',
          nape: '你的唇落在她后颈，她整个人忽然软了，手撑住墙才没有滑下去。“这里……”她声音都散了，“连我自己都不知道。”', collar: '你沿着她的锁骨慢慢划过去，她仰起头，把那道浅浅的弧完整地让给你。',
          back: '你的掌心隔着毛衣往下走，她的背一节一节放松，像有人在依次关灯。', waist: '你揽住她的腰，她轻轻吸了口气，没有躲，只是把你的手往里又带了半寸。' },
        shen: {
          wrist: '她的手很凉。你握久了一点，凉意才一点点退到指尖，退出去。', ear: '你在她耳后说了一个字，她就抓紧了你的衣襟。那一小片皮肤红得很快，一路红到领口里面。“别停，”她说完，自己先捂住了嘴。',
          nape: '你拨开她颈后的碎发，她低着头不敢动，睫毛却一直在颤。', collar: '她解开了最上面一颗扣子，动作很小，像在问你可不可以。你的指尖替她答了。',
          back: '她伏在你肩上，由着你的手在背上慢慢画圈。雷声响起时，她忘了害怕。', waist: '你的手停在她腰间，她屏住呼吸，数了三下，才敢把重量交过来。' },
        gu: {
          wrist: '你低头，吻在她手腕内侧。她算过无数笔账的手忽然失了力，笔掉在地上，谁也没有去捡。“……这里不许告诉别人。”她的声音哑了。', ear: '她侧过头，任你咬住耳垂，嘴角还带着笑：“继续。我在考核你。”',
          nape: '她的发髻被你拆开，长发落了你一手。她没有拦：“弄乱了，你负责。”', collar: '你的唇经过她的锁骨，她扬了扬下巴，像在批准一份文件，可喉咙轻轻动了一下。',
          back: '你顺着她笔直的脊线往下，衬衫一点点皱了。她向来不许衣服起皱。', waist: '她握住你放在她腰上的手，不是推开，是按紧：“别这么客气。”' },
        xu: {
          wrist: '你摘下她的表，那一圈皮肤比别处更白，也更怕痒。她瞪了你一眼，没有把手抽回去。', ear: '你凑近时她先侧耳听了门外，确定没有脚步，才肯听你。',
          nape: '她把后颈交给你，自己盯着门。过了一会儿，她闭上了眼，门就不重要了。', collar: '你的指尖划进她风衣的领口，停在锁骨那道浅窝里。她忽然抓住你的手，不是要你停。“就这儿，”她咬着牙说，“……该死，你怎么查到的。”',
          back: '她的背一直绷着，像随时要跑。你慢慢地，把那根弦一寸寸松下来。', waist: '你摸到她腰后的录音笔。她自己抽出来，扔到远处的沙发上：“碍事。”' },
        jiang: {
          wrist: '你握着她弹琴的手腕，感到底下有节拍。你一收紧，它就快一拍。', ear: '你在她耳边哼她常弹的那一段，她跟着轻轻吸气，慢了半拍。',
          nape: '你的唇碰到她后颈细软的发根，她肩膀一抖，笑了：“痒……别走。”', collar: '她低头看着你的手指落在锁骨上，一下，一下，像在替她试音。',
          back: '你的指腹沿着她的脊背一路弹下来，她弓起身子，喉咙里漏出一个从没写进谱子的音。她把脸藏进手臂里：“……再弹一遍。”', waist: '你扶住她的腰，她顺势坐到你身上，裙摆盖住了你们两个人的膝盖。' },
        su: {
          wrist: '她腕上有淡淡的酒香。你低头去闻，她就把手抬高，让你追着她。', ear: '她主动把耳朵凑过来：“说点不能让别人听的。”你说了。她笑得浑身发颤。',
          nape: '她把长发拢到一边，露出后颈，回头看你：“看够了？看够了就动手。”', collar: '一滴酒从她唇边滑到锁骨。她没有擦，挑着眉看你，等你想办法。',
          back: '她背上那根系带打的是活结。她说是随手系的，可你一碰就开了。', waist: '你的手贴上她腰侧，她的笑忽然断了，倒吸一口气，整个人撞进你怀里。“……哎，”她难得有点慌，“那儿不行。我是说，别停。”' },
        wen: {
          wrist: '她任你握着手腕，先观察你，后来忘了观察。', ear: '你碰到她耳后，她轻声说：“心率大概上升了二十。”停了停，“三十。”',
          nape: '她替自己解开了发簪。头发落下来的时候，她看起来年轻了，也没有那么镇定了。', collar: '你吻到她锁骨时，她正要说一句很完整的话。那句话断在一半，再也没有接上。她的手插进你的发间，轻轻往下按：“不分析了……这里。”',
          back: '你的手在她背后慢慢上移，她呼出一口很长的气，像把一整天别人的心事都放了下来。', waist: '她扶着你的手，放到腰上，像在教你，又像在求你。' },
        lu: {
          wrist: '她腕上有旧伤，你用拇指慢慢揉开。她看着你，一直没有说话，手却越来越沉。', ear: '你靠近她耳边，她本能地要格挡，手抬到一半，改成搂住你的脖子。',
          nape: '那是她从不让人靠近的地方。你的掌心覆上去，她浑身一震，然后，第一次，她先低下了头。“……你赢了，”她贴着你的颈窝说，“继续。”', collar: '她解开领口，动作利落得像卸甲，只是解到最后一颗，慢了下来。',
          back: '她背上的肌肉在你手下一层层松开。你数到第几节脊骨时，她闷哼了一声。', waist: '你揽住她的腰，她反手扣住你，力气大得吓人，随即放轻：“抱歉。……抱紧点。”' }
      };
      // 谁来主导：各有各的甘愿
      const LEAD = [{ id: 'her', label: '让她来' }, { id: 'you', label: '交给我' }];
      const LEAD_LIKE = { lin: 'you', shen: 'you', gu: 'her', xu: 'her', jiang: 'you', su: 'her', wen: 'you', lu: 'you' };
      const LEAD_LINE = {
        lin: { you: '“你说怎么做，我就怎么做。”她把毛衣从头顶褪下来，叠好，放在一边，然后认真地看着你，等下一句。', her: '她想了很久，才试着把你按在墙上，手还在抖：“……这样，对吗？”见你点头，她的胆子一下子大了。' },
        shen: { you: '她闭上眼，把手松开，任由你一颗一颗解下去。每一颗，她都轻轻“嗯”一声，像在点头。', her: '“我来？”她脸红得厉害，还是俯下身来，头发垂在你们之间，成了一道帘子。帘子里只剩呼吸。' },
        gu: { her: '她抽走你的腰带，绕在自己手上，一圈，两圈。“现在，”她在你耳边说，“每一步都要等我批准。”', you: '她挑眉，向后一靠，把双手枕到脑后：“行，让我看看你值多少。”没过多久，她就把手抽出来，抓紧了你。' },
        xu: { her: '她跨坐上来，按住你的肩：“我问，你不许说话。”她的问题全都不是用嘴问的，也没有打算让你答。', you: '她把主动权交出来的时候，像在交一份原件。“轻一点，”她说，又很快改口，“……也不用太轻。”' },
        jiang: { you: '她躺在你身下，像一架掀开了盖的琴。“随便你弹什么，”她轻声说，“今天我不挑曲子。”', her: '她起初弹得很轻，后来忘了听众，只顾着自己的那一段。你第一次看见她这样，头发乱了，也不去理。' },
        su: { her: '她一把将你推倒，居高临下，慢条斯理地解着自己的裙扣：“急什么？好酒，都是最后才上的。”', you: '“哟，长本事了。”她大大方方地躺下去，还有空挑剔你的手法。没挑剔几句，就只剩手在身后胡乱地抓，碰倒了一只空杯。' },
        wen: { you: '她把眼镜递给你，像交出一件工具。“今晚不用我照顾任何人，”她说，“是吧？”你吻住了剩下的话。', her: '她很慢，每一步都停下来看你的反应，再决定下一步。你被她看得无处可藏，她微微笑了：“原来是这里。”' },
        lu: { you: '她站得笔直，让你亲手卸下每一件。卸完了，她像少了一层骨头，靠过来，声音很低：“接下来的，你说了算。”', her: '她把你抵在门上，单手锁住你的双腕，过头顶。力道刚好是挣得开的。“随时喊停，”她说，然后吻了下来。' }
      };
      const PILLOW = {
        lin: '她枕着你的手臂，用指尖在你胸口画了一间小小的房间。画完，把自己画了进去。', shen: '她裹着你的外套，只露出眼睛：“我现在说话会不会很奇怪？……那我不说了，你抱着就好。”',
        gu: '她懒得去找眼镜，眯着眼看你，用脚背慢慢蹭着你的小腿：“这笔先挂账。明晚来取。”', xu: '她破天荒没有先穿鞋。她把头搁在你肩上，说：“再十分钟。”十分钟以后，她又说了一遍。',
        jiang: '她小声哼着什么，哼到一半睡着了，手还握着你的两根手指，像握着没弹完的和弦。', su: '她拿你的胸口当枕头，伸手去够那半杯酒，喂了你一口，又自己喝了一口：“困了。不许走。”',
        wen: '她把脸贴在你颈边，很久才开口：“不用说什么。我听了一辈子别人说话，现在想听你心跳。”', lu: '她背对着你，把你的手拉过来环在自己身前，扣紧。“这样，”她说，“我也有人守着了。”'
      };
      const MORNING = {
        lin: '我今天画图，线总是画歪。一低头就想起你碰过的地方……今晚还能见到你吗？', shen: '醒来的时候枕头上有你的味道。我又躺了十分钟，没有开灯。', gu: '衬衫少了一颗扣子。你欠我的，今晚亲手缝回去。',
        xu: '我在脖子上系了丝巾，有人问我是不是冷。都怪你。看完删掉。', jiang: '早上练琴，弹到一半脸红了。她们问我怎么了，我说，琴房太热。', su: '酒窖里凉，可我一上午都在出汗。你说，这事怪谁？',
        wen: '今天听人说话，走神了三次。都是同一件事，同一个人。', lu: '今早练剑，慢了半拍。对镜子一看，肩上有你的牙印。……我没有遮。'
      };
      function touchKnown(id) { return !!(state.touchKnown && state.touchKnown[id]); }
      function canTouch(n) { return n.step === 1 && willing(n) && n.compliance >= 55 && (n.touched || []).length < 3; }
      function doTouch(n, char, place) {
        if (!canTouch(n) || !TOUCH_LINE[char.id][place] || (n.touched || []).includes(place)) return;
        n.touched = [...(n.touched || []), place];
        const hit = TOUCH_SECRET[char.id] === place, label = findNamed(TOUCH, place).label;
        n.dialogue = TOUCH_LINE[char.id][place];
        if (hit) {
          const first = !touchKnown(char.id);
          state.touchKnown = Object.assign({}, state.touchKnown, { [char.id]: true }); n.found = true;
          n.tension = Math.min(100, n.tension + 22); n.compliance = Math.min(98, n.compliance + 8); gainDep(char, first ? 8 : 4); gainTrust(char, 3);
          n.expr = '呼吸乱了，忘了掩饰'; playTone('beat'); vibrate([20, 50, 30]);
          if (first) { addMemory(char.id, '她最受不住的地方，是' + label + '。'); showToast('你找到了她的秘密：' + label, 'info'); }
        } else {
          n.tension = Math.min(100, n.tension + 8); gainDep(char, 2);
          n.expr = n.touched.length > 1 ? '眼神慢慢软下来' : '没有躲开，目光落在你手上'; playTone('ok'); vibrate(12);
        }
        addLog('你碰了碰' + char.name + '的' + label + (hit ? '，她再也藏不住。' : '。'), 'info');
      }

      function resolveAsk(n, char, actId, kind, bagTried, bagKey, bagMood) {
        n[bagTried] = n[bagTried] || [];
        if (n[bagTried].includes(actId) || n[bagKey]) return;
        n[bagTried].push(actId);
        const line = moreReact(char, actId, kind) || ((ACT_REACT[char.id] || {})[actId] || {})[kind] || '';
        if (kind === 'no') {
          n.compliance = Math.max(8, n.compliance - 4);
          char.alert = clamp100(char.alert + 4);
          n.expr = '明确摇头，等你改口或停下';
          n.dialogue = line || ('“' + actLabel(actId) + '不行。换一种，或者停。”');
          addLog(char.name + '拒绝了「' + actLabel(actId) + '」，你可以换一种或停下。', 'warn');
          playTone('warn');
          return;
        }
        n[bagKey] = actId; n[bagMood] = kind;
        if (bagKey === 'pace') markTip('pause');
        if (kind === 'like') {
          gainTrust(char, 6); gainDep(char, 7); n.tension = Math.min(100, n.tension + 12); n.compliance = Math.min(98, n.compliance + 4);
          n.expr = '眼神亮了一下，主动靠近';
        } else if (kind === 'ok') {
          gainTrust(char, 3); gainDep(char, 3); n.tension = Math.min(100, n.tension + 8);
          n.expr = '没有躲开，呼吸慢慢跟上';
        } else {
          char.trust = clamp100(char.trust - 2); char.alert = clamp100(char.alert + 5); n.tension = Math.min(100, n.tension + 3);
          n.expr = '勉强应下，肩线却没有松开';
        }
        // 「停一停」：先说话。被接受时，张力明显放缓，她更信你
        if (actId === 'pause' && (kind === 'like' || kind === 'ok')) { gainTrust(char, kind === 'like' ? 4 : 2); n.tension = Math.max(0, n.tension - 14); n.expr = '呼吸慢下来，愿意先说话'; }
        n.dialogue = (roomMoodLine() ? roomMoodLine() + '\n' : '') + (line || (kind === 'like' ? '她迎上来，像终于等到你问对了这一句。' : kind === 'ok' ? '她点了点头，允许你继续。' : '她没有拒绝，只是没有真正热起来。'));
        addLog('你向' + char.name + '提出「' + actLabel(actId) + '」，她' + (kind === 'like' ? '明显更愿意。' : kind === 'ok' ? '接受了。' : '只是勉强应下。'), kind === 'cool' ? 'warn' : 'info');
        playTone(kind === 'cool' ? 'warn' : 'ok');
        if (kind === 'like') vibrate([20, 50, 20]);
      }

      // 升温剪影：两个人隔着窗光，一步步靠近，直到相拥。只画到这里，其余交给灯灭之后
      const PROFILE = 'M-4-34C18-36 28-22 27-8L34 4 28 8 30 13 27 17 29 21 25 26C22 33 12 33 8 32L8 50C10 64 38 66 44 100L48 260H-62L-56 100C-52 70-26 64-20 52-22 30-36 20-34-6-32-26-20-34-4-34Z';
      const HAIR = {
        lin: '<circle cx="-34" cy="4" r="13"/>', shen: '<path d="M-6-36C-44-36-42 4-40 30L-16 34Z"/>', gu: '<path d="M-6-36C-42-36-42 0-36 24L-14 26Z"/>', xu: '<path d="M-6-37C-46-38-46 20-50 74L-20 66Z"/>',
        jiang: '<path d="M-6-37C-44-36-46 30-58 104L-22 84Z"/>', su: '<path d="M-6-38C-50-38-58 0-46 26-60 40-54 70-44 78L-16 50Z"/>', wen: '<circle cx="-30" cy="-22" r="13"/>', lu: '<path d="M-8-35C-34-38-40-14-36 10L-20 12Z"/>'
      };
      function pairSvg(id, from, to, tilt, other) {
        const embrace = to <= 32;
        return '<g fill="#0c0a09"><g class="lean" style="--from:' + -(from - to) + 'px"><g transform="translate(' + (195 - to) + ' 122) rotate(' + tilt + ')"><path d="' + PROFILE + '"/>' + HAIR[id] + '</g></g>' +
          '<g class="lean" style="--from:' + (from - to) + 'px"><g transform="translate(' + (195 + to) + ' 114) scale(-1 1) rotate(' + (tilt * 1.4) + ')"><path d="' + PROFILE + '"/>' + (other ? HAIR[other] : '<path d="M-4-36C-36-38-40-12-34 6L-20 4Z"/>') + '</g></g>' +
          (embrace ? '<path d="M150 214c30 14 74 4 96-26" fill="none" stroke="#0c0a09" stroke-width="24" stroke-linecap="round"/><path d="M158 206c30 8 62 0 82-22" fill="none" stroke="#cda873" stroke-opacity=".35" stroke-width="1.200"/>' : '') + '</g>';
      }
      function windowSvg(lamp) {
        return '<defs><radialGradient id="wGlow"><stop offset="0" stop-color="#e2b77a"/><stop offset=".55" stop-color="#8a5f38"/><stop offset="1" stop-color="#2a1c14"/></radialGradient><linearGradient id="wDrape"><stop offset="0" stop-color="#1a0f0e"/><stop offset=".5" stop-color="#3b1d1b"/><stop offset="1" stop-color="#160d0c"/></linearGradient></defs>' +
          '<rect width="390" height="400" fill="#1b2529"/><g stroke="#cfd8da" stroke-opacity=".25">' + RAIN + '</g><rect class="' + lamp + '" width="390" height="400" fill="url(#wGlow)"/>' +
          '<path d="M193 0h4v400h-4zM0 58h390v4H0z" fill="#1a120d" opacity=".55"/><path d="M0 0h62c-8 130 10 260-14 400H0z" fill="url(#wDrape)"/><path d="M390 0h-62c8 130-10 260 14 400h48z" fill="url(#wDrape)"/>';
      }
      const SVG_OPEN = '<svg viewBox="0 0 390 ', SVG_FIT = '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
      function artPair(id, round) {
        const gaps = [96, 58, 41, 30];
        return SVG_OPEN + '300' + SVG_FIT + windowSvg('lit') + pairSvg(id, gaps[round - 1], gaps[round], [0, 0, 3, 7][round]) + '</svg>';
      }
      // 灯灭：剪影融进黑暗，留下椅背上的外套和窗上的雨
      function artLampOut(id, figures) {
        return SVG_OPEN + '400' + SVG_FIT + windowSvg('dimming') + '<g class="leaving">' + (figures || '<g transform="translate(0 40)">' + pairSvg(id, 30, 30, 7) + '</g>') + '</g>' +
          '<g class="arriving"><path d="M0 344h390v56H0z" fill="#0b0a09"/><path d="M0 344h390" stroke="#cda873" stroke-opacity=".28"/><path d="M186 296h16v48h-16z" fill="#3a2f26"/><path d="M194 296v-9" stroke="#0a0908" stroke-width="2"/><circle cx="194" cy="286" r="2.400" fill="#d9784f"/><path class="smoke" d="M194 280c-14-20 14-34 2-56s12-34 0-58" fill="none" stroke="#cfd8da" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>' +
          '<g fill="none" stroke="#a9b4b6" stroke-opacity=".7" stroke-width="1.600"><path d="M112 262h34c2 24-4 36-17 38-13-2-19-14-17-38zM129 300v42M115 343h28"/><path d="M302 336c-24 2-36-3-38-16 2-13 14-19 38-18zM264 320h-40M223 307v27"/></g><path d="M114 280h30c-2 12-7 18-15 19-8-1-13-7-15-19z" fill="#7a2f33"/><path d="M296 341c22-3 46 0 50 3h-60z" fill="#7a2f33"/></g></svg>';
      }
      // 新房间的剪影：只画两个人靠近的影子，和那间屋子的光
      function artRoomScene(zone, id) {
        const rand = k => { const v = Math.sin(k * 12.9898) * 43758.5453; return v - Math.floor(v); };
        const pair = '<g transform="translate(0 48)">' + pairSvg(id, 44, 30, 6) + '</g>';
        const open = SVG_OPEN + '400' + SVG_FIT, floor = '<path d="M0 372h390v28H0z" fill="#0a0908"/>';
        if (zone === 'bar') {
          let s = '';
          for (let row = 0; row < 3; row++) for (let i = 0; i < 20; i++) {
            const k = row * 20 + i, h = 34 + rand(k) * 18, x = 8 + i * 19.4, y = 88 + row * 82;
            s += '<path d="M' + x + ' ' + y + 'v-' + (h * .62).toFixed(1) + 'l4-7v-' + (h * .3).toFixed(1) + 'h4v' + (h * .3).toFixed(1) + 'l4 7v' + (h * .62).toFixed(1) + 'z" fill="' + ['#a8642a', '#5d2a1c', '#3f5136', '#c08a45', '#6d3f22'][Math.floor(rand(k + 99) * 5)] + '" opacity="' + (.55 + rand(k + 7) * .45).toFixed(2) + '"/>';
          }
          return open + '<defs><radialGradient id="bGlow" cy=".45"><stop offset="0" stop-color="#8d5526"/><stop offset="1" stop-color="#1b100a"/></radialGradient></defs><rect width="390" height="400" fill="url(#bGlow)"/>' + s + '<path d="M0 89h390M0 171h390M0 253h390" stroke="#f0c27c" stroke-width="2.500"/>' + pair + '<path d="M0 334h390v66H0z" fill="#0b0908"/><path d="M0 334h390" stroke="#f0c27c" stroke-width="2"/><path d="M318 296h20l-3 22h-14zM328 318v13M320 332h16" fill="#c98b45" stroke="#e2b77a" stroke-width="1.500"/></svg>';
        }
        if (zone === 'music') {
          let s = '';
          for (let i = 0; i < 17; i++) s += '<path d="M' + (20 + i * 21) + ' 326L' + (86 + i * 13) + ' ' + (200 + Math.abs(i - 6)) + '" stroke="#e2c08a" stroke-opacity="' + (.16 + (i % 3) * .08).toFixed(2) + '"/>';
          return open + '<defs><linearGradient id="mMoon" x2="0" y2="1"><stop stop-color="#4b6480"/><stop offset="1" stop-color="#161b22"/></linearGradient></defs><rect width="390" height="400" fill="#171a1f"/><path d="M62 0h266v330H62z" fill="url(#mMoon)"/><circle cx="198" cy="150" r="118" fill="#9fb6c8" opacity=".2"/><circle cx="198" cy="150" r="74" fill="#dfe6ea" opacity=".9"/><path d="M128 0v330M195 0v330M262 0v330M62 110h266M62 220h266" stroke="#12100f" stroke-width="5"/><path d="M0 0h70c-10 130 12 250-10 400H0zM390 0h-70c10 130-12 250 10 400h60z" fill="#32100f"/><path d="M4 326L78 190C170 176 330 196 388 326z" fill="#4a2f1d"/><path d="M4 326L78 190C170 176 330 196 388 326" fill="none" stroke="#cda873" stroke-opacity=".7" stroke-width="2"/>' + s + pair + '<path d="M0 326h390v74H0z" fill="#0a0908"/><path d="M0 326h390" stroke="#cda873" stroke-opacity=".55"/></svg>';
        }
        if (zone === 'gaming') {
          const hex = (x, y, q, c) => '<path d="M' + [0, 1, 2, 3, 4, 5].map(k => (x + q * Math.cos(Math.PI / 3 * k + Math.PI / 6)).toFixed(1) + ' ' + (y + q * Math.sin(Math.PI / 3 * k + Math.PI / 6)).toFixed(1)).join('L') + 'z" fill="none" stroke="' + c + '" stroke-width="3"/>';
          const H = [[74, 70, 0], [144, 70, 1], [246, 70, 0], [316, 70, 2], [39, 130, 1], [351, 130, 1]].map(a => hex(a[0], a[1], 36, ['#a45cff', '#46c8ff', '#ff5c8e'][a[2]])).join('');
          return open + '<defs><radialGradient id="gA" cx=".12" cy=".4"><stop stop-color="#5a2fb4"/><stop offset="1" stop-color="#0e0b1b" stop-opacity="0"/></radialGradient><radialGradient id="gB" cx=".9" cy=".5"><stop stop-color="#17719e"/><stop offset="1" stop-color="#0e0b1b" stop-opacity="0"/></radialGradient><radialGradient id="gC"><stop stop-color="#c4b3f0"/><stop offset="1" stop-color="#3d2a78" stop-opacity="0"/></radialGradient></defs><rect width="390" height="400" fill="#0e0b1b"/><rect width="390" height="400" fill="url(#gA)"/><rect width="390" height="400" fill="url(#gB)"/><ellipse cx="195" cy="210" rx="150" ry="140" fill="url(#gC)" opacity=".75"/>' + H + pair + floor + '<path d="M0 372h390" stroke="#46c8ff" stroke-width="2"/></svg>';
        }
        return open + '<defs><linearGradient id="yM" x2=".4" y2="1"><stop stop-color="#8f938f"/><stop offset=".5" stop-color="#5c605e"/><stop offset="1" stop-color="#2a2c2b"/></linearGradient></defs><rect width="390" height="400" fill="#1a1917"/><path d="M34 34h322v300H34z" fill="url(#yM)"/><path d="M34 34h322v300H34z" fill="none" stroke="#cda873" stroke-opacity=".5" stroke-width="2"/><path d="M70 0l40 34M200 0v34M330 0l-40 34" stroke="#f3e3c6" stroke-width="4"/><path d="M60 334L190 34h34L94 334zM262 334L356 118v70l-62 146z" fill="#fff" opacity=".07"/><g transform="translate(96 78) scale(.56)" opacity=".5">' + pairSvg(id, 44, 30, 6) + '</g><g transform="translate(34 20)">' + pair + '</g><path d="M0 344h390v56H0z" fill="#0b0a09"/><path d="M0 344h390" stroke="#cda873" stroke-opacity=".3"/></svg>';
      }
      function setHero(key, art) {
        const hero = document.getElementById('heroArt');
        if (hero.dataset.key !== key) { hero.dataset.key = key; hero.innerHTML = key ? art() : ''; }
      }
      // 文字过场：关闭过场画面时，返回文字留在对话里
      function peakMoment(art, title, text) {
        if (state.momentsOff) return text + '\n';
        showMoment(art, title, text); return '';
      }

      // 三人相处：[先靠近, 再靠近, 灯灭时她是什么]
      const SHARE_HEAT = {
        lin:   ['林澈把你们三个人的影子当作图纸，伸手，把中间的空白抹掉了。', '林澈的额头抵着你的肩，一只手却悄悄越过你，勾住了另一个人的小指。', '一扇接一扇自己打开的门'],
        shen:  ['沈微先是看着，然后屏住呼吸，像踩进一条不知深浅的溪。', '沈微忽然笑了：“原来害怕也可以分成三份。”她吻过来时，已经不抖了。', '雨季的第一场雨'],
        gu:    ['顾言解下腕表放在桌上：“这一段，不计时，也不入账。”', '顾言的唇擦过你的耳际，眼睛却望着对面，像同时签下两份合同。', '一本烧起来的账簿'],
        xu:    ['许诺把录音笔的电池取出来，一左一右，放进你们两个人的手心。', '许诺的呼吸乱了章法。她伸手把灯拧暗一格：“剩下的，不许有人看清。”', '一封没有寄出就融化的信'],
        jiang: ['江晚轻轻哼起一个音，等着，直到另外两个人的呼吸都落进她的拍子里。', '江晚闭着眼，左手是你，右手是她，十指同时按下，满屋都是和弦。', '一段不肯结束的旋律'],
        su:    ['苏棠倒了一杯酒，自己喝一口，喂你一口，最后一口留在唇上，问谁要。', '苏棠笑着往后一倒，把两个人一起拽进沙发里：“挤一点，才像过节。”', '打翻在烛火上的酒'],
        wen:   ['温以宁看看你，又看看她：“三个人，就有七种沉默。我们从最短的那种开始。”', '温以宁终于不再观察。她把脸埋进你们之间，像合上一本不想读完的书。', '一面化成水的玻璃'],
        lu:    ['陆昭把门锁了两道，转身，第一次用背对着门的姿势站着。', '陆昭一手一个，把你们揽进怀里，像守着今晚唯一值得守的东西。', '一座开满花的城墙']
      };
      function trioPeak(a, b) {
        return a.name + '是' + SHARE_HEAT[a.id][2] + '，' + b.name + '是' + SHARE_HEAT[b.id][2] + '。你站在中间，两边都在涨潮。后来谁也分不清，是谁先握住了谁：六只手，三颗心，和一盏忽然认输的灯。';
      }

      // 指令：她照做时的样子；底线对应的那一条不会出现。yield 用于三条都做到之后
      const ORDER_HEAT = {
        lin:   { look: '她抬起眼。那目光像一盏灯，被你亲手举到她脸前，她没有躲，任你把每个角落都照亮。',
          hush: '她咬住自己的指节。所有没出声的字都跑到了皮肤上，在锁骨那儿，红成一小片。', blind: '她合上眼，世界只剩你的声音。你往左走一步，她的脸就往左偏一寸，像向日葵在夜里也认得方向。', still: '她一动不动。一滴雨从发梢滑到颈窝，停在那里，她用目光求你，替她擦掉。',
          yield: '“你知道吗，”她轻声说，“一直是我替别人画门。”她把你的手拉过来，在掌心画了一扇，“这一扇，只有你有钥匙。”' },
        shen:  { look: '她看着你，数到三就想逃，数到七忘了数。瞳孔里的你一点点变大，直到装不下别的。', tell: '“像……在很高的地方。”她找着词，脸越来越烫，“怕掉下去，又有一点，想掉下去。”',
          hush: '她用手背压住唇，肩膀轻轻地颤。安静像一层薄冰，底下全是春天。', still: '她站得笔直，只有睫毛不听话。你绕到她身后，还没碰到，她的后颈已经先红了。',
          yield: '“我以为听话会让人变小。”她把额头抵在你胸前，“可是刚才，我觉得自己大得能装下一整片海。”' },
        gu:    { look: '她摘了眼镜看你。没有镜片，那道目光就没有了刀鞘，也没有了刀。', hush: '一向能言善辩的人忽然收了声。她用眼睛把整份辩词念给你听，念到一半，自己先认了罪。',
          blind: '她闭上眼，唇角还挂着笑。你的呼吸掠过她耳边时，那笑晃了一下，像烛火遇见了风。', still: '她把双手平放在桌上，像等待宣判。你迟迟不宣判，她的指尖便一根一根，泛起了白。',
          yield: '“我这辈子只签过对自己有利的合同。”她替你理好衣领，手停在那里没有收回，“这一份，我连条款都没看。”' },
        xu:    { look: '她看着你，像盯着一个快要截稿的钟。秒针每走一下，她就靠近一点，自己没有发觉。', tell: '“心跳一百二，手心出汗，消息来源可靠。”她停了停，声音低下去，“……来源是我自己。”',
          blind: '她闭上了那双从不错过任何事的眼睛。黑暗里你的脚步绕着她走，她的呼吸就跟着你，绕了一圈又一圈。', still: '她定在原地，像一张刚按下快门的照片。只有风衣的腰带，在你指间，慢慢地松开。',
          yield: '“没有人能让我停下来不逃。”她把风衣披在你肩上，自己钻了进来，“别写成新闻。写成天气就好：今夜，局部融化。”' },
        jiang: { look: '她望着你，像望着指挥抬起的那只手。整支乐队都在她眼睛里，只等你落下来。', tell: '“这里是低音。”她把你的手放在心口，又移到颈侧，“这里……是快要唱出来的地方。”',
          blind: '她闭着眼笑：“我弹琴的时候，也不看键。”她伸出手，在空气里，准确地弹到了你。', still: '她不动，可是弦在动。你指尖经过的地方，一根接一根，自己响了起来。',
          yield: '“以前别人要我，我就给。”她靠过来，眼睛很亮，“刚才不一样。刚才，是我想把自己弹给你听。”' },
        su:    { look: '她托着腮看你，目光懒洋洋地从你的眼睛走到唇，又走回来，像在挑今晚开哪一瓶。', tell: '“微醺，回甘，后劲很大。”她舔了一下唇，“我说的是你。我还没喝呢。”',
          hush: '她把笑含在嘴里，像含着一口不许咽的酒。憋到后来，眼尾都红了，漏出一声，又赶紧用你的肩膀堵住。', blind: '她闭上眼张开唇，等你喂她猜年份。你偏偏什么都没给，只给了一阵很近的呼吸。',
          yield: '“听话原来是这个味道。”她枕着你的膝，晃着空杯子，“先酸，后甜，然后整个夏天都从喉咙里烧上来。再来一瓶？”' },
        wen:   { tell: '“胸口发紧，指尖发麻，想靠近的冲动，十分里有九分。”她合上眼，“剩下那一分，刚刚也没了。”', hush: '她安静下来。不是平时那种听别人说话的安静，是雪落在水面上，自己也跟着化掉的那种。',
          blind: '她取下眼镜，又闭上眼，像关掉两盏灯。你在黑暗里碰了碰她的手腕，她的脉搏替她说了实话。', still: '她停在那里，像一个问句悬在半空。你不回答，只是靠近，她便自己弯成了感叹号。',
          yield: '“我总让别人把门打开。”她的发髻散在你手里，“从没有人问过，我自己那扇门后面有什么。现在你看见了：只是一间很久没有点灯的屋子，和一个很想被抱住的人。”' },
        lu:    { look: '她看着你，那是对手之间的看法：寸步不让。可是这一次，先垂下剑尖的人是她。', tell: '“……热。”她只肯说一个字。你等着。她别开脸，又补了一句：“从你进门就开始了。”',
          hush: '她本来话就少。可这一回的沉默是有温度的，像一把剑在炉火里，从青，慢慢烧成了红。', still: '她站成一尊像，下颌绷紧。你解开她束紧的腰带时，石头里传来了心跳。',
          yield: '“别人让我放下武器，我只会握得更紧。”她把手套放进你手里，又把手也放了进来，“你没有让我放。你只是，一直等到我想放。”' }
      };

      // 指令的后两步、你的回应，与最后停在边缘的那一刻
      const ORDER_PLAY = {
        lin: {
          lap: '她走过来，在你面前站了两秒，像在核对尺寸，然后侧身坐下，膝盖并得很紧。你把她的腿分到两边，她倒吸一口气，跨坐稳了，才敢把重量一点一点交给你。',
          undo: '她从最下面一颗开始，解一颗，看你一眼，等你点头，再解下一颗。解到心口那颗，你故意不点头。她就停在那里，手指捏着扣子，胸口起伏得越来越快。',
          beg: '“请……”她说了一个字就说不下去了。你等着。她把脸偏到一边，声音像从纸背后透出来：“请你……碰我。哪里都可以。哪里都想。”',
          teeth: '她把双手背到身后，自己握住自己，然后低下头，用牙齿去咬你的扣子。咬了三次才咬开第一颗，她抬起眼，唇边有一点湿，像做完了一道很难的题。',
          own: '“你的。”她几乎没有想。说完她怔了一下，好像才听见自己说了什么，眼眶慢慢地热了，又说了一遍，这回一个字一个字，“林澈，是你的。”',
          edge: '她点头，把下唇咬得发白。你的手每往前一寸，她就数一个数，数到后来全乱了，只剩下摇头：“还没有……我没有。”她抖得像一根绷到头的墨线，就是没有断。',
          praise: '你吻了吻她的额头，说她做得很好。她整个人松了下去，像一直就在等这几个字。', tease: '你收回手，靠回椅背，只是看着她。她跪直了身子追过来，又想起没有得到许可，硬生生停在半路。', strict: '“再来一次，看着我做。”她照做了，这一次眼睛一下也没有躲，连睫毛都在用力。',
          ask: '“可以了吗？”她的声音细得快要听不见。她没有伸手，也没有靠近，只是用一双湿透的眼睛看着你，把最后那一点，端端正正地捧在你面前。',
          allow: '“可以。”你刚说完，她就像被抽掉了承重的那根梁，整个人塌进你怀里。她喊了你的名字，喊得一点分寸都没有，好像这辈子画过的线，全在这一刻被她自己擦掉了。',
          deny: '“今晚不许。”她睁大了眼睛，过了很久，才很慢很慢地点了头。她替你把扣子重新扣好，手抖得扣错了两颗。走到门口，她又回头看了你一眼。',
          dm: '我没有。……我一直在忍，你说过不许的。可是我今天一条直线都画不出来了。', come: '她一见你就跪坐下来，把额头抵在你膝上，说话都带着颤：“我听话了。整整一夜，都听话了。”她抬起头，“现在，可以了吗？”' },
        shen: {
          lap: '她脸腾地红了，却走得很快，像怕自己反悔。坐上来以后，她不知道手该往哪里放，最后环住你的脖子，把自己藏了进去：“……这个，我喜欢。”她小声承认，“再抱紧一点。”',
          undo: '她转过身去，背对着你解。你说不行，转回来。她又慢慢转回来，手指按在领口上，解开一颗，就用手遮住一点。你没有再说话，她自己，把手放下了。',
          beg: '“我、我不会求。”她急得快哭了。你说，那就说实话。她想了很久，凑到你耳边，把实话一股脑全说了，说到最后，自己先软在了你身上。',
          teeth: '她很认真地听完，很认真地点头，然后像小猫喝水一样低下头来。牙齿碰到扣子，嗒的一声，她吓了一跳，抬头看你，见你没有笑她，才又低下去，一颗，一颗。',
          own: '“我是……”她卡住了，像站在很高的跳台上。你握住她的手。她闭上眼，往前迈了一步：“是你的。从你第一次问我可不可以的时候，就是了。”',
          edge: '“忍、忍住是什么意思？”下一秒她就懂了。她抓着你的手腕，不知道是要推开还是要留住，眼泪掉了下来，嘴里却在说：“我能忍住，我能的，你别停。”',
          praise: '“真乖。”她捂住耳朵，又从指缝里偷听，像在等你说第二遍。你说了第二遍。', tease: '你停下来，去给自己倒了杯水。她坐在原地，衣服乱着，头发乱着，委屈得要命，又一步都不敢动：“……你快点喝。”', strict: '“刚才那次不算。”她睁大眼睛，吸了吸鼻子，居然真的从头做了一遍，比刚才还要认真。',
          ask: '“我是不是，”她断断续续地问，“是不是可以……你说一下好不好？你说一下，我就……”她说不完，只好把脸贴在你手心里，来回地蹭。',
          allow: '你在她耳边说了那两个字。她像是一直等着有人推开窗，风一下子全涌了进来。她又哭又笑，手脚都不知道该放在哪里，只记得抱紧你，抱得死死的。',
          deny: '“啊？”她呆住了，嘴巴慢慢扁了下去，“……好。”她把外套裹好，坐在床沿晃了一会儿脚，忽然小声说：“那明天，你要加倍还给我。”',
          dm: '我昨晚没有睡着。我把枕头都抱变形了。我真的没有哦，我很乖的。你什么时候回来？', come: '她是跑过来的，一头撞进你怀里，撞得你退了半步。“到明天了，”她仰着脸，气都没有喘匀，“你说的加倍，还算数吗？”' },
        gu: {
          lap: '“这是椅子不够，还是你贪心？”话是这么说，她还是走了过来，把裙摆提高一寸，坐下，坐得像在主持会议。只有贴着你的那一处，一点也不会说谎。',
          undo: '她把袖扣先摘了，放在桌上，一只，又一只，摆得整整齐齐。然后是衬衫。她解得很慢，眼睛始终看着你，像在一页一页翻给你看一份从未公开的底稿。',
          beg: '她沉默了很久。这辈子只有别人求她。她摘掉眼镜，用手背遮住眼睛，那句话从牙缝里挤出来，烫得像刚铸好的硬币：“……求你。我要你。别让我再讲一次条件。”',
          teeth: '“荒唐。”她说着，已经俯下了身。她用牙齿叼住你的领带，慢慢往外抽，抽到最后一截，松开口，领带落在你胸前，上面留着一道很浅的口红印。',
          own: '“我不属于任何人。”她答得很快。你不说话，只是把手停住。过了很久，她把脸偏进阴影里：“……百分之五十一。你控股。别得意。”',
          edge: '“我最擅长的，就是控制成本。”她还有力气嘴硬。没过多久，她的指甲就陷进了扶手的皮面里，脊背弓成一道绷紧的弧，一个字都不肯说，也一个字都说不出来了。',
          praise: '你低头吻了她的指节，像在一份协议上盖印。她轻哼一声，手却没有抽回去。', tease: '你理了理袖口，说，先到这里，中场休息。她盯着你，足足盯了十秒，气得笑了出来：“你会后悔的。”她的膝盖却悄悄夹紧了。', strict: '“重做。刚才那遍敷衍。”她眯起眼睛，看了你一会儿，然后一丝不苟地，从头来过。这一次，连呼吸都没有偷工减料。',
          ask: '她撑在你身上，散下来的头发把两张脸围在里面。“批，还是不批？”她还想维持一点体面，可尾音已经完全散了架，“……快点批。”',
          allow: '“准了。”她像等这一笔款子等了一生。所有的账目同时到期，所有的门同时打开，她伏在你肩头，把你的名字念了一遍又一遍，每一遍，都像在签字。',
          deny: '“驳回？”她不敢相信地看着你。你替她把第一颗扣子扣好。她深深吸了一口气，抓起外套，走到门边，咬着牙笑了：“很好。这笔利息，我会算得你倾家荡产。”',
          dm: '开了三个会，签错两次名。我现在正式通知你：我很生气。……今晚有空吗。', come: '她进门就把你推坐下，扯掉自己的丝巾丢到一边。“延期交付，”她跨上来，一字一顿，“违约金，一分都不许少。”' },
        xu: {
          lap: '她先看了一眼门，又看了一眼你，最后还是坐了过来，背对着你，好看住门口。你环住她的腰，在她后颈吹了口气。她僵了一会儿，慢慢地，把头往后靠在了你肩上。',
          undo: '她解风衣像拆一封信，先看封口，再看有没有人动过。里面那件，她停了停：“灯。”你说灯不许关。她瞪着你，手却没有停下来，耳朵一点一点地红透了。',
          beg: '“我只提问，不求人。”你说，那就提问。她咬着牙，挤出一个问句：“你……能不能不要再折磨我了？”问完，她把自己的脸埋进了手里。',
          teeth: '她凑近你的扣子，像凑近一个不能碰的证物。用牙齿解开第二颗的时候，她含混地说了句什么。你问她说什么，她抬头：“我说，这段，掐掉不播。”',
          own: '“信源保密。”她说。你捏住她的下巴。她和你对视了很久，眼神终于松了：“……是你的。你要是敢引用，我就说是你编的。”可她的手，把你抱得很紧。',
          edge: '“别说话，别动，别让我……”她忽然抓住你的手，全身都绷住了，睫毛抖得厉害。最怕失控的人，把失控的开关交到了你手上，自己都不敢相信，“……要你说了，才算？”她声音发颤，“好。那就，你说了算。”',
          praise: '你在她耳边说，今天的表现，头版头条。她推了你一把，没有推动，也没有再推。', tease: '你忽然停下，侧耳去听门外。她也跟着屏住呼吸，听了半天，什么也没有。她反应过来，狠狠掐了你一把：“……你故意的。”', strict: '“再核实一遍。”她被自己的口头禅堵得哑口无言，磨了磨牙，老老实实地，又做了一遍。',
          ask: '她已经说不出整句的话了，只剩零碎的词，一个一个地蹦出来：“现在。快。求证。可以吗。”她把你的手拉到自己唇边，像拉着一支递到嘴边的话筒，等你先开口。',
          allow: '“可以发了。”她闭着眼睛，像终于按下了那个从来不敢按的键。所有压着的稿子一起飞了出去，满天都是白纸。她咬住你的肩膀，把最后那一声，留作了独家。',
          deny: '“压稿？！”她撑起身子，头发全乱着，难以置信地看着你，“你压我的稿？”她抓过风衣裹住自己，走了几步，又退回来，在你唇上狠狠咬了一口。',
          dm: '我写了一整天，全是废话。所有句子的主语都是你。你欠我一个截稿时间。', come: '她把门锁了三道，转过身，把表摘下来扔进抽屉。“没有截稿时间了，”她把你按在门上，“我等不了审批，我来自首。”' },
        jiang: {
          lap: '她侧坐上来，轻得像怕压坏什么。你让她坐实，她才把重量一点一点放下来，每放一点，就叹一口气，到最后，那口气成了一个很长很软的音。',
          undo: '她闭着眼睛解，像在弹一首背熟了的曲子，手指不慌不忙。最后一根系带滑下去的时候，她睁开眼，看见你的表情，忽然弹错了一拍。',
          beg: '“我求过很多人，求他们留下来听完。”她捧住你的脸，“可我从来没有这样求过。”她的声音低下去，低到只剩气，“求你，别停在这一句。”',
          teeth: '她把手指背到身后，说这样公平，它们今天太抢戏了。然后她低下头，用唇去找你的扣子，解开一颗，就在露出来的地方落一个吻，像在标注强音。',
          own: '她忽然不动了。你以为她为难，她却哭着笑了出来。“再问我一遍，”她说，“从来没有人问过我是谁的。”你又问了一遍。“你的，”她吻着你，把这两个字重复成了一整段副歌，“你的，你的，你的。”',
          edge: '她把那个音含在喉咙里，不敢放，也舍不得咽。你越慢，它就越长，长到她整个人都在跟着颤，像一根被按住了一半的弦：“……还要多少拍？你告诉我，我数。”',
          praise: '你替她把汗湿的头发拨开，说，很好听。她咬着唇，眼睛弯了起来，把你这句话，悄悄地记进了谱子里。', tease: '你在最该落下的地方，停了整整一个小节。她弓着背等，等得脚尖都绷直了：“你漏了……”她带着哭腔，“你漏了一个音。”', strict: '“从头。”她就从头来。同一段，她给了你一个完全不同的弹法，更慢，更深，像把心都垫在了下面。',
          ask: '她的手指在你背上乱弹，没有调，也没有拍子，只剩最高处那一个音，反反复复。“给我，”她几乎在唱，“把最后一个音，给我。”',
          allow: '你点了头。她等的那个音，终于落下来了，不是一个，是满满一架琴。她仰着头，把它唱得又长又亮，唱到没有气了，还在你怀里，轻轻地打着颤音。',
          deny: '你按住了她的手。乐声断在半空，她茫然地睁开眼，眼泪还挂着。“……好，”她哑着嗓子，乖乖靠回你身上，“那我把它留着，明天，弹给你听。”',
          dm: '那个音还卡在我身体里。今天不管弹什么，到了那里，手就自己停下来了。', come: '她没有开灯，径直走过来，把你的手按在自己身上。“昨晚停在这里，”她说，声音还是哑的，“我没有动过它。你来，接着弹。”' },
        su: {
          lap: '“早说嘛。”她一屁股坐上来，搂住你的脖子，还颠了两下，挑衅地看着你。你扣住她的腰，不许她再动。她“哎”了一声，忽然就老实了。',
          undo: '她解得像开场表演，肩带滑一半，停住，冲你抛个眼神，又拉回去。你说，不许耍花样。她撇撇嘴，这一回真的慢了下来，慢得连她自己都开始脸热。',
          beg: '“求你？”她哈哈大笑，笑着笑着，你什么都没做，她先急了。“行行行，求你，”她抓住你的手往自己身上带，“求求你了，祖宗，成不成？”',
          teeth: '她眼睛一下子亮了，二话不说就把两只手举过头顶。“这个我会。”她用牙齿叼开你的皮带扣，叼得又稳又准，抬起头来，唇上沾着一点水光，得意得像只偷到酒的狐狸，“我开瓶，从来不用手。”',
          own: '“老娘是自由的。”她说。你就停下来不动。她忍了半分钟，骂了一句，凑过来咬你的耳朵：“……是你的，行了吧。就这一回。”过了一会儿，“下一回也是。”',
          edge: '“不带这样的啊！”她哀嚎着倒在你肩上，手指头都蜷了起来，嘴里把你从头骂到脚，骂得又软又没有力气。可你说了忍，她就真的，咬着牙一直忍着。',
          praise: '你喂了她一口酒当奖赏。她含着酒不肯咽，非要还你一半。', tease: '你把她最想要的，举到她够不着的地方，晃了晃。她扑了个空，瞪着你，胸口一起一伏：“你等着，你给我等着。”', strict: '“不够好，重来。”她难得没有顶嘴，舔了舔唇，重新做了一遍，做完用眼角瞟你：“这回，够味儿了吧？”',
          ask: '她整个人都红透了，从耳朵一直红到胸口，像刚从酒缸里捞出来。“开了吧，”她仰面躺着，拿手背挡住眼睛，连骂人的力气都没有了，“再不开……瓶子要炸了。”',
          allow: '你说，开。她就真的炸了，酒沫、笑声、骂你的话，一起喷涌出来，浇得两个人浑身湿透。她瘫在你身上，半天才缓过一口气：“……值了。这一瓶，醒得真值。”',
          deny: '“啥？”她腾地坐起来，瞪着你，抓起枕头就砸。砸完了，自己倒回床上，盯着天花板笑出了声：“行，你有种。老娘还从来没有被人这么晾过。”',
          dm: '我今天喝了三杯冰水，一点用都没有。你最好祈祷我别在走廊里碰见你。', come: '“逮着你了。”她拽着你的衣领就往里拖，脚跟一带，把门踹上了，“晾了我一夜是吧？来，一杯一杯，都给我补上。”' },
        wen: {
          lap: '她考虑了一下，像在考虑一个不太合规的请求。然后她走过来，拢好裙摆，坐下，把手搭在你肩上，和你平视。“这个角度，”她轻声说，“我看不到自己的表情。你看得到，是吗？”',
          undo: '她从手腕的那颗扣子开始，然后是领口。每解一颗，她就说一句真话。“我今天一直在等你。”“我换过两次衣服。”解到最后一颗，她停了停，“……我没有穿里面那件。”',
          beg: '“我教过很多人，如何表达需要。”她垂下眼，呼吸已经不稳了，“原来轮到自己，是这么难的一件事。”她握住你的手，贴在自己发烫的脸上，把那句话说得完完整整：“我需要你。求你，不要再让我分析下去了。”',
          teeth: '她把眼镜递给你保管，说不想弄脏。她俯身的样子很优雅，用唇齿一颗一颗地解，解到中间，她停下来，靠着你的胸口听了一会儿：“你也不太冷静，”她微笑着说，“很好。”',
          own: '“归属感，是一种……”她刚开了个头，自己笑着摇了摇头。“不用术语了，”她说，看着你的眼睛，“是你的。写这个结论，我没有任何依据。”',
          edge: '她试图用呼吸来控制，吸气四秒，停四秒。第三轮就乱了。她睁开眼，惊讶地看着你，像第一次见到自己的身体：“它不听我的了，”她喃喃地说，“它在等你。”',
          praise: '你说，谢谢你告诉我。她怔了一会儿，低头笑了：“这句话，原来听起来是这种感觉。”', tease: '你坐回对面，十指交叠，学她平时的样子：“你现在，感觉怎么样？”她被自己的问题问住了，脸颊慢慢地烧起来：“……感觉，你很坏。”', strict: '“不要表演，再来一次。”她安静了几秒，把那层得体的壳脱掉，重新做了一遍。这一次，没有一个动作是好看的，每一个都是真的。',
          ask: '她伏在你怀里，长发散了你一身，所有的句子都说到一半。“我想……”“你能不能……”最后，她放弃了语言，只是抬起头，把答案明明白白地写在了眼睛里，等你来读。',
          allow: '“不用再忍了。”她听懂了，眼泪和笑一起涌了上来。那个永远坐在旁边记录的人，扔下笔，头也不回地跑了进来，跑进自己的身体里，跑得头发都散了。她喊出声的时候，一点也不像她，又从来没有这样像她。',
          deny: '她闭上眼睛，过了一会儿，轻轻笑出了声，笑里全是颤音。“延迟满足，”她说，“我给别人布置过这个作业。”她替你把衣领理好，手指在上面停了很久，“……我现在知道，他们为什么恨我了。”',
          dm: '我把今天的来访都改期了。理由写的是身体不适。这不算说谎。', come: '她没有寒暄，关上门，背靠着门板看着你，胸口还在起伏。“作业写完了，”她说着，自己取下了发簪，“老师，来检查吧。”' },
        lu: {
          lap: '“我很重。”她说。你说，过来。她绷着脸走过来，扶着椅背，慢慢坐下，浑身的肌肉都是硬的。你的手掌抚上她的后腰，她抖了一下，那身硬邦邦的铠甲，一片接一片，哗啦啦地全掉在了地上。',
          undo: '她解得像在拆一把枪，每个零件都摆得整整齐齐。直到最后，手里没有东西可拆了，她才意识到自己站在你面前，什么防备都没有。她没有遮，只是把下巴抬高了一点。',
          beg: '她单膝跪着，背挺得笔直，嘴唇动了几次都没有出声。你俯身去听。“……请求支援。”她说完，自己闭上了眼睛，从脖子一直红到锁骨。',
          teeth: '她把双手反扣在背后，像被自己铐住了，然后倾身过来。她的牙齿很稳，气息却烫得不像话，喷在你皮肤上，一颗扣子，一阵热浪。解完，她抬起头：“任务完成。请……继续下令。”',
          own: '“我不听命于任何人。”她看着你，过了很久，抓起你的手，按在自己喉咙上，那是她全身上下最不设防的地方，“……除了你。”',
          edge: '她能憋气四分钟，能举剑一小时不抖。可是现在，她额角的青筋都浮了起来，汗顺着脊沟往下淌，牙关咬得咯咯响：“报告……”她喘着，“还能……坚持。”',
          praise: '你说，稍息。她愣了一秒，嘴角很快地弯了一下，把额头轻轻地磕在了你肩上。', tease: '你绕着她走，手指始终离她一寸远。她目视前方，呼吸却跟着你转，你走到哪里，哪里的皮肤就起了一层细细的战栗。', strict: '“动作不标准，重来。”她的眼睛亮了，那是棋逢对手的亮。她重做了一遍，标准得无可挑剔，做完，挑衅似的看着你。',
          ask: '“请求……”她的声音碎得拼不起来，额头死死抵着你的锁骨，两只手抓着你，指节都发了白，“请求……撤防。”',
          allow: '“批准。”她守了三十四年的城门，轰的一声，从里面打开了。千军万马奔涌而过，她抱着你，喉咙里滚出一声又低又长的吼，然后整座城都安静下来，只剩雪，慢慢地落。',
          deny: '“是。”她几乎是咬碎了牙，才把这个字说出来。她站起身，系扣子的手稳得可怕，敬了个礼，转身出门。三秒后，走廊里传来一声闷响：她一拳砸在了墙上。',
          dm: '晨跑二十公里。冷水澡三次。无效。请指示。', come: '她推门进来，反锁，把钥匙、手套、佩剑，一样一样放在你脚边，然后跪了下来，仰头看你，眼睛里全是火：“命令执行完毕。现在，请你，收回成命。”' }
      };

      function trioSvg(a, b, round) {
        const g = [132, 104, 76], from = g[Math.max(0, round - 1)], to = g[round], tilt = [0, 3, 7][round];
        const side = (x, scale, body) => '<g transform="translate(' + x + ' 124) scale(' + scale + ') rotate(' + tilt + ')"><path d="' + PROFILE + '"/>' + body + '</g>';
        return '<g fill="#0c0a09"><g class="lean" style="--from:' + -(from - to) + 'px">' + side(195 - to, '.92', HAIR[a]) + '</g><g class="lean" style="--from:' + (from - to) + 'px">' + side(195 + to, '-.92 .92', HAIR[b]) + '</g>' +
          '<path d="M195 74c-26 0-34 20-31 42 2 18 9 30 18 36v14c-4 12-56 14-62 56l-8 160h166l-8-160c-6-42-58-44-62-56v-14c9-6 16-18 18-36 3-22-5-42-31-42z"/>' +
          (round === 2 ? '<g fill="none" stroke="#0c0a09" stroke-width="20" stroke-linecap="round"><path d="M96 214c24-16 48-22 74-20M294 214c-24-16-48-22-74-20"/></g><path d="M98 205c22-14 46-20 70-19M292 205c-22-14-46-20-70-19" fill="none" stroke="#cda873" stroke-opacity=".5" stroke-width="1.200"/>' : '') + '</g>';
      }
      function artTrio(a, b, round) { return SVG_OPEN + '300' + SVG_FIT + windowSvg('lit') + trioSvg(a, b, round) + '</svg>'; }
      // 交换独处：你在门外，毛玻璃后两个影子慢慢靠近
      function artGlass(a, b, ear) {
        const [from, to, tilt] = [[104, 96, 0], [96, 76, 2], [76, 52, 4], [52, 30, 7], [30, 30, 7]][ear || 0], dark = ear === 4;
        return SVG_OPEN + '300' + SVG_FIT + '<defs><filter id="frost" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5"/></filter><radialGradient id="gGlow"><stop offset="0" stop-color="#e2b77a"/><stop offset="1" stop-color="#5c3f27"/></radialGradient><clipPath id="gPane"><path d="M100 0h190v244H100z"/></clipPath></defs><rect width="390" height="300" fill="#100d0b"/><path d="M100 0h190v244H100z" fill="url(#gGlow)"/><g clip-path="url(#gPane)"><g filter="url(#frost)">' + pairSvg(a, from, to, tilt, b) + '</g></g>' + (dark ? '<path d="M100 0h190v244H100z" fill="#14100d"><animate attributeName="opacity" from="0" to=".9" dur="1.6s" fill="freeze"/></path>' : '') +
          '<path d="M86 0h14v300H86zM290 0h14v300h-14zM100 244h190v56H100zM192 0h6v244h-6zM100 118h190v5H100z" fill="#1c1410"/><circle cx="278" cy="176" r="5" fill="#cda873"/></svg>';
      }
      function artTrioOut(a, b) { return artLampOut(a, '<g transform="translate(0 40)">' + trioSvg(a, b, 2) + '</g>'); }

      // 指令：一人的侧影，加一件说明动作的东西
      function artOrder(id, cmd) {
        const near = { look: 1, undo: 1, lap: 2, teeth: 3, edge: 3 }[cmd];
        if (near) return artPair(id, near);
        if (cmd === 'beg' || cmd === 'own') cmd = 'tell';
        const thing = {
          tell: '<g fill="none" stroke="#f0d9ae" stroke-width="2" stroke-linecap="round"><path class="say" d="M42 10c8 5 8 13 2 19"/><path class="say" d="M56 2c14 10 14 26 2 36"/><path class="say" d="M71-6c20 16 20 36 3 52"/></g>',
          hush: '<g class="feather" transform="translate(62 18) rotate(24)"><path d="M0-34C13-24 14 2 2 24L0 30-2 24C-14 2-13-24 0-34Z" fill="#ead9bb"/><path d="M0-28V44" stroke="#8a6238" stroke-width="1.400" stroke-linecap="round"/><path d="M0-8l9-9M0 4l9-9M0 14l7-7M0-4l-9-9M0 8l-8-8" stroke="#8a6238" stroke-opacity=".55" fill="none"/></g>',
          blind: '<path d="M30-13L-36-10v13l66-3z" fill="#b9605a"/><path class="sway" d="M-34-5c-22 4-26 22-42 26M-34-1c-16 10-14 30-30 44" fill="none" stroke="#b9605a" stroke-width="6" stroke-linecap="round"/>',
          still: '<g class="moth" transform="translate(30 62)" fill="#e6c48f"><path d="M0 8C-6-12-30-18-28-2c1 10 16 12 28 10z"/><path d="M0 8C6-12 30-18 28-2 27 8 12 10 0 8z"/><path d="M0 8c-6 4-16 14-8 18 6 2 8-10 8-18zM0 8c6 4 16 14 8 18-6 2-8-10-8-18z"/><path d="M-1.500-2h3v22h-3z" fill="#5c3f27"/></g>'
        }[cmd];
        return SVG_OPEN + '300' + SVG_FIT + windowSvg('lit') + '<g transform="translate(188 122)"><g fill="#0c0a09"><path d="' + PROFILE + '"/>' + HAIR[id] + '</g>' + thing + '</g></svg>';
      }
      // 三条都做到：一根红线，从她手里绕到你手里
      function artThread(id) {
        return SVG_OPEN + '400' + SVG_FIT + windowSvg('lit') + '<g transform="translate(0 40)">' + pairSvg(id, 96, 46, 4) + '<path class="thread" pathLength="1" d="M112 262c10-40 34-50 60-34s8 48-10 38-4-46 34-42 44 34 24 44-34-20-8-38 60-2 68 34" fill="none" stroke="#c96a62" stroke-width="3" stroke-linecap="round"/></g></svg>';
      }

      // 门外：门缝下的光里，多了一双脚的影子
      function artDoor() {
        return SVG_OPEN + '300' + SVG_FIT + '<defs><linearGradient id="dLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e2b77a" stop-opacity=".75"/><stop offset="1" stop-color="#e2b77a" stop-opacity="0"/></linearGradient></defs><rect width="390" height="300" fill="#0f0d0b"/><path d="M118 0h154v196H118z" fill="#1c1613"/><path d="M134 14h54v70h-54zM202 14h54v70h-54zM134 100h54v80h-54zM202 100h54v80h-54z" fill="#15110e"/><g class="knob"><circle cx="258" cy="96" r="5" fill="#cda873"/><path d="M258 96h-16" stroke="#cda873" stroke-width="4" stroke-linecap="round"/></g>' +
          '<path d="M118 196h154v5H118z" fill="#f0c987"/><path d="M118 201h154l70 99H48z" fill="url(#dLight)"/><g class="feet" fill="#0f0d0b"><path d="M170 195h18v7h-18zM202 195h18v7h-18z"/><path d="M170 201h18l-6 99h-40zM202 201h18l28 99h-40z" opacity=".8"/></g></svg>';
      }


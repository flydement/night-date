      // ===== 第一晚的开场：停电 → 认出她 → 靠近 → 有人来了 → 来电，她约你 =====
      const OPENING = {
        lin: { scent: '铅笔屑，和新图纸的味道', zone: 'basement', by: 'shen',
          near: '是林澈。她的呼吸落在你锁骨上，很浅，很快。“……我在数步子，”她小声说，“数错了一步。”她还抓着你的衣襟，“你要是不方便，就推开我。”',
          pull: '你收紧手臂。她轻轻“啊”了一声，随即安静下来，像终于被放进了合适的框里。她仰起脸，嘴唇擦过你的下颌，谁都没有说那是不是故意的。',
          ask: '她没有回答，只是点了点头。想起你看不见，她踮起脚，用唇碰了碰你的唇角。',
          tense: '林澈的手指一下子掐进你的手臂。',
          still: '“我刚才，”林澈松了一大口气，额头抵在你肩上，“一直在数你的心跳。数乱了。”', hide: '林澈咬着你的衣领，才没有出声。光走了，她也没有松口。', keep: '林澈慌得低下头去，却在黑暗里，把你的手按得更紧。',
          lure: '她经过你身边，往你手心里塞了一张折得很小的图纸。上面只画了一个房间：地下室。“……那里隔音很好，”她没有看你，“我量过。”',
          wait: '地下室只亮着一盏灯。林澈站在墙边，手掌贴着石壁，像在安抚它。“我试过了，”她说，“在这里喊，上面一点也听不见。”说完她自己先愣住了，脸一直红到脖子。',
          start: '你走到她面前，她没有退，背靠上了墙。“我平时，都是听别人安排的。”她抬起头，“这一次……我想听你的。可以从刚才停下的地方开始吗？”' },
        shen: { scent: '热茶，和一只发抖的手', zone: 'room_shen', by: 'gu',
          near: '是沈微。她抖得很厉害，却把你抓得更紧。“我怕黑。”她说完停了停，声音更小了，“……也不全是因为黑。”',
          pull: '你把她整个圈进外套里。她的心跳隔着两层布料撞过来，过了很久才慢下去，又忽然快了：你的手，停在她腰上。',
          ask: '“可以什么？”她问得很认真。你没有说。她自己想明白了，闭上眼睛，仰起了脸。',
          tense: '沈微屏住了呼吸，睫毛扫在你颈侧。',
          still: '沈微过了很久才敢喘气，小声说：“好像……做了坏事一样。”听起来，她并不讨厌。', hide: '沈微的腿软了，全靠你托着。她把滚烫的额头贴在你颈侧，忘了要害怕。', keep: '沈微捂住脸，从指缝里漏出一句：“完了。”过了一会儿，又说，“……可是你没有放手。”',
          lure: '她蹲下去收拾碎掉的杯子，收到你脚边，用只有你听得见的声音说：“我的房间在走廊尽头。门……我不锁。”',
          wait: '门果然没有锁。沈微坐在床沿，两只手压在膝盖下面，见你进来，猛地站起，又不知道该往哪里站。“我以为你不会来，”她说，“我连怎么安慰自己都想好了。”',
          start: '她把灯调暗了一半，想了想，又调回来一点。“我没有经验，”她认真地告诉你，“但是刚才那样……我还想要。你慢一点，不行的时候，我会说。”' },
        gu: { scent: '冷香水，和一声很轻的笑', zone: 'room_gu', by: 'xu',
          near: '是顾言。“别紧张，”她的唇就在你耳边，“我只是想知道，手里握着我秘密的人，抱起来是什么感觉。”她没有要走的意思。',
          pull: '你扣住她的腰。她呼吸一滞，随即慢慢靠了上来，曲起的指节沿着你的领口往下，一格，一格。“胆子不小，”她说，“继续。”',
          ask: '“你手里有我的把柄，居然先来问我。”她安静了一会儿，自己把最后那点距离补上了，“……可以。这一次，不算你欠我。”',
          tense: '顾言没有动，反而在你怀里无声地笑了一下。',
          still: '“配合得不错。”顾言替你理平被她揉皱的衣领，“看来你很会守秘密。”', hide: '顾言故意动了一下。你倒吸一口气，她用拇指按住你的唇：“嘘。”', keep: '“有意思。”顾言望着那个方向，“现在，我们三个人都有把柄了。”',
          lure: '她端起酒杯，朝你遥遥一敬，唇形动了动，没有声音。你看懂了：“我房间。十分钟。”',
          wait: '顾言靠在窗边，高跟鞋已经脱了，眼镜还戴着。“九分四十秒。”她看了看表，“守时的人，我可以多给一点时间。”她抬手，把窗帘拉上了。',
          start: '“先说清楚，”她把你按进扶手椅，自己在扶手上坐下，“今晚不谈那笔旧账。”她摘下眼镜，放进你手里，“谈这个。”' },
        xu: { scent: '雨水，和一件湿透的风衣', zone: 'room_xu', by: 'gu',
          near: '是许诺。她的手先一步捂住了你的嘴。“别出声。”她贴着你听了一会儿四周，忽然察觉两个人贴得有多近，手却没有放下来。',
          pull: '你揽住她湿冷的风衣。她本能地去摸门的方向，摸到一半停了，指尖落回你胸口，揪住一颗扣子：“……一分钟。”',
          ask: '你隔着她的掌心，含混地问了一句。她感觉到你的唇在动，整只手都麻了。她慢慢把手移开，没有说话，换成了自己的唇。',
          tense: '许诺浑身绷紧，却没有松开你。',
          still: '许诺盯着那点光走远，才发现自己一直攥着你的手。她没有马上放开。', hide: '许诺贴着你，一动不敢动。光走远以后，她还是没有动。', keep: '“这下好了。”许诺咬牙切齿，“我查了别人一辈子，第一晚就被人查了。”可她没有把你推开。',
          lure: '她从你身边走过，顺走了你的一颗扣子。半分钟后，你手机亮了：“想拿回去，来我房间。走后面的楼梯。”',
          wait: '房间里没有开灯。许诺站在门后，等你进来才把门推上。她摊开手，掌心里躺着你的那颗扣子。“查过了，没有窃听，没有人跟着你。”她停了一下，“所以，我没有借口了。”',
          start: '她把扣子放进你胸前的口袋，手没有拿出来，隔着一层布，按在你心跳的地方。“一分钟早就过了，”她说，“刚才那个，算你欠我的。现在还。”' }
      };
      const OPENING_SEEN = { shen: '我真的什么都没看见。……就看见一点点。', gu: '停电的时候，手电照得挺清楚。放心，我的保密费一向公道。', xu: '我没有拍照，不代表我没记住。改天聊聊。' };
      let openingOn = false, openingTimer = null;
      function stopFuse() { if (openingTimer) { clearInterval(openingTimer); openingTimer = null; } }
      function openingStep(art, title, text, opts) { stopFuse(); showMoment(art, title, text, null, true); momentOptions(opts); }
      function startOpening() {
        if (state.opening !== 0 || state.night !== 1 || state.phase !== 'night' || busy()) return;
        openingOn = true;
        openingStep(artLampOut('lin', '<g></g>'), '停电了', (state.loop ? '又是雨夜，又是这扇门。灯灭之前的那一秒，你忽然知道，它要灭了。\n' : '你进门还不到一刻钟，') + '整座老宅忽然一片漆黑。有人惊呼，有酒杯落地。\n黑暗里，一个人撞进你怀里，没有道歉，也没有退开。你看不见她的脸，只闻得到她。',
          [...Object.keys(OPENING).map(id => [OPENING[id].scent, recalls(id) ? '你认得这个味道' : '', () => openingNear(id)]), ['跳过开场', '', skipOpening]]);
      }
      function skipOpening() { stopFuse(); openingOn = false; state.opening = 1; state.arrival = null; closeSheet('moment'); saveState(); renderUI(); }
      function deferArrival() {
        const id = state.arrival;
        stopFuse(); openingOn = false; state.opening = 1;
        if (id) state.arrivalDeferred = id;
        state.arrival = null;
        closeSheet('moment'); saveState(); renderUI();
        showToast('已记下。下一晚，她还会来找你。', 'info');
      }
      function skipArrival() {
        stopFuse(); openingOn = false; state.opening = 1; state.arrival = null; state.arrivalDeferred = null;
        closeSheet('moment'); saveState(); renderUI();
      }
      function openingNear(id) {
        openingStep(artPair(id, 1), getChar(id).name, recalls(id) ? ECHO[id].dark : OPENING[id].near, [...(recalls(id) ? [['先叫出她的名字', '她等这一声很久了', () => openingClose(id, 'name')]] : []), ['把她揽近一点', '她等着你', () => openingClose(id, 'pull')], ['低头问她：“可以吗？”', '由她决定', () => openingClose(id, 'ask')]]);
      }
      function openingClose(id, how) {
        const c = getChar(id);
        if (how === 'name') { gainDep(c, 7); gainTrust(c, 7); } else if (how === 'pull') { gainDep(c, 5); gainTrust(c, 2); } else { gainTrust(c, 6); gainDep(c, 2); }
        playTone('beat'); vibrate([20, 60, 20]);
        openingStep(artPair(id, 2), c.name, how === 'name' ? ECHO[id].name : OPENING[id][how], [['继续', '', () => openingScare(id)]]);
      }
      function openingScare(id) {
        const by = getChar(OPENING[id].by);
        playTone('step'); vibrate([30, 90, 30]);
        openingStep(artDoor(), '有人来了', '走廊尽头亮起一点手电的光，越来越近，停在几步之外。\n“……谁在那儿？”是' + by.name + '。' + OPENING[id].tense,
          [['一动不动', '最安全', () => openingEnd(id, 'still')], ['拉她躲进窗帘后面', '贴得更近', () => openingEnd(id, 'hide')], ['不松手', '会被看见', () => openingEnd(id, 'keep')]]);
        if (state.calmMode) return;
        const bar = document.createElement('div'), fill = document.createElement('i');
        bar.className = 'fuse'; bar.appendChild(fill); document.getElementById('momentChoices').prepend(bar);
        let left = SCARE_SECONDS;
        openingTimer = setInterval(() => {
          if (disguised() || document.hidden) return;
          left -= 0.1; fill.style.transform = 'scaleX(' + Math.max(0, left / SCARE_SECONDS) + ')';
          if (left <= 0) openingEnd(id, 'late');
        }, 100);
      }
      function openingEnd(id, how) {
        const c = getChar(id), L = OPENING[id], by = getChar(L.by);
        c.alert = Math.min(c.alert, 40);
        if (how === 'still') gainTrust(c, 6);
        if (how === 'hide') { gainDep(c, 8); gainTrust(c, 3); }
        if (how === 'late') gainTrust(c, 2);
        if (how === 'keep') {
          gainDep(c, 12); by.alert = clamp100(by.alert + 6); bumpRumor(6, '有人目击');
          addRecord('witness', by.id, id, by.name + '在停电时撞见了你与' + c.name + '。');
          addRecord('leverage', by.id, id, by.name + '因目击掌握了' + c.name + '的把柄。');
          pushIncomingDm(by.id, OPENING_SEEN[by.id]);
        }
        const text = {
          still: '光从你们脚边扫过去，停了一秒，移开了。\n' + L.still,
          hide: '窗帘后面只容得下一个人。你们两个挤在里面，从膝盖到胸口，没有一处不贴着。光从布料另一侧慢慢滑过去。\n' + L.hide,
          keep: '光照了过来，正好落在你扣着她腰的手上。\n' + by.name + '看了两秒，把手电关了。“……我什么都没看见。”谁都听得出，她看见了。\n' + L.keep,
          late: '你还没有想好，她先松开手，退了一步。光扫过来的时候，照见的只是两个恰好站在一起的人。'
        }[how];
        keepsake(id, 'meet', ['pair', how === 'hide' ? 3 : 2], OPENING[id].near + '\n\n' + text);
        openingStep(artPair(id, how === 'hide' ? 3 : 2), { still: '没有被发现', hide: '窗帘后面', keep: '被看见了', late: '光扫过来了' }[how], text, [['继续', '', () => openingLure(id)]]);
      }
      function openingLure(id) {
        const c = getChar(id);
        inviteFirst(id, '灯亮了', '客厅里的人都眯起眼睛，互相笑着说没事。' + c.name + '已经站到了三步之外，像什么也没有发生过。\n' + OPENING[id].lure, '停电的时候，她撞进了你怀里。', '停电的那几分钟，' + c.name + '在你怀里。她约你去' + ROOMS[OPENING[id].zone].name + '。');
      }
      // 初遇的收尾：她约你去一个地方，去不去由你
      function inviteFirst(id, title, text, note, log) {
        const c = getChar(id), zone = firstMeet(id).zone;
        stopFuse(); openingOn = false; state.opening = 1; state.arrival = null; advanceMinutes(15);
        state.characters.filter(o => o.id !== id && o.zone === zone && !o.restrained && !o.following).forEach(o => { o.zone = 'living'; });
        c.zone = zone; c.tipZone = null; state.dmThreads[id].unread = 0;
        state.invite = { id, zone, knock: false, done: false, first: true }; state.lastInvite = id;
        addMemory(id, note); addLog(log, 'info');
        saveState(); renderUI();
        openingStep(artPair(id, 1), title, text, [['去找她', '5 分钟', () => { closeSheet('moment'); movePlayerTo(zone); }], ['先等一等', '她会等到今晚结束', () => closeSheet('moment')]]);
      }

      // ===== 后四位的登场：每人一段初遇。选项依次为：文字、提示、结果、信任、依赖 =====
      const ARRIVAL = {
        jiang: { title: '雨里来的琴师', zone: 'music', note: '那晚她淋着雨来，你替她暖过手。',
          open: '大门被推开的时候，风把雨一起卷了进来。江晚站在门厅里，从头发到裙摆全在滴水，怀里的琴谱却是干的：她脱下外套裹着它，自己淋了一路。\n“我可以马上开始弹，”她嘴唇冻得发白，“给我一分钟就好。”',
          first: [['拿毛巾，替她擦头发', '+信任', '她站着不动，让你一缕一缕地擦。水顺着她的脖子往下淌，流进你看不见的地方。她闭上眼，很轻地说：“平时，都是我替别人做这些。”', 6, 2],
            ['脱下外套，把她裹进来', '+依赖', '外套不够大，要裹住她，就只能连你自己一起。湿透的裙子贴上来，先是冰的，然后一点一点，变成了她的温度。她没有说谢谢，只是把手臂也伸了进来。', 2, 6],
            ['握住她的手，先替她暖着', '+信任 +依赖', '十根手指冷得像琴键。你把它们拢到唇边呵气，呵到第三口，她的指尖动了动，碰了碰你的嘴唇，像在试一个没听过的音。', 4, 4]],
          turn: '后来她坐到琴前，弹了两个小节就停了。“不行，还没有暖过来。”她抬头看你，睫毛上还有水，“……你能不能，再帮我暖一会儿？”',
          second: [['把她的手贴在自己颈侧', '+信任', '她的掌心贴住你的脉搏，先是一颤，然后不肯走了。“好快，”她说，“这是今晚我听到的，最好听的节奏。”', 6, 2],
            ['让她把手伸进你的衬衫里', '+依赖', '她犹豫了一下，还是伸了进来。你被冰得倒吸一口气，她慌忙要缩回去，你按住了她。慢慢地，那双手开始自己往上走，一个音，一个音，走得很稳。', 2, 7]],
          lure: '她终于弹完了整首曲子，客厅里的人都在鼓掌。她没有看他们，收琴谱的时候，把最后一页留在了你手边。上面没有音符，只有一行小字：“琴房。门可以从里面锁。”',
          wait: '琴房里没有开灯，雨声替她打着拍子。江晚换了一条干的裙子，头发还是湿的，披在一边肩上。“我刚才弹错了七个地方，”她说，“都是在想你的时候。”',
          start: '她拉过你的手，放在自己心口。“已经不冷了。”她说着，又往你这边靠了靠，“可是我还想要你帮我暖着。行吗？”' },
        su: { title: '没有酒标的酒', zone: 'basement', note: '天台那晚，你们赌过三句话。',
          open: '天台的雨刚小下去。苏棠坐在矮墙上，脚边两瓶没有酒标的红酒，看见你就招手：“来得正好，缺个对手。”\n“我说三句话，一句是假的。猜对了，我脱一样东西；猜错了，你喝。”她竖起三根手指，“我从不挑食。我怕打雷。我第一眼就看上你了。”',
          first: [['“你从不挑食，这句是假的。”', '猜第一句', '“错。”她摇摇手指，“好的坏的，我都得先尝一口。”她自己含了一口酒，托起你的下巴喂了过来，“罚你喝我的。”', 2, 6],
            ['“你不怕打雷。”', '猜第二句', '“啧。”她踢掉一只高跟鞋，鞋子骨碌碌滚到你脚边，“对了。我啊，什么都不怕。”她把光着的那只脚，搭在了你的鞋面上。', 5, 4],
            ['“你没有一眼就看上我。”', '猜第三句', '“错啦。”她把酒瓶递到你唇边，看着你喝下去，又用拇指抹掉你嘴角那一滴，放进自己嘴里，“偏偏那句最真。”', 4, 4]],
          turn: '轮到你出题。她听完你的三句话，想都没想就猜错了，错得理直气壮。“愿赌服输，”她摊开手，“不过酒只剩半瓶了。你说，罚什么？”',
          second: [['“罚你抱我一会儿。”', '+信任', '她倒真的抱过来了，软的，热的，带着酒香。抱了很久，她才闷闷地嘀咕：“……这算罚吗？你也太不会做生意了。”', 6, 2],
            ['“罚你，再脱一样。”', '+依赖', '她挑了挑眉，反手摘下一只耳环，放进你掌心。“急什么，”她合上你的手指，“一样一样来。这一只你先押着，另一只，得换个地方拿。”', 2, 7]],
          lure: '雨又大了起来。她拎起剩下的半瓶酒跳下矮墙，走到楼梯口又回头：“楼下酒窖里，有一瓶我藏了十年，谁都没给喝过。”她冲你晃了晃钥匙，“地下室。来晚了，我可就一个人开了。”',
          wait: '酒窖只亮了一盏灯。苏棠靠在酒架上，外套不知道丢到哪里去了，那瓶酒还好好地封着。“没舍得先开，”她说，“这种东西，得两个人看着它醒。”',
          start: '她把酒放到一边，勾住你的衣领，把你拉到酒架之间。“醒酒要半个小时。”她额头抵着你的，眼睛亮得像刚点着，“这半个小时，你打算拿我怎么办？”' },
        wen: { title: '她先写下了答案', zone: 'room_wen', note: '第一次见面，她就写下了对你的预测。',
          open: '书房里，温以宁合上笔记本，把一张折好的纸推到桌子中央。“我们刚认识，”她说，“所以我提前写了一个预测，关于你接下来会做什么。”她双手交叠，神情很平静，“你可以随意。一会儿，我们再打开它。”',
          first: [['绕过桌子，坐到她身边', '+依赖', '她的目光一直跟着你，跟到身侧，近得能看清她眼尾很淡的一道细纹。“比我预计的早了四分钟，”她说。她没有挪开椅子。', 2, 6],
            ['什么也不做，看她怎么办', '+信任', '一分钟，两分钟。先动的是她。她抬手，把一缕并没有散下来的头发别到耳后，然后意识到自己做了什么，轻轻地“啊”了一声。', 6, 3],
            ['伸手去拿那张纸', '+信任 +依赖', '她按住了纸，也就按住了你的手。“还不到时候。”她说。她的手心是热的，和她的声音一点也不一样。', 4, 4]],
          turn: '“可以打开了。”她终于说。纸上只有一行字，笔迹工整：“这个人，会先等我允许。”\n她看着你读完，摘下眼镜，放在纸上：“现在，我允许了。”',
          second: [['吻她', '+依赖', '她回应得很慢，很认真，像在读一段不想跳过的文字。分开的时候，她的唇还停在很近的地方：“……这一条，我没有写。”', 3, 7],
            ['吻她的手背，然后停下', '+信任', '她低头看着那一处，很久没有说话。“你在让我自己走过来，”她说，“真是……很高明。”她的耳后慢慢地红了。', 7, 3]],
          lure: '她重新戴上眼镜，把那张纸撕成两半，一半收进自己的口袋，一半放进你的。走到门口，她才回过头：“静思茶室，是我的房间。我晚上通常不见人。”停了停，“今晚例外。”',
          wait: '茶是温的，茶杯却只有一只。温以宁跪坐在矮桌旁，发簪已经取了下来，搁在手边。“我想过要不要准备两只，”她说，“后来觉得，那样太像会客了。”',
          start: '她把那半张纸拿出来，背面多了一行新写的字。她没有给你看，只是把它压在茶杯底下，然后倾身过来：“这一次的预测，我们不打开。做就是了。”' },
        lu: { title: '搜身', zone: 'room_lu', note: '她上任的第一晚，先搜了你的身。',
          open: '新来的安保顾问把你拦在了走廊口。陆昭戴着黑手套，看人的眼神像在量一把剑的长短。\n“屋主的规定，从今晚起，每个人都要查。”她朝墙边抬了抬下巴，“手举起来。不愿意，可以说。”',
          first: [['把手举起来', '+信任', '她的手从肩头开始，沿着手臂、肋侧、腰，一路往下，专业，利落，没有多停一秒。只是查到腰后的时候，她停了两秒。“……干净。”她说，声音比刚才低。', 6, 3],
            ['“我自己来。”解开外套给她看', '+依赖', '你一颗一颗地解，解得很慢。她没有催，也没有移开眼睛。解到最后一颗，她才发觉自己忘了眨眼。“可以了。”她清了清嗓子，“……很配合。”', 2, 7],
            ['“那谁来查你？”', '+信任 +依赖', '她显然没有被人这样问过。她看了你几秒，把手套一只一只摘下来，塞进你手里，然后转过身，自己把双手撑在了墙上。“查。”她说。', 5, 5]],
          turn: '查完了，她却没有让开路。走廊很窄，她的手臂撑在你身侧，近得能闻到皮革和雨的气味。“还有一个问题，”她说，“你看见我的时候，心跳快了。为什么？”',
          second: [['拉过她的手，按在自己心口', '+依赖', '她的掌心很硬，有常年握剑磨出的茧。她感觉着那里的起伏，脸上没有表情，手指却一点一点收紧了。“……收到。”她说。', 3, 7],
            ['“你的，为什么也快了？”', '+信任', '她怔住，低头看了看自己，像是刚刚接到一份出乎意料的报告。“没有的事。”她说。可她没有后退，你也没有。', 7, 3]],
          lure: '楼梯上传来说话声。她退开一步，转眼又是那副滴水不漏的样子，只在擦肩而过时，往你手里塞了一把钥匙。“我的值房，”她看着别处，“门锁是全楼最好的。我亲自换的。”',
          wait: '值房里只有一张窄床、一盏灯、一排钥匙。陆昭脱了制服外套，正在擦手，看见你，把毛巾叠得整整齐齐，放下。“你来了。”她说，“我给了你钥匙，却没有算过，你不来的话，我该怎么办。”',
          start: '她当着你的面锁上门，把钥匙放回你手里。“门，我来锁，”她说，“钥匙归你。你随时可以走。”她垂下眼，呼吸终于乱了，“……别走。”' }
      };
      function firstMeet(id) { return OPENING[id] || ARRIVAL[id]; }
      function startArrival() {
        if (state.phase !== 'night' || busy()) return;
        if (!state.arrival && state.arrivalDeferred) { state.arrival = state.arrivalDeferred; state.arrivalDeferred = null; }
        if (!state.arrival && (state.arrivalQueue || []).length) state.arrival = state.arrivalQueue.shift();
        const id = state.arrival, L = ARRIVAL[id];
        if (!L || !getChar(id)) return;
        openingOn = true;
        openingStep(cinematicArt(getChar(id).zone, [id], "初次见面"), L.title, L.open + (recalls(id) ? '\n\n' + ECHO[id].dark : ''), [...(recalls(id) ? [['先叫出她的名字', '她等这一声很久了', () => arrivalPick(id, 'first', -1)]] : []), ...L.first.map((x, k) => [x[0], x[1], () => arrivalPick(id, 'first', k)]), ['改天再认识她', '下一晚还会来找你', deferArrival], ['跳过她的登场', '本局不再重现', skipArrival]]);
      }
      function arrivalPick(id, part, k) {
        const c = getChar(id), L = ARRIVAL[id], x = k < 0 ? ['', '', ECHO[id].name, 8, 8] : L[part][k];
        if (part === 'first') {
          // 新的一晚，从她出现的地方开始；随行的人跟着你
          const at = GUESTS.find(g => g.id === id).zone;
          state.player.zone = at; c.zone = at;
          state.characters.filter(o => o.following && !o.restrained).forEach(o => { o.zone = at; });
        }
        gainTrust(c, x[3]); gainDep(c, x[4]); c.alert = Math.min(c.alert, 40);
        playTone('beat'); vibrate([20, 60, 20]);
        if (part === 'second') keepsake(id, 'meet', ['pair', 2], L.turn + '\n\n' + x[2]);
        openingStep(cinematicArt(c.zone, [id], "初次见面"), c.name, x[2], [['继续', '', part === 'first' ? () => openingStep(cinematicArt(c.zone, [id], "初次见面"), c.name, L.turn, L.second.map((y, j) => [y[0], y[1], () => arrivalPick(id, 'second', j)])) : () => inviteFirst(id, L.title, L.lure, L.note, c.name + '约你去' + ROOMS[L.zone].name + '。')]]);
      }

      // ===== 她们之间的醋意：赌气、当面撩你、干脆提出三个人 =====
      // native 是她最常用的方式；n 为她在意的那个人
      const ENVY = {
        lin: { native: 'sulk',
          sulk: n => '她在画图，听见你进来也没有抬头。纸上是一栋双人住的房子，她正把其中一扇门一笔一笔涂掉。“' + n + '来过吧，”她说，“你身上有她的味道。”',
          tease: n => n + '还在旁边，林澈却忽然走过来，挽住你的手臂，把脸贴在你袖子上。她抖得厉害，也没有松开。“我也可以的，”她小声说，“别人能做的，我都量过了。”',
          share: n => '她把' + n + '领到你面前，自己先低下头：“我画了很久，怎么画都少一个人。”她牵起你们两个的手，放在一起，“……三个人的图，我也会画。”',
          hug: '你抱住她，铅笔滚到地上。她僵了一会儿，忽然反过来把你抱得很紧，牙齿轻轻磕在你锁骨上：“那你今天，把她碰过的地方，都让我重新量一遍。”',
          coax: '你陪她把那扇门重新画了回去。她在门边添了一把很小的椅子，说是给你留的。', stay: n => '你没有推开她。' + n + '看见了，安静地带上门出去。门一合，林澈的膝盖就软了：“我刚才……是不是很坏？”她抬起头，眼睛里没有一点后悔。',
          after: '她在你胸口用指尖描了一个框，很小，刚好写得下一个名字。“这里，”她说，“是我的。”', miss: '那扇门我涂掉了。不是生气，只是怕自己老往那里看。', chosen: '她点点头，慢慢松开你的袖子：“……我知道了。”', held: '林澈怔了怔，手指一根一根扣进你的指缝里，扣到最紧。' },
        shen: { native: 'sulk',
          sulk: n => '她裹着毯子背对你，声音瓮瓮的：“我没有不高兴。”过了一会儿，“就是你和' + n + '在一起的时候，我把一页书看了四十分钟。”',
          tease: n => '她当着' + n + '的面坐到你腿上，坐得太急，差点滑下去，又赶紧搂住你的脖子。“我来了，”她对你说，眼睛却看着对面，“我先来的。”',
          share: n => '她拉着' + n + '的衣角站在你面前，鼓了半天气：“我问过她了。她说可以。”说完又赶紧补一句，“我也可以。我想试试……不用轮流等你。”',
          hug: '你连人带毯子一起抱住。她在里面挣了两下，伸出一只手，把你也拽了进去。毯子底下很黑，很热，她的唇找了一会儿才找到你：“不许想别人。”',
          coax: '你把那一页念给她听，念了三遍。第三遍的时候，她转过身，把冰凉的脚塞进你怀里。', stay: n => '“那我先走啦。”' + n + '笑着退了出去。沈微还坐在你腿上，后知后觉地捂住脸：“我刚刚是不是当着别人的面……”你说是。她想了想，把手放下来，“那就再过分一点。”',
          after: '她凑过来，在你颈侧很用力地亲了一口，退开看看那个印子，满意了：“这样她就看得见了。”', miss: '那本书我看完了，结局很好。就是没有人可以讲。', chosen: '她飞快地眨了几下眼：“没事，我回去把书看完。”', held: '沈微瞪大了眼睛，随即把你的手抱进怀里，谁来都不给。' },
        gu: { native: 'tease',
          sulk: n => '“坐。”她头也不抬，推过来一张纸，上面只有两行：' + n + '，一次；顾言，空着。“我不吃醋，”她说，“我只是不接受坏账。”',
          tease: n => '她当着' + n + '的面，伸手替你把衣领扣好，扣到最上面，指尖顺势在你喉间划了一道。“借一步？”她问的是你，看的是' + n + '，“我出价，向来比别人高。”',
          share: n => '“谈过了。”她朝' + n + '抬了抬下巴，像刚签完一份合同，“与其两个人分别计较，不如并账。”她解下手表放到桌上，“条件只有一个：我不喜欢被冷落。”',
          hug: '你绕过桌子把她抱了起来，那张纸被压在底下，皱成一团。她扯着你的头发让你看着她：“别以为这样就能抵。”停了停，“……继续抵。”',
          coax: '你在那行空白后面签了自己的名字。她看了很久，把纸折好，收进贴身的口袋。', stay: n => n + '识趣地走了。顾言慢悠悠地把刚替你扣好的扣子，又一颗一颗解开：“我这个人，最讨厌替别人包装。”',
          after: '她伏在你身上，一口一口，咬着你的锁骨对账：“现在，你重新说一遍，谁的分量更重？”', miss: '那张表我撕了。你不来认账，留着也是一堆废纸。', chosen: '她把手收回去，理了理袖口：“好。这一局，我记着。”', held: '顾言垂眼看了看你们扣着的手，没有说话，拇指却在你手背上压了压，像盖章。' },
        xu: { native: 'sulk',
          sulk: n => '她把一张照片推到你面前，是你和' + n + '的背影，隔着两层玻璃拍的。“我没打算用。”她说，“我就是想知道，我拍的时候，为什么手会抖。”',
          tease: n => '她从背后贴上来，当着' + n + '的面，把手伸进你外套的口袋里，不紧不慢地摸了一圈：“找点东西。”什么也没找到，手也没有拿出来。',
          share: n => '她把门窗都查了，把' + n + '拉进来，落锁。“我盯了你们三天，”她说，“与其一直在外面看，不如进来。”她脱下风衣，“这一条，谁都不许发。”',
          hug: '你把照片翻过去扣在桌上，吻住她。她还想问，你不答。她恼了，揪着你的领子把你按进椅子：“行。那我自己查。”',
          coax: '你让她给你们两个也拍了一张。她对焦对了很久，按下快门的时候，靠过来的是她自己。', stay: n => n + '走后，许诺的手才从口袋里出来，掌心全是汗。“我从来不在别人面前这样。”她看着自己的手，然后把它放到了更过分的地方。',
          after: '她拿起相机，对着凌乱的床单按了一张，没有拍到任何人。“证据，”她说，“证明今天你在我这里。”', miss: '照片我烧了。你放心，没有底片。……没有人需要知道我拍过。', chosen: '她把手抽出来，插回自己的口袋，往门口退了一步：“明白。”', held: '许诺下意识想抽手，抽到一半停住，反过来攥住了你的手腕。' },
        jiang: { native: 'sulk',
          sulk: n => '她在弹一首很快的曲子，弹得又急又重，你叫她，她不停。最后一个和弦砸下去，她才说：“你给' + n + '的时间，够我弹十一遍。”',
          tease: n => '她弹着琴，忽然抬起头，对着你唱了一句。词是现编的，里面有你昨晚说过的话。' + n + '停下了手里的事。江晚的目光没有躲：“还要我往下唱吗？”',
          share: n => '她把琴凳拉出来，让' + n + '坐在一边，自己坐在另一边，中间空着。“三重奏，”她拍了拍空的地方，睫毛垂着，“中间这个声部，只能是你。”',
          hug: '你从背后环住她，按住她还在琴键上的手。十根手指下面，乱七八糟地响成一片。她向后仰，把整个人的重量都给了你：“那就把前面欠的，都补上。”',
          coax: '你坐到她身边，用一根手指替她弹最简单的低音。她慢了下来，慢到最后，成了一首摇篮曲。', stay: n => n + '摇摇头，替你们合上了门。江晚的歌声停了，手指还搭在琴键上，一个音也没有按下去：“现在，没有听众了。”她说，“你想听哪一种？”',
          after: '她闭着眼睛，用气声把那支曲子又哼了一遍，把词里那个“你”，换成了你的名字。', miss: '那首快的我不弹了。一个人弹，像在跟谁吵架。', chosen: '她低头合上琴盖，很轻：“嗯。那我换一首。”', held: '江晚的手很凉，被你握住以后，跟着你的心跳，一下一下地回握。' },
        su: { native: 'tease',
          sulk: n => '她给别人都倒了酒，到你这里，递过来一杯白开水。“你今天喝够了吧，”她笑眯眯的，“在' + n + '那儿。”',
          tease: n => '她拎着酒走过来，当着' + n + '的面，往你膝上一坐，自己喝一口，低头喂给你。酒咽下去了，她还没有让开。“好喝吗？”她回头冲' + n + '眨眼，“我这儿，管够。”',
          share: n => '她一手拽着' + n + '，一手拎着三只杯子，用脚把门带上。“别瞪我，”她对你说，“我俩刚才聊了半瓶酒，发现口味差不多。”她把三只杯子一字排开，“你说巧不巧？”',
          hug: '你把那杯白开水喝完，把杯子倒扣在桌上，然后去吻她。她躲了一下，没有躲第二下：“哼，满嘴没味道。”她咬着你的唇含混地说，“我给你……加点。”',
          coax: '你给自己调了一杯最难喝的，当着她的面喝光。她看着你皱成一团的脸，到底没绷住，把自己那杯推了过来。', stay: n => n + '摆摆手走了。苏棠从你腿上滑下去，跪坐在你两膝之间，仰头看你，舌尖抵着杯沿：“碍事的走了。现在，咱们慢慢算算，你今天到底偏了谁的心。”',
          after: '她翻了个身，压在你身上，拿指尖戳你的胸口：“记住了，外头的酒，喝可以。醉，只许醉在我这儿。”', miss: '那杯水我替你倒了。以后要喝什么，自己来拿，我不送了。', chosen: '她端着酒站起来，满不在乎地耸耸肩，那口酒却喝得很急。', held: '苏棠“哎”了一声，把酒杯塞给旁边的人，腾出两只手来握你。' },
        wen: { native: 'tease',
          sulk: n => '“我在做一个练习，”她说，“把‘嫉妒’这两个字写一百遍，写到它失去意义。”本子摊开着，写了六十几个，后面全是' + n + '的名字，又全划掉了。',
          tease: n => '她在' + n + '面前坐得很端正，桌下的脚却脱了鞋，沿着你的小腿一点一点往上。“你刚才说到哪里了？”她温和地问' + n + '，连声音都没有起伏。',
          share: n => '“我们聊了一个下午，”她和' + n + '并肩坐着，手叠在一起，“结论是，让你选，对三个人都是折磨。”她微微偏过头，“所以，不选了，好不好？”',
          hug: '你拿走她的笔，在本子最后写了她的名字。她看着那几个字，一直维持得很好的表情，从嘴角开始塌下来。然后她把你拉过去，吻得毫无章法。',
          coax: '你陪她把剩下的几十遍写完。写到最后一个，她说：“没有失去意义。”又说，“不过，也没有那么疼了。”', stay: n => n + '说完了话，起身告辞。门关上，温以宁的脚还停在你膝上。“我刚才一个字也没有听进去，”她承认，“你呢？”',
          after: '她枕着你的肩，忽然说：“我修正一下。嫉妒不是病，是食欲。”她又靠近了一点，“我还饿。”', miss: '练习做完了。结论是，有些字写一万遍也没有用。', chosen: '她微微颔首，像接受一个预料之中的诊断：“谢谢你，没有让我猜。”', held: '温以宁低头看着你们的手，呼吸停了一拍，才轻轻地收拢了手指。' },
        lu: { native: 'sulk',
          sulk: n => '她在擦剑，擦得能照见人影。“你去' + n + '那里，我在走廊守了一个半小时。”她的语气像在报告，“没有异常。”剑身上，映着她抿紧的嘴。',
          tease: n => '她走到你和' + n + '中间，站定，把你挡在身后。“换岗。”她对' + n + '说。然后她转过身，当着' + n + '的面，低头吻了你，时间不长，意思很清楚。',
          share: n => '她把' + n + '带了进来，自己立在门边，像下了很大的决心。“我想过，把你守住，谁也不让进。”她解下佩剑，搁在三个人够不着的地方，“后来想，不如，一起守。”',
          hug: '你握住她擦剑的手，把剑放到一边。她看了你一会儿，忽然单膝压上来，把你困在椅子里，额头抵着额头：“下次，先从我这扇门过。”',
          coax: '你陪她又守了半小时走廊，两个人并肩站着。快结束的时候，她的手背碰了碰你的手背，说：“现在，有异常了。”', stay: n => n + '看了看她的脸色，侧身出去了。陆昭把门闩落下，转过来，方才的气势散得干干净净。“我越界了，”她说，“……要罚吗？”',
          after: '她把你整个圈在怀里，手臂收得一点缝都不留：“这一班，不换人。”', miss: '剑擦好了。以后你去哪里，不用经过我这边，我不问。', chosen: '她立正，后退一步，让开了路：“是。”', held: '陆昭反手扣住你，站到了你身侧，再没有往后退。' }
      };
      function envyCanGo(c) { return bondTier(c.id) >= 1 && c.trust >= 50 && !openDebts(c.id).length; }
      function liveEnvy() {
        const e = state.envy, b = e && getChar(e.id), a = e && getChar(e.about);
        return a && b && !b.restrained ? e : null;
      }
      // 情愿的亲近之后，在意你的人里有一个会吃醋；同一个人隔两个时段才会再来一次
      function raiseEnvy(aboutId) {
        if (liveEnvy()) return;
        const a = getChar(aboutId), v = liveInvite(), now = phaseIndex();
        const pool = state.characters.filter(c => c.id !== aboutId && !c.restrained && !c.following && !c.craving && !(v && v.id === c.id) && (bondTier(c.id) >= 1 || c.dependency >= 50) && now - (c.envyKey ?? -9) >= 2);
        if (!pool.length || Math.random() > 0.4) return;
        const b = pool[Math.floor(Math.random() * pool.length) % pool.length], kinds = [ENVY[b.id].native, 'sulk'];
        if (envyCanGo(b) && !a.restrained) { kinds.push('tease'); if (bondTier(b.id) >= 2 && Math.min(shareWill(a, b, 'share'), shareWill(b, a, 'share')) >= 50) kinds.push('share', 'share'); }
        let kind = kinds[Math.floor(Math.random() * kinds.length) % kinds.length];
        if (kind === 'tease' && (!envyCanGo(b) || a.restrained)) kind = 'sulk';
        b.envyKey = now; state.envy = { id: b.id, about: aboutId, kind, at: now };
      }
      function settleEnvy(endedPhase) {
        const e = state.envy;
        if (!e || endedPhase <= e.at) return;
        state.envy = null;
        const c = getChar(e.id);
        if (!c || c.restrained) return;
        pushIncomingDm(c.id, ENVY[c.id].miss);
        c.trust = clamp100(c.trust - 4); loseDep(c, 4); shiftPair(e.id, e.about, -6);
        addLog('【醋意】' + c.name + '等你开口，你没有。她把这件事咽了回去。', 'warn');
      }
      function meetEnvy() {
        const e = liveEnvy();
        if (!e || busy()) return;
        const c = getChar(e.id), a = getChar(e.about), L = ENVY[c.id];
        if (c.zone !== state.player.zone) return;
        const both = e.kind !== 'sulk' && !a.restrained;
        if (both && a.zone !== c.zone) { a.zone = c.zone; a.following = false; addLog(c.name + '把' + a.name + '也叫了过来。', 'info'); saveState(); renderUI(); }
        closeSheet('sheetAction');
        const kind = both ? e.kind : 'sulk', go = envyCanGo(c), opts = [];
        if (kind === 'sulk') {
          if (go) opts.push(['抱住她，不解释', '15 分钟', () => envyGo('hug')]);
          opts.push(['好好哄她', '20 分钟', envyCoax]);
        } else {
          if (kind === 'share') opts.push(['留下她们两个', '10 分钟', envyShare]);
          if (go) opts.push(['只留下' + c.name, '15 分钟 · ' + a.name + '会离开', () => envyGo('stay')]);
          opts.push(['牵住' + a.name + '的手', c.name + ' -信任', envyHold]);
        }
        showMoment(kind === 'sulk' ? artPair(c.id, 1) : artTrio(c.id, a.id, 1), c.name + { sulk: '在赌气', tease: '是故意的', share: '有个提议' }[kind], L[kind](a.name), null, true);
        momentOptions(opts);
      }
      function momentOptions(opts) {
        const box = document.getElementById('momentChoices');
        opts.forEach(([a, b, fn]) => {
          const el = document.createElement('button');
          el.type = 'button'; el.className = 'opt'; el.innerHTML = '<span>' + a + '</span><em>' + b + '</em>'; el.addEventListener('click', fn); box.appendChild(el);
        });
        document.getElementById('btnMomentClose').classList.add('hidden');
        box.firstChild.focus({ preventScroll: true });
      }
      function openedByHer(c, extra) {
        c.talks = c.talkKey === phaseIndex() ? c.talks + 1 : 1; c.talkKey = phaseIndex();
        state.negotiation = Object.assign({ targetId: c.id, step: 1, compliance: Math.max(78, evaluateCompliance(c, [], false)), tension: 52, noise: state.player.zone === 'basement' ? 10 : 22, forced: false, invited: true, terms: [], conditions: [], violated: [], witnesses: [], stopped: false, expr: '是她先开的口', dialogue: '' }, extra);
        playTone('beat'); vibrate([20, 60, 20]); saveState(); renderUI();
      }
      function endEnvy(minutes) {
        const e = liveEnvy();
        if (!e || busy() || !advanceMinutes(minutes)) return null;
        state.envy = null; state.dmThreads[e.id].unread = 0;
        document.getElementById('moment').classList.add('hidden');
        return e;
      }
      function envyGo(how) {
        const e = endEnvy(15); if (!e) return;
        const c = getChar(e.id), a = getChar(e.about);
        if (how === 'stay') {
          if (a.zone === c.zone && !a.restrained) a.zone = state.player.zone === 'living' ? 'garden' : 'living';
          a.alert = clamp100(a.alert + 4); a.trust = clamp100(a.trust - 2); shiftPair(c.id, a.id, -4);
        }
        keepsake(c.id, 'envy', ['pair', 3], how === 'hug' ? ENVY[c.id].sulk(a.name) + '\n\n' + ENVY[c.id].hug : ENVY[c.id].tease(a.name) + '\n\n' + ENVY[c.id].stay(a.name));
        addLog('【醋意】' + c.name + '不想再听你解释了。', 'info');
        openedByHer(c, { envy: true, tension: 62, expr: '还带着一点气', dialogue: how === 'hug' ? ENVY[c.id].hug : ENVY[c.id].stay(a.name) });
      }
      function envyCoax() {
        const e = endEnvy(20); if (!e) return;
        const c = getChar(e.id);
        gainTrust(c, 3); c.alert = clamp100(c.alert - 5); checkEvolution(c);
        addLog('【醋意】你哄好了' + c.name + '。', 'info'); saveState(); renderUI();
        keepsake(c.id, 'envy', ['pair', 2], ENVY[c.id].sulk(getChar(e.about).name) + '\n\n' + ENVY[c.id].coax);
        showMoment(artPair(c.id, 2), c.name, ENVY[c.id].coax, null, true);
      }
      function envyHold() {
        const e = endEnvy(5); if (!e) return;
        const c = getChar(e.id), a = getChar(e.about);
        c.trust = clamp100(c.trust - 5); c.alert = clamp100(c.alert + 6); shiftPair(c.id, a.id, -8);
        gainTrust(a, 7); gainDep(a, 7); checkEvolution(a);
        addLog('【醋意】你当着' + c.name + '的面，牵住了' + a.name + '。', 'warn'); saveState(); renderUI();
        showMoment(artPair(a.id, 2), a.name, ENVY[a.id].held + '\n' + ENVY[c.id].chosen.replace(/^她/, c.name), null, true);
      }
      // 她们先开的口，仍旧走同一套双方同意的流程
      function envyShare() {
        const e = liveEnvy();
        if (!e || busy() || outOfTime()) return;
        state.envy = null; state.shareKey = null; state.dmThreads[e.id].unread = 0;
        document.getElementById('moment').classList.add('hidden');
        shiftPair(e.id, e.about, 6);
        proposeShare(e.id, e.about, 'share');
      }


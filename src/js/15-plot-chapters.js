      // ===== 屋主的线索：五个白天，五段主线 =====
      // 每个白天开始时出现一段。选项不改变人物关系的主线，只留下一个「态度」，天亮时会被提起。
      const CHAPTERS = [
        { title: '门厅里的请柬', text: '清晨的门厅很冷。信箱下面掉着一张没有署名的请柬副本，日期正是你们到来的那一晚。每位宾客的名字后面都有一行很小的批注，笔迹像是同一个人写的。',
          opts: [
            ['悄悄收起来，不让别人看见', '全员警觉 -2', { all: { a: -2 } }, 'keep', '你把请柬塞进口袋。门厅里很静，只有雨水沿着屋檐滴落。'],
            ['摊在餐桌上，让大家一起看', '风声 +4，全员信任 +1', { rumor: 4, all: { t: 1 } }, 'open', '请柬被传了一圈。没有人说话，但每个人都在看别人的名字后面写了什么。']
          ] },
        { title: '被换过的锁', text: '雨停了半小时。后院的铁门被人换过锁，新锁亮得像刚擦过。门边的泥地上有两种脚印，一种很深，一种很浅。',
          opts: [
            ['蹲下来，把脚印看清', '风声 -4', { rumor: -4 }, 'keep', '你记下脚印的大小和朝向。宅里有人在避着什么，你心里有数了。'],
            ['敲一敲门，看有没有人回应', '风声 +3', { rumor: 3 }, 'open', '门后没有声音，但敲门声传得很远。楼上有人推开了窗。']
          ] },
        { title: '被撕掉的一页', text: '值夜记录的最后一页被撕掉了，缺口很整齐，像是用直尺比着撕的。上一页留着一行压痕：“她们不知道，我也不知道。”',
          opts: [
            ['用铅笔轻轻涂出压痕', '全员警觉 -2', { all: { a: -2 } }, 'keep', '压痕慢慢显出来：一串房间号，和一个没有写完的名字。'],
            ['把记录本放回原处', '风声 -3', { rumor: -3 }, 'open', '你把本子推回原位，像从来没有翻开过。']
          ] },
        { title: '深夜的来电', text: '前厅的座机忽然响了。铃声响到第七下，没有人接。你走过去，听筒里只有很轻的呼吸声，和一段断断续续的钢琴。',
          opts: [
            ['接起来，什么也不说', '全员警觉 -3', { all: { a: -3 } }, 'keep', '呼吸声停了一秒，对面挂断了。你把听筒放回去，掌心全是汗。'],
            ['接起来，报出自己的名字', '风声 +4，全员信任 +1', { rumor: 4, all: { t: 1 } }, 'open', '“……我知道是你。”对面说，然后线断了。']
          ] },
        { title: '最后一页', text: '天快亮了，你在门厅的伞架里摸到一封信，信封是湿的，封口只写了三个字：“交给他”。信纸没有署名，只写着一句话：“你们从来不是客人。”',
          opts: [
            ['把信烧在壁炉里', '全员警觉 -3', { all: { a: -3 } }, 'keep', '火舌卷过信纸，字迹蜷成黑色的蝶。你站在炉边，直到最后一点余烬暗下去。'],
            ['留着，天亮后交给最信任的人', '全员信任 +2', { all: { t: 2 } }, 'open', '你把信折好，放进贴身的口袋。它会在天亮时变成一个答案，或者一个问题。']
          ] }
      ];
      // 上一段选了什么，这一段开头就会被提起
      const CHAPTER_RECALL = [
        null,
        { keep: '你想起昨天悄悄收起的那张请柬，口袋里的纸角硌得手心发痒。', open: '你想起昨天摊在餐桌上的请柬。有人到现在还不太敢看你的眼睛。' },
        { keep: '你想起昨天蹲下看清的那串脚印。你知道的比别人多一点，也因此更不敢大意。', open: '你想起昨天敲响的铁门。那一声之后，宅里的人说话都轻了。' },
        { keep: '你想起被涂出的压痕和那个没写完的名字，它一直在你脑子里转。', open: '你想起被你放回原处的记录本。你装作没有看过，可它好像也在看你。' },
        { keep: '你想起那通什么也没说的来电。对面的呼吸声，你一直没有忘记。', open: '你想起自己报出名字的那一刻。“我知道是你。”这句话到现在还在耳边。' }
      ];
      function chapterIndexFor(night) { return night - 2; }
      function startChapter() {
        if (state.phase !== 'day' || busy() || anyLayer()) return;
        const i = chapterIndexFor(state.night), ch = CHAPTERS[i];
        state.plot = state.plot || {};
        if (!ch || state.plot[i] !== undefined) return;
        const prev = i > 0 ? state.plot[i - 1] : null, recall = prev && CHAPTER_RECALL[i] ? CHAPTER_RECALL[i][prev] : '';
        openingStep(cinematicArt(state.player.zone, [], "屋主的线索", artDoor()), ch.title, (recall ? recall + '\n\n' : '') + ch.text, ch.opts.map(([label, note, fx, flag, reply]) => [label, note, () => {
          checkpoint(ch.title, 'chapter');
          state.plot[i] = flag;
          if (fx.rumor) bumpRumor(fx.rumor);
          if (fx.all) state.characters.forEach(c => { if (fx.all.a) c.alert = clamp100(c.alert + fx.all.a); if (fx.all.t) gainTrust(c, fx.all.t); });
          addLog('【屋主的线索】' + ch.title + '：' + label, 'info');
          markAlbum('chapters', i + ':' + flag);
          saveState(); renderUI();
          showMoment(cinematicArt(state.player.zone, [], "屋主的线索", artDoor()), ch.title, reply, null, true);
          momentOptions([['继续', '', () => closeSheet('moment')]]);
        }]));
      }
      function plotEpilogue() {
        const done = Object.values(state.plot || {});
        if (!done.length) return '';
        const keep = done.filter(x => x === 'keep').length, open = done.filter(x => x === 'open').length;
        if (keep >= 4) return '你把线索一件件收进口袋。天亮时，没有人知道你知道多少，只有你自己明白，这座老宅从来没有真正对你开过门。';
        if (open >= 4) return '你让每一件事都摊在桌面上。天亮时，没有人再需要假装，老宅里第一次有了没有秘密的早晨。';
        return '你有时藏，有时摊开。天亮时，有人记得你替她挡过的那一次，也有人记得你把真相放在桌上的那一刻。';
      }

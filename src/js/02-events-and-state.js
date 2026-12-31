      // 第一晚固定为录音笔；其后优先触发连续事件链的下一步，再从未看过的事件里随机抽取
      function pickEvent() {
        if (!state.seenEvents) state.seenEvents = [];
        if (!state.seenEvents.length && state.night === 1) return NIGHT_EVENTS.find(e => e.id === 'evt_recorder');
        const fit = NIGHT_EVENTS.filter(e => !e.when || e.when());
        const chained = fit.filter(e => e.chain && !state.seenEvents.includes(e.id));
        if (chained.length) return chained[0];
        let pool = fit.filter(e => !state.seenEvents.includes(e.id));
        if (!pool.length) { state.seenEvents = state.seenEvents.filter(id => !fit.some(e => e.id === id)); pool = fit; }
        return pool[Math.floor(Math.random() * pool.length)];
      }

      const NIGHT_EVENTS = [
        {
          id: 'evt_note', title: '门缝下的匿名纸条',
          text: '换场之前，门缝下被人塞进一张潮湿便签：“书房账本被人翻过，明晚别轻易兑现口头承诺。”',
          choices: [
            { label: '私下交给林澈换取信任（林澈信任+14，全员警觉+5）', apply: () => { const c = getChar('lin'); c.trust = Math.min(100, c.trust + 14); state.characters.forEach(x => x.alert = Math.min(100, x.alert + 5)); addLog('【夜末抉择】将纸条交予林澈，她的防线进一步松动。', 'info'); } },
            { label: '就地烧毁保持沉默（全员警觉-8，局势暂缓）', apply: () => { state.characters.forEach(x => x.alert = Math.max(0, x.alert - 8)); addLog('【夜末抉择】你不动声色地销毁了纸条，稳住了局势。', 'info'); } }
          ]
        },
        {
          id: 'evt_recorder', title: '楼梯拐角的微弱红灯',
          text: '换场间隙，你撞见沈微正匆忙把一支亮着红灯的录音笔塞回大衣口袋，她盯着你，指节微微发白。',
          choices: [
            { label: '替她遮掩并提醒她小心顾言（沈微信任+16、依赖+12）', apply: () => { const c = getChar('shen'); c.trust = Math.min(100, c.trust + 16); gainDep(c, 12); checkEvolution(c); state.chains = state.chains || {}; state.chains.recorder = 'help'; addLog('【夜末抉择】你替沈微打掩护，她对你的信任大幅上升。', 'info'); } },
            { label: '假装没看见，暗中记作把柄（获沈微新把柄，其警觉+12）', apply: () => { const c = getChar('shen'); c.alert = Math.min(100, c.alert + 12); addRecord('leverage', 'player', 'shen', '夜末目击：你撞见沈微在走廊私录对话。'); addLog('【夜末抉择】你悄悄记下了沈微的把柄。', 'warn'); } }
          ]
        },
        {
          id: 'evt_recorder_2', title: '录音笔里的第三段', chain: true, when: () => state.chains && state.chains.recorder === 'help' && state.night >= 2,
          text: '沈微把录音笔推到你掌心。“第三段里……不是顾言，是昨晚你在客厅说的话。”她没有抬头。',
          choices: [
            { label: '当着她的面按下删除（沈微信任+14，全员警觉-4）', apply: () => { bump('shen', { trust: 14, dep: 6 }); everyone({ alert: -4 }, 'shen'); state.chains.recorder = 'done'; addLog('【连续事件】你删掉了那段录音，沈微长长地松了口气。', 'info'); } },
            { label: '留作备份（获顾言旧把柄，沈微信任-6、警觉+6）', apply: () => { bump('shen', { trust: -6, alert: 6 }); gainSecret('gu', '录音实证：沈微录下了顾言关于保证金的只言片语。'); state.chains.recorder = 'done'; addLog('【连续事件】你留下了音频备份，得到了针对顾言的新证据。', 'warn'); } }
          ]
        },
        {
          id: 'evt_rooftop', title: '天台风口里的低声交易',
          text: '透过雨幕，你看见许诺与顾言在天台栏杆边短暂交换了一个信封，听到脚步声后两人立刻散开。',
          choices: [
            { label: '主动向许诺表明互不干涉（许诺信任+14、警觉-10）', apply: () => { const c = getChar('xu'); c.trust = Math.min(100, c.trust + 14); c.alert = Math.max(0, c.alert - 10); checkEvolution(c); addLog('【夜末抉择】向许诺释放善意，气氛缓和。', 'info'); } },
            { label: '记下两人私会作为反制筹码（获许诺把柄，顾言警觉+14）', apply: () => { const g = getChar('gu'); g.alert = Math.min(100, g.alert + 14); addRecord('leverage', 'player', 'xu', '夜末目击：许诺与顾言在天台暗中交换信封。'); state.chains = state.chains || {}; state.chains.rooftop = 'tracked'; addLog('【夜末抉择】掌握了许诺与顾言私会的新筹码。', 'warn'); } }
          ]
        },
        {
          id: 'evt_rooftop_2', title: '信封上的第二个名字', chain: true, when: () => state.chains && state.chains.rooftop === 'tracked' && state.night >= 3,
          text: '你在书桌夹缝里找到一只被拆开的信封。许诺和顾言交换的不是黑料，而是一份关于这座老宅的转让清单——上面还写着另一个宾客的名字。',
          choices: [
            { label: '把清单交还给许诺（许诺信任+14，获白噪音器）', apply: () => { bump('xu', { trust: 14, alert: -8 }); state.items.noisebox = (state.items.noisebox || 0) + 1; state.chains.rooftop = 'done'; addLog('【连续事件】许诺记下了你的人情，临走前留给你一台旧白噪音器。', 'info'); } },
            { label: '借此敲打顾言（顾言警觉+10，获顾言与许诺把柄）', apply: () => { bump('gu', { alert: 10 }); shiftPair('gu', 'xu', -10); gainSecret('gu', '信封实证：顾言正与许诺私下核对老宅转让清单。'); state.chains.rooftop = 'done'; addLog('【连续事件】你点破信封的去向，顾言与许诺之间生出裂痕。', 'warn'); } }
          ]
        },
        {
          id: 'evt_blueprint', title: '图纸上多出的一扇门',
          text: '林澈把一张折好的图纸推到你面前。地下室的墙上，用铅笔画着一扇你从没见过的门。“我只告诉你。”',
          choices: [
            { label: '替她保管，不问来由（林澈信任+12，解锁地下室暗门）', apply: () => { bump('lin', { trust: 12, dep: 6 }); state.perks = state.perks || {}; state.perks.hiddenDoorUnlocked = true; addLog('【夜末抉择】你收好图纸，地下室「壁后暗门」已解锁。', 'info'); } },
            { label: '拿去问顾言（顾言信任+12，林澈信任-14）', apply: () => { bump('gu', { trust: 12 }); bump('lin', { trust: -14, alert: 10 }); shiftPair('lin', 'gu', -12); addLog('【夜末抉择】你把图纸拿给顾言看，林澈很快就知道了。', 'warn'); } }
          ]
        },
        {
          id: 'evt_audit', title: '一通打给顾言的电话',
          text: '走廊尽头，顾言压着声音讲电话：“再给我三天。”她转身看见你，屏幕还亮着。',
          choices: [
            { label: '提出帮她把账补上（顾言信任+16，警觉-12）', apply: () => { bump('gu', { trust: 16, alert: -12 }); addLog('【夜末抉择】你答应帮顾言补账，她第一次没有反驳。', 'info'); } },
            { label: '记下来电号码（获顾言把柄，警觉+12）', apply: () => { bump('gu', { alert: 12 }); gainSecret('gu', '夜末目击：顾言在电话里请求宽限三天。'); addLog('【夜末抉择】你记下了顾言的来电号码。', 'warn'); } }
          ]
        },
        {
          id: 'evt_leak', title: '一篇没有署名的稿子',
          text: '许诺的电脑没有合上，标题写着《雨夜老宅》。文中的你没有名字，但谁都看得出是你。',
          choices: [
            { label: '请她删去别人的部分，自己的留着（许诺信任+14，其余人警觉-5）', apply: () => { bump('xu', { trust: 14 }); everyone({ alert: -5 }, 'xu'); addLog('【夜末抉择】许诺看了你一会儿，按下了删除键。', 'info'); } },
            { label: '趁她不在，把文件清空（许诺信任-16，其余人警觉-10）', apply: () => { bump('xu', { trust: -16, alert: 14 }); everyone({ alert: -10 }, 'xu'); addLog('【夜末抉择】你清空了文件。许诺什么也没说，只是换了密码。', 'warn'); } }
          ]
        },
        {
          id: 'evt_power', title: '整栋房子忽然暗了',
          text: '灯灭了几秒又亮起。就这几秒里，有人握住了你的手，又很快松开。沈微站得离你最近。',
          choices: [
            { label: '轻声告诉她：没关系（沈微信任+10，依赖+10）', apply: () => { bump('shen', { trust: 10, dep: 10 }); addLog('【夜末抉择】沈微没有回答，但也没有走远。', 'info'); } },
            { label: '当作没有发生（沈微警觉-6）', apply: () => { bump('shen', { alert: -6 }); addLog('【夜末抉择】你没有提起，沈微松了一口气。', 'info'); } }
          ]
        },
        {
          id: 'evt_gossip', title: '餐桌上的沉默', when: () => state.records.some(x => x.type === 'witness'),
          text: '你一坐下，桌上的谈话就停了。有人看见过什么，而且已经说了出去。',
          choices: [
            { label: '当众承认，不推给任何人（全员信任+4，警觉-4）', apply: () => { everyone({ trust: 4, alert: -4 }); addLog('【夜末抉择】你把事情认了下来，气氛反而松动。', 'info'); } },
            { label: '反问是谁在传话（全员警觉+8）', apply: () => { everyone({ alert: 8 }); addLog('【夜末抉择】没有人承认，但每个人都坐直了些。', 'warn'); } }
          ]
        },
        {
          id: 'evt_debt', title: '有人替你记着账', when: () => state.records.some(x => x.type === 'debt' && !x.resolved),
          text: '你的枕边放着一张便条，字迹工整，逐条写着你答应过却没有做到的事。',
          choices: [
            { label: '认下最早的一笔（结清一笔债务）', apply: () => { const d = state.records.filter(x => x.type === 'debt' && !x.resolved).pop(); if (d) { d.resolved = true; bump(d.holderId, { trust: 5 }); } addLog('【夜末抉择】你亲自去道了歉，一笔旧账结清。', 'info'); } },
            { label: '把便条撕掉（全员警觉+5）', apply: () => { everyone({ alert: 5 }); addLog('【夜末抉择】碎纸被人从垃圾桶里拼了回去。', 'warn'); } }
          ]
        },
        {
          id: 'evt_piano', title: '没有弹完的曲子', when: () => !!getChar('jiang'),
          text: '江晚在同一个小节停了四次。琴谱下压着一个信封，里面是现金，还有一张写着你名字的纸条。',
          choices: [
            { label: '坐到她旁边，等她自己说（江晚信任+14，依赖+8）', apply: () => { bump('jiang', { trust: 14, dep: 8 }); addLog('【夜末抉择】江晚说，有人付钱让她留意你。她没有照做。', 'info'); } },
            { label: '收走信封（获江晚把柄，警觉+12）', apply: () => { bump('jiang', { alert: 12 }); gainSecret('jiang', '夜末目击：江晚收过一笔钱，答应替人留意你。'); addLog('【夜末抉择】你收走了信封，琴声没有再响起。', 'warn'); } }
          ]
        },
        {
          id: 'evt_cellar', title: '酒标背面', when: () => !!getChar('su'),
          text: '苏棠把一瓶酒推给你。酒标边缘翘起一角，底下是另一个年份。她在等你先开口。',
          choices: [
            { label: '尝一口，说好喝（苏棠信任+12，得红酒一杯）', apply: () => { bump('su', { trust: 12 }); state.items.wine = Math.min(2, state.items.wine + 1); addLog('【夜末抉择】苏棠大笑：“你是第一个看出来还肯喝的人。”', 'info'); } },
            { label: '撕下酒标留着（获苏棠把柄，警觉+10）', apply: () => { bump('su', { alert: 10 }); gainSecret('su', '夜末目击：苏棠改换过酒窖里几瓶酒的年份。'); addLog('【夜末抉择】你收好酒标，苏棠耸了耸肩。', 'warn'); } }
          ]
        },
        {
          id: 'evt_notes', title: '写着你名字的那一页', when: () => !!getChar('wen'),
          text: '温以宁的笔记摊在书桌上。你那一页只有一句话：“总在别人说不之前，先停下来，或者先加速。”',
          choices: [
            { label: '问她你该怎么改（温以宁信任+14）', apply: () => { bump('wen', { trust: 14 }); addLog('【夜末抉择】温以宁合上笔记：“你已经问了，这就是开始。”', 'info'); } },
            { label: '拍下整本笔记（获温以宁把柄，其余人警觉-4）', apply: () => { bump('wen', { trust: -8, alert: 14 }); everyone({ alert: -4 }, 'wen'); gainSecret('wen', '夜末目击：温以宁未经同意记录所有宾客。'); addLog('【夜末抉择】你拍下笔记，也读完了每一个人。', 'warn'); } }
          ]
        },
        {
          id: 'evt_gate', title: '值夜记录', when: () => !!getChar('lu'),
          text: '陆昭拦住你，递来一份值夜记录。上面有你每晚经过走廊的时间，精确到分钟。“屋主要的。你想让我交上去吗？”',
          choices: [
            { label: '照实交，你没什么要瞒（陆昭信任+16）', apply: () => { bump('lu', { trust: 16 }); state.chains = state.chains || {}; state.chains.gate = 'trust'; addLog('【夜末抉择】陆昭点了点头，把记录折起来，没有交。', 'info'); } },
            { label: '反问她凭什么监视宾客（获陆昭把柄，警觉+12）', apply: () => { bump('lu', { alert: 12 }); gainSecret('lu', '夜末目击：陆昭受屋主委托，暗中记录每位宾客。'); addLog('【夜末抉择】陆昭没有否认，只是把记录收了回去。', 'warn'); } }
          ]
        },
        {
          id: 'evt_gate_2', title: '屋主的来电', chain: true, when: () => state.chains && state.chains.gate === 'trust' && !!getChar('lu'),
          text: '深夜座机响了两声。陆昭接起来，只说了“一切正常”。挂断后她看着你：“他问起地下室有没有动静。”',
          choices: [
            { label: '替她拟一份滴水不漏的回复（陆昭信任+10，全员警觉-6）', apply: () => { bump('lu', { trust: 10, dep: 6 }); everyone({ alert: -6 }, 'lu'); state.chains.gate = 'done'; addLog('【连续事件】陆昭把你的回复发了出去，屋主暂时不会再问。', 'info'); } },
            { label: '让她顺便试探屋主在防着谁（获温以宁或顾言线索）', apply: () => { const t = getChar('wen') ? 'wen' : 'gu'; gainSecret(t, '值夜线索：屋主特别叮嘱陆昭留意' + getChar(t).name + '的去向。'); bump('lu', { alert: 6 }); state.chains.gate = 'done'; addLog('【连续事件】你从陆昭口中套出屋主真正盯防的对象。', 'warn'); } }
          ]
        },
        {
          id: 'evt_garden_tea', title: '玻璃凉亭里的明信片',
          text: '花园凉亭藤椅缝里滑出一张未写邮票的明信片，背面只有四个字：“别信顾言。”',
          choices: [
            { label: '收进你的主卧暗格（宅内风声-4，获新线索）', apply: () => { bumpRumor(-4); gainSecret('gu', '匿名明信片：有人提醒你提防顾言在宅内的动向。'); addLog('【夜末抉择】你收好了明信片，没有声张。', 'info'); } },
            { label: '随手放在餐桌正中（全员警觉+6，风声+6）', apply: () => { everyone({ alert: 6 }); bumpRumor(6); addLog('【夜末抉择】第二天早起时，明信片已经不见了。', 'warn'); } }
          ]
        },
        {
          id: 'evt_pool_echo', title: '泳池边漂浮的发卡',
          text: '午夜池灯微亮，水面漂着一枚银色发卡。刚才有谁在这里待了很久。',
          choices: [
            { label: '悄悄放在最信任的人门前（林澈信任+10、依赖+6）', apply: () => { bump('lin', { trust: 10, dep: 6 }); addMemory('lin', '归还了遗落在泳池边的发卡'); addLog('【夜末抉择】发卡悄无声息地回到了它原本的位置。', 'info'); } },
            { label: '替对方抹去痕迹（全员警觉-6，风声-6）', apply: () => { everyone({ alert: -6 }); bumpRumor(-6); addLog('【夜末抉择】你收起发卡，没有留下任何猜测空间。', 'info'); } }
          ]
        },
        {
          id: 'evt_bar_tab', title: '最后一杯没有人认领',
          text: '吧台上留着一杯调好的酒，杯沿抹了细盐，杯垫上写着：“给今晚最会装作没事的人。”',
          choices: [
            { label: '喝掉它，把杯垫收进口袋（顾言依赖+6，风声+3）', apply: () => { bump('gu', { dep: 6 }); bumpRumor(3); addLog('【夜末抉择】酒比想象中烈。你抬头时，顾言正把视线移开。', 'info'); } },
            { label: '倒掉酒，洗净杯子（风声-6）', apply: () => { bumpRumor(-6); addLog('【夜末抉择】你把杯子倒扣在架上，像今晚谁也没来过。', 'info'); } }
          ]
        },
        {
          id: 'evt_music_dark', title: '无人的琴房响了一声',
          text: '琴房没有开灯，琴键却轻轻响了一声。推开门，只有琴凳还是温的。',
          choices: [
            { label: '坐下来，把那个音弹完（全员警觉-5）', apply: () => { state.characters.forEach(c => { c.alert = clamp100(c.alert - 5); }); addLog('【夜末抉择】你接着那个音弹了下去。走廊尽头，有人停住了脚步。', 'info'); } },
            { label: '循着余温找过去（林澈信任+6，警觉+3）', apply: () => { bump('lin', { trust: 6, alert: 3 }); addLog('【夜末抉择】林澈站在楼梯口，手指还悬着：“我只会那一个音。”', 'info'); } }
          ]
        },
        {
          id: 'evt_gaming_lobby', title: '还亮着的组队邀请',
          text: '电竞房的屏幕没有关，一条组队邀请停在正中，倒计时只剩九秒，对方的头像是一扇花窗。',
          choices: [
            { label: '点下接受（沈微信任+8，依赖+4）', apply: () => { bump('shen', { trust: 8, dep: 4 }); addLog('【夜末抉择】耳机里安静了很久，才传来沈微很轻的一声：“……是你啊。”', 'info'); } },
            { label: '让它倒数到零（沈微警觉-6）', apply: () => { bump('shen', { alert: -6 }); addLog('【夜末抉择】你替她关掉屏幕，没有提起这件事。', 'info'); } }
          ]
        },
        {
          id: 'evt_gym_mirror', title: '镜墙上的字',
          text: '健身房的镜子蒙着一层水汽，有人用指尖写了一行字，正在慢慢往下淌：“你看的是我，还是镜子？”',
          choices: [
            { label: '在下面写：你（许诺信任+7，警觉-4）', apply: () => { bump('xu', { trust: 7, alert: -4 }); addLog('【夜末抉择】第二天镜子擦得很干净，只有那个字被留了下来。', 'info'); } },
            { label: '把整面镜子擦干净（风声-5）', apply: () => { bumpRumor(-5); addLog('【夜末抉择】水汽散去，镜子里只剩你自己。', 'info'); } }
          ]
        },
        {
          id: 'evt_kitchen_wine', title: '岛台上的半杯冰美式',
          text: '餐厨灯还留着一盏，大理石岛台上放着半杯未喝完的冰美式，杯垫下压着一只未拆封的信笺。',
          choices: [
            { label: '替她温上一杯热咖啡（获咖啡 1，风声-4）', apply: () => { state.items.coffee = Math.min(2, (state.items.coffee || 0) + 1); bumpRumor(-4); addLog('【夜末抉择】你换下了冰冷的杯子，自己留了一杯热咖啡。', 'info'); } },
            { label: '拆开看一眼（沈微信任-4，获顾言动态线索）', apply: () => { bump('shen', { trust: -4 }); gainSecret('gu', '餐厨便签：顾言明早会提前核对书房账册。'); addLog('【夜末抉择】你读完便签，又照原样折好。', 'warn'); } }
          ]
        },
        {
          id: 'evt_balcony_wind', title: '纱帘后的轻声',
          text: '二楼露台的纱帘被夜风掀起一角，隐约传来压低声音的通话：“……明天雨停之前，我只要一个名字。”',
          choices: [
            { label: '轻轻关上玻璃门离开（许诺信任+8，风声-4）', apply: () => { bump('xu', { trust: 8 }); bumpRumor(-4); addLog('【夜末抉择】你没有偷听下去，对方很快注意到了你的克制。', 'info'); } },
            { label: '停在门边记下这句话（全员警觉+4，获新把柄）', apply: () => { everyone({ alert: 4 }); gainSecret('xu', '露台窃听：许诺在通话中索要一名宾客的真实姓名。'); addLog('【夜末抉择】你在廊道阴影里停了十秒，记下了关键词。', 'warn'); } }
          ]
        }
      ];

      const CONDITIONS = [
        { id: 'protect', label: '安全边界' },
        { id: 'no_mark', label: '不留痕迹' },
        { id: 'secret',  label: '严格保密' },
        { id: 'hide',    label: '瞒着某人' }
      ];

      // 条件协商：demand=她会主动提出的条件；refuse=信任不足 60 时会拒绝你的提议；hideFrom=「瞒着某人」所指的人
      const CHAR_TERMS = {
        lin:  { hideFrom: 'shen', demand: ['secret'], refuse: {},
                ask: { secret: '“我可以配合……但今晚的事，能不能不要让任何人知道？”' } },
        shen: { hideFrom: 'gu', demand: ['hide', 'no_mark'], refuse: {},
                ask: { hide: '“先答应我一件事：无论如何，别让顾言知道。”', no_mark: '“还有……不要留下任何会被人看出来的痕迹，可以吗？”' } },
        gu:   { hideFrom: 'xu', demand: ['hide'], refuse: { secret: '“严格保密？不必。我总得给自己留个底，免得你哪天翻脸。”' },
                ask: { hide: '“我只有一条：不能让许诺看见。她手里的笔比你那张牌麻烦得多。”' } },
        xu:   { hideFrom: 'gu', demand: ['protect', 'no_mark'], refuse: { secret: '“我是记者，不会承诺对一切闭嘴。换一条。”' },
                ask: { protect: '“安全边界没得商量。先答应这一条，再谈别的。”', no_mark: '“不留痕迹。我不想明天被人拿着证据来找我。”' } },
        jiang: { hideFrom: 'gu', demand: ['secret'], refuse: {},
                ask: { secret: '“我什么都可以……只是，能不能别告诉别人是我主动的？”' } },
        su:   { hideFrom: 'xu', demand: ['protect'], refuse: { secret: '“保密？多没意思。我又不觉得丢人。”', hide: '“谁看见就看见，我不躲。”' },
                ask: { protect: '“玩归玩，安全边界是底线。这点我比谁都认真。”' } },
        wen:  { hideFrom: 'shen', demand: ['protect', 'hide'], refuse: { no_mark: '“痕迹总会留下的，不一定在身上。别承诺你做不到的事。”' },
                ask: { protect: '“先把安全边界说清楚。含糊的地方，往往就是出事的地方。”', hide: '“沈微信任我。别让她撞见，这对她不公平。”' } },
        lu:   { hideFrom: 'gu', demand: ['protect', 'secret'], refuse: { hide: '“我不躲着任何人。要么都不知道，要么别做。”' },
                ask: { protect: '“安全边界，由我来定。你同意，我们才继续。”', secret: '“还有，今晚的事不出这扇门。”' } }
      };
      const PHASE_START = { night: 21 * 60, day: 10 * 60 };
      const PHASE_LIMIT = 360;
      const PAGE_TITLE = document.title;

      const STEP_NAMES = ['试探', '接触', '深度', '结算', '余波'];
      const CHAR_COLORS = { lin: '#b9a7c9', shen: '#a3bda9', gu: '#d0ad74', xu: '#9bb4c4', jiang: '#8fb3b0', su: '#cf9276', wen: '#b3b28a', lu: '#8f9cc0' };

      function roomCenter(rid, offsetIdx) {
        const r = ROOMS[rid];
        const offsets = [{ dx: 0.50, dy: 0.60 }, { dx: 0.24, dy: 0.62 }, { dx: 0.76, dy: 0.62 }, { dx: 0.37, dy: 0.48 }, { dx: 0.63, dy: 0.48 }, { dx: 0.12, dy: 0.80 }, { dx: 0.88, dy: 0.80 }, { dx: 0.36, dy: 0.84 }, { dx: 0.64, dy: 0.84 }];
        const o = offsets[offsetIdx % offsets.length];
        return { nx: r.x + r.w * o.dx, ny: r.y + r.h * o.dy };
      }

      function dayLabel() { return '第' + state.night + (state.phase === 'day' ? '天' : '晚'); }

      function formatClock(minsFromStart) {
        const total = (PHASE_START[state.phase] + minsFromStart) % (24 * 60);
        return String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
      }

      function createInitialState() {
        const pPos = roomCenter('living', 0);
        return {
          opening: 0, night: 1, phase: 'night', minutes: 0, viewMode: 'cinematic', modifierId: 'normal',
          patrolPaused: false, soundEnabled: true, activeTab: 'scene', activeDmId: 'gu', logFilter: 'all',
          discoveredClues: [],
          items: { wine: 0, coffee: 0, flower: 0, noisebox: 0, sheetmusic: 0, book: 0, tea: 0, scarf: 0, shell: 0 },
          perks: { studyDimmed: false, poolDimmed: false, curtainDrawn: false, basementSoundproof: false, rooftopScouted: false, hiddenDoorUnlocked: false, hiddenDoorReady: false },
          chains: {},
          pairShift: {},
          dawnEnded: false,
          rules: { lin: false, shen: false, gu: false, xu: false },
          player: { zone: 'living', nx: pPos.nx, ny: pPos.ny, tx: pPos.nx, ty: pPos.ny },
          lockedRooms: { study: false, basement: false, balcony: false },
          characters: [
            { id: 'lin',  short: '林', name: '林澈', age: 25, gender: '女', role: '建筑测绘师', trait: '天生服从', evolvedTrait: null, traitKey: 'submissive',    mood: '微垂视线', bio: '25岁，女性。在家族建筑事务所做了三年副手，习惯顺从明确指令，私下保留着这座老宅的暗门图纸。', zone: 'living',  following: false, restrained: false, trust: 62, dependency: 36, alert: 20, intimacyCount: 0, ...roomCenter('living', 1),  tx: roomCenter('living', 1).nx,  ty: roomCenter('living', 1).ny,  facing: 0.3,  patrolCd: 4.5 },
            { id: 'shen', short: '沈', name: '沈微', age: 24, gender: '女', role: '策展助理',   trait: '无经验',   evolvedTrait: null, traitKey: 'inexperienced', mood: '指尖收紧', bio: '24岁，女性。首次受邀参加私人夜聚，敏感克制；因为顾忌顾言，大衣内袋藏着一支录音笔。', zone: 'study',   following: false, restrained: false, trust: 46, dependency: 18, alert: 48, intimacyCount: 0, ...roomCenter('study', 1),   tx: roomCenter('study', 1).nx,   ty: roomCenter('study', 1).ny,   facing: 2.1,  patrolCd: 5.5 },
            { id: 'gu',   short: '顾', name: '顾言', age: 28, gender: '女', role: '财务顾问',   trait: '有把柄',   evolvedTrait: null, traitKey: 'leveraged',     mood: '镜片反光', bio: '28岁，女性。冷静权衡利弊，实则因挪用保证金被你握住短板，正暗中在宅内寻找反制筹码。', zone: 'living',  following: false, restrained: false, trust: 40, dependency: 20, alert: 55, intimacyCount: 0, ...roomCenter('living', 2),  tx: roomCenter('living', 2).nx,  ty: roomCenter('living', 2).ny,  facing: -1.2, patrolCd: 4.8 },
            { id: 'xu',   short: '许', name: '许诺', age: 27, gender: '女', role: '独立记者',   trait: '风险厌恶', evolvedTrait: null, traitKey: 'risk_averse',   mood: '留意门锁', bio: '27岁，女性。借受邀之名暗中调查老宅圈层，极度抗拒高暴露场景，绝不允许留下把柄。',     zone: 'rooftop', following: false, restrained: false, trust: 35, dependency: 12, alert: 68, intimacyCount: 0, ...roomCenter('rooftop', 1), tx: roomCenter('rooftop', 1).nx, ty: roomCenter('rooftop', 1).ny, facing: 1.5,  patrolCd: 6.2 }
          ],
          dmThreads: {
            lin:  { unread: 0, msgs: [{ from: 'them', time: '21:02', text: '我已经在客厅了。如果你等会儿想去地下室看看隔音，发个消息叫我就行。' }], replied: false },
            shen: { unread: 1, msgs: [{ from: 'them', time: '21:04', text: '打扰一下，我在书房避一会儿……顾言好像一直在找我，方便的话别告诉她我在这。' }], replied: false },
            gu:   { unread: 1, msgs: [{ from: 'them', time: '21:05', text: '今晚雨大，各取所需。你手里那件事别声张，晚点书房或客厅单独聊聊？' }], replied: false },
            xu:   { unread: 0, msgs: [{ from: 'them', time: '21:03', text: '我在天台吹风。这座老宅的隔音没你想的那么好，做事最好看清楼层。' }], replied: false }
          },
          negotiation: null,
          records: [
            { id: 'rec_init_gu', night: 1, phase: 'night', type: 'leverage', holderId: 'player', targetId: 'gu', zone: 'living', summary: '初始把柄：你掌握顾言挪用信托保证金的旧账。', resolved: false }
          ],
          logs: [
            { id: 'log_init', timeLabel: '第1晚 21:00', text: '雨夜 21:00，点击画面中的物件可以调查，私信里有新消息。', level: 'info' }
          ]
        };
      }

      // 读档在 99-boot.js 里进行：那时所有文件的常量都已声明，读档代码可以放心使用任何内容表
      let state = null;
      let audioCtx = null;
      let rainGainNode = null;
      let rainFilterNode = null;
      let canvas = null;
      let ctx = null;
      let animId = null;
      let lastTs = 0;
      let ripples = [];
      let sheetSelectedConds = [];
      let pendingNextPhase = null;
      let dmDivertOpen = false;
      let levHandoverId = null;

      function normalizeState(p) {
        p.items = Object.assign({ wine: 0, coffee: 0, flower: 0, noisebox: 0, sheetmusic: 0, book: 0, tea: 0, scarf: 0, shell: 0 }, p.items || {});
        p.giftKnown = p.giftKnown && typeof p.giftKnown === 'object' && !Array.isArray(p.giftKnown) ? p.giftKnown : {};
        p.perks = Object.assign({ studyDimmed: false, poolDimmed: false, curtainDrawn: false, basementSoundproof: false, rooftopScouted: false, hiddenDoorUnlocked: false, hiddenDoorReady: false }, p.perks || {});
        p.lockedRooms = Object.assign({ study: false, basement: false, balcony: false }, p.lockedRooms || {});
        p.chains = p.chains || {};
        p.pairShift = p.pairShift || {};
        p.exploredRooms = Array.isArray(p.exploredRooms) ? p.exploredRooms : [];
        p.hiddenCache = p.hiddenCache || {};
        p.memories = p.memories || {};
        const lp = p.loop;
        p.loop = lp && lp.by && typeof lp.by === 'object' ? { n: Math.max(2, Math.floor(Number(lp.n)) || 2), by: Object.keys(ASSETS.chars).reduce((o, id) => { const e = lp.by[id]; if (e && (e.warm || e.sore)) o[id] = { warm: !!e.warm, sore: !e.warm, zone: typeof e.zone === 'string' ? e.zone : null }; return o; }, {}) } : null;
        p.touchKnown = p.touchKnown && typeof p.touchKnown === 'object' ? p.touchKnown : {};
        const near = p.bonds && typeof p.bonds === 'object' ? p.bonds : {};
        p.bonds = {};
        (p.characters || []).forEach(c => { const b = near[c.id]; p.bonds[c.id] = b ? { n: Math.max(0, Math.floor(Number(b.n)) || 0), last: b.last && typeof b.last === 'object' ? b.last : null } : { n: Number(c.intimacyCount) || 0, last: null }; });
        const ev = p.envy, has = id => (p.characters || []).some(c => c.id === id);
        p.envy = ev && has(ev.id) && has(ev.about) && ev.id !== ev.about && ['sulk', 'tease', 'share'].includes(ev.kind) ? { id: ev.id, about: ev.about, kind: ev.kind, at: Number(ev.at) || 0 } : null;
        p.doorDm = Array.isArray(p.doorDm) && p.doorDm.length === 2 && p.doorDm.every(has) ? p.doorDm : null;
        p.denied = has(p.denied) ? p.denied : null;
        p.orderKnown = p.orderKnown && typeof p.orderKnown === 'object' ? p.orderKnown : {};
        p.opening = p.opening === 0 ? 0 : 1;
        p.arrival = p.phase === 'night' && ASSETS.chars[p.arrival] && has(p.arrival) ? p.arrival : null;
        p.arrivalQueue = Array.isArray(p.arrivalQueue) ? p.arrivalQueue.filter(id => ASSETS.chars[id] && has(id)) : [];
        p.arrivalDeferred = ASSETS.chars[p.arrivalDeferred] && has(p.arrivalDeferred) ? p.arrivalDeferred : null;
        const iv = p.invite;
        p.invite = iv && ASSETS.chars[iv.id] && (p.characters || []).some(c => c.id === iv.id) && ROOMS[iv.zone] ? { id: iv.id, zone: iv.zone, knock: !!iv.knock, done: !!iv.done, first: !!iv.first, kept: !!iv.kept } : null;
        p.shirt = ASSETS.chars[p.shirt] ? p.shirt : null;
        p.chat = p.chat && ASSETS.chars[p.chat.id] && [1, 2, 3, 4].includes(p.chat.step) && [undefined, 0, 1, 2].includes(p.chat.set) ? p.chat : null;
        p.afterglow = Array.isArray(p.afterglow) ? p.afterglow.filter(x => ASSETS.chars[x]) : [];
        const told = p.stories && typeof p.stories === 'object' ? p.stories : {};
        p.stories = {};
        Object.keys(ASSETS.chars).forEach(id => {
          const picks = (Array.isArray(told[id]?.picks) ? told[id].picks : []).slice(0, 3).map(x => x === 1 ? 1 : 0);
          p.stories[id] = { step: picks.length, picks, at: Number.isFinite(told[id]?.at) ? told[id].at : -1 };
        });
        p.rumor = Math.max(0, Math.min(100, Number(p.rumor) || 0));
        p.dutyRoom = p.dutyRoom === 'open' ? 'open' : null;
        p.questsDone = Number(p.questsDone) || 0;
        p.levFilter = p.levFilter === 'mine' ? 'mine' : 'all';
        p.intenseTone = !!p.intenseTone;
        p.immersive = !!p.immersive;
        p.plot = p.plot && typeof p.plot === 'object' && !Array.isArray(p.plot) ? p.plot : {};
        p.tipsSeen = p.tipsSeen && typeof p.tipsSeen === 'object' && !Array.isArray(p.tipsSeen) ? p.tipsSeen : {};
        p.patrolDebt = Number.isFinite(p.patrolDebt) ? Math.max(0, Math.min(40, p.patrolDebt)) : 0;
        p.personalSeen2 = p.personalSeen2 && typeof p.personalSeen2 === 'object' && !Array.isArray(p.personalSeen2) ? p.personalSeen2 : {};
        p.personalAt = p.personalAt && typeof p.personalAt === 'object' && !Array.isArray(p.personalAt) ? p.personalAt : {};
        p.personalSeen = p.personalSeen && typeof p.personalSeen === 'object' && !Array.isArray(p.personalSeen) ? p.personalSeen : {};
        p.duoSeen = p.duoSeen && typeof p.duoSeen === 'object' && !Array.isArray(p.duoSeen) ? p.duoSeen : {};
        // 读档时只检查形状：房间机会的内容表定义在后面的文件里，这里还不能用；内容是否有效由 liveChance() 在使用时判断
        p.chance = p.chance && typeof p.chance === 'object' && ROOMS[p.chance.zone] && Number.isFinite(p.chance.key) && (!p.chance.duo || (Array.isArray(p.chance.duo) && p.chance.duo.length === 2)) ? p.chance : null;
        p.chanceRolls = p.chanceRolls && typeof p.chanceRolls === 'object' && Array.isArray(p.chanceRolls.zones) ? p.chanceRolls : null;
        p.privateTalks = p.privateTalks && typeof p.privateTalks === 'object' && !Array.isArray(p.privateTalks) ? p.privateTalks : {};
        // 新宾客刚到时记下相识的时段，用于前两段的相识加成；旧存档按登场夜晚推算
        p.characters.forEach(c => { if (Number.isFinite(c.metAt)) return; const g = GUESTS.find(x => x.id === c.id); c.metAt = g ? g.night * 2 + 1 : 0; });
        p.discoveredClues = Array.isArray(p.discoveredClues) ? p.discoveredClues : [];
        p.records = Array.isArray(p.records) ? p.records : [];
        p.logs = Array.isArray(p.logs) ? p.logs : [];
        [p.player, ...p.characters].forEach((c, i) => { if (ROOMS[c.zone]) { const at = roomCenter(c.zone, i); c.nx = c.tx = at.nx; c.ny = c.ty = at.ny; } });
        for (const [id, thread] of Object.entries(p.dmThreads)) {
          if (!Array.isArray(thread.pending)) continue;
          thread.pending.forEach(reply => deliverReply(p, id, reply));
          delete thread.pending;
        }
        return p;
      }
      function addMemory(charId, text) {
        if (!charId || !text) return;
        state.memories = state.memories || {};
        const arr = state.memories[charId] || (state.memories[charId] = []);
        if (!arr.includes(text)) { arr.unshift(text); if (arr.length > 4) arr.pop(); }
      }


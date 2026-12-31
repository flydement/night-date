      // ===== 专属结局：由你和她之间真正发生过的事决定 =====
      // love 同行 / trust 信任 / cling 放不下 / hurt 受伤 / held 被留下 / far 疏远
      const ENDINGS = {
        lin: {
          love:  ['第九扇门', '她把老宅的图纸折成一只纸船，放进门前的积水里。“旧的不要了。”她牵着你走进晨光，“我想画一栋新的。只有一间房，门朝你开。”'],
          trust: ['图纸副本', '她把那张画着暗门的图纸裁成两半，一半给你，一半自己留着。“哪天你想回来，”她说，“得我们两个人都在，门才打得开。”'],
          cling: ['没有出口的走廊', '你走到院门口，回头，二楼的窗亮着。她站在窗后，手里还握着尺，把你离开的步数，一步一步记在图上。'],
          hurt:  ['拆除通知', '她画了一夜。天亮时图纸上所有的门都被涂成了墙。她从你身边走过，像走过一处不必再标注的空地。'],
          held:  ['地下室平面图', '后来有人在地下室的墙上发现一幅铅笔画：四面墙，一把椅子，没有门。画得极其精确。作画的人，再也没有替谁画过房子。'],
          far:   ['比例尺', '她礼貌地向你道别，像在图纸边角写下一行小字。你们之间的距离，按她的算法，一比一千。'] },
        shen: {
          love:  ['会游泳的人', '雨停了，她却脱了鞋，踩进最深的那汪水里，回头朝你伸手。“我现在什么都不怕了。”想了想，又说，“怕你走太快。”'],
          trust: ['空白的录音', '她把录音笔交给你。你按下播放，只有雨声，和很轻的一句：“这一段，我没有录。因为我知道我会记得。”'],
          cling: ['循环播放', '她说送到门口就好，又说送到路口就好。你上车以后，后视镜里她还站在原地，把录音笔贴在耳边，听你昨晚说的那句晚安。'],
          hurt:  ['证据', '她没有哭，只是把录音笔按停，编号，放进信封。“我以前总担心自己记错。”她说，“这次不会了。”'],
          held:  ['雷声', '很多年后，她仍然不能在下雨天关灯睡觉。别人问起，她只说那年住过一栋老房子，地下室里，听不见雷，也听不见人。'],
          far:   ['第一场雨之后', '她抱着大衣匆匆上了第一班车。你们谁也没有说再见，都以为对方会先开口。'] },
        gu: {
          love:  ['坏账', '她撕掉最后一页账，任风把碎纸吹过草坪。“二十年，头一回亏得这么彻底。”她把手放进你的口袋，“别想还，我不收。”'],
          trust: ['对等条款', '她伸出手，和你郑重地握了一下。“合作愉快。”走出几步又折回来，把一把钥匙放进你掌心，“附件，忘了给你。”'],
          cling: ['应收未收', '她说得很体面：有空联系。可是每个月的同一天，你都会收到一封没有内容的信，寄件人一栏，字迹工整得像在发抖。'],
          hurt:  ['清算', '她把镜片擦得很亮，亮得看不见眼睛。“每一笔我都记着。”她合上公文包，“不急。利息，我按天算。”'],
          held:  ['遗漏事项', '账本停在那一晚，后面全是空白。审计的人问起缺掉的几页，她看着自己的手腕，说：“那几天，不在账上。”'],
          far:   ['两清', '她核对了一遍，确认你们互不相欠。这本该是好消息，她走的时候却停了一下，像发现哪里少算了一项。'] },
        xu: {
          love:  ['独家', '她删掉写了一周的稿子，合上电脑，把风衣分给你一半。“标题我想好了，”她在你耳边说，“但这一篇，只发给你一个人。”'],
          trust: ['匿名来源', '她给你留了一个从不给人的号码。“出了事，打这个。”她竖起衣领走进雾里，又回头补了一句，“没出事，也可以打。”'],
          cling: ['追踪报道', '你总觉得街角有人。有一天你忽然回头，她站在报刊亭旁，风衣湿透，第一次没有躲。“我查了很久，”她说，“还是没查出来，我为什么走不开。”'],
          hurt:  ['头版', '三天后，《雨夜老宅》登了出来。没有你的名字，但每一句都认得你。文末写着：本文作者即当事人。'],
          held:  ['失联七十二小时', '警车来得比晨光早。她从地下室走上来，眯着眼，第一句话不是求救，是问：“今天几号？我要记下来。”'],
          far:   ['无可奉告', '她在你开口之前就摇了摇头，竖起衣领走了。你后来翻过很多天的报纸，没有找到一个字。'] },
        jiang: {
          love:  ['四手联弹', '临走前她又坐回琴边，拍了拍身旁的位置。“那一小节，我一个人永远弹不完。”你不会弹，她便握着你的手，把最后一个音按到了天亮。'],
          trust: ['为自己而奏', '她把那个装着钱的信封原样退了回去，然后弹了一首谁也没点过的曲子。弹完，她朝你鞠了一躬：“谢谢你教我，可以不问别人想听什么。”'],
          cling: ['延音踏板', '你走后，琴声还在。同一首，同一个小节，一遍又一遍，踏板始终没有松开，好像只要声音不断，你就还没有走远。'],
          hurt:  ['断弦', '她弹到一半停了，合上琴盖，很轻。“我以为，只要够好，就不会被这样对待。”她看着自己的手，“原来不是我不够好。”'],
          held:  ['休止符', '那架琴再也没有响过。有人说调音师来看过，弦都好好的。坏掉的，是她听见自己名字时，指尖会发抖的那个地方。'],
          far:   ['背景音乐', '她冲你笑了笑，像对每一位客人那样。你走出很远才想起来，一整晚，你都没有问过她弹的是什么。'] },
        su: {
          love:  ['开瓶即饮', '她把酒窖里那瓶最老的抱了出来，在车前盖上磕开。“留着干什么？”她灌了一口，又来吻你，“好东西就该今天喝完，明天再酿。”'],
          trust: ['真年份', '她撕掉所有假酒标，当着你的面，一瓶一瓶写上真的。写到最后一瓶，她写下今年：“这瓶不卖。等你回来开。”'],
          cling: ['宿醉', '她笑着说自己从不等人。可是每到下雨的晚上，酒窖的灯就亮着，桌上两只杯子，一只满的，一只也满的。'],
          hurt:  ['酸败', '她晃了晃杯子，闻了闻，倒进水槽。“开坏了。”她说，也不知是说酒，还是说别的，“可惜了这么好的年份。”'],
          held:  ['封瓶', '她后来仍然爱笑，只是再也不下酒窖。她说那里太暗，关上门以后，连香气都像在喊人。'],
          far:   ['试饮', '她朝你举了举杯：“下次来，挑瓶贵的。”你们都知道，这种话不需要兑现。'] },
        wen: {
          love:  ['未记录', '她把整本笔记投进壁炉，火光映着她没戴眼镜的脸。“里面有一页写你，写了十一遍，每遍都不对。”她靠在你肩上，“算了，你自己来告诉我。”'],
          trust: ['知情同意', '她逐一找到每位宾客，把写着她们的那页亲手还回去。最后走到你面前，递来一支笔：“这一页，我想和你一起写。”'],
          cling: ['移情', '她比谁都清楚这叫什么，也比谁都清楚该怎么处理。她写好了整套方案，签上名，然后仍然每晚坐在你坐过的那把椅子上。'],
          hurt:  ['诊断', '“你不是不懂别人的拒绝。”她把笔记翻到你那一页，声音平静，“你只是听见了，然后选择继续。”她把那一页撕下来，留在了桌上。'],
          held:  ['第一视角', '她后来写了一篇很有名的论文，关于被困住的人如何计算时间。没有人知道，附录里那位不具名的受访者，就是她自己。'],
          far:   ['旁观者', '她合上笔记，朝你点点头。你永远不会知道那一页写了什么，也永远会偶尔想起来。'] },
        lu: {
          love:  ['卸甲', '她把整串钥匙放在门厅的桌上，一把也没有带。“这份工作我辞了。”她别扭地伸出手，等你牵，“以后只守一个人。兼职不接。”'],
          trust: ['平手', '她把值夜记录撕成两半，还给你一半。“有人问起，就说那晚我睡着了。”她扬了扬下巴，“下次较量，别让我。”'],
          cling: ['夜巡', '她说只是顺路。于是每天深夜，你窗下都有一阵很稳的脚步声，走过去，停一停，再走回来，从来不敲门。'],
          hurt:  ['出剑', '她只做了一件事：把那份精确到分钟的记录，交给了该交的人。“我警告过你，”她戴好手套，“这一步，我不让。”'],
          held:  ['失守', '她守了一辈子的门，最后被关在门里。获救那天她走得很稳，只是从那以后，她所有的屋子，都没有再装过锁。'],
          far:   ['交接班', '她在登记簿上写下你离开的时间，精确到分，然后合上。“慢走。”像对每一个从这扇门出去的人。'] }
      };
      const FATE_NAMES = { love: '同行', trust: '信任', cling: '放不下', hurt: '受伤', held: '被留下', far: '疏远' };

      function fateOf(c) {
        if (c.restrained) return 'held';
        const crossed = state.records.filter(x => x.type === 'transgression' && x.targetId === c.id).length, debts = openDebts(c.id).length;
        if (c.trust < 15 || debts >= 2 || (crossed && c.trust < 50) || crossed >= 3) return 'hurt';
        if (c.trust >= 72 && c.dependency >= 45 && c.intimacyCount > 0 && !debts && !crossed) return 'love';
        if (c.dependency >= 60 && c.dependency > c.trust) return 'cling';
        const privateCase = Object.entries(state.caseResults || {}).some(([id, result]) => result === 'private' && CASES.find(x => x.id === id)?.contact === c.id);
        if (c.trust >= (privateCase ? 55 : 62) && !debts) return 'trust';
        return c.dependency >= 60 ? 'cling' : 'far';
      }

      // 见过的结局单独保存，重新开始也不会丢
      const FATE_KEY = 'night_date_endings_v1';
      function seenFates() { try { return JSON.parse(localStorage.getItem(FATE_KEY)) || []; } catch (e) { return []; } }
      function markFate(key) {
        const seen = seenFates();
        if (!seen.includes(key)) { seen.push(key); try { localStorage.setItem(FATE_KEY, JSON.stringify(seen)); } catch (e) {} }
      }

      // 天亮以后：同一条路、同一栋老宅，变的是路上的人
      function artDawn(kind, id) {
        const umbrella = (x, y, s, c) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-46 0C-42-34 42-34 46 0c-8-6-16-6-23 0-7-6-16-6-23 0-7-6-16-6-23 0-7-6-15-6-23 0z" fill="' + c + '"/><path d="M0-27v78" stroke="#0c0a09" stroke-width="3"/></g>';
        const back = (x, y, s, hair) => '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')" fill="#0c0a09"><path d="M0-74c-11 0-15 9-14 18 1 8 4 13 8 16v7c-4 5-20 6-23 22l-6 52h12l2 34h16l2-30h6l2 30h16l2-34h12l-6-52c-3-16-19-17-23-22v-7c4-3 7-8 8-16 1-9-3-18-14-18z"/>' + (hair || '') + '</g>';
        const long = '<path d="M-15-60c-3 16-4 30-7 44h44c-3-14-4-28-7-44z"/>', bun = '<circle cx="0" cy="-78" r="8"/>', bob = '<path d="M-16-62c-2 10-2 16-1 22h34c1-6 1-12-1-22z"/>';
        const hair = { lin: bun, wen: bun, shen: bob, gu: bob, lu: '' }[id] ?? long;
        const people = {
          love: umbrella(196, 236, 1.5, '#7d3f3a') + back(174, 326, .92, hair) + back(222, 322, .98) + '<path d="M192 322q6 8 12 0" fill="none" stroke="#0c0a09" stroke-width="7" stroke-linecap="round"/>',
          trust: umbrella(122, 262, .92, '#0f0d0c') + back(122, 326, .74, hair) + umbrella(272, 260, .92, '#0f0d0c') + back(272, 326, .78),
          cling: umbrella(196, 252, 1.15, '#0f0d0c') + back(196, 334, 1),
          hurt: umbrella(196, 206, .34, '#0f0d0c') + back(196, 228, .3, hair) + '<g transform="rotate(158 250 352)">' + umbrella(250, 352, .9, '#7d3f3a') + '</g>',
          far: umbrella(196, 206, .4, '#7d3f3a') + back(196, 232, .34, hair)
        }[kind];
        const lit = kind === 'cling';
        return SVG_OPEN + '400' + SVG_FIT + '<defs><linearGradient id="nSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b3a42"/><stop offset=".42" stop-color="#8d6a52"/><stop offset=".56" stop-color="#e0b27c"/><stop offset=".58" stop-color="#2a221c"/><stop offset="1" stop-color="#12110f"/></linearGradient><linearGradient id="nRoad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a970" stop-opacity=".75"/><stop offset="1" stop-color="#d9a970" stop-opacity=".05"/></linearGradient></defs><rect width="390" height="400" fill="url(#nSky)"/>' +
          '<path d="M250 230v-96l16-22h20V88h12v24h34l18 22v96z" fill="#171210"/><path d="M0 230c30-22 52-14 74-30s46 12 66 30zM350 230c8-20 24-30 40-34v34z" fill="#1d1613"/>' +
          [[266, 146], [292, 146], [318, 146], [266, 184], [318, 184]].map(([x, y], k) => '<rect x="' + x + '" y="' + y + '" width="13" height="19" fill="' + (lit && k === 1 ? '#f3d3a0' : '#2b211b') + '"/>').join('') +
          (lit ? '<path d="M294.500 165c0-6 2-7 4-7s4 1 4 7z" fill="#171210"/><circle cx="298.500" cy="155" r="2.500" fill="#171210"/>' : '') +
          '<path d="M186 230h22l110 170H70z" fill="url(#nRoad)"/>' + people + '</svg>';
      }

      // 八个人的心事：各三段，信任到了才开口；第一段怎么答，她在第三段会记得
      const STORY_NEED = [55, 68, 80];
      const STORIES = {
        lin: [
          { title: '没有窗的房间', text: '她摊开一张旧图纸，指着角落里最小的一格：“这是我在事务所的位置。三年了，我替他们画过两百多扇窗，这一格一直没有。没人忘记，是我自己没敢画。”',
            choices: [['把铅笔递给她', '她握着笔停了很久，落下一道很短的线。“先画一扇小的，”她说，“能看见雨就行。”'], ['“那来我这边看雨。”', '她把椅子挪过来，挪了三次，才挪到你说的那个位置。“……从这里看，是比图纸上宽。”']] },
          { title: '被改掉的署名', text: '“老宅的修缮方案是我做的。”她把封面翻给你看，署名那一行贴着白纸条，“父亲说，写我的名字，客户会不放心。我说好。我什么都说好。”',
            choices: [['“你自己想怎么写？”', '她揭开纸条，揭得很慢，怕弄破底下的字。底下是空的。她忽然笑了：“原来是等我自己来填。”'], ['念一遍她的名字', '你念得很轻。她低着头，像在听一间空房子里的回声。“再念一次，”她说，“我想记住它有多长。”']] },
          { title: '第一扇门', echo: ['她带来了一张新图纸。那天你递来的铅笔，已经短了一截。', '她带来了一张新图纸。窗边画着两把椅子，正是那晚你们看雨的位置。'], text: '“我回绝了家里的下一个项目。电话里我说了‘不’，说完手一直在抖。”她把图纸推到你面前，门的位置还空着，“这扇门，我想听听你的，但由我来画。”',
            choices: [['“朝你想去的地方开。”', '她画了一扇向外开的门。画完看了很久，才小声说：“我以前总在算，别人从哪边进来。”', '图纸右下角，第一次写着她自己的名字。'], ['“留一把钥匙给我。”', '她在门边画了一枚很小的钥匙，又把它涂黑，涂得很仔细。“好，”她说，“只画了一把。”', '那枚涂黑的钥匙，她后来真的配了出来，放在你手心里。']] }
        ],
        shen: [
          { title: '第七遍名单', text: '她把手机屏幕转向你，是一份展览名单。“我改了七遍。每一遍都把自己排在最后，然后删掉。”她飞快地把屏幕按灭，“别人问起来，我就说我是来帮忙的。”',
            choices: [['“把第一遍给我看看。”', '第一遍里，她的名字排在第三个。她看着那一行，像看见一个很久没联系的朋友：“那天，我胆子好大。”'], ['“我会去看你的画。”', '她愣了一下，把手机捂在胸口。“你要是真的来，”她说，“就站在最左边那幅前面。别出声，我会知道。”']] },
          { title: '不敢出声的那年', text: '“以前有人当着一屋子人，说我的画像没睡醒。大家都笑，我也笑了。”她转着录音笔，“从那以后，我就把话都录下来。万一哪天需要证明，我不是自己想多了。”',
            choices: [['“你没有想多。”', '她张了张嘴，没有说出话，先红了眼睛。过了一会儿，她把录音笔调头，对着自己，录下了你这一句。'], ['陪她一起安静一会儿', '你什么也没说。雨下了大半首曲子那么久，她的肩膀才慢慢落下来：“……原来不出声，也可以不是害怕。”']] },
          { title: '最左边那幅', echo: ['“我把名单交上去了，用的是第一遍。”她说得很快，像怕自己反悔。', '“最左边的位置，他们给我了。”她说得很快，像怕自己反悔。'], text: '她从画筒里抽出一张小画：雨夜，一扇亮着的窗，窗里两个影子，靠得很近，但看不清脸。“还没有名字。我想在今晚取好。你说，我听着。”',
            choices: [['“你来取，我记着。”', '她想了很久，凑到你耳边说了两个字，又退开，耳朵全红了。“不许告诉别人。开展那天，他们自己会看见。”', '开展那天，她站在自己的画旁边，没有躲。'], ['“叫《别关灯》。”', '她低头把三个字写在画背后，一笔一划。写完吹了吹墨：“那你要记得。以后……别关灯。”', '那幅《别关灯》没有卖。它挂在你们都看得见的地方。']] }
        ],
        gu: [
          { title: '一笔算不清的账', text: '“你知道那笔保证金去哪了吗？”她把账本推过来，翻到最旧的一页，“我母亲的手术费。补上只用了四十天。可从那以后，每个人看我，都像在看那四十天。”',
            choices: [['合上账本', '你把账本合上，推回她手边。她盯着封皮看了很久：“你是第一个没有往后翻的人。”'], ['“你母亲现在好吗？”', '她像被问住了。算了十年数字的人，没有准备过这一题。“……好。她问我，为什么总不回去吃饭。”']] },
          { title: '她留的后手', text: '她从袖口抽出一张折好的纸，放在桌上：“这是我准备用来对付你的。收集了很久，字字属实。”她抬起眼，“我本来打算，在你第一次食言的时候用。”',
            choices: [['不打开，还给她', '她把纸一折再折，折到不能再小，扔进了烛火。“亏了，”她看着灰说，语气却很轻，“这笔我认亏。”'], ['“那就一直留着。”', '她怔了怔，笑出声来，是那种没有算过的笑。“你真是……”她把纸收回袖口，“好。押在我这儿，利息按天算。”']] },
          { title: '不必对账', echo: ['“上次你合上了账本。”她说，“我回去想了三天，想不出你图什么。”', '“我回去吃饭了。”她说，“母亲问，是谁提醒我的。我没有说，她就笑。”'], text: '她今晚没带账本，两手空空地坐在你对面，像不太习惯。“我把那四十天，原原本本写给了董事会。结果怎样，我没算。”她停了一下，“我第一次不知道下一步是什么。”',
            choices: [['“那就先别走下一步。”', '她靠进椅背，闭上眼睛。烛火烧短了一截，她才开口：“原来不算账的时候，时间是这么长的。”', '董事会的回信到了。她拆开前先看了你一眼，然后发现，输赢都没有那么重。'], ['把手放在她手心里', '她低头看着你的手，下意识想掂一掂分量，又停住了。她合拢手指：“这个不入账。”', '她换了一本新账本。第一页只写了你的名字，后面没有数字。']] }
        ],
        xu: [
          { title: '撤掉的那一版', text: '“两年前我写过一篇稿子。上线四十分钟，撤了。”她用拇指反复擦着镜头盖，“信我的那个人，因此丢了工作。她没有怪我。她说，你以后别再写真名了。”',
            choices: [['“她叫什么名字？”', '她看了你很久，第一次没有反问你为什么想知道。她把那个名字说了出来，声音很稳，像终于把它登了出去。'], ['“所以你才怕留下把柄。”', '“不是怕，”她说完，自己先停住了，“……是怕。怕下一个因为我倒霉的人，坐得离我太近。”她没有把椅子挪开。']] },
          { title: '关掉的三个设备', text: '她把手机、录音器、一枚纽扣大小的东西，一件件摆在桌上，全都关了。“从进这栋宅子起，你说过的每句话我都存着。”她把手收回去，“现在没有了。你可以问我一个问题。”',
            choices: [['“你查到想要的了吗？”', '“查到了。”她说，“然后发现那不是我想要的。”她把那枚纽扣推给你，“这个你留着。算我的押金。”'], ['“你冷不冷？”', '她准备了十几种回答，没有一种用得上。过了好一会儿，她把手放进你外套的口袋里：“……这题超纲了。”']] },
          { title: '署真名的稿子', echo: ['“我找到她了。那个名字，你问过的。”她把一封回信放在你面前，信封是拆开的。', '“我坐近了，你也没有倒霉。”她说得像一条需要反复核实的消息。'], text: '她拿出一份打印稿，是写这栋老宅的。你在里面找了一遍，没有看见自己。“所有人都化了名，只有你，我整段删了。”她把笔帽咬开，“最后一行，还差署名。”',
            choices: [['“写你自己的。”', '她写得很快，写完却没有立刻合上笔。“两年了，”她说，“我都快忘了这三个笔画怎么连。”', '稿子登了出来，署的是真名。这一次没有人撤掉它。'], ['“删掉的那段，念给我听。”', '她把灯拧暗，念得很慢，念到一半就念不下去了。“剩下的不登，”她把纸折起来放进你手里，“只有一份，孤本。”', '那段没有登出的文字，折痕已经快磨破了。你们都没有再复印一份。']] }
        ],
        jiang: [
          { title: '弹错的那个音', text: '她反复弹同一小节，每次都在同一个地方停下。“毕业那场，我在这里弹错了。台下很安静，没有人听出来。”她按着那个键不放，“可我听了七年。”',
            choices: [['“弹错的那版，我想听。”', '她把错的那个音弹了出来，很重。余音散完，她眨了眨眼：“……好像，也没有那么难听。”'], ['在她旁边坐下', '琴凳很窄，你们的肩挨着。她重新起头，到了那一小节，没有停。直到最后一个音落下，她才发现自己过去了。']] },
          { title: '替人传过的话', text: '“我收过一笔钱，替人带了一句话。”她没有看你，“就一句。第二天，那个人就从这里搬走了。我一直没敢问，那句话是什么意思。”她把一只信封放在琴盖上，“钱我一分没动。”',
            choices: [['陪她把信封寄回去', '她写地址写了三遍。封口的时候，她说：“以后谁再让我带话，我就请他自己来说。”'], ['“你当时一定很害怕。”', '她忽然哭了，哭得很小声，像怕吵到谁。你没有劝她停。雨声替她垫着，一直垫到她自己擦干了脸。']] },
          { title: '不为谁弹的曲子', echo: ['“那个弹错的音，我把它写进去了。”她翻开一页手写的谱子。', '“我把琴凳换了一张宽一点的。”她拍了拍身边，翻开一页手写的谱子。'], text: '谱子上没有标题，也没有写给谁。“以前我弹琴，总在看谁皱了眉，谁想走。这一首，我写的时候什么都没有看。”她把手放上琴键，又回头，“你想听吗？不想也没关系。我还是会弹完的。”',
            choices: [['闭上眼睛听', '你听见那个“错”的音，稳稳地待在它该在的地方。弹完她没有问你好不好听。她自己知道。', '那首曲子后来有了标题，是她自己的名字。'], ['替她翻谱', '翻到最后一页，纸是空的。她没有停，照着空白一直弹下去，弹给你看，也弹给她自己。', '她的谱子总在最后留一页空白。她说，那一页是你翻的。']] }
        ],
        su: [
          { title: '改过的年份', text: '她拎出一瓶酒，用指甲慢慢揭开酒标。“这瓶不是八二年的。我爸去世那年，窖里的好酒被人搬空了，我就自己写了标签。”她笑着，手却没停，“客人喝得可高兴了。没人知道，里头装的是我硬撑。”',
            choices: [['“开了它，就喝这个年份。”', '她愣了愣，拔开瓶塞。酒有点涩。她喝了一口，又一口：“这才是那一年的味道。骗了别人这么久，倒把自己也骗了。”'], ['“你撑得很漂亮。”', '她的笑停在脸上，慢慢变成了另一种。“嘴这么甜，”她碰了碰你的杯子，声音低下来，“……再说一遍，我没听够。”']] },
          { title: '一个人的饭', text: '厨房里只亮着一盏灯。她在下面，只下了一碗。“我请过上千人喝酒，可没有请谁吃过饭。”她用筷子搅着，没有回头，“酒桌上的人散了就散了。饭桌上的，走了会难受。”',
            choices: [['再拿一副碗筷', '她把一碗面分成两碗，分得很认真，连葱花都数过。“不够吃，”她说，“下回我多下点。”说完自己愣了：她说了下回。'], ['“我不急着走。”', '她把火关小，靠着灶台看你。面坨了，谁也没有动。“那你慢慢坐，”她说，“这盏灯，我一个人的时候从来不关。”']] },
          { title: '真的那一瓶', echo: ['“上回那瓶涩的，我把标签重写了。”她说，“写的是真年份。”', '“你说我撑得漂亮，我记着呢。”她说，“可今天我不想撑。”'], text: '她从最里面那格取出一瓶落满灰的酒，没有标签。“这是唯一没被搬走的。我爸说，等我遇见值得的人再开。”她把开瓶器放在你手里，手有一点凉，“我想了一路，要不要说是八二年的。”',
            choices: [['“留着，等你真想开的那天。”', '她抱着那瓶酒，笑得眼睛都湿了。“傻子，”她说，“值得的人才会这么说。”酒放了回去，灰上留着两个人的指印。', '那瓶酒一直没开。灰上的指印，她不许任何人擦。'], ['一起打开它', '瓶塞发出很轻的一声，像谁叹了口气。酒已经淡了，几乎只剩水的味道。她喝完，把头靠在你肩上：“刚刚好。”', '空瓶子摆在饭桌上，插着花。桌边永远是两副碗筷。']] }
        ],
        wen: [
          { title: '合不上的本子', text: '“你们每个人我都写了。”她把本子放在桌上，用手压着，“谁在说谎，谁在难过，写得很准。昨晚我从头读了一遍，发现有一个人，一个字也没有。”她顿了顿，“我自己。”',
            choices: [['“那我来问，你来答。”', '你问了三个问题。第三个她答了很久，答完才发现你没有记笔记。“原来被人听，”她说，“是这个感觉。会有点站不稳。”'], ['替她把本子合上', '她的手还压在封面上，你的手盖了上去。她没有抽开。“职业习惯，”她轻声说，“我正在分析你为什么这样做。……算了，不分析了。”']] },
          { title: '没有同意的人', text: '“我写他们，没有问过他们愿不愿意。”她翻到折角的一页，“我以前告诉自己，这叫观察。其实是偷。我偷了别人最难过的样子，还替它们润了色。”',
            choices: [['“一个一个去问。”', '她列了一张名单，第一个写的是你。“那么，”她坐直了，像第一次见面那样认真，“我写过你。你愿意留下吗？”'], ['陪她把那些页撕下来', '撕到第七页，她停下来看了一眼，又继续。纸片落了一地。“奇怪，”她说，“我以为会心疼，却觉得手变轻了。”']] },
          { title: '第一人称', echo: ['“你那天问我的第三个问题，我后来又答了一遍。”她说，“写下来的。”', '“那天之后，我没有再分析过你。”她说，“忍得很辛苦。”'], text: '她递来一页纸，字迹比平时乱得多。开头是“我”。“我教了十几年别人怎么说‘我感到’，今晚是第一次自己写。”她把脸转向窗，“你看的时候，别看我。”',
            choices: [['读完，说一句“谢谢你”', '她没有问你读懂了多少。玻璃上，她看见你把那页纸抚平，对折，还给她。她终于转回来：“不用谢。我也愿意。”', '她的新书只有一个主角，用的是第一人称。'], ['“我想听你自己念。”', '她念得磕磕绊绊，念到“我想留下”四个字时停住，抬头看你。后面还有半页，她没有再念。不需要了。', '那半页她一直没有念完。她说，留着，以后每年念一行。']] }
        ],
        lu: [
          { title: '最后一剑', text: '她握着一柄旧剑，手腕很稳。“决赛最后一剑，我看见对手的膝盖在抖，旧伤。只要攻下盘，我就赢。”她把剑尖慢慢放低，“我收了手，输了。所有人都说我怯场，我没有解释。”',
            choices: [['“那一剑，我看懂了。”', '她转过头，看了你很久，像在确认一个判定。然后她把剑立起来，剑柄贴近唇边，对你行了一个完整的礼。'], ['“你后悔吗？”', '“每天。”她答得很快，随后又慢下来，“……后悔没有告诉她，是我让的。不，是后悔没有问，她的膝盖好了没有。”']] },
          { title: '值夜的人', text: '“屋主付钱，让我记下这里每晚发生的事。”她把值夜本递给你，翻到你来的那一页。时间，地点，都在。可后面几页，越来越短，最后一页只有四个字：一切如常。“我漏记了很多，”她说，“都是关于你的。”',
            choices: [['“别为我丢了差事。”', '“差事而已。”她把本子拿回去，利落地合上，“我守门这么多年，第一次分清，是在替谁守。”'], ['在那页空白处写上名字', '你写下自己的名字，她接过笔，在旁边写了她的。两个名字挨着，像同一班岗。“这页，”她说，“我不交。”']] },
          { title: '卸下面罩', echo: ['“你说你看懂了那一剑。”她说，“我把录像翻出来，自己也看了一遍。”', '“我给她打了电话。”她说，“膝盖好了。她说，她一直知道。”'], text: '她把击剑面罩放在桌上，面朝下。“我辞了值夜。今晚这栋房子里，没有一扇门归我管。”她站在你面前，两只手空着，不知道该放在哪里，“没有要守的东西，我不太会站了。”',
            choices: [['“那就坐下。”', '她坐得笔直，过了一会儿，背才慢慢靠上椅子。又过了一会儿，她睡着了。这是你第一次看见她睡着的样子，眉头是松的。', '她重新开始教人击剑。第一课教的是，怎么放下剑。'], ['抱住她', '她僵了三秒，你数着的。然后她把额头抵在你肩上，全部的重量，一点一点交了过来。“接住了？”她问。“接住了。”', '她还是习惯站在门边。只是现在，她站在门里面，和你一起。']] }
        ]
      };
      function storyOf(c) { return (state.stories && state.stories[c.id]) || { step: 0, picks: [], at: -1 }; }
      function storyReady(c) {
        const s = storyOf(c);
        return s.step < 3 && s.at !== phaseIndex() && c.trust >= STORY_NEED[s.step] && c.alert < 60 && !c.restrained && !openDebts(c.id).length;
      }
      function storyHint(c) {
        const s = storyOf(c);
        if (s.step >= 3) return '心事 3/3';
        const why = c.trust < STORY_NEED[s.step] ? '信任到 ' + STORY_NEED[s.step] + ' 她会开口' : c.restrained ? '先解开她' : openDebts(c.id).length ? '先还清欠她的' : c.alert >= 60 ? '等她放下警觉' : s.at === phaseIndex() ? '下个时段再听' : '她有话想说，和她独处时去听';
        return '心事 ' + s.step + '/3 · ' + why;
      }
      function storyText(id, k, picks) { const ch = STORIES[id][k]; return (ch.echo ? ch.echo[picks[0] ? 1 : 0] : '') + ch.text; }
      function openStory(charId) {
        const c = getChar(charId);
        if (!c || busy() || outOfTime() || !storyReady(c) || c.zone !== state.player.zone || state.characters.some(o => o.id !== charId && o.zone === c.zone)) return;
        const s = storyOf(c), k = s.step, ch = STORIES[charId][k];
        closeSheet('sheetAction');
        showMoment(artStory(charId, k), c.name + ' · ' + ch.title, storyText(charId, k, s.picks), null, true);
        // 没选之前可以退出，什么都不会发生
        const box = document.getElementById('momentChoices');
        ch.choices.forEach((o, i) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'opt'; b.innerHTML = '<span>' + o[0] + '</span><em>' + (i ? '更靠近你' : '更信你') + '</em>';
          b.addEventListener('click', () => pickStory(charId, k, i));
          box.appendChild(b);
        });
        document.getElementById('btnMomentClose').classList.add('hidden');
        box.firstChild.focus({ preventScroll: true });
      }
      function pickStory(charId, k, i) {
        const c = getChar(charId), s = storyOf(c), ch = STORIES[charId][k];
        if (s.step !== k || !advanceMinutes(20)) return;
        state.stories[charId] = { step: k + 1, picks: [...s.picks, i], at: phaseIndex() };
        bump(charId, i ? { trust: 3, dep: 7, alert: -6 } : { trust: 7, dep: 2, alert: -8 });
        addMemory(charId, '「' + ch.title + '」' + ch.choices[i][0].replace(/[“”]/g, '') + '。');
        addLog('【心事】' + c.name + '说起了「' + ch.title + '」。' + (k === 2 ? '她把最后一件心事也交给了你，往后更愿意配合你。' : ''), 'info');
        markAlbum('stories', charId + k);
        saveState(); renderUI();
        showMoment(artStory(charId, k), k === 2 ? c.name + '不再有事瞒着你' : c.name, ch.choices[i][1], null, true);
      }
      function rereadStory(charId, k) {
        const c = getChar(charId), s = storyOf(c);
        if (k >= s.step) return;
        const ch = STORIES[charId][k];
        showMoment(artStory(charId, k), c.name + ' · ' + ch.title, storyText(charId, k, s.picks) + '\n\n' + ch.choices[s.picks[k]][1],
          k + 1 < s.step ? { label: '下一段', run: () => rereadStory(charId, k + 1) } : null, true);
      }
      // 每人一件旧物，随三段心事慢慢变样
      function artStory(id, k) {
        const g = '#cda873', d = '#17110d', w = '#e9dcc4', L = (p, c, s) => '<path d="' + p + '" fill="none" stroke="' + (c || g) + '" stroke-width="' + (s || 2) + '" stroke-linecap="round" stroke-linejoin="round"/>', P = (p, f) => '<path d="' + p + '" fill="' + f + '"/>';
        const bowl = x => P('M' + (x - 34) + ' 262h68c-2 22-14 32-24 34h-20c-10-2-22-12-24-34z', '#8f4038') + L('M' + (x - 34) + ' 262h68', w) + L('M' + (x + 8) + ' 258l34-26M' + (x + 14) + ' 259l34-22', '#b98b58', 2.5) + '<g class="smoke">' + L('M' + (x - 6) + ' 248c-10-14 10-22 0-38', '#e9dcc4', 1.5) + '</g>';
        const art = {
          lin: () => P('M92 142h206v154H92z', '#d8c9ab') + L('M112 162h166v114H112zM196 162v60h-84M196 222v16M196 262v14M278 222h-52', '#5b4632', 3) + (k > 0 ? L('M112 240v24', '#c08a3c', 7) + L('M150 162h28', '#c08a3c', 7) : '') + (k > 1 ? P('M196 238v24L256 292V208z', 'rgba(240,190,100,.55)') + L('M196 262l22-16', '#7d3f3a', 4) + '<circle cx="236" cy="250" r="5" fill="#17110d"/>' : '') + '<g transform="rotate(' + (24 - k * 8) + ' 306 240)">' + P('M302 170h9v' + (96 - k * 18) + 'l-4.500 12-4.500-12z', '#7d3f3a') + '</g>',
          shen: () => (k > 1 ? P('M96 118h198v132H96z', '#26343b') + P('M154 140h82v88h-82z', '#d8a55c') + P('M170 228c0-40 6-52 14-52s13 12 13 52zM194 228c0-46 6-58 15-58s14 14 14 58z', d) + L('M96 118h198v132H96z', g, 5) : '') + '<g transform="translate(' + (k > 1 ? '0 0' : '0 -34') + ')">' + P('M124 270h142q8 0 8 8v14q0 8-8 8H124q-8 0-8-8v-14q0-8 8-8z', '#3a3733') + L('M150 278h64M150 285h64M150 292h64', '#77706a', 1.5) + '<circle cx="250" cy="285" r="5" fill="' + (k ? '#5b534c' : '#e0483c') + '"/></g>' + (k < 2 ? L(k ? 'M100 180c30 0 40-30 60-30s30 60 52 60 24-30 78-30' : 'M100 180h18l6-22 8 48 9-66 9 78 8-54 8 34 7-18h16l6-26 8 50 9-60 9 70 8-46 7 12h48', g, 2) : ''),
          gu: () => { const q = [15, 7, 0][k]; return L('M195 142v148M158 296h74', g, 5) + '<circle cx="195" cy="138" r="7" fill="' + g + '"/><g transform="rotate(' + q + ' 195 150)">' + L('M108 150h174', g, 4) + '</g>' + [[-1, 108, 150 - q * 1.5], [1, 282, 150 + q * 1.5]].map(a => '<g transform="translate(' + a[1] + ' ' + a[2] + ')">' + L('M0 0l-30 66M0 0l30 66', '#a98b5e', 1.5) + P('M-36 66h72c-6 18-20 24-36 24s-30-6-36-24z', '#7a5c33') + (a[0] > 0 ? (k < 2 ? P('M-22 48h44v18h-44zM-18 34h36v14h-36z', '#7d3f3a') : P('M0 62C-26 44-16 26 0 40 16 26 26 44 0 62z', '#a5483f')) : [0, 1, 2 - k].map((_, n) => '<ellipse cx="' + (n * 13 - 13) + '" cy="60" rx="11" ry="5" fill="' + g + '" stroke="#5b4326"/>').join('')) + '</g>').join(''); },
          xu: () => k < 2 ? P('M108 178h48l14-22h50l14 22h48v112H108z', '#2b2825') + L('M108 198h174M108 274h174', '#5c554d', 2) + '<circle cx="195" cy="234" r="42" fill="#100e0c" stroke="' + g + '" stroke-width="3"/>' + (k ? '<circle cx="195" cy="234" r="36" fill="#3a3531"/>' + L('M178 234h34', '#8b8073', 3) : '<circle cx="195" cy="234" r="27" fill="#2d4a58"/><circle cx="186" cy="224" r="8" fill="#cfe0e6" opacity=".8"/><circle cx="262" cy="188" r="4" fill="#e0483c"/>') + L('M108 186C60 210 70 280 96 296', '#7d3f3a', 5) : '<g transform="rotate(-5 195 220)">' + P('M116 124h146v172H116z', '#e2d6bf') + L('M134 148h84M134 170h110M134 184h110M134 198h104M134 212h110M134 226h70', '#8b7a62', 3) + L('M190 270c8-16 14-16 12-2s10-10 14-6 6 6 22-2', '#7d3f3a', 3) + '</g>' + '<g transform="rotate(34 280 250)">' + P('M274 178h12v78l-6 16-6-16z', '#2b2825') + '</g>',
          jiang: () => P('M156 128h78l32 168H124z', '#4a2d1c') + P('M168 146h54l18 108h-90z', '#20140d') + L('M156 128h78l32 168H124z', g, 2) + '<g transform="rotate(' + [26, 12, 0][k] + ' 195 262)">' + L('M195 262V' + (112 - k * 4), w, 3) + P('M184 172h22l-4 20h-14z', g) + '</g>' + L('M140 270h110', g, 1.5) + (k > 1 ? L('M40 196c60-34 90 26 150 0s100-30 160-4M40 210c60-34 90 26 150 0s100-30 160-4', g, 1.2) + [[72, 182], [112, 198], [286, 178], [326, 188]].map(a => '<ellipse cx="' + a[0] + '" cy="' + a[1] + '" rx="8" ry="6" fill="' + w + '" transform="rotate(-20 ' + a[0] + ' ' + a[1] + ')"/>' + L('M' + (a[0] + 7) + ' ' + a[1] + 'v-30', w, 2)).join('') : ''),
          su: () => (k === 1 ? '' : P('M' + (k ? 184 : 180) + ' 120h' + 24 + 'v44c0 10 18 16 18 34v98h-60v-98c0-18 18-24 18-34z', k ? '#33422e' : '#4d1d1e') + (k ? '<circle cx="190" cy="232" r="3" fill="#9aa58e"/><circle cx="204" cy="240" r="3" fill="#9aa58e"/>' : P('M166 212h52v48h-52z', '#d8c9ab') + P('M218 212v20l-22-20z', '#8a6a3f') + L('M176 240h30M176 250h20', '#7d3f3a', 3))) + (k ? bowl(k === 1 ? 150 : 96) + bowl(k === 1 ? 246 : 276) : L('M270 250c0 22 8 28 18 28s18-6 18-28zM288 278v18M276 296h24', w, 2) + P('M272 260h32c-2 12-8 16-16 16s-14-4-16-16z', '#7d2f33')),
          wen: () => k === 0 ? '<g transform="rotate(-6 195 230)">' + P('M122 168h146v124H122z', '#5a2d2a') + P('M122 168h16v124h-16z', '#3a1b1a') + L('M150 168v124', g, 1.5) + P('M126 292h142v6H126z', '#d8c9ab') + '</g>' + L('M236 150l54 96', g, 5) : P('M195 170c-30-18-70-18-104-8v122c34-10 74-10 104 8 30-18 70-18 104-8V162c-34-10-74-10-104 8z', '#e2d6bf') + L('M195 170v122', '#8b7a62', 2) + (k === 1 ? L('M108 184c24-6 48-4 70 4M108 202c24-6 48-4 70 4M108 220c24-6 48-4 70 4M108 238c24-6 40-4 52 0', '#8b7a62', 3) + P('M212 176l22-8 8 24-10 14 12 22-8 24 6 26c-14 2-24 6-30 10z', '#17110d') + P('M296 268l26 6-10 22-24-8zM66 276l20-6 8 20-22 6z', '#e2d6bf') : L('M252 194v64M236 194h32M236 258h32', '#7d3f3a', 5) + L('M108 190c24-6 48-4 70 4', '#8b7a62', 2)),
          lu: () => { const mask = '<g transform="translate(' + (k > 1 ? '118 262) rotate(96) scale(.62' : (k ? 250 : 195) + ' 220) scale(' + (k ? .8 : 1)) + ')">' + P('M0-84c44 0 58 32 54 74-4 44-26 78-54 86-28-8-50-42-54-86-4-42 10-74 54-74z', '#1f1d1b') + L('M-46-30h92M-50-10h100M-48 10h96M-42 30h84M-32 50h64M-30-62v116M-10-78v150M10-78v150M30-62v116', '#8f8a80', 1.6) + L('M0-84c44 0 58 32 54 74-4 44-26 78-54 86-28-8-50-42-54-86-4-42 10-74 54-74z', g, 3) + '</g>'; return mask + '<g transform="rotate(' + [38, 14, 90][k] + ' ' + [195, 130, 230][k] + ' ' + [220, 220, 288][k] + ')">' + L(['M195 90v196', 'M130 104v176', 'M230 200v170'][k], '#dfe3e4', 3) + '</g>' + (k > 1 ? L('M262 150c-30 20-30 50 0 60M262 150c30 20 30 50 0 60', '#7d3f3a', 2) + '<circle cx="262" cy="222" r="11" fill="none" stroke="' + g + '" stroke-width="5"/>' + L('M262 233v34M262 256h12M262 266h12', g, 5) : ''); }
        }[id]();
        return SVG_OPEN + '400' + SVG_FIT + '<defs><radialGradient id="stGlow" cy=".5"><stop stop-color="' + ['#7a5231', '#96683c', '#b9834a'][k] + '"/><stop offset="1" stop-color="#1a120d"/></radialGradient></defs><rect width="390" height="400" fill="url(#stGlow)"/><g stroke="#f3e3c6" stroke-opacity=".12">' + RAIN + '</g><path d="M0 298h390v102H0z" fill="#120d0a"/><path d="M0 298h390" stroke="#cda873" stroke-opacity=".5"/><ellipse cx="195" cy="300" rx="150" ry="7" fill="#000" opacity=".45"/>' + art + '</svg>';
      }

      function showFate(index) {
        const c = state.characters[index], kind = fateOf(c), [title, text] = ENDINGS[c.id][kind], next = state.characters[index + 1];
        markFate(c.id + ':' + kind);
        const caseEntry = CASES.find(x => x.contact === c.id), caseResult = caseEntry && state.caseResults ? state.caseResults[caseEntry.id] : null;
        const caseText = kind === 'hurt' || kind === 'held' ? '' : caseResult === 'private' ? caseEntry.reply : caseResult === 'public' ? caseEntry.ending : '';
        const storyText = (kind === 'love' || kind === 'trust') && storyOf(c).step === 3 ? STORIES[c.id][2].choices[storyOf(c).picks[2]][2] : '';
        showMoment(kind === 'held' ? artChair(true) : artDawn(kind, c.id), c.name + ' · ' + title, text + (storyText ? '\n' + storyText : '') + (caseText ? '\n' + caseText : ''),
          next ? { label: '下一位：' + next.name, run: () => showFate(index + 1) } : null, true);
        renderFateList();
      }
      function renderFateList() {
        const seen = seenFates(), box = document.getElementById('endingEpilogues');
        box.innerHTML = '';
        state.characters.forEach((c, i) => {
          const kind = fateOf(c), b = document.createElement('button');
          b.type = 'button'; b.className = 'opt fate';
          b.innerHTML = '<img class="face" src="' + ASSETS.chars[c.id] + '" alt="" /><span>' + c.name + '<small>' + ENDINGS[c.id][kind][0] + '</small></span><em class="' + (kind === 'hurt' || kind === 'held' ? 'rose' : '') + '">' + FATE_NAMES[kind] + '</em>';
          b.addEventListener('click', () => showFate(i));
          box.appendChild(b);
        });
        document.getElementById('endingCount').textContent = '你见过 ' + seen.length + ' / 48 个结局。它们取决于信任、依赖，以及你是否守住了她的边界。';
      }
      function openEndingModal() {
        const route = computeRouteEval();
        markAlbum('endings', route.title);
        document.getElementById('endingTitle').textContent = route.title;
        document.getElementById('endingSummary').textContent = route.desc + (plotEpilogue() ? '\n' + plotEpilogue() : '');
        renderFateList();
        document.getElementById('btnLoopEnd').classList.toggle('hidden', !state.dawnEnded);
        document.getElementById('loopEndNote').textContent = state.dawnEnded ? loopHint() : '';
        document.getElementById('endingModal').classList.remove('hidden');
      }

      function openNightReport() {
        if (busy()) { showToast('请先结束当前谈话', 'warn'); return; }
        const nextPhase = state.phase === 'night' ? 'day' : 'night';
        const nextNight = state.phase === 'night' ? state.night + 1 : state.night;
        // 退回再打开时，天气与事件不变
        const nextMod = NIGHT_MODIFIERS.find(m => m.id === state.pendingMod) || NIGHT_MODIFIERS[Math.floor(Math.random() * NIGHT_MODIFIERS.length)];
        state.pendingMod = nextMod.id;
        const evt = NIGHT_EVENTS.find(e => state.pendingEvent === e.id && (!e.when || e.when())) || pickEvent();
        state.pendingEvent = evt.id;
        pendingNextPhase = { nextPhase, nextNight, nextMod };
        saveState();

        const restrained = state.characters.filter(c => c.restrained);
        const activeDebts = state.records.filter(r => r.type === 'debt' && !r.resolved).length;
        const activeLev = state.records.filter(r => r.type === 'leverage' && !r.resolved).length;
        document.getElementById('reportTitle').textContent = state.phase === 'night' ? dayLabel() + '结束了' : '天色将暗';
        const facts = [];
        if (state.quest) facts.push((state.quest.done ? '已完成委托' : '换时段后委托到期') + ' · ' + getChar(state.quest.charId).name + ' · ' + state.quest.label);
        if (restrained.length) facts.push('<span class="rose">' + restrained.map(c => c.name).join('、') + '仍被限制在地下室</span>');
        if (state.phase === 'night') state.characters.forEach(c => {
          const pen = debtPenalty(c.id);
          if (pen.count) facts.push('<span class="rose">' + c.name + '的债务过夜：信任 -' + pen.trust + '，警觉 +' + pen.alert + '</span>');
        });
        const waiting = state.characters.filter(c => c.craving);
        if (waiting.length) facts.push('<span class="brass">' + waiting.map(c => c.name).join('、') + '还在等你回应</span>');
        if (liveEnvy()) facts.push('<span class="brass">' + getChar(state.envy.id).name + '还在为' + getChar(state.envy.about).name + '吃醋</span>');
        if (liveInvite()) facts.push('<span class="brass">' + getChar(state.invite.id).name + (state.invite.knock ? '还没等到你回房间' : '还在' + (ROOMS[state.invite.zone].isPersonal ? '她的房间' : ROOMS[state.invite.zone].name) + '等你') + '</span>');
        if (state.threat) facts.push('<span class="rose">还没答复' + getChar(state.threat.id).name + '，她会把你和' + getChar(state.threat.about).name + '的事说出去</span>');
        facts.push('未结债务 ' + activeDebts + ' · 把柄 ' + activeLev + ' · 证物 ' + state.discoveredClues.length + '/' + Object.keys(ROOM_CLUES).length);
        facts.push('接下来：' + nextMod.label + '。' + nextMod.desc);
        document.getElementById('reportBody').innerHTML =
          '<p class="soft" style="margin:8px 0 18px">' + facts.join('<br>') + '</p>' +
          '<div class="rule" style="padding:16px 0 8px"><h3 class="serif" style="font-size:calc(18px * var(--fs))">' + evt.title + '</h3><p style="margin-top:6px">' + evt.text + '</p></div>';

        const choiceBox = document.getElementById('reportEventChoices');
        choiceBox.innerHTML = '';
        evt.choices.forEach(ch => {
          const b = document.createElement('button');
          const label = eventChoiceText(ch.label);
          const m = label.match(/^(.*?)（(.*)）$/);
          b.type = 'button'; b.className = 'opt';
          b.innerHTML = '<span>' + (m ? m[1] + '<small>' + m[2] + '</small>' : label) + '</span>';
          b.addEventListener('click', () => { ch.apply(); markAlbum('events', evt.id); if (!state.seenEvents) state.seenEvents = []; state.seenEvents.push(evt.id); state.pendingEvent = null; state.pendingMod = null; confirmNightNext(); });
          choiceBox.appendChild(b);
        });
        document.getElementById('nightReportModal').classList.remove('hidden');
      }

      function confirmNightNext() {
        if (!pendingNextPhase) return;
        const { nextPhase, nextNight, nextMod } = pendingNextPhase;
        if (nextPhase === 'day') {
          state.characters.forEach(c => {
            const pen = debtPenalty(c.id);
            if (!pen.count) return;
            c.trust = clamp100(c.trust - pen.trust); c.alert = clamp100(c.alert + pen.alert);
            checkEvolution(c);
            addLog('【债务发酵】' + c.name + '记着你的 ' + openDebts(c.id).length + ' 笔违约，信任 -' + pen.trust + '、警觉 +' + pen.alert + '。', 'danger');
            pushIncomingDm(c.id, '你答应过我的事没有做到。在你给我一个交代之前，别指望我还像之前那样配合。');
          });
        }
        settleCravings();
        (state.afterglow || []).forEach(id => { if (getChar(id) && !openDebts(id).length) { if (getChar(id).echoDm) ECHO[id].dm.split('|').forEach(x => pushIncomingDm(id, x)); else pushIncomingDm(id, state.shirt === id ? AFTER[id].dm : MORNING[id]); } if (getChar(id)) getChar(id).echoDm = false; });
        settleShirt();
        // 门外那一次之后，两个人各发来一句
        const pairDm = (state.doorDm || []).map(getChar);
        if (pairDm.length === 2 && pairDm.every(Boolean)) pairDm.forEach((c, k) => { if (!openDebts(c.id).length && !(state.afterglow || []).includes(c.id)) pushIncomingDm(c.id, DOOR[c.id].dm(pairDm[1 - k].name)); });
        state.doorDm = null;
        state.afterglow = [];
        settleAlert();
        const endedPhase = phaseIndex();
        state.phase = nextPhase; state.night = nextNight; state.minutes = 0; state.patrolDebt = 0; state.modifierId = nextMod.id;
        state.lockedRooms = { study: false, basement: false, balcony: false };
        if (nextPhase === 'day') {
          state.characters.filter(c => c.restrained).forEach(c => {
            addRecord('transgression', 'player', c.id, '跨晚滞留：' + c.name + '在地下室限制状态过夜。');
            c.alert = Math.min(100, c.alert + 15); checkEvolution(c);
          });
        }
        addLog('【时段推进】' + dayLabel() + '（' + nextMod.label + '）。', 'info');
        settleOrders(endedPhase);
        settleEnvy(endedPhase);
        arriveGuests();
        applyRuleEffects();
        raiseCravings();
        raiseThreat();
        raiseInvite(); raiseChat();
        Object.keys(state.hiddenCache || {}).forEach(zid => {
          if (!state.hiddenCache[zid] || zid === 'room_player' || !ROOMS[zid] || !ROOMS[zid].owner) return;
          const owner = getChar(ROOMS[zid].owner);
          if (owner && owner.trust < 55 && Math.random() < 0.25) {
            owner.alert = clamp100(owner.alert + 6);
            bumpRumor(5, '私室异样');
            pushIncomingDm(owner.id, '我回房间时觉得东西被人动过……你进来过吗？');
            addLog('【私室异样】' + owner.name + '似乎察觉「' + ROOMS[zid].name + '」里多出了什么，警觉上升。', 'warn');
          }
        });
        bumpRumor(-6);
        state.quest = null;
        evaluateBadges();
        pendingNextPhase = null;
        document.getElementById('nightReportModal').classList.add('hidden');
        updateRainAcoustics(); playTone('ok'); saveState(); renderUI();
        startArrival();
        state.chance = null; state.chanceRolls = null;
        rollRoomChance(true);
        if (nextPhase === 'day') startChapter();
        if (nextPhase === 'day' && nextNight >= 7 && !state.dawnEnded) {
          state.dawnEnded = true;
          evaluateBadges();
          saveState();
          openEndingModal();
        }
      }

      function bindHoldButton(btn, onComplete) {
        let timer = null, progress = 0;
        const fill = btn.querySelector('.hold-fill');
        function clearHold() { if (timer) { clearInterval(timer); timer = null; } progress = 0; if (fill) fill.style.width = '0%'; }
        function startHold(e) {
          if (e) e.preventDefault();
          clearHold();
          timer = setInterval(() => {
            progress += 9;
            if (fill) fill.style.width = Math.min(100, progress) + '%';
            if (progress >= 100) { clearHold(); onComplete(); }
          }, 36);
        }
        btn.addEventListener('pointerdown', startHold);
        ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => btn.addEventListener(ev, clearHold));
        btn.addEventListener('keydown', e => {
          if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && !timer) startHold(e);
        });
        btn.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') clearHold(); });
        btn.addEventListener('blur', clearHold);
      }

      function openSheet(id) { document.getElementById(id).classList.remove('hidden'); }

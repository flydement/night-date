      // ===== 回忆：第一次经历的时刻，原样收起来；重新开始也不会丢 =====
      const KEEP_KEY = 'night_date_keep_v1';
      const KEEP = [
        ['meet', '初遇', '开场或她到来的那一晚，不要错过'], ['first', '第一次', '情愿的亲近，张力到 70 再完成'], ['walk', '路上', '信任 55，只带她一个人同行'], ['photo', '她发来的照片', '私聊时，请她给你看一眼'],
        ['invite', '她来找你', '放得开以后，去赴她的约'], ['bath', '水声里', '亲近之后抱着她，再一起去洗'], ['shirt', '你的衬衫', '亲近之后抱着她，拿衬衫给她穿'], ['roof', '栏杆边', '带她去天台展示'],
        ['order', '等你允许', '三句指令，她都照做'], ['vow', '只有她懂', '立下私密约定，夜里去检查'], ['envy', '醋意', '她为别人赌气时，去找她'], ['deep', '离不开', '亲近满 4 次以后，再完成一次']
      ];
      const KEEP_AGAIN = ['again', '似曾相识', ''];
      const KEEP_ART = {
        pair: (id, k) => artPair(id, k), lamp: id => artLampOut(id), steam: id => artSteam(id), thread: id => artThread(id),
        roof: (id, pose, risk) => artRoof(risk, false, pose), snap: id => artSnap(id).replace('viewBox="0 0 200 220"', 'viewBox="0 10 200 190" preserveAspectRatio="xMidYMid slice"')
      };
      const KEEP_LETTER = {
        lin: '你的抽屉里多了一卷图纸。展开来，是这座老宅，每一处你们待过的地方，都用铅笔轻轻地点了一盏灯。右下角的签名旁边，写着一行小字：\n“图纸上，原来只有房间。现在，它是一个家了。”', shen: '一本歪歪扭扭的手工册子，封面贴着一颗糖纸做的星星。每一页都是她画的你们，画得一点也不像，可是每一页上，两个小人都牵着手。最后一页写着：\n“展览名称：我喜欢的人。展期：永久。观众：只许你一个。”',
        gu: '一份装订整齐的合同，条款全是空白，只有最后一页写了字，签了名，按了一枚口红印：\n“甲方顾言，将其全部，无偿转让予乙方。本协议不可撤销，不设期限，亦不接受任何形式的退还。”', xu: '一卷录音带，标签上写着：绝密。你放进机器里，听见一阵沙沙声，然后是她清嗓子的声音，和很久的沉默。\n“……测试，测试。我只说一遍啊。这是我这辈子，唯一一条不需要核实的消息：我爱你。完了。洗掉它。……算了，别洗。”',
        jiang: '一页手抄的乐谱，墨迹有几处被水晕开了。没有标题，速度那一栏写着：像他走路那样。你不识谱，可是看到最后一小节，你认出来了，那个音符旁边，她写着：\n“这里，是你说话的声音。我把它放在了最后，这样，整首曲子就都在等它。”', su: '一坛酒，泥封上按着她的手印，坛子底下压着一张油乎乎的纸条，字大得快要写出去了：\n“老娘亲手酿的！不许偷喝！等你头发白了，牙掉了，咱俩再一块儿开！谁先走谁是孙子！”',
        wen: '一个信封，里面是她一直不离身的那本观察记录。前面几十页，写满了冷静工整的字，越往后，字迹越乱，写得越少。最后一页只剩下一句：\n“观察结束。结论：我不需要理解这件事。我只需要，每天早上醒来的时候，你还在。”', lu: '一枚旧徽章，磨得很亮，是她从来不肯摘下来的那一枚。底下的卡片写得一笔一画，像刻上去的：\n“服役多年，护卫无数。现申请调往最后一个岗位：你身边。期限：终身。请批准。——陆昭”'
      };
      function loadKeep() {
        try { const k = JSON.parse(localStorage.getItem(KEEP_KEY)); if (k && typeof k === 'object' && !Array.isArray(k)) return k; } catch (e) {}
        return {};
      }
      function keepOf(id, all) { const k = (all || loadKeep())[id]; return k && typeof k === 'object' ? k : {}; }
      function keepCount(id, all) { const k = keepOf(id, all); return KEEP.filter(x => k[x[0]]).length; }
      function keepsake(id, slot, art, text) {
        const all = loadKeep(), mine = keepOf(id, all);
        if (mine[slot] || !text) return;
        all[id] = Object.assign({}, mine, { [slot]: { n: state.night, d: state.phase === 'day', z: state.player.zone, art, text } });
        try { localStorage.setItem(KEEP_KEY, JSON.stringify(all)); } catch (e) { return; }
        addLog('【回忆】你记住了和' + getChar(id).name + '的「' + (KEEP.find(x => x[0] === slot) || KEEP_AGAIN)[1] + '」。', 'info');
      }
      function openKeep(id) {
        const all = loadKeep(), mine = keepOf(id, all), n = keepCount(id, all), box = document.getElementById('keepList');
        document.getElementById('keepTitle').textContent = '和' + getChar(id).name + '的回忆';
        document.getElementById('keepNote').textContent = n + ' / ' + KEEP.length + (n === KEEP.length ? ' · 她留了东西给你' : ' · 记下的是第一次，重新开始也还在');
        box.innerHTML = '';
        const row = (label, note, fn) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'opt' + (fn ? '' : ' off'); b.disabled = !fn;
          const a = b.appendChild(document.createElement('span')); a.textContent = label;
          if (!fn) a.appendChild(document.createElement('small')).textContent = note; else b.appendChild(document.createElement('em')).textContent = note;
          if (fn) b.addEventListener('click', fn);
          box.appendChild(b);
        };
        if (n === KEEP.length) row('她留给你的', '打开', () => showMoment(artPair(id, 3), getChar(id).name + '留给你的', KEEP_LETTER[id], null, true));
        KEEP.forEach(([k, label, hint]) => { const m = mine[k]; row(label, m ? keepWhen(m) : hint, m ? () => viewKeep(id, k) : null); });
        if (mine.again) row(KEEP_AGAIN[1], keepWhen(mine.again), () => viewKeep(id, 'again'));
        openSheet('sheetKeep');
      }
      function keepWhen(m) { return '第 ' + (Number(m.n) || 1) + (m.d ? ' 天' : ' 晚') + (ROOMS[m.z] ? ' · ' + ROOMS[m.z].name : ''); }
      function viewKeep(id, slot) {
        const mine = keepOf(id), m = mine[slot], a = Array.isArray(m.art) ? m.art : [], draw = KEEP_ART[a[0]];
        const all = [...KEEP, KEEP_AGAIN], at = all.findIndex(x => x[0] === slot), next = all.slice(at + 1).find(x => mine[x[0]]);
        showMoment(draw ? draw(id, ...a.slice(1)) : artPair(id, 1), all[at][1], keepWhen(m) + '\n\n' + m.text, next ? { label: '下一段', run: () => viewKeep(id, next[0]) } : null, true);
        document.getElementById('btnMomentClose').textContent = '合上';
        document.getElementById('moment').scrollTop = 0;
      }

      // ===== 事后：她赖着不走。一起洗、穿走你的衬衫，然后又来招惹你 =====
      const AFTER = {
        lin: {
          bath: '浴室很小，林澈进来以后，就更小了。她背对着你，用手背去试水温，试了一次又一次。“可以了，”她说，却没有动，肩胛骨在水汽里一起一伏，“你先……还是我先？还是，一起，比较省水。”',
          wash: '你替她洗头发，泡沫顺着后颈往下滑。她仰着脸，闭着眼，安静得像一间终于有人住进来的屋子。你冲干净最后一点泡沫，才听见她小声说：“从来没有人，替我做过这个。”', washed: '她洗得极认真，从肩膀开始，一寸也不肯漏。洗到腰的时候速度慢了下来，毛巾掉进水里，她没有去捡。“手，”她脸红得冒热气，“手洗得比较干净。”',
          shirt: '你的衬衫套在她身上，袖子长出一截，她把手缩在里面，只露出指尖。她低头闻了闻领口，被你看见了，慌忙装作在研究针脚：“这里，这里的走线，很规整。”', keep: '她把扣子一颗一颗扣到最上面，好像这样就能把什么东西关在里面。走到门口，又回头确认了一遍：“那我，真的穿走了？……不还也可以吗？”', back: '她乖乖抬起胳膊让你脱，脱到一半，整个人蒙在衬衫里不肯出来了。“等一下，”声音闷闷的，“里面都是你。再待一会儿。”',
          tempt: '你以为她睡着了。一只脚却从毯子那头伸过来，脚趾小心翼翼地碰了碰你的小腿，缩回去，过了一会儿，又来了。“我没有别的意思，”林澈盯着别处说，“……其实有。”', again: '她翻身坐到你身上，把自己都吓了一跳，两只手不知道该往哪里撑。“图纸上没有这一步，”她说着，慢慢俯下来，“我自己加的。”', hush: '你把她的脚捂在手心里。她的脚很凉，慢慢才热起来。“这样也好，”她往你这边挪了挪，又挪了挪，直到中间一点缝也没有，“这样，不漏风。”', twice: '林澈连一根手指都不想抬了。她趴在你身上，头发乱得像拆了一半的线团，迷迷糊糊地报了个数：“两次。”隔了很久，又补上，“……我会记到图上的。”',
          dm: '你的衬衫，我洗好了。又弄脏了。所以还要再洗一次。可能，要洗很久才能还你。', seen: n => n + '今天穿的那件衬衫，肩线宽了四厘米。……是你的尺寸。我没有特意去量。' },
        shen: {
          bath: '沈微抱着毛巾站在浴室门口，露出半张脸：“你先转过去！”你转过去了。水声响起来，过了一会儿，一只湿漉漉的手拽住了你的衣角，“……好啦，可以转回来了。谁让你真的转过去的呀。”',
          wash: '你替她搓背，她怕痒，笑得在浴缸里扑腾，水漫了一地。你停下手，她又不笑了，回过头来看你，睫毛上挂着水珠：“别停，”她说，“我可以忍住的。”', washed: '她挤了一大捧泡泡糊在你胸口，画了个笑脸，又觉得不够，把自己的脸也贴上去，印了一下。抬起头，鼻尖上顶着一团白：“盖过章了。洗掉也算数。”',
          shirt: '她穿着你的衬衫转了一圈，下摆飞起来，她赶紧按住，然后又松开，偷偷看你有没有看见。“好像裙子哦，”她揪着衣角，“有一点短的裙子。”', keep: '她高兴得原地跳了两下，下摆跟着飞起来，这回忘了按。“那别人问我，我就说，”她想了半天，眼睛弯起来，“我就说是捡的！在你身上捡的！”', back: '“小气，”她撅着嘴一颗一颗解扣子，解得特别慢，解到最后一颗停住了，眼睛亮晶晶地瞟你，“这颗卡住了。你来。”',
          tempt: '沈微裹着毯子滚来滚去，滚到你旁边，装作刹不住，撞进你怀里。“哎呀，”她一点诚意也没有地说。然后她又滚回去，准备再撞一次。', again: '她欢呼着扑上来，把毯子整个罩在你们两个头顶上。里面又黑又热，全是她咯咯的笑声，笑着笑着，声音就变得又细又软了：“这里面，什么都可以。”', hush: '你把她连人带毯子卷成一个卷，抱住。她挣了两下，挣不开，就安心地待在里面，只伸出一颗脑袋来亲你的下巴：“那我现在，是你的春卷了。”', twice: '她彻底没电了，摊在那里像一只晒化的小猫，嗓子都哑了，还在小声逞强：“我还能……我还可以……”话没说完，就打起了小呼噜。',
          dm: '我穿着你的衬衫照了二十分钟镜子！！然后用袖子捂着脸，躺了一个小时。这件不还了，你打我也不还。', seen: n => '那个……' + n + '身上那件衬衫，是你的对不对？我认得袖口那颗扣子。我、我就是问问。' },
        gu: {
          bath: '顾言把水龙头拧开，靠在洗手台上，慢条斯理地把头发盘起来，露出一段雪白的后颈。“浴缸够两个人，”她从镜子里看着你，“我进门第一天就估过了。那时候，还不知道另一个人是谁。”',
          wash: '你把热水一捧一捧浇在她肩上。她起初坐得笔直，像在主持会议，后来一点一点滑下去，最后把后脑勺搁在你胸口，长长地叹了口气：“这项服务，”她闭着眼，“我要包年。”', washed: '她替你洗的时候一声不吭，指甲若有若无地划过去，专挑你会绷紧的地方。“别动，”她凑近来，水珠从她下巴滴到你胸前，“尽职调查。每一处，都要亲自核实。”',
          shirt: '她把你的衬衫披上，只扣了中间一颗，坐下来，交叠起腿，抬眼看你。明明什么都没有穿全，气势却像刚收购了一家公司。“料子一般，”她评价，“穿着的人不错。”', keep: '“那就算你入股了。”她系好袖扣，外面套上西装，只露出一线不属于她的领口，对着镜子看了看，满意地抿了抿嘴，“谁看得懂，算谁的本事。”', back: '“也好，”她任由你把衬衫从她肩上褪下来，褪到手肘，她忽然用袖子把自己的手腕缠住了，偏过头看你，“归还过程，好像出了点纠纷。”',
          tempt: '顾言已经穿戴整齐，拿起了包，走出去几步，背对着你站了五秒钟。然后她把包放下，把耳环又摘了，走回来，面无表情地说：“我忘了东西。”你问是什么。她说：“你。”', again: '她把刚穿好的衣服重新脱了一遍，这一次可一点都不整齐，西装挂在灯上，丝袜不知去向。“加班，”她咬着牙，把你推倒，“而且我要，三倍。”', hush: '你拉她坐下，从身后抱住，什么也没有做。她的背挺了一会儿，慢慢地软下来，靠了过来。“这算什么，”她低声说，“无息的？”你说是。她很久没有说话，把你的手臂又裹紧了一圈。', twice: '她披头散发地趴着，口红蹭到了你肩上，一只手懒懒地垂着，手机响了三次，她看都没有看。“告诉他们，”她的声音埋在你怀里，“我破产了。”',
          dm: '衬衫在我这里。扣押，不是借用。想赎回去，带上你自己来谈。', seen: n => n + '领口里那件衬衫，袖长明显不合身。你的东西，流通得倒是很快。' },
        xu: {
          bath: '许诺先进去，把镜子用毛巾盖上，把窗缝用纸巾塞住，把水开到最大。做完这些她才回头，头发已经被蒸汽打湿了，贴在脸上：“水声能盖住说话，”她解释，“也能盖住……别的。”',
          wash: '你碰到她背上一道旧疤，她僵了一下。你没有问，只用温水慢慢冲过去。冲了很久，她忽然自己开口了：“翻墙摔的。没什么故事。”停一停，“你是第一个，忍住没问的。”', washed: '她给你洗，眼睛却一直在搜集证据，这里一颗痣，那里一道抓痕。“这道是我的，”她用指腹确认，“这道也是。这道……”她凑上去补了一口，“现在是了。”',
          shirt: '她把你的衬衫反复检查了三遍，口袋、领子、下摆，确认没有东西，才穿上。穿上又不自在，拉拉衣襟，拽拽袖口，最后抱着胳膊瞪你：“看什么。伪装而已。”', keep: '她在外面套上风衣，把腰带勒得死紧，一丝衬衫也不露。走出两步又退回来，扯开领口，飞快地让你看了一眼里面那截布料：“只有你知道。你要是说出去，我就说是你逼我的。”', back: '“销毁证据，明智。”她利落地解着扣子，解到一半，不动了，低头看着自己。“……其实，”她抬眼，声音低了下去，“证据，也可以当面销毁。”',
          tempt: '许诺坐在一旁系鞋带，系了整整五分钟。她解开，又系上，再解开。最后她把鞋一脚踢得老远，转过身，恶声恶气地说：“鞋坏了。走不了。你看着办。”', again: '她按住你的肩膀，自己反倒先乱了呼吸。“刚才那次我一直在听走廊，”她贴着你，一字一字，“只听见了一半的你。这一次，走廊着火我也不管。”', hush: '你把她拉回来，用外套裹住，替她盯着有人会来的方向。她睁着眼睛躺了一会儿，眼皮越来越沉。“你看着啊，”她含混地说，手抓着你的手腕，“你替我看着。”她松开眉头的样子，像是另一个人。', twice: '她瘫在一片狼藉里，头发黏在额头上，笔记本掉在地上摊开着，一个字也没有写。“完了，”她喃喃地说，“我一个字都想不起来。我是谁来着。”',
          dm: '物证一件，男式衬衫。已封存。封存位置：我身上。此条阅后即焚。', seen: n => '提醒你一句，' + n + '穿着你的衬衫在走廊里晃了一圈。下次交接衣物，挑个没人的时候。' },
        jiang: {
          bath: '江晚坐在浴缸边沿，用脚尖去拨水，拨出一串细碎的响声。“你听，”她说，“瓷砖会唱歌。”她把手伸给你，声音在水汽里绕了一圈又一圈，“进来呀。两个人的声音，会更厚一点。”',
          wash: '水从她的锁骨往下淌，你的手跟着水走。她轻轻地哼起来，你的手停在哪里，她的调子就停在哪里；你往下，她就跟着低下去，低到最后，已经不是歌了。', washed: '她用指腹在你背上慢慢打着圈，忽然停下来，写了几个音符。你问她写了什么。她把脸颊贴在你湿漉漉的背上，“写了你刚才的呼吸，”她说，“我怕忘了。”',
          shirt: '她光着脚，穿着你的衬衫，站在窗边的微光里，衣摆刚好到大腿。她抬手做了一个拉琴的动作，袖子滑下来，盖住了手。“你看，”她笑，“它不让我弹。它只想让我抱着你。”', keep: '她把脸颊在领子上蹭了蹭，好像在跟它打招呼。“那我穿着它练琴，”她轻声说，“这样每一个音里，都会有一点点你。只有我一个人听得出来。”', back: '你替她解扣子，她仰着头，每解一颗，就轻轻地“嗯”一声，一声比一声低。解完了，她睁开眼，有点不好意思：“……正好是一个下行的音阶。”',
          tempt: '江晚侧躺着看你，手指在你的肋骨上走来走去，像在找一个丢掉的音。找着找着，越走越低了。“这首歌，”她眨了眨眼睛，“是有反复记号的。你没有看见吗？”', again: '“从头再来，”她牵着你的手覆上来，气息已经乱了，“这次慢一点。刚才太快了，有好几个地方，我都没有听清楚。”', hush: '你握住她乱走的手，放到自己心口上。她不闹了，安安静静地听，指尖跟着一下、一下地点。“原来休止符，”过了很久，她说，“也可以这么满。”', twice: '她的头发散了你满怀，整个人像一根刚刚停下来的弦，还在细细地颤。你碰碰她的肩，她就发出一个很轻的音。“别碰，”她含着笑求饶，“现在碰哪里，都会响。”',
          dm: '我穿着你的衬衫弹了一支新曲子。没有名字，弹到一半就要停下来，因为袖子上有你的味道。', seen: n => n + '走过去的时候，衣料的声音不对。棉的，很宽，是你那件衬衫。我听过它掉在地上的声音。' },
        su: {
          bath: '“搓澡不？”苏棠端着酒，光着脚站在一池子热水旁边，豪气干云地一挥手，“五块钱，不满意不要钱！”挥得太猛，自己脚下一滑，连人带酒栽了进去。她冒出头来，抹了把脸：“……愣着干什么，捞人啊！”',
          wash: '你给她按肩膀，她舒服得直哼哼，嘴上还不停地指挥：“左边，哎，再左边，用点劲儿！”指挥着指挥着，她抓着你的手，放到了一个根本不酸的地方，“这儿。这儿最累。”', washed: '她撸起根本不存在的袖子，说要让你见识见识手艺。头三下还像模像样，第四下就开始揩油，被你逮个正着，她理不直气也壮：“老师傅都这样！这叫，全身护理！”',
          shirt: '她把你的衬衫往身上一裹，衣襟在腰间打了个结，叉着腰问你：“说，是衣服好看，还是老娘好看？”你说都好看。她拿袖子抽你：“重答！”', keep: '“归我了归我了，”她抱着胳膊，生怕你反悔，“明儿我就穿着它开店。来一个客人，我就告诉他一遍，这是我男人的。”说完自己愣了愣，难得地红了脸，“……咳，说顺嘴了。”', back: '“凭什么，穿老娘身上就是老娘的，”她抱着衣襟满屋子跑，你追了两圈，她自己先跑不动了，往后一倒，四仰八叉地喘着，“自己来拿。拿得到，算你本事。”',
          tempt: '苏棠四仰八叉地占了大半地方，拿脚丫子戳你的腰。戳一下，“睡了没？”再戳一下，“真睡啦？”第三下戳的地方就不太对了，她笑得浑身直抖，“哟，这不是没睡嘛！”', again: '“第二坛开封！”她一把掀了毯子，骑上来，头发甩了你一脸。这一回她喝的明明只有水，眼睛却比刚才还要醉。“头一坛那是润嗓子，”她俯下身来，“这坛，才上头。”', hush: '你把她的两只脚夹住，不让她乱动。她哼哼唧唧地挣了一阵，慢慢老实了，脑袋往你胳膊上一枕，忽然小声说：“以前都是我收拾完桌子，一个人关灯。”她蹭了蹭你，“今天先不收拾了。”', twice: '“服了，服了，”苏棠举起一只手投降，举到一半就掉了下来，“老娘开店这么些年，头一回，叫人给喝趴下了。”她咂咂嘴，翻过来抱住你，“……赢了也不许走。”',
          dm: '你那件衬衫我穿着擦了一上午的杯子，杯子越擦越歪。都怪它，老往我脸上蹭。', seen: n => '哎，' + n + '穿着你的衬衫打我店门口过去啦！老娘眼睛尖着呢。啧，也不知道给我留一件。' },
        wen: {
          bath: '温以宁把发簪放在镜子前，把眼镜叠好，压在毛巾上。每放下一样，她就松弛一分。最后她站在水雾里，坦然地看着你，只有耳朵是红的。“现在，”她说，“我身上，没有一样是职业的了。”',
          wash: '你舀起水，慢慢淋过她的肩。她一直在照顾别人，忽然被照顾，反而有些手足无措，几次想接过水瓢，都被你按了回去。“好，”她终于放弃了，把头低下来，声音有一点哑，“那我就……什么都不做了。”', washed: '她让你闭上眼睛，说这样触觉会更清楚。她的手很稳，也很慢，慢得你开始数自己的呼吸。“数到几了？”她在你耳边问。你忘了。她笑起来，“很好，”她说，“那就是起作用了。”',
          shirt: '你的衬衫穿在她身上，她照例把袖口折得整整齐齐，两边一样宽。折好了，她看了一会儿，又伸手把它们全都弄乱了。“这样，”她抬头看你，“更像是你的。”', keep: '“心理学上，这叫过渡性客体，”她把衣领拢了拢，“小孩子离开家的时候，会带走一条毯子。”她停了停，承认得很干脆，“是的，我就是那个小孩子。”', back: '“分离练习，”她点点头，开始解扣子，解了两颗，又扣回去一颗。你看着她。她难得地耍了一次赖：“练习，是要循序渐进的。”',
          tempt: '温以宁戴回了眼镜，拿起一本书，靠在你旁边翻了三页。你发现书是倒着的。她也发现了。她平静地把书合上，摘下眼镜：“好吧。我在等你发现，我已经忍了三页了。”', again: '“刚才那一次，我一直在观察，”她握着你的手，带到自己的腰后，“这一次我不想知道为什么，”她的声音第一次这样急，“我只想要。”', hush: '你把她手里的书抽走，让她枕着你的腿，一下一下顺着她的头发。她起先还想说点什么，后来不说了，眼角慢慢地湿了一点。“没事，”她捉住你的手，“是舒服的那一种。”', twice: '“现在，”她躺在凌乱的长发里，眼神散得找不到焦点，“你问我任何问题，我都会说实话。”你问她感觉怎么样。她想了很久很久，“……不知道，”她幸福地笑了，“我真的，不知道。”',
          dm: '毯子很好用。不过有一个副作用：带着它，反而更想回家了。', seen: n => '我看见' + n + '穿着你的衬衫。她的步子比平时轻，嘴角一直是弯的。我在想，如果是我，会不会也藏不住。' },
        lu: {
          bath: '陆昭检查完门窗，又检查了水温，然后站到淋浴边上，双手背后，像在站岗。你问她不进来吗。她绷着脸：“我负责警戒。”热气扑到她身上，衬衣一点点透了。她咬了咬牙，“……警戒，也可以在里面执行。”',
          wash: '你的手经过她手臂上那些旧伤，一道一道，都放慢了。她站得笔直，水从睫毛上往下滴，分不清是什么。“这一道，是替人挡的，”她忽然说，“这一道也是。”她转过身来，“你是第一个，替我洗它们的。”', washed: '她替你擦背，手劲大得像在擦枪。你嘶了一声，她立刻停了，再落下来的时候，轻得几乎感觉不到。“这样呢？”她问得很小心，额头抵着你的后背，“我还不太会，对人轻一点。”',
          shirt: '陆昭穿上你的衬衫，下意识地把下摆往裤腰里塞，才想起来，她没有穿裤子。她的手停在半空，整张脸，连着脖子，一起烧了起来。“……着装不整，”她僵硬地说，“请指示。”', keep: '她把制服穿在外面，扣得一丝不苟，只有你知道，最里面那一层是什么。她敬了个礼，转身走到门口，低声说：“贴身装备。申请，长期配发。”', back: '“是。”她把衬衫脱下来，叠成一个标准的方块，双手递给你。你接过来，她没有松手。两个人一人扯着一头，谁也没有说话。最后是她先往前走了一步。',
          tempt: '陆昭说要起来做俯卧撑。做到第三十个，她停住了，汗从鼻尖滴下来。你说，怎么不做了。她转过头看着躺在旁边的你，喘着气：“少个人，”她说，“应该，在下面。”', again: '她单手撑在你耳边，另一只手已经开始解你的扣子，动作快得像在卸弹。“第一次是执行命令，”她俯下来，气息烫人，“这一次，是我自己要的。”', hush: '你拍了拍身边的位置，说，歇着。她躺下来，躺得像一块木板。你把她的头按到自己肩上，过了好一会儿，那块木板才一点一点地弯过来，蜷进了你怀里。“……没有敌情，”她闷声汇报。', twice: '她难得地睡在了门的另一边，背对着门，面朝着你。刀在三步以外，她够不着，也没有去够。“防线，”她眼睛都睁不开了，嘴角却翘着，“全面失守。”',
          dm: '报告：贴身装备已穿戴八小时。副作用，心率偏高。不申请更换。', seen: n => '巡查记录：' + n + '身着男式衬衫一件，经辨认，属于你。……此条未上报。' }
      };
      const SHIRT_RISK = 50;
      function artSteam(id) {
        const drop = Array.from({ length: 22 }, (_, i) => { const x = (i * 83) % 390, y = (i * 47) % 250; return '<path d="M' + x + ' ' + y + 'v' + (10 + i % 4 * 7) + '"/>'; }).join('');
        return SVG_OPEN + '300' + SVG_FIT + '<defs><linearGradient id="stG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6d6a5e"/><stop offset=".55" stop-color="#a98a62"/><stop offset="1" stop-color="#2a211a"/></linearGradient><filter id="stB" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6"/></filter><filter id="stC" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="22"/></filter></defs>' +
          '<rect class="lit" width="390" height="300" fill="url(#stG)"/><g filter="url(#stB)" opacity=".8">' + pairSvg(id, 58, 36, 4) + '</g>' +
          '<g class="smoke" filter="url(#stC)" fill="#e8e0d0" opacity=".34"><ellipse cx="70" cy="230" rx="110" ry="46"/><ellipse cx="320" cy="200" rx="100" ry="40"/><ellipse cx="190" cy="280" rx="170" ry="40"/></g>' +
          '<g stroke="#f0e6d2" stroke-opacity=".4" stroke-width="1.600" stroke-linecap="round">' + drop + '</g><path d="M36 0h3v300h-3zM351 0h3v300h-3z" fill="#1a1612" opacity=".7"/></svg>';
      }
      // 只在她情愿、合意，而且没有别人时
      function afterReady(n) { return n.step === 4 && n.held && willing(n) && n.act && n.actMood !== 'cool' && !others(getChar(n.targetId)).length; }
      function afterMove(n, char, k) {
        const L = AFTER[char.id];
        if (!afterReady(n)) return;
        const asks = n.tempted && !n.answered;
        const tempt = () => { if (n.tempted) { n.dialogue = '她挨着你，谁也没有急着走。'; return; } n.tempted = true; n.dialogue = L.tempt; n.expr = '又来招惹你'; };
        const then = (art, title, text, fn) => () => { fn(); keepsake(char.id, k, k === 'bath' ? ['steam'] : ['pair', 2], L[k] + '\n\n' + text); checkEvolution(char); saveState(); renderUI(); openingStep(art, title, text, [['回到她身边', '', () => closeSheet('moment')]]); };
        if (k === 'bath' && !n.bath && !asks) {
          if (!advanceMinutes(10)) return;
          n.bath = true; tempt(); playTone('beat');
          openingStep(artSteam(char.id), '一起去洗', L.bath, [
            ['替她洗', '+信任', then(artSteam(char.id), '水声里', L.wash, () => gainTrust(char, 6))],
            ['让她替你洗', '+依赖', then(artSteam(char.id), '水声里', L.washed, () => gainDep(char, 8))]]);
        } else if (k === 'shirt' && !n.shirt && !asks) {
          n.shirt = true; tempt(); playTone('ok');
          openingStep(artPair(char.id, 2), '你的衬衫', L.shirt, [
            ['让她穿走', SHIRT_RISK + '% 被人认出来', then(artPair(char.id, 1), '穿走了', L.keep, () => { gainDep(char, 10); state.shirt = char.id; addLog('【事后】' + char.name + '穿走了你的衬衫。', 'info'); })],
            ['哄她换回来', '+信任', then(artPair(char.id, 3), '归还', L.back, () => gainTrust(char, 5))]]);
        } else if (k === 'again' && asks) {
          if (!advanceMinutes(15)) return;
          // 前一次先记下，第二次停在哪里都不会抹掉它
          char.intimacyCount += 1;
          if (char.bondKey !== phaseIndex()) char.alert = Math.max(Math.min(char.alert, 20), char.alert - 8);
          deepenBond(n, char);
          state.afterglow = [...(state.afterglow || []).filter(x => x !== char.id), char.id];
          n.answered = true; n.rounds = 2; n.step = 2;
          ['act', 'actMood', 'actTried', 'pace', 'paceMood', 'paceTried', 'toy', 'toyMood', 'toyTried', 'scene', 'sceneMood', 'sceneTried', 'sceneDone', 'lead', 'wish', 'askTab', 'found', 'envy'].forEach(x => { delete n[x]; });
          n.linger = 0; n.tension = 64; n.noise = Math.min(n.noise, 30); n.compliance = Math.max(n.compliance, 80);
          n.dialogue = L.again; n.expr = '一点也不想停'; gainDep(char, 5);
          addLog('【事后】' + char.name + '没有放你走。', 'info'); playTone('beat'); vibrate([20, 60, 20]);
        } else if (k === 'hush' && asks) {
          n.answered = true; n.dialogue = L.hush; n.expr = '终于安静下来'; gainTrust(char, 6); playTone('ok');
        }
      }
      // 换时段：穿走的衬衫，可能被人认出来
      function settleShirt() {
        const c = getChar(state.shirt); state.shirt = null;
        if (!c) return;
        const seer = state.characters.filter(o => o.id !== c.id && !o.restrained && !openDebts(o.id).length).sort((a, b) => b.trust - a.trust)[0];
        if (!seer || Math.random() * 100 >= SHIRT_RISK) return;
        gainAlert(seer, 6); gainDep(seer, 3); bumpRumor(4, seer.name + '认出了你的衬衫');
        pushIncomingDm(seer.id, AFTER[seer.id].seen(c.name));
        addLog('【事后】' + seer.name + '认出了' + c.name + '身上那件衬衫。', 'warn');
      }


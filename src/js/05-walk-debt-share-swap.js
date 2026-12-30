      // ===== 随行：路上只有你们两个。转角 → 别人的门口 → 她提议改去别处 =====
      const WALK = {
        lin: {
          corner: '走到楼梯转角，袖子被人从后面轻轻拽了一下。林澈站在两盏壁灯中间，那里正好照不到。“这个角度，”她眼睛看着地面，“从上面、下面，都看不见。……我以前就量过了。”',
          kiss: '你把她抵在墙上吻她。她的后脑勺磕了一下，自己却先伸手去摸墙，像怕把墙弄疼了。然后那只手收回来，攥住了你的衣襟，越攥越紧，脚尖一点一点踮离了地面。', hand: '你握住她的手，十指扣紧。她低着头跟你走，走了十几步，忽然说：“二十三级。”又过了一会儿，“我希望这楼梯，再长一点。”',
          cant: '你没能再往前走。她被你抱着，两条腿都离了地，手足无措地搂住你的脖子，把滚烫的脸埋下来。“去哪里都行，”她喘着气，“只要别停在这里。……不，停在这里也行。”',
          pass: n => '前面是' + n + '在的地方，门缝里漏出一线光和说话声。林澈的脚步一下子放得很轻，手却在这时候悄悄伸过来，钩住了你的小指。', hush: '你捂住她的嘴，半抱着她快步走过那道光。她的呼吸全喷在你的掌心里，湿湿热热的。走远了，你松开手，她却把你的手拉了回去，又按在自己嘴上。',
          tease: '你偏偏在那道光里停下，手从她毛衣下摆探了进去。她浑身一僵，牙齿咬住了自己的围巾，仰着头，眼睛一眨不眨地看着你，眼泪都快憋出来了，愣是没有漏出一点声音。',
          ask: z => '林澈忽然站住了。“我们，能不能不去那里？”她鼓了很大的勇气，“' + z + '现在没有人。我刚才，路过的时候，把灯先关了。”', there: '她领着你进去，反手把门带上，在黑暗里站了一会儿。“我从来没有自己选过地方，”她小声说，“这是第一次。你……你喜欢吗？”她往前走了一步，撞进你怀里。', later: '“好，”她点点头，看不出失望，只是把你的袖子又捏紧了一点，“那盏灯，我就让它先关着。”' },
        shen: {
          corner: '沈微走着走着就落在了后面。你回头，她站在转角的阴影里，背靠着墙，朝你招手，招得很急，像发现了什么了不得的东西。你走过去，她踮起脚来，在你嘴角飞快地啄了一下：“就是这个。”',
          kiss: '你按住她，把那一下变成了很长的一个。她起先还想着要听脚步声，一只耳朵竖着，后来两只耳朵都红了，什么也听不见了，只会软软地顺着墙往下滑，全靠你的膝盖托着。', hand: '你牵起她，她立刻开心起来，一路晃着你的手，晃得很高。经过镜子的时候她停下，看了看镜子里的两个人，很小声地说：“我们看起来，好像真的。”',
          cant: '她整个人挂在你身上，怎么也不肯下来。“我走不动了，”她理直气壮地说，说完又心虚，把脸藏进你颈窝里，“真的走不动了，腿是软的。都怪你。你要负责。”',
          pass: n => '听见' + n + '的声音从门里传出来，沈微吓得一把抱住了你的胳膊，整个人都贴了上来。你感觉得到，她的心在你手臂上，咚咚，咚咚。', hush: '你把食指竖在她唇上，她乖乖地噤了声，踮着脚跟你溜过去，像两个半夜偷糖的小孩。刚转过弯，她就绷不住了，抱着肚子笑得蹲在地上，拉着你一起蹲下来，亲了你一口。',
          tease: '你在门边停下来，低头去咬她的耳垂。她瞪圆了眼睛拼命摇头，两只手捂住自己的嘴，肩膀一抖一抖的。你的手再往下，她就把脸埋进你怀里，把所有声音都交给你的衬衫了。',
          ask: z => '“等等等等，”沈微拉着你往另一边拽，拽不动，就绕到你身后来推，“我知道一个更好的地方！' + z + '！我在那里藏了毯子，还有小饼干。”她停了停，声音忽然变小了，“……毯子只有一条。”', there: '果然有毯子，还有小饼干。她把你按着坐下，自己钻进你怀里，用毯子把两个人裹成一团，舒服地蹭了蹭。“饼干先不吃，”她仰起脸，耳朵尖红红的，“先吃我吧。”', later: '“那你要记得哦，”她伸出小指来跟你拉钩，拉完还盖了个章，“毯子会等你的。我也会。”' },
        gu: {
          corner: '高跟鞋的声音在你身后停了。你一回头，领带就被人握住，慢慢地往下带。顾言把你抵在转角的墙上，看了看表：“三分钟。没有人会发现我们少了三分钟。”',
          kiss: '你反过来把她压住。她轻哼一声，像是不满意这个位置，手却扣住了你的后腰，往自己身上又带了一寸。分开的时候，她看了一眼表，声音不太稳：“……超时了。算我的。”', hand: '你牵住了她的手。她低头看了看，好像没有想过还有这个选项。“大庭广众，”她说，却没有抽走，走了一段，反而悄悄换成了十指相扣，“……下不为例。”',
          cant: '“取消。”她抓着你的衣领，呼吸又急又重，把后面所有的安排都推翻了，“去哪里、见谁，全部取消。我现在，只有一件事情要办，”她用膝盖顶开了你的腿，“而且，不接受延期。”',
          pass: n => '走廊那头，' + n + '在的那扇门半开着。顾言面不改色地往前走，腰背挺直，只有手，在你们之间那个谁也看不见的地方，慢慢地滑进了你的后袋。', hush: '你扣住她的手腕，揽着她的腰，从容地走了过去，像两个刚谈完生意的人。走出光亮的那一刻，她轻轻靠了你一下：“演技不错，”她说，“我差一点，就当真了。”',
          tease: '你停下来替她整理裙摆，手却没有往下，反倒往上去了。她的背贴着墙，表情纹丝不动，隔着一堵墙，还能听见里面的人在说笑。只有她手里那份文件，被捏得一点一点变了形。',
          ask: z => '“改道，”顾言用两根手指按住了你的胸口，“' + z + '。我让人清过场了。”她转身就走，走出两步，发现你没有跟上来，回过头，耳根有一点红，“……是通知，不是请求。但是你可以，当作请求。”', there: '她让你先进去，自己在后面把门扣上，背靠着门，慢慢地摘下耳环，一只，两只，丢进了手包里。“这里没有别人，也没有合同，”她走过来，“你想怎么谈，就怎么谈。”', later: '“随你。”她耸耸肩，走在了前面。过了一会儿，她的声音从前头飘过来，“场子我包下了。空着，也是空着。”' },
        xu: {
          corner: '许诺比你先一步到转角，探头看了看，猛地缩回来，把你也拽了进去，一只手按在你胸口上。“嘘，有人。”你听了半天，什么人都没有。她还按着，手指慢慢地，揪住了你的扣子：“……现在没有了。”',
          kiss: '你吻下去的时候，她眼睛还盯着你身后的走廊。你捂住她的眼睛。她在黑暗里僵了一秒，然后像是终于找到了一个不用负责的理由，张开嘴，凶狠地回吻过来。', hand: '你牵她的手，她像被烫了似的想抽走，抽了一下没抽动，就算了。她把两只握在一起的手，一起塞进自己的风衣口袋，仍旧目不斜视地往前走，“这样别人就看不到了，”她说，“……口袋里，不算。”',
          cant: '“别走了，”她扯着你退进更深的阴影里，声音又低又急，“我刚才一路上，都在看你的后脑勺。我脑子里的东西，再走十步，就写在脸上了。”她抓起你的手按到自己风衣底下，“你自己查。”',
          pass: n => '许诺一把拦住你，耳朵贴到墙上，用口型告诉你：“' + n + '。在里面。”她的眼睛亮得像猫，整个人绷着，却没有要绕路的意思，反倒把背，慢慢地靠到了你身上。', hush: '你把她的兜帽拉起来，遮住她的脸，搂着她贴着墙根溜了过去。她在兜帽里小声地笑：“你比我还像做贼的。”过了转角，她没有把帽子摘下来，扯着你的领子，把你也拉了进去。',
          tease: '你就停在那道门边，解开了她风衣的腰带。她倒吸一口气，想骂你，又不能出声，只能用手指在你背上写字，一笔一画，写得又重又乱。你认出来了，她写的是：混蛋，快点。',
          ask: z => '许诺挡在你前面，把一张折得很小的纸条拍到你手里，转身就走。你打开，上面写着：“' + z + '。没有窗。没有摄像头。我查了三遍。读完吃掉。”', there: '她最后一个进来，把门从里面顶住，又搬了把椅子抵上，做完这一切，才肯转身看你，气息还没有喘匀。“绝对安全，”她说，一步一步走过来，“所以，我现在可以，不安全一点了。”', later: '“好，”她把纸条从你手里抽回去，塞进自己嘴里嚼了嚼，含混地说，“消息有效期，到我反悔为止。”她走得比谁都慢。' },
        jiang: {
          corner: '江晚忽然不走了。她站在转角的窗边，一只手搭着扶栏，侧着头听。“你的脚步声，和我的，”她说，“从刚才开始，就一直是同一个拍子。”她伸手拉住你，“……我不想让它们走散。”',
          kiss: '你吻她，她扶着栏杆往后仰，头发垂到了楼梯外面去。她一直没有闭上嘴唇，像在等你把什么放进去。你放开她，她还停在那里，指尖在栏杆上敲出一小段，敲得毫无章法。', hand: '你牵着她，她用拇指在你手背上轻轻打着节奏。走快了，她就打得快；你故意停一步，她也停一步，抬起头来冲你笑：“你看，我跟得上的。”',
          cant: '她把你的手按在栏杆上，自己覆上来，整个人都在轻轻地颤。“我等不到到了那里，”她的声音像一根被拉得太紧的弦，“这首歌，在路上就已经开始了。你听不到吗？”',
          pass: n => '' + n + '就在前面那扇门里。江晚放慢了脚步，靠过来，嘴唇几乎贴着你的耳朵，用气声哼了一句什么。没有词，可是你听得懂。', hush: '你把她拢进外套里，带着她轻轻地走过去。她配合得很好，连裙摆都用手提着，一点声响也没有。走过去以后，她还赖在你的外套里：“这里面的混响，”她闷声说，“是最好听的。”',
          tease: '你在门外停下，一颗一颗，按着她脊背上的骨节往下数，像按琴键。她张着嘴，每一下都有一个音冲到了喉咙口，又被她硬生生咽了回去。数到最后一颗，她把额头抵在你肩上，无声地，发着抖。',
          ask: z => '“我们换个地方，好不好？”江晚站在岔路口，两只手背在身后，声音软软的，“' + z + '的回声特别好。我一直想知道，”她垂下眼睛，脸慢慢地红了，“我的声音，在那里，会是什么样子。”', there: '她走到屋子正中间，试着轻轻“啊”了一声，听它一圈一圈地散开，然后转过身来看着你，眼里全是水光。“试好了，”她说，“现在，换你来弹。”', later: '“好呀，那我先在心里唱着，”她重新挽住你，走了几步，又忍不住补上一句，“不过，我怕我一不小心，就会唱出声来。”' },
        su: {
          corner: '“哎哟，脚崴了。”苏棠往转角的墙上一靠，伸着一条腿，冲你直眨眼。你蹲下去看，她好端端的脚踝在你手里转了一圈，脚尖顺势，就踩到了你的膝盖上，“往上一点。对，那儿也崴了。”',
          kiss: '你把她堵在墙角，她咯咯笑着往你嘴里渡了一口酒气，也不知道是什么时候偷喝的。亲着亲着她不笑了，手脚并用地往你身上爬，把墙上的画都蹭歪了。她瞄了一眼，“歪着好看。”', hand: '你牵起她的手，她先是一愣，“哟，纯情啊？”嘴上笑话你，手却老老实实地待在你手心里，走着走着，步子都变得秀气起来了。“……好久没被人这么牵过了，”她嘀咕。',
          cant: '“不去了不去了，”她跳到你身上，两条腿一盘，酒窝都笑出来了，嗓子却是哑的，“路上哪有这么长的！老娘憋着一口气走到现在，已经够给你面子了。就近，找个能躺的地方。站着也成。”',
          pass: n => '“小点声啊，' + n + '在里头呢，”苏棠用全世界最响的悄悄话说，说完自己先捂住嘴，肩膀直抖，另一只手已经不老实地摸上了你的腰带扣，叮，轻轻弹了一下。', hush: '你连人带笑一起捂住，扛起来就走。她在你肩上蹬着腿，拍你的背，拐过弯才肯消停，被放下来的时候头发全乱了，脸红扑扑的：“再来一次！刚才没坐稳！”',
          tease: '你把她按在门边，贴着她耳朵说，不许笑。这可要了她的命。你的手一动，她就憋得满脸通红，揪着你的头发，整个人扭得像条鱼。等到真的不想笑了，她已经一个字也说不出来，只剩下拿头，一下一下撞你的肩膀。',
          ask: z => '“听我的，去' + z + '！”苏棠一拍你屁股，指着另一头，“那儿有好东西。”你问什么好东西。她理了理头发，摆了个架势，“我呀！还能有什么。就是换个地方，更好看。”', there: '她一进门就往最舒服的地方一瘫，拍拍身边，又嫌太慢，干脆伸脚把你勾了过来。“怎么样，”她得意洋洋，声音却一点一点黏了起来，“我说有好东西吧。拆开看看？”', later: '“没劲！”她撅着嘴跟上来，走了两步又贴过来，在你耳朵边吹气，“那我就一路念叨，念到你改主意。' + '走快点，走快点呀。”' },
        wen: {
          corner: '温以宁在转角处停下来，扶了扶眼镜。“你有没有注意到，”她语气很平常，“从刚才那扇门到这里，你看了我四次。”她把眼镜摘了下来，折好，放进你胸前的口袋，“第五次，不用看了。可以直接来。”',
          kiss: '她很安静地让你吻，手轻轻搭在你的胸口，像在听诊。过了一会儿，那只手慢慢地收紧，把你的衬衫抓成了一团。“心率，”她贴着你的唇说，“你的，我的，都……不在正常范围。”', hand: '你牵住她，她低头看了看你们的手，眼神柔软下来。“你知道吗，”她说，“比起刚才我以为你要做的那件事，这个，更让我不知所措。”她往你这边，靠了半步。',
          cant: '“我一直告诉别人，冲动来的时候，先数到十，”她把你拉进更暗的地方，呼吸拂过你的喉咙，“我刚才数了，数了三遍。”她抬起头，眼里那片平静的湖，终于起了风，“没有用。”',
          pass: n => '门里传来' + n + '的声音。温以宁没有加快脚步，反而慢了下来。“人在可能被发现的时候，感官会放大，”她轻轻地说，手背若有若无地擦过你的手背，“要不要，验证一下？”', hush: '你搂住她的肩，把她带过了那片光。她笑了，不出声地，嘴角弯得很深。“你在保护我，”她说，等走远了，才又补了一句，“我刚才，其实有一点点，希望你不要保护我。”',
          tease: '你就在那扇门边，解开了她高领后面的扣子。她闭上眼，努力让呼吸保持均匀，吸气，停，吐气。你的嘴唇落下去，她的节奏就全乱了。她用手背压住了嘴，肩膀抵着门框，像抵着一句随时会说漏的话。',
          ask: z => '“我有一个提议，”温以宁停下脚步，仰头看着你，“改去' + z + '。理由我可以给你三个，都很合理。”她想了想，自己先笑了，“不过真正的那个，不在这三个里面。”', there: '她请你坐下，自己却没有坐，站在你面前，慢慢取下了发簪。“真正的理由，”长发落下来，落在你的膝上，“是我一路上都在想，在这个房间里，你会怎么把我的头发弄乱。”', later: '“好，延后讨论，”她重新挽住你的手臂，声音温柔得一如既往，“不过我得提醒你，延后的愿望，通常只会变得更强烈。我指的是，我的。”' },
        lu: {
          corner: '陆昭始终走在你前面半步。到了转角，她抬手示意停下，先出去看了一圈，回来，报告：“安全。”说完却往前逼了一步，把你困在她和墙之间，喉咙动了动，“……有三十秒的空档。”',
          kiss: '你吻她的时候，她一只手还按在腰间，保持着戒备。第十秒，那只手松开了。第二十秒，它扣住了你的后脑。三十秒早就过去了，谁都没有再报时。', hand: '你牵住了她没戴手套的那只手。她脚步一顿，低声说：“这样，我只剩一只手能保护你。”你问她要不要松开。她握得更紧了，“……一只，够用。”',
          cant: '她忽然转身，把你整个人抵在墙上，额头撞着你的额头，喘得像刚跑完了全程。“路线中止，”她咬着牙说，“我走不下去了。身后三步，每一步，都是你的味道。”',
          pass: n => '陆昭伸出手臂把你挡在身后，侧耳听了两秒：“' + n + '，一个人，离门四米。”她用手势示意你跟紧，手向后伸过来，找到了你的手，拉到自己腰后，按住，没有放开。', hush: '她几乎是把你夹在胳膊底下带过去的，脚步轻得连灰尘都没有惊动。到了安全的地方，她把你放下来，仔仔细细地替你抚平衣服，抚到领口，手停住了：“……你刚才，贴得太近了。我差点，走错了路。”',
          tease: '你从背后环住她，手指挑开了制服的下摆。她站在离门四米的地方，全身的肌肉一块一块地绷紧，却没有制止你，只是把手反过来，死死抓住了你的大腿。里面的人走动了一下，她连呼吸都停了，只有皮肤，烫得吓人。',
          ask: z => '“更改目的地，”陆昭横过手臂拦住了你，盯着墙上的壁灯，“' + z + '。出入口一个，视线死角三处，隔音良好。”你看着她。她的耳朵慢慢地红了起来，“……以上，全部是私人理由。”', there: '她锁门，关灯，检查窗户，每一步都干脆利落。做完了，她站在屋子中间，忽然不知道该把手放在哪里。“勘察过两次，”她承认，“每一次，都在想，你坐在哪里，我……跪在哪里。”', later: '“是。”她收起手臂，让开路，重新走回你前面半步。走出很远，她头也不回地说，“那个地方，我给你留着。钥匙，只有一把。”' }
      };
      const WALK_KINDS = ['corner', 'pass', 'ask'];
      // 她愿意，而且路上只有你们两个；每个时段最多两回
      function walkReady(c) { return c.trust >= 55 && c.alert < 65 && !c.restrained && !openDebts(c.id).length && !(c.walkKey === phaseIndex() && c.walkN >= 2); }
      function walkScene(id) {
        const c = getChar(id);
        if (!c || !walkReady(c) || busy() || anyLayer()) return;
        const here = state.player.zone;
        const near = state.characters.filter(o => o.id !== id && !o.following && !o.restrained && o.zone !== here);
        const spots = INVITE_ZONES[id].filter(z => ROOMS[z] && z !== here && !(state.lockedRooms || {})[z]);
        let k = c.walkAt || 0;
        for (let i = 0; i < 3; i++, k++) { const kind = WALK_KINDS[k % 3]; if (kind === 'pass' ? near.length : kind === 'ask' ? spots.length : true) break; }
        const kind = WALK_KINDS[k % 3], L = WALK[id], close = () => closeSheet('moment');
        c.walkAt = (k + 1) % 3; c.walkN = c.walkKey === phaseIndex() ? c.walkN + 1 : 1; c.walkKey = phaseIndex();
        let intro = '';
        const show = (art, title, text) => { keepsake(id, 'walk', ['pair', 2], intro + '\n\n' + text); checkEvolution(c); saveState(); renderUI(); openingStep(art, title, text, [['继续往前走', '', close]]); };
        const start = (dialogue, tension) => { keepsake(id, 'walk', ['pair', 2], intro + '\n\n' + dialogue); close(); openedByHer(c, { tension, expr: '一路上都在忍', dialogue }); };
        const alone = others(c).length === 0;
        playTone('beat'); vibrate([20, 60, 20]); saveState();
        if (kind === 'corner') {
          intro = L.corner;
          openingStep(artPair(id, 2), '转角', L.corner, [
            ['吻她', '+依赖', () => { gainDep(c, 8); show(artPair(id, 3), '转角', L.kiss); }],
            ['牵住她的手，接着走', '+信任', () => { gainTrust(c, 6); show(artPair(id, 1), '一起走', L.hand); }],
            ...(alone && c.trust >= 62 ? [['不走了，就是现在', '接着亲近', () => { addLog('【随行】你和' + c.name + '没能好好走完这段路。', 'info'); start(L.cant, 66); }]] : [])]);
        } else if (kind === 'pass') {
          const w = near[Math.floor(Math.random() * near.length)], risk = Math.min(65, Math.round(18 + w.alert * 0.35));
          intro = L.pass(w.name);
          openingStep(artDoor(), w.name + '的门口', L.pass(w.name), [
            ['偏在这里停下，逗她', risk + '% 被听见', () => {
              const heard = Math.random() * 100 < risk;
              gainDep(c, 11);
              if (heard) { gainAlert(w, 10); c.alert = clamp100(c.alert + 6); bumpRumor(5, w.name + '听见了动静'); addLog('【随行】' + w.name + '听见了门外的动静。', 'warn'); playTone('warn'); }
              show(artPair(id, 3), heard ? '里面忽然静了' : '没有人听见', L.tease + (heard ? '\n说话声停了。' + w.name + '走到门边，你们在最后一刻闪进了拐角，她只看见一片还在晃的衣角。' : ''));
            }],
            ['捂住她的嘴，快走', '+信任', () => { gainTrust(c, 6); show(artPair(id, 2), '溜过去了', L.hush); }]]);
        } else {
          const z = spots[Math.floor((state.night + c.walkN) % spots.length)];
          intro = L.ask(ROOMS[z].name);
          openingStep(artPair(id, 1), '她拉住了你', L.ask(ROOMS[z].name), [
            ['听她的，跟她走', '5 分钟 · 接着亲近', () => {
              if (!advanceMinutes(5)) return;
              state.characters.filter(o => o.id !== id && o.zone === z && !o.restrained).forEach(o => { o.zone = z === 'living' ? 'garden' : 'living'; });
              state.player.zone = z; c.zone = z; updateRainAcoustics();
              addLog('【随行】' + c.name + '带你去了' + ROOMS[z].name + '。', 'info');
              start(L.there, 60);
            }],
            ['先去原来的地方，晚点再说', '她会记着', () => { gainDep(c, 5); show(artPair(id, 1), '晚一点', L.later); }]]);
        }
      }

      function toggleFollow(charId) {
        const char = getChar(charId);
        if (!char || char.restrained) return;
        if (!char.following && !willingToMeet(char)) {
          char.alert = clamp100(char.alert + 4);
          addLog(char.name + '不愿单独随你走动，留在了原地。', 'warn');
          playTone('warn'); showToast(char.name + '拒绝随行（信任不足或警觉过高）', 'warn');
        } else {
          char.following = !char.following;
          addLog(char.name + (char.following ? '同意随你同行。' : '留在了原地。'), 'info');
          playTone('ok');
        }
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // 未结债务每过一夜：债主信任下降、警觉上升（单人最多按 3 笔计）
      function debtPenalty(charId) {
        const n = Math.min(3, openDebts(charId).length);
        return { count: n, trust: n * 6, alert: n * 8 };
      }

      function repayDebt(charId) {
        const char = getChar(charId);
        const debt = openDebts(charId)[0];
        if (!char || !debt || !advanceMinutes(20)) return;
        debt.resolved = true;
        char.trust = clamp100(char.trust + 6); char.alert = clamp100(char.alert - 8);
        addLog('【偿还债务】你向' + char.name + '坦承违约并作出补偿，一笔债务结清。', 'info');
        playTone('ok'); showToast('已结清一笔对' + char.name + '的债务', 'info');
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // ===== 依赖：索取 / 给予 / 中断 =====
      function phaseIndex() { return state.night * 2 + (state.phase === 'night' ? 1 : 0); }
      function isCooling(c) { return (c.coolUntil || 0) > phaseIndex(); }
      // once：心事与事件是一次性的，不受每时段涨幅限制
      function gainDep(c, n, once) {
        if (isCooling(c)) return;
        const v = (c.traitKey === 'devoted' ? n * 1.5 : n) * tired(c);
        c.dependency = clamp100(c.dependency + slower(c.dependency, once ? v : paced(c, 'dep', v)));
      }

      function loseDep(c, n) {
        c.dependency = clamp100(c.dependency - n);
        if (c.dependency < 45 && ['情感依赖', '深度顺从'].includes(c.evolvedTrait)) {
          c.evolvedTrait = '重新自主';
          addLog('【倾向演变】' + c.name + '不再以你为中心，变得「重新自主」。', 'info');
        }
      }

      function comfortChar(charId) {
        const char = getChar(charId);
        if (!char || !char.craving || char.zone !== state.player.zone || !advanceMinutes(20)) return;
        char.craving = false; char.neglect = 0;
        gainTrust(char, 5); char.alert = clamp100(char.alert - 8); gainDep(char, 8);
        checkEvolution(char);
        addLog('【依赖 · 给予】你陪了' + char.name + '一会儿，她安定下来，也更习惯有你在。', 'info');
        playTone('ok'); showToast(char.name + '安定了下来', 'info');
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      function declineCraving(charId) {
        const char = getChar(charId);
        if (!char || !char.craving || !advanceMinutes(5)) return;
        char.craving = false; char.neglect = 0;
        char.trust = clamp100(char.trust - 3); char.alert = clamp100(char.alert + 4); loseDep(char, 6);
        state.dmThreads[charId].msgs.push({ from: 'me', time: formatClock(state.minutes), text: '今天不方便，早点休息，别等我。' },
          { from: 'them', time: formatClock(state.minutes), text: '……好。谢谢你至少告诉了我。' });
        addLog('【依赖 · 婉拒】你明确回绝了' + char.name + '，她有些失落，但没有空等。', 'info');
        playTone('ok'); saveState(); renderUI();
      }

      function breakDependency(charId) {
        const char = getChar(charId);
        if (!char || char.dependency < 40 || isCooling(char) || !advanceMinutes(15)) return;
        char.craving = false; char.neglect = 0; char.coolUntil = phaseIndex() + 2;
        char.trust = clamp100(char.trust - 6); char.alert = clamp100(char.alert + 10); loseDep(char, 20);
        addLog('【依赖 · 中断】你主动与' + char.name + '拉开距离，这份依赖暂时不会再加深。', 'warn');
        playTone('warn'); showToast('你与' + char.name + '拉开了距离', 'warn');
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // 时段切换：先结算没有回应的索取，再由依赖最深的两人提出新的索取
      function settleCravings() {
        state.characters.filter(c => c.craving).forEach(c => {
          c.neglect = (c.neglect || 0) + 1;
          c.trust = clamp100(c.trust - 5); c.alert = clamp100(c.alert + 10);
          if (c.neglect >= 2) {
            c.neglect = 0; loseDep(c, 25);
            addLog('【依赖 · 断裂】' + c.name + '两次没有等到你，她决定不再等了。', 'danger');
          } else addLog('【依赖 · 落空】' + c.name + '等了很久，你没有回应。', 'warn');
          c.craving = false;
        });
      }
      function raiseCravings() {
        state.characters.filter(c => c.dependency >= 50 && !isCooling(c)).sort((a, b) => b.dependency - a.dependency).slice(0, 2).forEach(c => {
          c.craving = true;
          const ask = { lin: '你在哪里？……不用做什么，陪我待一会儿就好。', shen: '我有点静不下来。能不能过来一下？', gu: '有空的话来一趟。别多想，我只是不想一个人待着。', xu: '这话我只说一次：我想见你。', jiang: '我弹了你喜欢的那首……你不来听吗？', su: '酒醒好了，人还没到。你什么时候来？', wen: '我分析了很久，结论很简单：我想你过来。', lu: '过来。……不是命令，是请求。' };
          pushIncomingDm(c.id, ask[c.id]);
          // 依赖很深又落空过的人，会直接来找你
          if (c.dependency >= 70 && c.neglect && !c.restrained && !c.following && !(c.traitKey === 'risk_averse' && state.player.zone === 'rooftop')) { c.tipZone = state.player.zone; c.patrolCd = 2; }
        });
      }

      // ===== 分享与交换：提议 → 双方同意 → 执行 → 事后 =====
      // 每个人单独判断；把柄和限制状态都不能换来同意
      const SHARE_MODES = { share: '三人相处', swap: '交换独处' };
      const PAIR_BIAS = { 'jiang+lin': 6, 'jiang+su': 10, 'lu+su': -8, 'lu+xu': -10, 'shen+wen': 10, 'gu+wen': -8, 'gu+lu': -12, 'lin+shen': 8, 'shen+xu': 4, 'gu+shen': -30, 'gu+xu': -8 };
      // [同意, 附条件同意（要求保密）]
      const SHARE_LINES = {
        lin:  ['“我可以。只是谁想停，就停，好吗？”', '“可以……但别让其他人知道。”'],
        shen: ['“好。如果我说停，你们要听我的。”', '“我愿意试试……但今晚的事，不能传出这个房间。”'],
        gu:   ['“没有意见。规矩很简单：任何人喊停，都算数。”', '“可以谈。前提是没有第四个人知道。”'],
        xu:   ['“行。我随时可以离开，你们也是。”', '“我有一个条件：谁都不许往外说，包括我自己。”'],
        jiang: ['“好啊，你们都在，我很高兴。”', '“可以……只是别让别人觉得，是我求来的。”'],
        su:   ['“三个人？那得开瓶好的。谁想走，门就在那儿。”', '“行，不过这一回，还是关起门来吧。”'],
        wen:  ['“可以。每个人都有随时停下的权利，我会替你们留意。”', '“前提是保密，对在场的每个人都是。”'],
        lu:   ['“我同意。有人喊停，我第一个开门。”', '“可以，但消息走漏，我只找你。”']
      };
      function busy() { return !!(state.negotiation || state.share || state.orders); }
      function inTalk(id) {
        const n = state.negotiation, s = state.share, o = state.orders;
        return !!((o && o.id === id) || (n && n.targetId === id) || (s && (s.a === id || s.b === id)));
      }

      function shareWill(char, other, mode) {
        let v = char.trust * 0.6 + char.dependency * 0.3 - char.alert * 0.35 + 25 - openDebts(char.id).length * 12;
        v += pairScore(char.id, other.id);
        if (char.traitKey === 'submissive') v += 6;
        if (char.traitKey === 'risk_averse' && ROOMS[state.player.zone].baseExposure[state.phase] >= 60) v -= 20;
        if (mode === 'swap') v -= 6;
        return Math.round(v);
      }

      function proposeShare(aId, bId, mode) {
        const a = getChar(aId), b = getChar(bId), zone = state.player.zone;
        if (busy() || !a || !b || a === b || a.zone !== zone || b.zone !== zone || a.restrained || b.restrained) return;
        if (state.shareKey === phaseIndex()) { showToast('这个时段已经提过一次了', 'warn'); return; }
        if (!advanceMinutes(10)) return;
        state.shareKey = phaseIndex();
        closeSheet('sheetAction');
        const wills = [a, b].map((c, i) => ({ c, v: shareWill(c, i ? a : b, mode) }));
        const no = wills.filter(w => w.v < 35);
        if (no.length) {
          no.forEach(w => { w.c.alert = clamp100(w.c.alert + 6); });
          const names = no.map(w => w.c.name).join('、');
          addLog('【分享提议】' + names + '拒绝了「' + SHARE_MODES[mode] + '」，提议就此作罢。', 'warn');
          playTone('warn'); showToast(names + '不同意，提议作罢', 'warn');
          saveState(); renderUI(); return;
        }
        const secretFor = wills.filter(w => w.v < 50).map(w => w.c.id);
        const low = wills[0].v <= wills[1].v ? wills[0] : wills[1];
        state.share = { a: aId, b: bId, mode, stage: 'ask', secretFor, secret: false, witnesses: [], stopped: false, crossed: false,
          hesitant: low.v < 62 ? low.c.id : null,
          text: wills.map(w => w.c.name + '：' + SHARE_LINES[w.c.id][w.v < 50 ? 1 : 0]).join('\n') };
        addLog('【分享提议】你向' + a.name + '与' + b.name + '提出「' + SHARE_MODES[mode] + '」，两人各自表了态。', 'info');
        playTone('ok'); saveState(); renderUI();
      }

      function witnessShare(w) {
        const s = state.share, a = getChar(s.a), b = getChar(s.b);
        if (s.witnesses.includes(w.name)) return;
        s.witnesses.push(w.name);
        handleWitness(w, a, SHARE_MODES[s.mode]);
        addRecord('leverage', w.id, b.id, w.name + '因目击掌握了' + b.name + '的把柄。');
        gainAlert(b, 14);
        if (s.secret) s.secretFor.forEach(id => addRecord('debt', id, 'player', '条件债务：对' + getChar(id).name + '违背「严格保密」（被' + w.name + '撞见）。', 'secret'));
        s.secret = false;
      }

      function grantIntel(from) {
        const clue = Object.values(ROOM_CLUES).find(c => !state.discoveredClues.includes(c.id) && c.grantLeverageTarget !== state.share.a && c.grantLeverageTarget !== state.share.b);
        if (clue) {
          state.discoveredClues.push(clue.id);
          markAlbum('clues', clue.id);
          if (clue.id === 'clue_basement') state.perks.hiddenDoorUnlocked = true;
          checkQuest('clue', Object.keys(ROOM_CLUES).find(z => ROOM_CLUES[z] === clue));
          addRecord('leverage', 'player', clue.grantLeverageTarget, clue.leverageSummary);
          addLog('【交换所得】' + from.name + '告诉你「' + clue.title + '」的下落。' + clue.desc, 'info');
          showToast('获得证物：' + clue.title, 'info');
        } else {
          state.characters.forEach(c => { if (!inTalk(c.id)) c.alert = clamp100(c.alert - 6); });
          addLog('【交换所得】' + from.name + '替你在其他人面前说了话，她们的警觉有所下降。', 'info');
        }
      }

      // ===== 交换独处：门没有关严，她们知道你在外面 =====
      // say/yield 由先进门的人说，re/near 由另一个人接；n 是对方的名字
      const DOOR = {
        lin: {
          say: n => '林澈的声音很轻，轻得你要屏住呼吸才听得见：“' + n + '，他也这样看过你吗？……就是，看到你忘了自己在做什么。”',
          re: () => '停了很久。“我学不来怎么讨人喜欢，”林澈说，“我只会记住。他喜欢人家碰他哪里，我都记着，要我……画给你看吗？”',
          near: n => '椅子响了一声。是林澈，她站起来的时候一定碰倒了什么。“' + n + '，”她抖着声音，却没有停，“我想知道，你尝起来是不是和他说的一样。”',
          yield: () => '林澈“啊”了一声，短短的，像铅笔忽然折断。然后是衣料摩擦的声音，和她越来越跟不上的呼吸。她说：“别……别停下来问我。”',
          end: '林澈咬住了什么，大概是自己的手背。可门板太薄了，薄得连她忍着没出声的那一下，你都听见了。',
          knock: '里面一阵慌乱。林澈的声音贴着门缝传出来，又羞又软：“……你、你都听见了？”顿了顿，“那你，再站近一点。”',
          open: '林澈来开的门，衬衫扣子错了一颗，不敢抬头，只伸出两根手指，勾住你的袖口，往里拉。',
          tale: n => '“是' + n + '先靠过来的，”林澈把脸藏在你怀里，过了一会儿，又老老实实地补了一句，“……我没有躲。我心里想的是，你就在门外。”',
          dm: n => '我今天又碰到' + n + '了，我们谁都没敢看谁。我是不是，有一点学坏了？' },
        shen: {
          say: n => '“' + n + '，你也会抖吗？”是沈微在问，“第一次他碰我的时候，我抖得像只落水的小猫，他就停下来等。等到我自己着急了，去拉他。”',
          re: () => '“哎呀，你别这么看着我，”沈微小声求饶，“你一看我，我就想起他。想起他，我就……你摸，我的脸好烫。”',
          near: n => '脚步声，很小，走两步停一步。“我可以抱你一下吗？”沈微问。大概是得到了准许，她舒舒服服地叹了口气，又得寸进尺，“' + n + '，那……再下面一点呢？”',
          yield: () => '沈微咯咯地笑，说痒，笑着笑着就断了气，变成一串细细碎碎的、连她自己也听不懂的话。中间有一句你听清了：“……他就在外面，听得见的。”',
          end: '沈微叫了一声，自己捂住了，然后又松开手，像是忽然想通了：反正，外面那个人是你。',
          knock: '沈微“呀”地一声，好像躲进了谁的怀里。过了几秒，门缝里伸出她的小手，胡乱地摸到你，捏了一下，又飞快地缩了回去。',
          open: '沈微裹着一条毯子把门拉开，头发乱得像刚睡醒，冲你张开手臂：“我们都在说你。你再不进来，我就要说漏嘴了。”',
          tale: n => '“是我先亲的！”沈微骄傲地宣布，说完才想起要害羞，“' + n + '说我没有这个胆子，我就……嗯，亲了两下。第二下，是替你亲的。”',
          dm: n => n + '送了我一颗糖，说是封口费。可是我想告诉所有人，怎么办？' },
        gu: {
          say: n => '顾言倒了两杯酒，你听得见冰块的声音。“说说看，' + n + '，”她慢条斯理地，“他在你那里，也是那副不肯先开口的样子？……呵。那我就放心了，他对谁都一样坏。”',
          re: () => '“你问我他好在哪里？”顾言笑了一声，沉默了一下，声音低下去，“他让我输过。只有一次。我到现在，还想再输一次。”',
          near: n => '高跟鞋一步，一步，停住了。“门外有人在听，”顾言说，声音不大不小，分明是说给你的，“' + n + '，我们别让他白站着。抬头。”',
          yield: () => '有什么东西被扫到了地上。顾言平时那把又冷又稳的嗓子，裂开了一条缝：“……谁教你的。”她喘了口气，“算了，我知道是谁教的。继续。”',
          end: '顾言没有出声。你只听见她的指甲，从门板的那一面，慢慢地，慢慢地，划了下来，正好停在你手边。',
          knock: '里面静了一瞬。“加座收费，”顾言隔着门说，气息还没有喘匀，“旁听，也收费。你欠两笔了。”',
          open: '门开了一条缝，顾言倚在门边，衬衫的下摆垂在外面，口红没有了。她上下打量你，用一根手指点在你的喉结上：“听得，还满意吗？”',
          tale: n => '“是她先动的，”顾言对着窗玻璃补口红，语气像在读判决书，“我不过是没有反对。”她在玻璃里看见你的表情，合上了盖子，“……好吧。是我让她抬的头。”',
          dm: n => '跟' + n + '在走廊里碰上，她朝我点了点头。我也点了点头。我这辈子，没有签过比这更暧昧的互不追究协议。' },
        xu: {
          say: n => '“采访你一个问题，”许诺压着嗓子，“他，第一次是怎么把你弄到手的？”她等了等，“……' + n + '，你别笑。我是真的想知道，我是不是和你一样好骗。”',
          re: () => '“无可奉告。”许诺说。过了几秒，自己先憋不住了，“行吧。他会等。你知道对一个只会逃的人来说，有个人站在那儿不追，光是等你，有多要命吗？”',
          near: n => '“咔嗒”一声，是许诺把录音笔关掉，搁在桌上。“以下内容，不留底，”她说，声音已经近得不像在桌子那边了，“' + n + '，闭眼。我一紧张，就会咬人。”',
          yield: () => '许诺说了句脏话，后半截忽然没了声音，像是被谁堵了回去。再听见的时候，她的声音已经全哑了：“他肯定……在外面……做笔录。”',
          end: '许诺把脸埋进了什么软的东西里，喊了一个名字。你听得很清楚，那是你的名字。',
          knock: '“谁？！”许诺条件反射地喝了一声，紧接着反应过来，隔着门踹了一脚，“……你有病啊！吓死我了！”踹完，又小声说，“别走。”',
          open: '许诺探出半个脑袋，先看左边，再看右边，然后一把揪住你的衣领，把你拽了进去，门“砰”地关上：“共犯，进来签字。”',
          tale: n => '“我客观陈述，”许诺板着脸，“是' + n + '先解的扣子。我解的是第二颗。第三颗……”她低头翻了翻那本根本没打开的笔记，“第三颗的归属，存在争议。”',
          dm: n => '我和' + n + '对过口供了。版本一共三个，你想听哪一个？真的那个，要当面讲。' },
        jiang: {
          say: n => '江晚在里面轻轻哼着什么，哼到一半，停了。“' + n + '，你听过他的呼吸吗？”她问，“在最安静的时候。我把它写进曲子里了，还没有给他听过。”',
          re: () => '“我以前以为，被人喜欢，就是要一直弹，不能停，”江晚慢慢地说，“后来他把我的手拿下来，放在他身上。他说，不弹，也可以。”',
          near: n => '“' + n + '，把手给我。”江晚说。接着是很长的一段安静，然后，有人轻轻地倒吸了一口气。江晚笑了：“听，你这里的音，比我高半个调。”',
          yield: () => '江晚的声音飘了起来，不成曲，也不成句，一会儿高，一会儿低。高上去的时候，她喊“等等”，低下来的时候，她说“不要等”。',
          end: '两个声音叠在一起，江晚的在上面，又细又亮，拖得很长很长。你站在门外，手心全是汗，像听了一场只卖出一张票的音乐会。',
          knock: '你敲了两下，里面也敲了两下回来，三长一短，是江晚。她贴着门，气息热热地透过来：“这一段还没有完。你再替我们，打一会儿拍子。”',
          open: '江晚赤着脚来开门，裙子的带子只系了一边。她没有说话，牵起你的手放在自己心口，让你听那里跳得有多快，然后倒退着，把你一步一步，领了进去。',
          tale: n => '“她先起的调，我跟的，”江晚趴在你膝上，用手指在你腿上弹给你看，“' + n + '弹到这里，我就弹到这里。后来……”她把脸贴了下来，“后来就分不清，哪一只手是谁的了。”',
          dm: n => '我把昨天那段写成了二重奏，' + n + '说高声部太害羞了。可是高声部，明明是她。' },
        su: {
          say: n => '苏棠的大嗓门压都压不住：“' + n + '，你老实说，他是不是也咬你耳朵？”里面乱了一阵。“脸红什么！来来来，喝一口，喝了就好说了。”',
          re: () => '“他呀，”苏棠咂咂嘴，“看着斯斯文文，关了灯，啧。”她忽然不笑了，声音也软了，“……可完事了，他会给我倒杯温水。老娘就是栽在那杯水上的。”',
          near: n => '“光说多没劲，”苏棠说，“我给你学学，他是怎么亲人的啊。先这样，扶住这儿。”一阵很轻的水声。她含含糊糊地问，“' + n + '，像不像？……不像？那再来一次。”',
          yield: () => '苏棠哈哈大笑，说别挠，别挠那儿，笑到一半猛地抽了口气。“哎哟，行啊你，”她的声音忽然化成了一摊，“真人不露相……再、再往左一点。”',
          end: '苏棠是一点也不打算替你省着的。隔着一扇门，她把什么都嚷嚷出来了，最后一嗓子又甜又哑，末了还没忘了喊一声：“外头那个，眼馋了吧！”',
          knock: '“听墙根的来啦！”苏棠乐了，隔着门跟你碰了碰杯子，叮的一声，“干敲有什么用，说句好听的，姐姐考虑考虑给你开。”',
          open: '门哗地大开，苏棠叉着腰站在门口，领口歪到了一边，一身的酒香。“磨蹭什么呢！”她揪住你的手腕往里拖，“给你留了中间的位置。”',
          tale: n => '“全是我干的，她是被我带坏的，”苏棠一拍胸口，讲义气极了，讲完又凑到你耳边，压低了嗓门，“不过我跟你说，' + n + '后来那股劲儿啊……啧啧，谁带坏谁，还真不好说。”',
          dm: n => '我给' + n + '调了杯新酒，取名叫“隔墙有耳”。你也有份，过来喝。' },
        wen: {
          say: n => '“在这里说的话，不会传出去，”温以宁柔声说，停了一下，“除了门外那一位。”她好像笑了笑，“那么，' + n + '，第一次想到他，是在什么时候？身体的，什么地方？”',
          re: () => '“轮到我了吗？”温以宁安静了很久，“……我想他的时候，会把发簪拆下来，再重新盘一次。有一天，我盘了十一次。”',
          near: n => '“语言，到这里就不够用了，”温以宁说。你听见眼镜被折起来，轻轻放在桌上的声音。“' + n + '，我可以吗？”她问得很有礼貌，然后有很久很久，谁都没有再说话。',
          yield: () => '温以宁还想把那句话说完整：“我现在的感受是……”她试了三次，一次比一次短，最后只剩下一个长长的、完全不讲道理的叹息。',
          end: '那个从来不提高声音的人，提高了声音。只有一声，很快就被她自己收了回去，可是你知道，她会记得，你也会。',
          knock: '“请稍等，”温以宁说，声音还是温和的，只是每个字之间，都多了一次呼吸，“我们……正在进行到……很重要的部分。你可以，继续听。”',
          open: '温以宁打开门，长发披散着，衣领也没有理好，她却一点也没有要遮掩的意思。“我们讨论过了，”她侧过身，让出一条路，“结论是，缺你。”',
          tale: n => '“客观地说，”温以宁把头靠在你肩上，“是一次很成功的，互相投射。我们都把对方，当成了你。”她停下来，像在回味什么，“……不过到了后半段，我确实只想着' + n + '。你会介意吗？”',
          dm: n => n + '今天约了我喝茶。我们聊了两壶茶的天气，和半句你。那半句，比两壶茶都长。' },
        lu: {
          say: n => '“他有没有跟你说过，”陆昭的声音硬邦邦的，像在盘问，“我左肩怕痒？”隔了两秒，“……没有？”她松了口气，“他很守信。' + n + '，这句，你就当没有听见。”',
          re: () => '“我不善言辞，”陆昭说。沉默。椅子吱呀响了一下。“我替他挡过门。他替我，解过扣子。”又是沉默，“……后面那件，更难。”',
          near: n => '两声闷响，是手套落在地上。“' + n + '，我手重，”陆昭说得很慢，“疼就说。”过了一会儿，另一个人笑着说了句什么，她的声音一下子低了八度，“……收到。那我，不轻了。”',
          yield: () => '陆昭把呼吸压得死死的，你几乎以为里面没有人了。然后床架，或是桌子，发出一声不堪重负的响。她从牙缝里挤出两个字：“再来。”',
          end: '她忍到了最后一秒。那声低吼闷在喉咙里，沉沉地滚过地板，一直传到你的脚底下。',
          knock: '你还没有敲第二下，陆昭的声音就到了门边：“口令。”你说了她的名字。里面静了片刻，“……正确。”她没有开门，掌心贴上了门板，正对着你的手，“原地，警戒。”',
          open: '陆昭把门拉开，制服只剩一只袖子还套着，浑身蒸着热气。她先探身看了看走廊，确认安全，然后伸手，一把将你扛了进去。',
          tale: n => '“我先动的手，”陆昭站得笔直，一个人把责任全揽了，“与' + n + '无关。”你看着她脖子上那几处红印。她抬手捂住，耳朵全红了，“……她，有一定责任。”',
          dm: n => '训练时走神三次。' + n + '在场边看着，笑了三次。建议：下次，三人同训。' }
      };
      function doorOpen(s) { return s.mode === 'swap' && s.stage === 'during' && !s.hesitant && !s.crossed && !s.stopped && !s.witnesses.length; }
      // 推门进去，要她们两个都愿意
      function doorWilling(s) { const a = getChar(s.a), b = getChar(s.b); return (s.ear || 0) >= 1 && shareWill(a, b, 'share') >= 52 && shareWill(b, a, 'share') >= 52; }

      function trioOpen(s) { return s.mode === 'share' && s.stage === 'during' && !s.hesitant && !s.crossed && !s.stopped && (s.close || 0) > 0; }
      function playShare(move) {
        const s = state.share;
        if (!s) return;
        const a = getChar(s.a), b = getChar(s.b), both = [a, b], h = s.hesitant && getChar(s.hesitant);
        const toAfter = text => { s.stage = 'after'; s.text = text; };
        const doubt = c => s.mode === 'swap' ? '你守在门外。手机亮了，是' + c.name + '：“我想先停一下。”' : c.name + '慢了下来，目光越过你，看向门口。';
        if (move === 'cancel') {
          addLog('【分享提议】你收回了提议，没有人为难。', 'info'); state.share = null;
        } else if (move === 'begin') {
          state.minutes = Math.min(PHASE_LIMIT, state.minutes + 30);
          s.secret = s.secretFor.length > 0; s.stage = 'during';
          s.text = h ? doubt(h) : s.mode === 'swap' ? '你退出来，' + b.name + '却没有把门关严。她从门缝里看了你一眼：“你可以听。”毛玻璃把两个人晕成一幅没干的水彩。' : '没有人急着说话。雨声里，三个人慢慢找到了彼此都舒服的距离。';
          state.characters.filter(c => c.zone === state.player.zone && !inTalk(c.id)).forEach(witnessShare);
          playTone('ok');
        } else if (move === 'check') {
          both.forEach(c => { gainTrust(c, 4); });
          s.hesitant = null;
          if (h.trust >= 55) { s.text = h.name + '：“……没事。你问了这一句，我就放心了。”'; addLog('你停下来确认' + h.name + '的意思，她愿意继续。', 'info'); }
          else { s.stopped = true; toAfter(h.name + '：“今天就到这里吧。”没有人追问，也没有人不满。'); addLog('你停下来确认' + h.name + '的意思，一切到此为止。', 'info'); }
          playTone('ok');
        } else if (move === 'closer') {
          s.close = s.close || 0;
          if (s.mode !== 'share' || s.stage !== 'during' || h || s.crossed || s.close >= 2) return;
          s.text = SHARE_HEAT[a.id][s.close] + '\n' + SHARE_HEAT[b.id][s.close];
          s.close += 1;
          both.forEach(c => { gainDep(c, 6); gainTrust(c, 3); checkEvolution(c); });
          playTone('beat'); vibrate([20, 60, 20]);
          const low = a.trust <= b.trust ? a : b;
          if (low.trust < 62 && Math.random() < 0.35) { s.hesitant = low.id; s.text += '\n' + doubt(low); }
        } else if (move === 'eye_a' || move === 'eye_b') {
          const c = move === 'eye_a' ? a : b, o = c === a ? b : a;
          s.eyes = s.eyes || [];
          if (!trioOpen(s) || s.eyes.includes(c.id)) return;
          s.eyes.push(c.id); s.text = TRIO_FOCUS[c.id] + '\n' + TRIO_WATCH[o.id];
          gainDep(c, 6); gainTrust(c, 2);
          // 两个人都照顾到，谁也不会被落下
          if (s.eyes.length === 2) { gainTrust(a, 3); gainTrust(b, 3); }
          checkEvolution(c); playTone('beat'); vibrate([20, 60, 20]);
        } else if (move === 'pair_a' || move === 'pair_b') {
          const c = move === 'pair_a' ? a : b, o = c === a ? b : a;
          if (!trioOpen(s) || s.pair) return;
          if (o.trust < 45) { s.hesitant = o.id; s.text = c.name + '靠过去的时候，' + doubt(o); }
          else { s.pair = c.id; s.text = TRIO_LEAD[c.id](o.name); both.forEach(x => { gainDep(x, 4); checkEvolution(x); }); shiftPair(a.id, b.id, 6); playTone('beat'); vibrate([20, 60, 20]); }
        } else if (move === 'nest') {
          if (s.stage !== 'after' || s.nested || s.stopped || s.crossed || !s.close) return;
          s.nested = true; state.minutes = Math.min(PHASE_LIMIT, state.minutes + 10);
          s.text = '谁也没有走。' + TRIO_NEST[a.id] + TRIO_NEST[b.id];
          both.forEach(c => { gainTrust(c, 3); gainDep(c, 3); c.alert = clamp100(c.alert - 6); }); playTone('ok');
        } else if (move === 'listen') {
          s.ear = s.ear || 0;
          if (!doorOpen(s) || s.ear >= 3) return;
          s.text = s.ear === 0 ? DOOR[a.id].say(b.name) + '\n' + DOOR[b.id].re() : s.ear === 1 ? DOOR[b.id].near(a.name) + '\n' + DOOR[a.id].yield() : DOOR[a.id].end + '\n' + DOOR[b.id].end;
          s.ear += 1; both.forEach(c => { gainDep(c, 4); checkEvolution(c); }); shiftPair(a.id, b.id, 4);
          playTone('beat'); vibrate([20, 60, 20]);
        } else if (move === 'knock') {
          if (!doorOpen(s) || s.knocked || !s.ear) return;
          // 更放得开的那个先应你
          const c = a.dependency >= b.dependency ? a : b;
          s.knocked = true; s.text = DOOR[c.id].knock; gainDep(c, 7); gainTrust(c, 2); playTone('ok');
        } else if (move === 'enter') {
          if (!doorOpen(s) || !doorWilling(s)) return;
          const c = a.trust >= b.trust ? a : b;
          s.mode = 'share'; s.close = 1; s.entered = true; s.text = DOOR[c.id].open;
          both.forEach(x => { gainDep(x, 6); gainTrust(x, 3); checkEvolution(x); });
          addLog('【交换独处】' + c.name + '开了门，她们让你进去。', 'info'); playTone('beat'); vibrate([20, 60, 20]);
        } else if (move === 'tale_a' || move === 'tale_b') {
          const c = move === 'tale_a' ? a : b, o = c === a ? b : a;
          s.tales = s.tales || [];
          if (s.stage !== 'after' || !s.ear || s.stopped || s.crossed || s.tales.includes(c.id)) return;
          s.tales.push(c.id); s.text = DOOR[c.id].tale(o.name); gainTrust(c, 3); gainDep(c, 3); playTone('ok');
        } else if (move === 'stop') {
          s.stopped = true; both.forEach(c => { gainTrust(c, 4); });
          toAfter('你先叫了停。紧绷的气氛松开，两个人都看了你一眼。'); playTone('ok');
        } else if (move === 'ignore') {
          s.crossed = true;
          h.trust = clamp100(h.trust - 20); h.alert = clamp100(h.alert + 20);
          both.filter(c => c !== h).forEach(c => { c.trust = clamp100(c.trust - 10); c.alert = clamp100(c.alert + 8); });
          addRecord('transgression', 'player', h.id, '越界记录：在「' + SHARE_MODES[s.mode] + '」中无视' + h.name + '的停止示意。');
          addRecord('debt', h.id, 'player', '条件债务：对' + h.name + '违背「谁想停，就停」。', 'stop');
          addLog('【越界】你无视了' + h.name + '的停止示意，另一人也看在眼里。', 'danger');
          toAfter('结束之后，' + h.name + '没有再看你。'); playTone('danger');
        } else if (move === 'finish') {
          both.forEach(c => { gainTrust(c, 4); });
          toAfter(s.mode === 'swap' ? '门开了。' + b.name + '经过你身边时停了一下：“作为交换，有件事你该知道。”' : '灯光重新调亮，三个人各自整理衣袖，谁也没有先开口。');
          if (s.close) s.text = peakMoment(artTrioOut(a.id, b.id), '灯灭了', trioPeak(a, b)) + s.text;
          if (s.mode === 'swap' && (s.ear || 0) >= 3) s.text = peakMoment(artGlass(a.id, b.id, 4), '灯灭了', '毛玻璃后面的颜色一下子全暗了，只剩雨声，和两个人慢慢平复的呼吸。你的手还贴在门上，门是热的。') + s.text;
          if (s.mode === 'swap' || s.entered) grantIntel(b);
          playTone('ok');
        } else {
          const cared = move === 'care_both' ? both : move === 'care_a' ? [a] : move === 'care_b' ? [b] : [];
          both.forEach(c => {
            if (cared.includes(c)) { gainTrust(c, (cared.length === 2 ? 5 : 8)); gainDep(c, cared.length === 2 ? 5 : 10); c.craving = false; }
            else if (c.dependency >= 50 || cared.length === 1) { c.trust = clamp100(c.trust - 6); c.alert = clamp100(c.alert + 10); addLog(c.name + '注意到自己被落下了。', 'warn'); }
            checkEvolution(c);
          });
          if (move === 'care_both') state.minutes = Math.min(PHASE_LIMIT, state.minutes + 10);
          addRecord('share', 'player', a.id, '与' + a.name + '、' + b.name + '的「' + SHARE_MODES[s.mode] + '」' + (s.crossed ? '（越界）' : s.stopped ? '（中途止步）' : '（双方同意，完成）') + '。');
          shiftPair(a.id, b.id, s.crossed ? -12 : 8);
          if (!s.stopped && !s.crossed) checkJealousy([a.id, b.id]);
          if (s.ear && !s.stopped && !s.crossed) state.doorDm = [a.id, b.id];
          if (s.close && !s.stopped && !s.crossed) state.afterglow = [...(state.afterglow || []).filter(x => x !== a.id && x !== b.id), a.id, b.id];
          state.share = null; playTone('ok');
        }
        saveState(); renderUI();
      }

      function renderShare() {
        const s = state.share, $ = id => document.getElementById(id), a = getChar(s.a), b = getChar(s.b), h = s.hesitant && getChar(s.hesitant);
        const at = ['ask', 'during', 'after'].indexOf(s.stage);
        setHero(s.stage !== 'during' || h || s.crossed ? '' : s.mode === 'swap' ? 'glass' + (s.ear || 0) : 'trio' + (s.close || 0), () => s.mode === 'swap' ? artGlass(a.id, b.id, s.ear || 0) : artTrio(a.id, b.id, s.close || 0));
        $('negStepper').innerHTML = [0, 1, 2].map(i => '<i class="' + (i === at ? 'now' : i < at ? 'past' : '') + '"></i>').join('');
        $('negStepper').setAttribute('aria-label', ['同意', '进行', '事后'][at] + '阶段');
        $('negDialogueText').textContent = s.text;
        $('negCondChips').innerHTML = s.stage === 'ask' && s.secretFor.length ? '<span class="open">严格保密 待回应</span>' : s.secret ? '<span class="kept">严格保密 已约定</span>' : '';
        $('negMeters').innerHTML = '<span>' + a.name + '信任<b>' + a.trust + '</b></span><span>' + b.name + '信任<b>' + b.trust + '</b></span>' + (s.witnesses.length ? '<span class="rose">被' + s.witnesses.join('、') + '撞见</span>' : '');
        const stack = $('negChoicesStack');
        stack.innerHTML = '';
        const add = (text, sub, cls, move) => {
          const el = document.createElement('button');
          el.type = 'button'; el.className = 'choice ' + cls;
          el.innerHTML = '<span>' + text + '</span><small>' + sub + '</small>';
          if (move) el.addEventListener('click', () => playShare(move)); else el.disabled = true;
          stack.appendChild(el);
        };
        if (s.stage === 'ask') {
          add(s.secretFor.length ? '答应保密，开始' : '开始', '30 分钟', 'main', 'begin');
          add('还是算了', '', '', 'cancel');
        } else if (s.stage === 'during') {
          if (h) { add('停下来，问她的意思', '+信任', 'main', 'check'); add('装作没有看见', '记为越界', 'bad', 'ignore'); }
          else {
            if (trioOpen(s)) {
              const row = (label, list) => {
                const el = document.createElement('div'); el.className = 'act-row n2'; el.setAttribute('role', 'group'); el.setAttribute('aria-label', label);
                list.forEach(([text, sub, move, off]) => { const x = document.createElement('button'); x.type = 'button'; x.disabled = !!off; x.innerHTML = text + '<small>' + sub + '</small>'; if (!off) x.addEventListener('click', () => playShare(move)); el.appendChild(x); });
                stack.appendChild(el);
              };
              const eyes = s.eyes || [];
              if (eyes.length < 2) row('目光', [['先看' + a.name, b.name + '看着', 'eye_a', eyes.includes(a.id)], ['先看' + b.name, a.name + '看着', 'eye_b', eyes.includes(b.id)]]);
              if (!s.pair) row('她们之间', [['让' + a.name + '主动', '对' + b.name, 'pair_a'], ['让' + b.name + '主动', '对' + a.name, 'pair_b']]);
            }
            if (s.mode === 'share' && (s.close || 0) < 2) add(['再靠近一点', '把灯拧暗一格'][s.close || 0], '+依赖 +信任', '', 'closer'); 
            if (doorOpen(s)) {
              const ear = s.ear || 0;
              if (ear < 3) add(['靠近门缝，听她们说什么', '继续听', '不走，听到最后'][ear], '+依赖', 'main', 'listen');
              if (ear) add('推门进去', doorWilling(s) ? '她们愿意' : '有人还不想', '', doorWilling(s) ? 'enter' : null);
              if (ear && !s.knocked) add('敲两下门', '让她们知道你还在', '', 'knock');
              add(ear ? '等她们自己开门' : '走开，把时间留给她们', '换得情报', ear < 3 ? '' : 'main', 'finish');
            } else { add('顺其自然，直到结束', s.mode === 'swap' ? '换得情报' : '+信任', 'main', 'finish'); add('就此停下', '+信任', '', 'stop'); } }
        } else {
          if (s.close && !s.nested && !s.stopped && !s.crossed) add('三个人先别起来', '10 分钟', '', 'nest');
          if (s.ear && !s.stopped && !s.crossed) [[a, 'tale_a'], [b, 'tale_b']].forEach(([c, m]) => { if (!(s.tales || []).includes(c.id)) add('听' + c.name + '怎么说', '她的那个版本', '', m); });
          add('分别陪两个人说几句', '10 分钟', 'main', 'care_both');
          add('只留下陪' + a.name, b.name + '会介意', '', 'care_a');
          add('只留下陪' + b.name, a.name + '会介意', '', 'care_b');
          add('各自离开', '', '', 'leave');
        }
      }


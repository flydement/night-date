      // ===== 指令：约定 → 下达 → 服从/迟疑/抗拒 → 收尾 =====
      // 必须先谈妥约定；每人有一条不做的底线，把柄不影响她的反应
      const ORDERS = [
        { id: 'look',  label: '看着我',         diff: 0 },
        { id: 'tell',  label: '说出此刻的感受', diff: 8 },
        { id: 'hush',  label: '保持安静',       diff: 10 },
        { id: 'blind', label: '闭上眼睛',       diff: 16 },
        { id: 'still', label: '不许动',         diff: 20 },
        { id: 'lap',   label: '坐到我腿上来',   diff: 12 },
        { id: 'undo',  label: '自己解开，慢一点', diff: 16 },
        { id: 'beg',   label: '想要什么，求我', diff: 18 },
        { id: 'teeth', label: '用嘴，不许用手', diff: 18 },
        { id: 'own',   label: '说，你是谁的',   diff: 20 },
        { id: 'edge',  label: '忍住，等我允许', diff: 22 }
      ];
      // 三句指令，一句比一句近：立规矩 → 靠过来 → 交出去
      const ORDER_STEPS = [['look', 'tell', 'hush', 'blind', 'still'], ['lap', 'undo', 'beg'], ['teeth', 'own', 'edge']];
      const ORDER_STEP_NAMES = ['立规矩', '靠过来', '交出去'];
      // 每个人都有一句最听不得的，要你自己找
      const ORDER_FAV = { lin: 'own', shen: 'lap', gu: 'beg', xu: 'edge', jiang: 'own', su: 'teeth', wen: 'beg', lu: 'lap' };
      // 私密约定：她白天也带着，人前只有你们两个懂，夜里由你检查
      const STANDING = {
        avoid:  { title: '贴身戴着', desc: '衣服底下藏着你给的东西；怕被发现，会避开警觉的人' },
        watch:  { title: '看我的眼神', desc: '人前你看她一眼，她就得懂；门外有脚步时替你望风' },
        stay:   { title: '留着等我', desc: '不四处走动，再想要，也得等你来' },
        report: { title: '每天坦白', desc: '每个时段私信你一句不敢当面说的话，和所有人的位置' }
      };
      const ORDER_CHARS = {
        lin:  { bias: 15, limit: 'tell',
                pact: '“听指令对我来说不难。只有一件事不行：别逼我说自己在想什么。”',
                obey: ['她照做了，几乎没有停顿，像是一直在等这句话。', '“好。”她应得很轻，肩膀反而松了下来。'],
                waver: '她的动作停在一半，抬眼看你，像在确认你是认真的。', resist: '“……这个，我现在做不到。”她说得很慢，却没有退让。' },
        shen: { bias: -4, limit: 'blind',
                pact: '“我可以试试。但不要让我闭上眼睛，我得看得见门。”',
                obey: ['她深吸一口气，照你说的做了，指尖还有一点抖。', '“这样……对吗？”她做到了，然后小声问你。'],
                waver: '“等一下。”她咬着嘴唇，“我不确定。”', resist: '她摇了摇头，往后退了半步。“不行，这个不行。”' },
        gu:   { bias: -10, limit: 'tell',
                pact: '“有意思。可以，但别问我在想什么，那不在交易里。”',
                obey: ['她挑了下眉，还是照做了，姿态像是她自己的主意。', '“仅此一次。”她这么说，却做得一丝不苟。'],
                waver: '她没有动，嘴角的笑淡了一些。“你确定要用掉这一次？”', resist: '“不。”她推了推眼镜，“约定里写得很清楚，我可以说不。”' },
        xu:   { bias: -12, limit: 'hush',
                pact: '“可以试一次。但我不会闭嘴，任何时候都不会。”',
                obey: ['她审视了你几秒，然后照做了，目光始终没有离开你。', '“好，这一步我跟。”她压低声音说。'],
                waver: '她侧耳听了听门外。“现在？你听清楚外面没人了吗？”', resist: '“到此为止。”她的语气很平静，没有商量的余地。' },
        jiang: { bias: 8, limit: 'hush',
                pact: '“好，我愿意。只是别让我安静太久，我会以为你不需要我了。”',
                obey: ['她立刻照做，然后抬头看你，等着你说点什么。', '“这样可以吗？我可以做得更好。”'],
                waver: '她的手指在裙边上轻轻敲着节拍，没有动。', resist: '“对不起，这个……”她声音很小，却第一次说出了拒绝。' },
        su:   { bias: -2, limit: 'still',
                pact: '“听你的？有趣，来。只是别叫我不许动，我憋不住。”',
                obey: ['她笑着照做，像是在赴一场早就想去的约。', '“行，这回算你赢。”她眨了眨眼。'],
                waver: '“嗯……”她拖长了声音，“换个说法，也许我就答应了。”', resist: '她笑意未减，摇了摇手指。“这个不玩。”' },
        wen:  { bias: -10, limit: 'look',
                pact: '“可以，我也想知道自己会有什么反应。但别要求我一直看着你，那是我的工作，不是你的。”',
                obey: ['她照做了，神情平静，呼吸却比刚才快了一点。', '“有意思。”她轻声说，“我没想到会觉得轻松。”'],
                waver: '“你想要的是这个动作，还是我答应你这件事？”她没有动。', resist: '“不。”她温和地说，“我想看看你听到这个字会怎么做。”' },
        lu:   { bias: -26, limit: 'blind',
                pact: '“……只此一次例外。眼睛不能闭，我得看着门。”',
                obey: ['她沉默了几秒，然后照做了，像是在做一个决定。', '“别告诉别人。”她做到了，耳根有些红。'],
                waver: '她没有动，下颌绷紧。“再说一遍，慢一点。”', resist: '“不行。”她站得笔直，“这一步我不让。”' }
      };

      // agree / kept 依次对应：贴身戴着、看我的眼神、留着等我、每天坦白
      const VOW = {
        lin: {
          agree: ['你把一截红绳系在她腰上，打了个死结。她低头看了很久，把衬衫放下来，抚平，外面什么也看不出来。“走路的时候，”她小声说，“它会提醒我。”', '“我不太会看人脸色。”她认真地想了想，“但你的，我会背下来。”她捧着你的脸，从眉毛看到嘴角，像在抄一张图。', '“等，我最会了。”她说完，又犹豫着补了一句，“要是……很想呢？”你说，也要等。她吸了口气，点点头，膝盖悄悄并紧了。', '“非得说出来吗？”她捂住半张脸。你说，写也行。她松了口气，然后意识到写下来会更糟，耳朵一下子红了。'],
          pub: '她正在给别人讲图纸，抬头碰到你的目光，后半句就断了。没有人知道发生了什么。她把手伸到桌下，照你们说好的，慢慢把裙摆提高了一寸，又继续讲承重墙，声音只抖了一点点。',
          push: '你没有移开眼睛。她懂了。她的铅笔掉在地上，弯腰去捡，在桌子底下，把你的手拉过来，贴在自己膝盖内侧，停了三秒。再坐直的时候，她连图纸拿倒了都没有发现。',
          dm: ['我今天跟人说话的时候，一直在想，如果他们知道了会怎么样。想完以后，我去洗了把脸。', '午后我量了一遍书房。量到你常坐的那把椅子，我坐了上去。坐了很久。'],
          kept: ['她自己把衬衫提起来给你看。红绳还在，结也没动过，腰上磨出一圈很浅的红。“我没有解，”她仰着脸，“洗澡的时候也没有。”', '“七次，”她一见你就说，“你今天看了我七次。有三次，你是故意的。”她把脸埋进你肩窝，“第四次的时候，我差点站不住。”', '她坐在原处，姿势和你走的时候一模一样，只有嘴唇咬红了。“我一步都没有走开，”她说，“手也一直放在外面。你可以检查。”', '你让她把那条私信念出来。她念得磕磕绊绊，念到最后一句，纸上没有的话也跟着掉了出来：“……其实不止一次。”'],
          slip: '她站在你面前，两只手背在身后，半天不敢抬头。“我没有做到，”她的声音小得像灰尘落地，“下午，有一会儿。我就是……太想你了。你罚我吧。”',
          reward: '你说，过来领奖。她几乎是扑进你怀里的，攒了一整天的安静全化开了，又软又烫，贴着你一点一点往下滑。', punish: '你让她趴在桌沿上，自己数。你没有用力，她却数得一声比一声软，数到第五下，忘了后面是几。“……从头，”她喘着气说，“我可以从头数。”',
          hold: '你检查完，替她把衣服理好，说，很好，继续。她睁大眼睛：“继……续？”你已经走到门口了。她在后面很轻地跺了一下脚。' },
        shen: {
          agree: ['你把自己的一件旧衬衫给她，让她贴身穿在毛衣里面。她闻了闻领口，整个人都缩了进去。“这样，”她闷在衣服里说，“就像你一整天都抱着我。”', '“我会看错的。”她很紧张。你看了她一眼。她立刻走过来，挨着你坐下。“……是这个意思吗？”她问，脸红红的，“我猜对了？”', '她抱着膝盖坐好，像要坐进一个约定里。“你一定会来，对不对？”你说对。“那我能等。”她想了想，“难受也能等。”', '“那种话，我说不出口的。”她急得直摇头，最后又小小声地问，“……要多仔细？”'],
          pub: '她正捧着茶听别人说话，你看过来，她手一晃，茶洒了一点在裙子上。她低下头去擦，擦着擦着，按你们说好的，解开了毛衣最上面那颗扣子。你看见了里面露出来的一截衣领，是你的。',
          push: '你又看了她一眼。她咬住下唇，借口去添茶，从你身边挤过去，挤得很慢，整个人贴着你走完了那一步。茶壶是空的，她忘了添，就又端着它坐了回去。',
          dm: ['我刚才在走廊里碰到人，她说我脸色很好。我差点把实话告诉她。', '我把门锁上了，又打开了。锁上是因为想你，打开是因为想你快点来。'],
          kept: ['她把毛衣一点点卷上去，里面还是那件衬衫，已经被她的体温焐得皱巴巴的。“现在上面是我的味道了，”她小声说，“你要不要……拿回去？连我一起。”', '“你看我的每一次，我都做了。”她掰着手指头数给你听，数完把手指塞进你掌心里，“有一次你没看我，我也做了。那次算我送你的。”', '你推开门，她几乎是立刻抬起头来，眼睛湿漉漉的。“你说等，我就等了，”她朝你伸出手，“现在不用等了吧？求你说不用了。”', '她把手机扣在胸口，不让你看，又自己递了过来。屏幕上还有一条没敢发出去的，比发给你的那一条，长了三倍。'],
          slip: '“我……我脱下来过。”她眼圈一下子红了，“太热了，我就想着，一小会儿。然后抱着它，抱着抱着就……”她把脸藏进手里，“我不乖。”',
          reward: '你说，真乖。只这两个字，她的肩膀就塌了下来，手脚并用地缠到你身上，缠得紧紧的，一声一声地叫你。', punish: '你让她坐在你腿上，从头到尾讲一遍，抱着衣服的时候在想什么。她讲一句，你就亲一下，讲漏了，就停下来。讲到最后，她哭着说：“我全都说了，真的全都说了。”',
          hold: '你抱了抱她，说，明天再来检查。她“嗯”了一声，手却抓着你的袖子不放，一根一根松开的时候，像在数还有几个小时天亮。' },
        gu: {
          agree: ['你抽下自己的领带，绕在她大腿上，打了个最标准的结。她提着裙摆，居高临下地看着你做完。“你知道我今天有多少人要见吗，”她放下裙摆，声音有点哑，“……系紧一点。”', '“用眼神就想差遣我？”她笑了。你就只是看着她。她的笑一点一点挂不住了，最后把视线移开，“……三次。一天最多三次。”', '“让我等？”她抬了抬下巴，“我的时间按分钟计价。”她坐下来，交叠起双腿，又补了一句，“我会让你一分钟一分钟地还。”', '“书面形式，”她立刻找到了自己熟悉的位置，“一天一句，阅后即焚。”停了停，“你敢存档，我就敢起诉。”'],
          pub: '她正在用三句话把一个人说得哑口无言，你望了过去。她顿了一下，端起酒杯，另一只手在桌下，隔着裙子，按在那条领带的位置上。她把那一仗赢了，赢得很漂亮，只是喝酒的时候，杯沿碰到了牙齿。',
          push: '你朝门口偏了偏头。她用口型骂了你一句，放下酒杯，说了声失陪，从你面前经过时停下来，俯身替你整理衣领，唇贴着你耳朵，一个字一个字地说：“我，已经，没办法，坐着了。你满意了？”',
          dm: ['刚签完一份文件，对方问我为什么在笑。我说是条款很有意思。你毁了我十五年的职业信誉。', '你系的那种结，越走越紧。我怀疑你是故意的。我没有证据，也没有打算追究。'],
          kept: ['她把一只脚踩在你椅子边上，自己掀起裙摆。领带还在，勒出一道很浅的印。“验货，”她垂着眼睛看你，“原封未动。你可以签收了。”', '“四次。”她把手包往桌上一丢，“说好最多三次。第四次，你就那么看着我，当着那么多人。”她扯住你的领口，“超额部分，现在结清。”', '她的坐姿依然无可挑剔，只是手边的文件，一整天都停在第一页。“我等完了，”她说，每个字都绷得很紧，“你最好，值得。”', '她当着你的面，把今天那句话又说了一遍，一个词都没有改。说完她自己先移开了眼睛，颈侧跳得飞快：“……原件，当面核对，完毕。”'],
          slip: '“我违约了。”她说得干脆，背挺得笔直，只有指尖在轻轻敲着桌面，“理由没有，过程不想陈述。”她闭了闭眼，“违约责任，由你来定。”',
          reward: '你说，尾款现在付。她把眼镜摘下来放好，那点端着的力气也一起放下了，环住你的腰往后倒，倒得毫无风度。', punish: '你让她把手撑在桌沿，不许动，也不许谈条件。她忍了很久，指甲在木头上划出了细细的响声。“……我认罚，”她终于松了口，声音哑得厉害，“加倍也认。”',
          hold: '你把那道印子看了一遍，替她放下裙摆，说，验收合格，明天继续。她怔了两秒，气得笑出了声：“你这个人，做生意比我狠。”' },
        xu: {
          agree: ['你把一条细脚链扣在她脚踝上，坠着一颗你的扣子。她试着走了两步，没有声音，只有她自己听得见。“这是跟踪器，”她嘴上说，手却把袜子拉高，仔仔细细地盖住了。', '“暗号，这个我在行。”她来了精神，“看左边是停，看右边是来。看我嘴唇呢？”你看了看她的嘴唇。她清了清嗓子：“……行。那个，不用解释了。”', '“蹲守，我最长蹲过三十个小时。”她靠墙坐下，抱着手臂。你告诉她附加条件。她沉默了，“……那这回，会是我蹲得最惨的一次。”', '“每天一条独家？”她咬着笔帽想了想，“可以。但只登一份，读者只有一个，看完，你得当面给我评论。”'],
          pub: '她在人群里拍照，镜头转了一圈，停在你身上。你看着镜头，视线往下移了移。快门响了一声。她放下相机，若无其事地转过身，用脚尖把袜子往下蹭了蹭，露出一小截亮晶晶的链子，只朝着你这一边。',
          push: '你的目光没有收回来。她深吸一口气，把相机塞给旁边的人说帮我拿一下，然后走到你身后的窗边，假装看雨。她的手从背后伸过来，钻进你的袖口，指甲轻轻刮了一下：“再看，我就当众采访你了。”',
          dm: ['线人来报：目标今天上了四次楼，三次经过你的房门，一次停了十一秒。线人和目标，是同一个人。', '我把今天的照片洗出来了。十二张里有九张是你。剩下三张，是你刚走开。'],
          kept: ['她把脚搁到你膝上，脚链完好，扣子被体温焐得发烫。“它一整天都在响，”她说，“只响给我一个人听。我快被它逼疯了。”', '她把一张纸条拍在你胸口，上面记着时间和地点，全是你看她的那几眼。“证据确凿，”她逼近一步，“你当着所有人的面，对我做了五次坏事。我要个说法。”', '她还靠在那面墙边，眼睛却亮得吓人。“蹲守结束，”她站起来，腿有点软，扶了你一下，“目标出现。现在，我要抓人了。”', '“评论呢？”她把那条私信举到你眼前。你凑到她耳边，逐字逐句地评了。她听到一半，手机就掉到了地毯上。'],
          slip: '“我撤稿。”她把脸扭到一边，“今天的独家，来源不可靠，作者本人没有遵守职业道德。”半晌，她瞟了你一眼，“……就十分钟。我满脑子都是你，还能怎么办？”',
          reward: '你说，评论写好了，很长。她踢掉鞋子，扯着你倒在一堆稿纸上，说那就念，从第一个字开始念，用嘴念。', punish: '你让她闭上眼睛，不许问问题。你做什么，都不告诉她下一步。对她来说这比什么都难。她忍了三分钟，一口咬住自己的袖子，声音全乱了：“我不问了，我什么都不问了，你别停在那儿。”',
          hold: '你蹲下去，在那条链子上方落了一个吻，替她把袜子拉好，站起来说，明天见。她靠着门框，瞪了你很久：“我要曝光你。”声音却是抖的。' },
        jiang: {
          agree: ['你把一条黑丝带系在她大腿上，蝴蝶结朝里。她踩了踩踏板，丝带跟着收紧，她轻轻“啊”了一声。“那我以后，”她红着脸说，“每一次踩下去，都会想到你。”', '“像看指挥一样？”她笑起来，“我会的。你抬眼，我就进来；你垂眼，我就停。”她试着跟了你一遍，一拍都没有错。', '“休止符也是音乐。”她把手放在膝盖上，坐得很端正，“你什么时候来，我就什么时候接着弹。在那之前，我自己……不碰。”', '“写下来啊……”她低头转着手指，“我怕我一写，就停不下来。”'],
          pub: '有人请她哼一段新写的曲子，她哼得正好，抬眼看你。你轻轻点了一下头。她把那个高音停住了，按你们说好的，一直不落下来。别人都说这一句处理得真动人，只有你看见，她的膝盖在裙摆底下慢慢夹紧。',
          push: '你的手指在扶手上敲了一下，再来一遍。她就真的又哼了一遍，比刚才慢一倍。哼到最后只剩一口颤巍巍的气，她用手背压住嘴唇，抬起脸来，眼睛里全是水：“对不起，”她对大家说，“这里……太难了。”',
          dm: ['今天练琴，踏板踩到第九次就练不下去了。我把谱子盖上，坐了一会儿，听自己的呼吸。它也在弹你。', '有人夸我今天的曲子很甜。我说是换了琴弦。我没有换琴弦。'],
          kept: ['她掀开裙摆的一角，丝带还系着，结被磨得有点毛。“第三十一次的时候，它松了一点，”她老实地说，“我又系紧了。是我自己系的。”', '“你今天指挥得好坏，”她环住你的脖子，说话带着一点委屈的鼻音，“最后那一次，你抬了眼，却不垂下来。我一直，一直，停在那里。”', '她的手规规矩矩地放在膝盖上，十根手指一根也没有乱动。“一个音都没有弹，”她说，胸口起伏着，“可是我里面，已经很吵了。你听。”', '她把写满的一页谱纸递给你，没有音符，全是字。写到最后几行，字迹已经歪得看不清了。你问她那里写的是什么，她贴过来，用嘴唇告诉了你。'],
          slip: '“我弹错了，”她绞着手指，眼泪在眼眶里打转，“不是琴。是你让我不许的那个。我本来只想碰一下……”她抬起头，“你别不要我。你怎么罚都行，别不要我。”',
          reward: '你说，返场。她含着泪笑了，把你按到椅子上，跨坐上来，说今天这首不留给别人听，只弹给你一个人，弹到弦断为止。', punish: '你先抱住她，说不会不要你。然后让她哼一首慢曲子，不许走调，而你坐在她身后，什么都做。她哼到第二句就全错了，错得又急又软，最后整个人仰倒在你肩上。',
          hold: '你把那个结重新系好，在上面吻了一下，说，明天再听。她把发烫的脸贴在自己手背上，小声地哼完了没有唱出来的那半句。' },
        su: {
          agree: ['你把酒瓶上的小铜牌穿了根绳，挂在她脖子上，塞进衣领里。冰得她一缩。“好家伙，”她低头往里瞄了一眼，“上面刻的还是‘已售’。”她笑着骂了一句，没有摘下来。', '“抛媚眼是我的本行，接媚眼嘛……”她靠在吧台上，冲你勾勾手指，“来，练练。”你看了她一眼。她手里的杯子歪了，酒倒在了自己鞋上。', '“让我憋着？”她的声音高了八度，“祖宗，你不如让我戒酒。”骂完又凑过来，“……那，憋到头，有什么好处？”', '“天天说？那你可站稳了。”她舔了舔嘴唇，“我要是真敞开了讲，你怕是走不出你那个房间。”'],
          pub: '大家正听她讲笑话，你隔着他们看了她一眼。她笑话没有停，手却伸进领口，把那根绳子勾出来一截，绕在指头上，一圈，两圈，又慢慢塞了回去。所有人都在笑，她冲你眨眼，锁骨红了一片。',
          push: '你还在看。她把杯子往旁边一搁：“等着，我去地窖拿瓶好的。”走过你身边，她脚下一“滑”，结结实实坐进你怀里，不紧不慢地蹭了一下才站起来，大声说：“哎哟，喝多了。”她今天，一滴都没有喝。',
          dm: ['老娘今天给人调酒，三杯都调成了同一种味道。你猜是什么味道。猜对了，今晚来讨。', '跟你说个事，我现在看见你用过的杯子，都没办法正经洗了。'],
          kept: ['她把领口往下一扯，铜牌正卡在中间，热乎乎的。“自己拿，”她往后一靠，“捂了一整天，早就不冰了。人也是。”', '“你今天看我那几眼，”她用一根手指戳你的胸口，“知道我打碎几个杯子吗？三个。三个！”手指戳着戳着，就勾开了你的扣子，“拿你抵。”', '她把一只冰酒瓶贴在脸上降温，听见你来，眼皮都懒得抬。“活着呢，”她哼哼着，“差点没了。酒没喝，人也没碰，就想你来着。你说，这算不算本事？”', '“光写不过瘾。”她把你按坐下，趴到你肩头，把今天那句话现场扩写了一遍，添了五六样细节，每一样都让你差点握不住她的腰。'],
          slip: '“行吧，我招了。”她举起两只手，一点也没有悔改的样子，“没忍住。”过了两秒，她自己先心虚了，拿脚尖碰碰你，“……真生气啦？那你罚嘛。重一点，我记性不好。”',
          reward: '你说，开瓶。她欢呼一声，拽着你的手就往里跑，跑两步又嫌远，干脆原地转过身来，把你扑倒了。', punish: '你把她两只手按在头顶，用酒瓶沿着她的肚皮慢慢滚过去，冰的，不许她笑，也不许她躲。她先是笑，笑着笑着就求饶了：“记住了记住了，这回真记住了，刻骨头里了！”',
          hold: '你把铜牌翻过来看了看，塞回去，拍了拍，说，先存着。她瞪圆了眼睛，抄起一条毛巾就朝你扔过来：“存！存出陈年老醋来，酸死你！”' },
        wen: {
          agree: ['你把一枚戒指穿在细链上，替她戴在高领毛衣里面。它滑下去，停在心口。她按住那个位置，沉默了片刻。“今天有四个来访者，”她说，“我会隔着它，听完他们每一个人。”', '“非语言沟通。”她微笑着，“我教过一整个学期。”你看着她，什么也没说。她的微笑慢慢有些不稳，“……你刚才说的那一句，课本上没有。”', '“你想知道我能忍多久，”她若有所思，“还是想知道，我忍到什么程度会来求你？”她把发簪插紧了一点，“这两个数字，我也很好奇。”', '“自我暴露，要循序渐进。”她拿起笔，写了一行，看了看，划掉，又写了一行更短的，脸却比刚才更红。'],
          pub: '她正温和地听人倾诉，你的目光落在她身上。她点着头说“我理解”，手抬起来，隔着毛衣按住了心口那枚戒指，轻轻地转了半圈。那个人很感动，觉得她是真的在心疼。只有你知道，那半圈是转给你的。',
          push: '你没有放过她。她对那个人说，抱歉，请给我一分钟。她站起身，走到你面前，背对着所有人，把毛衣的领子拉低，让你看了一眼那条链子，和链子底下起伏得厉害的皮肤。一分钟后她坐了回去，声音依旧平稳：“我们继续。”',
          dm: ['今天的来访者问我，怎样才能不去想一个人。我讲得很好，她哭了。我一个字也没有做到。', '记录：上午十点，想起你一次。十点零四分，又一次。之后没有再记录，因为没有中断过。'],
          kept: ['她背过身去，请你替她把链子拉出来。戒指是热的，皮肤上留着一个小小的圆印。“它一直压在那里，”她轻声说，“像你一直在问我同一个问题。”', '“你今天看我六次，”她坐到你身边，难得没有保持距离，“前五次，我还能分析。第六次，我只想走过去，坐到你腿上。当着他们所有人。”', '四周都很整齐，只有她自己是乱的，发簪歪了，领口也松了。“结果出来了，”她看着你，坦然得让人心跳，“到第三个小时，我就想求你了。”', '她请你坐到她平时的椅子上，自己坐到对面，来访者的位置。然后她看着你的眼睛，把写给你的那句话，亲口说了出来。说完，她没有逃开。'],
          slip: '“我需要如实报告，”她两手交握放在膝上，“我没有遵守约定。我知道动机，也知道诱因，这些都不能当作借口。”她抬起眼，睫毛很轻地颤着，“我想知道的是……你会怎么对我。”',
          reward: '你说，今天的咨询时间，全部归你。她笑了，把自己的椅子拉过来，拉到膝盖碰着膝盖，拉到再也没有别的地方可以坐。', punish: '你让她对着窗玻璃里的倒影，一件一件说出自己现在的样子，不许用任何术语。她说到头发，说到嘴唇，说到脖子上的红，声音越来越轻，最后把额头抵在了玻璃上，呵出一片白雾：“……我说不下去了。你来说。”',
          hold: '你把戒指放回原处，隔着毛衣，在那个位置按了一下。“作业不变。”她闭上眼睛，缓缓地呼出一口气：“你现在，已经比我更懂这一行了。”' },
        lu: {
          agree: ['一条很窄的黑皮颈带，扣在制服领子底下，刚好看不见。她对着镜子扣到最上面那颗扣子，喉咙滚动了一下，皮革就跟着紧了一下。“报告，”她说，“……不影响执勤。”', '“战术手语，我会十六种。”她说。你只是看了她一眼。她的脊背慢慢挺直了，“第十七种，”她低声说，“收到。”', '“原地待命。”她立正，目视前方。你在她耳边补上了附加条件。她的眼神晃了一下，站得更直了，“……是。能撑住。”', '“书面检讨？”她皱着眉。你说，是情况汇报。她握着笔，像握着一把没有开刃的刀，半天写下一个字：“想。”'],
          pub: '她站在门边执勤，全场最冷的一张脸。你望过去，她的目光和你碰了一下，然后抬手，整了整已经很整齐的领口，两根手指从领子里探进去，勾住那条颈带，拉紧，停了两秒，松开。旁边的人问她是不是领子太硬，她说：“合适。”',
          push: '你举杯朝她示意。她大步走过来，看上去像要把你押走，在你面前站定，用别人都听得见的声音说：“例行检查。”然后背过身挡住所有视线，抓着你的手按在自己腰后，按得很用力，低声说，“……三秒。就三秒。”',
          dm: ['巡查路线今日变更四次。每一次都经过你门口。原因：不明。更正：原因明确。', '制服第一颗扣子今天扣了十九遍。手不稳。罪魁祸首是你。'],
          kept: ['她解开领口，仰起头，把整段脖子交给你看。颈带下面压出一道淡红。“十四个小时，”她说，“没有摘。训练的时候也没有。”声音忽然低下去，“……不想摘。”', '“六次目视信号，六次执行。”她站得笔直，汇报完，脸上还是没有表情，手却已经抓住了你的衣摆，“第六次之后，左腿发软。请求……靠近。”', '她还站在你走时的位置，汗湿透了后背，一动没动。“待命，完毕。”她说完这四个字，膝盖就撑不住了，整个人沉沉地倒进你怀里。', '你让她当面汇报。她憋了很久，脖子都红了，最后不是说的，是抓起你的手，在你掌心里一笔一画地写。写完，把你的手指合上：“……机密。”'],
          slip: '她摘下手套，单膝跪下，把两只手摊开伸到你面前。“我失守了，”她低着头，声音绷得很紧，“凌晨，四分钟。没有借口。请处分。”',
          reward: '你说，解散。她绷了一整天的那根弦啪地断了，一把将你扛起来，走了两步又想起什么，红着脸放下，改成拉着你的手。', punish: '你让她做俯卧撑，你躺在下面。每下去一次，才准吻一下。她的手臂从来没有抖过，今天做到第十二个就抖得不成样子，最后整个人压了下来，把脸埋在你颈边：“……力竭。认输。”',
          hold: '你把她的扣子一颗一颗扣回去，扣到最上面，轻轻弹了一下，说，继续执勤。她敬了个礼，转身，同手同脚地走了出去。' }
      };
      const VOW_KEYS = Object.keys(STANDING);
      function vowReady(c) { return !!(c.standing && c.pact && VOW[c.id] && !c.restrained && c.zone === state.player.zone && !busy()); }
      function others(c) { return state.characters.filter(o => o.id !== c.id && o.zone === c.zone); }
      // 人前的眼神：每个时段一次，要有别人在场
      function canCue(c) { return vowReady(c) && c.cueKey !== phaseIndex() && others(c).length > 0; }
      // 夜里的检查：她已经带着约定过了一段时间，而且只剩你们两个
      function dueCheck(c) { return !!(c.standing && c.pact && !c.restrained && state.phase === 'night' && c.vowAt != null && c.vowAt < phaseIndex() && c.checkKey !== phaseIndex()); }

      function cueRisk(c) { return Math.min(70, Math.round(15 + Math.max(...others(c).map(o => o.alert)) * 0.35 + others(c).length * 4)); }
      function giveCue(id) {
        const c = getChar(id);
        if (!c || !canCue(c) || !advanceMinutes(10)) return;
        closeSheet('sheetAction');
        c.cueKey = phaseIndex(); c.obey = clamp100(c.obey + 3); gainDep(c, 4); c.vowHeat = 1;
        addLog('【私密约定】你看了' + c.name + '一眼。只有她懂。', 'info');
        playTone('beat'); vibrate([20, 60, 20]); saveState(); renderUI();
        openingStep(artPair(id, 1), '只有她懂', VOW[id].pub, [['再过分一点', cueRisk(c) + '% 被看出来', () => pushCue(id)], ['移开目光，放过她', '+信任', () => {
          gainTrust(c, 4); c.alert = clamp100(c.alert - 3); saveState(); renderUI(); closeSheet('moment');
        }]]);
      }
      function pushCue(id) {
        const c = getChar(id), seen = Math.random() * 100 < cueRisk(c), w = others(c).sort((a, b) => b.alert - a.alert)[0];
        gainDep(c, 8); c.obey = clamp100(c.obey + 4); c.vowHeat = 2;
        let text = VOW[id].push;
        if (seen && w) {
          gainAlert(w, 10); c.alert = clamp100(c.alert + 6); bumpRumor(5, w.name + '看出了一点什么');
          text += '\n' + w.name + '的目光在你们之间停了一下，什么也没有说，嘴角却动了动。';
          addLog('【私密约定】' + w.name + '似乎看出了你和' + c.name + '之间有什么。', 'warn');
        }
        playTone(seen ? 'warn' : 'beat'); saveState(); renderUI();
        openingStep(artPair(id, 2), seen ? '有人看出来了' : '没有人看见', text, [['回到老宅', '', () => closeSheet('moment')]]);
      }

      function checkVow(id) {
        const c = getChar(id), V = VOW[id];
        if (!c || !vowReady(c) || !dueCheck(c) || others(c).length || outOfTime()) return;
        closeSheet('sheetAction');
        playTone('beat');
        // 关掉画面不算检查过，回头还能再来
        const settle = (fn) => () => {
          if (!dueCheck(c) || !advanceMinutes(15)) return;
          keepsake(id, 'vow', ['pair', 2], VOW[id].pub + '\n\n' + (c.vowSlip ? V.slip : V.kept[VOW_KEYS.indexOf(c.standing)]));
          c.checkKey = phaseIndex(); closeSheet('moment'); fn();
        };
        const near = (text, tension, expr) => openedByHer(c, { step: 2, tension: tension + (c.vowHeat || 0) * 6, expr, dialogue: text });
        const opts = c.vowSlip
          ? [['罚她', '+默契 · 接着亲近', settle(() => { c.obey = clamp100(c.obey + 10); c.vowSlip = false; addLog('【私密约定】' + c.name + '没有做到，领了罚。', 'info'); near(V.punish, 78, '还在领罚'); })],
            ['抱抱她，这次算了', '+信任', settle(() => { gainTrust(c, 8); c.vowSlip = false; c.alert = clamp100(c.alert - 6); addLog('【私密约定】' + c.name + '没有做到，你没有怪她。', 'info'); saveState(); renderUI(); showToast('她在你怀里点了点头，说明天一定做到', 'info'); })]]
          : [['奖赏她', '+信任 · 接着亲近', settle(() => { gainTrust(c, 5); c.obey = clamp100(c.obey + 6); addLog('【私密约定】' + c.name + '做到了，得到了奖赏。', 'info'); near(V.reward, 72, '等了你一整天'); })],
            ['继续吊着她', '她会忍到明天，先来找你', settle(() => {
              gainDep(c, 8); c.obey = clamp100(c.obey + 8); state.denied = id; addLog('【私密约定】你检查过了，让' + c.name + '继续等。', 'info');
              saveState(); renderUI(); openingStep(artPair(id, 2), '继续', V.hold, [['离开', '', () => closeSheet('moment')]]);
            })]];
        openingStep(artPair(id, 2), c.vowSlip ? '她没有忍住' : '她做到了', c.vowSlip ? V.slip : V.kept[VOW_KEYS.indexOf(c.standing)], opts);
      }

      function orderBase(char) { return char.trust * 0.5 + char.dependency * 0.35 - char.alert * 0.35 + ORDER_CHARS[char.id].bias - openDebts(char.id).length * 12; }

      function makePact(charId) {
        const char = getChar(charId);
        if (!char || char.pact || char.restrained || outOfTime()) return;
        if (orderBase(char) < 25) {
          char.alert = clamp100(char.alert + 5);
          addLog('【指令】' + char.name + '不愿把主动权交给你。', 'warn');
          playTone('warn'); showToast(char.name + '拒绝了，先让她更信任你', 'warn');
        } else {
          advanceMinutes(10);
          char.pact = true; char.obey = char.obey || 0;
          const limit = ORDERS.find(o => o.id === ORDER_CHARS[charId].limit).label;
          addRecord('order', 'player', charId, '与' + char.name + '约定由你下达指令，她随时可以说不。底线：不要求她「' + limit + '」。');
          addLog('【指令】' + char.name + '同意了约定。' + ORDER_CHARS[charId].pact, 'info');
          pushIncomingDm(charId, ORDER_CHARS[charId].pact.replace(/[“”]/g, ''));
          playTone('ok'); showToast(char.name + '同意了，她的底线是「' + limit + '」', 'info');
        }
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      function endPact(char, why) {
        char.pact = false; char.standing = null; char.obey = 0;
        addLog('【指令】' + char.name + '收回了约定：' + why + '。', 'danger');
      }

      function startOrders(charId) {
        const char = getChar(charId);
        if (!char || !char.pact || busy() || char.zone !== state.player.zone) return;
        if (char.orderKey === phaseIndex()) { showToast('这个时段已经够了，让她歇一歇', 'warn'); return; }
        if (!advanceMinutes(25)) return;
        char.orderKey = phaseIndex();
        const traitNote = char.evolvedTrait === '深度顺从' ? '（她早已习惯将决定交给你）' : char.evolvedTrait === '情感依赖' ? '（她的目光始终追随着你）' : char.evolvedTrait === '重新自主' ? '（她平静地看着你，保持着自己的节奏）' : '';
        state.orders = { id: charId, stage: 'pick', cmd: null, used: [], reply: null, witnesses: [], gained: 0, heat: 15, text: char.name + '安静下来，等你开口。' + traitNote };
        closeSheet('sheetAction'); addLog('【指令】' + char.name + '把主动权交到你手里。', 'info');
        state.characters.filter(c => c.zone === state.player.zone && c.id !== charId).forEach(witnessOrders);
        playTone('ok'); saveState(); renderUI();
      }

      function witnessOrders(w) {
        const o = state.orders;
        if (o.witnesses.includes(w.name)) return;
        o.witnesses.push(w.name);
        handleWitness(w, getChar(o.id), '指令');
      }

      function playOrder(move, arg) {
        const o = state.orders;
        if (!o) return;
        const char = getChar(o.id), lines = ORDER_CHARS[o.id];
        const obeyUp = n => { char.obey = clamp100((char.obey || 0) + n); o.gained += n; };
        const P = ORDER_PLAY[char.id], tense = n => { o.heat = Math.max(0, Math.min(100, (o.heat || 0) + n)); };
        const obeyed = () => {
          o.stage = 'done'; o.reply = 'obey'; o.good = (o.good || 0) + 1;
          if (held(char)) { o.text = lines.obey[o.used.length % 2]; return; }
          o.text = ORDER_HEAT[char.id][o.cmd] || P[o.cmd];
          tense(14 + 4 * o.used.length); vibrate([20, 60, 20]);
          if (ORDER_FAV[char.id] === o.cmd) {
            const first = !(state.orderKnown || {})[char.id];
            state.orderKnown = Object.assign({}, state.orderKnown, { [char.id]: true });
            tense(16); obeyUp(5); o.fav = true;
            if (first) { o.text += '\n你记住了：这是她最听不得的一句。'; addMemory(char.id, '她最听不得「' + ORDERS.find(x => x.id === o.cmd).label + '」。'); }
          }
        };
        // 三句都做到，就停在边缘，等你一句话
        const next = text => {
          const full = o.used.length >= 3, brink = full && o.good === 3 && !held(char) && !o.witnesses.length;
          o.stage = brink ? 'edge' : full ? 'after' : 'pick'; o.text = brink ? text + '\n' + P.ask : text;
        };
        if (move === 'order') {
          const cmd = ORDERS.find(x => x.id === arg);
          o.cmd = arg; o.used.push(arg);
          let v = orderBase(char) + (char.obey || 0) * 0.4 + (o.heat || 0) * 0.15 - cmd.diff;
          if (char.restrained && arg === 'still') v += 15;
          if (char.traitKey === 'risk_averse' && computeExposure(state.player.zone) >= 60) v -= 15;
          if (o.witnesses.length) v -= 15;
          if (v >= 25) obeyed();
          else { o.stage = 'reply'; o.reply = v >= 8 ? 'waver' : 'resist'; o.text = lines[o.reply]; }
          playTone(o.reply === 'obey' ? 'ok' : 'warn');
        } else if (move === 'praise') {
          gainTrust(char, 4); gainDep(char, 4); obeyUp(8); if (!held(char)) tense(6);
          next(held(char) ? '你告诉她，她做得很好。她没有看你。' : P.praise); playTone('ok');
        } else if (move === 'tease') {
          if (held(char) || o.stage !== 'done') return;
          gainDep(char, 7); obeyUp(4); tense(20); next(P.tease); playTone('beat'); vibrate([20, 60, 20]);
        } else if (move === 'allow') {
          if (o.stage !== 'edge') return;
          gainDep(char, 8 + (o.heat >= 80 ? 4 : 0)); gainTrust(char, 6); obeyUp(6); o.stage = 'after'; o.freed = true;
          keepsake(char.id, 'order', ['thread'], '三句她都照做了。她忍着，等你一句话。\n\n你说，可以。\n' + P.allow); o.text = peakMoment(artThread(char.id), '你说，可以', P.allow) + ORDER_HEAT[char.id].yield; playTone('beat'); vibrate([30, 60, 30, 60, 60]);
        } else if (move === 'deny') {
          if (o.stage !== 'edge' || o.heat < 60 || state.phase !== 'night') return;
          gainDep(char, 10); obeyUp(12); o.stage = 'after'; o.denied = true; state.denied = char.id; o.text = P.deny; keepsake(char.id, 'order', ['thread'], '三句她都照做了。她忍着，等你一句话。\n\n你说，今晚不许。\n' + P.deny); playTone('beat');
        } else if (move === 'carry') {
          if (o.stage !== 'edge' || o.heat < 80) return;
          addRecord('order', 'player', char.id, '对' + char.name + '下达了 ' + o.used.length + ' 次指令，默契 ' + (char.obey || 0) + '。');
          keepsake(char.id, 'order', ['thread'], '三句她都照做了。她忍着，等你一句话。\n\n你没有回答，把她整个抱了起来。\n' + ORDER_HEAT[char.id].yield);
          state.orders = null; checkEvolution(char);
          openedByHer(char, { step: 2, tension: 88, expr: '还在等你的下一句', dialogue: '你没有回答，把她整个抱了起来。\n' + ORDER_HEAT[char.id].yield }); return;
        } else if (move === 'strict') {
          obeyUp(13); char.alert = clamp100(char.alert + 5); if (!held(char)) tense(12);
          next(held(char) ? '你只说了一句“再来一次”。' + lines.obey[o.used.length % 2] : P.strict); playTone('ok');
        } else if (move === 'slow') {
          gainTrust(char, 3);
          if (char.trust >= 50 && !o.witnesses.length) { obeyed(); obeyUp(4); }
          else next('你放慢语速，等了一会儿。她还是摇头，你便没有再提。');
          playTone('ok');
        } else if (move === 'withdraw') {
          gainTrust(char, 6); char.alert = clamp100(char.alert - 4);
          next('你收回了这句话。她看了你很久，神情慢慢松开。'); playTone('ok');
        } else if (move === 'insist') {
          char.trust = clamp100(char.trust - 22); char.alert = clamp100(char.alert + 22);
          addRecord('transgression', 'player', char.id, '越界记录：无视' + char.name + '说出的“不”，强行要求服从。');
          endPact(char, '她说了不，你没有停');
          o.broken = true; o.stage = 'after'; o.text = '她照做了，但眼神已经不在这里。'; playTone('danger');
        } else if (move === 'finish') {
          o.stage = 'after'; o.text = '你说可以了。' + char.name + '长长地呼出一口气。'; playTone('ok');
        } else {
          if (move === 'care') {
            state.minutes = Math.min(PHASE_LIMIT, state.minutes + 10);
            if (char.restrained) { char.restrained = false; state.records.forEach(x => { if (x.type === 'restraint' && x.targetId === char.id) x.resolved = true; }); }
            gainTrust(char, (o.broken ? 3 : 7)); char.alert = clamp100(char.alert - 8);
            if (!o.broken) gainDep(char, 6);
            char.craving = false;
          } else {
            char.trust = clamp100(char.trust - (char.restrained ? 8 : 3)); char.alert = clamp100(char.alert + (char.restrained ? 12 : 5));
          }
          if (!char.evolvedTrait && char.traitKey === 'submissive' && char.obey >= 80) { char.evolvedTrait = '深度顺从'; addLog('【倾向演变】' + char.name + '演变为「深度顺从」。', 'warn'); }
          checkEvolution(char);
          addRecord('order', 'player', char.id, '对' + char.name + '下达了 ' + o.used.length + ' 次指令' + (o.broken ? '（越界，约定作废）' : '，默契 ' + (char.obey || 0)) + '。');
          state.orders = null; playTone('ok');
        }
        saveState(); renderUI();
      }

      function setStanding(charId, key) {
        const char = getChar(charId);
        if (!char || !char.pact || char.obey < 50 || !STANDING[key]) return;
        const off = char.standing === key;
        if (!off && !advanceMinutes(5)) return;
        char.standing = off ? null : key; char.vowAt = off ? null : phaseIndex(); char.vowSlip = false; char.vowHeat = 0;
        addLog('【私密约定】' + (off ? '你解除了' + char.name + '的' : char.name + '答应了') + '「' + STANDING[key].title + '」。', 'info');
        playTone('ok'); closeSheet('sheetAction'); saveState(); renderUI();
        if (!off && !char.restrained) openingStep(artPair(charId, 2), STANDING[key].title, VOW[charId].agree[VOW_KEYS.indexOf(key)], [['说定了', '夜里你来检查', () => closeSheet('moment')]]);
      }

      // 每个时段：久未联系默契会淡，过低则约定失效；白天她会私信你一句不敢当面说的话
      function settleOrders(prevIndex) {
        state.characters.filter(c => c.pact).forEach(c => {
          if (![c.orderKey, c.cueKey, c.checkKey].includes(prevIndex)) c.obey = clamp100((c.obey || 0) - 4);
          if (c.standing && c.obey < 40) {
            addLog('【私密约定】' + c.name + '渐渐不再遵守「' + STANDING[c.standing].title + '」。', 'warn'); c.standing = null; c.vowAt = null;
          }
          if (!c.standing) return;
          if (c.vowAt == null) c.vowAt = prevIndex;
          const say = VOW[c.id].dm[state.night % 2];
          if (state.phase === 'night') c.vowSlip = Math.random() < (c.obey < 65 ? 0.4 : 0.15);
          else c.vowHeat = 0;
          if (c.standing === 'report') pushIncomingDm(c.id, (state.phase === 'day' ? say + '\n' : '') + '另外：' + state.characters.map(x => (x === c ? '我' : x.name) + '在' + ROOMS[x.zone].name).join('，') + '。');
          else if (state.phase === 'day' && !c.restrained) pushIncomingDm(c.id, say);
        });
      }

      function renderOrders() {
        const o = state.orders, char = getChar(o.id), $ = id => document.getElementById(id);
        const at = o.stage === 'after' || o.stage === 'edge' ? 3 : Math.min(2, Math.max(0, o.used.length - (o.stage === 'pick' ? 0 : 1)));
        $('negStepper').innerHTML = [0, 1, 2, 3].map(i => '<i class="' + (i === at ? 'now' : i < at ? 'past' : '') + '"></i>').join('');
        $('negStepper').setAttribute('aria-label', o.stage === 'after' ? '收尾' : o.stage === 'edge' ? '等你允许' : '第 ' + (at + 1) + ' 次指令');
        $('negDialogueText').textContent = o.text;
        setHero(o.stage === 'edge' ? 'orderedge' : o.stage === 'done' && !held(char) ? 'order' + o.cmd : '', () => artOrder(char.id, o.stage === 'edge' ? 'edge' : o.cmd));
        $('negCondChips').innerHTML = '<span class="' + (o.broken ? 'broken' : 'kept') + '">底线：不要求她「' + ORDERS.find(x => x.id === ORDER_CHARS[o.id].limit).label + '」</span>';
        $('negMeters').innerHTML = '<span>信任<b>' + char.trust + '</b></span><span>默契<b>' + (char.obey || 0) + '</b></span>' + (held(char) ? '' : '<span class="' + ((o.heat || 0) >= 80 ? 'brass' : '') + '">张力<b>' + (o.heat || 0) + '</b></span>') + '<span class="' + (char.alert >= 65 ? 'rose' : '') + '">警觉<b>' + char.alert + '</b></span>' + (o.witnesses.length ? '<span class="rose">被' + o.witnesses.join('、') + '撞见</span>' : '');
        const stack = $('negChoicesStack');
        stack.innerHTML = '';
        const add = (text, sub, cls, move, arg) => {
          const el = document.createElement('button');
          el.type = 'button'; el.className = 'choice ' + cls;
          el.innerHTML = '<span>' + text + '</span><small>' + sub + '</small>';
          el.addEventListener('click', () => playOrder(move, arg));
          stack.appendChild(el);
        };
        if (o.stage === 'pick') {
          // 有人在看，或她是被迫受限的，就只停在第一步
          const step = held(char) || o.witnesses.length ? 0 : Math.min(2, o.used.length), known = (state.orderKnown || {})[char.id];
          ORDERS.filter(x => ORDER_STEPS[step].includes(x.id) && x.id !== ORDER_CHARS[o.id].limit && !o.used.includes(x.id)).forEach(x =>
            add('“' + x.label + '。”', known && ORDER_FAV[char.id] === x.id ? '<span class="brass">她最听不得这句</span>' : x.id === 'still' && char.restrained ? '受限中更容易' : orderBase(char) + (char.obey || 0) * 0.4 + (o.heat || 0) * 0.15 - x.diff < 25 ? '她会犹豫' : '', '', 'order', x.id));
          add('今天就到这里', '', '', 'finish');
        } else if (o.stage === 'done') {
          add(held(char) ? '肯定她' : '奖赏她', '+信任 +依赖', 'main', 'praise');
          if (!held(char)) add('吊着她', '+依赖 +张力', '', 'tease');
          add('要求她再做一次', '+默契 +警觉', '', 'strict');
        } else if (o.stage === 'edge') {
          add('“可以。”', '允许她', 'main', 'allow');
          if (o.heat >= 80) add('不回答，抱她走', '接着亲近', '', 'carry');
          if (o.heat >= 60 && state.phase === 'night') add('“今晚不许。”', '她会记到下次', '', 'deny');
        } else if (o.stage === 'reply') {
          if (o.reply === 'waver') { add('放慢一点，等她准备好', '+信任', 'main', 'slow'); add('收回这句话', '+信任 -警觉', '', 'withdraw'); }
          else add('尊重她的“不”', '+信任 -警觉', 'main', 'withdraw');
          add('不许拒绝', '越界，约定作废', 'bad', 'insist');
        } else {
          add(char.restrained ? '解开她，陪她缓一缓' : '陪她缓一缓', '10 分钟', 'main', 'care');
          add(char.restrained ? '让她留在原处，先离开' : '先行离开', '-信任 +警觉', '', 'leave');
        }
      }

      function condLabel(cid, charId) {
        if (cid === 'hide' && CHAR_TERMS[charId]) return '瞒着' + getChar(CHAR_TERMS[charId].hideFrom).name;
        return (CONDITIONS.find(x => x.id === cid) || { label: '既定边界' }).label;
      }

      // 她对你所提条件的回应：返回拒绝理由，接受则返回 null
      function refusalReason(char, cid) {
        if (openDebts(char.id).some(d => d.condId === cid)) return '“上次你也是这么答应我的。这句话，我不会再信第二遍。”';
        const line = CHAR_TERMS[char.id].refuse[cid];
        return line && char.trust < 60 ? line : null;
      }

      function pendingTerm() { return state.negotiation && (state.negotiation.terms || []).find(x => x.status === 'pending'); }

      function answerDemand(accept) {
        const n = state.negotiation, term = pendingTerm();
        if (!term) return;
        const char = getChar(n.targetId);
        const lbl = condLabel(term.id, char.id);
        if (accept) {
          term.status = 'accepted'; n.conditions.push(term.id);
          n.compliance = Math.min(98, n.compliance + 10);
          gainTrust(char, 3);
          n.expr = '神情稍稍放松'; n.dialogue = '“好，那就说定了：' + lbl + '。”';
          addLog('【条件协商】你接受了' + char.name + '提出的「' + lbl + '」。', 'info'); playTone('ok');
        } else {
          term.status = 'rejected';
          n.compliance = Math.max(8, n.compliance - 14);
          char.alert = clamp100(char.alert + 6);
          addLog('【条件协商】你拒绝了' + char.name + '提出的「' + lbl + '」。', 'warn'); playTone('warn');
          if (n.compliance < 52) {
            state.negotiation = null;
            addLog('【谈判破裂】条件谈不拢，' + char.name + '起身结束了这次谈话。', 'warn');
            showToast(char.name + '不接受没有「' + lbl + '」的约定，谈话中止', 'warn');
            saveState(); renderUI(); return;
          }
          n.expr = '沉默片刻，目光收紧'; n.dialogue = '“……不答应也行。但我会记得你没有答应。”';
        }
        saveState(); renderUI();
      }

      function breakCondition(char, cid, reason) {
        const n = state.negotiation;
        if (!n.conditions.includes(cid) || n.violated.includes(cid)) return false;
        n.violated.push(cid);
        addRecord('debt', char.id, 'player', '条件债务：对' + char.name + '违背「' + condLabel(cid, char.id) + '」' + reason + '。', cid);
        return true;
      }

      // 互动中被撞见：记录目击，并核对保密类条件

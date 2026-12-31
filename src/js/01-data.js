      const STORAGE_KEY = 'night_date_v1_0';
      const AGE_KEY = 'night_date_mvp_age_ok_v1';
      const ALBUM_KEY = 'night_date_album_v1';

      const ASSETS = {
        scenes: {
          gym:  "@@asset:scenes/gym.webp@@",
          gaming:  "@@asset:scenes/gaming.webp@@",
          music:  "@@asset:scenes/music.webp@@",
          bar:  "@@asset:scenes/bar.webp@@",
          rooftop:  "@@asset:scenes/rooftop.webp@@",
          basement: "@@asset:scenes/basement.webp@@",
          living:   "@@asset:scenes/living.webp@@",
          study:    "@@asset:scenes/study.webp@@",
          garden:  "@@asset:scenes/garden.webp@@",
          pool:  "@@asset:scenes/pool.webp@@",
          kitchen:  "@@asset:scenes/kitchen.webp@@",
          balcony:  "@@asset:scenes/balcony.webp@@",
        },
        chars: {
          lin:  "@@asset:chars/lin.webp@@",
          shen: "@@asset:chars/shen.webp@@",
          gu:   "@@asset:chars/gu.webp@@",
          xu:   "@@asset:chars/xu.webp@@",
          jiang: "@@asset:chars/jiang.webp@@",
          su: "@@asset:chars/su.webp@@",
          wen: "@@asset:chars/wen.webp@@",
          lu: "@@asset:chars/lu.webp@@"
        }
      };

      const CHAR_RULES = {
        lin:  { id: 'rule_lin',  title: '暗号必应', desc: '发私信邀约 100% 应约前来，且随行不再增加警觉。' },
        shen: { id: 'rule_shen', title: '动向报备', desc: '她每次更换房间都会私信提醒你走廊动静。' },
        gu:   { id: 'rule_gu',   title: '互保默契', desc: '配合度永久 +15%，且不再把你的行踪告诉别人。' },
        xu:   { id: 'rule_xu',   title: '盲区共享', desc: '她为你标记监控与视线死角，全宅暴露风险 -10%。' },
        jiang: { id: 'rule_jiang', title: '琴声掩护', desc: '她用琴声盖住动静，客厅与书房暴露风险 -12%。' },
        su:    { id: 'rule_su',    title: '留酒一瓶', desc: '每个时段开始时，她都会替你备好两杯红酒。' },
        wen:   { id: 'rule_wen',   title: '夜谈', desc: '每个时段，最警觉的人会因与她交谈而警觉 -8。' },
        lu:    { id: 'rule_lu',    title: '替你守门', desc: '谈话途中，她不在场时会替你拦下一半闯入的人。' }
      };

      const PRIVACY_LABEL = { public: '公共', semi: '半私密', private: '私密' };
      const CHAR_PRIVATE_ROOMS = {
        lin:   { name: '东翼测绘间', base: 'balcony' },
        shen:  { name: '花窗客房',   base: 'study' },
        gu:    { name: '奢享套房',   base: 'balcony' },
        xu:    { name: '顶楼观景房', base: 'rooftop' },
        jiang: { name: '琴房偏厅',   base: 'living' },
        su:    { name: '酒窖私邸',   base: 'basement' },
        wen:   { name: '静思茶室',   base: 'garden' },
        lu:    { name: '安保值房',   base: 'kitchen' }
      };

      const PUBLIC_ROOM_IDS = ['rooftop', 'balcony', 'living', 'kitchen', 'bar', 'music', 'study', 'gaming', 'garden', 'pool', 'gym', 'basement'];
      const ROOMS = {
        rooftop:  { id: 'rooftop',  name: '天台',   privacy: 'public',  trait: '开阔·展示', x: 0.03, y: 0.04, w: 0.45, h: 0.21, baseExposure: { day: 84, night: 60 }, lockable: false, rainCutoff: 1450, rainVol: 0.040, atmoDay: '阳光穿过薄云洒满石面，视野开阔，远处山色与园景一览无余。', atmo: '细雨打湿冷灰色石面，远处高楼灯火隔着雨雾若隐若现，每一次停驻都暴露在视线边缘。' },
        balcony:  { id: 'balcony',  name: '露台',   privacy: 'private', trait: '套房·私密', x: 0.52, y: 0.04, w: 0.45, h: 0.21, baseExposure: { day: 34, night: 22 }, lockable: true,  rainCutoff: 780,  rainVol: 0.022, atmoDay: '白色纱帘随微风轻扬，暖阳铺满木质露台，二楼套房的门廊安静而私密。', atmo: '夜风掀动薄纱，远山灯火沉入暮色，推开套房玻璃门便与楼下喧嚣隔绝。' },
        living:   { id: 'living',   name: '客厅',   privacy: 'public',  trait: '公共枢纽',  x: 0.03, y: 0.28, w: 0.45, h: 0.21, baseExposure: { day: 76, night: 52 }, lockable: false, rainCutoff: 580,  rainVol: 0.022, atmoDay: '落地窗引入明朗日光，木饰面与沙发显得宽敞通透，是众人最常聚集的公共中心。', atmo: '壁炉余烬与台灯映出深棕色木饰面，雨点敲打高窗，走廊木地板的脚步声从这里最先传来。' },
        kitchen:  { id: 'kitchen',  name: '餐厨',   privacy: 'public',  trait: '补给·交流', x: 0.52, y: 0.28, w: 0.45, h: 0.21, baseExposure: { day: 70, night: 46 }, lockable: false, rainCutoff: 520,  rainVol: 0.018, atmoDay: '大理石中岛台沐浴在阳光里，咖啡机轻响，适合邀人喝一杯慢聊。', atmo: '吊灯在岛台洒下暖黄光圈，冰块与酒杯轻碰，窗外庭院隐在暗色树影里。' },
        garden:   { id: 'garden',   name: '花园',   privacy: 'public',  trait: '散步·偶遇', x: 0.03, y: 0.52, w: 0.45, h: 0.21, baseExposure: { day: 64, night: 44 }, lockable: false, rainCutoff: 1100, rainVol: 0.030, atmoDay: '绣球与橄榄树在午后日光里轻晃，玻璃凉亭透气明亮，适合远离室内耳目散步。', atmo: '庭院灯串在雨幕中晕出微光，石径寂静，玻璃凉亭成了一处半透明的避风角。' },
        pool:     { id: 'pool',     name: '泳池',   privacy: 'semi',    trait: '水声·掩护', x: 0.52, y: 0.52, w: 0.45, h: 0.21, baseExposure: { day: 52, night: 36 }, lockable: false, rainCutoff: 960,  rainVol: 0.026, atmoDay: '无边泳池泛着清澈碧蓝波光，躺椅沐浴在日光里，潺潺水声天然遮掩低语。', atmo: '水下暖灯映出摇曳波纹，热气与夜风交织，池畔木廊安静得只剩水声。' },
        study:    { id: 'study',    name: '书房',   privacy: 'semi',    trait: '半私密',    x: 0.03, y: 0.76, w: 0.45, h: 0.20, baseExposure: { day: 40, night: 24 }, lockable: true,  rainCutoff: 420,  rainVol: 0.016, atmoDay: '高窗光线柔和地落在书案上，厚木门隔绝了大厅喧闹，可随时反锁。', atmo: '高耸书架隔出半暗的私密角落，空气里有旧纸与威士忌的气味，厚木门可从内侧反锁。' },
        basement: { id: 'basement', name: '地下室', privacy: 'private', trait: '封闭·限制', x: 0.52, y: 0.76, w: 0.45, h: 0.20, baseExposure: { day: 14, night: 8  }, lockable: true,  rainCutoff: 180,  rainVol: 0.008, atmoDay: '远离地面日光的石砌酒窖与密室，空气凉爽安静，铁箍木门合上后几乎隔音。', atmo: '昏黄钨丝灯悬在拱形石顶下，沉重的铁箍木门合上后，外界雨声与脚步声彻底消失。' },
        bar: { id: 'bar', name: '吧台', privacy: 'public', trait: '微醺·闲谈', x: 0, y: 0, w: 0, h: 0, baseExposure: { day: 50, night: 48 }, lockable: false, rainCutoff: 500, rainVol: 0.018, atmoDay: '白天的吧台还没醒，高脚凳倒映在黑石台面上，只有酒瓶替昨夜留着颜色。', atmo: '一整面酒瓶被灯带照得像琥珀，冰块轻轻一响，谁都比平时多说了半句。' },
        music: { id: 'music', name: '琴房', privacy: 'semi', trait: '琴声·掩护', x: 0, y: 0, w: 0, h: 0, baseExposure: { day: 38, night: 24 }, lockable: true, rainCutoff: 460, rainVol: 0.018, atmoDay: '日光落在琴盖上，浮尘跟着没散尽的余音慢慢转，厚窗帘后面很安静。', atmo: '三角琴敞着琴盖，月光把琴弦照成一排细银线，厚门一合，只剩琴声和雨。' },
        gaming: { id: 'gaming', name: '电竞房', privacy: 'semi', trait: '隔音·沉浸', x: 0, y: 0, w: 0, h: 0, baseExposure: { day: 34, night: 26 }, lockable: true, rainCutoff: 300, rainVol: 0.010, atmoDay: '遮光帘让这里没有白天，机箱低低地呼吸，屏幕停在未完的一局。', atmo: '霓虹沿着墙角流动，紫与蓝落在皮肤上，戴上耳机，整栋楼都听不见你们。' },
        gym: { id: 'gym', name: '健身房', privacy: 'semi', trait: '镜墙·体温', x: 0, y: 0, w: 0, h: 0, baseExposure: { day: 46, night: 32 }, lockable: false, rainCutoff: 420, rainVol: 0.014, atmoDay: '镜墙把一个人照成许多个，橡胶地垫吸走脚步，只剩呼吸声。', atmo: '顶灯拉成几道冷白的线，镜子里每一次靠近都被看见两遍。' },
        room_player: { id: 'room_player', name: '你的主卧', privacy: 'private', isPersonal: true, owner: 'player', bgScene: 'balcony', x: 0.52, y: 0.04, w: 0.45, h: 0.21, baseExposure: { day: 10, night: 6 }, lockable: true, rainCutoff: 360, rainVol: 0.012, atmoDay: '属于你的主卧套房，阳光柔和，床头抽屉与暗格可以安全藏匿秘密。', atmo: '关上门便隔绝整栋别墅的视线。这里是你最安静的落脚处，可小憩片刻或藏匿隐私。' },
        room_lin:    { id: 'room_lin',    name: '东翼测绘间', privacy: 'private', isPersonal: true, owner: 'lin',   bgScene: 'study',   x: 0.03, y: 0.76, w: 0.45, h: 0.20, baseExposure: { day: 16, night: 10 }, lockable: true, rainCutoff: 400, rainVol: 0.014, atmoDay: '林澈的房间整洁克制，长桌上摊着未收起的建筑草图与铅笔。', atmo: '台灯照亮一角图纸，空气里有松木与旧纸的淡香。' },
        room_shen:   { id: 'room_shen',   name: '花窗客房',   privacy: 'private', isPersonal: true, owner: 'shen',  bgScene: 'garden',  x: 0.03, y: 0.52, w: 0.45, h: 0.21, baseExposure: { day: 16, night: 10 }, lockable: true, rainCutoff: 460, rainVol: 0.016, atmoDay: '花窗滤进明亮光线，梳妆台旁放着沈微随身的小包与展览手册。', atmo: '窗帘半拉着，床头小灯温暖而安静，像是怕惊扰什么。' },
        room_gu:     { id: 'room_gu',     name: '奢享套房',   privacy: 'private', isPersonal: true, owner: 'gu',    bgScene: 'balcony', x: 0.52, y: 0.04, w: 0.45, h: 0.21, baseExposure: { day: 16, night: 10 }, lockable: true, rainCutoff: 380, rainVol: 0.014, atmoDay: '顾言的套房宽敞讲究，桌上的文件夹与密码本摆得一丝不苟。', atmo: '暖灯勾勒出极简线条，酒杯旁压着一只合上的笔记本。' },
        room_xu:     { id: 'room_xu',     name: '顶楼观景房', privacy: 'private', isPersonal: true, owner: 'xu',    bgScene: 'rooftop', x: 0.03, y: 0.04, w: 0.45, h: 0.21, baseExposure: { day: 18, night: 12 }, lockable: true, rainCutoff: 600, rainVol: 0.020, atmoDay: '许诺的房间视野极佳，墙边靠着相机包与几叠整理好的资料夹。', atmo: '窗外雨色冷峻，房间里只有相机指示灯在偶尔闪动。' },
        room_jiang:  { id: 'room_jiang',  name: '琴房偏厅',   privacy: 'private', isPersonal: true, owner: 'jiang', bgScene: 'living',  x: 0.03, y: 0.28, w: 0.45, h: 0.21, baseExposure: { day: 16, night: 10 }, lockable: true, rainCutoff: 440, rainVol: 0.015, atmoDay: '阳光落在琴键与谱架上，江晚常在这里独自练琴。', atmo: '弱音踏板下，琴房偏厅安静得能听见钟表走动。' },
        room_su:     { id: 'room_su',     name: '酒窖私邸',   privacy: 'private', isPersonal: true, owner: 'su',    bgScene: 'basement',x: 0.52, y: 0.76, w: 0.45, h: 0.20, baseExposure: { day: 14, night: 8 },  lockable: true, rainCutoff: 240, rainVol: 0.010, atmoDay: '恒温木架上陈列着苏棠私藏的珍稀酒款，空气凉爽醇厚。', atmo: '酒架阴影幽深，一盏琥珀色壁灯映着几只未拆封的酒瓶。' },
        room_wen:    { id: 'room_wen',    name: '静思茶室',   privacy: 'private', isPersonal: true, owner: 'wen',   bgScene: 'garden',  x: 0.03, y: 0.52, w: 0.45, h: 0.21, baseExposure: { day: 16, night: 10 }, lockable: true, rainCutoff: 420, rainVol: 0.014, atmoDay: '温以宁的茶室素净通透，蒲团与矮案间飘着淡淡白茶香气。', atmo: '热气袅袅，墙角的沙漏安静地往下淌着细沙。' },
        room_lu:     { id: 'room_lu',     name: '安保值房',   privacy: 'private', isPersonal: true, owner: 'lu',    bgScene: 'kitchen', x: 0.52, y: 0.28, w: 0.45, h: 0.21, baseExposure: { day: 14, night: 8 },  lockable: true, rainCutoff: 360, rainVol: 0.012, atmoDay: '陆昭的值房利落极简，桌角放着对讲机、手套与出入登记表。', atmo: '屏幕微光映着半掩的门扉，整条走廊的动静都在她掌控中。' }
      };
      // 平面图：三列四行；私人房间借用它所在区域的位置
      PUBLIC_ROOM_IDS.forEach((id, i) => Object.assign(ROOMS[id], { x: 0.02 + (i % 3) * 0.325, y: 0.02 + Math.floor(i / 3) * 0.245, w: 0.31, h: 0.225 }));
      Object.values(ROOMS).filter(r => r.isPersonal).forEach(r => { const b = ROOMS[r.bgScene]; Object.assign(r, { x: b.x, y: b.y, w: b.w, h: b.h }); });
      // 各人偏爱的去处，走动时更常出现在那里
      const HAUNTS = { lin: 'study', shen: 'gaming', gu: 'bar', xu: 'gym', jiang: 'music', su: 'bar', wen: 'garden', lu: 'gym' };
      function ownerName(room) { return !room.isPersonal ? '' : room.owner === 'player' ? '你' : (getChar(room.owner) || {}).name || ''; }

      const PRIVATE_SECRETS = {
        room_lin:   { label: '测绘抽屉', target: 'lin',   summary: '私室发现：林澈在抽屉夹层藏着一叠标红的旧宅改造批注。', toast: '在东翼测绘间发现了林澈的隐藏草图！' },
        room_shen:  { label: '梳妆暗格', target: 'shen',  summary: '私室发现：沈微梳妆暗格里收着一张未寄出的检举信草稿。', toast: '在花窗客房发现了沈微的未寄信件！' },
        room_gu:    { label: '密码夹层', target: 'gu',    summary: '私室发现：顾言笔记本夹页记录着一笔海外匿名账户流水。', toast: '在奢享套房发现了顾言的匿名账户记录！' },
        room_xu:    { label: '相机背包', target: 'xu',    summary: '私室发现：许诺相机存储卡里备份着今晚所有人的到宅时间。', toast: '在顶楼观景房发现了许诺的备份存储卡！' },
        room_jiang: { label: '琴凳暗屉', target: 'jiang', summary: '私室发现：江晚琴凳里压着一张印有陌生姓名的收款回执。', toast: '在琴房偏厅发现了江晚的收款回执！' },
        room_su:    { label: '酒架夹缝', target: 'su',    summary: '私室发现：苏棠私藏着一份原厂酒庄的原始发货单。', toast: '在酒窖私邸发现了苏棠的原始酒单！' },
        room_wen:   { label: '茶柜底层', target: 'wen',   summary: '私室发现：温以宁茶柜底层收着一份加密的宾客心理评估表。', toast: '在静思茶室发现了温以宁的加密评估表！' },
        room_lu:    { label: '值班日志', target: 'lu',    summary: '私室发现：陆昭的值班日志里夹着屋主亲笔签发的指令便签。', toast: '在安保值房发现了屋主给陆昭的便签！' }
      };

      const ROOM_CLUES = {
        living:   { id: 'clue_living',   title: '茶几下的折角邀请函', desc: '背面用铅笔写着：“别让顾言知道录音笔的事。”沈微今晚是有备而来。', effectText: '解锁沈微把柄；对沈微共情话术效果提升。', grantLeverageTarget: 'shen', leverageSummary: '证物把柄：沈微随身携带录音笔暗中防备顾言。' },
        study:    { id: 'clue_study',    title: '书架夹层里的信托凭证', desc: '未销毁的签字单据，清晰记录了顾言上月违规挪用保证金的时间与金额。', effectText: '新增顾言实证把柄，可用于施压或公开泄露。', grantLeverageTarget: 'gu',   leverageSummary: '证物把柄：书房里的信托凭证足以坐实顾言的违规记录。' },
        basement: { id: 'clue_basement', title: '静音门栓与暗门测绘图', desc: '林澈亲手绘制的建筑测绘图，标注了地下室最佳隔音死角与备用门栓结构。', effectText: '地下室反锁暴露减免升至 26%，并解锁壁后暗门。', grantLeverageTarget: 'lin',  leverageSummary: '证物把柄：林澈私下测绘并藏匿了这座老宅的暗门图纸。' },
        rooftop:  { id: 'clue_rooftop',  title: '水箱后的采访速记本', desc: '许诺遗落的防水速记本，标出了对楼视线的盲区角度及今晚所有宾客背景。', effectText: '永久掌握天台盲区（暴露风险 -15%），获许诺把柄。', grantLeverageTarget: 'xu',   leverageSummary: '证物把柄：许诺以记者身份潜入夜聚，正在暗中整理宾客档案。' },
        garden:   { id: 'clue_garden',   title: '凉亭石缝里的门禁卡', desc: '一张没有署名的副卡，背面用记号笔写着二楼套房编号。', effectText: '掌握别墅私人区域通行线索，全员警觉降低。', grantLeverageTarget: 'lu',   leverageSummary: '证物把柄：凉亭里遗落了一张未经登记的副门禁卡。' },
        kitchen:  { id: 'clue_kitchen',  title: '岛台底层的年份账本', desc: '苏棠私下记录的酒单改标明细，几瓶陈年佳酿被悄悄调了包。', effectText: '解锁苏棠的酒窖小秘密，获得筹码。', grantLeverageTarget: 'su',   leverageSummary: '证物把柄：酒单改标记录显示苏棠私下调整过陈酿年份。' },
        pool:     { id: 'clue_pool',     title: '池畔躺椅下的琴谱手稿', desc: '页脚夹着一张催款单和一首未写完的夜曲，署名是江晚。', effectText: '了解江晚的隐秘困境，更容易建立信任。', grantLeverageTarget: 'jiang', leverageSummary: '证物把柄：江晚留下的琴谱里夹着一笔来路不明的酬劳凭证。' },
        balcony:  { id: 'clue_balcony',  title: '露台茶几上的空白访谈录', desc: '温以宁手写的观察条目，用首字母标注了每位宾客的弱点。', effectText: '掌握温以宁的未授权记录，成为关键筹码。', grantLeverageTarget: 'wen',  leverageSummary: '证物把柄：温以宁私下记录了宾客们的心理画像。' },
        bar:    { id: 'clue_bar',    title: '杯垫背面的签单', desc: '同一晚的两杯酒，签的都是顾言的名字，却是两种笔迹。', effectText: '有人冒用过顾言的名字。', grantLeverageTarget: 'gu', leverageSummary: '证物把柄：顾言名下有一张笔迹不符的酒水签单。' },
        music:  { id: 'clue_music',  title: '琴凳里的点播单', desc: '每个周四都是同一首夜曲。付款人一栏没有姓名，只写着一个网名。', effectText: '有人一直在听江晚弹琴。', grantLeverageTarget: 'jiang', leverageSummary: '证物把柄：江晚长期收着一位匿名听众的点播费。' },
        gaming: { id: 'clue_gaming', title: '主机里的语音留存', desc: '沈微用一个网名在深夜和人连麦，聊来聊去，都是同一首曲子。', effectText: '沈微有一个没人知道的网名。', grantLeverageTarget: 'shen', leverageSummary: '证物把柄：沈微用匿名账号留下的深夜语音。' },
        gym:    { id: 'clue_gym',    title: '储物柜里的旧值班表', desc: '某一晚的巡逻被整行划掉，旁边是陆昭的字：已处理。', effectText: '陆昭替人压下过一条记录。', grantLeverageTarget: 'lu', leverageSummary: '证物把柄：陆昭私自划掉过一晚的巡逻记录。' }
      };

      // Interactive clickable hotspots right on top of the cinematic room photos!
      const ROOM_HOTSPOTS = {
        bar: [
          { x: '47%', y: '52%', label: '签单夹', action: 'search' },
          { x: '66%', y: '38%', label: '调一杯酒', action: 'pour_wine' },
          { x: '40%', y: '27%', label: '黄铜吊灯', action: 'dim_bar' }
        ],
        music: [
          { x: '25%', y: '62%', label: '琴凳', action: 'search' },
          { x: '45%', y: '51%', label: '弹一支曲', action: 'play_piano' },
          { x: '72%', y: '36%', label: '唱片架', action: 'take_record' }
        ],
        gaming: [
          { x: '72%', y: '46%', label: '主机', action: 'search' },
          { x: '40%', y: '48%', label: '双人对局', action: 'play_duel' },
          { x: '48%', y: '27%', label: '六角灯', action: 'dim_gaming' }
        ],
        gym: [
          { x: '24%', y: '29%', label: '储物柜', action: 'search' },
          { x: '48%', y: '60%', label: '陪练一组', action: 'work_out' },
          { x: '62%', y: '37%', label: '镜墙', action: 'inspect', msg: '镜子正对着门。谁进来，你都会先看见她。' }
        ],
        living: [
          { x: '22%', y: '56%', label: '台灯茶几', action: 'search' },
          { x: '52%', y: '48%', label: '醒酒器', action: 'pour_wine' },
          { x: '78%', y: '55%', label: '壁炉灰烬', action: 'inspect', msg: '壁炉里残留着半片烧焦的日程表，依稀可见“23:00 书房对账”字样。' },
          { x: '36%', y: '38%', label: '旧留声机', action: 'take_record' }
        ],
        study: [
          { x: '68%', y: '46%', label: '书架夹层', action: 'search' },
          { x: '42%', y: '55%', label: '黄铜台灯', action: 'dim_study' },
          { x: '21%', y: '50%', label: '雨窗倒影', action: 'peek_hall' },
          { x: '73%', y: '29%', label: '旧收音机', action: 'take_noisebox' }
        ],
        basement: [
          { x: '28%', y: '52%', label: '铁箍木门', action: 'search' },
          { x: '54%', y: '46%', label: '石壁隔音', action: 'soundproof' },
          { x: '76%', y: '55%', label: '老式配电闸', action: 'blackout' },
          { x: '18%', y: '36%', label: '壁后暗门', action: 'hidden_door', req: 'hiddenDoor' },
          { x: '62%', y: '28%', label: '旧值班室', action: 'duty_room', req: 'dutyRoom' }
        ],
        rooftop: [
          { x: '24%', y: '55%', label: '石柱暗处', action: 'search' },
          { x: '52%', y: '46%', label: '观察对楼', action: 'scout_rooftop' },
          { x: '78%', y: '54%', label: '排水檐口', action: 'inspect', msg: '檐口石缝里卡着半张加密便签，字迹凌厉，像是顾言与许诺交换过的联络时间。' }
        ],
        garden: [
          { x: '66%', y: '52%', label: '玻璃凉亭', action: 'search' },
          { x: '28%', y: '58%', label: '修剪绣球', action: 'pick_flower' },
          { x: '48%', y: '40%', label: '庭院灯串', action: 'inspect', msg: '从花园仰望二楼露台，能清楚看见谁的窗帘还拉着。' }
        ],
        pool: [
          { x: '76%', y: '56%', label: '躺椅毛毯', action: 'search' },
          { x: '46%', y: '48%', label: '调暗池灯', action: 'dim_pool' },
          { x: '22%', y: '46%', label: '玻璃推拉门', action: 'inspect', msg: '恒温水声很轻柔，恰好能盖住靠近门边的低声交谈。' }
        ],
        kitchen: [
          { x: '62%', y: '50%', label: '中岛底层', action: 'search' },
          { x: '36%', y: '46%', label: '现磨咖啡', action: 'brew_coffee' },
          { x: '82%', y: '42%', label: '酒杯架', action: 'pour_wine' }
        ],
        balcony: [
          { x: '64%', y: '58%', label: '露台茶几', action: 'search' },
          { x: '44%', y: '42%', label: '拉合纱帘', action: 'draw_curtain' },
          { x: '22%', y: '52%', label: '远眺山景', action: 'inspect', msg: '从二楼露台俯瞰泳池与花园，整座别墅的动向尽收眼底。' }
        ],
        room_player: [
          { x: '30%', y: '54%', label: '床头暖灯', action: 'rest_nap' },
          { x: '66%', y: '52%', label: '暗格藏隐私', action: 'hide_secret' },
          { x: '48%', y: '36%', label: '取回隐私', action: 'retrieve_secret' },
          { x: '82%', y: '44%', label: '窗边观景', action: 'peek_hall' }
        ],
        room_lin:   [{ x: '34%', y: '54%', label: '测绘抽屉', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_shen:  [{ x: '34%', y: '54%', label: '梳妆暗格', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_gu:    [{ x: '34%', y: '54%', label: '密码夹层', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_xu:    [{ x: '34%', y: '54%', label: '相机背包', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_jiang: [{ x: '34%', y: '54%', label: '琴凳暗屉', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_su:    [{ x: '34%', y: '54%', label: '酒架夹缝', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_wen:   [{ x: '34%', y: '54%', label: '茶柜底层', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }],
        room_lu:    [{ x: '34%', y: '54%', label: '值班日志', action: 'explore_private' }, { x: '68%', y: '48%', label: '藏匿隐私', action: 'hide_secret' }, { x: '50%', y: '34%', label: '取回隐私', action: 'retrieve_secret', req: 'hasHidden' }]
      };

      const NIGHT_MODIFIERS = [
        { id: 'normal',   label: '细雨微凉', expDelta: 0,   patrolSpeed: 1.0,  desc: '雨声平缓，宅内作息与暴露风险按常规运行。' },
        { id: 'blackout', label: '局部停电', expDelta: -22, patrolSpeed: 0.75, desc: '主电路跳闸，走廊仅余应急灯，全宅暴露风险 -22%。' },
        { id: 'storm',    label: '暴雨倾盆', expDelta: -12, patrolSpeed: 0.85, desc: '暴雨声掩盖室内交谈，书房与地下室极难被听见。' },
        { id: 'vigilant', label: '巡查加密', expDelta: +18, patrolSpeed: 1.35, desc: '宅内气氛紧绷，宾客走动频繁，推门撞见风险上升。' }
      ];

      // 第 2 晚起每晚到一位新宾客
      const GUESTS = [
        { night: 2, id: 'jiang', short: '江', name: '江晚', age: 26, role: '钢琴师', trait: '渴望被需要', traitKey: 'devoted', bio: '26岁，女性。受雇在客厅弹琴，总在留意别人是否需要她；收过一笔钱，替人传过一次话。', zone: 'living', trust: 50, dependency: 38, alert: 34, patrolCd: 6,
          arrive: '雨里来了一位钢琴师。江晚收起伞，问的第一句话是：“有什么我能做的吗？”', dm: '你好，我是江晚，今晚在客厅弹琴。想听什么，可以直接告诉我。' },
        { night: 3, id: 'su', short: '苏', name: '苏棠', age: 33, role: '侍酒师', trait: '及时行乐', traitKey: 'hedonist', bio: '33岁，女性。掌管老宅酒窖，热烈坦荡，不怕被人看见；酒单上有几瓶年份是她改过的。', zone: 'rooftop', trust: 44, dependency: 14, alert: 24, patrolCd: 7,
          arrive: '苏棠提着两瓶没有酒标的红酒上了天台，回头朝你笑：“下雨才好喝。”', dm: '天台风大，酒正好。你要是怕被看见，就当我没说。' },
        { night: 4, id: 'wen', short: '温', name: '温以宁', age: 36, role: '心理咨询师', trait: '洞察人心', traitKey: 'observer', bio: '36岁，女性。话少，听得多，很快看出每个人在回避什么；她正把这里的宾客写进一份未获同意的记录。', zone: 'study', trust: 42, dependency: 10, alert: 44, patrolCd: 8,
          arrive: '温以宁在书房坐下，翻开一本空白笔记。她看你的那一眼，像是已经读过几页。', dm: '我是温以宁。你今晚停顿了三次才做决定，不用紧张，我只是习惯留意。' },
        { night: 5, id: 'lu', short: '陆', name: '陆昭', age: 34, role: '安保顾问', trait: '不受支配', traitKey: 'dominant', bio: '34岁，女性。前击剑运动员，习惯由自己掌控局面；受屋主委托，正在暗中记录这里每晚发生的事。', zone: 'living', trust: 44, dependency: 6, alert: 58, patrolCd: 5,
          arrive: '陆昭检查完最后一扇窗，才摘下手套与你握手。“从今晚起，我负责这里的门。”', dm: '陆昭。门锁我都看过了。有事直说，别绕弯子。' }
      ];

      function arriveGuests() {
        if (state.phase !== 'night') return;
        const g = GUESTS.find(x => x.night <= state.night && !getChar(x.id));
        if (!g) return;
        const pos = roomCenter(g.zone, state.characters.length + 1);
        state.characters.push({ id: g.id, short: g.short, name: g.name, age: g.age, gender: '女', role: g.role, trait: g.trait, evolvedTrait: null, traitKey: g.traitKey, bio: g.bio,
          zone: g.zone, following: false, restrained: false, trust: g.trust, dependency: g.dependency, alert: g.alert, intimacyCount: 0, metAt: phaseIndex(),
          nx: pos.nx, ny: pos.ny, tx: pos.nx, ty: pos.ny, facing: 1, patrolCd: g.patrolCd });
        state.dmThreads[g.id] = { unread: 0, msgs: [], replied: false };
        pushIncomingDm(g.id, g.dm);
        wakeUp(getChar(g.id));
        state.arrivalQueue = state.arrivalQueue || [];
        if (!state.arrivalQueue.includes(g.id)) state.arrivalQueue.push(g.id);
        if (!state.arrival && state.arrivalDeferred) { state.arrival = state.arrivalDeferred; state.arrivalDeferred = null; }
        if (!state.arrival) state.arrival = state.arrivalQueue.shift() || null;
        addLog('【新宾客】' + g.arrive, 'info');
      }

      function bump(id, d) {
        const c = getChar(id);
        if (!c) return;
        c.trust = clamp100(c.trust + (d.trust || 0)); c.alert = clamp100(c.alert + (d.alert || 0));
        if (d.dep) gainDep(c, d.dep, true);
        checkEvolution(c);
      }
      function everyone(d, except) { state.characters.forEach(c => { if (c.id !== except) bump(c.id, d); }); }
      function gainSecret(id, summary) { addRecord('leverage', 'player', id, summary); }


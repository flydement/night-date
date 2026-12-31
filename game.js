    (function () {
      const STORAGE_KEY = 'night_date_v1_0';
      const AGE_KEY = 'night_date_mvp_age_ok_v1';
      const ALBUM_KEY = 'night_date_album_v1';

      const ASSETS = {
        scenes: {
          gym:  "src/assets/scenes/gym.webp?v=d415dcac93d2bddd",
          gaming:  "src/assets/scenes/gaming.webp?v=da6a79c1bc001a02",
          music:  "src/assets/scenes/music.webp?v=7fd665629f35d7cd",
          bar:  "src/assets/scenes/bar.webp?v=fbe2e9e067813612",
          rooftop:  "src/assets/scenes/rooftop.webp?v=f8f5511bdf34aba7",
          basement: "src/assets/scenes/basement.webp?v=179524409f91915a",
          living:   "src/assets/scenes/living.webp?v=fb0aaa1c61fafd3f",
          study:    "src/assets/scenes/study.webp?v=975ce06ad8ebb2af",
          garden:  "src/assets/scenes/garden.webp?v=becebc013f9528f1",
          pool:  "src/assets/scenes/pool.webp?v=704ee89b7ce1ee33",
          kitchen:  "src/assets/scenes/kitchen.webp?v=3a8077b85a7b05b2",
          balcony:  "src/assets/scenes/balcony.webp?v=dd76abfa84ebc1fe",
        },
        chars: {
          lin:  "src/assets/chars/lin.webp?v=e05c0a26674511ca",
          shen: "src/assets/chars/shen.webp?v=f16f205a71b4bab2",
          gu:   "src/assets/chars/gu.webp?v=be2e4bb2d7432cc8",
          xu:   "src/assets/chars/xu.webp?v=64c29161895d55ad",
          jiang: "src/assets/chars/jiang.webp?v=c5bd1d84d19d0ab9",
          su: "src/assets/chars/su.webp?v=1b00b0bd585756d5",
          wen: "src/assets/chars/wen.webp?v=6dd7a125ad28a1f4",
          lu: "src/assets/chars/lu.webp?v=8c1d930faca9d95d"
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
      // 存档要完整、人物和房间可识别
      function validShape(p) {
        return !!(p && p.player && ROOMS[p.player.zone] && Array.isArray(p.characters) && p.characters.length >= 4 && Array.isArray(p.records) && Array.isArray(p.logs) && p.dmThreads &&
          p.characters.every(c => ASSETS.chars[c.id] && ROOMS[c.zone] && p.dmThreads[c.id] && Array.isArray(p.dmThreads[c.id].msgs)));
      }
      // 外来的存档码另外不能含标签字符
      function validSave(p) {
        return validShape(p) && !/[<>]/.test(JSON.stringify(p));
      }

      // 临时副本只在本地版本未变化时有效，避免旧标签页遮住更新的存档。
      function readProgress(key) {
        let local = null;
        try { local = localStorage.getItem(key); } catch (e) {}
        try {
          const temp = JSON.parse(sessionStorage.getItem(key));
          if (temp && temp.base === local && typeof temp.raw === 'string') {
            if (key === STORAGE_KEY) saveFailed = true;
            return temp.raw;
          }
          if (temp) sessionStorage.removeItem(key);
        } catch (e) {}
        return local;
      }

      function writeProgress(key, raw) {
        try {
          localStorage.setItem(key, raw);
          try { sessionStorage.removeItem(key); } catch (e) {}
          return 'local';
        } catch (e) {
          let base = null;
          try { base = localStorage.getItem(key); } catch (err) {}
          try {
            sessionStorage.setItem(key, JSON.stringify({ base, raw }));
            return 'session';
          } catch (err) { return 'failed'; }
        }
      }

      function setSaveStatus(mode) {
        saveFailed = mode !== 'local';
        document.getElementById('saveStatus').textContent = mode === 'local'
          ? '已保存到本机 · ' + dayLabel() + ' ' + formatClock(state.minutes)
          : mode === 'session' ? '仅当前标签页临时保存，关闭前请导出存档'
          : '未保存，请立即导出存档';
      }

      // 本地存档损坏时从头开始，原存档另存一份，不直接覆盖
      function loadState() {
        let raw = null;
        try {
          raw = readProgress(STORAGE_KEY);
          if (raw) {
            const p = JSON.parse(raw);
            if (p && p.player && Array.isArray(p.characters) && p.dmThreads) {
              const next = normalizeState(p);
              if (validShape(next)) return next;
            }
          }
        } catch (e) {}
        if (raw) { try { localStorage.setItem(STORAGE_KEY + '_bad', raw); } catch (e) {} }
        return normalizeState(createInitialState());
      }

      let saveFailed = false, lastSaveWarn = 0;
      function saveState() {
        const raw = JSON.stringify(state);
        const mode = writeProgress(STORAGE_KEY, raw);
        if (mode === 'local') recordAction();
        setSaveStatus(mode);
        if (saveFailed && Date.now() - lastSaveWarn > 30000) {
          lastSaveWarn = Date.now();
          showToast('无法写入本机存储。' + document.getElementById('saveStatus').textContent, 'danger');
        }
        return !saveFailed;
      }
      function loadAlbum() {
        try {
          const raw = localStorage.getItem(ALBUM_KEY);
          if (raw) return Object.assign({ endings: [], events: [], traits: [], moments: [], clues: [], badges: [] }, JSON.parse(raw));
        } catch (e) {}
        return { endings: [], events: [], traits: [], moments: [], clues: [], badges: [] };
      }
      function markAlbum(cat, val) {
        if (!val) return;
        const a = loadAlbum();
        if (!Array.isArray(a[cat])) a[cat] = [];
        if (!a[cat].includes(val)) { a[cat].push(val); try { localStorage.setItem(ALBUM_KEY, JSON.stringify(a)); } catch (e) {} }
      }
      const BADGES = [
        { id: 'first_clue', label: '初探端倪', test: () => state.discoveredClues.length >= 1 },
        { id: 'all_cases', label: '雨夜拼图', test: () => CASES.every(entry => state.caseResults?.[entry.id]) },
        { id: 'duty_room', label: '旧值班室', test: () => state.dutyRoom === 'open' },
        { id: 'all_clues', label: '蛛丝马迹', test: () => state.discoveredClues.length >= Object.keys(ROOM_CLUES).length },
        { id: 'all_guests', label: '八人齐聚', test: () => state.characters.length >= 8 },
        { id: 'clean_run', label: '克制守界', test: () => state.records.filter(r => r.type === 'intimacy').length >= 2 && !state.records.some(r => r.type === 'transgression' || (r.type === 'debt' && !r.resolved)) },
        { id: 'secret_door', label: '暗门庇护', test: () => !!(state.perks && state.perks.hiddenDoorUnlocked) },
        { id: 'trust_bond', label: '卸下防备', test: () => state.characters.some(c => c.trust >= 85) },
        { id: 'quest_maker', label: '善解人意', test: () => (state.questsDone || 0) >= 2 },
        { id: 'dawn_reach', label: '熬过长夜', test: () => !!state.dawnEnded }
      ];
      function evaluateBadges() {
        const a = loadAlbum();
        let unlocked = 0;
        BADGES.forEach(b => {
          if (!a.badges.includes(b.id) && b.test()) {
            markAlbum('badges', b.id);
            unlocked += 1;
            showToast('解锁成就徽章：' + b.label, 'info');
          }
        });
        return unlocked;
      }
      function bumpRumor(delta, reason) {
        const before = state.rumor || 0;
        state.rumor = Math.max(0, Math.min(100, before + delta));
        if (before < 60 && state.rumor >= 60) {
          addLog('【宅内风声】传闻开始蔓延（风声 ' + state.rumor + '），各处暴露风险上升。' + (reason ? '（' + reason + '）' : ''), 'warn');
          showToast('宅内风声升至 ' + state.rumor + '，建议收敛或断电降温', 'warn');
        }
      }
      const CASES = [
        { id: 'ink', name: '折角的日期', zones: ['living', 'study'], contact: 'shen',
          finding: '邀请函折角压出的数字，正是信托凭证的签字日期。那晚有人想留下一份证词。',
          reply: '录音笔是我带的。我怕那天的话再也没人记得。谢谢你先来问我。',
          ending: '你只公布了两份日期。关于录音内容的猜测渐渐平息。' },
        { id: 'key', name: '消失的楼梯', zones: ['basement', 'garden'], contact: 'lin',
          finding: '把副卡编号对上测绘图，二楼套房下方露出一截没有入口的楼梯。',
          reply: '我画过那段楼梯。它通往旧值班室，我一直以为只有我发现了。',
          ending: '你把旧楼梯标回公用平面图，夜里的脚步声终于有了解释。' },
        { id: 'notes', name: '两份采访', zones: ['rooftop', 'balcony'], contact: 'xu',
          finding: '速记本里的提问顺序与访谈录完全相反。有人把回答抄在了问题之前。',
          reply: '那张纸不是采访原稿。我会重听录音，把错引的话一条条更正。',
          ending: '你贴出匿名勘误，几句被断章取义的回答恢复了原意。' },
        { id: 'score', name: '夜曲的尾款', zones: ['pool', 'kitchen'], contact: 'jiang',
          finding: '琴谱上的催款金额与酒单中多出的一笔恰好相同，两处都写着“返场”。',
          reply: '原来那笔演出费记在酒单里。明天我会带着谱子去对账。谢谢你。',
          ending: '你把演出费和酒水账分开列明，关于那笔钱的闲话终于停了。' },
        { id: 'tab', name: '第二种笔迹', zones: ['bar', 'gym'], contact: 'gu',
          finding: '签单的日期，正是值班表上被划掉的那一晚。有人冒用了顾言的名字，而陆昭替她压下了记录。',
          reply: '所以她早就知道那不是我签的……我欠她一句谢谢，也欠你一句。',
          ending: '你把那张签单作废。关于顾言酒后失言的传闻，再没有人提起。' },
        { id: 'duet', name: '周四的听众', zones: ['music', 'gaming'], contact: 'jiang',
          finding: '点播单上的网名，和主机里的语音是同一个人。每个周四，沈微都在听江晚弹琴。',
          reply: '原来一直是她。先别告诉她我知道了，好吗？我想把那一首，好好弹完。',
          ending: '你把点播单放回琴凳，只抹去了网名。周四的曲子照常响起。' }
      ];
      function hasClue(zone) {
        return state.discoveredClues.includes(ROOM_CLUES[zone].id);
      }
      function resolveCase(entry, privateReply) {
        if (busy() || state.caseResults?.[entry.id] || !entry.zones.every(hasClue)) return;
        const contact = getChar(entry.contact);
        if (privateReply && !contact) return;
        if (PHASE_LIMIT - state.minutes < 10) {
          showToast('核对需要 10 分钟，线索会保留到下一时段', 'warn');
          return;
        }
        checkpoint('调查结案');
        if (!advanceMinutes(10)) return;
        (state.caseResults ||= {})[entry.id] = privateReply ? 'private' : 'public';
        if (privateReply) {
          contact.trust = clamp100(contact.trust + 12);
          addMemory(contact.id, '你把「' + entry.name + '」的发现先告诉了她。');
          pushIncomingDm(contact.id, entry.reply);
          checkEvolution(contact);
        } else {
          bumpRumor(-15);
          state.characters.forEach(c => { c.alert = clamp100(c.alert - 4); });
        }
        const result = privateReply ? '私下告知' + contact.name + '，她发来了回信。' : entry.ending;
        addLog('【调查结案 · ' + entry.name + '】' + result, 'info');
        evaluateBadges();
        playTone('ok'); showToast(result, 'info');
        saveState(); renderUI();
      }

      function renderCases() {
        const ready = CASES.filter(entry => !state.caseResults?.[entry.id] && entry.zones.every(hasClue)).length;
        document.querySelector('[data-tab="archive"]').classList.toggle('new', ready > 0);
        if (state.activeTab !== 'archive') return;
        const list = document.getElementById('caseList');
        list.replaceChildren();
        let solved = 0;
        for (const entry of CASES) {
          const result = state.caseResults?.[entry.id];
          const missing = entry.zones.filter(z => !hasClue(z));
          const contact = getChar(entry.contact);
          const card = list.appendChild(document.createElement('section'));
          card.className = 'caseCard';
          card.dataset.case = entry.id;
          card.appendChild(document.createElement('small')).textContent = result ? '已结案' : missing.length ? (2 - missing.length) + ' / 2' : '可核对';
          card.appendChild(document.createElement('h3')).textContent = entry.name;
          const line = text => { card.appendChild(document.createElement('p')).textContent = text; };
          function choice(label, handler) {
            const btn = card.appendChild(document.createElement('button'));
            btn.type = 'button';
            btn.textContent = label;
            btn.onclick = handler;
            return btn;
          }
          line(entry.zones.map(z => hasClue(z) ? '✓ ' + ROOM_CLUES[z].title : ROOMS[z].name + ' · 待查').join(' ＋ '));
          if (missing.length) {
            for (const zone of missing) {
              const here = state.player.zone === zone;
              choice(here ? '就地搜查 · 15 分钟' : '前往' + ROOMS[zone].name + ' · 5 分钟', () => {
                if (busy()) return;
                if (here) searchCurrentRoom();
                else {
                  state.activeTab = 'scene';
                  tabOffsets.set('scene', 0);
                  movePlayerTo(zone);
                  if (state.player.zone !== zone) state.activeTab = 'archive';
                }
              });
            }
            continue;
          }
          line(entry.finding);
          if (result) {
            solved++;
            line(result === 'private' ? '已私下告知' + contact.name + ' · 回信见私信' : entry.ending);
            continue;
          }
          const label = contact ? '私下告知' + contact.name + ' · 信任 +12' : '等待钢琴师到访后可私下告知';
          choice(label, () => resolveCase(entry, true)).disabled = !contact;
          choice('匿名澄清 · 风声 −15，全员警觉 −4', () => resolveCase(entry, false));
        }
        document.getElementById('caseHeading').textContent = '串联调查 · 已结案 ' + solved + ' / ' + CASES.length;
      }

      const CONFIDENCES = {
        lin: '我小时候喜欢在图纸上给自己画一扇窗。现在画的每个房间都有窗，只有我自己的没有。',
        shen: '我把展览名单改了七遍，还是没敢把自己的名字写上去。',
        gu: '每次有人说“你算一下”，我都以为他们终于要问我那笔钱了。',
        xu: '我采访过上百个人。你是今晚第一个问我，录音关了以后我还想说什么的人。',
        jiang: '曲子停下来的时候，我总怕大家就要走了。你能陪我听一会儿雨吗？',
        su: '我记得每一瓶酒开过的日子。可上回和家里人吃饭是哪天，我竟想不起来了。',
        wen: '今天我想把本子合上。能不能让我做一回说话的人？',
        lu: '每晚巡完最后一扇门，我都在门外站一会儿。只有那几分钟不用替谁守着什么。'
      };

      const QUEST_REWARDS = {
        clue: { trust: 6, dep: 0, alert: -6, rumor: -12, text: '线索对上了，风声也低了些' },
        coffee: { trust: 10, dep: 4, alert: -8, rumor: -6, text: '她喝到了还热着的咖啡' },
        visit: { trust: 12, dep: 2, alert: -10, rumor: -6, text: '她把话说完，松了一口气' },
        lock: { trust: 8, dep: 6, alert: -8, rumor: -6, text: '门锁上以后，她安心了些' }
      };

      function applyQuestGains(c, reward) {
        gainTrust(c, reward.trust);
        gainDep(c, reward.dep);
        c.alert = Math.max(0, c.alert + reward.alert);
      }

      // 预览沿用结算逻辑，复制涨幅计数，避免查看列表消耗本时段额度。
      function questRewardText(q) {
        const c = getChar(q.charId), reward = QUEST_REWARDS[q.kind];
        const preview = { ...c, gained: { ...c.gained } };
        applyQuestGains(preview, reward);
        const changes = [
          ['信任', preview.trust - c.trust], ['依赖', preview.dependency - c.dependency],
          ['警觉', preview.alert - c.alert], ['风声', -Math.min(state.rumor || 0, -reward.rumor)]
        ];
        return changes.filter(([, n]) => n).map(([name, n]) =>
          name + (state.immersive ? (n > 0 ? '↑' : '↓') : (n > 0 ? '+' : '') + n)
        ).join(' · ') || '计入完成次数';
      }

      function questNeed(c) {
        return (100 - c.trust) * 0.5 + c.alert * 0.4 + (c.craving ? 30 : 0) + openDebts(c.id).length * 15 + (c.neglect || 0) * 10;
      }
      function questOptions() {
        const pool = state.characters.filter(c => !c.restrained);
        if (!pool.length) return [];
        const ranked = pool.slice().sort((a, b) => questNeed(b) - questNeed(a) || a.id.localeCompare(b.id));
        const offers = [];
        function offer(kind, label, zone) {
          const c = ranked[offers.length % ranked.length];
          offers.push({ kind, label, zone, charId: c.id, done: false });
        }
        const zone = Object.keys(ROOM_CLUES).find(z => !hasClue(z));
        if (zone) offer('clue', '调查' + ROOMS[zone].name + '的证物', zone);
        offer('coffee', '送一杯现磨咖啡', 'kitchen');
        offer('visit', '当面听听她的心事');
        offer('lock', '反锁一次房门', 'study');
        return offers;
      }

      function questZone(q) {
        if (q.kind === 'visit' || (q.kind === 'coffee' && state.items.coffee)) return getChar(q.charId).zone;
        if (q.kind === 'lock') {
          if (ROOMS[state.player.zone].lockable) return state.player.zone;
          if (state.lockedRooms[q.zone || 'study']) {
            const free = Object.values(ROOMS).find(r => r.lockable && !r.isPersonal && !state.lockedRooms[r.id]);
            if (free) return free.id;
          }
          return q.zone || 'study';
        }
        return q.zone;
      }

      function questEstimate(q) {
        const zone = questZone(q);
        let minutes = state.player.zone === zone ? 0 : 5;
        if (q.kind === 'coffee' && !state.items.coffee) {
          const c = getChar(q.charId);
          minutes += 5;
          if (!c.following && c.zone !== zone) minutes += 5;
        }
        if (q.kind === 'lock' && state.lockedRooms[zone]) minutes += 5;
        minutes += q.kind === 'clue' ? 15 : q.kind === 'visit' ? 10 : 5;
        const left = Math.max(0, PHASE_LIMIT - state.minutes);
        return '约 ' + minutes + ' 分钟' + (minutes > left ? ' · 仅剩 ' + left + ' 分钟' : '');
      }

      // 首页的两个折叠入口，同时只展开一个
      let homeFold = null;
      function toggleFold(which) { homeFold = homeFold === which ? null : which; renderFold(); }
      function renderFold() {
        const q = state.quest, rooms = document.getElementById('btnFoldRooms'), quest = document.getElementById('btnFoldQuest');
        if (q && homeFold === 'quest') homeFold = null;
        const inside = state.characters.filter(c => ROOMS[c.zone].isPersonal).length, here = ROOMS[state.player.zone];
        rooms.innerHTML = '私人房间' + (here.isPersonal ? '<i>' + here.name + '</i>' : inside ? '<i>' + inside + ' 人</i>' : '');
        rooms.setAttribute('aria-expanded', String(homeFold === 'rooms'));
        quest.textContent = !q ? '本时段委托' : q.done ? '委托已完成' : '委托进行中';
        quest.disabled = !!q; quest.setAttribute('aria-expanded', String(homeFold === 'quest'));
        document.getElementById('privateRoomPills').classList.toggle('hidden', homeFold !== 'rooms');
        document.getElementById('questOffers').classList.toggle('hidden', homeFold !== 'quest');
      }

      function renderQuest() {
        const q = state.quest;
        const options = document.getElementById('questOptions');
        document.getElementById('questActive').classList.toggle('hidden', !q || q.done);
        renderFold();
        if (!q) {
          options.replaceChildren();
          for (const task of questOptions()) {
            const button = options.appendChild(document.createElement('button'));
            button.type = 'button';
            button.dataset.quest = task.kind;
            button.className = 'opt';
            const title = button.appendChild(document.createElement('span'));
            title.textContent = task.label;
            title.appendChild(document.createElement('small')).textContent = getChar(task.charId).name + ' · ' + questEstimate(task);
            title.appendChild(document.createElement('small')).textContent = questRewardText(task);
            button.appendChild(document.createElement('em')).textContent = '接下';
            button.onclick = () => {
              if (state.quest || busy() || outOfTime()) return;
              state.quest = task;
              addLog('【接下委托】' + getChar(task.charId).name + ' · ' + task.label, 'info');
              saveState(); renderUI();
            };
          }
          if (!options.children.length) options.textContent = '暂无可接委托';
          return;
        }
        const c = getChar(q.charId);
        const action = document.getElementById('btnQuestCheck');
        const text = document.getElementById('questText');
        document.getElementById('questTitle').textContent = c.name + '的委托';
        const zone = questZone(q);
        const here = zone === state.player.zone;
        const deliver = q.kind === 'coffee' && state.items.coffee > 0;
        const hint = q.kind === 'visit' ? '听' + c.name + '讲讲她的心事' :
          deliver ? '咖啡已备好，面对面递给' + c.name :
          q.kind === 'coffee' ? '在餐厨点「现磨咖啡」' :
          q.kind === 'lock' ? '找一间能反锁的屋子，把门锁上' : '调查' + ROOMS[zone].name + '证物';
        text.textContent = q.done ? (q.kind === 'visit' ? '“' + CONFIDENCES[c.id] + '”' : q.label + ' · 下个时段可再接取') : hint + ' · ' + questEstimate(q);
        const local = {
          lock: state.lockedRooms[zone] ? '先解锁 · 5 分钟' : '反锁房门 · 5 分钟',
          clue: '搜查证物 · 15 分钟',
          visit: '坐下来听她说 · 10 分钟',
          coffee: deliver ? '递上咖啡 · 5 分钟' : '现磨咖啡 · 5 分钟'
        };
        action.classList.toggle('hidden', q.done || (here && !local[q.kind]));
        action.textContent = here ? local[q.kind] || '' : '前往' + ROOMS[zone].name + ' · 5 分钟';
      }

      function checkQuest(kind, targetId) {
        const q = state.quest;
        if (!q || q.done || q.kind !== kind) return;
        if (kind === 'clue' && targetId !== q.zone) return;
        if (kind === 'lock' && !ROOMS[state.player.zone].lockable) return;
        if (kind === 'coffee' && targetId !== q.charId) return;
        if (kind === 'visit' && targetId !== q.charId) return;
        if (kind === 'visit') addLog('【倾听】' + getChar(targetId).name + '：“' + CONFIDENCES[targetId] + '”', 'info');
        q.done = true;
        state.questsDone = (state.questsDone || 0) + 1;
        const c = getChar(q.charId);
        const reward = QUEST_REWARDS[kind];
        const result = questRewardText(q);
        if (c) {
          applyQuestGains(c, reward);
          addMemory(c.id, '替她完成了「' + q.label + '」');
          pushIncomingDm(c.id, '谢谢你记得这件事。今晚有你在，我安心多了。');
        }
        bumpRumor(reward.rumor);
        addLog('【委托完成】完成了「' + q.label + '」：' + reward.text + '。' + result, 'info');
        showToast('委托完成 · ' + result, 'info');
        evaluateBadges();
      }
      function pairKey(a, b) { return [a, b].sort().join('+'); }
      function pairScore(a, b) { const k = pairKey(a, b); return (PAIR_BIAS[k] || 0) + ((state.pairShift && state.pairShift[k]) || 0); }
      function shiftPair(a, b, delta) {
        if (!a || !b || a === b) return;
        state.pairShift = state.pairShift || {};
        const k = pairKey(a, b);
        state.pairShift[k] = Math.max(-40, Math.min(40, (state.pairShift[k] || 0) + delta));
      }
      function checkJealousy(withIds, deep) {
        if (deep) raiseEnvy(withIds[0]);
        const key = phaseIndex();
        const jealous = state.characters.filter(c => !withIds.includes(c.id) && (c.craving || c.dependency >= 65 || (state.envy && state.envy.id === c.id && state.envy.at === key)) && c.jealousKey !== key)
          .sort((x, y) => (state.envy ? (y.id === state.envy.id) - (x.id === state.envy.id) : 0));
        jealous.slice(0, 1).forEach(c => {
          c.jealousKey = key;
          c.alert = clamp100(c.alert + 5);
          c.trust = clamp100(c.trust - 3);
          withIds.forEach(oid => shiftPair(c.id, oid, -6));
          const otherName = withIds.map(id => getChar(id).name).join('和');
          const lines = {
            lin: '你刚才去找' + otherName + '了吗？……没事，我只是在等你说一声。',
            shen: '我一直在看手机，原来你在' + otherName + '那边。是我多想了。',
            gu: '挺忙啊，还有空陪' + otherName + '。下次别让我白等。',
            xu: '消息没回，人倒是在陪' + otherName + '。记下了。',
            jiang: '我弹完了一整首，你还是没来……原来' + otherName + '更需要你。',
            su: '酒都醒过头了，你倒好，陪' + otherName + '去了。罚你下回补上。',
            wen: '我知道自己在介意。你和' + otherName + '待得太久了。',
            lu: '走廊我都替你盯着，你倒是去找' + otherName + '了。……下次先说一声。'
          };
          pushIncomingDm(c.id, lines[c.id] || '你刚才是去陪' + otherName + '了吧？');
          addLog('【醋意】' + c.name + '察觉你刚才陪了' + otherName + '，心里有些介意。', 'warn');
        });
      }
      function getMod() { return NIGHT_MODIFIERS.find(m => m.id === state.modifierId) || NIGHT_MODIFIERS[0]; }
      function getChar(id) { return state.characters.find(c => c.id === id); }
      function getPlayerLeverages(charId) { return state.records.filter(r => r.type === 'leverage' && r.holderId === 'player' && r.targetId === charId && !r.resolved); }

      // 所有推进游戏时间的地方都经过这里：时钟前进，同时累积人物的走动额度
      function addClock(delta) {
        state.minutes = Math.min(PHASE_LIMIT, state.minutes + delta);
        state.patrolDebt = Math.min(PATROL_DEBT_MAX, (state.patrolDebt || 0) + delta * PATROL_PER_MINUTE);
      }
      function advanceMinutes(delta) {
        if (outOfTime()) return false;
        addClock(delta);
        if (state.minutes >= PHASE_LIMIT) showToast('已至 ' + formatClock(PHASE_LIMIT) + '，本时段行动时间用尽', 'warn');
        return true;
      }

      // 时段用尽后，所有耗时行动都不可用，只能结算进入下一时段
      function outOfTime() {
        if (state.minutes < PHASE_LIMIT) return false;
        showToast('已至 ' + formatClock(PHASE_LIMIT) + '，请' + (state.phase === 'night' ? '结束今晚' : '等到入夜') + '', 'warn');
        playTone('warn');
        return true;
      }
      // ===== AMBIENT RAIN AUDIO + UI TONES =====
      function initAmbientRain() {
        try {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return;
          if (!audioCtx) audioCtx = new AC();
          if (audioCtx.state === 'suspended') audioCtx.resume();
          if (!rainGainNode) {
            const bufSize = audioCtx.sampleRate * 2;
            const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < bufSize; i++) data[i] = Math.random() * 2 - 1;
            const noise = audioCtx.createBufferSource();
            noise.buffer = buf;
            noise.loop = true;

            rainFilterNode = audioCtx.createBiquadFilter();
            rainFilterNode.type = 'lowpass';
            rainFilterNode.frequency.value = ROOMS[state.player.zone].rainCutoff;

            rainGainNode = audioCtx.createGain();
            rainGainNode.gain.value = state.soundEnabled ? ROOMS[state.player.zone].rainVol : 0;

            noise.connect(rainFilterNode);
            rainFilterNode.connect(rainGainNode);
            rainGainNode.connect(audioCtx.destination);
            noise.start();
          }
          updateRainAcoustics();
        } catch (e) {}
      }

      function updateRainAcoustics() {
        if (!audioCtx || !rainGainNode || !rainFilterNode) return;
        const r = ROOMS[state.player.zone];
        const now = audioCtx.currentTime;
        const stormMult = state.modifierId === 'storm' ? 1.6 : 1.0;
        rainFilterNode.frequency.setTargetAtTime(r.rainCutoff, now, 0.25);
        rainGainNode.gain.setTargetAtTime(state.soundEnabled && !document.hidden && !disguised() ? r.rainVol * stormMult : 0, now, disguised() || document.hidden ? 0.02 : 0.25);
      }

      function playTone(type) {
        if (!state.soundEnabled || disguised()) return;
        try {
          initAmbientRain();
          if (!audioCtx) return;
          const osc = audioCtx.createOscillator();
          const gain = audioCtx.createGain();
          osc.connect(gain); gain.connect(audioCtx.destination);
          const now = audioCtx.currentTime;
          if (type === 'beat' || type === 'step') {
            osc.type = 'sine'; osc.frequency.setValueAtTime(type === 'beat' ? 62 : 96, now); osc.frequency.exponentialRampToValueAtTime(38, now + 0.16);
            gain.gain.setValueAtTime(0.22, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
            osc.start(now); osc.stop(now + 0.21);
          } else if (type === 'danger') {
            osc.type = 'sawtooth'; osc.frequency.setValueAtTime(195, now); osc.frequency.exponentialRampToValueAtTime(115, now + 0.22);
            gain.gain.setValueAtTime(0.065, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
            osc.start(now); osc.stop(now + 0.26);
          } else if (type === 'warn') {
            osc.type = 'triangle'; osc.frequency.setValueAtTime(460, now); osc.frequency.setValueAtTime(360, now + 0.08);
            gain.gain.setValueAtTime(0.045, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.17);
            osc.start(now); osc.stop(now + 0.18);
          } else {
            osc.type = 'sine'; osc.frequency.setValueAtTime(340, now); osc.frequency.exponentialRampToValueAtTime(480, now + 0.08);
            gain.gain.setValueAtTime(0.038, now); gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);
            osc.start(now); osc.stop(now + 0.12);
          }
        } catch (e) {}
      }

      function vibrate(p) { try { if (!disguised() && navigator.vibrate) navigator.vibrate(p); } catch (e) {} }
      function spawnRipple(nx, ny, color) { if (ripples.length < 12) ripples.push({ nx, ny, r: 4, alpha: 0.85, color: color || '#ffffff' }); }

      function showToast(msg, level) {
        if (disguised()) return;
        const box = document.getElementById('toastContainer');
        const el = document.createElement('div');
        el.className = 'toast ' + (level || 'info');
        el.textContent = msg;
        box.appendChild(el);
        if (level === 'danger') {
          document.getElementById('appShell').classList.add('shake');
          setTimeout(() => document.getElementById('appShell').classList.remove('shake'), 480);
        }
        setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 250); }, 2900);
      }

      function addLog(text, level) {
        const ts = dayLabel() + ' ' + formatClock(state.minutes);
        state.logs.unshift({ id: 'l_' + Date.now() + Math.random().toString(36).slice(2, 5), timeLabel: ts, text, level: level || 'normal' });
        if (state.logs.length > 90) state.logs.pop();
      }

      function addRecord(type, holderId, targetId, summary, condId) {
        state.records.unshift({
          id: 'r_' + Date.now() + Math.random().toString(36).slice(2, 5),
          night: state.night, phase: state.phase, type, holderId, targetId, zone: state.player.zone, summary, condId: condId || null, resolved: false
        });
      }

      function pushIncomingDm(charId, text) {
        const th = state.dmThreads[charId];
        if (!th) return;
        th.msgs.push({ from: 'them', time: formatClock(state.minutes), text });
        if (th.msgs.length > 80) th.msgs.splice(0, th.msgs.length - 80);
        if (state.activeTab !== 'messages' || state.activeDmId !== charId) th.unread += 1;
        th.replied = false;
      }

      function computeExposure(zoneId, selectedId) {
        const r = ROOMS[zoneId];
        const mod = getMod();
        let risk = r.baseExposure[state.phase] + mod.expDelta + difficultyRules().risk;
        if (zoneId === 'rooftop' && state.discoveredClues.includes('clue_rooftop')) risk -= 15;
        if (zoneId === 'rooftop' && state.perks && state.perks.rooftopScouted) risk -= 10;
        if (zoneId === 'study' && state.perks && state.perks.studyDimmed) risk -= 12;
        if (state.perks && state.perks['dim_' + zoneId]) risk -= 12;
        if (zoneId === 'pool' && state.perks && state.perks.poolDimmed) risk -= 14;
        if (zoneId === 'balcony' && state.perks && state.perks.curtainDrawn) risk -= 12;
        if (state.rules && state.rules.xu) risk -= 10;
        if (state.rules && state.rules.jiang && (zoneId === 'living' || zoneId === 'study')) risk -= 12;
        if (state.lockedRooms[zoneId]) risk -= (zoneId === 'basement' && state.discoveredClues.includes('clue_basement')) ? 26 : 18;
        const others = state.characters.filter(c => c.zone === zoneId && c.id !== selectedId && !inTalk(c.id));
        if (others.length > 0) risk += 28;
        if (state.negotiation && zoneId === state.player.zone) risk += Math.round(state.negotiation.noise * 0.35);
        risk += Math.round((state.rumor || 0) * 0.15);
        return Math.max(4, Math.min(98, risk));
      }

      function checkEvolution(char) {
        if (char.evolvedTrait) { markAlbum('traits', char.id + ':' + char.evolvedTrait); return; }
        if (char.traitKey === 'inexperienced' && char.dependency >= 60) {
          char.evolvedTrait = '情感依赖';
          addLog('【倾向演变】沈微由「无经验」演变为「情感依赖」。', 'warn');
        } else if (char.traitKey === 'inexperienced' && char.alert >= 80) {
          char.evolvedTrait = '高度戒备';
          addLog('【倾向演变】沈微由「无经验」演变为「高度戒备」。', 'warn');
        } else if (char.traitKey === 'submissive' && char.dependency >= 72) {
          char.evolvedTrait = '深度顺从';
          addLog('【倾向演变】林澈演变为「深度顺从」。', 'warn');
        } else if (char.traitKey === 'risk_averse' && char.trust >= 70) {
          char.evolvedTrait = '有限同盟';
          addLog('【倾向演变】许诺演变为「有限同盟」，开始向你敞开情报。', 'info');
        } else {
          const to = { leveraged: char.trust >= 68 && !getPlayerLeverages(char.id).length && '平等盟友',
            devoted: (char.dependency >= 72 && '情感依赖') || (char.trust >= 75 && '学会拒绝'),
            hedonist: char.dependency >= 58 && '动了真心',
            observer: char.trust >= 72 && '坦诚相待',
            dominant: ((char.obey || 0) >= 50 || char.trust >= 75) && '放下戒备' }[char.traitKey];
          if (to) { char.evolvedTrait = to; addLog('【倾向演变】' + char.name + '由「' + char.trait + '」演变为「' + to + '」。', 'warn'); }
        }
        if (char.evolvedTrait) { markAlbum('traits', char.id + ':' + char.evolvedTrait); addMemory(char.id, '与你的关系演变为「' + char.evolvedTrait + '」'); }
      }

      function triggerManualBlackout() {
        if (state.modifierId === 'blackout') {
          showToast('老宅已处于局部停电状态', 'info'); return;
        }
        if (!advanceMinutes(10)) return;
        state.modifierId = 'blackout';
        bumpRumor(-12);
        state.characters.forEach(c => c.alert = Math.min(100, c.alert + 10));
        addLog('【环境操控】你在地下室拉下了老式配电闸！全宅陷入昏暗，暴露风险骤降 22%，但全员警觉上升。', 'warn');
        pushIncomingDm('xu', '刚刚跳闸了？你在地下室动了配电箱吧。别玩太火。');
        playTone('warn'); vibrate(40);
        showToast('已拉闸制造停电！全宅暴露风险 -22%', 'warn');
        saveState(); renderUI();
      }

      // 房间里的消遣：和在场的人一起做，每个时段一次；一个人也能做，只是安静些
      const TOGETHER = {
        play_piano: { cost: 15, trust: 4, dep: 2, alert: -6, alone: '你独自弹完一支慢曲，楼里的闲话也跟着低了下去。', with: n => '你弹了一支慢曲。' + n + '靠着琴，等最后一个音落尽才抬头。' },
        play_duel:  { cost: 20, trust: 5, dep: 2, alert: -4, alone: '你一个人打完了那局没人收场的比赛。', with: n => '你和' + n + '挤在同一块屏幕前。输的那一刻，她先笑了。' },
        work_out:   { cost: 20, trust: 4, dep: 3, alert: -5, alone: '你独自练完一组，镜子里只剩起伏的呼吸。', with: n => '你替' + n + '扶住最后一下。她松开手，呼吸还没平，先看了你一眼。' }
      };
      function doTogether(action) {
        if (busy()) return;
        const d = TOGETHER[action];
        state.togetherKey = state.togetherKey || {};
        if (state.togetherKey[action] === phaseIndex()) { showToast('这个时段已经玩过了', 'info'); return; }
        if (!advanceMinutes(d.cost)) return;
        state.togetherKey[action] = phaseIndex();
        const here = state.characters.filter(c => c.zone === state.player.zone && !c.restrained);
        const lines = [];
        let anyDislike = false;
        here.forEach(c => {
          const liked = (d.likes || []).includes(c.id), disliked = (d.dislikes || []).includes(c.id);
          if (liked) {
            gainTrust(c, d.trust + 2); gainDep(c, d.dep + 1); c.alert = clamp100(c.alert + d.alert - 2);
            addMemory(c.id, '和你一起做过「' + findActivityLabel(action) + '」');
          } else if (disliked) {
            anyDislike = true;
            c.trust = clamp100(c.trust - 2); c.alert = clamp100(c.alert + 4);
          } else {
            gainTrust(c, d.trust); gainDep(c, d.dep); c.alert = clamp100(c.alert + d.alert);
          }
          checkEvolution(c);
          lines.push(liked ? d.liked(c.name) : disliked ? d.disliked(c.name) : d.with(c.name));
        });
        if (!here.length) bumpRumor(-3);
        const line = here.length ? lines.join(' ') : d.alone;
        addLog('【' + ROOMS[state.player.zone].name + '】' + line, anyDislike ? 'warn' : 'info');
        playTone(anyDislike ? 'warn' : 'ok'); showToast(line, anyDislike ? 'warn' : 'info'); saveState(); renderUI();
      }
      // 房间里的物件：拿道具、一次性布置、开关两用的布置。文字与数值保持原样
      const HOTSPOT_TAKE = {
        pour_wine: ['wine', 2, '手里已经端着两杯红酒了', room => '【细节互动 · ' + room + '】你斟了一杯红酒，面对面博弈时可递给对方缓和气氛。', '获得随身道具：红酒（互动时可递酒缓和）'],
        take_record: ['sheetmusic', 1, '手里已经带着一张旧唱片了', room => '【细节互动 · ' + room + '】你挑了一张慢板唱片，谈话时可用来缓和氛围。', '获得随身道具：旧唱片（互动时可播放）'],
        take_noisebox: ['noisebox', 1, '手里已经带着一台白噪音器了', () => '【细节互动 · 书房】你收起了桌角那台旧收音机，谈话时可打开它制造白噪音掩盖声响。', '获得随身道具：白噪音器（互动时降声响）'],
        pick_flower: ['flower', 2, '手里已经有一束绣球了', () => '【细节互动 · 花园】你在廊下剪了一枝浅蓝绣球，谈话时可送给对方缓和气氛。', '获得随身道具：绣球花束'],
        brew_coffee: ['coffee', 2, '手里已经端着两杯热咖啡了', () => '【细节互动 · 餐厨】你现磨了一杯手冲热咖啡，面对面互动时可递给对方。', '获得随身道具：热咖啡']
      };
      const HOTSPOT_PERK = {
        hidden_door: ['hiddenDoorReady', 10, '暗门已虚掩，今晚地下室可规避一次目击', '【地下室 · 壁后暗门】你依图纸扣开了壁后暗门，今晚地下室若被撞见可躲避一次目击。', '暗门已备好：地下室可规避一次目击'],
        soundproof: ['basementSoundproof', 5, '地下室石壁隔音垫已检查妥当', '【细节互动 · 地下室】你扣紧了门框边缘的毛毡隔音垫，地下室互动声响增幅减半。', '地下室隔音已加固（互动声响减半）'],
        scout_rooftop: ['rooftopScouted', 5, '已记住对楼盲区角度（天台暴露 -10%）', '【细节互动 · 天台】你观察了对楼亮灯窗口，锁定了水箱左侧的视线死角（天台暴露 -10%）。', '已锁定对楼盲区（天台暴露 -10%）']
      };
      const HOTSPOT_TOGGLE = {
        dim_study: ['studyDimmed', '【细节互动 · 书房】你将黄铜台灯', '旋暗至最低档，书房暴露风险 -12%。', '重新调亮。', '书房灯光已调暗（暴露 -12%）', '书房灯光已恢复'],
        dim_pool: ['poolDimmed', '【细节互动 · 泳池】你将池畔暖灯', '调暗至水下微光档，泳池暴露风险 -14%。', '恢复明亮。', '池灯已调暗（暴露 -14%）', '池灯已恢复'],
        draw_curtain: ['curtainDrawn', '【细节互动 · 露台】你将二楼白色纱帘', '拉合遮挡视线，露台暴露风险 -12%。', '重新拉开通风。', '纱帘已拉合（暴露 -12%）', '纱帘已拉开']
      };
      function handleHotspotSpecial(action) {
        const take = HOTSPOT_TAKE[action], perk = HOTSPOT_PERK[action], flip = HOTSPOT_TOGGLE[action];
        if (take) {
          const [item, cap, full, log, toast] = take, have = state.items[item] || 0;
          if (have >= cap) { showToast(full, 'info'); return; }
          if (!advanceMinutes(5)) return;
          state.items[item] = have + 1;
          addLog(log(ROOMS[state.player.zone].name), 'info');
          playTone('ok'); showToast(toast, 'info');
          saveState(); renderUI();
        } else if (perk) {
          const [key, minutes, done, log, toast] = perk;
          if (state.perks[key]) { showToast(done, 'info'); return; }
          if (!advanceMinutes(minutes)) return;
          state.perks[key] = true;
          addLog(log, 'info');
          playTone('ok'); showToast(toast, 'info');
          saveState(); renderUI();
        } else if (flip) {
          const [key, head, onLog, offLog, onToast, offToast] = flip, on = state.perks[key] = !state.perks[key];
          addLog(head + (on ? onLog : offLog), 'info');
          playTone('ok'); showToast(on ? onToast : offToast, 'info');
          saveState(); renderUI();
        } else if (action === 'peek_hall') {
          const locs = state.characters.map(c => c.name + '→' + ROOMS[c.zone].name).join(' · ');
          state.exactLocPhase = phaseIndex();
          state.characters.forEach(c => spawnRipple(c.nx, c.ny, CHAR_COLORS[c.id]));
          addLog('【雨窗倒影】透过高窗反光确认了全宅动向：' + locs + '。', 'info');
          playTone('ok'); showToast('倒影洞察：' + locs, 'info');
          saveState(); renderUI();
        } else if (action === 'dim_bar' || action === 'dim_gaming') {
          const on = state.perks[action] = !state.perks[action], name = ROOMS[state.player.zone].name;
          addLog('【细节互动 · ' + name + '】你把灯' + (on ? '调暗了一档，' + name + '暴露风险 -12%。' : '重新调亮。'), 'info');
          playTone('ok'); showToast(name + (on ? '灯光已调暗（暴露 -12%）' : '灯光已恢复'), 'info');
          saveState(); renderUI();
        } else if (action === 'duty_room') {
          openDutyRoom();
        } else if (TOGETHER[action]) {
          doTogether(action);
        } else if (action === 'rest_nap') {
          if (!advanceMinutes(30)) return;
          bumpRumor(-6);
          settleAlert();
          addLog('【主卧小憩】你在你的主卧休息了 30 分钟，宅内风声稍有平息。', 'info');
          playTone('ok'); showToast('小憩 30 分钟，风声 -6', 'info');
          saveState(); renderUI();
        } else if (action === 'explore_private') {
          const z = state.player.zone, sec = PRIVATE_SECRETS[z];
          if (!sec) return;
          state.exploredRooms = state.exploredRooms || [];
          if (state.exploredRooms.includes(z)) { showToast('这里已经翻看过了', 'info'); return; }
          if (!advanceMinutes(15)) return;
          state.exploredRooms.push(z);
          addRecord('leverage', 'player', sec.target, sec.summary);
          const owner = getChar(sec.target);
          if (owner && (owner.zone === z || owner.trust < 55)) {
            owner.alert = clamp100(owner.alert + 10);
            bumpRumor(6, '翻找私室');
          }
          addLog('【私室探索 · ' + ROOMS[z].name + '】' + sec.summary, 'warn');
          playTone('ok'); showToast(sec.toast, 'info');
          evaluateBadges(); saveState(); renderUI();
        } else if (action === 'hide_secret') {
          const z = state.player.zone;
          const lev = state.records.find(r => r.type === 'leverage' && r.holderId === 'player' && !r.resolved && !r.hiddenIn);
          if (!lev) { showToast('目前没有可藏匿的未结把柄或隐私', 'info'); return; }
          if (!advanceMinutes(5)) return;
          lev.hiddenIn = z;
          state.hiddenCache = state.hiddenCache || {};
          state.hiddenCache[z] = (state.hiddenCache[z] || 0) + 1;
          bumpRumor(-8);
          addLog('【藏匿隐私 · ' + ROOMS[z].name + '】你将一份把柄秘密藏进了' + ROOMS[z].name + '，宅内风声随之回落。', 'info');
          playTone('ok'); showToast('已藏进' + ROOMS[z].name + '（风声 -8）', 'info');
          saveState(); renderUI();
        } else if (action === 'retrieve_secret') {
          const z = state.player.zone;
          const hidden = state.records.filter(r => r.type === 'leverage' && !r.resolved && r.hiddenIn === z);
          if (!hidden.length) { showToast('这里没有藏匿的隐私', 'info'); return; }
          hidden.forEach(r => { r.hiddenIn = null; });
          if (state.hiddenCache) state.hiddenCache[z] = 0;
          addLog('【取回隐私 · ' + ROOMS[z].name + '】你取回了藏在' + ROOMS[z].name + '的 ' + hidden.length + ' 份秘密。', 'info');
          playTone('ok'); showToast('已取回 ' + hidden.length + ' 份秘密', 'info');
          saveState(); renderUI();
        }
      }

      function establishRule(charId) {
        const char = getChar(charId);
        const rInfo = CHAR_RULES[charId];
        if (!char || !rInfo || state.rules[charId]) return;
        const ok = char.trust >= 60 || char.dependency >= 50 || getPlayerLeverages(charId).length > 0;
        if (!ok) {
          showToast('需信任 ≥ 60、依赖 ≥ 50 或掌握把柄才能立下长期约定', 'warn');
          playTone('warn'); return;
        }
        if (!advanceMinutes(10)) return;
        state.rules[charId] = true;
        gainDep(char, 10);
        checkEvolution(char);
        addRecord('intimacy', 'player', charId, '长期约定：与' + char.name + '立下「' + rInfo.title + '」——' + rInfo.desc);
        addLog('【长期约定】与' + char.name + '达成「' + rInfo.title + '」规则。', 'info');
        pushIncomingDm(charId, '既然我们定下了「' + rInfo.title + '」，今晚我会按你说的做。');
        playTone('ok'); showToast('已立下长期约定：' + rInfo.title, 'info');
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      function tradeLeverage(recId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId);
        if (!target || target.zone !== state.player.zone) { showToast('要当面归还，先去她在的地方', 'warn'); return; }
        if (busy() || !advanceMinutes(10)) return;
        rec.resolved = true;
        if (target) {
          gainTrust(target, 12);
          target.alert = Math.max(0, target.alert - 12);
          gainDep(target, 6);
          const debt = state.records.find(r => r.type === 'debt' && r.holderId === target.id && !r.resolved);
          if (debt) debt.resolved = true;
          bumpRumor(-4);
          checkEvolution(target);
          pushIncomingDm(target.id, '你真的愿意把这件事压下去？……好，算我欠你一个人情。');
          addLog('【私下交易】你向' + target.name + '归还了把柄筹码，换取了信任与人情。', 'info');
          showToast('已与' + target.name + '归还把柄（10 分钟，信任与依赖上升，警觉下降）', 'info');
        }
        playTone('ok'); saveState(); renderUI();
      }

      function handoverLeverage(recId, toId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId), to = getChar(toId);
        if (!to || to.id === rec.targetId) return;
        if (to.zone !== state.player.zone) { showToast('要当面转交，先去她在的地方', 'warn'); return; }
        if (busy() || !advanceMinutes(10)) return;
        rec.holderId = to.id;
        rec.summary = to.name + '从你手里接过了' + (target ? target.name : '目标') + '的把柄。';
        gainTrust(to, 10); to.alert = clamp100(to.alert - 4); checkEvolution(to);
        if (target) { shiftPair(target.id, to.id, -14); target.alert = clamp100(target.alert + 8); }
        const hintClue = Object.values(ROOM_CLUES).find(c => !state.discoveredClues.includes(c.id));
        if (hintClue) {
          pushIncomingDm(to.id, '你这份东西很有分量。作为回报，去看看' + ROOMS[Object.keys(ROOMS).find(z => ROOM_CLUES[z] === hintClue)].name + '的「' + hintClue.title + '」。');
        } else {
          everyone({ alert: -3 }, rec.targetId);
          pushIncomingDm(to.id, '我收下了。你放心，这几天我会替你留意动静。');
        }
        addLog('【把柄转交】你将' + (target ? target.name : '目标') + '的把柄转交给了' + to.name + '，两人关系生出裂痕。', 'warn');
        showToast('已将把柄转交给' + to.name, 'info');
        levHandoverId = null;
        playTone('ok'); saveState(); renderUI();
      }

      function searchCurrentRoom() {
        if (busy()) { showToast('请先结束当前谈话再调查', 'warn'); return; }
        const clue = ROOM_CLUES[state.player.zone];
        if (!clue) return;
        if (state.discoveredClues.includes(clue.id)) {
          showToast('此处证物已收入背包：' + clue.title, 'info'); return;
        }
        if (!advanceMinutes(15)) return;
        state.discoveredClues.push(clue.id);
        markAlbum('clues', clue.id);
        if (clue.id === 'clue_basement') { state.perks = state.perks || {}; state.perks.hiddenDoorUnlocked = true; }
        addRecord('leverage', 'player', clue.grantLeverageTarget, clue.leverageSummary);
        addLog('【搜查证物 · ' + ROOMS[state.player.zone].name + '】找到「' + clue.title + '」——' + clue.desc, 'info');
        if (clue.id === 'clue_study') {
          pushIncomingDm('gu', '我刚才路过书房，发现书架上的文件夹动过。是你拿的吗？');
        } else if (clue.id === 'clue_basement') {
          addLog('【暗门解锁】依测绘图标注，地下室出现可交互的「壁后暗门」。', 'info');
        }
        spawnRipple(state.player.nx, state.player.ny, '#fbbf24');
        playTone('ok');
        showToast('获得证物：' + clue.title + '（-15分钟）', 'info');
        checkQuest('clue', state.player.zone); evaluateBadges();
        saveState(); renderUI();
      }

      function getDialoguePack(char, step, zoneId) {
        const z = ROOMS[zoneId].name;
        const packs = {
          lin: [
            { expr: '眼神低垂，双手规矩垂在身侧', text: '“在' + z + '吗……如果你确认不会被打扰，我可以听你的安排。只是我们定好的条件，能算数吗？”' },
            { expr: '呼吸轻缓，没有躲开你的视线', text: '“我习惯了按别人画好的线走。只要你不突然打破约定，我不会抗拒。”' },
            { expr: '在昏暗光影中保持沉默配合', text: '林澈没有再开口，只在你每一次停顿确认时微微点头，把主导权交到你手里。' },
            { expr: '缓缓吐出一口气，神情有些恍惚', text: '“结束了吗……刚才我一直听着门外的雨声，生怕有人推门进来。”' },
            { expr: '安静整理好毛衣袖口，抬头看你', text: '“如果明晚你还在，我也可以继续配合你。只要别把我画图纸的事说出去。”' }
          ],
          shen: [
            { expr: '指尖攥紧西装下摆，频频瞥向门口', text: '“在' + z + '聊这些是不是太冒险了？我很少来这种场合……至少先答应我的条件。”' },
            { expr: '压低声音，显得局促而敏感', text: '“等一下，刚才楼梯口好像有动静……你确定顾言不会突然过来吗？”' },
            { expr: '紧绷着肩线，时刻留意你的分寸', text: '沈微显得小心翼翼，全程都在观察你是否真正遵守着事先约定的界限。' },
            { expr: '迅速退开半步，指尖仍在微颤', text: '“先停在这里吧……我得确认没有留下任何容易被看出来的痕迹。”' },
            { expr: '低头整理大衣口袋，目光闪躲', text: '“今晚的事，请务必替我保密。我不想再多一个被人拿捏的理由。”' }
          ],
          gu: [
            { expr: '镜片反着冷光，嘴角挂着克制的笑', text: '“在' + z + '试探我的底线？可以，但你手里那张牌最好真的够分量。”' },
            { expr: '声音沉稳，却暗藏反制锋芒', text: '“控制好分寸和声响。如果让许诺拍到或听到什么，我们俩都收不了场。”' },
            { expr: '始终维持着近乎冷静的自控', text: '顾言没有流露慌乱，反而在每一次交换条件时冷静地评估着你的软肋。' },
            { expr: '从容整理领口，恢复疏离姿态', text: '“契约精神我懂，但如果你刚才越了线，这笔账我会记到明晚。”' },
            { expr: '抬腕看了一眼表盘，语气平淡', text: '“今晚就到这里。至于那份保证金的事，看你接下来怎么收场。”' }
          ],
          xu: [
            { expr: '视线迅速扫过门锁与视野死角', text: '“你选在' + z + '谈，有没有算过这里的暴露风险？我从不做亏本的冒险。”' },
            { expr: '眼神锐利，声音压得极低', text: '“记住我的底线：一旦出现第三个人，一切立刻中止，我不会替任何人兜底。”' },
            { expr: '在高度警觉中保持着危险的平衡', text: '许诺全程耳听八方，在紧绷的风险张力里精准试探着你的真实目的。' },
            { expr: '第一时间查看门外与窗外动静', text: '“还好没惊动其他人。刚才那一瞬间，我差点以为顾言要上来了。”' },
            { expr: '拉紧风衣领口，若有所思地看着你', text: '“你比我想象的更有分寸。如果明晚有新线索，也许我们可以交换一下。”' }
          ],
          jiang: [
            { expr: '双手交叠，微微前倾', text: '“在' + z + '就我们两个？太好了……你想要我怎么做，直接说就好。”' },
            { expr: '指尖无意识地敲着节拍', text: '“我做得对吗？你要是不满意，一定要告诉我。”' },
            { expr: '呼吸跟着你的节奏慢下来', text: '江晚一直看着你的眼睛，像在读一张怕弹错的谱子。' },
            { expr: '急着想先照顾你', text: '“你累不累？……哦，你问我？没有人这样问过我。”' },
            { expr: '把琴谱抱在胸前，舍不得走', text: '“明天你还会来听我弹琴吧？不来也没关系，我就是问问。”' }
          ],
          su: [
            { expr: '晃着酒杯，笑得坦荡', text: '“在' + z + '？好地方。要是有人看见，就请她也喝一杯。”' },
            { expr: '放下酒杯，靠近了半步', text: '“你比酒醒得慢。别急，我喜欢慢慢来的。”' },
            { expr: '收起玩笑，眼神专注', text: '苏棠难得安静下来，只在你停顿的时候，轻轻抬一下眉。' },
            { expr: '懒懒地靠回椅背', text: '“不错，回味很长。”她停了停，“我说的是酒，也不全是。”' },
            { expr: '披上外套，回头看你', text: '“下回换你挑酒。挑错了也没事，我陪你喝完。”' }
          ],
          wen: [
            { expr: '合上笔记，静静等你先说', text: '“你选了' + z + '，也选了这个时间。这两件事里，哪一件是你真正想好的？”' },
            { expr: '目光停在你的手上', text: '“你在紧张。没关系，我也是，只是我藏得比较久。”' },
            { expr: '不再观察，只是在场', text: '温以宁把笔放远了。这一次，她没有打算记录任何东西。' },
            { expr: '缓慢地整理袖扣', text: '“刚才有一刻，我忘了自己在想什么。这很少见。”' },
            { expr: '重新戴好眼镜，神情柔和', text: '“这一页我不会写。算是我送你的。”' }
          ],
          lu: [
            { expr: '背对墙站着，视线越过你看向门', text: '“' + z + '有几个出口，你数过吗？我数过。说吧，你想要什么。”' },
            { expr: '抱着的手臂放了下来', text: '“别试着压我，没用。好好说，我会听。”' },
            { expr: '肩膀一点点松开', text: '陆昭没有让出主导，却在每一次你停下来询问时，点了点头。' },
            { expr: '先去确认了一遍门锁', text: '“没人来过。……你刚才做得还行。”' },
            { expr: '戴上手套，又摘了下来', text: '“走廊我来看。你先走，慢一点，别像做了亏心事。”' }
          ]
        };
        return (packs[char.id] || packs.lin)[step];
      }

      function handleWitness(witnessChar, targetChar, actionLabel) {
        if (state.player.zone === 'basement' && state.perks && state.perks.hiddenDoorReady) {
          state.perks.hiddenDoorReady = false;
          addLog('【暗门庇护】' + witnessChar.name + '推门而入的瞬间，你与' + targetChar.name + '退进了壁后暗门，躲过一次目击。', 'info');
          showToast('暗门庇护生效，躲过' + witnessChar.name + '的目击', 'info');
          playTone('ok');
          return;
        }
        const msg = witnessChar.name + '在' + ROOMS[state.player.zone].name + '撞见了你与' + targetChar.name + '的「' + actionLabel + '」';
        addLog('【目击】' + msg, 'danger');
        addRecord('witness', witnessChar.id, targetChar.id, msg);
        const known = state.records.some(x => x.type === 'leverage' && !x.resolved && x.holderId === witnessChar.id && x.targetId === targetChar.id);
        if (!known) addRecord('leverage', witnessChar.id, targetChar.id, witnessChar.name + '因目击掌握了' + targetChar.name + '的把柄。');
        gainAlert(witnessChar, known ? 4 : 10);
        gainAlert(targetChar, known ? 6 : 14);
        pushIncomingDm(witnessChar.id, '刚才在' + ROOMS[state.player.zone].name + '那一幕我全都看到了。我们最好找时间谈谈。');
        spawnRipple(witnessChar.nx, witnessChar.ny, '#fb7185');
        playTone('danger'); vibrate([45, 35, 65]);
        bumpRumor(14, '有人目击');
        showToast('' + witnessChar.name + '目击了现场！把柄已写入图谱', 'danger');
      }

      function movePlayerTo(zoneId, travelMinutes = 5) {
        if (busy()) { showToast('谈话还没结束，暂时不能离开', 'warn'); return; }
        if (zoneId === state.player.zone) return;
        const targetRoom = ROOMS[zoneId];
        if (!targetRoom) return;
        if (targetRoom.isPersonal && targetRoom.owner !== 'player') {
          const owner = getChar(targetRoom.owner);
          if (owner && owner.zone === zoneId && owner.trust < 50 && !willingToMeet(owner) && !(liveInvite() && state.invite.id === owner.id && state.invite.zone === zoneId)) {
            owner.alert = clamp100(owner.alert + 4);
            addLog('【敲门被拒】' + owner.name + '在「' + targetRoom.name + '」内婉拒了你。', 'warn');
            showToast(owner.name + '现在不想让人进她的房间', 'warn');
            playTone('warn'); saveState(); renderUI(); return;
          }
        }
        if (!advanceMinutes(travelMinutes)) return;
        state.player.zone = zoneId;
        const dst = roomCenter(zoneId, 0);
        state.player.tx = dst.nx; state.player.ty = dst.ny;
        spawnRipple(dst.nx, dst.ny, '#ffffff');
        const followers = [], date = liveInvite();
        // 去赴约时，随行的人会留在原处
        if (date && date.zone === zoneId) {
          const left = state.characters.filter(c => c.following && !c.restrained && c.id !== date.id);
          left.forEach(c => { c.following = false; });
          if (left.length) addLog(left.map(c => c.name).join('、') + '看出你要去见谁，没有跟上来。', 'info');
        }
        state.characters.forEach((c, idx) => {
          if (c.following && !c.restrained) {
            c.zone = zoneId;
            const cDst = roomCenter(zoneId, idx + 1);
            c.tx = cDst.nx; c.ty = cDst.ny;
            followers.push(c.name);
            if (c.trust < 55 && !(c.id === 'lin' && state.rules && state.rules.lin)) c.alert = clamp100(c.alert + 3);
          }
        });
        addLog('前往' + ROOMS[zoneId].name + (targetRoom.isPersonal && targetRoom.owner !== 'player' ? '，' + ownerName(targetRoom) + '的房间' : '') + (followers.length ? '（' + followers.join('、') + '随行）' : '') + '。', 'info');
        updateRainAcoustics();
        rollRoomChance();
        playTone('ok'); saveState(); renderUI();
        meetInvite();
        const only = state.characters.filter(c => c.following && !c.restrained);
        if (only.length === 1) walkScene(only[0].id);
      }

      // 没在谈话时，她们会来找你：越依赖你越常来，正等你回应的更急，警觉高的会避开
      function drawToPlayer(c) {
        if (busy() || c.alert > 78) return 0;
        const company = state.characters.filter(o => o.zone === state.player.zone).length;
        return Math.max(0, 0.1 + c.dependency * 0.003 + (c.craving ? 0.15 : 0) - (c.alert > 60 ? 0.05 : 0)) / (1 + company * 1.5);
      }
      const ENTER_LINES = {
        lin: ['“……我没有打扰你吧？”', '“这间屋子的门，比图纸上窄两厘米。”'],
        shen: ['“原来有人在。那我……可以坐一会儿吗？”', '“外面太安静了，我有点待不住。”'],
        gu: ['“别紧张，我只是路过。”', '“你总能挑到最值钱的位置。”'],
        xu: ['“这里没有别人？那正好。”', '“继续，当我不存在。”'],
        jiang: ['“我听见脚步声，猜是你。”', '“可以只待着，不说话吗？”'],
        su: ['“一个人多没意思，算我一个。”', '“我就知道你在这儿。”'],
        wen: ['“你看起来在等人。”', '“不用起身，我自己找地方坐。”'],
        lu: ['“例行看看。……好吧，也不全是例行。”', '“门没锁。下次记得。”']
      };
      // 走动只跟着游戏时间走：每次推进时间会累积「走动额度」，真实时间流逝不会让她们自己换房间。
      // 额度在没有弹层、没有受惊时才结算，结算后清零；每人一次结算最多走一步。
      const PATROL_PER_MINUTE = 0.35, PATROL_DEBT_MAX = 40;
      function stepNpcPatrol(dt) {
        tickScare(dt);
        if (state.patrolPaused || anyLayer() || (state.negotiation && state.negotiation.scare)) return;
        dt = state.patrolDebt || 0;
        if (dt <= 0) return;
        state.patrolDebt = 0;
        // 人多时各自走动更慢，谈话期间更慢，免得房间里总有人进出
        const speedMult = difficultyRules().patrol * getMod().patrolSpeed * Math.min(1, 4 / state.characters.length) * (busy() ? 0.35 : 1);
        const zoneIds = PUBLIC_ROOM_IDS;
        state.characters.forEach((c, idx) => {
          if (c.restrained || c.following || (c.standing === 'stay' && !c.tipZone)) return;
          if (inTalk(c.id) || excusedFromTalk(c.id) || (liveChat() && state.chat.id === c.id)) return;
          const inv = liveInvite();
          if (inv && inv.id === c.id && !inv.knock) return;
          const env = liveEnvy();
          if (env && env.id === c.id) return;
          // 门从里面反锁着，屋里的人不会自己离开
          if (c.zone === state.player.zone && state.lockedRooms[c.zone]) { c.tipZone = null; return; }
          c.patrolCd -= dt * speedMult;
          if (c.patrolCd <= 0) {
            c.patrolCd = 6.0 + Math.random() * 5.0;
            let candidates = zoneIds.filter(z => z !== c.zone);
            if (c.traitKey === 'risk_averse') candidates = candidates.filter(z => z !== 'rooftop');
            if (c.standing === 'avoid') candidates = candidates.filter(z => !state.characters.some(o => o.zone === z && o.alert >= 65));
            candidates = candidates.filter(z => !state.lockedRooms[z] || c.alert > 78);
            if (inv) candidates = candidates.filter(z => z !== inv.zone);
            const tip = c.tipZone && !(inv && inv.zone === c.tipZone) && c.tipZone !== c.zone && (!state.lockedRooms[c.tipZone] || c.tipZone === state.player.zone) ? c.tipZone : null;
            c.tipZone = null;
            if (!tip && candidates.length === 0) return;
            const haunt = HAUNTS[c.id];
            const come = candidates.includes(state.player.zone) && !state.lockedRooms[state.player.zone] && Math.random() < drawToPlayer(c);
            const nextZ = tip || (come ? state.player.zone : candidates.includes(haunt) && Math.random() < 0.28 ? haunt : candidates[Math.floor(Math.random() * candidates.length)]);
            if (state.lockedRooms[nextZ] && nextZ === state.player.zone) {
              addLog('门外传来' + c.name + '轻拧门把的声响，但房门已反锁。', 'warn');
              spawnRipple(ROOMS[nextZ].x + ROOMS[nextZ].w * 0.5, ROOMS[nextZ].y, '#fbbf24');
              playTone('warn'); showToast('' + c.name + '在门外试探，幸好已反锁', 'warn');
              renderUI(); return;
            }
            if (nextZ === state.player.zone && busy() && c.id !== 'lu' && state.rules && state.rules.lu && getChar('lu').zone !== nextZ && !getChar('lu').restrained && Math.random() < 0.5) {
              addLog('陆昭在门口拦下了' + c.name + '。', 'info'); showToast('陆昭替你拦下了' + c.name, 'info'); saveState(); return;
            }
            const left = c.zone === state.player.zone;
            c.zone = nextZ;
            if (left) { addLog(c.name + '离开了' + ROOMS[state.player.zone].name + '。', 'info'); showToast(c.name + '离开了房间', 'info'); }
            if (state.quest && !state.quest.done && state.quest.charId === c.id) renderQuest();
            if (!busy()) { renderDirectory(); renderEncounters(); }
            const p = roomCenter(nextZ, idx + 1);
            c.tx = p.nx; c.ty = p.ny;
            if (c.id === 'gu') maybeGuTip(c);
            if (nextZ === state.player.zone) {
              spawnRipple(p.nx, p.ny, CHAR_COLORS[c.id]);
              if (state.negotiation && state.negotiation.step >= 1 && state.negotiation.step <= 2) {
                witnessNegotiation(c);
              } else if (state.share && state.share.stage === 'during') {
                witnessShare(c);
              } else if (state.orders && state.orders.stage !== 'after') {
                witnessOrders(c);
              } else {
                const lines = ENTER_LINES[c.id], say = lines[Math.floor(Math.random() * lines.length) % lines.length];
                c.patrolCd = 10 + Math.random() * 6;
                addLog(c.name + '走进了' + ROOMS[nextZ].name + '：' + say, 'info');
                if (!busy()) showToast(c.name + '：' + say, 'info');
              }
              saveState(); renderUI();
            } else if (c.id === 'shen' && state.rules && state.rules.shen && Math.random() < 0.65) {
              pushIncomingDm('shen', '按约定报备一下：我刚走到' + ROOMS[nextZ].name + '，走廊暂时没人。');
              saveState(); renderUI();
            } else if (left) { saveState(); renderUI(); }
          }
        });
      }

      function applyRuleEffects() {
        if (state.rules.su) state.items.wine = 2;
        if (state.rules.wen) {
          const top = state.characters.filter(c => c.id !== 'wen').sort((a, b) => b.alert - a.alert)[0];
          top.alert = clamp100(top.alert - 8);
          pushIncomingDm('wen', '和' + top.name + '聊了一会儿。她绷得最紧，现在好些了。');
        }
      }

      // 数值越高越难再涨：60 以上减半，80 以上只剩两成
      function slower(now, n) { return Math.round(n * (now < 60 ? 1 : now < 80 ? 0.5 : 0.2)); }
      // 同一时段反复找同一个人，收获只剩三分之一
      function tired(c) { return c.talkKey === phaseIndex() && c.talks > 1 ? 1 / 3 : 1; }
      // 一个时段里，关系只能走这么远：超出上限的常规涨幅不再计入，免得一晚就到头
      const PHASE_GAIN = { trust: 16, dep: 20 };
      // 新登场的宾客前两个时段更容易升温；第 4、5 晚到来的人加成更高，补回相处时间
      function freshBoost(c) {
        const d = phaseIndex() - Number(c.metAt);
        if (!Number.isFinite(d) || d < 0 || d > 1) return 1;
        const g = GUESTS.find(x => x.id === c.id);
        if (!g) return 1;
        return g.night >= 4 ? 3 : 2;
      }
      function paced(c, k, n) {
        if (c.gainKey !== phaseIndex()) { c.gainKey = phaseIndex(); c.gained = { trust: 0, dep: 0 }; }
        const got = c.gained[k], free = Math.max(0, Math.min(n, PHASE_GAIN[k] * (recalls(c.id) ? 1.5 : 1) * freshBoost(c) - got));
        c.gained[k] = got + n;
        return free;
      }
      function gainTrust(c, n) { c.trust = clamp100(c.trust + slower(c.trust, paced(c, 'trust', n * tired(c)))); }
      function gainAlert(c, n) { c.alert = clamp100(c.alert + slower(c.alert, n)); }

      // 每过一个时段，没有债务的人会慢慢放松；信任越高，能放松到越低
      // 陆昭初始警觉最高，又最晚到；信任她以后让她能放松到和许诺差不多的程度
      const CALM = { lin: 20, shen: 48, gu: 55, xu: 68, lu: 46 };
      function settleAlert() {
        state.characters.forEach(c => {
          if (openDebts(c.id).length) return;
          const base = CALM[c.id] ?? GUESTS.find(g => g.id === c.id).alert;
          const rest = Math.max(10, base - Math.max(0, c.trust - 40) * 0.6 - bondTier(c.id) * 6);
          if (c.alert > rest) c.alert = Math.round(c.alert - (c.alert - rest) * 0.4);
        });
      }

      function clamp100(v) { return Math.max(0, Math.min(100, v)); }
      function openDebts(charId) { return state.records.filter(r => r.type === 'debt' && r.holderId === charId && !r.resolved); }

      // 是否愿意单独赴约 / 随行（私信约见与邀请跟随共用）
      function willingToMeet(char) {
        return !!(char.id === 'lin' && state.rules && state.rules.lin) ||
          char.trust + char.dependency - char.alert - openDebts(char.id).length * 10 >= 25 ||
          getPlayerLeverages(char.id).length > 0;
      }
      // ===== 十二间房的共同消遣：有人喜欢，有人不自在 =====
      // likes / dislikes 对应人物。合她心意时额外加信任与依赖；不合时她会礼貌退出。
      Object.assign(TOGETHER, {
        play_piano: {
          cost: 15, trust: 4, dep: 2, alert: -6, likes: ['jiang', 'shen'], dislikes: ['gu'],
          alone: '你独自弹完一支慢曲，楼里的闲话也跟着低了下去。',
          with: n => '你弹了一支慢曲。' + n + '靠着琴，等最后一个音落尽才抬头。',
          liked: n => n + '没有只听，她轻轻哼起了下一小节，等你跟上。',
          disliked: n => n + '把账本合上，礼貌地听完，说自己更习惯安静。'
        },
        play_duel: {
          cost: 20, trust: 5, dep: 2, alert: -4, likes: ['shen', 'lu'], dislikes: ['wen'],
          alone: '你一个人打完了那局没人收场的比赛。',
          with: n => '你和' + n + '挤在同一块屏幕前。输的那一刻，她先笑了。',
          liked: n => n + '赢了也不肯起身，拉着重赛，说三局才算完。',
          disliked: n => n + '看了两局就起身，说自己不太会从输赢里找乐趣。'
        },
        work_out: {
          cost: 20, trust: 4, dep: 3, alert: -5, likes: ['lu', 'xu'], dislikes: ['jiang'],
          alone: '你独自练完一组，镜子里只剩起伏的呼吸。',
          with: n => '你替' + n + '扶住最后一下。她松开手，呼吸还没平，先看了你一眼。',
          liked: n => n + '把节奏压得很稳，最后一下交给你，像一次很短的托付。',
          disliked: n => n + '练到一半便停了，笑着说手指还想留给别的事。'
        },
        sit_fire: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['lin', 'wen'], dislikes: ['su'],
          alone: '你把壁炉拨旺了一点，火光里没有人催你说话。',
          with: n => '你和' + n + '坐在炉边。她把靠垫让给你一半，谁也没有急着开口。',
          liked: n => n + '把椅子往你这边挪了挪，说火光照着人，比较容易说真话。',
          disliked: n => n + '坐了没多久便去开酒，说火太暖，人会犯困。'
        },
        read_together: {
          cost: 15, trust: 5, dep: 2, alert: -4, likes: ['lin', 'wen'], dislikes: ['su', 'lu'],
          alone: '你翻完半本旧书，雨把每一页都衬得很安静。',
          with: n => '你和' + n + '并排翻同一本书。她看完了，会替你按住页角。',
          liked: n => n + '把你停下的那一页读出声，读到一半，忽然不读了。',
          disliked: n => n + '翻了几页便合上书，说字太密，不如出去走走。'
        },
        sort_boxes: {
          cost: 20, trust: 4, dep: 2, alert: -3, likes: ['lin', 'lu'], dislikes: ['shen'],
          alone: '你把散落的旧物一件件归位，地下室终于有了一条能走的路。',
          with: n => '你和' + n + '蹲在箱子两侧，把每一件旧物递到对方手里。',
          liked: n => n + '记得每只箱子的位置，最后把最轻的那只留给你。',
          disliked: n => n + '在门口站了一会儿，说这里的空气让她想上去透口气。'
        },
        count_lights: {
          cost: 15, trust: 4, dep: 2, alert: -4, likes: ['xu', 'lu'], dislikes: ['shen'],
          alone: '你数了一遍对楼的灯，又数了一遍，有几扇窗一直没有亮。',
          with: n => '你和' + n + '靠在栏杆内侧，一盏一盏数对楼的灯。',
          liked: n => n + '忽然按住你的手，让你别出声，等一扇窗里的影子走远。',
          disliked: n => n + '看了两眼便退到门边，说风大，眼睛被吹得发酸。'
        },
        walk_rain: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['shen', 'jiang'], dislikes: ['gu'],
          alone: '你在廊下走了一圈，雨点落在肩上，像有人很轻地拍了拍你。',
          with: n => '你和' + n + '共撑一把伞，走到花园尽头，又慢慢走回来。',
          liked: n => n + '把伞往你这边偏了偏，自己半边肩膀湿了也没有说。',
          disliked: n => n + '站在廊下等你，说鞋是新的，雨也是真的。'
        },
        pool_feet: {
          cost: 15, trust: 3, dep: 3, alert: -4, likes: ['su', 'shen'], dislikes: ['lu'],
          alone: '你把脚浸进温水里，池面的光晃了很久。',
          with: n => '你和' + n + '并排坐在池边，脚在水下碰了一下，谁也没有先移开。',
          liked: n => n + '用脚背碰了碰你的小腿，笑得差点把手里那杯东西洒了。',
          disliked: n => n + '只坐了一会儿，说水声太满，听不清门外的动静。'
        },
        cook_snack: {
          cost: 20, trust: 5, dep: 3, alert: -4, likes: ['su', 'wen'], dislikes: ['xu'],
          alone: '你给自己做了一份很简单的宵夜，锅里还有一点余温。',
          with: n => '你和' + n + '在灶台边分工，切菜、试味、洗碗，谁也没闲着。',
          liked: n => n + '把最后一口喂到你嘴边，自己只留了一点汤。',
          disliked: n => n + '尝了一口便去看手机，说自己最近总忘记吃饭。'
        },
        share_music: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['jiang', 'wen'], dislikes: ['xu'],
          alone: '你一个人听完半张唱片，另一只耳机一直空着。',
          with: n => '你和' + n + '分一副耳机。线太短，你们只好坐得很近。',
          liked: n => n + '把下一首让给你选，自己闭上眼，听你为什么选它。',
          disliked: n => n + '听了一会儿便摘下耳机，说她习惯同时留意门外。'
        },
        taste_wine: {
          cost: 15, trust: 4, dep: 2, alert: -3, likes: ['gu', 'su'], dislikes: ['shen'],
          alone: '你倒了很小的一口，闻了很久，最后还是没有全喝。',
          with: n => '你和' + n + '各倒了一口，先闻，再尝，谁也不许报年份。',
          liked: n => n + '只闻了一下便说中了产地，却把自己那杯推给你。',
          disliked: n => n + '沾了一点便放下，说自己喝这个容易把话说多。'
        }
      });

      ROOM_HOTSPOTS.living.push({ x: '60%', y: '74%', label: '炉边长椅', action: 'sit_fire' });
      ROOM_HOTSPOTS.study.push({ x: '52%', y: '24%', label: '并排读书', action: 'read_together' });
      ROOM_HOTSPOTS.basement.push({ x: '50%', y: '24%', label: '整理旧箱', action: 'sort_boxes' });
      ROOM_HOTSPOTS.rooftop.push({ x: '52%', y: '76%', label: '数对楼的灯', action: 'count_lights' });
      ROOM_HOTSPOTS.garden.push({ x: '70%', y: '76%', label: '雨中散步', action: 'walk_rain' });
      ROOM_HOTSPOTS.pool.push({ x: '50%', y: '76%', label: '池边泡脚', action: 'pool_feet' });
      ROOM_HOTSPOTS.kitchen.push({ x: '55%', y: '74%', label: '做份宵夜', action: 'cook_snack' });
      ROOM_HOTSPOTS.balcony.push({ x: '60%', y: '76%', label: '分一副耳机', action: 'share_music' });
      ROOM_HOTSPOTS.bar.push({ x: '24%', y: '72%', label: '盲品一杯', action: 'taste_wine' });

      function findActivityLabel(action) {
        for (const spots of Object.values(ROOM_HOTSPOTS)) {
          const hs = spots.find(h => h.action === action);
          if (hs) return hs.label;
        }
        return '一起消遣';
      }

      // 事件选项的数值提示：沉浸模式下只说方向，不改实际效果
      function eventChoiceText(label) {
        if (!state.immersive) return label;
        const m = label.match(/^(.*?)（(.*)）$/);
        if (!m) return label;
        const hint = m[2].replace(/[^，、；]+/g, part => {
          const n = part.match(/^(.*?)([+-])(\d+)(.*)$/);
          return n ? n[1] + (n[2] === '+' ? '上升' : '下降') + n[4] : part;
        });
        return m[1] + '（' + hint + '）';
      }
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
        showMoment(cinematicArt(ch.zone, [c.id], "房间片刻"), c.name, reply, null, true);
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
        showMoment(cinematicArt(ch.zone, [], "独处片刻"), spec.title, opt[3], null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }
      function openChance() {
        const ch = liveChance();
        if (!ch || busy() || outOfTime()) return;
        markTip('chance');
        const spec = ROOM_CHANCES[ch.zone];
        if (ch.personal === 2) {
          const c = getChar(ch.charId), sc = PERSONAL_SCENES_2[c.id], prev = state.personalSeen && state.personalSeen[c.id];
          showMoment(cinematicArt(ch.zone, [c.id], "她的小线"), sc.title, (sc.recall[prev] ? sc.recall[prev] + '\n\n' : '') + sc.text(c.name), null, true);
          momentOptions([['陪她把这件事做完', '信任更多，她放松一些', () => choosePersonal2('stay')], ['说一句你会记得的话', '依赖更多', () => choosePersonal2('promise')]]);
          return;
        }
        if (ch.personal) {
          const c = getChar(ch.charId), sc = PERSONAL_SCENES[c.id];
          showMoment(cinematicArt(ch.zone, [c.id], "她的小线"), sc.title, sc.text(c.name), null, true);
          momentOptions([['轻声问她', '靠近她的心事', () => choosePersonal('ask')], ['不问，给她空间', '她按自己的节奏', () => choosePersonal('wait')]]);
          return;
        }
        if (ch.duo) {
          const [ia, ib] = ch.duo, scene = duoScene(ia, ib), a = getChar(ia), b = getChar(ib);
          showMoment(cinematicArt(ch.zone, [ia, ib], "她们之间"), scene.title, scene.text(a.name, b.name), null, true);
          momentOptions([['岔开话题', '她们会不会领情，要看她们之间', () => chooseDuo('mediate')], ['站在旁边，安静地听', '信任略升', () => chooseDuo('listen')], ['退开，留给她们', '看她们本来就合不合', () => chooseDuo('leave')]]);
          return;
        }
        if (ch.charId) {
          const c = getChar(ch.charId);
          showMoment(cinematicArt(ch.zone, [c.id], "房间片刻"), spec.pair.title, spec.pair.text(c.name), null, true);
          const LABEL = { gentle: '放轻一点，陪着她', bold: '靠近一点，让她知道', honest: '直接说出你想要的' };
          momentOptions(['gentle', 'bold', 'honest'].map(tone => [LABEL[tone], TONE_NOTE[tone], () => chooseChance(tone)]));
        } else {
          showMoment(cinematicArt(ch.zone, [], "独处片刻"), spec.solo.title, spec.solo.text, null, true);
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
        showMoment(cinematicArt(ch.zone, [ia, ib], "她们之间"), a.name + ' · ' + b.name, text, null, true);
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
        showMoment(cinematicArt(ch.zone, [c.id], "她的小线"), c.name + ' · ' + sc.title, sc[kind], null, true);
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
        showMoment(cinematicArt(ch.zone, [c.id], "她的小线"), c.name + ' · ' + sc.title, sc[kind], null, true);
        momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
      }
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
          addClock(30);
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
          s.nested = true; addClock(10);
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
          if (move === 'care_both') addClock(10);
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
        // 使用真实身份肖像，私密段落以环境淡出表示，不再叠加人物剪影。
        setHero('');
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
            addClock(10);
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
      // ===== 礼物：把随身的东西亲手送给她 =====
      // 每个人有喜欢和不太喜欢的东西，要试过才知道。每人每个时段只收一件，花 5 分钟。
      const GIFT_ITEMS = {
        wine: '红酒', coffee: '热咖啡', flower: '绣球花束', sheetmusic: '旧唱片',
        book: '旧书', tea: '热茶', scarf: '围巾', shell: '贝壳'
      };
      const GIFT_PREF = {
        lin:   { like: ['book', 'tea'], dislike: ['wine'] },
        shen:  { like: ['flower', 'shell'], dislike: ['wine'] },
        gu:    { like: ['wine', 'book'], dislike: ['scarf'] },
        xu:    { like: ['coffee', 'scarf'], dislike: ['flower'] },
        jiang: { like: ['sheetmusic', 'flower'], dislike: ['coffee'] },
        su:    { like: ['wine', 'shell'], dislike: ['tea'] },
        wen:   { like: ['tea', 'book'], dislike: ['wine'] },
        lu:    { like: ['coffee', 'scarf'], dislike: ['flower'] }
      };
      const GIFT_LINE = {
        lin:   { like: n => n + '捧着它，像捧着一张终于画完的图。“我会好好放着。”', dislike: n => n + '把它轻轻放到一边，笑得很勉强。“谢谢，我不太习惯。”' },
        shen:  { like: n => n + '低头看了很久，把它抱在胸前。“……是给我的吗？”', dislike: n => n + '小声说谢谢，却把它放到离自己最远的地方。' },
        gu:    { like: n => n + '推了推眼镜，嘴角动了一下。“你挑得很准，这笔人情我记下了。”', dislike: n => n + '看了一眼，语气很平：“心意我收到，东西你拿回去吧。”' },
        xu:    { like: n => n + '没说话，把它收进随身的包里，过了一会儿才说：“……下次我也给你带一个。”', dislike: n => n + '客气地接过，随手放在桌角。“我不太用这个。”' },
        jiang: { like: n => n + '眼睛一下亮了，指尖轻轻碰了碰它：“我弹给你听，好不好？”', dislike: n => n + '笑着道谢，笑容却有点僵。“我会收好的……真的。”' },
        su:    { like: n => n + '大笑着收下，直接举起来对着灯看。“你这人，居然懂我。”', dislike: n => n + '挑了挑眉，把它放到一边：“心意领了，下次挑点有意思的。”' },
        wen:   { like: n => n + '安静地看了你一会儿，把它放进怀里。“你有在观察我。”', dislike: n => n + '轻轻点头：“谢谢。但我想，你送错了人。”' },
        lu:    { like: n => n + '别过脸，耳尖有点红。“……收下了。别告诉别人。”', dislike: n => n + '接过来，立刻放到离门最近的地方。“我不要这个，谢谢。”' }
      };
      function giftKind(charId, item) {
        const p = GIFT_PREF[charId] || { like: [], dislike: [] };
        return p.like.includes(item) ? 'like' : p.dislike.includes(item) ? 'dislike' : 'neutral';
      }
      // 这一局试出来的优先；没试过的，用图鉴里以前记下的（跨周目保留）
      function giftMemory(charId, item) {
        const hit = (loadAlbum().gifts || []).find(x => x.startsWith(charId + ':' + item + ':'));
        return hit ? hit.split(':')[2] : null;
      }
      function giftHint(charId, item) {
        const k = (state.giftKnown && state.giftKnown[charId] && state.giftKnown[charId][item]) || giftMemory(charId, item);
        return k === 'like' ? '她喜欢' : k === 'dislike' ? '她不太喜欢' : k === 'neutral' ? '她觉得还好' : '送给她';
      }
      function canGift(c) {
        return !!c && !c.restrained && c.zone === state.player.zone && c.giftKey !== phaseIndex() && !busy();
      }
      function giveGift(charId, item) {
        const c = getChar(charId);
        if (!canGift(c) || !GIFT_ITEMS[item] || !(state.items[item] > 0) || !advanceMinutes(5)) return;
        state.items[item] -= 1;
        markTip('gift');
        c.giftKey = phaseIndex();
        const kind = giftKind(charId, item);
        if (kind === 'like') { gainTrust(c, 8); gainDep(c, 4); c.alert = clamp100(c.alert - 5); addMemory(c.id, '你送过她' + GIFT_ITEMS[item] + '，正合她的心意'); }
        else if (kind === 'neutral') { gainTrust(c, 3); gainDep(c, 1); }
        else { c.trust = clamp100(c.trust - 2); c.alert = clamp100(c.alert + 4); }
        checkEvolution(c);
        markAlbum('gifts', charId + ':' + item + ':' + kind);
        state.giftKnown = Object.assign({}, state.giftKnown);
        state.giftKnown[charId] = Object.assign({}, state.giftKnown[charId], { [item]: kind });
        const line = kind === 'neutral' ? c.name + '收下了' + GIFT_ITEMS[item] + '，笑着说谢谢。' : GIFT_LINE[charId][kind](c.name);
        addLog('【礼物】你送了' + c.name + GIFT_ITEMS[item] + '：' + (kind === 'like' ? '她很喜欢。' : kind === 'dislike' ? '她不太自在。' : '她收下了。'), kind === 'dislike' ? 'warn' : 'info');
        playTone(kind === 'dislike' ? 'warn' : 'ok'); showToast(line, kind === 'dislike' ? 'warn' : 'info');
        closeSheet('sheetAction'); saveState(); renderUI();
      }
      // ===== 升温：只在她愿意、且你没有强迫或越界时出现 =====
      const HEAT = {
        lin: { close: '你们缩进图纸上没有标注的那道夹缝。她的心跳沿着墙传过来，像有人在敲一扇暗门。',
          linger: ['她闭上眼，用指尖丈量你：眉骨、鼻梁、唇。“我得记住，”她说，“这栋房子，我想画进去。”', '她吻你时很轻，像怕惊动承重的那面墙。然后墙塌了。', '毛衣滑下一侧肩头，露出一小片从未测绘过的地方。她牵着你的手，替你指路。'],
          peak: '她把自己一层一层摊开，像一卷终于肯给人看的蓝图。每一道门都没有锁，每一条走廊都通向你。到最后，整栋老宅只剩一个房间，房间里在下雨。' },
        shen: { close: '她把脸埋进你怀里，像躲雷的小兽。可是雷声在她自己胸口，一下比一下近。',
          linger: ['她踮起脚，把一个问题放在你唇上。你还没回答，她又问了一遍。', '她学得很快：先是雨点，然后是阵雨，然后她忘了自己会怕打雷。', '“原来身体里有这么多灯。”她喘着气说，“你一碰，就亮一盏。”'],
          peak: '她像第一次下水的人，先是抓紧岸，再是抓紧你，最后什么都不抓了。潮水没过肩膀的时候，她睁开眼，发现自己原来会游。' },
        gu: { close: '她掌心盖住你的嘴，眼睛在笑。镜片上起了雾，像一份被水泡开的机密。',
          linger: ['她摘下眼镜，折好，放远。“从现在起，”她说，“我看见的一切，都不能作为证据。”', '她吻得很慢，一笔一笔地核对，不放过任何一处出入。第三颗扣子是她自己划掉的。', '“这一项，”她咬着你的耳垂，声音只剩气音，“我愿意亏。”'],
          peak: '她守了半生的账，在这一刻全部算错。数字从她指缝里漏出去，逗号、小数点、姓名，最后连她自己也成了一笔对不上的余额，滚烫地，归在你名下。' },
        xu: { close: '她用风衣把你们裹成同一个影子。黑暗里她的唇停在一指之外，像一条压着没发的消息。',
          linger: ['“五分钟。”她看了看表，把表摘下来，扣在桌上。时间在下面徒劳地走。', '她吻你像在追问，一句紧过一句，你来不及编，只好全部说了实话。', '风衣落在地上，摊成一片黑色的湖。她踩过去，没有回头看岸。'],
          peak: '她一生都在找标题，此刻却一个字也想不起来。所有句子都散了架，只剩标点：逗号是她的呼吸，破折号是她的背脊，最后，一长串省略号，慢慢落在你肩上。' },
        jiang: { close: '她把你的手按在胸口，教你听一段没有写下来的谱子。渐强，渐强，休止。',
          linger: ['“这一次，不是伴奏。”她说着，自己起了第一个音，落在你唇上。', '她的手指沿着你的脊背走下去，像走过一排黑白键，故意漏掉你最等的那一个。', '你碰到哪里，哪里就有了声音。她咬住唇，仍然漏出半个升调。'],
          peak: '她终于弹到了那个停过四次的小节。这一次没有停。旋律涨满整间屋子，从窗缝、从锁孔、从她微微弓起的腰里溢出去。最后一个音落下很久，琴弦还在颤。' },
        su: { close: '她把你推进酒架后的暗处，忍着笑。几百瓶酒在黑暗里屏住呼吸，一起替你们保密。',
          linger: ['她含着一口酒吻过来。酒是凉的，舌尖是夏天。', '“先醒一醒。”她拉开裙侧的拉链，像启开一只封了十年的木塞，满屋都是香气。', '“慢点。”她仰头笑，笑声在半路碎成了别的声音，“……算了，浪费一点也没关系。”'],
          peak: '她是一瓶不肯被人慢慢品的酒，非要整个泼出来，泼在烛火上。火苗蹿起来的那一刻，两个人都喝到了：葡萄、雷雨、熟透的盛夏，还有一点点，想明天也在一起的甜。' },
        wen: { close: '她在你掌心写字。你辨认了很久，才读出那两个字：别停。',
          linger: ['她合上眼。那双看穿过所有人的眼睛，第一次选择什么都不看。', '她的发髻散了，像一篇论证松开了结论。你吻到哪里，哪里就失去了依据。', '“别问我在想什么。”她拉低你的头，“里面已经没有人了，她出来找你了。”'],
          peak: '她一直坐在自己的深处，隔着玻璃，做记录。今晚玻璃化了。她从里面走出来，赤着脚，踩过满地的定义，扑进一场没有名字的大火，而且不打算描述它。' },
        lu: { close: '她一手撑在你耳侧，替你挡住门缝里的光。那只从不发抖的手，在抖。',
          linger: ['她把手套一指一指摘下来，像卸下五把锁。然后用那只手，扣住你的后颈。', '她吻得像交锋：试探，逼近，击中。背撞上墙的时候，是她的手垫在中间。', '“这一剑，”她松开力气，把喉间最柔软的地方仰给你，“我不挡。”'],
          peak: '她守过那么多扇门，没有一扇是自己的。今晚她把剑放在门外，把盔甲一片一片挂在你手上，然后像城墙忽然想起自己曾是山野那样，轰然地、温柔地，开满了花。' }
      };


      // 亲近时的动作：口手足肛阴，外加吻抚抱磨与节奏。like 合心意，ok 可接受，cool 勉强，no 拒绝。一律先问，随时可停。
      const ACTS = [
        { id: 'mouth', label: '口', hint: '唇' },
        { id: 'hand', label: '手', hint: '掌' },
        { id: 'foot', label: '足', hint: '踝' },
        { id: 'anal', label: '肛', hint: '后' },
        { id: 'sex', label: '阴', hint: '合' }
      ];
      const MORE_ACTS = [
        { id: 'kiss', label: '吻', hint: '唇齿' },
        { id: 'caress', label: '抚', hint: '慢触' },
        { id: 'hold', label: '抱', hint: '贴近' },
        { id: 'grind', label: '磨', hint: '相贴' }
      ];
      const PACES = [
        { id: 'slow', label: '慢', hint: '等她' },
        { id: 'mid', label: '缓', hint: '刚好' },
        { id: 'fast', label: '急', hint: '催一点' }
      ];
      const TOYS = [
        { id: 'blind', label: '眼罩', hint: '不见' },
        { id: 'ribbon', label: '丝带', hint: '轻束' },
        { id: 'feather', label: '羽毛', hint: '轻扫' },
        { id: 'vibe', label: '震动', hint: '细颤' }
      ];
      const SCENES = [
        { id: 'expose', label: '露出', hint: '天台', rooms: ['rooftop'] },
        { id: 'bind', label: '束缚', hint: '地下室', rooms: ['basement'] },
        { id: 'sm', label: '支配', hint: '地下室', rooms: ['basement'] },
        { id: 'urine', label: '饮用', hint: '先问', rooms: ['basement', 'study', 'balcony'] },
        { id: 'counter', label: '坐上吧台', hint: '声响 +8', rooms: ['bar'], noise: 8 },
        { id: 'sip', label: '渡一口酒', hint: '同一杯', rooms: ['bar'] },
        { id: 'lid', label: '琴盖上', hint: '声响 +10', rooms: ['music'], noise: 10 },
        { id: 'pedal', label: '踩住延音', hint: '声响 -15', rooms: ['music'], noise: -15 },
        { id: 'seat', label: '同一张椅', hint: '挤一挤', rooms: ['gaming'] },
        { id: 'bet', label: '赌一局', hint: '输家听话', rooms: ['gaming'], noise: 4 },
        { id: 'mirror', label: '对着镜子', hint: '看着自己', rooms: ['gym'] },
        { id: 'last', label: '最后一组', hint: '声响 +8', rooms: ['gym'], noise: 8 }
      ];
      const ACT_PREF = {
        lin:   { like: ['mouth', 'hand'], ok: ['foot'], cool: ['sex'], no: ['anal'] },
        shen:  { like: ['hand'], ok: ['mouth'], cool: ['foot', 'sex', 'anal'], no: [] },
        gu:    { like: ['sex', 'hand'], ok: ['mouth'], cool: ['anal'], no: ['foot'] },
        xu:    { like: ['hand', 'foot'], ok: ['mouth'], cool: ['sex'], no: ['anal'] },
        jiang: { like: ['hand', 'mouth'], ok: ['foot'], cool: ['sex'], no: ['anal'] },
        su:    { like: ['sex', 'mouth'], ok: ['hand', 'foot', 'anal'], cool: [], no: [] },
        wen:   { like: ['mouth', 'sex'], ok: ['hand'], cool: ['anal'], no: ['foot'] },
        lu:    { like: ['foot', 'anal'], ok: ['hand', 'sex'], cool: [], no: ['mouth'] }
      };
      const MORE_PREF = {
        lin:   { like: ['kiss', 'caress', 'hold'], ok: ['grind'], cool: [], no: [] },
        shen:  { like: ['kiss', 'hold'], ok: ['caress'], cool: ['grind'], no: [] },
        gu:    { like: ['grind', 'caress'], ok: ['kiss'], cool: ['hold'], no: [] },
        xu:    { like: ['caress', 'kiss'], ok: ['hold'], cool: ['grind'], no: [] },
        jiang: { like: ['kiss', 'hold'], ok: ['caress', 'grind'], cool: [], no: [] },
        su:    { like: ['kiss', 'grind', 'hold'], ok: ['caress'], cool: [], no: [] },
        wen:   { like: ['kiss', 'caress'], ok: ['hold'], cool: ['grind'], no: [] },
        lu:    { like: ['grind', 'hold'], ok: ['caress'], cool: ['kiss'], no: [] }
      };
      const PACE_PREF = {
        lin:   { like: ['slow', 'mid'], ok: [], cool: ['fast'], no: [] },
        shen:  { like: ['slow'], ok: ['mid'], cool: [], no: ['fast'] },
        gu:    { like: ['mid'], ok: ['slow', 'fast'], cool: [], no: [] },
        xu:    { like: ['slow'], ok: ['mid'], cool: ['fast'], no: [] },
        jiang: { like: ['mid', 'slow'], ok: ['fast'], cool: [], no: [] },
        su:    { like: ['fast', 'mid'], ok: ['slow'], cool: [], no: [] },
        wen:   { like: ['slow', 'mid'], ok: [], cool: ['fast'], no: [] },
        lu:    { like: ['mid'], ok: ['slow'], cool: [], no: ['fast'] }
      };
      const TOY_PREF = {
        lin:   { like: ['ribbon'], ok: ['feather', 'blind'], cool: ['vibe'], no: [] },
        shen:  { like: ['feather'], ok: ['ribbon'], cool: ['blind'], no: ['vibe'] },
        gu:    { like: ['vibe'], ok: ['blind'], cool: ['ribbon'], no: ['feather'] },
        xu:    { like: [], ok: ['feather'], cool: ['blind'], no: ['ribbon', 'vibe'] },
        jiang: { like: ['feather', 'ribbon'], ok: ['blind'], cool: ['vibe'], no: [] },
        su:    { like: ['vibe', 'blind'], ok: ['feather', 'ribbon'], cool: [], no: [] },
        wen:   { like: ['blind'], ok: ['feather'], cool: ['vibe'], no: ['ribbon'] },
        lu:    { like: ['ribbon'], ok: ['blind'], cool: ['vibe'], no: ['feather'] }
      };
      const SCENE_PREF = {
        lin:   { like: ['bind'], ok: [], cool: ['expose', 'sm'], no: ['urine'] },
        shen:  { like: [], ok: [], cool: ['bind'], no: ['expose', 'sm', 'urine'] },
        gu:    { like: [], ok: ['sm'], cool: ['bind'], no: ['expose', 'urine'] },
        xu:    { like: [], ok: [], cool: [], no: ['expose', 'bind', 'sm', 'urine'] },
        jiang: { like: [], ok: ['bind'], cool: ['expose'], no: ['sm', 'urine'] },
        su:    { like: ['expose'], ok: ['bind', 'sm'], cool: ['urine'], no: [] },
        wen:   { like: [], ok: ['bind'], cool: ['expose', 'sm', 'urine'], no: [] },
        lu:    { like: ['sm', 'bind'], ok: [], cool: ['expose'], no: ['urine'] }
      };
      // 新房间的场面：各人的态度，以及合她心意时只属于她的那一句
      const ROOM_PREF = {
        lin:   { like: ['pedal', 'seat'], ok: ['sip', 'lid', 'last'], cool: ['mirror', 'bet'], no: ['counter'] },
        shen:  { like: ['sip', 'seat'], ok: ['pedal', 'bet'], cool: ['lid', 'last'], no: ['counter', 'mirror'] },
        gu:    { like: ['bet', 'counter'], ok: ['sip', 'mirror', 'lid'], cool: ['seat', 'last'], no: ['pedal'] },
        xu:    { like: ['mirror', 'pedal'], ok: ['sip', 'bet'], cool: ['seat', 'last', 'lid'], no: ['counter'] },
        jiang: { like: ['lid', 'pedal'], ok: ['sip', 'seat'], cool: ['bet', 'mirror', 'counter'], no: ['last'] },
        su:    { like: ['counter', 'sip', 'bet'], ok: ['lid', 'mirror', 'seat', 'last'], cool: ['pedal'], no: [] },
        wen:   { like: ['mirror', 'sip'], ok: ['pedal', 'lid', 'seat'], cool: ['counter', 'bet'], no: ['last'] },
        lu:    { like: ['last', 'mirror'], ok: ['bet', 'seat'], cool: ['counter', 'lid', 'pedal'], no: ['sip'] }
      };
      Object.keys(ROOM_PREF).forEach(id => Object.keys(ROOM_PREF[id]).forEach(k => SCENE_PREF[id][k].push(...ROOM_PREF[id][k])));
      const SCENE_LIKE = {
        lin: { pedal: '她替你踩住踏板，一直没有松。那个音越拉越长，像一条她不想画完的线。', seat: '她量了量椅子，又量了量你：“坐得下。”说完，把自己算进了余下的那几厘米。' },
        shen: { sip: '她闭着眼凑过来，酒没有洒。睁开时耳朵已经红了：“……原来是甜的。”', seat: '她缩进你怀里，像躲进一扇刚好够一个人藏的窗。屏幕暗下去，她没有起身。' },
        gu: { bet: '她输得毫无破绽，像早就算好了这笔账：“愿赌服输。你说吧，要什么。”', counter: '她把账本推到一边，自己坐了上去，比你高出半头：“现在，换你抬头看我。”' },
        xu: { mirror: '她盯着镜子，像在看一段不会发表的素材：“别关灯。这一条，我只留给自己。”', pedal: '余音漫过门缝，也漫过她的防备。她贴着你耳边说：“这下，谁也录不到了。”' },
        jiang: { lid: '她靠上琴盖，满屋的弦跟着轻轻一颤：“听见了吗？它们也在替我紧张。”', pedal: '“别松。”她按着你的膝盖，让那个和弦一直亮着，“松了，今晚就真的结束了。”' },
        su: { counter: '她把酒杯往后一推，坐得比哪瓶酒都显眼：“店里最贵的在这儿。先尝，后付。”', sip: '她含着酒来找你，一滴也没浪费。末了舔了舔唇角：“这一口，不记账。”', bet: '她故意输了最后一回合，手柄一扔：“哎呀，栽了。你可别手软。”' },
        wen: { mirror: '她在镜子里看着你的眼睛：“你看，她什么都没有藏。”过了一会儿才承认，“……我是说我。”', sip: '她先观察你咽下去的样子，才接过剩下的半口：“好了，现在我们有同一个秘密。”' },
        lu: { last: '她撑着没有倒，只把重量一点点让给你。数到十的时候，她说：“再来一个。”', mirror: '她背靠着你，仍看着镜子里的门：“我替你守着。……你专心。”' }
      };
      const SCENE_AFTER = {
        counter: '吧台上倒着一只空杯，慢慢滚了半圈，没有掉下去。', sip: '杯沿留着两个唇印，叠在一起，分不出先后。',
        lid: '满屋琴弦都响了，久久没有一根肯先安静。', pedal: '踏板松开，那个音才肯落地，像雪停。',
        seat: '椅子慢慢转了半圈，屏幕上的倒计时早已走完。', bet: '屏幕上写着“平局”，谁也没有再去看。',
        mirror: '镜子蒙上一层雾，把两个人一起收了起来。', last: '计数停在没人记得的那一下，只剩两种呼吸，渐渐合成一种。'
      };
      const ACT_REACT = {
        lin: {
          mouth: { like: '她把唇送过来，像把一句没说完的话，轻轻放进你嘴里。', ok: '', cool: '', no: '' },
          hand:  { like: '她握住你的手，替你按在自己心口：“这样，我就知道该停在哪里。”', ok: '', cool: '', no: '' },
          foot:  { like: '', ok: '她把脚背轻轻抵过来，像在图纸边缘试一条还没画完的线。', cool: '', no: '' },
          sex:   { like: '', ok: '', cool: '她没有躲开，呼吸却浅了。“……可以。只是我想先被你的手确认一遍。”', no: '' },
          anal:  { like: '', ok: '', cool: '', no: '她按住你的手腕，摇头：“这一处，今晚不行。换一种，或者停。”' }
        },
        shen: {
          mouth: { like: '', ok: '她试着回吻，动作生疏，却没有退。', cool: '', no: '' },
          hand:  { like: '她把手指一根根放进你掌心，像终于找到可以抓住的岸。', ok: '', cool: '', no: '' },
          foot:  { like: '', ok: '', cool: '她缩了缩脚趾，声音很小：“……这个，我不太会。”', no: '' },
          sex:   { like: '', ok: '她认真地点头：“这次我愿意。任何时候都可以停。”', cool: '她想了一会儿：“我有些紧张，不过这次我自己愿意。我们随时可以停。”', no: '她抓紧衣襟：“还不到那里。用手，或者停下来，都可以。”' },
          anal:  { like: '', ok: '她点点头：“这次我愿意，不舒服就停。”', cool: '她犹豫了一下：“我有点担心，但这次我愿意。随时可以停。”', no: '她整个人僵住：“不要。我说停，你要听。”' }
        },
        gu: {
          mouth: { like: '', ok: '她摘下眼镜，允许这个吻入账，却仍在核对你的分寸。', cool: '', no: '' },
          hand:  { like: '她按住你的手背，带着你走她点过的位置：“对，就是这里。”', ok: '', cool: '', no: '' },
          foot:  { like: '', ok: '', cool: '', no: '她把脚收回去，镜片后目光一冷：“别用这种方式试我。”' },
          sex:   { like: '她自己把账翻到最后一页：“这一项，我愿意亲自签字。”', ok: '', cool: '', no: '' },
          anal:  { like: '', ok: '', cool: '她沉默两秒：“可以谈。但你得先问，而不是直接落笔。”', no: '' }
        },
        xu: {
          mouth: { like: '', ok: '她吻得很轻，像一条不许出声的消息。', cool: '', no: '' },
          hand:  { like: '她把你的手按进风衣里侧：“这样不会留下声音，也不会留下把柄。”', ok: '', cool: '', no: '' },
          foot:  { like: '她用脚尖勾住你的小腿，笑了一下：“记者也有不想被听见的时候。”', ok: '', cool: '', no: '' },
          sex:   { like: '', ok: '', cool: '她看了看门锁：“可以。但到此为止的每一步，都得我点头。”', no: '' },
          anal:  { like: '', ok: '', cool: '', no: '她立刻摇头：“不行。这件事太容易变成别人手里的新闻。”' }
        },
        jiang: {
          mouth: { like: '她把一个音放在你唇上，等你接住，才肯把下一句唱完。', ok: '', cool: '', no: '' },
          hand:  { like: '她把你的手按上琴键似的位置，十指跟着你的节奏轻轻发抖。', ok: '', cool: '', no: '' },
          foot:  { like: '', ok: '她把脚踝送过来，像把休止符轻轻踩进你掌心。', cool: '', no: '' },
          sex:   { like: '', ok: '', cool: '她点头，却把脸埋进你肩上：“……可以。只是我想先被好好抱住。”', no: '' },
          anal:  { like: '', ok: '', cool: '', no: '她摇头，声音发紧：“这个不要。换一种，或者我们停。”' }
        },
        su: {
          mouth: { like: '她含着笑吻过来，像把一整口酒渡给你，不许浪费。', ok: '', cool: '', no: '' },
          hand:  { like: '', ok: '她拉过你的手，贴在自己腰侧：“慢一点也行，酒还温着。”', cool: '', no: '' },
          foot:  { like: '', ok: '她赤着脚踩上你的鞋面，笑：“这样也算一种醒酒。”', cool: '', no: '' },
          sex:   { like: '她自己迎上来，坦荡得像开了一瓶不打算再塞回去的酒。', ok: '', cool: '', no: '' },
          anal:  { like: '', ok: '她挑眉：“你倒是敢点。行，只要你问过我，我就陪你试。”', cool: '', no: '' }
        },
        wen: {
          mouth: { like: '她闭上眼，把所有分析都停在这个吻里，第一次不想解释。', ok: '', cool: '', no: '' },
          hand:  { like: '', ok: '她握住你的手，脉搏一下一下，替她把没说的话说完。', cool: '', no: '' },
          foot:  { like: '', ok: '', cool: '', no: '她轻轻抽回脚：“这个不是我想要的。换一种，或者停。”' },
          sex:   { like: '她拉低你的额头：“别问我在想什么。现在，我想要这个。”', ok: '', cool: '', no: '' },
          anal:  { like: '', ok: '', cool: '她看着你，很平静：“可以，但你要先确认我还愿意。”', no: '' }
        },
        lu: {
          mouth: { like: '', ok: '', cool: '', no: '她偏开头：“吻可以以后再说。现在，别用这个夺我的主导。”' },
          hand:  { like: '', ok: '她扣住你的手腕，力道刚好：“可以。但节奏由我们一起定。”', cool: '', no: '' },
          foot:  { like: '她抬脚抵住你的膝弯，像下一记干净的刺：“这样，我还站得住。”', ok: '', cool: '', no: '' },
          sex:   { like: '', ok: '她盯着你，终于点头：“可以。你若越界，我会立刻叫停。”', cool: '', no: '' },
          anal:  { like: '她把后背交给你之前，先握住你的手：“这一处，我允许。你要配得上这份允许。”', ok: '', cool: '', no: '' }
        }
      };
      function prefKind(table, charId, actId) {
        const p = (table[charId] || table.lin || {});
        if ((p.like || []).includes(actId)) return 'like';
        if ((p.ok || []).includes(actId)) return 'ok';
        if ((p.cool || []).includes(actId)) return 'cool';
        if ((p.no || []).includes(actId)) return 'no';
        return 'ok';
      }
      function actPrefKind(charId, actId) {
        if (MORE_ACTS.some(x => x.id === actId)) return prefKind(MORE_PREF, charId, actId);
        return prefKind(ACT_PREF, charId, actId);
      }
      function findNamed(list, id) { return list.find(x => x.id === id); }
      function actLabel(actId) {
        const a = findNamed(ACTS, actId) || findNamed(MORE_ACTS, actId) || findNamed(PACES, actId) || findNamed(TOYS, actId) || findNamed(SCENES, actId);
        return a ? a.label : actId;
      }
      function roomMoodLine() {
        const room = ROOMS[state.player.zone], day = state.phase === 'day';
        if (room.id === 'rooftop') return day ? '日光把天台摊开，远处也看得见。' : '雨把天台洗得很亮，对楼还有窗。';
        if (room.id === 'basement') return day ? '白天的地下室更静，像一口井。' : '石壁把声音收得很紧。';
        if (room.id === 'bar') return day ? '酒还没醒，人先近了一寸。' : '酒气把话泡得很软，杯沿还留着她的温度。';
        if (room.id === 'music') return day ? '琴盖映出两个人，挨得比琴键还近。' : '琴弦跟着呼吸轻轻共振，像有人在远处替你们应声。';
        if (room.id === 'gaming') return day ? '帘子一拉，外面是几点都不要紧。' : '霓虹从她肩上淌过去，一会儿是紫，一会儿是蓝。';
        if (room.id === 'gym') return day ? '镜子替你们把每一个动作都留了底。' : '镜子里也有两个人，比你们先靠近。';
        if (room.privacy === 'public') return day ? '这里是白天的公共地方，脚步随时会近。' : '夜里的公共角落，仍听得见走廊。';
        if (room.privacy === 'private') return day ? '门关上以后，白天也像只剩两个人。' : '夜里的私密处，雨声刚好够用。';
        return day ? '半掩的门把光切成一条。' : '半私密的暗处，适合把声音放低。';
      }
      function applySceneBias(kind, actId) {
        kind = softShift(kind, softFit(actId));
        const room = ROOMS[state.player.zone], day = state.phase === 'day';
        const intense = ['sex', 'anal', 'grind'].includes(actId);
        if (day && room.privacy === 'public' && intense) {
          if (kind === 'like') return 'ok';
          if (kind === 'ok') return 'cool';
          if (kind === 'cool') return 'no';
        }
        if (!day && room.privacy === 'private' && kind === 'cool' && !['urine', 'sm', 'expose'].includes(actId)) return 'ok';
        if (room.id === 'rooftop' && day && actId === 'expose' && kind !== 'no') return kind === 'like' ? 'cool' : 'no';
        if (room.id === 'rooftop' && !day && actId === 'expose' && kind === 'cool') return 'ok';
        if (charRiskAverseHere(actId) && kind !== 'no') return kind === 'like' ? 'cool' : kind === 'ok' ? 'cool' : 'no';
        return kind;
      }
      function charRiskAverseHere(actId) {
        const n = state.negotiation, char = n && getChar(n.targetId);
        return !!(char && char.traitKey === 'risk_averse' && (actId === 'expose' || (ROOMS[state.player.zone].privacy === 'public' && ['sex', 'anal', 'grind', 'sm'].includes(actId))));
      }
      function sceneAvailable(scene) {
        return (scene.rooms || []).includes(state.player.zone);
      }
      function moreReact(char, actId, kind) {
        const own = kind === 'like' && SCENE_LIKE[char.id] && SCENE_LIKE[char.id][actId];
        if (own) return own;
        const name = char.name;
        const soft = SOFT_REACT[actId];
        if (soft && soft[kind]) return soft[kind](name);
        const pack = {
          counter: { like: '', ok: name + '试了试台面的凉意，扶着你的肩坐了上去。', cool: name + '坐上去了，眼睛却一直数着门外的脚步。', no: '“太显眼了。我不要坐在那儿，换一种，或者停。”' },
          sip: { like: '', ok: name + '接过那口酒，咽得很慢，像在想要不要还给你。', cool: name + '抿了一下就退开：“酒是好酒。”她没有说别的。', no: '“我不喝别人递到嘴边的东西。这个不要。”' },
          lid: { like: '', ok: name + '靠上琴盖，低低一阵弦鸣，她自己先笑了。', cool: name + '听见琴弦响，肩膀跟着一紧：“……会被听见的。”', no: '“别在琴上。换个地方，或者停。”' },
          pedal: { like: '', ok: name + '听着那个音慢慢变淡，呼吸也跟着放轻。', cool: name + '等着余音散去，兴致也跟着散了一点。', no: '“把脚拿开。我不想用声音盖住什么。”' },
          seat: { like: '', ok: name + '挤了进来，椅子轻轻一沉，谁都没有再调整坐姿。', cool: name + '坐得很直，像随时准备站起来。', no: '“太挤了。让我自己坐，或者停。”' },
          bet: { like: '', ok: name + '拿起手柄：“一局。输了可以反悔，这条先说好。”', cool: name + '打得心不在焉，赢了也没有提要求。', no: '“我不拿这个打赌。换一种，或者停。”' },
          mirror: { like: '', ok: name + '看了一眼镜子，又看了一眼，这次没有移开。', cool: name + '避开镜子，把脸埋进你肩上。', no: '“别让我看着。转过去，或者停。”' },
          last: { like: '', ok: name + '咬着唇撑到最后一下，然后整个人落进你手里。', cool: name + '撑到一半就松了劲：“……今天算了吧。”', no: '“我没力气陪你逞强。停一下。”' },
          kiss: { like: name + '把吻接得很稳，像终于等到这一下。', ok: name + '回吻了一下，没有退。', cool: name + '让你吻了，眼睛却还看着别处。', no: '“先别吻。换一种，或者停。”' },
          caress: { like: name + '把呼吸交给你的掌心，一下比一下松。', ok: name + '没有躲开这阵慢触。', cool: name + '忍着，肩线却没有真正松开。', no: '“这样抚，我不想要。停，或者换。”' },
          hold: { like: name + '整个人靠过来，像终于找到可以停靠的地方。', ok: name + '让你抱着，心跳慢慢对齐。', cool: name + '被抱着，手臂却还隔着一点距离。', no: '“先别抱这么紧。我想停一下。”' },
          grind: { like: name + '自己贴近，节奏由她先起。', ok: name + '允许这份贴近，仍在确认你的分寸。', cool: name + '没有推开，却把力道按住了。', no: '“不要这样磨。换一种，或者停。”' },
          slow: { like: '“慢一点。这样我才跟得上。”', ok: '她点头，愿意把节奏放慢。', cool: '她应了，却觉得还可以再快半拍。', no: '“别再拖了。换个节奏，或者停。”' },
          mid: { like: '“就这样。不快，也不停。”', ok: '她跟上这个不快不慢的节奏。', cool: '她勉强跟上，眉心还紧着。', no: '“这个节奏不对。换，或者停。”' },
          fast: { like: '她先一步催你，呼吸已经乱了。', ok: '她允许快一点，仍握着你的手腕。', cool: '她跟上了，眼神却在问你能不能慢下来。', no: '“太急了。慢下来，或者停。”' },
          blind: { like: name + '自己合上眼，把看见交给你。', ok: name + '同意戴上眼罩，先问了一句能不能随时摘。', cool: name + '戴上了，手指却一直攥着你。', no: '“我不想看不见。这个不要。”' },
          ribbon: { like: name + '伸出手腕，丝带只绕了一圈活结。', ok: name + '同意用丝带，但要留能自己解开的余地。', cool: name + '让丝带落下，笑意却淡了。', no: '“别绑我。我说停，就要能立刻停。”' },
          feather: { like: name + '被羽毛扫过时轻轻笑出声。', ok: name + '接受这阵轻扫，肩头缩了一下。', cool: name + '觉得痒，兴致却没有起来。', no: '“拿走。这个我不喜欢。”' },
          vibe: { like: name + '按住那一点细颤，呼吸先乱了。', ok: name + '同意试用，但要你先问轻重。', cool: name + '接受了，身体却还紧着。', no: '“这个不要。换手，或者停。”' },
          expose: { like: name + '看了一眼远处的窗，还是把肩线交给夜色。', ok: name + '同意只露出一点，并且要你盯着对楼。', cool: name + '答应了，却把风衣重新拢紧。', no: '“这里不行。会被看见。停，或者回屋里。”' },
          bind: { like: name + '自己把腕子送过来：“系吧，留一点余地。”', ok: name + '同意束缚，但要先说好怎么解开。', cool: name + '伸出手，眼神却一直确认你的表情。', no: '“我不接受被绑。解开这个提议，或者停。”' },
          sm: { like: name + '点头：“可以。规则由我们一起定，喊停就停。”', ok: name + '同意更重一点的支配，但每一步都要再问。', cool: name + '应了，声音却没有热起来。', no: '“这种支配我不接受。换一种，或者停。”' },
          urine: { like: name + '想了想，还是点头：“可以。但你要先问清楚，我随时能停。”', ok: name + '同意试一次，条件是干净、自愿、随时能停。', cool: name + '勉强应下，事后一定会重新谈界限。', no: '“这个我不接受。不要再提，或者我们停。”' }
        };
        return (pack[actId] || {})[kind] || '';
      }
      // 关系越深，她越不一样：熟悉（1 次）→ 放得开（2 次）→ 离不开（4 次）
      const BOND_NAMES = ['', '熟悉了', '放得开了', '离不开了'];
      const BOND_THING = { bind: '那圈带子', sm: '那个没用上的词', expose: '对楼那扇窗', counter: '吧台的凉', sip: '那口酒', lid: '琴盖的颤', pedal: '那个不肯落的音', seat: '那张太窄的椅子', bet: '那局没打完的赌', mirror: '镜子里的我们', last: '最后那一下', blind: '那片黑', ribbon: '那条丝带', feather: '那片羽毛', vibe: '那点细颤', slow: '你那样慢', mid: '你不紧不慢的样子', fast: '你那样急' };
      const BOND = {
        lin: { meet: ['这次她没有等你开口，自己把袖口解开了，解完才想起来脸红：“……我记得你喜欢这样。”', '她牵起你的手，熟门熟路地放到自己腰上，像把一把尺放回原处。“从这里开始，”她说，“我量过了，最近。”', '门还没关严，她已经贴了上来，额头抵着你的肩：“我白天什么都没画成。满张纸，都是你。”'],
          recall: (z, x) => '“上次在' + z + '……”她声音很轻，“后来我一直在想' + x + '。想得把图都画反了。”',
          want: ['她捏着你的衣角，鼓足勇气才抬头：“今天……能不能听我一次？”', '“这回我不等你安排了。”她把你按坐下来，自己先红了耳朵，手却没有停，“我想要这个。”'],
          linger: ['她不再量了，闭着眼也知道你在哪儿。她的唇一路找下来，一处都没有走错。', '她把你的手拉到毛衣底下，按住，不许走：“这里没有画在图上，只有你知道。”', '她攀着你的肩，说了一个她从来不说的字：“还要。”说完，又说了一遍，一遍比一遍不讲道理。'],
          peak: '她不再是那卷需要人展开的图纸。她自己起身，自己推开一扇又一扇门，拉着你一间一间跑过去，把所有的灯全都打开。整栋房子亮得像要飞起来，而她站在最亮的地方，喊你的名字，一点也不怕回声。' },
        shen: { meet: ['她还是紧张，不过这次是笑着紧张的：“我今天没有带录音笔。我想，自己记就够了。”', '她踮脚搂住你的脖子，一口气亲了三下，才想起来问：“可以吗？”然后不等你答，又亲了一下。', '她把灯留着，直直地看着你，一颗一颗解自己的扣子：“以前我总关灯。现在，我想看着你看我。”'],
          recall: (z, x) => '“我现在一经过' + z + '就会脸热。”她把滚烫的脸贴在你颈边，“都怪' + x + '。”',
          want: ['她在你耳边说了一句话，说得太小声，你让她再说一次。她闭上眼，又说了一次，这回很清楚。', '“我列了一张单子。”她居然真的拿了出来，纸折得很小，“从第一条开始，好不好？”'],
          linger: ['她主动吻下来，吻得又深又认真，像要把以前没敢的都补上。', '你逗她，停在半路。从前她会忍着，现在她抓住你的手，自己带了过去。', '“我不躲了，”她喘得厉害，眼睛却亮得惊人，“你看，我全都学会了。……再来。”'],
          peak: '她早就学会了游泳，今晚她要往深处去。浪一个接一个地扑过来，她迎着，笑着，喊着，把你也一起拖进去。沉到最底下的时候，那里居然有光。她睁着眼睛，全都看见了。' },
        gu: { meet: ['“老规矩。”她把眼镜摘了，放进你胸前的口袋，“今天你保管。”', '她进门时已经把头发散了下来，边走边脱外套，一路丢到你脚边：“我今天推了两个会。你最好值得。”', '她从背后抱住你，下巴搁在你肩上，一句话都没有说。算计了一整天的人，在你这里，懒得再算了。'],
          recall: (z, x) => '“' + z + '那一笔，我复盘过了。”她的指尖在你胸口画着圈，“亏损的原因是' + x + '。建议……追加投入。”',
          want: ['“今晚有一项议程。”她扯松你的领口，“只有一项，不接受修改。”', '她咬着你的耳垂，把想要的一字一句说完，末了补了一句：“别让我说第二遍。我会说得更难听。”'],
          linger: ['她不再一笔一笔核对，整个人压过来，像把一辈子的存款一次取空。', '“这里，还有这里。”她抓着你的手，一处一处指给你看，像在移交全部的保险柜密码。', '你故意停下。她眼尾通红，一把按住你的手：“……你敢停，我就让你破产。”'],
          peak: '她不要账本了。她把它整个掀翻在地，数字哗啦啦滚得满屋都是，她踩着它们扑进你怀里。这一次没有盈亏，没有余额，只有两个人一起，痛痛快快地，把所有的明天都预支了。' },
        xu: { meet: ['她锁好门，检查一遍，又检查一遍，然后把钥匙放进你手里：“这次，你拿着。”', '“五分钟到了我会说。”她说。五分钟到的时候，她把表扔进了抽屉。', '她什么都没有检查。她径直走向你，边走边解风衣，像一个终于到家的人。'],
          recall: (z, x) => '“我去' + z + '查过，没有留下痕迹。”她停了停，“除了我脑子里。' + x + '，删不掉。”',
          want: ['“我有一个问题，”她靠近，“你只能用行动回答。”', '“今天是独家专访。”她把你逼到桌边，手指点着你的胸口，“题目我定，时长我定，次数，也我定。”'],
          linger: ['她吻你时不再听门外了。走廊里真有人走过，她只是把你搂得更紧。', '她把自己的手腕送到你唇边：“留一个。”从不肯留证据的人说，“留在这儿，我自己看。”', '“别管几点了。”她扣住你的后脑，不许你抬头，“今天的截稿时间，是天亮。”'],
          peak: '这一次她没有找标题，也没有标点。整篇都是一口气写下来的，没有分段，没有停顿，写到纸外面去，写到桌上、墙上、你的背上。写完她把笔一扔，仰面躺着笑：“一个字都不改。”' },
        jiang: { meet: ['她在琴凳上让出一半，拍了拍：“给你留的。”等你坐下，她干脆换了个地方坐，坐在你腿上。', '她哼着歌替你解扣子，每解一颗，换一个调，解到最后一颗，她忘了歌词。', '你一进门，她就把琴盖合上了：“今晚不弹给别人听了。”她捧住你的脸，“只给你一个人。”'],
          recall: (z, x) => '“我把' + z + '那晚写成了曲子。”她把谱子藏到身后，“里面有一段，专门写' + x + '。……弹不出来，一弹手就软。”',
          want: ['她牵着你的手，停在半路，红着脸说：“你猜，我想要哪一段？”没等你猜，她自己先说了。', '“以前总是问别人想听什么。”她跨坐上来，按住你的唇，“今天，我点歌。”'],
          linger: ['她不再漏掉你等的那个音了。她把它弹得又重又长，看着你的反应，笑得有点坏。', '你们已经太熟，像练过千百遍的四手联弹，谁也不用数拍子，就知道下一下落在哪里。', '她不再咬着唇忍了。每一声都放了出来，高的，低的，断断续续的，比她弹过的任何曲子都好听。'],
          peak: '她把整架琴都打开了。不是夜曲，是一场她从来不敢弹的、又快又疯的东西，左手追着右手，汗水滴在琴键上。弹到最高处，弦断了一根，她大笑着，没有停。' },
        su: { meet: ['她隔着老远就朝你晃酒瓶：“老位置，老口味。”走近了才压低声音，“老毛病，想你。”', '她连酒都懒得倒了，直接对着瓶口喝一口，喂给你：“省一道工序。咱俩谁跟谁。”', '她难得没有笑，把你拉进门就抱住，抱了很久。“没事，”她闷声说，“就是突然发现，我不想跟别人喝了。”'],
          recall: (z, x) => '“' + z + '那回，我记在酒单上了。”她眨眨眼，“年份：那一夜。余味：' + x + '。评分嘛……满分不够用。”',
          want: ['“今天店主特选，不许换。”她拽着你的皮带往里走，回头笑，“也不许剩。”', '她把你推进椅子里，俯身撑住扶手，酒香把你围得严严实实：“我想了一整天，想得口干舌燥。你，负责。”'],
          linger: ['她不玩花样了，捧住你的脸，吻得又凶又认真，像要把一整窖的好酒一夜喝光。', '她引着你的手，从系带到裙扣，一样一样教你怎么开她这一瓶。你早就会了，可她喜欢再教一次。', '“别停、别停。”她咬住你的肩头，手指在你背上抓出几道红，“谁停，谁是小狗……”'],
          peak: '这一瓶她藏了很多年，跟谁都没提过。今晚她自己把瓶塞咬开了。酒冲出来，淋了你们满头满脸，又甜又烈，烧得整座酒窖都在晃。她搂着你的脖子，醉得一塌糊涂：“完了，”她说，“这辈子戒不掉了。”' },
        wen: { meet: ['“我今天没有准备任何问题。”她把本子留在了门外，“只准备了我自己。”', '她一见你就笑了，伸手把你的衣领理好，又把它弄乱：“我以前劝别人克制。真是大言不惭。”', '她没有寒暄，直接把额头靠在你胸口。“说不出理由，”她说，“也不想找。抱我。”'],
          recall: (z, x) => '“我诊断过自己了。”她替你把一缕碎发拨开，“病因：' + z + '。症状：反复想起' + x + '。治疗方案……就是你。”',
          want: ['“通常是我问别人想要什么。”她握住你的手，慢慢往下带，“现在我告诉你，我想要什么。”', '她把每一个要求都说得清楚、平静、完整，像在念处方。只有耳根，红得不像话。'],
          linger: ['她睁着眼睛吻你。不是在观察，是舍不得闭上。', '“这里，慢一点。”“这里，重一点。”她教得很耐心，教到后来，话都说不成句了。', '她在你肩头咬了一口，不轻。“对不起，”她喘着笑，“……没有对不起。”'],
          peak: '没有玻璃，也没有记录的人了。她就是那场大火本身，烧掉了所有她替别人保管的秘密、所有得体的句子。火光里她仰起头，喊了出来，那声音又野又亮，她自己听见，愣了一下，然后笑着，又喊了一声。' },
        lu: { meet: ['她在门边站定，没有巡视，也没有报告，只是把外套递给你，像交班：“今晚归你。”', '她反手关上门，顺势把你困在门和自己之间，嘴角难得弯了一下：“抓到了。”', '她在你面前从不佩剑了。她走过来，低下头，把后颈露给你，像一头认了主人的猛兽。'],
          recall: (z, x) => '“' + z + '那次之后，我训练走神。”她面无表情，耳朵却红了，“原因是' + x + '。已自罚五十个俯卧撑。没有用。”',
          want: ['“我有请求。”她说得像在汇报工作，可说到一半，目光就从你的眼睛滑到了嘴唇。', '她单手把你抱起来，放到桌沿，双手撑在你身侧，一字一顿：“今天，我要先手。”'],
          linger: ['她不再试探距离，一步就进到最里面，稳、准、狠，吻得你往后仰，又被她一把捞了回来。', '你碰到她后颈，她整个人就低了下来，喉咙里滚出一声低低的、满足的声音，自己都没有察觉。', '“抱紧，”她哑着嗓子说，“别怕弄疼我。”停了一下，“……我喜欢。”'],
          peak: '她扔掉了剑，扔掉了门，扔掉了所有要守的东西，像一匹终于冲出围栏的马，载着你，在没有边界的原野上狂奔。风大得听不见彼此的声音，她却在风里一遍一遍地喊你，直到天边亮起来。' }
      };
      function bondOf(id) { return (state.bonds && state.bonds[id]) || { n: 0, last: null }; }
      function bondTier(id) { const n = bondOf(id).n; return n >= 4 ? 3 : n >= 2 ? 2 : n >= 1 ? 1 : 0; }
      // 放得开以后，原本勉强的也愿意试；她明确拒绝的，始终是拒绝
      function loosen(charId, kind) { return kind === 'cool' && bondTier(charId) >= 2 ? 'ok' : kind; }
      function heatOf(id) { return bondTier(id) >= 2 ? BOND[id] : HEAT[id]; }
      function bondGreeting(n, char) {
        const tier = bondTier(char.id), b = bondOf(char.id);
        if (!tier || !willing(n)) return;
        if (n.step === 1) { n.dialogue = BOND[char.id].meet[tier - 1]; n.expr = ['还记得上一次', '熟稔地靠近你', '眼里只有你'][tier - 1]; return; }
        if (n.step !== 2) return;
        const last = b.last;
        if (last && ROOMS[last.zone]) n.dialogue = BOND[char.id].recall(ROOMS[last.zone].name, BOND_THING[last.scene] || BOND_THING[last.toy] || BOND_THING[last.pace] || '你的手');
        if (tier >= 2) {
          const likes = [...ACT_PREF[char.id].like, ...MORE_PREF[char.id].like].filter(x => applySceneBias('like', x) === 'like'), pool = likes.filter(x => !last || x !== last.act);
          n.wish = (pool.length ? pool : likes)[b.n % Math.max(1, (pool.length ? pool : likes).length)] || null;
          if (n.wish) n.dialogue += '\n' + BOND[char.id].want[tier - 2];
        }
      }
      function deepenBond(n, char) {
        const old = bondTier(char.id), b = bondOf(char.id);
        const counted = char.bondKey === phaseIndex() && n.rounds !== 2;
        state.bonds = Object.assign({}, state.bonds, { [char.id]: { n: b.n + (counted ? 0 : recalls(char.id) && !b.n ? 2 : 1), last: { zone: state.player.zone, act: n.act, pace: n.pace || null, toy: n.toy || null, scene: n.scene || null } } });
        char.bondKey = phaseIndex();
        const now = bondTier(char.id);
        if (now > old) { addLog('【亲近】' + char.name + '和你' + BOND_NAMES[now] + '。', 'info'); addMemory(char.id, '她和你' + BOND_NAMES[now] + '。'); }
      }

      // 还不肯开口的人，先靠近一点：每个时段一次，三段渐渐越界的小动作
      const WARM = {
        lin: ['你替她按住图纸的一角。她画线，你不说话。画到一半，她的小指碰到你的，没有挪开。', '她请你帮忙扶尺。尺子很短，两个人只好站得很近。她量完了，忘了说可以松手。', '她踮脚去够高处的图册，你从身后替她拿下来。她没有转身，后背轻轻靠了你一下，像在试一面墙稳不稳。'],
        shen: ['你陪她看完一本画册，谁也没有翻得太快。合上的时候，她小声说：“刚才那页，你看了我两次。”', '她把外套分你一半，说是怕你冷。你们挤在同一扇窗前，她的膝盖贴着你的，烫得很。', '她替你理袖口，理了很久。你低头看她，她抬头，离得那样近，两个人都忘了袖口早就理好了。'],
        gu: ['你替她倒了一杯水，没有问她在算什么。她抬眼看你：“不打听？”停了停，把旁边的椅子推了出来。', '她把一支笔递给你，指尖在你掌心多停了一秒。“手滑。”她面不改色地说。', '她让你替她摘下项链，说自己够不着搭扣。你的呼吸落在她颈后，她望着窗上的倒影，看你解了多久。'],
        xu: ['你坐在她能看见门的那一侧，把后背留给走廊。她看了你一会儿，把录音笔关了。', '走廊有人经过，她一把将你拉到帘子后面。人走远了，她抓着你衣襟的手还没有松。', '她搜你的身，说是例行。搜得很仔细，从衣领到腰侧，最后什么也没找到，耳朵却红了：“……下次还要查。”'],
        jiang: ['你坐在琴凳另一头，听她弹完一整首。她弹错了一个音，因为你的腿碰到了她的。', '她教你一个和弦，把手指覆在你的手指上，一根一根按下去。音散了，她的手还在。', '她说裙子后面的扣子松了一颗，请你扣上。你扣好了，她却轻声说：“……好像还是松的。”'],
        su: ['她考你酒，蒙上你的眼睛，喂你三口。第四口不是酒，是她沾了酒的指尖。', '她教你怎么拿杯子，站在你身后，下巴搁在你肩上：“手腕松一点。……人也松一点。”', '她赤着脚踩上你的脚背，说地上凉。你们就这样在没有音乐的地方，慢慢晃了一支舞。'],
        wen: ['你们对坐着，约好谁都不说话。五分钟后她先笑了：“你的眼睛话很多。”', '她给你看手相，指尖顺着纹路慢慢走，走完了，又从头走了一遍。“刚才没看清。”她说。', '她让你躺在她膝上，替你按太阳穴。你睁开眼，发现她一直在看你的唇，而她没有假装没看。'],
        lu: ['你陪她走完一圈夜巡，没有多话。走到尽头，她忽然说：“两个人走，这条路短一些。”', '她教你一招脱身的手法，扣住你的手腕，贴得很近。“挣开。”她说。你没有挣。她也没有再催。', '她肩上旧伤犯了，把衣领拉下一侧，让你替她上药。药上完了，她没有把衣领拉回去。']
      };
      function canWarm(c) { return !c.restrained && !c.craving && c.warmKey !== phaseIndex() && bondTier(c.id) === 0 && evaluateCompliance(c, [], false) < 62; }
      function warmUp(charId) {
        const c = getChar(charId);
        if (!c || busy() || c.zone !== state.player.zone || !canWarm(c) || !advanceMinutes(20)) return;
        const k = Math.min(2, c.warmed || 0);
        c.warmKey = phaseIndex(); c.warmed = k + 1;
        gainTrust(c, 7 + k); gainDep(c, 4 + k); c.alert = clamp100(c.alert - 12);
        addLog('你陪' + c.name + '待了一会儿，她放松了些。', 'info'); playTone('ok');
        closeSheet('sheetAction'); saveState(); renderUI();
        showMoment(artPair(c.id, 1), c.name, dayText(WARM[c.id][k]), null, true);
      }
      // 白天亲近时，文字里的“今晚”换成“今天”
      function dayText(s) { return state.phase === 'day' ? String(s).replace(/今晚/g, '今天') : s; }
      // ===== 私密话题：独处时，把想要的和不要的说清楚 =====
      // 各分两段：先谈「想要什么」（信任 50），亲近过以后再谈「之后」（信任 55）。
      const PRIVATE_TALKS = {
        lin: {
          want: { title: '图上没有的房间', text: '她把图纸推到一边，给你留出半张椅子。“我一直在想，你靠近我的时候，是在看我，还是在找一扇门。”她说，“如果是门，我想知道你打算什么时候走。”',
            opts: [
              ['“我在看你。你可以只让我走到这里。”', '+信任', '她看了你很久，把最上面那张图纸翻过去，露出背面一行很小的字：今天不画出口。你没有再靠近，她反而把椅子往你这边挪了挪。', { t: 7, a: -4 }],
              ['“我想进去。但钥匙在你手里。”', '+信任 · +依赖', '她把一枚并不存在的钥匙放进你掌心，郑重得像真的。“那说好了，”她合上你的手指，“我不锁门，你也不要替我决定哪一间能进。”', { t: 4, d: 5 }],
              ['“你怎么想都行，先让我看看。”', '她会退开', '她把图纸重新拉回自己面前，笑了一下，笑意没有到眼睛。“这句话，我听过。”她说，“通常下一句就是，别扫兴。”', { t: -2, a: 6 }]
            ] },
          after: { title: '承重墙', text: '她安静了很久，忽然问：“刚才那一下，你是真的想要我，还是因为我刚好没有躲？”她的手指停在你手背上，没有继续，也没有收回。',
            opts: [
              ['“因为是你。你躲不躲，我都会停下来问。”', '+信任', '她把头靠过来，很轻地碰了一下你的肩。“那就好。”她说，“房子要有承重墙，人也是。你刚才问了，我就敢把重量放下来一点。”', { t: 7, a: -3 }],
              ['“我想要你，也想要你随时能推开我。”', '+信任 · +依赖', '她反手扣住你的手指，力气用得很认真。“记住这句。”她说，“不是因为我不相信，是因为我想在明天还记得。”', { t: 4, d: 5 }],
              ['“你现在才问，是不是有点晚？”', '她会沉默', '她收回手，替你理了理衣领，动作温柔得近乎客气。“不晚。”她说，“只是下次，希望你在我还没开口的时候就问。”', { t: -2, a: 5 }]
            ] }
        },
        shen: {
          want: { title: '关掉录音', text: '她把录音笔放到你们中间，按了停止键。“有时候我不知道，自己是真的想要，还是因为你问了，我才不好意思说不要。”她看着你，“你能不能……也问问我没说出口的那部分？”',
            opts: [
              ['“可以。你犹豫的时候，我就当你在说先别动。”', '+信任', '她眼睛一下就红了，却笑起来。“那我可能会犹豫很多次。”你说没关系。她把录音笔推远了一点，往你这边靠过来。', { t: 7, a: -4 }],
              ['“我会问。你也要答应我，不用只用笑来回答。”', '+信任 · +依赖', '她很认真地点头，过了两秒又摇头。“我可能做不到那么快。”她说，“但你问的时候，我会努力出声。”', { t: 4, d: 5 }],
              ['“你想太多了，跟着感觉走。”', '她会僵住', '她点点头，把录音笔拿回去，按在掌心里。“也许吧。”她说。那一晚后来她都很配合，只是再也没有主动开口。', { t: -2, a: 6 }]
            ] },
          after: { title: '没有录下来的那一段', text: '她把外套裹紧，像是忽然有点冷，又像只是想找点事做。“刚才有一瞬间，我脑子里什么都没有。”她说，“不是害怕。是忽然很安心。会不会……不太正常？”',
            opts: [
              ['“很正常。你不用一直清醒，也不用一直乖。”', '+信任', '她把脸埋进你颈侧，呼吸慢慢匀了。“那就好。”她说，“我刚才差点想道歉，幸好你先说了。”', { t: 7, a: -4 }],
              ['“那一段不录，也不讲给别人听。只留给我们。”', '+信任 · +依赖', '她抬眼看你，像确认一件很重要的事，然后真的笑了一下。“只留给我们。”她重复，“不是证据，是回忆。”', { t: 4, d: 5 }],
              ['“你终于肯放开了。”', '她会收紧', '她笑了一下，拉好外套。“也许吧。”她说。那个笑容很乖，你后来才想起，她最害怕的时候也是这样笑。', { t: -2, a: 5 }]
            ] }
        },
        gu: {
          want: { title: '不入账的一项', text: '她摘下眼镜，擦得很慢。“我这辈子很少做不划算的事。”她说，“可我发现，我想要你靠近的时候，根本不在乎自己会亏多少。这让我有点……不高兴。”',
            opts: [
              ['“那就先不算账。你只想被抱着的时候，可以只说想。”', '+信任', '她看了你一会儿，把眼镜放到够不到的地方。“批准。”她说，“还有，刚才那句不算你趁虚而入，算我自己签的字。”', { t: 7, a: -4 }],
              ['“我在乎。你亏了，我会想办法让你知道自己没有白给。”', '+信任 · +依赖', '她笑出声，往你怀里靠了一点。“这句话漏洞很多。”她说，“但我今晚不审计。”', { t: 4, d: 5 }],
              ['“你也有愿意不谈条件的时候？”', '她会算清', '她把眼镜戴回去，镜片后的眼神恢复了冷静。“有。”她说，“但不是被这样取笑的时候。”', { t: -2, a: 5 }]
            ] },
          after: { title: '两清', text: '她靠着你，过了很久才开口：“我刚才有一个很可怕的念头。我想把这一晚从账上划掉，不记你欠我，也不记我欠你。”她顿了顿，“可那样我就没有理由再找你了。”',
            opts: [
              ['“你不需要理由。想来，就来。”', '+信任', '她闭上眼，嘴角动了一下。“这句话成本很高。”她说，“我收下了。还有，我可能很快就会来。”', { t: 7, a: -3 }],
              ['“那就留一笔最小的账，记我欠你一个明天。”', '+信任 · +依赖', '她真的拿笔记了下来，写完又推到你面前。“要你亲自签。”她说。你签完，她把那页纸折得很小，收进了贴身的口袋。', { t: 4, d: 6 }],
              ['“你终于舍得吃亏了。”', '她会翻篇', '她笑了一下，翻身把灯调亮。“是舍得。”她说，“但不是舍得被你这样说。”', { t: -2, a: 5 }]
            ] }
        },
        xu: {
          want: { title: '不发表的部分', text: '她把手机扣在桌上，屏幕朝下。“我有一个职业病，别人越靠近，我越想确认他值不值得信任。”她看着你，“可我现在不想确认了。我只是想要你抱我。这个理由够不够？”',
            opts: [
              ['“够。今晚不问来源，也不问动机。”', '+信任', '她盯着你，像在等这句话露出破绽，最后却先移开了视线。“成交。”她说，声音低得几乎听不见，“还有，刚才那句不是套话。”', { t: 7, a: -4 }],
              ['“够。但你要告诉我，什么时候又想做记者了。”', '+信任 · +依赖', '她点头，往你怀里靠。“我会说。”她想了想，又补了一句，“现在不是。现在我只是许诺。”', { t: 4, d: 5 }],
              ['“先让我看看你有多想要。”', '她会后退', '她把手机拿回来，打开了录音。“抱歉。”她说，“这种话我需要留档。”语气像在开玩笑，眼神却不是。', { t: -2, a: 6 }]
            ] },
          after: { title: '无可奉告', text: '她用风衣裹住自己，也裹住你，过了很久才说：“我以前以为，亲密就是终于掌握了一个人的秘密。”她看着雨，“现在我不想掌握。我想被允许留下。”',
            opts: [
              ['“你不用靠秘密留下。门没有锁。”', '+信任', '她没说话，只是把风衣又拢紧了一点。过了很久，她说：“这句话我会记住。不是为了写，是因为我需要。”', { t: 7, a: -4 }],
              ['“那就留到天亮。天亮以后，再由你决定。”', '+信任 · +依赖', '她摇头，又点头。“你很会给人留退路。”她说，“可这次我不想找退路，我想找个理由。”', { t: 4, d: 5 }],
              ['“你也会有不想追问的时候？”', '她会收回报导脸', '她把风衣拉好，恢复了那种无懈可击的笑。“会。”她说，“只是你好像不太喜欢这个答案。”', { t: -2, a: 5 }]
            ] }
        },
        jiang: {
          want: { title: '不是伴奏', text: '她把琴盖合上，屋里忽然安静。“我总怕自己停下来，别人就走了。”她说，“所以有时候你一靠近，我就想做点什么，像弹一首你点过的曲子。”她看着你，“可今天我有点想知道，不弹的时候，你还会不会留下。”',
            opts: [
              ['“会。你不用靠做得好，换我留下。”', '+信任', '她低下头，很久没有出声。再抬起来的时候，眼眶是红的，她却笑得很好看。“那我今天可以弹错一个音吗？”你说可以。她说：“那我可能弹错很多个。”', { t: 7, a: -4 }],
              ['“留下。但你也得告诉我，哪一下是你自己想要的。”', '+信任 · +依赖', '她想了想，牵起你的手，放到琴盖上。“现在。”她说，“现在我想让你握着，不是让我弹。”', { t: 4, d: 5 }],
              ['“你弹什么，我就喜欢什么。”', '她会继续弹', '她笑了笑，重新打开琴盖。“那我弹一首长的。”她说。你后来才听出来，那首曲子一直没有结束。', { t: -2, a: 5 }]
            ] },
          after: { title: '休止符', text: '她靠在琴边，指尖无意识地打着拍子，打到一半停住。“刚才我有一瞬间很害怕。”她说，“怕你发现，其实我没有那么熟练，也没有那么懂事。”',
            opts: [
              ['“那就慢一点，弹错了也不用重来。”', '+信任', '她把脸埋进你掌心，笑了一下。“你真的不打算走？”她问完，又自己回答，“好，我不问第二遍。”', { t: 7, a: -4 }],
              ['“我喜欢的是你，不是你弹得有多好。”', '+信任 · +依赖', '她抱住你，抱得很紧，像终于可以把一个音弹完。“再说一遍。”她说，“这次我会记住。”', { t: 4, d: 6 }],
              ['“你也有不熟练的时候？”', '她会笑着带过', '她把琴凳转开，背对着你笑了一声。“有啊。”她说，“不过你应该不会想听。”', { t: -2, a: 5 }]
            ] }
        },
        su: {
          want: { title: '醒着喝', text: '她摇着杯子，酒却一口没喝。“我喝了酒，胆子会大一点，第二天也可以说自己喝多了。”她把杯子放下，“今晚我想醒着。想要就是想要，明天也不改口。”',
            opts: [
              ['“好。今晚都算数，不用拿酒做借口。”', '+信任', '她看着你，慢慢笑了，笑意从眼睛里漫出来。“这句最要命。”她说，“比酒还上头。不过我醒着，我记得。”', { t: 7, a: -4 }],
              ['“那我也醒着。你停，我就停。”', '+信任 · +依赖', '她举杯碰了碰你的杯沿，没喝，只闻了一下。“这句我收下了。”她说，“你最好也记得。”', { t: 4, d: 5 }],
              ['“你平时不都挺大方的？”', '她会仰头喝尽', '她真的喝了一口，笑得比刚才更亮。“是挺大方。”她说，“所以你别把我的大方，当成不用问。”', { t: -2, a: 5 }]
            ] },
          after: { title: '瓶底', text: '她侧躺着，手指在你掌心慢慢画圈。“我最怕的是，第二天醒来，大家又都装作什么都没发生。”她说，“尤其是你。”',
            opts: [
              ['“不会。明天我还会记得，也还会问你想不想。”', '+信任', '她闭上眼，笑了一下。“那就好。”她说，“我这人看起来不怕冷，其实也怕第二天没人认账。”', { t: 7, a: -4 }],
              ['“那明天一起吃早饭。谁也不许装不认识。”', '+信任 · +依赖', '她睁开眼，认真地想了一下。“要热的。”她说，“还有，我要坐在你旁边，不是你对面。”', { t: 4, d: 6 }],
              ['“你也会怕这个？”', '她会转开话题', '她笑起来，伸手去拿酒。“怕啊。”她说，“不过你问得这么惊讶，我忽然不想说了。”', { t: -2, a: 5 }]
            ] }
        },
        wen: {
          want: { title: '不做记录', text: '她把笔记本合上，推到一边。“我能说出你为什么靠近我，也能说出我自己为什么回应。可那些解释都没有用。”她看着你，“今晚我不想分析。你能不能别让我把每一种感觉都解释清楚？”',
            opts: [
              ['“可以。不想说的时候，就只用告诉我停或继续。”', '+信任', '她看了你一会儿，肩膀慢慢松下来。“好。”她说，“那现在是继续。不是因为任何原因。”', { t: 7, a: -4 }],
              ['“但你要答应我，难过的时候别把自己当成病例。”', '+信任 · +依赖', '她笑了一下，眼神有点软。“你这句话很不专业。”她说，“但很有效。我记下了，不写进本子。”', { t: 4, d: 5 }],
              ['“你不是一直最懂自己吗？”', '她会重新打开笔记本', '她把本子拿回来，翻开空白的一页。“是。”她说，“所以我现在需要记下来，免得明天又替你找理由。”', { t: -2, a: 6 }]
            ] },
          after: { title: '两个人称', text: '她躺着没有动，过了很久才说：“刚才我一直在观察自己，观察自己有没有失控，有没有把依赖当成喜欢。”她停了一下，“后来我发现，观察本身也在让我离你很远。”',
            opts: [
              ['“那就回来一点。不用解释，先抱着。”', '+信任', '她没有回答，只是往你怀里靠了靠。“这次不是移情。”她轻声说，“至少，我想自己决定它是。”', { t: 7, a: -4 }],
              ['“喜欢和依赖可以都有，不必急着给它改名。”', '+信任 · +依赖', '她睁开眼，认真看了你一会儿。“你可以去做咨询师了。”她说完又摇头，“不，你还是留在这里比较好。”', { t: 4, d: 6 }],
              ['“所以你到底喜不喜欢我？”', '她会重新分析', '她安静了一下。“这是个好问题。”她说，“但你现在问，我只能给你一个很长的回答。”', { t: -2, a: 4 }]
            ] }
        },
        lu: {
          want: { title: '换防', text: '她站在门边，检查过门锁，才走回来。“我可以接受把背后交给你。”她说，“但有一件事得先说清楚：我允许你靠近，不等于我允许你替我决定。哪一天我说停，你就要停。”',
            opts: [
              ['“当然。你说停，我就停；你说慢，我就慢。”', '+信任', '她盯着你，像在确认一道命令有没有漏洞，最后点了点头。“复述正确。”她说，声音却低了下去，“那现在……不用站那么远。”', { t: 7, a: -4 }],
              ['“你也可以把主动权拿回去，随时。”', '+信任 · +依赖', '她走近一步，替你整了整衣领。“这句话才合格。”她说，“不是你赏给我的，是我们之间一直有。”', { t: 4, d: 5 }],
              ['“你这么不放心，那还来找我？”', '她会退回门边', '她真的退了一步，拉开门，又停住。“是我不放心。”她说，“但更不放心的是，你竟然觉得这两件事冲突。”', { t: -2, a: 6 }]
            ] },
          after: { title: '交班', text: '她把你的手拉到自己腰后，环住，像把一件装备固定好。“我刚才走神了。”她说，“只有几秒。没有听见走廊，也没有看门。”她停了一下，“奇怪，我没有觉得危险。”',
            opts: [
              ['“那几秒我在。你可以不用一直守着。”', '+信任', '她把额头抵在你肩上，很轻地呼出一口气。“五秒。”她说，“下次可以延长到十秒。”', { t: 7, a: -4 }],
              ['“以后换我守一会儿，你休息。”', '+信任 · +依赖', '她笑了一下，真的闭上眼。“批准。”她说，“但先说清楚，我不是认输，是换防。”', { t: 4, d: 6 }],
              ['“你也有失职的时候。”', '她会立刻清醒', '她睁开眼，松开你的手。“有。”她说，“所以我不拿它开玩笑。”', { t: -2, a: 5 }]
            ] }
        }
      };

      function privateTalkStage(c) {
        const d = (state.privateTalks || {})[c.id] || {};
        if (!d.want && c.trust >= 50) return 'want';
        if (d.want && !d.after && bondTier(c.id) >= 1 && c.trust >= 55) return 'after';
        return null;
      }
      function privateTalkOffer(c) {
        const stage = c && !c.restrained ? privateTalkStage(c) : null;
        if (!stage || c.zone !== state.player.zone) return null;
        return { stage, ok: !busy() && state.minutes < PHASE_LIMIT && alone(c) };
      }
      function openPrivateTalk(charId) {
        const c = getChar(charId), stage = privateTalkStage(c || {});
        if (!c || !stage || !privateTalkOffer(c).ok || !advanceMinutes(15)) return;
        const L = PRIVATE_TALKS[charId][stage];
        closeSheet('sheetAction');
        showMoment(artPair(charId, stage === 'after' ? 3 : 2), c.name + ' · ' + L.title, L.text, null, true);
        momentOptions(L.opts.map(([label, note, reply, effect]) => [label, note, () => {
          state.privateTalks = state.privateTalks || {};
          state.privateTalks[charId] = Object.assign({}, state.privateTalks[charId], { [stage]: true });
          gainTrust(c, effect.t || 0); gainDep(c, effect.d || 0); c.alert = clamp100(c.alert + (effect.a || 0));
          if ((effect.t || 0) > 0) addMemory(charId, '和你在独处时谈过「' + L.title + '」');
          addLog('【私密话题】' + c.name + ' · ' + L.title + '。' + (effect.t < 0 ? '她把话收了回去。' : '有些话只在你们之间说了。'), effect.t < 0 ? 'warn' : 'info');
          playTone(effect.t < 0 ? 'warn' : 'ok'); saveState(); renderUI();
          showMoment(artPair(charId, stage === 'after' ? 3 : 2), c.name, reply, null, true);
          momentOptions([['收下这一刻', '', () => closeSheet('moment')]]);
        }]));
      }
      // ===== 更多动作、节奏与道具：亲近，但不露骨 =====
      // 都要先问她，随时可以停。喜好和现有动作一样分为合意 / 可接受 / 勉强 / 拒绝。
      MORE_ACTS.push(
        { id: 'hands', label: '牵手', hint: '十指' },
        { id: 'brush', label: '梳发', hint: '发梢' },
        { id: 'lean', label: '依偎', hint: '肩头' },
        { id: 'dance', label: '慢舞', hint: '半步' }
      );
      PACES.push(
        { id: 'pause', label: '停一停', hint: '先说话' },
        { id: 'follow', label: '随她', hint: '她来定' }
      );
      TOYS.push(
        { id: 'blanket', label: '毯子', hint: '裹住' },
        { id: 'candle', label: '烛光', hint: '暖一点' },
        { id: 'music', label: '音乐盒', hint: '轻声' }
      );

      // 每人对新增项的态度；未列出的按「可接受」处理
      const SOFT_PREF = {
        lin:   { hands: 'like', brush: 'ok', lean: 'like', dance: 'ok', pause: 'like', follow: 'like', blanket: 'like', candle: 'ok', music: 'ok' },
        shen:  { hands: 'like', brush: 'like', lean: 'like', dance: 'cool', pause: 'like', follow: 'cool', blanket: 'like', candle: 'like', music: 'ok' },
        gu:    { hands: 'ok', brush: 'cool', lean: 'cool', dance: 'like', pause: 'ok', follow: 'like', blanket: 'ok', candle: 'ok', music: 'cool' },
        xu:    { hands: 'ok', brush: 'no', lean: 'cool', dance: 'cool', pause: 'like', follow: 'ok', blanket: 'ok', candle: 'cool', music: 'ok' },
        jiang: { hands: 'ok', brush: 'like', lean: 'like', dance: 'like', pause: 'like', follow: 'like', blanket: 'ok', candle: 'like', music: 'like' },
        su:    { hands: 'ok', brush: 'ok', lean: 'ok', dance: 'like', pause: 'cool', follow: 'like', blanket: 'cool', candle: 'like', music: 'ok' },
        wen:   { hands: 'like', brush: 'ok', lean: 'like', dance: 'ok', pause: 'like', follow: 'ok', blanket: 'ok', candle: 'like', music: 'like' },
        lu:    { hands: 'cool', brush: 'no', lean: 'ok', dance: 'like', pause: 'ok', follow: 'like', blanket: 'cool', candle: 'ok', music: 'ok' }
      };
      Object.entries(SOFT_PREF).forEach(([id, table]) => {
        Object.entries(table).forEach(([act, kind]) => {
          const dst = MORE_ACTS.some(x => x.id === act) ? MORE_PREF : PACES.some(x => x.id === act) ? PACE_PREF : TOY_PREF;
          if (dst[id] && dst[id][kind]) dst[id][kind].push(act);
        });
      });

      // 每项四种反应：like 合意 / ok 可接受 / cool 勉强 / no 拒绝
      const SOFT_REACT = {
        hands: { like: n => n + '把手指一根根嵌进你的指缝，握紧，才抬头看你。', ok: n => n + '让你牵着，掌心有一点潮。', cool: n => n + '任你牵着，手指却没有回握。', no: () => '“先别牵。换一种，或者停。”' },
        brush: { like: n => n + '闭上眼，让你把发丝一缕一缕梳顺，肩慢慢松了。', ok: n => n + '偏了偏头，由你梳了几下。', cool: n => n + '忍着，直到你放下梳子才吐出一口气。', no: () => '“别碰我的头发。换一种，或者停。”' },
        lean: { like: n => n + '把头靠在你肩上，呼吸一点点慢下来。', ok: n => n + '靠了一会儿，像在试这个位置稳不稳。', cool: n => n + '靠着，身体却一直没有放松。', no: () => '“先别靠。我想自己坐一会儿。”' },
        dance: { like: n => n + '把手放进你的手里，半步半步地跟你转，裙摆擦过你的膝。', ok: n => n + '跟着你晃了几步，踩到你脚尖，自己先笑了。', cool: n => n + '跟着转了一圈，就停下来：“我不太会这个。”', no: () => '“我不跳。换一种，或者停。”' },
        pause: { like: () => '她松了一口气：“谢谢你停下来。我想先说几句话。”', ok: () => '她点点头，愿意先停一停，把话说开。', cool: () => '她应了，却像觉得这样会让气氛凉下来。', no: () => '“不用停。我没事，继续或者结束，都可以。”' },
        follow: { like: () => '她握住你的手，一点点带着节奏：“就这样，我来。”', ok: () => '她愿意自己定节奏，但要你一直看着她。', cool: () => '她勉强接过主导，眼神却在找你的回应。', no: () => '“我不想自己定。你来，或者停。”' },
        blanket: { like: n => n + '把毯子拉过来，裹住你们两个，只露出两双眼睛。', ok: n => n + '接过毯子，披在肩上，往你这边靠了一点。', cool: n => n + '披上，又很快拿开：“有点热。”', no: () => '“不要毯子。我想看清周围。”' },
        candle: { like: n => n + '看着烛火，轻声说：“这样的光，我愿意多待一会儿。”', ok: n => n + '把烛火拨亮一点，影子在墙上晃了晃。', cool: n => n + '看了一眼烛光，下意识往阴影里退了半步。', no: () => '“关掉火。我不喜欢这么亮的地方。”' },
        music: { like: n => n + '听着那几个音，脚尖不自觉地跟着点：“这首我记得。”', ok: n => n + '把音乐盒托在手心，听到最后一个音才抬头。', cool: n => n + '听了一会儿，眉头轻轻皱起来：“有点吵。”', no: () => '“关掉吧。我想听雨声。”' }
      };

      // 房间和昼夜会改变她的感受：合适的地方更合意，不合适的地方更勉强。只调整一档，不会把拒绝变成同意，也不会制造新的拒绝。
      const SOFT_ROOM = {
        candle:  { up: { zones: ['living', 'study', 'balcony', 'music', 'bar'], phase: 'night' }, down: { phase: 'day' } },
        blanket: { up: { zones: ['rooftop', 'garden', 'balcony', 'pool'], phase: 'night' }, down: { zones: ['gym', 'kitchen'] } },
        dance:   { up: { zones: ['music', 'living'] }, down: { zones: ['gym', 'basement'] } },
        music:   { up: { zones: ['music', 'study', 'living'] }, down: { zones: ['gaming', 'gym'] } },
        hands:   { up: { privacy: 'private' }, down: { privacy: 'public', phase: 'day' } },
        lean:    { up: { privacy: 'private' }, down: { privacy: 'public', phase: 'day' } },
        brush:   { up: { zones: ['balcony', 'study'] } }
      };
      function softFit(actId) {
        const rule = SOFT_ROOM[actId];
        if (!rule) return null;
        const room = ROOMS[state.player.zone], phase = state.phase;
        const match = r => !!r && (!r.zones || r.zones.includes(room.id)) && (!r.phase || r.phase === phase) && (!r.privacy || r.privacy === room.privacy);
        if (match(rule.up)) return 'up';
        if (match(rule.down)) return 'down';
        return null;
      }
      function softShift(kind, fit) {
        if (!fit || kind === 'no') return kind;
        if (fit === 'up') return kind === 'cool' ? 'ok' : kind === 'ok' ? 'like' : kind;
        return kind === 'like' ? 'ok' : kind === 'ok' ? 'cool' : kind;
      }

      // 同一套选择、偏好和回应规则。未列为喜欢、勉强或拒绝的角色默认接受。
      function addSharedOption(list, prefs, item, likes, cool, refuses, fit, lines) {
        list.push(item);
        for (const [id, table] of Object.entries(prefs)) {
          const kind = refuses.includes(id) ? 'no' : likes.includes(id) ? 'like' : cool.includes(id) ? 'cool' : 'ok';
          table[kind].push(item.id);
        }
        SOFT_ROOM[item.id] = fit;
        SOFT_REACT[item.id] = {
          like: name => name + lines[0], ok: name => name + lines[1],
          cool: name => name + lines[2], no: () => lines[3]
        };
      }
      addSharedOption(PACES, PACE_PREF, { id: 'sync', label: '同拍', hint: '一起数' },
        ['lin', 'shen', 'wen'], ['su'], [], { up: { zones: ['music', 'gym'] } },
        ['数到三就笑了。你们连笑声都落在同一拍。', '跟着数了四拍，轻轻点头。', '总要等你半拍，渐渐走了神。', '“我不想跟着数。”']);
      addSharedOption(PACES, PACE_PREF, { id: 'alternate', label: '轮流', hint: '一人一拍' },
        ['gu', 'lu', 'su'], ['lin'], ['xu'], { up: { zones: ['gaming', 'living'] } },
        ['抢先打了两下响指：“这次你来接。”', '学着你的拍子，又还了你一拍。', '接了两回，似乎不太习惯。', '“别让我接拍，我会紧张。”']);
      addSharedOption(PACES, PACE_PREF, { id: 'restbeat', label: '留白', hint: '静几秒' },
        ['xu', 'wen', 'jiang'], ['gu', 'lu'], [], { up: { zones: ['study', 'garden'] } },
        ['在安静里开了口：“刚才那句话，我其实想了很久。”', '静静等了几秒，示意你继续。', '忍不住去看墙上的钟。', '“我不喜欢这样的沉默。”']);

      addSharedOption(TOYS, TOY_PREF, { id: 'earbuds', label: '耳机', hint: '一人一边' },
        ['shen', 'jiang'], ['lu'], ['gu'], { up: { zones: ['music', 'gaming'] }, down: { zones: ['pool'] } },
        ['把左耳留给你：“听，左边藏了一段和声。”', '接过一边耳机，把音量调低。', '试戴了一下，没等到副歌就摘了。', '“我不习惯和人共用耳机。”']);
      addSharedOption(TOYS, TOY_PREF, { id: 'paper', label: '便签', hint: '写句话' },
        ['lin', 'xu', 'wen'], ['su'], [], { up: { zones: ['study'] }, down: { zones: ['pool'] } },
        ['折好便签递给你，背面还有一行小字：“明天也见。”', '写了一行，把笔递回来。', '在纸角画了个圈，迟迟没落笔。', '“我不想留下字迹。”']);
      addSharedOption(TOYS, TOY_PREF, { id: 'handwarmer', label: '暖手袋', hint: '暖手' },
        ['shen', 'wen'], ['lu'], [], { up: { phase: 'night' }, down: { zones: ['gym'] } },
        ['把暖手袋往中间挪了挪：“你也冷吧？”', '捧着暖手袋，肩膀慢慢放松。', '嫌有点热，很快就放下了。', '“不用，我不冷。”']);
      addSharedOption(TOYS, TOY_PREF, { id: 'prism', label: '棱镜', hint: '找光斑' },
        ['xu', 'gu', 'lin'], ['su'], [], { up: { phase: 'day' }, down: { zones: ['basement'] } },
        ['转了转棱镜，把一小道彩虹送到你掌心。', '迎着光看了一会儿。', '眯起眼睛，躲开了亮斑。', '“眼睛不舒服，收起来吧。”']);
      addSharedOption(TOYS, TOY_PREF, { id: 'cards', label: '问答卡', hint: '抽一张' },
        ['lu', 'su', 'gu'], ['shen'], ['xu'], { up: { zones: ['bar', 'living'] } },
        ['抽走最上面那张：“如果今晚能重来，你会先找谁？”', '看完题目，挑了个简单的回答。', '翻过一张，又把它扣了回去。', '“别抽了，我不想被提问。”']);

      addSharedOption(SCENES, SCENE_PREF, { id: 'rainwatch', label: '听雨', hint: '声响 −5', noise: -5, rooms: ['study', 'living', 'balcony', 'music'] },
        ['lin', 'shen', 'wen'], ['su'], [], { up: { phase: 'night' } },
        ['指着玻璃上并在一起的两滴雨：“看，它们碰到了。”', '安静听着雨打窗沿。', '听了一阵，又看向屋里。', '“今天不想听雨。”']);
      addSharedOption(SCENES, SCENE_PREF, { id: 'lights', label: '数灯火', hint: '看远处', rooms: ['rooftop', 'balcony', 'garden'] },
        ['jiang', 'xu'], ['gu'], [], { up: { phase: 'night' }, down: { phase: 'day' } },
        ['数到第七盏时停了：“以前我家也亮着这样的灯。”', '跟你一起找最远的那盏灯。', '只数了三盏就分了心。', '“我想离边沿远一点。”']);
      addSharedOption(SCENES, SCENE_PREF, { id: 'toast', label: '碰杯', hint: '声响 +4', noise: 4, rooms: ['bar', 'kitchen', 'living'] },
        ['gu', 'su', 'lu'], ['lin'], [], { up: { zones: ['bar'] } },
        ['先举起水杯：“敬今天没说出口的那句话。”', '轻轻碰了下杯沿。', '低头喝水，没接你的祝词。', '“今天就不碰杯了。”']);
      addSharedOption(SCENES, SCENE_PREF, { id: 'shadows', label: '手影戏', hint: '借灯光', rooms: ['study', 'basement', 'gaming', 'living'] },
        ['xu', 'jiang'], ['gu'], [], { up: { phase: 'night' } },
        ['变出一只小狐狸，一口叼走了你的小兔子。', '跟着比了个飞鸟的手势。', '比划两下，笑你孩子气。', '“我不想玩这个。”']);
      addSharedOption(SCENES, SCENE_PREF, { id: 'echoes', label: '试回声', hint: '声响 +6', noise: 6, rooms: ['pool', 'gym', 'basement', 'music'] },
        ['shen', 'lu', 'su'], ['wen'], ['lin'], { up: { zones: ['pool', 'music'] } },
        ['叫了一声你的名字，等回声替她再叫一遍。', '拍了两下手，听声音慢慢散开。', '听见回声就压低了嗓子。', '“这里传声太远了，不要。”']);
      addSharedOption(SCENES, SCENE_PREF, { id: 'secretword', label: '定暗号', hint: '声响 −3', noise: -3, rooms: Object.keys(ROOMS) },
        ['lin', 'xu', 'gu'], ['jiang'], [], { up: { privacy: 'private' } },
        ['轻敲两下：“以后这样，就知道是我了。”', '点点头，把暗号重复了一遍。', '记是记下了，却觉得有点多余。', '“我们直接说就好。”']);
      // ===== 第二周目：带着记忆回来。亲近过的人隐约记得你，被你伤过的人也记得 =====
      // dark 黑暗里认出你；name 你先叫了她；dream 她说起的梦（z 是上次的房间）；real/body/hold 你的回答；after、dm 第一次之后；sore 伤过她；sorry/wait 弥补
      const ECHO = {
        lin: { dark: '是林澈。你还没有开口，她先叫出了你的名字，很轻，很准。叫完，她自己僵住了：“……我们，还没有互相介绍过吧？”她抓着你衣襟的手，却一点也没有松，“我为什么会知道，你的扣子是从左边开的？”',
          name: '“林澈。”你贴着她的耳朵说。她的膝盖忽然软了一下，整个人落进你怀里，落得严丝合缝，像图纸上早就画好的榫头。“再叫一次，”她声音发抖，“求你，我好像等这一声，等了很久。”',
          dream: z => '林澈递给你一张图，手抖得厉害。“我最近总做同一个梦，醒来就把它画下来了。”纸上画的是' + z + '，每一件东西都分毫不差，正中间是两个叠在一起的人影。“我从来没有进去过那里，”她不敢看你，“可是这个人的手，我画了十七遍，和你的一模一样。”',
          real: '你告诉她，那不是梦。你说起她那时候说过的话，一句一句，说到第三句，她用手捂住了你的嘴，眼泪却先掉了下来。“别说了，”她把你的手拉过来，按在自己腰上，“我想起来了。这里，是从这里开始的。”',
          body: '你没有解释，只是绕到她身后，拨开头发，把嘴唇贴在她的后颈上。她手里的图纸散了一地。“啊，”她扶住桌沿，整个背都弓了起来，声音又惊又软，“原来它记得……它比我，先记得你。”',
          hold: '你把那张图折好，放进自己怀里，然后抱住她。她数你的心跳，数了很久，忽然笑了：“和梦里，是同一个数。”',
          after: '“这不是第一次，”她伏在你肩上，肯定地说，“我的身体不会算错。它早就给你留好了尺寸。”', dm: '我把那张图补完了。|原来画不下去的地方，不是墙，是你站的位置。|这一次，别让我醒。',
          sore: '林澈看见你，手里的尺子掉了。她下意识退到墙边，后背贴紧，像是知道该往哪里躲。“对不起，”她先道了歉，声音很小，“我不认识你。可是一看见你，我就想把所有的门都锁上。”',
          sorry: '你站在原地，没有靠近，说了对不起。为一件她不记得、你却记得清清楚楚的事。她怔怔地听完，慢慢蹲下去，把尺子捡起来，横着放在你们中间。“先隔这么远，”她说，“一次，挪一格。”', wait: '你把手摊开，掌心朝上，搁在桌上，什么也不说。过了很久，她伸出一根手指，极轻地碰了一下你的掌纹，又缩回去。再伸出来的时候，她没有缩回去：“……好像，也没有那么可怕。”' },
        shen: { dark: '是沈微。她没有发抖，这一次一点都没有。她把脸埋进你胸口，深深吸了一口气，忽然傻笑起来：“是你。”停了两秒，她抬起头，声音慌了，“等一下，‘你’是谁呀？我怎么、怎么抱得这么顺手？”',
          name: '“沈微。”你说。她“啊”了一声，在黑暗里把你从头到脚摸了一遍，摸得又急又认真，像找一件丢了很久的宝贝。“是真的，”她带着哭腔笑，“这次是真的，不是梦。你迟到了，你知不知道！”',
          dream: z => '“我跟你说一件很丢脸的事，你不许笑。”沈微把你拉到角落，捂着自己发烫的脸，“我梦见你了。在' + z + '。我们……就是……反正醒来的时候，我抱着枕头在亲。”她从指缝里看你，“可我一点都不害怕，好像已经做过好多好多次了。这不对呀，我明明，什么都不会的。”',
          real: '你凑近她，把那天她说过的悄悄话，原封不动地还给了她。她的眼睛一点一点睁大，最后“呜”的一声扑了上来，把你撞得退了两步。“你怎么不早点说！”她亲得毫无章法，又熟练得过分，“我、我都想起来了！原来我这么厉害的呀！”',
          body: '你侧过头，对着她的耳朵，轻轻吹了一口气。她整个人跳了一下，然后就化掉了，挂在你身上，站都站不直。“你、你怎么知道是这里的，”她又羞又恼地咬你的肩膀，“我自己都不知道！……再吹一下。”',
          hold: '你没有笑她，把她的手从脸上拿下来，十指扣住。她安静下来，靠着你晃着两只脚：“那你要负责把我教会，”她小声说，“虽然，我好像已经会了。”',
          after: '“骗人，这哪里是第一次，”她在你怀里得意地扭来扭去，“我连你什么时候要亲我，都知道！”', dm: '我又梦见你了！|可是这次醒过来，梦里的人还留了牙印。|所以不是梦。所以你跑不掉啦。',
          sore: '沈微本来在笑，一抬头看见你，笑容就停住了。她把录音笔紧紧抱在胸前，往门口挪了一步。“我是不是，在哪里见过你？”她的眼圈莫名其妙地红了，“我不知道为什么，心里好难过，像有人答应了我什么，又忘记了。”',
          sorry: '“是我忘了，”你说，“对不起。”她愣愣地看着你，眼泪一颗一颗往下掉，自己也莫名其妙，拿袖子胡乱地擦。“那你、那你不许再忘了，”她把录音笔伸到你嘴边，按下了红色的键，“你再说一遍，我录下来。”', wait: '你在离她很远的地方坐下来，坐了很久。她一点一点地挪过来，每挪一步就看看你。最后她在你旁边坐下，中间还隔着一个抱枕。又过了一会儿，抱枕掉到了地上，谁也没有去捡。' },
        gu: { dark: '是顾言。她的唇已经在你耳边了，准备好的那句话却没有说出来。她沉默了很久，手指摸到你的领带，熟练地松开了半寸。“奇怪，”她低声说，第一次听起来不那么笃定，“这个结，我怎么知道该往哪边扯。”',
          name: '“顾言。”你说。她的呼吸断了一拍，随即一把揪住了你的领子，额头撞上来，抵着你的额头。“谁准你，用这种语气叫我的，”她咬着牙，声音却在发颤，“像是……你已经赢过我一次了。”',
          dream: z => '顾言把你带到没有人的角落，抱起手臂。“我有一笔账对不上。”她说，“近来每天夜里，我都梦见同一个地方，' + z + '。梦里我输得一塌糊涂，还求人。”她盯着你，耳根一点一点红了起来，“我这辈子没有求过任何人。你最好解释一下，那个人，为什么长着你的脸。”',
          real: '你告诉她，她输的那一次，说了什么，抓着哪里，喊了几声。她听着，脸上的镇定一层一层地剥落，最后摘掉眼镜，掩住了眼睛。“够了。”她哑声说，过了一会儿，把眼镜丢开，扯着你的领带把你拉了过来，“既然是旧账，就连本带利，现在清。”',
          body: '你握住她的手，翻过来，把嘴唇印在她手腕内侧，那条细细的青筋上。她像被烫到一样猛地一抽，却没有抽回去。“你……”她说不下去了，双腿一软，靠着你慢慢往下滑，“这是内部信息，你是从哪里，拿到的……”',
          hold: '“对不上就对不上，”你把她按进怀里，“坏账，我认了。”她在你胸口闷声笑了，笑到后来没了声音，手却攥着你的衬衫，攥得很紧。',
          after: '“重复交易，”她闭着眼睛喘气，嘴角却翘着，“我就知道，我不可能第一次，就输得这么熟练。”', dm: '查清楚了。|不是记账错误，是有人早就在我这里，存过一笔。|本金不退。利息，今天来取。',
          sore: '顾言正在和人谈笑，目光扫过你，酒杯停在了半空。她把杯子放下，客客气气地走过来，声音冷得没有一点温度：“我们没有见过，”她说，“但我的直觉一向值钱。它说，你欠我的，这辈子都还不清。”',
          sorry: '“它说得对，”你说，“我欠你的。对不起。”她准备好的话全都没有了用处。她看了你很久，从手包里取出一张空白支票，写了一个“壹”字，撕下来塞进你的口袋：“先还这么多。……我会收利息的，别想跑。”', wait: '你什么也没有辩解，只是拉开椅子，等她坐，然后在她对面坐下，把两只手都放在桌面上。她审视了你整整五分钟，终于把那杯没喝完的酒推了过来：“投诚的姿势，倒是标准。”' },
        xu: { dark: '是许诺。她的手捂上你的嘴，动作却忽然顿住了。她的拇指在你下唇上慢慢地摸了一遍，像在核对一枚指纹。“见鬼，”她喃喃地说，“我没有查过你。我发誓我没有。那我怎么知道，你这里，有一道很小的疤？”',
          name: '你从她的指缝里，叫了她的名字。她浑身一震，猛地把你按在墙上，声音压得又低又急：“谁告诉你的？这个名字，我还没有告诉过任何人——”说到一半，她停住了，手指慢慢松开，抚上了你的脸，“……是我。是我自己告诉你的，对不对。”',
          dream: z => '许诺把你拽到暗处，确认了三遍没有人，然后甩给你一个本子。“自己看。”上面密密麻麻全是她的字，时间，地点，' + z + '，还有一些被涂得漆黑的段落。“我每天早上醒来，都在写这个。”她眼睛底下有一片青，“细节太准了，准得不像编的。我查了一辈子的真相，现在，我被我自己的梦报道了。”',
          real: '你指着涂黑的那一段，把下面的内容，一字不差地念了出来。她的脸从白变红，扑过来捂你的嘴，捂到一半，变成了吻。“消息源确认，”她喘着气，额头抵着你，又哭又笑，“……是真的，全都是真的。混蛋，你怎么才来。”',
          body: '你没有看那个本子，伸手解开她领口的扣子，用指尖沿着她的锁骨，慢慢地划了过去。她倒吸一口冷气，本子掉在地上，整个人往你手里送了一寸。“这一段，”她声音全乱了，“我没有写进去过。我谁也，没有告诉过……”',
          hold: '你把本子合上，还给她，把她整个人圈进怀里。她僵硬了一会儿，慢慢把头搁在你肩上，打了一个很长的哈欠：“我三天没有合眼了，”她含混地说，“借我靠十分钟。……你不许又消失。”',
          after: '“交叉验证完毕，”她瘫在你身上，有气无力地举起一只手，“梦境，与事实，完全一致。……不，事实更过分一点。”', dm: '那个本子我烧了。|不是销毁证据，是用不着了。|当事人回来了，我可以直接采访。',
          sore: '许诺在你靠近之前，就已经转过身来，手按着口袋，退路也看好了。“站那儿，别动。”她上下打量着你，眉头越皱越紧，“我没有你的任何档案，一个字都没有。可是我的手，一看见你就在抖。你对我，做过什么？”',
          sorry: '你把实话告诉了她，一件也没有替自己开脱，最后说了对不起。她听完没有动，只是把口袋里的手慢慢抽了出来，是空的。“当面认错的人，我采访了十年，没见过几个。”她别过脸去，“……先记着。留档观察。”', wait: '你站住了，两手举到看得见的地方，等她来搜。她真的来搜了，搜得很仔细，什么也没有找到。她站在你面前，忽然泄了气，把额头轻轻撞在你胸口上：“你倒是，藏点什么啊。这样叫我怎么继续怀疑你。”' },
        jiang: { dark: '江晚的话停在一半。她望着你，雨水顺着发梢往下滴，她却像忘了冷。“你的脚步声，”她怔怔地说，“我在路上，就一直听见。一步长，一步短。我是跟着它，才走到这里来的。”她脸红了，“对不起，我好像，把你当成一支曲子了。”',
          name: '“江晚。”你叫她，她还没有报过名字。她抱着的琴谱哗啦一声落了满地，她却看也没有看，几步跑过来，湿淋淋地撞进你怀里。“就是这个音，”她把耳朵贴在你喉咙上，反复地说，“我找了那么久，就是这个音。你再叫一遍，再叫一遍。”',
          dream: z => '江晚坐在你身边，手指在自己膝上无声地弹。“有一支曲子，我没有学过，却会弹，”她说，“每次弹到中间，我就会看见' + z + '，看见一个人的手。弹到最后，我就……”她停下来，按住胸口，脸烧得通红，“我就弹不下去了，浑身都在响。那个人的手，是你的，对吗？”',
          real: '你说，对。你说那支曲子，是她写给你的，最后一个音，是你替她补上的。她的眼泪一下子涌了出来，却在笑，拉起你的手，贴在自己心口：“怪不得，”她仰起脸来吻你，“怪不得我每次弹到这里，都觉得少了一双手。你回来了，它可以，弹完了。”',
          body: '你把手掌放在她背上，顺着脊柱，从上往下，慢慢地抚过去。她长长地“嗯”了一声，像被拨动的弦，从头到脚都在震。“你怎么会……这么准，”她软软地倒进你怀里，“好像这把琴，本来就是你调的。”',
          hold: '你让她把那支曲子，在你手臂上弹一遍。她弹得很轻，很慢，到了最后那个音，她没有停，按了下去。“好了，”她靠着你，满足地叹气，“今天，不会失眠了。”',
          after: '“是返场，”她蹭着你的下巴，声音里全是蜜，“同一首曲子，第二遍，总是比第一遍更好听。”', dm: '那支曲子我弹完了，一个音也没有停。|她们问我叫什么名字。|我说，叫《重逢》。她们都以为我在讲别人。',
          sore: '江晚本来在轻轻哼着什么，你一走近，声音就断了。她把手藏进袖子里，像怕被谁拿走。“我不知道自己怎么了，”她勉强笑了一下，睫毛却湿了，“您一进来，我就一个音也想不起来。好像这双手，曾经为您弹到流血，您却没有听。”',
          sorry: '你说，是我没有听，对不起。她咬着嘴唇，很久，才把手从袖子里拿出来，搁在你的手背上，弹了一个很弱很弱的音。“那您现在听，”她说，声音还带着鼻音，“从头，一个音，也不许漏。”', wait: '你在离她最远的地方坐下，闭上眼睛，安安静静地等。一刻钟过去了，没有声音。又过了一会儿，她哼出了一个音，然后是第二个。她哼得断断续续，可是，她没有再停。' },
        su: { dark: '苏棠举着三根手指，忽然不说话了。她跳下矮墙，绕着你走了一圈，凑近了闻一闻，又捏捏你的脸。“怪了嘿，”她瞪圆了眼睛，“老娘没喝多啊。怎么瞅着你，就跟瞅着自家男人似的，想骂，又想抱？”',
          name: '“苏棠。”你说。她一愣，酒瓶子差点脱了手，下一秒整个人就蹿了上来，两条腿盘在你腰上，照着你肩膀就是一口。“死鬼！”骂完，她自己也懵了，挂在你身上眨眼睛，“……不是，我骂谁呢？我怎么，这么想哭呢？”',
          dream: z => '苏棠一把将你按在椅子上，自己跨坐上来，揪着你的耳朵审：“说！你是不是给老娘下了蛊？”她嗓门大，脸却红透了，“我天天做梦！梦见在' + z + '，跟你……哎呀，反正没穿几件！醒了被窝里全是汗！我苏棠活了三十三年，头一回，被个梦给睡服了！”',
          real: '你说，不是蛊，是真的，你还说，她那时候答应过，要给你酿一辈子的酒。她张着嘴，愣了足足五秒，猛地捧住你的脸，亲得啪啪作响。“我就说嘛！”她又笑又抹眼泪，手已经去扯你的腰带了，“我就说地窖里那坛子酒，怎么贴着你的名字！老娘还以为闹鬼了呢！”',
          body: '你两只手扣住她的腰，拇指往里轻轻一按。她“嗷”地一声，气势全没了，软成一摊趴在你身上，捶你都捶不动。“你你你……”她喘得话都说不利索，“这地方老娘谁都没告诉过！你还说没下蛊！……别、别拿开，再按一下。”',
          hold: '你由着她揪耳朵，搂着她，说，那就是下了吧。她骂骂咧咧地趴在你肩上，骂着骂着不出声了，过了一会儿，闷闷地说：“那你可得，下得牢一点。”',
          after: '“我说怎么一碰就着呢，”她四仰八叉地躺着，拿脚尖踢踢你，得意洋洋，“合着咱俩这是，老夫老妻了！”', dm: '我把那坛写着你名字的酒开了！|底下压着张条儿，是我自己的字：别再让他跑了。|瞧见没？老娘上辈子就把你安排明白了！',
          sore: '苏棠本来吆喝得正欢，看见你，声音像被人一把掐断了。她抄起一只酒瓶，举到一半，又放下来，自己也不明白为什么。“你离我远点，”她难得没有笑，“我这人不记仇的。可我一瞧见你，这儿，”她捶捶自己的胸口，“就堵得慌。”',
          sorry: '你给自己倒了满满一杯，说，对不起，仰头喝干，又倒一杯。喝到第三杯，她劈手夺过了杯子，眼圈红红地吼你：“喝什么喝，胃不要啦！”吼完她愣了愣，把杯子里剩下的一口，自己喝了，“……行了，这杯，算咱俩和了一半。”', wait: '你没有走，也没有靠近，就坐在最远的那一头，陪她擦完了一整架的杯子。擦到最后一只，她把抹布往你面前一扔：“杵着干吗，帮忙啊！”你接住了。她转过身去，偷偷地，松了一口气。' },
        wen: { dark: '温以宁的手还按在那张纸上，没有收回去。她看着你，镜片后面的眼睛，第一次露出了迷惑。“很抱歉，这份预测作废了，”她慢慢地说，“我写的时候，以为你是陌生人。可是你走进来的样子……我好像，已经想念了很久。”',
          name: '“以宁。”你说。没有人这样叫过她。她手里的笔停住了，墨水在纸上洇开了一大片。她站起来，绕过桌子，走到你面前，伸手碰了碰你的脸，像碰一面怕碎的镜子。“原来，”她轻声说，“我一直在给别人治的那种病，叫做等你。”',
          dream: z => '“我想请你，做一次我的听众。”温以宁在你对面坐下，把椅子拉得很近，膝盖挨着你的膝盖。“反复出现的梦境，地点是' + z + '。梦里我不观察，不分析，我……”她停顿了，那双总是很稳的手，绞在了一起，“我在叫一个人的名字，叫得很大声。醒来以后，喉咙是哑的。那个名字，是你的。请告诉我，我是不是疯了？”',
          real: '你说，没有疯。你告诉她，她在哪里丢掉了眼镜，在哪里说不出完整的句子，又在哪一刻，终于哭了出来。她听着，眼泪安静地流了满脸，最后笑了。“诊断成立，”她坐到你腿上，把你的脸按进自己怀里，“那么请你，立刻，给我复诊。”',
          body: '你没有回答，摘下她的眼镜，低下头，把嘴唇落在她的锁骨上。她的手一下子插进了你的头发里，抓得很紧。“不用，解释了，”她断断续续地说，声音里有一种恍然大悟的喜悦，“身体，不会做，别人的梦……”',
          hold: '你握住她绞在一起的手，一根一根地分开，再扣上自己的。她闭上眼睛，呼吸慢慢平了：“我对病人说过很多次，梦会过去的。”她睁开眼看着你，“这一次，我不希望它过去。”',
          after: '“既视感，”她枕在你的手臂上，餍足地给出了结论，“是大脑出现的一次，非常、非常幸福的错误。”', dm: '记录更新。|梦境已停止。病人不需要再做梦了。|病人想请你，今天也来。',
          sore: '温以宁在看见你的那一刻，摘下了眼镜，又戴上，这是她给自己争取时间的方式。“请坐，”她说，声音依然温柔，椅子却往后挪了半米，“我察觉到自己，对你有强烈的防御反应。我们没有见过，所以，这不公平。可是它非常真实。你愿意告诉我，为什么吗？”',
          sorry: '你告诉了她，也说了对不起。她听得很认真，没有打断，没有安慰你，听完以后沉默了很久。“谢谢你没有请我原谅，”她把椅子，拉回来了一点点，“大多数道歉，都是在替自己求情。你的，不是。”', wait: '“现在不想说也可以，”她说。于是你们就那样坐着，听了很久的雨。钟敲过一次，她起身倒了两杯茶，把其中一杯放在你手边。放下的时候，她的指尖碰到了你的，她没有躲开。' },
        lu: { dark: '陆昭的手按上你的肩，准备搜身，却停在那里，没有往下。她皱起眉，把手套摘了，又按了一次，掌心直接贴着你。“你没有带武器，”她说得很肯定，说完，眼神乱了，“……我还没有搜。我为什么会知道，你左边的口袋是空的，右边，放着我的东西？”',
          name: '“陆昭。”她条件反射地立正，一声“到”已经出了口，才想起，你不该知道她的名字。她把你抵在墙上，小臂横在你颈前，眼睛却红了。“再下一次命令，”她哑着嗓子说，“随便什么都行。我想确认，我是不是，一直在等你下命令。”',
          dream: z => '“报告一个异常。”陆昭站得笔直，视线却落在你的领口上。“连续多日，同一个梦。地点，' + z + '。内容，”她喉咙发紧，“我丢掉了武器，躺在一个人身下，没有反抗。”她的手在背后攥成了拳头，“我应该觉得屈辱。可是每天醒来，我都想，再回去一次。请你，核实。”',
          real: '“属实。”你说，然后一条一条，把时间，地点，她说过的话，全都报给了她。报到最后一条，她的军姿垮了，整个人向前倒进你怀里，手臂勒得你骨头发疼。“我回来了，”她把脸埋在你颈边，声音闷闷的，带着一点委屈，“你怎么现在，才下令归队。”',
          body: '你走到她身后，把她的衣领往下拉了一寸，在她后颈上，轻轻咬了一口。她闷哼一声，单膝跪了下去，一只手撑着地，肩膀抖得厉害。“弱点……暴露，”她回过头来，眼睛湿漉漉的，没有一点要防守的意思，“你是第二次了。敌人，是不会知道第二次的。所以，你是自己人。”',
          hold: '你说，稍息。她的肩膀，一点一点地落了下来。你抱住她，像抱住一个站了太久岗的人。“……是，”过了很久，她在你怀里小声回答，把全部的重量，都交了过来。',
          after: '“身体有记忆，”她盯着上方，一字一顿，像在做战后总结，“训练过千百次的动作，才会这样。你，到底训练了我多少次？”', dm: '梦境核实完毕。|结论：不是梦，是失联期间的通讯记录。|已恢复联络。永久在线。',
          sore: '陆昭的手，在看见你的瞬间，已经按在了警棍上。她走到你和其他人中间，挡住了路。“退后三步，”她说，等你退了，她握着警棍的手却没有放松，指节发白，“我不认识你。可是我的身体把你标记成了，最高级别的威胁。它从来没有错过。”',
          sorry: '“它没有错，”你说，“是我的错。对不起。”她盯着你，像在分辨一句谎话。最后她松开了警棍，把它解下来，放在你们两个中间的地上。“停火，”她说，“不是和解。……能不能和解，看你以后的表现。”', wait: '你退了三步，然后又退了三步，坐下来，背对着她。把后背留给一个戒备着你的人，她懂这是什么意思。身后很久没有声音。然后，你听见她也坐了下来，后背，轻轻地，靠上了你的。' }
      };
      function echoOf(id) { return (state.loop && state.loop.by[id]) || null; }
      function recalls(id) { const e = echoOf(id); return !!(e && e.warm); }
      function wakeUp(c) {
        const e = echoOf(c.id); if (!e) return;
        if (e.warm) { c.trust = clamp100(c.trust + 12); c.dependency = clamp100(c.dependency + 12); c.alert = clamp100(c.alert - 15); }
        else if (e.sore) { c.trust = clamp100(c.trust - 6); c.alert = clamp100(c.alert + 10); }
      }
      // 这一遍里，谁会带着什么样的记忆回去；上一遍记得的，除非你伤了她，否则还记得
      function nextLoop() {
        const by = {}, old = state.loop ? state.loop.by : {};
        Object.keys(ASSETS.chars).forEach(id => {
          const c = getChar(id), was = old[id];
          if (!c) { if (was) by[id] = was; return; }
          const f = fateOf(c), near = bondTier(id) > 0, last = bondOf(id).last;
          if (f === 'hurt' || f === 'held') by[id] = { sore: true, zone: null };
          else if (near || f === 'love' || f === 'trust' || (was && (was.warm || c.mended))) by[id] = { warm: true, zone: (last && last.zone) || (was && was.zone) || null };
          else if (was) by[id] = was;
        });
        return { n: (state.loop ? state.loop.n : 1) + 1, by };
      }
      function loopHint() {
        const L = nextLoop(), pick = k => state.characters.filter(c => L.by[c.id] && L.by[c.id][k]).map(c => c.name).join('、'), warm = pick('warm'), sore = pick('sore');
        return [warm && warm + '会隐约记得你', sore && sore + '会记得疼'].filter(Boolean).join('；') || '这一次，还没有人会记得你';
      }
      function startLoop() {
        if (!state.dawnEnded) return;
        const loop = nextLoop(), touch = state.touchKnown, order = state.orderKnown, keepOn = { difficulty: state.difficulty, powerMode: state.powerMode, skipRead: state.skipRead, soundEnabled: state.soundEnabled, viewMode: state.viewMode, momentsOff: state.momentsOff, calmMode: state.calmMode, intenseTone: state.intenseTone, immersive: state.immersive, tipsSeen: state.tipsSeen };
        if (!keepBackup()) return;
        state = Object.assign(normalizeState(createInitialState()), keepOn, { loop, touchKnown: Object.assign({}, touch), orderKnown: Object.assign({}, order) });
        state.characters.forEach(wakeUp);
        addLog('你第 ' + loop.n + ' 次走进这扇门。', 'info');
        saveState(); renderUI(); closeSheet('sheetSave'); closeSheet('endingModal'); startOpening();
      }
      function alone(c) { return c.zone === state.player.zone && !state.characters.some(o => o.id !== c.id && o.zone === c.zone); }
      function dreamReady(c) { return recalls(c.id) && !c.dreamt && !c.restrained && c.trust >= 40 && c.alert < 75 && !openDebts(c.id).length; }
      function soreReady(c) { const e = echoOf(c.id); return !!(e && e.sore) && !c.mended && !c.restrained; }
      function hearDream(id) {
        const c = getChar(id), L = ECHO[id];
        if (!c || busy() || outOfTime() || !dreamReady(c) || !alone(c)) return;
        closeSheet('sheetAction');
        const z = echoOf(id).zone, text = L.dream(ROOMS[z] ? ROOMS[z].name : '一间很暗的屋子');
        const pick = (how, fn) => () => {
          if (!advanceMinutes(15)) return;
          c.dreamt = true; keepsake(id, 'again', ['pair', 3], text + '\n\n' + L[how]);
          addLog('【似曾相识】' + c.name + '想起了一些事。', 'info'); closeSheet('moment'); fn(); checkEvolution(c); saveState();
        };
        const go = (how, tension, expr) => pick(how, () => { gainTrust(c, 6); gainDep(c, 8); openedByHer(c, { step: 2, tension, expr, dialogue: L[how] }); });
        openingStep(artPair(id, 2), '似曾相识', text, [
          ['告诉她，那是真的', '接着亲近', go('real', 76, '全想起来了')],
          ['不解释，碰她最受不住的地方', '她会更投入', go('body', 86, '身体先认出了你')],
          ['先不说破，抱住她', '+信任', pick('hold', () => { gainTrust(c, 12); c.alert = clamp100(c.alert - 10); renderUI(); showMoment(artPair(id, 3), c.name, L.hold, null, true); })]]);
      }
      function meetSore(id) {
        const c = getChar(id), L = ECHO[id];
        if (!c || busy() || outOfTime() || !soreReady(c) || !alone(c)) return;
        closeSheet('sheetAction');
        const pick = (how, trust, calm) => () => {
          if (!advanceMinutes(20)) return;
          c.mended = true; c.trust = clamp100(c.trust + trust); c.alert = clamp100(c.alert - calm);
          addLog('【似曾相识】' + c.name + '没有那么怕你了。', 'info'); checkEvolution(c); saveState(); renderUI();
          showMoment(artPair(id, 1), c.name, L[how], null, true);
        };
        openingStep(artPair(id, 1), '她记得疼', L.sore, [['向她道歉', '+信任', pick('sorry', 16, 12)], ['不说话，陪她等一会儿', '警觉大降', pick('wait', 10, 24)]]);
      }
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
      // ===== 门外的脚步：亲近到一半，有人停在门口 =====
      const SCARE_SECONDS = 9;
      function held(c) { return !!(c.restrained && c.coerced); }
      function willing(n) { return !held(getChar(n.targetId)) && !n.forced && !n.crossed && !n.stopped; }
      function hasWatcher() { return state.characters.some(c => c.standing === 'watch' && !c.restrained && !inTalk(c.id)); }
      function scareMaxSec() { return SCARE_SECONDS + (hasWatcher() ? 3 : 0); }
      function maybeScare() {
        const n = state.negotiation;
        if (!n || !willing(n) || n.scare || n.witnesses.length || state.patrolPaused || (n.scares || 0) >= 2) return;
        if (Math.random() * 100 >= Math.min(65, 15 + computeExposure(state.player.zone) * 0.6)) return;
        const pool = state.characters.filter(c => c.zone !== state.player.zone && !excusedFromTalk(c.id) && !c.restrained && !c.following && c.standing !== 'stay' && c.standing !== 'avoid');
        if (!pool.length) return;
        const feared = n.conditions.includes('hide') && pool.find(c => c.id === CHAR_TERMS[n.targetId].hideFrom);
        const who = feared && Math.random() < 0.5 ? feared : pool[Math.floor(Math.random() * pool.length)];
        n.scare = { who: who.id, left: scareMaxSec(), max: scareMaxSec() }; n.scares = (n.scares || 0) + 1;
        playTone('step'); vibrate([30, 90, 30]);
      }
      function scareRisk(kind) {
        const n = state.negotiation;
        const base = { hold: 12, close: 28, ignore: 52, freeze: 45 }[kind];
        return Math.round(Math.max(5, Math.min(92, base + n.noise * 0.4 - (state.lockedRooms[state.player.zone] ? 18 : 0) - (hasWatcher() ? 15 : 0))));
      }
      function resolveScare(kind) {
        const n = state.negotiation;
        if (!n || !n.scare) return;
        const char = getChar(n.targetId), who = getChar(n.scare.who), caught = Math.random() * 100 < scareRisk(kind);
        n.scare = null;
        if (caught) {
          const locked = state.lockedRooms[state.player.zone];
          if (locked) state.lockedRooms[state.player.zone] = false;
          who.zone = state.player.zone;
          const pos = roomCenter(who.zone, state.characters.indexOf(who) + 1);
          who.tx = pos.nx; who.ty = pos.ny; who.patrolCd = 8;
          n.expr = '猛地退开半步，来不及整理衣领';
          n.dialogue = (locked ? '锁舌没有卡到底，门开了。' : '门开了。') + who.name + '站在光里，把一切都看在眼里。';
          witnessNegotiation(who); vibrate([60, 40, 90]);
        } else {
          if (kind === 'hold' || kind === 'freeze') { gainTrust(char, 4); n.tension = Math.min(100, n.tension + 10); }
          else if (kind === 'close') { gainDep(char, 10); n.tension = Math.min(100, n.tension + 20); n.compliance = Math.min(98, n.compliance + 8); }
          else { gainDep(char, 16); n.tension = Math.min(100, n.tension + 32); n.compliance = Math.min(98, n.compliance + 8); }
          n.expr = '侧耳听着脚步声远去，忽然无声地笑了';
          n.dialogue = kind === 'close' ? HEAT[char.id].close + '\n脚步声远了。她没有松手。'
            : kind === 'ignore' ? '谁都没有停。门把转了半圈，又转了回去。她咬住你的肩，把声音咽了下去。'
            : '你们一动不动，听着' + who.name + '的脚步声慢慢远去。她这才呼出那口气，落在你颈边，烫得惊人。';
          addLog(who.name + '在门外停了片刻，走开了。', 'info'); playTone('ok');
          checkEvolution(char);
        }
        saveState(); renderUI();
      }
      function tickScare(dt) {
        const sc = state.negotiation && state.negotiation.scare;
        if (!sc || document.hidden || state.calmMode || anyLayer()) return;
        const before = Math.floor(sc.left);
        sc.left -= dt;
        const bar = document.getElementById('scareBar');
        if (bar) bar.style.transform = 'scaleX(' + Math.max(0, sc.left / (sc.max || SCARE_SECONDS)) + ')';
        if (Math.floor(sc.left) < before) { playTone('beat'); vibrate(18); }
        if (sc.left <= 0) resolveScare('freeze');
      }

      // ===== 反将：看见你们的人，会拿这件事来找你 =====
      function raiseThreat() {
        const old = state.threat;
        if (old) { state.threat = null; const rec = state.records.find(x => x.id === old.recId); if (rec && !rec.resolved) spillThreat(old, rec); }
        if (state.phase !== 'night') return;
        const pool = state.records.filter(x => x.type === 'leverage' && !x.resolved && x.holderId !== 'player' && x.summary.includes('因目击掌握了') && !getChar(x.holderId).restrained);
        if (!pool.length || Math.random() >= 0.6) return;
        const rec = pool[Math.floor(Math.random() * pool.length)];
        state.threat = { id: rec.holderId, about: rec.targetId, recId: rec.id };
        pushIncomingDm(rec.holderId, '那晚你和' + getChar(rec.targetId).name + '，我看得很清楚。想让我忘掉，今晚就空一个小时出来，只陪我。天亮之前给我答复。');
        addLog('【反将】' + getChar(rec.holderId).name + '拿着你和' + getChar(rec.targetId).name + '的事，向你提了条件。', 'danger');
      }
      function spillThreat(th, rec) {
        rec.resolved = true;
        bump(th.about, { trust: -12, alert: 18 });
        everyone({ alert: 4 }, th.about);
        pushIncomingDm(th.about, '现在所有人都知道了。你本来可以拦住她的。');
        addLog('【反将】' + getChar(th.id).name + '把你和' + getChar(th.about).name + '的事说了出去。', 'danger');
        playTone('danger');
      }
      function answerThreat(kind) {
        const th = state.threat, rec = th && state.records.find(x => x.id === th.recId);
        if (!rec) { state.threat = null; renderUI(); return; }
        const who = getChar(th.id);
        if (kind === 'yield') {
          if (!advanceMinutes(60)) return;
          rec.resolved = true; bump(th.id, { trust: 8, dep: 10, alert: -6 });
          pushIncomingDm(th.id, '一个小时，一分钟都没少。……其实到后来，我已经忘了是在要挟你。');
          addLog('【反将】你把一个小时给了' + who.name + '，她替你保守了秘密。', 'warn');
        } else if (kind === 'counter') {
          const mine = getPlayerLeverages(th.id)[0];
          if (!mine) return;
          mine.resolved = true; rec.resolved = true; bump(th.id, { trust: -8, alert: 12 });
          pushIncomingDm(th.id, '……你手里也有。好，这一局算平手。下次别让我先看见。');
          addLog('【反将】你亮出' + who.name + '的把柄，两件事就此抵消。', 'warn');
        } else spillThreat(th, rec);
        state.threat = null; state.dmThreads[th.id].unread = 0;
        saveState(); renderUI();
      }

      function witnessNegotiation(w) {
        const n = state.negotiation, target = getChar(n.targetId);
        if (n.witnesses.includes(w.name)) return;
        handleWitness(w, target, STEP_NAMES[n.step]);
        n.witnesses.push(w.name);
        breakCondition(target, 'secret', '（被' + w.name + '撞见）');
        if (CHAR_TERMS[target.id].hideFrom === w.id) breakCondition(target, 'hide', '（被' + w.name + '撞见）');
      }

      // 顾言警觉较高且未立「互保默契」时，每时段最多一次把你的位置告诉别人，对方会立刻过来查看
      function maybeGuTip(gu) {
        if (gu.alert < 50 || (state.rules && state.rules.gu)) return;
        const key = state.night + state.phase, zone = state.player.zone;
        if (state.guTipKey === key || Math.random() >= 0.3) return;
        const pool = state.characters.filter(c => c.id !== 'gu' && !c.restrained && !c.following && c.zone !== zone &&
          !inTalk(c.id) && !excusedFromTalk(c.id) && !(c.traitKey === 'risk_averse' && zone === 'rooftop'));
        if (!pool.length) return;
        const to = pool[Math.floor(Math.random() * pool.length)];
        state.guTipKey = key;
        to.tipZone = zone; to.patrolCd = 1.5; to.alert = clamp100(to.alert + 5);
        addLog('【行踪泄露】顾言把你在' + ROOMS[zone].name + '的消息告诉了' + to.name + '。', 'warn');
        playTone('warn'); showToast('顾言向' + to.name + '透露了你的行踪', 'warn');
        saveState(); renderUI();
      }

      function evaluateCompliance(char, conds, useLev) {
        let val = Math.round(char.trust * 0.55 + char.dependency * 0.45 - char.alert * 0.35 + 28);
        if (char.restrained) val += 24;
        if (char.talkKey === phaseIndex()) val -= char.talks * 14;
        if (useLev) val += char.traitKey === 'observer' ? 10 : 30;
        if (char.traitKey === 'dominant' && !char.evolvedTrait) val -= 6;
        if (char.traitKey === 'devoted') val += 6;
        val += conds.length * 10;
        val -= Math.min(24, openDebts(char.id).length * 12);
        if (char.traitKey === 'risk_averse' && computeExposure(state.player.zone) >= 60) val -= 26;
        if (char.traitKey === 'submissive') val += 14;
        if (char.id === 'gu' && state.rules && state.rules.gu) val += 15;
        if (storyOf(char).step === 3) val += 6;
        return Math.max(8, Math.min(98, val));
      }

      function startNegotiation(charId, conds, useLev, forceMode) {
        const char = getChar(charId);
        if (!char) return;
        if (busy() || outOfTime()) return;
        const terms = conds.map(id => {
          const reason = refusalReason(char, id);
          return { id, by: 'player', status: reason ? 'rejected' : 'accepted', reason };
        });
        const agreed = terms.filter(x => x.status === 'accepted').map(x => x.id);
        const comp = evaluateCompliance(char, agreed, useLev);
        if (comp < 52 && !forceMode) {
          char.alert = Math.min(100, char.alert + 3);
          addLog(char.name + (char.talkKey === phaseIndex() ? '说今天已经聊得够多了' : '神色戒备地拒绝了你的试探') + '（配合度 ' + comp + '%）。', 'warn');
          playTone('warn');
          showToast(char.talkKey === phaseIndex() ? char.name + '有些累了，下个时段再来' : char.name + '还不想谈，先陪她待一会儿，或向她承诺条件', 'warn');
          saveState(); renderUI(); return;
        }
        if (!advanceMinutes(25)) return;
        if (forceMode) {
          char.trust = Math.max(0, char.trust - 16); char.alert = Math.min(100, char.alert + 22);
          addRecord('transgression', 'player', char.id, '越界记录：在' + ROOMS[state.player.zone].name + '无视' + char.name + '拒绝强行推进。');
          addLog('【越界】无视' + char.name + '的退意，强行展开博弈。', 'danger');
          playTone('danger'); vibrate([50, 35, 60]);
        } else {
          if (useLev) { char.trust = Math.max(0, char.trust - 8); addLog('亮出把柄筹码，' + char.name + '沉默片刻后勉强同意。', 'warn'); }
          else { addLog('在' + ROOMS[state.player.zone].name + '与' + char.name + '展开深度边界对话。', 'info'); }
          playTone('ok');
        }
        char.talks = char.talkKey === phaseIndex() ? char.talks + 1 : 1; char.talkKey = phaseIndex();
        const pack = getDialoguePack(char, 0, state.player.zone);
        const refused = terms.filter(x => x.status === 'rejected');
        refused.forEach(x => addLog('【条件协商】' + char.name + '拒绝了你提出的「' + condLabel(x.id, char.id) + '」。', 'warn'));
        if (!forceMode && char.trust < 75) {
          CHAR_TERMS[char.id].demand.filter(id => !agreed.includes(id)).forEach(id => terms.push({ id, by: 'npc', status: 'pending' }));
        }
        state.negotiation = {
          targetId: char.id, step: 0, compliance: forceMode ? Math.max(45, comp) : comp,
          tension: forceMode ? 65 : 30, noise: state.player.zone === 'basement' ? 10 : 28,
          forced: !!(forceMode || useLev), terms, conditions: agreed, violated: [], witnesses: [], stopped: false, expr: pack.expr,
          dialogue: refused.length ? refused[0].reason : pack.text
        };
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      const CHAR_PREFS = {
        lin:   ['soothe', 'window_breeze'],
        shen:  ['offer_coffee', 'give_flower'],
        gu:    ['offer_wine', 'whisper'],
        xu:    ['use_noise', 'window_breeze'],
        jiang: ['play_music', 'give_flower'],
        su:    ['offer_wine', 'touch_hair'],
        wen:   ['offer_coffee', 'window_breeze'],
        lu:    ['use_noise', 'soothe']
      };

      // 谈话中的招式：哪些可以命中偏爱，哪些要消耗道具
      const NEG_PREF_MOVES = ['soothe', 'whisper', 'offer_wine', 'use_noise', 'play_music', 'offer_coffee', 'give_flower', 'window_breeze', 'touch_hair', 'flash_leverage', 'pressure'];
      const NEG_MOVE_ITEM = { offer_wine: 'wine', use_noise: 'noisebox', play_music: 'sheetmusic', offer_coffee: 'coffee', give_flower: 'flower' };
      // 安抚、耳语、施压时各人的反应
      const NEG_SOOTHE_LINES = {
        lin:  { expr: '轻轻点了点头，指尖松开毛衣袖口', text: '“你这样放慢节奏，我反而更容易听你的……你说下一步怎么做，我就照做。”' },
        shen: { expr: '紧绷的肩膀微微塌下，目光柔和了些', text: '“谢谢你没有催我……刚才我一直很怕自己应付不来这种场合。”' },
        gu:   { expr: '摘下眼镜轻拭镜片，嘴角露出一丝玩味', text: '“懂得留余地的人，往往比咄咄逼人的更难对付。好吧，我听听你的条件。”' },
        xu:   { expr: '审视地看了你两秒，防备稍降', text: '“你比今晚客厅里那些人沉得住气。只要门外安全，我可以再留一会儿。”' },
        jiang: { expr: '眼睛亮了一下', text: '“你在照顾我？……我还以为应该是反过来。”' },
        su:    { expr: '笑着碰了碰你的杯沿', text: '“慢一点也好，好酒都要等。”' },
        wen:   { expr: '轻轻点头，呼吸放缓', text: '“你先安抚自己，再来安抚我。顺序是对的。”' },
        lu:    { expr: '绷着的下颌松了些', text: '“……行。这样说话，我听得进去。”' }
      };
      const NEG_WHISPER_LINES = {
        lin:  { expr: '耳尖微红，呼吸明显停顿了一拍', text: '“你靠得这么近说话……我听得见。如果你要我配合，我不会躲开。”' },
        shen: { expr: '呼吸一滞，下意识攥住你的衣袖边缘', text: '“声音再轻一点……我心跳太快了，别让走廊里的人听见。”' },
        gu:   { expr: '没有后退半寸，反而迎上你的视线', text: '“贴这么近是在试探我的底线，还是想确认我有没有藏录音设备？”' },
        xu:   { expr: '迅速侧耳听向门外，指尖微凉', text: '“压低声线倒是个好习惯。你想用这种距离换我哪一条情报？”' },
        jiang: { expr: '整个人静了下来，只听你说', text: '“再说一遍，好不好？我想记住这个声音。”' },
        su:    { expr: '侧过脸，故意靠得更近', text: '“说得这么小声，是怕别人听见，还是想让我靠过来？”' },
        wen:   { expr: '没有躲，睫毛动了一下', text: '“这个距离，我就没办法客观了。你是故意的。”' },
        lu:    { expr: '身体一僵，却没有退', text: '“靠这么近的人，一般已经被我按在墙上了。你例外。”' }
      };
      const NEG_PRESSURE_LINES = {
        lin:  { expr: '垂下长睫，顺从地让出主导权', text: '“……我知道了，我会按你的要求来。只求你别把测绘图的事告诉别人。”' },
        shen: { expr: '咬住下唇，眼神里有几分无措', text: '“你明知道我没什么经验，还要这样逼我表态……别闹出动静。”' },
        gu:   { expr: '镜片后掠过一丝冷意，却未抽身', text: '“你很清楚怎么踩在我的软肋上。可以，但这笔账我会记着。”' },
        xu:   { expr: '眉心微蹙，声音压得像冰一样冷', text: '“用气势压我没用，但我承认你挑的时机很刁钻。再进一步，看你兜不兜得住。”' },
        jiang: { expr: '笑容僵了一下，还是点头', text: '“你别生气……我照做就是了。”' },
        su:    { expr: '笑意淡了下去', text: '“这么说话，酒就不好喝了。我可以让一步，只有一步。”' },
        wen:   { expr: '平静地看着你加重语气', text: '“你在用力，说明你没有把握。我可以配合，但我会记得。”' },
        lu:    { expr: '眼神骤然锋利', text: '“你确定要跟我比这个？……这次我让，别有下次。”' }
      };

      // 谈话里每种招式的处理；返回 false 表示这一步没有生效，不存档也不重画
      const NEG_MOVES = {
        'soothe'(n, char, move, noiseMult) {
          const bonus = (char.id === 'shen' && state.discoveredClues.includes('clue_living')) ? 8 : 0;
          n.compliance = Math.min(98, n.compliance + 16 + bonus); n.tension = Math.max(12, n.tension - 10); n.noise = Math.max(4, n.noise - 8);
          gainTrust(char, 7); gainDep(char, 8);
          const l = NEG_SOOTHE_LINES[char.id] || NEG_SOOTHE_LINES.lin;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('你放缓语调安抚了' + char.name + '。', 'info'); playTone('ok');
        },
        'whisper'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + (char.trust >= 45 ? 15 : 8));
          n.tension = Math.min(100, n.tension + 16);
          n.noise = Math.max(4, n.noise - 4);
          gainDep(char, 11);
          if (char.trust < 42) char.alert = Math.min(100, char.alert + 6);
          const l = NEG_WHISPER_LINES[char.id] || NEG_WHISPER_LINES.lin;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('你压低声音贴近' + char.name + '耳侧试探，室内张力骤升。', 'info'); playTone('ok'); vibrate(20);
        },
        'offer_wine'(n, char, move, noiseMult) {
          if (!state.items || state.items.wine <= 0) { showToast('当前没有红酒，可在客厅「醒酒器」斟酒', 'warn'); return false; }
          state.items.wine -= 1;
          n.compliance = Math.min(98, n.compliance + 18); n.tension = Math.max(15, n.tension - 6); n.noise = Math.max(4, n.noise - 10);
          gainTrust(char, 10); char.alert = Math.max(0, char.alert - 12);
          n.expr = '接过酒杯轻抿一口，指尖温度回暖';
          n.dialogue = '“这种雨夜喝一点正好压压惊……你倒是比我想象的细心。”';
          addLog('【道具互动】你向' + char.name + '递上红酒，她的警觉明显下降。', 'info'); playTone('ok');
        },
        'offer_coffee'(n, char, move, noiseMult) {
          if (!state.items || state.items.coffee <= 0) { showToast('当前没有咖啡，可在餐厨「现磨咖啡」', 'warn'); return false; }
          state.items.coffee -= 1;
          n.compliance = Math.min(98, n.compliance + 15); n.tension = Math.max(10, n.tension - 8); n.noise = Math.max(4, n.noise - 6);
          gainTrust(char, 9); char.alert = Math.max(0, char.alert - 10);
          n.expr = '捧着温热杯壁，神情放松下来';
          n.dialogue = '“刚好有点凉，谢谢。和你待着比我想象的轻松。”';
          addLog('【道具互动】你向' + char.name + '递上一杯热咖啡。', 'info'); playTone('ok');
          checkQuest('coffee', char.id);
        },
        'give_flower'(n, char, move, noiseMult) {
          if (!state.items || state.items.flower <= 0) { showToast('当前没有花束，可在花园「修剪绣球」', 'warn'); return false; }
          state.items.flower -= 1;
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 8);
          gainTrust(char, 8); gainDep(char, 10);
          n.expr = '低头轻嗅花瓣，唇角忍不住上扬';
          n.dialogue = '“刚剪的？……你连这种小事都记得。”';
          addLog('【道具互动】你将绣球花束递给' + char.name + '，她的依赖明显提升。', 'info'); playTone('ok');
        },
        'use_noise'(n, char, move, noiseMult) {
          if (!state.items || state.items.noisebox <= 0) return false;
          state.items.noisebox -= 1;
          n.noise = Math.max(2, n.noise - 24);
          char.alert = Math.max(0, char.alert - 8);
          n.expr = '听着细微的白噪音，微微松了口气';
          n.dialogue = '“……这个声音刚好能盖住我们说话。你准备得挺周到。”';
          addLog('【道具互动】你打开了白噪音器，房间声响骤降。', 'info'); playTone('ok');
        },
        'play_music'(n, char, move, noiseMult) {
          if (!state.items || state.items.sheetmusic <= 0) return false;
          state.items.sheetmusic -= 1;
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 14);
          gainDep(char, 8); char.alert = Math.max(0, char.alert - 6);
          n.expr = '跟着旋律放慢了呼吸';
          n.dialogue = '“这首旧曲子很久没听到了……别关，再放一会儿吧。”';
          addLog('【道具互动】你放起旧唱片，室内氛围迅速升温。', 'info'); playTone('ok');
        },
        'window_breeze'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + 11); n.tension = Math.max(12, n.tension - 8); n.noise = Math.max(4, n.noise - 5);
          gainTrust(char, 6); char.alert = Math.max(0, char.alert - 6);
          n.expr = '并肩望向窗外，肩线放松了些';
          n.dialogue = '“站在这里吹会儿风，脑子清醒多了。你不用急着说什么。”';
          addLog('你邀' + char.name + '走到窗边透气，气氛柔和下来。', 'info'); playTone('ok');
        },
        'touch_hair'(n, char, move, noiseMult) {
          const ok = char.trust >= 48 || char.dependency >= 40;
          if (ok) { n.compliance = Math.min(98, n.compliance + 13); n.tension = Math.min(100, n.tension + 15); gainDep(char, 9); n.expr = '没有躲开，耳尖微红'; n.dialogue = '“……别碰太久。”她嘴上这么说，却往你这边偏了一点。'; }
          else { n.compliance = Math.max(8, n.compliance - 6); char.alert = clamp100(char.alert + 8); n.expr = '略微偏头避开，神色警惕'; n.dialogue = '“我们还没熟到可以这样。”'; }
          addLog(ok ? '你替' + char.name + '拂开耳边碎发，她没有躲开。' : '你试图整理' + char.name + '的发丝，但她退开了半步。', ok ? 'info' : 'warn'); playTone(ok ? 'ok' : 'warn');
        },
        'flash_leverage'(n, char, move, noiseMult) {
          const levs = getPlayerLeverages(char.id);
          if (levs.length === 0) { showToast('你目前没有掌握她的把柄', 'warn'); return false; }
          n.compliance = Math.min(98, n.compliance + 26); n.tension = Math.min(100, n.tension + 22);
          char.alert = Math.min(100, char.alert + 8);
          n.expr = '瞳孔骤然一缩，呼吸停滞半秒';
          n.dialogue = '“你连这件事都查到了……别在这里说出口，我配合你就是了。”';
          addLog('【亮牌施压】你低声点出「' + levs[0].summary.slice(0, 18) + '…」，' + char.name + '被迫妥协。', 'warn');
          playTone('warn'); vibrate(35);
        },
        'pressure'(n, char, move, noiseMult) {
          n.compliance = Math.min(98, n.compliance + 14); n.tension = Math.min(100, n.tension + 20); n.noise = Math.min(100, Math.round(n.noise + 14 * noiseMult));
          char.alert = Math.min(100, char.alert + 10);
          const l = NEG_PRESSURE_LINES[char.id] || NEG_PRESSURE_LINES.gu;
          n.expr = l.expr; n.dialogue = l.text;
          addLog('步步紧逼试探底线，' + char.name + '在压力下让步。', 'warn'); playTone('warn');
        },
        'act:'(n, char, move, noiseMult) {
          const actId = move.slice(4);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.act || !(ACTS.some(x => x.id === actId) || MORE_ACTS.some(x => x.id === actId))) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, actPrefKind(char.id, actId)), actId), 'actTried', 'act', 'actMood');
        },
        'pace:'(n, char, move, noiseMult) {
          const actId = move.slice(5);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.pace || !PACES.some(x => x.id === actId)) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, prefKind(PACE_PREF, char.id, actId)), actId), 'paceTried', 'pace', 'paceMood');
        },
        'toy:'(n, char, move, noiseMult) {
          const actId = move.slice(4);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.toy || !TOYS.some(x => x.id === actId)) return false;
          resolveAsk(n, char, actId, applySceneBias(loosen(char.id, prefKind(TOY_PREF, char.id, actId)), actId), 'toyTried', 'toy', 'toyMood');
        },
        'scene:'(n, char, move, noiseMult) {
          const actId = move.slice(6);
          const scene = SCENES.find(x => x.id === actId);
          if (n.step !== 2 || !willing(n) || n.compliance < 55 || n.scene || !scene || !sceneAvailable(scene)) return false;
          resolveAsk(n, char, actId, applySceneBias(prefKind(SCENE_PREF, char.id, actId), actId), 'sceneTried', 'scene', 'sceneMood');
          if (n.scene === 'expose') n.noise = Math.min(100, n.noise + 10);
          if (n.scene === actId && scene.noise) n.noise = Math.max(0, Math.min(100, n.noise + scene.noise));
          if (n.scene === actId && SCENE_AFTER[actId] && n.sceneMood !== 'cool') showMoment(artRoomScene(state.player.zone, char.id), char.name + ' · ' + scene.label, moreReact(char, actId, n.sceneMood));
        },
        'advance'(n, char, move, noiseMult) {
          if (n.compliance < 55 && n.step < 2) { showToast('当前配合度不足 55%，请先用安抚、耳语、递酒或亮牌提升配合度', 'warn'); playTone('warn'); return false; }
          if (n.step === 2 && willing(n) && n.compliance >= 55 && !n.act) { showToast('先选她愿意的方式，或就此停下', 'warn'); playTone('warn'); return false; }
          n.step += 1; n.noise = Math.min(100, Math.round(n.noise + (state.player.zone === 'basement' ? 6 : 16) * noiseMult));
          const pack = getDialoguePack(char, n.step, state.player.zone);
          n.expr = pack.expr; n.dialogue = pack.text;
          bondGreeting(n, char);
          if (n.step === 4 && n.rounds === 2 && willing(n)) { n.dialogue = AFTER[char.id].twice; n.expr = '累得不想动，也不肯松手'; }
          spawnRipple(char.nx, char.ny, CHAR_COLORS[char.id]);
          if (n.step === 1 || n.step === 2) {
            state.characters.filter(c => c.zone === state.player.zone && c.id !== char.id).forEach(witnessNegotiation);
          }
          playTone('ok');
          if (n.step === 1 || n.step === 2) maybeScare();
          if (n.step === 3 && willing(n) && n.tension >= 70) {
            const warm = n.actMood === 'like';
            gainTrust(char, warm ? 6 : n.actMood === 'cool' ? 1 : 4); gainDep(char, warm ? 8 : n.actMood === 'cool' ? 3 : 6);
            const extra = [n.pace && ('节奏：' + actLabel(n.pace)), n.toy && ('道具：' + actLabel(n.toy)), n.scene && ('场面：' + actLabel(n.scene))].filter(Boolean).join(' · ');
            const again = recalls(char.id) && !bondOf(char.id).n && !!n.act && n.actMood !== 'cool';
            if (again) char.echoDm = true;
            const peak = roomMoodLine() + '\n' + (n.envy ? '憋了很久的那口气，全化在你怀里了。\n' : '') + (again ? ECHO[char.id].after + '\n' : '') + (extra ? extra + '\n' : '') + (n.sceneMood !== 'cool' && SCENE_AFTER[n.scene] ? SCENE_AFTER[n.scene] + '\n' : '') + (n.actMood === 'cool' || n.sceneMood === 'cool' ? '她到了，却像隔着一层没有化开的雨。\n' : '') + (n.found ? '你又回到她的' + findNamed(TOUCH, TOUCH_SECRET[char.id]).label + '。她早就在等。\n' : '') + ((n.sceneDone || []).length > 1 ? (n.scene === 'sm' ? '那个约好的词，她一直没有用上。' : n.sceneDone.includes('free') ? '她手腕上那圈浅红，成了今夜唯一的首饰。' : '带子还系着。她说，先别解。') + '\n' : '') + heatOf(char.id).peak;
            n.dialogue = (warm ? '她伏在你肩上，比刚才更近。\n' : '她伏在你肩上，很久没有说话，心跳还没有慢下来。\n') + pack.text;
            if (n.act && n.actMood !== 'cool') keepsake(char.id, keepOf(char.id).first && bondTier(char.id) >= 3 ? 'deep' : 'first', ['lamp'], dayText(peak));
            if (state.momentsOff) n.dialogue = peak + '\n' + pack.text;
            else showMoment(artLampOut(char.id), '灯灭了', dayText(peak));
          } else if (n.step === 3 && willing(n) && n.act && n.actMood === 'cool') {
            n.dialogue = '她整理衣袖，语气淡了些。“下次，先问我想要哪一种。”\n' + pack.text;
          }
        },
        'her_way'(n, char, move, noiseMult) {
          if (n.step !== 1 || !n.invited || n.herWay || !willing(n)) return false;
          n.herWay = true; n.dialogue = INVITE[char.id].lead; n.expr = '目光一刻也没有离开你';
          n.tension = Math.min(100, n.tension + 18); gainDep(char, 5); gainTrust(char, 2); playTone('beat'); vibrate([20, 60, 20]);
        },
        'wish'(n, char, move, noiseMult) {
          if (n.step !== 2 || !n.wish || n.act || !willing(n) || n.compliance < 55) return false;
          resolveAsk(n, char, n.wish, 'like', 'actTried', 'act', 'actMood');
          gainTrust(char, 3); gainDep(char, 3); n.expr = '得偿所愿，笑意藏也藏不住';
        },
        'play:'(n, char, move, noiseMult) {
          doSceneStep(n, char, move.slice(5));
        },
        'touch:'(n, char, move, noiseMult) {
          doTouch(n, char, move.slice(6));
        },
        'lead:'(n, char, move, noiseMult) {
          const who = move.slice(5);
          if (n.step !== 2 || n.lead || !n.act || !willing(n) || n.compliance < 55 || !LEAD_LINE[char.id][who]) return false;
          const like = LEAD_LIKE[char.id] === who;
          n.lead = who; n.dialogue = LEAD_LINE[char.id][who]; n.expr = like ? '眼神暗下来，不再等了' : '有些意外，却没有拒绝';
          n.tension = Math.min(100, n.tension + (like ? 18 : 10)); gainDep(char, like ? 7 : 4); if (like) gainTrust(char, 3);
          playTone('beat'); vibrate([20, 60, 20]);
        },
        'hold'(n, char, move, noiseMult) {
          if (n.step !== 4 || n.held || n.stopped || !willing(n) || !advanceMinutes(10)) return false;
          n.held = true; n.dialogue = n.envy ? ENVY[char.id].after : PILLOW[char.id]; n.expr = '眼睛半闭着，不想动';
          gainTrust(char, 4); gainDep(char, 5); char.alert = clamp100(char.alert - 8); playTone('ok');
        },
        'after:'(n, char, move, noiseMult) {
          afterMove(n, char, move.slice(6));
        },
        'linger'(n, char, move, noiseMult) {
          n.linger = n.linger || 0;
          if (n.step !== 2 || n.linger >= 3 || !willing(n) || n.compliance < 55) return false;
          n.dialogue = heatOf(char.id).linger[n.linger]; n.expr = ['视线落在你的唇上', '呼吸越来越乱', '指尖收紧，不肯松开'][n.linger];
          n.linger += 1; n.tension = Math.min(100, n.tension + 14); n.noise = Math.min(100, Math.round(n.noise + 12 * noiseMult));
          gainDep(char, 7); gainTrust(char, 3); checkEvolution(char);
          playTone('beat'); vibrate([20, 60, 20]);
          maybeScare();
        },
        'violate'(n, char, move, noiseMult) {
          const cid = n.conditions.find(x => !n.violated.includes(x));
          char.trust = Math.max(0, char.trust - 18); char.alert = Math.min(100, char.alert + 18);
          n.crossed = true;
          if (cid) {
            const clbl = condLabel(cid, char.id);
            breakCondition(char, cid, '');
            addRecord('transgression', 'player', char.id, '越界记录：违背约定「' + clbl + '」。');
            addLog('【越界违约】违背「' + clbl + '」，' + char.name + '记下跨晚债务。', 'danger');
          } else {
            addRecord('transgression', 'player', char.id, '越界记录：未经' + char.name + '同意越过边界（无约定条件）。');
            addLog('【越界】你越过了' + char.name + '的边界，她的信任骤降。', 'danger');
          }
          n.step = 3; const pack = getDialoguePack(char, 3, state.player.zone);
          n.expr = '目光骤冷，沉默记账'; n.dialogue = pack.text;
          playTone('danger'); vibrate([50, 30, 50]);
        },
        'stop'(n, char, move, noiseMult) {
          n.step = 3; n.stopped = true; n.expr = '长舒一口气，目光柔和';
          n.dialogue = '“谢谢你停在这里……至少我知道你还会顾及我的界限。”';
          gainTrust(char, 10);
          addLog('主动在越线前止步，' + char.name + '信任度提升。', 'info'); playTone('ok');
        },
        'finish_warm'(n, char, move, noiseMult) {
          if (!n.stopped) char.intimacyCount += 1;
          if (move === 'finish_warm') { gainTrust(char, 8); gainDep(char, 14); if (willing(n) && !n.crossed && char.bondKey !== phaseIndex()) char.alert = Math.max(Math.min(char.alert, 20), char.alert - 8); }
          else { gainDep(char, 6); char.alert = Math.min(100, char.alert + 8); }
          if (willing(n) && n.act && n.actMood !== 'cool') deepenBond(n, char);
          if (willing(n) && n.act && n.actMood !== 'cool') state.afterglow = [...(state.afterglow || []).filter(x => x !== char.id), char.id];
          checkEvolution(char);
          addRecord('intimacy', 'player', char.id, '在' + ROOMS[state.player.zone].name + '与' + char.name + (n.stopped ? '的交互中途止步' : '完成边界交互') +
            (n.violated.length ? '（违约）' : n.crossed ? '（越界）' : n.stopped ? '' : '（履约）') +
            (n.act ? '，动作：' + actLabel(n.act) : '') +
            (n.pace ? '，节奏：' + actLabel(n.pace) : '') +
            (n.toy ? '，道具：' + actLabel(n.toy) : '') +
            (n.scene ? '，场面：' + actLabel(n.scene) : '') + (n.rounds === 2 ? '，又来了一次' : '') +
            (n.conditions.length ? '，约定：' + n.conditions.map(id => condLabel(id, char.id)).join('、') : '') + '。');
          addLog('【归档】与' + char.name + '的本轮交互已写入跨晚档案。', 'info');
          if (!n.stopped && !n.crossed) { checkJealousy([char.id], willing(n) && n.act && n.actMood !== 'cool'); checkQuest('visit', char.id); }
          if (n.crossed) bumpRumor(12, '越界违约');
          evaluateBadges();
          state.negotiation = null; showToast('已归档至跨晚档案', 'info'); playTone('ok');
        },
      };
      NEG_MOVES['finish_cold'] = NEG_MOVES['finish_warm'];
      function playNegMove(move) {
        const n = state.negotiation;
        if (!n) return;
        if (pendingTerm()) { showToast('请先回应她提出的条件', 'warn'); return; }
        if (n.scare) return;
        const char = getChar(n.targetId);
        if (NEG_PREF_MOVES.includes(move)) {
          n.moves = n.moves || [];
          if (n.moves.includes(n.step + move)) return;
          const need = NEG_MOVE_ITEM[move], canUse = !need || (state.items && state.items[need] > 0);
          if (canUse) {
            n.moves.push(n.step + move);
            if ((CHAR_PREFS[char.id] || []).includes(move)) {
              n.compliance = Math.min(98, n.compliance + 4);
              gainTrust(char, 3);
              showToast('契合' + char.name + '的偏好（配合+4 信任+3）', 'info');
            }
          }
        }
        const noiseMult = ((state.player.zone === 'basement' && state.perks && state.perks.basementSoundproof) ? 0.5 : 1.0) * (state.modifierId === 'storm' ? 0.65 : 1.0);
        if (state.intenseTone && (move === 'whisper' || move === 'linger')) { n.tension = Math.min(100, n.tension + 4); vibrate([16, 42, 16]); }

        const colon = move.indexOf(':'), handler = NEG_MOVES[colon > 0 ? move.slice(0, colon + 1) : move];
        if (handler && handler(n, char, move, noiseMult) === false) return;
        saveState(); renderUI();
      }
      // ===== 图鉴：跨周目保留，记下你见过的人、事和她们的喜好 =====
      // 数据存在 ALBUM_KEY 里（和徽章、结局同一份），重新开始也不会丢。
      const CODEX_PEOPLE = [
        ['lin', '林澈', '建筑测绘师'], ['shen', '沈微', '策展助理'], ['gu', '顾言', '财务顾问'], ['xu', '许诺', '独立记者'],
        ['jiang', '江晚', '钢琴师'], ['su', '苏棠', '侍酒师'], ['wen', '温以宁', '心理咨询师'], ['lu', '陆昭', '安保顾问']
      ];
      const codexName = id => (CODEX_PEOPLE.find(p => p[0] === id) || [id, id])[1];
      function codexProgress() {
        const alb = loadAlbum(), fates = seenFates();
        const gifts = new Set((alb.gifts || []).map(x => x.split(':').slice(0, 2).join(':')));
        return [
          ['结局', fates.length, 48], ['个人小线', (alb.personals || []).length, 16], ['她们之间', (alb.duos || []).length, 8],
          ['屋主的线索', new Set((alb.chapters || []).map(x => x.split(':')[0])).size, 5], ['礼物喜好', gifts.size, 64],
          ['房间机会', (alb.chances || []).length, 12]
        ];
      }
      function renderCodex() {
        const box = document.getElementById('codexView');
        if (!box) return;
        markTip('codex');
        const alb = loadAlbum(), fates = seenFates(), prog = codexProgress();
        const bar = ([name, n, total]) => '<div class="album-card"><b>' + name + '</b><strong>' + n + ' / ' + total + '</strong></div>';
        const giftOf = (id, kind) => (alb.gifts || []).filter(x => x.startsWith(id + ':') && x.endsWith(':' + kind)).map(x => GIFT_ITEMS[x.split(':')[1]]).filter(Boolean);
        const cards = CODEX_PEOPLE.map(([id, name, role]) => {
          const seen = fates.filter(k => k.startsWith(id + ':')).map(k => k.split(':')[1]);
          const like = giftOf(id, 'like'), dislike = giftOf(id, 'dislike'), fine = giftOf(id, 'neutral');
          const personal = [(alb.personals || []).includes(id) ? PERSONAL_SCENES[id].title : '', (alb.personals || []).includes(id + ':2') ? PERSONAL_SCENES_2[id].title : ''].filter(Boolean).join('、') || '尚未发现';
          const duos = (alb.duos || []).filter(k => k.split('+').includes(id)).map(k => codexName(k.split('+').find(x => x !== id)));
          const lines = [
            '结局 ' + seen.length + ' / 6' + (seen.length ? '：' + seen.map(k => storyIndex[id].endings[k]).join('、') : ''),
            '喜欢的礼物：' + (like.length ? like.join('、') : '还没送对') + (dislike.length ? ' · 不太喜欢：' + dislike.join('、') : '') + (fine.length ? ' · 一般：' + fine.join('、') : ''),
            '个人小线：' + personal,
            '她们之间：' + (duos.length ? duos.join('、') : '尚未发现')
          ];
          return '<div class="album-card full"><b>' + name + ' · ' + role + '</b><span>' + lines.join('<br>') + '</span></div>';
        }).join('');
        const chapters = (alb.chapters || []).slice().sort();
        const plotLine = chapters.length ? chapters.map(x => { const [i, flag] = x.split(':'); return '第 ' + (Number(i) + 2) + ' 天「' + CHAPTERS[i].title + '」：' + (flag === 'keep' ? '收起来' : '摊开'); }).join('<br>') : '尚未发现';
        setHTML(box, '<div class="album-box">' + prog.map(bar).join('') +
          '<div class="album-card full"><b>屋主的线索</b><span>' + plotLine + '</span></div>' + cards + '</div>');
        const p = document.getElementById('codexProgress');
        if (p) p.textContent = prog.reduce((a, x) => a + x[1], 0) + ' / ' + prog.reduce((a, x) => a + x[2], 0);
      }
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
      // ===== 过场画面：只画物件与远影，不画人的状态 =====
      const RAIN = Array.from({ length: 26 }, (_, i) => { const x = (i * 71) % 400, y = (i * 113) % 400; return '<path d="M' + x + ' ' + y + 'l-5 26"/>'; }).join('');

      // 天台：对楼亮灯的窗越多，暴露越高；被看见时，其中一扇窗里站着人
      // 栏杆前的背影：披着外套、领口松开、外套滑下、被抱住、相吻
      function roofFigure(pose) {
        const head = x => '<circle cx="' + x + '" cy="246" r="11"/><path d="M' + (x - 11) + ' 246c-2-16 24-16 22 0 2 10 1 17-2 21h-18c-3-4-4-11-2-21z"/>';
        const slim = x => '<path d="M' + (x - 4) + ' 258h8l2 8c9 2 14 7 14 16l-3 28 5 48h-9l-9-40-5 0-9 40h-9l5-48-3-28c0-9 5-14 14-16z"/>';
        const man = (x, h) => '<circle cx="' + x + '" cy="' + h + '" r="11.500"/><path d="M' + (x - 5) + ' ' + (h + 11) + 'h10l3 8c14 3 19 11 20 26l3 44-3 ' + (364 - h - 89) + 'h-11l-9-34-9 34h-11l-3-' + (364 - h - 89) + ' -3-44c1-15 6-23 20-26z" transform="translate(0 0)"/>';
        const rim = d => '<path d="' + d + '" fill="none" stroke="#cda873" stroke-opacity=".55" stroke-width="1.200"/>';
        if (pose === 'slip') return '<g fill="#0a0a09">' + head(195) + slim(195) + '<path d="M176 288c-9 10-13 32-14 62h16c0-24 3-44 7-54zM214 288c9 10 13 32 14 62h-16c0-24-3-44-7-54z"/></g>' + rim('M180 268c-5 5-6 10-6 18M210 268c5 5 6 10 6 18');
        if (pose === 'hold') return '<g fill="#0a0a09">' + head(191) + '<path d="M176 262h30l8 96h-46z"/>' + man(203, 236) + '</g>' + rim('M181 262c-7 7-10 17-11 30M226 268c6 6 8 16 9 28');
        if (pose === 'kiss') return '<g fill="#0a0a09">' + '<g transform="rotate(7 184 300)">' + head(184) + slim(184) + '</g>' + man(210, 237) + '<path d="M192 272c12-6 26-8 38-4l-1 8c-12-3-24-1-35 5z"/></g>' + rim('M232 266c6 6 8 16 9 28');
        return '<g fill="#0a0a09">' + head(195) + '<path d="M190 258h10l3 8c12 3 17 10 18 24l5 58h-62l5-58c1-14 6-21 18-24z"/><path d="M182 346h9v18h-9zM199 346h9v18h-9z"/></g>' + rim('M176 268c-6 6-8 14-9 24l-4 54') + (pose === 'collar' ? rim('M186 262c4 6 14 6 18 0M213 268c7 6 9 14 10 24l3 40') : '');
      }
      function artRoof(risk, seen, pose, from) {
        const cells = Array.from({ length: 40 }, (_, i) => i), order = cells.slice().sort((a, b) => (a * 17) % 41 - (b * 17) % 41);
        const lit = new Set(order.slice(0, Math.round(risk / 100 * 34))), was = new Set(order.slice(0, Math.round((from == null ? risk : from) / 100 * 34))), watcher = 19;
        const windows = cells.map(i => {
          const x = 66 + (i % 8) * 33, y = 34 + Math.floor(i / 8) * 36, w = seen && i === watcher;
          return '<rect x="' + x + '" y="' + y + '" width="17" height="22" fill="' + (w ? '#f0c987' : lit.has(i) ? '#a9834f' : '#20262a') + '"' + (!w && lit.has(i) ? ' opacity=".62"' : '') + (!w && lit.has(i) && !was.has(i) ? '><animate attributeName="opacity" from="0" to=".62" begin="' + (0.3 + (i % 5) * 0.25) + 's" dur=".5s" fill="backwards"/></rect>' : '/>') +
            (w ? '<path d="M' + (x + 3) + ' ' + (y + 22) + 'c0-8 3-9 5.500-9s5.500 1 5.500 9z" fill="#17130f"/><circle cx="' + (x + 8.5) + '" cy="' + (y + 9) + '" r="3.400" fill="#17130f"/>' : '');
        }).join('');
        return '<svg viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="mSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a3840"/><stop offset="1" stop-color="#12110f"/></linearGradient><radialGradient id="mPool"><stop offset="0" stop-color="#cda873" stop-opacity=".42"/><stop offset="1" stop-color="#cda873" stop-opacity="0"/></radialGradient></defs>' +
          '<rect width="390" height="400" fill="url(#mSky)"/><path d="M0 90h40v310H0zM346 60h44v340h-44z" fill="#1a2124"/><path d="M48 14h288v300H48z" fill="#171c1f"/>' + windows +
          '<ellipse cx="195" cy="352" rx="130" ry="34" fill="url(#mPool)"/><path d="M0 356h390v44H0z" fill="#12110f"/><path d="M0 322h390v5H0zM30 326h3v32h-3zM110 326h3v32h-3zM278 326h3v32h-3zM356 326h3v32h-3z" fill="#0d0d0c"/>' +
          roofFigure(pose) +
          '<g stroke="#cfd8da" stroke-opacity=".2">' + RAIN + '</g></svg>';
      }

      // 地下室：灯下的一把椅子。系着的带子表示受限，松开后垂落在地
      function artChair(tied) {
        return '<svg viewBox="0 0 390 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="mLamp" cx=".5" cy=".2" r=".75"><stop offset="0" stop-color="#8a6238"/><stop offset=".4" stop-color="#3a2b1e"/><stop offset="1" stop-color="#12110f"/></radialGradient></defs>' +
          '<rect width="390" height="400" fill="url(#mLamp)"/><g stroke="#0f0d0b" stroke-opacity=".5" fill="none"><path d="M0 70h390M0 140h390M0 210h390M0 280h390M60 0v70M170 0v70M300 0v70M20 70v70M120 70v70M250 70v70M350 70v70M70 140v70M320 140v70M20 210v70M120 210v70M280 210v70M370 210v70"/></g>' +
          '<path d="M195 0v52" stroke="#0a0a09" stroke-width="2"/><path d="M180 52h30l6 12h-42z" fill="#0a0a09"/><circle class="lamp" cx="195" cy="71" r="8" fill="#f3d3a0"/>' +
          '<path d="M0 310h390v90H0z" fill="#151210"/><ellipse cx="195" cy="352" rx="112" ry="18" fill="#0a0908" opacity=".7"/>' +
          '<g fill="none" stroke="#0b0a09" stroke-width="8" stroke-linecap="round"><path d="M152 150v200M238 150v200M152 156c26-10 60-10 86 0M152 196h86M152 262h86"/></g><path d="M144 256h102l12 18H132z" fill="#0b0a09"/><path d="M136 274v82M254 274v82" stroke="#0b0a09" stroke-width="8" stroke-linecap="round"/><path d="M148 150v104" stroke="#cda873" stroke-opacity=".5"/>' +
          (tied ? '<g fill="none" stroke="#b9605a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"><path d="M150 214c28 8 62 8 90 0M150 224c28 8 62 8 90 0"/><path d="M195 224c-26-22-40-6-24 4 8 4 18 0 24-4zM195 224c26-22 40-6 24 4-8 4-18 0-24-4z"/><path d="M193 226c-6 18-14 26-12 44M197 226c6 16 16 24 12 50"/></g>'
            : '<g fill="none" stroke="#b9605a" stroke-width="5" stroke-linecap="round"><path d="M226 256c12 6 14 30 8 52-6 24 18 40 44 34 22-6 20-22 2-20-20 2-22 26 6 32 16 4 34 0 44-6"/></g>') + '</svg>';
      }

      // 等本轮按钮绑定结束再判断，任何含选择或后续操作的剧情都不能自动带过。
      let momentSerial = 0;
      function trackReading(title, text, more) {
        const serial = ++momentSerial;
        if (more) return;
        Promise.resolve().then(() => {
          const panel = document.getElementById('moment');
          if (serial !== momentSerial || panel.classList.contains('hidden') ||
              document.getElementById('momentChoices').childElementCount ||
              document.getElementById('btnMomentClose').classList.contains('hidden')) return;
          try {
            const key = STORAGE_KEY + '_read', token = JSON.stringify([title, text]);
            const seen = JSON.parse(localStorage.getItem(key) || '[]');
            if (seen.includes(token)) {
              if (state.skipRead) { closeSheet('moment'); showToast('已跳过 · ' + title, 'info'); }
            } else localStorage.setItem(key, JSON.stringify([...seen.slice(-149), token]));
          } catch (e) {}
        });
      }

      // 电影风格仅为普通叙事画面提供场景与现有头像，不替换特殊提示图或改变任何剧情选择。
      function cinematicArt(zone, ids = [], chapter = '老宅片刻', detail = '') {
        const room = ROOMS[zone] || ROOMS.living;
        const bg = room.bgScene || room.id;
        const key = ASSETS.scenes[bg] ? bg : 'living';
        const people = [...new Set(ids)].filter(id => Object.hasOwn(ASSETS.chars, id)).slice(0, 2);
        const day = state.phase === 'day';
        const portraits = people.map(id => '<figure class="cinema-portrait"><img src="' + ASSETS.chars[id] + '" alt="" decoding="async"></figure>').join('');
        const rain = !day && ['rain', 'water'].includes(ROOM_FX[key]);
        const phase = dayLabel() + ' · ' + room.name;
        return '<div class="cinema-art' + (day ? ' cinema-day' : '') + (rain ? ' cinema-wet' : '') + '" aria-hidden="true">' +
          '<img class="cinema-bg" src="' + ASSETS.scenes[key] + '" alt="" decoding="async">' +
          '<div class="cinema-shade"></div><div class="cinema-weather"></div>' +
          '<div class="cinema-kicker"><span>夜约</span><i></i><span>' + chapter + '</span></div>' +
          (people.length ? '<div class="cinema-cast' + (people.length > 1 ? ' cinema-duo' : '') + '">' + portraits + '</div>' : '') +
          (detail ? '<div class="cinema-detail">' + detail + '</div>' : '') +
          '<div class="cinema-location"><i></i>' + phase + '</div></div>';
      }

      function showMoment(art, title, text, more, always) {
        if (!always) markAlbum('moments', title);
        if (state.momentsOff && !always) { showToast(title, 'info'); return; }
        trackReading(title, text, more);
        const artBox = document.getElementById('momentArt');
        artBox.innerHTML = art;
        document.getElementById('moment').classList.toggle('cinema-moment', !!artBox.querySelector('.cinema-art'));
        // 切换分镜时还原文字阅读位置；按钮不延迟出现，不限制玩家操作。
        artBox.nextElementSibling.scrollTop = 0;
        document.getElementById('momentText').scrollTop = 0;
        document.getElementById('momentTitle').textContent = title;
        const copy = document.getElementById('momentText');
        copy.textContent = '';
        if (artBox.querySelector('.cinema-art')) {
          const line = document.createElement('span');
          line.className = 'cinema-copy';
          line.textContent = text;
          copy.appendChild(line);
        } else copy.textContent = text;
        document.getElementById('momentChoices').innerHTML = '';
        document.getElementById('btnMomentClose').textContent = '继续';
        document.getElementById('btnMomentClose').classList.remove('hidden');
        const advance = document.getElementById('btnMomentAdvance');
        advance.classList.toggle('hidden', state.minutes < PHASE_LIMIT || busy() || openingOn || isOpen('nightReportModal'));
        advance.textContent = state.phase === 'night' ? '时间已到 · 结束今晚' : '时间已到 · 等到入夜';
        const mb = document.getElementById('btnMomentMore');
        mb.classList.toggle('hidden', !more);
        if (more) { mb.textContent = more.label; mb.onclick = more.run; }
        document.getElementById('moment').classList.remove('hidden');
        document.getElementById('btnMomentClose').focus({ preventScroll: true });
      }

      function toggleRestraint(charId, useLev) {
        const char = getChar(charId);
        if (!char || state.player.zone !== 'basement') return;
        if (!char.restrained) {
          if (outOfTime()) return;
          const comp = evaluateCompliance(char, [], useLev) - 15;
          if (comp < 52) {
            char.alert = clamp100(char.alert + 10);
            addLog(char.name + '拒绝被限制行动（配合度 ' + Math.max(5, comp) + '%）。', 'warn');
            playTone('warn'); showToast(char.name + '不同意被限制，需先建立信任', 'warn');
            closeSheet('sheetAction'); saveState(); renderUI(); return;
          }
          advanceMinutes(10);
          char.restrained = true; char.coerced = !!useLev; char.following = false; char.alert = Math.min(100, char.alert + 15);
          addRecord('restraint', 'player', char.id, char.name + '在地下室处于限制状态（跨晚保留）。');
          addLog('【地下室限制】对' + char.name + '施加了限制状态。', 'warn');
          playTone('warn'); vibrate(45); showMoment(artChair(true), char.name + (useLev ? '没有看你' : '同意了'), useLev ? '她伸出手，只因为你握着那件事。带子系好了，谁都没有说话。' : '带子系好，留了两指宽的余地。只要她开口，你就会解开。');
        } else {
          // 解除限制不受时段用尽影响
          addClock(10);
          char.restrained = false;
          state.records.forEach(r => { if (r.type === 'restraint' && r.targetId === char.id && !r.resolved) r.resolved = true; });
          addLog('【解除限制】解除了' + char.name + '的限制状态。', 'info');
          playTone('ok'); showMoment(artChair(false), '带子松开了', char.name + '活动了一下手腕，没有急着离开。');
        }
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // 和你越熟，越敢站到栏杆边
      function displayFear(char) { return ({ risk_averse: 28, hedonist: -15 }[char.traitKey] ?? 10) - bondTier(char.id) * (char.traitKey === 'risk_averse' ? 14 : 5); }
      function triggerRooftopDisplay(charId, useLev) {
        const char = getChar(charId);
        if (!char || state.player.zone !== 'rooftop' || outOfTime()) return;
        const comp = evaluateCompliance(char, [], useLev) - displayFear(char);
        if (comp < 52) {
          char.alert = Math.min(100, char.alert + 10);
          addLog(char.name + '拒绝在雨夜天台冒险展示（配合度 ' + Math.max(5, comp) + '%）。', 'warn');
          playTone('warn'); showToast(char.name + '抗拒天台暴露，可先搜查天台速记本或地下室拉闸断电', 'warn');
          saveState(); renderUI(); return;
        }
        if (!advanceMinutes(15)) return;
        // 她情愿、又没有别人在场，才一步步来；被把柄逼来的只有冷冷的一幕
        if (!useLev && !char.coerced && !state.momentsOff && !state.characters.some(c => c.zone === 'rooftop' && c.id !== char.id)) { spawnRipple(char.nx, char.ny, '#22d3ee'); roofStart(char); return; }
        const risk = computeExposure('rooftop');
        addLog('【天台展示】' + char.name + '在夜风中完成高风险展示（暴露 ' + risk + '%）。', 'warn');
        spawnRipple(char.nx, char.ny, '#22d3ee');
        const presentW = state.characters.filter(c => c.zone === 'rooftop' && c.id !== char.id);
        let seenBy = presentW.map(w => w.name).join('、');
        if (presentW.length > 0) {
          presentW.forEach(w => handleWitness(w, char, '天台展示'));
        } else if (Math.floor(Math.random() * 100) < risk) {
          const others = state.characters.filter(c => c.id !== char.id);
          const w = others[Math.floor(Math.random() * others.length)];
          seenBy = w.name;
          handleWitness(w, char, '天台展示（远处目击）');
        } else {
          gainDep(char, 12); checkEvolution(char);
          playTone('ok');
        }
        showMoment(artRoof(risk, !!seenBy), seenBy ? '有人看见了' : '没有人看见',
          char.name + '解下围巾，站进灯光里，没有躲。' + (seenBy ? '你抬起头时，' + seenBy + '正看着这里。' : '对楼的灯亮着，窗后始终没有人影。'));
        closeSheet('sheetAction'); saveState(); renderUI();
      }

      // ===== 天台：走到栏杆边 → 露到哪里 → 停多久、怎么对她 → 有人影时躲不躲 → 收尾 =====
      // show 依次为：松开领口、外套滑下肩、外套底下什么也不留
      const ROOF = {
        lin: { rail: '她一步一步走到栏杆边，手扶上去，又缩回来，再扶上去。“四十扇窗，”她数完了，声音发紧，“每一扇都看得见这里。”她没有往后退，只是回头看你，等你说下一句。',
          show: ['她解开两颗扣子，雨丝落进去，她轻轻一抖。“这样……算露出来了吗？”她拿不准，低头看了看自己，又抬头看你的脸，从你脸上找到了答案。', '外套从她肩上滑下去，挂在臂弯里。她的肩胛骨收得紧紧的，像一对还没有学会打开的翅膀。你说，站直。它们就慢慢地，打开了。', '她把扣子从下往上解开，然后抓着衣襟，迟迟没有松手。底下什么也没有。“你说可以，我就松。”你说可以。风替她做完了剩下的。'],
          stay: '你往后退了一步，只是看着她。她孤零零地站在那片开阔里，手抬起来想遮，又自己放了下去。“我不挡，”她小声说，“你想看，我就不挡。”', hold: '你从背后把她裹进自己的外套里。她绷着的脊背一下子软了，整个人向后靠过来，后脑勺抵着你的下巴，长长地出了一口气：“……现在我谁也不怕了。”', kiss: '你把她转过来，让她背靠着栏杆。身后是四十扇窗，她却闭上了眼睛，踮着脚迎上来，吻得又笨又用力，忘了自己站在哪里。',
          bold: '她抖得厉害，却没有躲。她拉起你的手，按在自己敞开的衣襟里，对着那扇窗，把下巴一点一点抬了起来：“……看见就看见吧。我是他的。”', hide: '你一转身，把她整个人挡在怀里。她揪着你的衣服，一动不敢动，过了好久才闷声问：“走了吗？”你说走了。她没有松手：“再挡一会儿。”',
          after: '你把她带到水箱后面，那里谁也看不见。她背贴着墙，腿还是软的，眼睛却比刚才还要亮。“在外面的时候，”她抓着你的袖口，“我一直在想，要是没有别人……你会对我做什么。”' },
        shen: { rail: '“好高。”她两只手都抓着你的胳膊，往下看了一眼，马上把脸埋进你袖子里。过了一会儿，她自己探出头来，往前挪了半步，又半步：“……你别放手，我就敢过去。”',
          show: ['她解一颗，抬头看看对面，再解一颗，再看看。锁骨露出来的时候，她自己先“呀”了一声，伸手捂住，又从指缝里看你有没有在笑。', '她让外套滑下去，两条胳膊抱住自己，冷得直缩，肩头上起了一层小小的疙瘩。“你快说好看，”她牙齿打着架催你，“你说了我就不冷了。”', '她背过身去弄了很久，转回来的时候把外套裹得严严实实。“……里面没有了，”她脸红得要滴血，抓着你的手伸进衣襟里，“不信你摸。”'],
          stay: '你松开手，退了一步。她慌了一下，然后发现自己居然站住了。她慢慢张开手臂，衣襟跟着敞开，雨落在她身上，她仰起脸笑了：“我一点都不怕了！你看见了吗？我一点都不怕！”', hold: '你从后面抱住她，把她两只冰凉的手拢在掌心里。她往你怀里钻，钻到不能再钻，小小声地说：“我能听见你的心跳，它在替我数还有几盏灯。”', kiss: '你低头吻她，她“唔”了一声，两只手不知道往哪里放，最后一把抓住了身后的栏杆，把自己拉成一张小小的弓，全都递到了你面前。',
          bold: '“有人……”她吓得一哆嗦，却没有往你身后躲。她吸了吸鼻子，踮起脚来，当着那扇窗，在你唇上响亮地亲了一下：“我、我又没有做坏事。我喜欢他，怎么啦！”', hide: '你一把将她抱起来，转身蹲到矮墙后面。她整个人缩在你膝盖上，紧张得直喘，喘着喘着，忽然噗嗤笑了，赶紧咬住你的肩膀才没有出声。',
          after: '水箱后面又窄又黑，她却像回到了自己的被窝里，手脚一下子都活过来了。“刚才那么冷，”她把冰凉的鼻尖贴在你脖子上，不老实地往下蹭，“你要赔我。要赔很多很多。”' },
        gu: { rail: '她踩着高跟鞋走过去，像走向一张谈判桌，手肘往栏杆上一撑。“对面那栋楼，”她漫不经心地说，“有一半是我客户的。”你问她怕不怕。她转过身来，背靠着栏杆：“我在想，要不要涨价。”',
          show: ['她单手解开领口，一颗，两颗，停在一个可以说是热、也可以说是邀请的位置。“合规，”她瞥你一眼，“目前为止，还合规。”', '外套滑到臂弯，露出一整片背。她没有回头，只是从眼镜边上斜斜地看过来：“愣着做什么。最好的位置给了你，不看，是违约。”', '她把外套拢了拢，走到你面前，拉着你的手放在腰带上。“里面是空的，”她说得像在通报一个数字，睫毛却颤了一下，“你拆，还是我拆？”'],
          stay: '你退开一步，抱起手臂看着她。她任你看，从容地换了条腿站着。十秒，二十秒，那份从容出现了第一道裂缝，她咬住了嘴唇内侧：“……你打算，看到什么时候。”', hold: '你从身后贴上去，把下巴搁在她肩头。她僵了一下，没有说话，手却慢慢覆上来，扣住了你环在她腰间的手。“五分钟，”她说，“不许告诉别人，我让人这样抱过。”', kiss: '她先动的手，扯着你的领口把你拉过去，自己靠上栏杆。口红蹭花了，她用拇指抹了抹你的唇角，看着指腹上那点红：“证据，现在在你身上。”',
          bold: '她看见了那道人影，眯起眼睛认了认，反而笑了。她摘掉眼镜递给你，当着那扇窗，慢慢地把腿环上了你的腰：“既然要留把柄，就留个值钱的。”', hide: '你侧身挡住她，顺势把她按进怀里。对面的人只看得见你的背影。她在你胸前，把呼吸压得又低又稳，过了一会儿，轻轻咬了一口你的扣子：“反应很快。加分。”',
          after: '你把她拽到水箱的阴影里，她的背撞在墙上，发出一声闷响。她没有喊疼，抬手摘了发夹，头发散了一肩。“外面那些，是演给别人看的，”她的声音全哑了，“这里才是正文。”' },
        xu: { rail: '她先把四周的楼看了一圈，哪扇窗有长焦的角度，哪扇没有，看完脸色都变了。“这里是活靶子，”她说。你说那就回去。她站着没动，过了几秒，咬着牙朝栏杆走了过去：“……我拍过那么多别人。”',
          show: ['她拉下风衣的拉链，只拉到胸口。手停在那儿，像按着一道闸门。“就到这里，”她说。你看着她。她瞪着你，又往下，拉了一寸。', '风衣从她肩头滑落，她条件反射地要去抓，被你轻轻握住了手腕。她挣了一下，没有真的用力，露着的肩膀在雨里微微发抖，目光一直钉在对面。', '“疯了，我一定是疯了，”她小声嘟囔着，两手抓住风衣的两边，“三秒。只给你看三秒。”她拉开了。你数到七，她才想起来要合上。'],
          stay: '你退到一步之外，学她平时的样子，用手指比了一个取景框，把她框在里面。她又气又窘，耳朵都红了，过了一会儿，却对着那个框，慢慢地，把头发撩到了一边。', hold: '你从背后抱住她，用外套把两个人一起裹紧。她终于不再盯着那些窗了，闭上眼，后背一下一下地撞着你的胸口，全是心跳：“……你挡着，我就当没有人。”', kiss: '你把她压在栏杆上吻。她起初还睁着眼睛，越过你的肩膀去看对面，看着看着，那双眼睛就失了焦，手从你的衣领伸进去，再也不管什么角度了。',
          bold: '“有镜头。”她浑身一紧。你等着她躲。她却深深吸了口气，扳过你的脸吻下来，另一只手朝那扇窗，竖起了一根手指。“拍，”她喘着气笑，“这张我批准了。”', hide: '她比你更快，抓着你就往矮墙后面一滚。两个人叠在一起，她趴在你身上，侧着耳朵听了很久。“没有快门声，”她松了口气，低下头，才发现自己的风衣，根本没有拉上。',
          after: '水箱后面是死角，她亲自验过的。她把你推进去，自己也挤进来，心跳还没有慢下来，手已经在解你的扣子了。“别问，”她说，“我现在一个问题都不想回答。你动手就是了。”' },
        jiang: { rail: '她提着裙摆走过去，把手放在湿漉漉的栏杆上，像放在琴键上，从左到右轻轻地抚了一遍。“这么大的地方，”她仰起头听雨，“就只有我们两个的声音。”',
          show: ['她把领口的系带抽开，风钻进去，衣襟轻轻地拍着她的胸口。“像翻谱子的声音，”她笑着说，按住了它，又松开手，让它继续翻。', '披肩滑下来的时候，她顺着它的去势转了半圈，把整片肩背交给了雨。水珠顺着脊沟往下走，她数着，“一，二，三，”数到腰窝那里，声音就断了。', '“我上台之前，也是这样的，”她抓着披肩的两角，胸口起伏着，“怕得要命，又想让人听见。”她松开手，披肩落在脚边，她在雨里，朝你一个人，行了个谢幕礼。'],
          stay: '你退开一步，坐在台阶上，像唯一的听众。她望着你，慢慢地哼起一支曲子，随着调子轻轻摇晃，衣襟开了又合，合了又开，每到最高的那个音，就停下来，让你看个清楚。', hold: '你从后面环住她，她把你的手拉到自己身前，一根一根手指摆好位置，像在教你一个和弦。“按住这里，”她往后仰着头，靠在你肩上，“……别松，这个音，我想让它响久一点。”', kiss: '你吻她，她含着没有哼完的那半句，全送进了你嘴里。栏杆硌着她的背，她也不管，手指在你后颈上，弹得一塌糊涂。',
          bold: '她看见了那扇窗后的人，怔了怔，眼里却慢慢亮了起来。她拉着你转了个身，让自己站到最亮的地方，把头仰过去，唱出了声，一点都没有压着。“我不想躲了，”她说，“这首本来就很好听。”', hide: '你用披肩把两个人一起罩住。小小的一团黑暗里，只剩下她的呼吸，又急又热。“休止符，”她用气声说，嘴唇碰着你的嘴唇，“……不许出声的地方，最难忍了。”',
          after: '水箱后面，雨打在铁皮上，叮叮咚咚响成一片。她勾着你的脖子不肯松，发梢上的水一滴一滴落进你的衣领。“正好，”她红着脸说，“这么吵，我可以大声一点了。”' },
        su: { rail: '她三步并作两步蹿过去，一屁股坐上矮墙，晃着两条腿，冲对面那栋楼吹了声口哨。“观众席还挺满，”她扭头看你，拍拍栏杆，“快点呀导演，角儿都等不及了。”',
          show: ['她把领口一扯，扣子崩掉一颗，骨碌碌滚进雨水里。“哎，算了，不要了。”她又扯开一颗，“反正今天，也用不着它们。”', '她把外套往后一抖，露出两个圆润的肩头，左边晃晃，右边晃晃，雨落上去都站不住脚。晃着晃着对上你的眼睛，她脸上的笑，忽然就烧成了别的东西。', '“猜猜我里面穿了什么？”她裹着外套，凑过来让你猜。你猜了三样，她都摇头，然后抓起你的手，塞进衣襟里，笑得花枝乱颤：“什么都没穿！傻了吧！”'],
          stay: '你退后一步，叫她站着别动。她撑了五秒就开始扭，又被你一个眼神钉住。没有人陪她闹，她就只剩下自己，被雨浇着，被你看着，看到后来，她居然害羞了：“……你、你说句话呀。”', hold: '你从背后搂住她，按住她晃个不停的腿。她老实了，往后一靠，后脑勺在你肩窝里蹭来蹭去。“其实有点冷，”她嘟囔着，“我就是嘴硬。你再搂紧一点，别让人知道。”', kiss: '她两条腿一勾，把你拽到跟前，捧着你的脸就亲，亲得满脸是水，分不清是雨还是她。亲完了，她舔舔嘴唇，意犹未尽：“露天的，就是比屋里头香。”',
          bold: '“哟，来真的啦？”她不但没有躲，还朝那扇窗挥了挥手，转身跨坐到你腿上，搂着你的脖子，大声说：“看仔细点！老娘的男人，只许看，不许摸！”', hide: '你捂着她的嘴，把她拖到了矮墙底下。她在你手心里笑个不停，笑得浑身发颤，伸出舌尖舔了你一下，趁你松手，扑上来就咬住了你的下巴。',
          after: '还没走到水箱后面，她就跳到了你背上，咬着你耳朵催你快点。你把她放下来，抵在墙上。她还在笑，笑着笑着声音就矮了下去，贴着你说：“刚才演的都是假的。现在想要，是真的。”' },
        wen: { rail: '她收了伞，走到栏杆边，安静地站了一会儿。“被看见，是人最早的愿望，”她说，“也是最早的恐惧。”她把手伸给你，指尖很凉，“我教别人面对它，教了十年。今天，请你陪我试一次。”',
          show: ['她解开高领后面那颗小小的扣子，把领子一寸一寸折下来，露出从来没有给人看过的那段脖颈。“就这么一点，”她自己也觉得惊讶，“我的手，居然在抖。”', '她让开衫沿着手臂褪下去，没有掉落，挽在手肘上，像一幅还没有完全揭开的画。她转过头来看你，发髻边上落了几缕碎发：“你现在在想什么？不用告诉我。我看见了。”', '“我出门之前，做了一个决定，”她把你的手放在开衫的第一颗扣子上，“里面，我什么都没有穿。”她的眼睛很静，胸口却起伏得厉害，“从那时候到现在，一共四十分钟，我一直在等你发现。”'],
          stay: '你退开一步，坐下，双手交叠，什么也不说。她站在你平时站的位置，成了被看的那一个。沉默很长。她终于笑着摇了摇头，把挡在身前的手拿开了：“……好吧。这就是我。”', hold: '你从背后拥住她，她的头慢慢地，慢慢地，靠到了你的肩上，像终于肯放下一件拿了很久的东西。“别说话，”她闭着眼睛，“让我什么都不分析，就这样，三分钟。”', kiss: '你吻她的时候，她睁着眼睛，想记住每一个细节。第二次吻下来，她就忘了要记。发髻散了，簪子掉在地上，清脆的一声，她没有去捡。',
          bold: '她顺着你的目光看见了那个人。很久，她轻轻地呼出一口气，转过身去，正对着那扇窗，把你的手拉过来，放在自己身上。“我不想再做躲在玻璃后面的那个人了，”她说，“这一次，换我被看见。”', hide: '你撑开伞，伞面往外一斜，把两个人都遮在后面。伞下的地方很小，她的额头贴着你的额头，笑意和呼吸都是温的：“……原来躲起来，也可以是这种感觉。”',
          after: '水箱后面，她靠着墙站定，抬手把被雨打湿的头发拢到一边，声音和平时一样温柔，说出来的话却不是：“刚才在外面，我已经，”她停了停，换成了更诚实的说法，“已经忍不住了。你不要对我太有耐心。”' },
        lu: { rail: '她先检查了门锁，又检查了四周的视线，然后走到栏杆前，背着手，跨立。“制高点，没有掩体，”她报告说，“作为安保顾问，我反对。”她顿了一下，摘下了帽子，“作为我自己……请下令。”',
          show: ['她解开领口第一颗扣子，接着是第二颗，停住，双手放回裤缝。风把领子吹开，露出锁骨上一道旧伤。她目视前方：“……第三颗，等你命令。”', '她把制服脱到手肘，肩背上的线条像刀刻出来的，雨水顺着往下淌。她站得和仪仗队一样直，只有后颈，在你的目光里，一点一点地红了。', '她拉开制服的拉链，拉到底，里面只有皮肤和雨。“全部卸除，”她的声音绷得很紧，手放在两侧，没有去遮，“现在，我是整栋楼最没有防备的人。”'],
          stay: '你退后一步，说，稍息，不许动。她就那样敞着衣襟，站在雨里，一动不动。水珠从下巴滴到胸口，再往下，她一眼都没有看，只有腹部的肌肉，随着你的视线一寸一寸收紧。', hold: '你从背后抱住她。她本能地扣住你的手腕，那是擒拿的起手式，半秒之后，力气散了，她反手把你的手按得更紧：“后背，”她低声说，“从来没有交给过别人。”', kiss: '你扳过她的肩膀吻她。她的背撞在栏杆上，双手攥着横杆，攥得铁管吱呀作响，就是不敢来抱你，怕自己没有轻重。你说，准了。她几乎是立刻，就把你勒进了怀里。',
          bold: '“两点钟方向，有人。”她说完，却没有动。她看了那扇窗很久，抬起手，当着那个人的面，把剩下的扣子全解开了，然后低下头，把额头抵在你的手背上。“让她记住，”她抬起眼，“我归谁指挥。”', hide: '她一把将你按倒，用整个身体盖在你上面。雨打在她背上，她撑着手臂，一滴都没有让你淋到。“目标离开，”她低声说。过了很久，她还没有起来，“……警报，没有解除。”',
          after: '她拉着你退到水箱后面，三面是墙，她选的位置。她把敞开的制服整个脱下来，铺在地上，铺得平平整整，然后抬头看你，眼睛烧得发亮：“阵地，已经布置好了。请你，进攻。”' }
      };
      const ROOF_SHOW = [['只松开领口', 0, 6], ['让外套滑下肩', 8, 10], ['外套底下，什么也不留', 16, 14]];
      const ROOF_MOVE = { stay: ['退后一步，看着她', 14, 10, 0], kiss: ['让她靠着栏杆，吻她', 8, 8, 3], hold: ['从身后抱住她', -10, 4, 7] };

      // 对楼有人望过来的几率：按天台此刻的暴露打个折，再加上你们有多大胆
      function roofRisk(run, more) { return Math.max(3, Math.min(85, Math.round(computeExposure('rooftop') * 0.32) + run.heat + more)); }
      function roofStage(char, run, title, text, opts) {
        const risk = roofRisk(run, 0), from = run.lit == null ? risk : run.lit;
        run.lit = risk;
        saveState(); renderUI();
        openingStep(artRoof(Math.min(98, 12 + risk * 1.5), !!run.watched, run.pose, 12 + from * 1.5), title, text, opts);
      }
      function roofStart(char) {
        const run = { heat: 0, pose: 'coat', used: [], show: 0 };
        // 露得越多，越要她信你；及时行乐的人不用等
        const deep = char.trust >= 75 || char.traitKey === 'hedonist' || bondTier(char.id) >= 2;
        addLog('【天台展示】' + char.name + '走到了栏杆边。', 'info');
        closeSheet('sheetAction');
        roofStage(char, run, '栏杆边', ROOF[char.id].rail, [...ROOF_SHOW.slice(0, deep ? 3 : 2).map((x, k) => [x[0], roofRisk(run, x[1]) + '% 有人望过来', () => roofShow(char, run, k)]), ['就到这里，回去', '', () => roofCoat(char, run)]]);
      }
      function roofShow(char, run, k) {
        run.heat += ROOF_SHOW[k][1]; run.show = k; run.pose = ['collar', 'slip', 'slip'][k];
        gainDep(char, ROOF_SHOW[k][2]);
        roofRoll(char, run, ROOF[char.id].show[k]);
      }
      function roofMove(char, run, m) {
        if (!advanceMinutes(10)) return;
        run.used.push(m); run.heat = Math.max(-12, run.heat + ROOF_MOVE[m][1]);
        if (m !== 'stay') run.pose = m;
        gainDep(char, ROOF_MOVE[m][2]); if (ROOF_MOVE[m][3]) gainTrust(char, ROOF_MOVE[m][3]);
        roofRoll(char, run, ROOF[char.id][m]);
      }
      function roofRoll(char, run, text) {
        checkEvolution(char); playTone('beat'); vibrate([20, 60, 20]);
        if (Math.random() * 100 < roofRisk(run, 0)) {
          run.watched = true; run.heat += 10;
          roofStage(char, run, '对面多了一个人影', text + '\n有一扇窗，忽然比别的都亮。窗后站着一个人，正朝这边望。', [
            ['转身挡住她', '65% 认不出是谁', () => roofHide(char, run)], ['不躲，让那个人看', '会留下把柄，她会更投入', () => roofBold(char, run)]]);
          return;
        }
        roofNext(char, run, ['雨里', '更亮了', '还是没有人', '整栋楼都亮着'][Math.min(3, run.used.length)], text);
      }
      function roofNext(char, run, title, text) {
        const left = state.minutes + 10 <= PHASE_LIMIT ? Object.keys(ROOF_MOVE).filter(m => !run.used.includes(m)) : [];
        roofStage(char, run, title, text, [...left.map(m => [ROOF_MOVE[m][0], roofRisk(run, ROOF_MOVE[m][1]) + '% 有人望过来', () => roofMove(char, run, m)]),
          ['带她到没人看见的地方', '接着亲近', () => roofAfter(char, run)], ['替她披好外套', '+信任', () => roofCoat(char, run)]]);
      }
      function roofWitness(char) {
        const pool = state.characters.filter(c => c.id !== char.id && !c.restrained), w = pool[Math.floor(Math.random() * pool.length)];
        if (w) handleWitness(w, char, '天台展示（远处目击）');
        return w ? w.name : '有人';
      }
      function roofHide(char, run) {
        const safe = Math.random() < 0.65;
        run.watched = false; run.pose = 'hold'; run.heat -= 6; gainTrust(char, 5);
        const who = safe ? '' : roofWitness(char);
        roofNext(char, run, safe ? '那扇窗暗了' : '晚了一步', ROOF[char.id].hide + '\n' + (safe ? '等你再抬头，那扇窗已经暗了。' : '可是' + who + '已经认出了你们。'));
      }
      function roofBold(char, run) {
        const who = roofWitness(char);
        run.bold = true; run.watched = true; run.pose = 'kiss'; gainDep(char, 14); gainTrust(char, 4);
        addMemory(char.id, '在天台上，她当着别人的面，没有躲。');
        checkEvolution(char); saveState(); renderUI();
        roofNext(char, run, '她没有躲', ROOF[char.id].bold + '\n窗后的人是' + who + '，站了很久，才把灯关掉。');
        run.watched = false;
      }
      function roofKeep(char, run, text) { keepsake(char.id, 'roof', ['roof', run.pose, 40], ROOF[char.id].rail + '\n\n' + ROOF[char.id].show[run.show] + (text ? '\n\n' + text : '')); }
      function roofAfter(char, run) {
        roofKeep(char, run, ROOF[char.id].after);
        closeSheet('moment');
        addLog('【天台展示】' + char.name + '把你拉进了水箱后面的阴影里。', 'info');
        openedByHer(char, { step: 2, tension: Math.min(92, 60 + run.show * 6 + run.used.length * 5 + (run.bold ? 8 : 0)), expr: run.bold ? '还在发抖，却在笑' : '头发上全是雨', dialogue: ROOF[char.id].after });
      }
      function roofCoat(char, run) {
        if (run.pose !== 'coat') roofKeep(char, run, run.used.length ? ROOF[char.id][run.used[run.used.length - 1]] : '');
        gainTrust(char, run.used.length || run.show ? 6 : 3); char.alert = clamp100(char.alert - 5);
        addLog('【天台展示】你替' + char.name + '披好外套，一起下了楼梯。', 'info');
        playTone('ok'); closeSheet('moment'); saveState(); renderUI(); showToast('你替她披好外套，她靠了你一会儿', 'info');
      }

      function leakLeverage(recId) {
        const rec = state.records.find(r => r.id === recId);
        if (!rec || rec.resolved) return;
        const target = getChar(rec.targetId);
        if (!advanceMinutes(10)) return;
        rec.resolved = true;
        if (target) { target.trust = Math.max(0, target.trust - 30); target.alert = Math.min(100, target.alert + 30); checkEvolution(target); }
        state.characters.forEach(c => { if (c.id !== rec.targetId) c.alert = Math.min(100, c.alert + 12); });
        addLog('【把柄泄露】关于' + (target ? target.name : '目标') + '的秘密在宅内传开，全员警觉飙升！', 'danger');
        bumpRumor(20, '把柄公开');
        if (target) pushIncomingDm(target.id, '是你把这件事捅出去的？好，这笔账我们慢慢算。');
        playTone('danger'); vibrate([50, 40, 70]); showToast('秘密已扩散！宅内关系网剧烈震荡', 'danger');
        saveState(); renderUI();
      }
      // ===== 雨夜谜题：旧值班室 =====
      // 结案「消失的楼梯」后，地下室墙上多出一扇小门。门上三道拨盘，每道问一件你查过的事。
      // 三道都答对才能开门；答错一道要花 5 分钟重新拨回原位，从第一道再来。答案都写在证物与结案文字里。
      const DUTY_ROOM_QUESTIONS = [
        { q: '第一道拨盘刻着一行小字：“那一晚的巡逻，是谁写下了『已处理』？”', hint: '健身房储物柜里的旧值班表',
          options: [['lu', '陆昭'], ['lin', '林澈'], ['gu', '顾言']], answer: 'lu' },
        { q: '第二道拨盘：“每个周四，是谁在听那首夜曲？”', hint: '琴凳里的点播单与主机里的语音',
          options: [['xu', '许诺'], ['shen', '沈微'], ['wen', '温以宁']], answer: 'shen' },
        { q: '第三道拨盘：“门禁副卡的背面，写着哪里的编号？”', hint: '凉亭石缝里的门禁卡',
          options: [['basement', '地下室'], ['rooftop', '天台'], ['suite', '二楼套房']], answer: 'suite' }
      ];
      const DUTY_ROOM_LOG = '门开了。屋里只有一张铁桌和一本值班日志。\n' +
        '最后一页写着：“雨夜停电那次，是我把楼梯封上的。值班的人都走了，脚步声还会在夜里响。不是鬼，是风从楼梯缝里过。”\n' +
        '下面没有署名，只画了一个小小的灯泡。你把日志合上，放回原处。';

      function dutyRoomFound() { return !!(state.caseResults && state.caseResults.key); }
      function openDutyRoom() {
        if (!dutyRoomFound() || busy()) return;
        if (state.player.zone !== 'basement') return;
        if (state.dutyRoom === 'open') {
          showMoment(artDoor(), '旧值班室', '日志还放在铁桌上。最后一页的小灯泡，你已经认得了。', null, true);
          momentOptions([['离开', '', () => closeSheet('moment')]]);
          return;
        }
        dutyRoomStep(0);
      }
      function dutyRoomStep(i) {
        const d = DUTY_ROOM_QUESTIONS[i];
        showMoment(artDoor(), '旧值班室 · 第' + (i + 1) + '道', d.q + '\n（线索：' + d.hint + '）', null, true);
        momentOptions([
          ...d.options.map(([id, label]) => [label, '', () => dutyRoomAnswer(i, id)]),
          ['先不开了', '下次从第一道开始', () => closeSheet('moment')]
        ]);
      }
      function dutyRoomAnswer(i, id) {
        if (id !== DUTY_ROOM_QUESTIONS[i].answer) {
          closeSheet('moment');
          if (!advanceMinutes(5)) { saveState(); renderUI(); return; }
          addLog('【旧值班室】拨盘咔哒一声弹回原位。你花了 5 分钟把三道拨盘重新拨好。', 'warn');
          playTone('warn'); showToast('拨盘弹回去了，要从第一道重新来（5 分钟）', 'warn');
          saveState(); renderUI();
          return;
        }
        playTone('ok');
        if (i + 1 < DUTY_ROOM_QUESTIONS.length) { dutyRoomStep(i + 1); return; }
        state.dutyRoom = 'open';
        bumpRumor(-10);
        state.characters.forEach(c => { c.alert = clamp100(c.alert - 6); });
        addLog('【旧值班室】三道拨盘都对上了。值班日志解释了夜里的脚步声，宅里的人都松了口气（风声 -10，全员警觉 -6）。', 'info');
        evaluateBadges();
        saveState(); renderUI();
        showMoment(artDoor(), '旧值班室', DUTY_ROOM_LOG, null, true);
        momentOptions([['合上日志', '风声 -10 · 全员警觉 -6', () => closeSheet('moment')]]);
      }
      // ===== DM ACTIONS (LURE / DIVERT / REPLY) =====
      // A reload or import ends the typing delay without losing the reply.
      function deliverReply(game, id, reply) {
        const thread = game.dmThreads[id];
        thread.msgs.push(reply);
        if (game.activeTab !== 'messages' || game.activeDmId !== id) thread.unread++;
      }
      function sendDmReply(charId, kind, targetZone) {
        const char = getChar(charId);
        const th = state.dmThreads[charId];
        if (!char || !th) return;
        const dmKey = phaseIndex() + kind;
        if ((th.sent || []).includes(dmKey)) { showToast('这个时段已经用过这种说法了', 'warn'); return; }
        const nowStr = formatClock(state.minutes);
        if (!advanceMinutes(5)) return;

        th.sent = [...(th.sent || []).filter(k => k.startsWith(String(phaseIndex()))), dmKey];
        dmDivertOpen = false;
        let replyText = '';
        if (kind === 'reassure') {
          th.msgs.push({ from: 'me', time: nowStr, text: '放心，我不会多嘴。有需要随时发我位置。' });
          gainTrust(char, 8);
          char.alert = Math.max(0, char.alert - 8);
          const map = {
            lin:  '嗯，有你这句话我安心多了。你随时叫我，我都在。',
            shen: '真的吗……谢谢你。刚才在走廊里我一直觉得有人盯着我。',
            gu:   '算你识趣。只要你不乱递消息，今晚大家都能体面收场。',
            xu:   '口头承诺我听过太多，但我姑且记下你的善意。',
            jiang: '谢谢你特意告诉我。有你这句话，我今晚能弹得好一点。',
            su:   '这么贴心？那我留一杯最好的给你。',
            wen:  '收到。顺便说一句，你安慰人的时候，自己也在被安慰。',
            lu:   '知道了。你自己也锁好门。'
          };
          replyText = map[char.id] || '谢谢，有你这句话我踏实多了。';
          addLog('【私信】你安抚了' + char.name + '，她警觉下降。', 'info');
        } else if (kind === 'divert') {
          const otherZones = Object.keys(ROOMS).filter(z => z !== state.player.zone && z !== char.zone);
          const dstZ = (targetZone && otherZones.includes(targetZone)) ? targetZone : (otherZones[0] || 'living');
          th.msgs.push({ from: 'me', time: nowStr, text: '我刚看到有人在' + ROOMS[dstZ].name + '找你，好像有急事。' });
          if (char.restrained) {
            replyText = '……我现在根本走不开，你明知道的。';
          } else if (char.alert >= 75 && Math.random() < 0.45) {
            char.trust = clamp100(char.trust - 2); char.alert = clamp100(char.alert + 4);
            replyText = '……你确定？我刚从那边过来，别想轻易支开我。';
            addLog('【私信调虎离山】' + char.name + '警觉很高，识破了你的借口。', 'warn');
            showToast(char.name + '识破了调虎离山', 'warn');
          } else {
            char.zone = dstZ; char.following = false;
            const pos = roomCenter(dstZ, 2); char.tx = pos.nx; char.ty = pos.ny;
            replyText = '知道了，我这就去' + ROOMS[dstZ].name + '看一眼，稍后联系。';
            addLog('【私信调虎离山】成功将' + char.name + '支去了' + ROOMS[dstZ].name + '。', 'info');
            showToast(char.name + '已被支开前往' + ROOMS[dstZ].name, 'info');
          }
        } else if (kind === 'probe') {
          th.msgs.push({ from: 'me', time: nowStr, text: '其实我知道你今晚来这里不只是为了聚会。' });
          char.alert = Math.min(100, char.alert + 10);
          gainDep(char, 8);
          const map = {
            lin:  '……你是说老宅图纸的事吗？别在消息里提，见面我全告诉你。',
            shen: '你是不是看到我大衣口袋里的东西了？求你别告诉顾言……',
            gu:   '少在加密频道里虚张声势。有真凭实据就当面亮出来。',
            xu:   '敏锐是好事，但也容易惹麻烦。找个没人的房间单独聊？',
            jiang: '……你知道信封的事了？我没有照他们说的做，真的。',
            su:   '哎呀，被你尝出来了？来酒窖，我当面告诉你。',
            wen:  '你说得对。但你怎么知道的，比你知道什么更有意思。',
            lu:   '谁告诉你的？……算了，当面说。别在这里留文字。'
          };
          replyText = map[char.id] || '你听到了什么？别在消息里说，当面谈。';
          addLog('【私信试探】你点破了' + char.name + '的心事，她情绪明显波动。', 'warn');
        }
        th.replied = true; th.unread = 0;
        const reply = { from: 'them', time: formatClock(state.minutes), text: replyText };
        (th.pending ||= []).push(reply);
        playTone('ok'); saveState(); renderUI();
        setTimeout(() => {
          if (state.dmThreads[charId] !== th) return;
          th.pending.splice(th.pending.indexOf(reply), 1);
          deliverReply(state, charId, reply);
          playTone('ok'); saveState(); renderUI();
        }, 650);
      }

      // ===== 私聊：你一句，她一句。竖线分开的是一条条气泡 =====
      const CHAT = {
        lin: {
          open: '在画图。|其实没有在画。铅笔拿了半个小时，纸还是白的。', miss: '……|我把手机扣在桌上，又翻过来看了三遍。|你能不能再发一次。', tease: '哪一句？|那句不能打字。打出来，我就没办法假装没有想过了。',
          wear: '那件灰色的毛衣。|领口有点大，老是滑到肩膀下面。|我刚才没有把它拉回去。', photo: '拍了七张。只有这张没有发抖。', lower: '对不起，手滑了。|不是手滑。|……你看清楚了吗？', hand: '放了。|没有你的手重。也没有你的热。|我在学你的顺序，可是学到一半，就忘记下一步了。',
          come: z => '你别过来找我，我去' + z + '。|灯在左手边，不要开。', talk: '那我小声说。|你先到门口，没有敲门。你站在我身后，看我画画。然后线就断了。|……后面我说不出来了。你听我的呼吸，应该听得懂。', hold: '忍到什么时候？|好。我把两只手都放在桌子上，你可以放心。|我不放心我自己。',
          meet: '林澈在黑暗里坐着，手机屏幕还亮着，照出她半张脸。最后那行字她打了又删，没有发出来。你低头去看，写的是：快一点。', start: '她把手机塞进你手里，好像那是罪证。“刚才说的那些，都是真的，”她拉住你，整个人贴上来，毛衣领口又滑了下去，“现在，不用打字了。”', caught: n => '完了，' + n + '刚刚从我后面走过去。|我把手机塞进毛衣里了。好凉。' },
        shen: {
          open: '你怎么知道我在等你消息！！|没有等。就是刚好在看手机。看了一个小时。', miss: '啊啊啊啊啊|等一下，我去把脸埋一会儿|……我回来了。我也想你。想得胃里都在打滚。', tease: '你怎么还记得啊！|我是想说，下次可不可以，久一点。|好了我说完了我要把手机扔掉了',
          wear: '小熊睡衣。|骗你的。|是上次你说好看的那条裙子，我偷偷又穿上了，里面……里面没有来得及。', photo: '只许看，不许存！|……存也可以。不许告诉我。', lower: '啊啊我点错了！！|你什么都没有看见！|……看见了的话，好看吗？', hand: '放、放好了。|好奇怪，明明是我自己的手，可是一想到是你叫我放的，它就不听我的话了。|你快说点什么，我要坏掉了。',
          come: z => '我已经在往' + z + '跑了！|你慢一点来，让我先喘口气。|不对，你快一点来。', talk: '那你不许笑我哦。|我现在躺着，手机放在耳朵边上，假装是你在旁边。|然后你亲我，从这里，到这里，再到……|唔。我打不了字了。', hold: '不要嘛——|真的不可以吗？一下下也不可以？|……好吧。那我抱着枕头忍。枕头好可怜。',
          meet: '沈微跑得太急，一只鞋的带子都散了，站在那里扶着膝盖喘气，手机还紧紧攥在手里。看见你，她想说话，喘得说不出来，索性把手机举起来给你看：三个字，抱抱我。', start: '你一抱住她，她整个人就软了，热得像刚从被子里捞出来。“我在消息里可厉害了，”她把脸贴着你的胸口，声音越来越小，“见到你，就一句也不会了。你教我。”', caught: n => '呜哇' + n + '问我在笑什么！！|我说在看小猫。她不信。因为我脸好红。' },
        gu: {
          open: '在开会。|无聊透顶的会。说点我感兴趣的。', miss: '收到。|……你知不知道，我刚刚把“同意”念成了你的名字。', tease: '没说完的，都是要加钱的。|不过你可以先付定金。用嘴。',
          wear: '正装。扣子一颗没少，丝袜，高跟鞋。|你想听的不是这个。|好吧。里面是黑的，你没有见过。', photo: '样品。概不外传。', lower: '超出授权范围，已撤回。|看完整版，请本人到场。|……三秒钟，你应该看清了吧。', hand: '桌子底下，没有人看得见。|我现在一边在听他们报数，一边在想你。|他们刚刚问我有没有意见。我说，继续。',
          come: z => '会我提前散了。|' + z + '。你有五分钟。|第六分钟，我会开始计息。', talk: '你倒是会使唤人。|听着。我把门锁了，坐在他们刚才坐过的那张桌子上。鞋掉了一只。|另一只，你来脱。|……好了，剩下的，涉及商业机密。', hold: '你在跟我谈条件？|行。我倒要看看，是谁先违约。|……顾言，忍着。（这句是发给我自己的。）',
          meet: '顾言站得笔直，正装一丝不乱，正低头看表。只有靠近了才看得出来，她的呼吸比平时快，丝袜在膝盖上方，勾破了一道。', start: '“消息里，你的话很多，”她扯开自己的领口，露出那一线你没有见过的黑色，把你按在墙上，“现在，闭嘴。履约。”', caught: n => n + '看了一眼我的屏幕。|我告诉她是季度报表。她说，这报表，曲线不错。' },
        xu: {
          open: '你用的哪个号？这条线安全吗？|……算了。说吧，我在。', miss: '删掉。|删掉了吗？|删之前，截图发我一份。', tease: '我没有说完的话，是有原因的。|说完了，你就掌握全部证据了。|你先说，你想我说什么。',
          wear: '风衣。|就风衣。|你再问，我就要怀疑你是来套话的了。……是。里面什么都没有。', photo: '脸我裁掉了。你认得出来吧。|三十秒后自动失效。', lower: '泄密了，紧急撤稿。|你看到多少？|如实交代。', hand: '在走廊尽头，背靠着墙，能看见两边。|放了。|糟了，有脚步声。……我没有拿开。',
          come: z => z + '。别走正门。|我先去清场。看到一把倒放的椅子，就是我。', talk: '我说一遍，你听完就忘。|我把录音笔打开了，对着自己。从你的名字开始录。|录了四分钟。中间有一段，没有字，只有声音。|这份独家，不登报。', hold: '你这是在审讯我。|我受过训练，我能忍。|……训练里没有教过这个。',
          meet: '一把椅子倒放在那里。许诺从阴影里走出来，风衣的腰带系得很紧，两只手插在口袋里。她先看你身后，再看你，最后伸手，把你的手机关了机。', start: '“刚才的聊天记录，我已经全部销毁了，”她拉着你的手，放到风衣的腰带上，眼睛亮得吓人，“但是当事人，还有话要说。你自己来核实。”', caught: n => n + '刚才在我身后站了多久？|我把屏幕按灭了。她什么都没有说。这才可怕。' },
        jiang: {
          open: '刚刚写了四个小节，你的消息就来了。|现在变成五个了。', miss: '嗯。|我把这两个字，念了好几遍，每一遍，音高都不一样。|最好听的那一遍，是闭着眼睛念的。', tease: '那一句呀，本来就没有词。|是你手停下来的时候，我喉咙里剩下的那个音。|它到现在，还没有落下来。',
          wear: '一条很薄的裙子。背后是系带的。|我自己够不着，就没有系。|风一吹，就像你在后面。', photo: '光线不太好。|可是这样，像不像一首很慢的歌？', lower: '呀，弹错了。|这个音，不该现在出来的。|……你听见了，对不对？', hand: '放上去了。|原来想着你的时候，指尖碰到的地方，是会响的。|我咬着袖子呢，不敢让它太响。',
          come: z => '我在' + z + '等你。|不用快，慢慢走过来。|让我听着你的脚步声，一点一点变大。', talk: '那你把耳朵贴近一点。|先是很轻的，在左边。然后，右边。然后越来越快，快得我找不到拍子了。|……|最后那个长音，我是叫着你的名字唱完的。', hold: '要停在这里吗？|停在最不该停的地方。|好坏的作曲家。可是，我听你的。',
          meet: '江晚背对着你站着，裙子背后的带子果然散着，垂在腰间，随着她的呼吸轻轻地晃。她没有回头：“七步，”她轻声说，“你走了七步。第七步，最重。”', start: '你替她把带子系上，又解开。她往后靠进你怀里，喉咙里那个没有落下来的音，终于颤着落了下来：“……就是这里，”她抓住你的手，“从这里，接着弹。”', caught: n => n + '问我在哼什么。|我说，是一首新曲子。她说，听着脸红。' },
        su: {
          open: '哟，稀客啊！|老娘刚倒了杯酒，正缺个下酒的。你来得正好。', miss: '少来这套。|……再说一遍。|截图了啊！以后吵架，我就拿出来念！', tease: '我哪有没说完的话？老娘从来不憋着！|哦——那句啊。|我是想说，你裤子穿反了。哈哈哈哈哈哈哈',
          wear: '围裙。|你继续往下问呀。|没了！哈哈哈哈就围裙！后背凉飕飕的，等着你来捂呢。', photo: '角度是差了点，将就看！|真人比这个好看一百倍，这可不是吹。', lower: '哎哟喂，发早了！|这张得收费！|……你怎么不说话了？喘气呢？', hand: '你说放就放，我多没面子。|……放了。|别说，还挺像那么回事。就是没你会使劲儿。',
          come: z => z + '！麻溜的！|酒我带了，人我也带了。你带张嘴来就行。', talk: '成，老娘给你说段书。|话说那日月黑风高，你一脚踹开酒窖的门，二话不说，就把掌柜的摁在了酒坛子上……|哎，不行了，我自己把自己说热了。|后面的，欲知后事如何，你、你自己想。', hold: '啥？忍着？！|你当我是腌咸菜呢，还得闷着？|行！等我开坛那天，有你好受的！',
          meet: '苏棠歪在那儿，一手拎着酒，一手冲你勾手指头，外衣披得歪歪扭扭，底下真的就只有一条围裙。“看什么看，”她仰着下巴，耳朵却红透了，“说话算话，懂不懂！”', start: '她转过身去给你倒酒，这一转身，你就什么酒都不想喝了。她还没有得意够，就被你从后面抱住，手里的酒洒了一半：“哎哎——”她笑着往后靠，“刚才字儿打得那么慢，这会儿，手倒快。”', caught: n => n + '凑过来问我，跟谁聊得这么浪。|我说，跟你管得着吗。她脸比我还红，哈哈哈哈！' },
        wen: {
          open: '在看书。|准确地说，在看手机，书在腿上。你打断得正是时候。', miss: '我读到了。|按照惯例，我应该问你，这种感觉是从什么时候开始的。|可是我现在只想说，我也是。', tease: '你记得我没有说完，这件事本身，就已经让我心跳变快了。|那句话是：请不要停下来分析我。',
          wear: '你可以先猜。|高领的，白色。头发刚刚放下来，还是湿的，领子已经透了一点。|你猜的，和这个，差多少？', photo: '我不太会拍这种照片。|不过我想，只有你，看得懂我没有拍进去的部分。', lower: '撤回了。这是一个很典型的，趋避冲突。|想给你看的那个我，赢了一秒钟。|再聊下去，她可能会一直赢。', hand: '好。我照做了。|作为观察者，我应该描述一下感受。|……观察者，已经离席了。',
          come: z => '我想当面谈。|' + z + '，我会把灯调暗。|不用准备什么。你来，就是答案。', talk: '那么，我来做一次自由联想。|水。你的手。书签。门没有锁。你的声音。再近一点。再近一点。|……|对不起，后面的，不成句了。', hold: '延迟满足，是吗。|我教过很多人这个练习，从来没有一次，像现在这样，希望自己不及格。|我会忍的。你也不许偷跑。',
          meet: '灯调得很暗。温以宁坐在那里，长发还没有干，把白色的领口洇出一片半透明的水痕。书摊在她膝上，你看了一眼，还是你们开始聊天时的那一页。', start: '“我们现在，可以省掉问候，寒暄，和铺垫，”她合上书，把它放得远远的，然后牵着你的手，放在那片湿润的衣领上，“这些，刚才都已经聊完了。”', caught: n => n + '问我是不是不舒服，呼吸有点急。|我说，是书写得太好了。她看了一眼，书是合着的。' },
        lu: {
          open: '在岗。请讲。|（现在没有人。可以多讲一点。）', miss: '收到。|正在处理这条信息。|处理失败。请求重发。', tease: '那句话属于机密。|密级是：只能对你说。|内容是：别走。',
          wear: '制服。全套。|手套摘了。枪套也摘了。|再摘，就违反规定了。……你可以下命令。', photo: '侦察照片，一张。|请确认目标。', lower: '误发。请立即销毁。|你没有销毁，是不是。|……允许保留。', hand: '执行中。|报告：目标位置，体温偏高。|报告：执行人员，手不稳。|请求支援。',
          come: z => '坐标：' + z + '。|周边已清空。我等你，最多十分钟。|不，多久都等。', talk: '是。口述报告。|零时，你推开值房的门。我没有拔刀。|零时零二分，制服，全部，在地上。|零时零三分起，记录中断。原因：执笔人员，失去战斗力。', hold: '是。|原地待命。|……补充一句，这是我接过的，最难的命令。',
          meet: '陆昭站在暗处，军姿标准，手机握在背后。你走近了，才发现她的制服扣子错了一颗，从上到下，全都错开了一位。她显然是刚刚，才匆匆忙忙扣上的。', start: '你伸手去解那排扣错的扣子。她一动不动，喉头滚了一下，直到你解到最后一颗，才忽然抓住你的手腕，把你整个人带进了怀里：“支援到位，”她的声音哑得不成样子，“……现在，开始行动。”', caught: n => n + '经过我的岗位，问我为什么对着墙站。|我说，在检查墙。' }
      };
      // 熟了以后的两套：第一套是放得开，第二套是离不开；first 是她先发来的
      const CHAT_MORE = {
        lin: [{
          first: '你忙吗？|我有一个很专业的问题。|一扇门，如果里面的人一直想着外面的人，算开着，还是关着？', open: '在等你问我这句。|我把手机放在图纸正中间，这样你一亮，我就看得见。', miss: '我也是。|我本来想装得矜持一点的。只坚持了四秒。', tease: '全部。|顺序，时间，你的手在哪里。|我画了一张剖面图。你想看吗？不给你看。',
          wear: '在。|我没有洗，也没有熨。那几道褶子，我用手指描过一遍了，是你的手形。', photo: '你说要，我就拍了。|没有数拍了几张。', lower: '太亮了！|连脖子上那个印子都照出来了……|先撤回，我去找条围巾。', hand: '闭上了。|你在左边。你的呼吸在我耳朵后面。|……我刚才，叫出声了。很小的一声。', talk: '想要你把我放到那张大桌子上，把图纸都推到地上去。|想要你不要停下来问我可不可以。|可以。都可以。我现在就先答应你。', hold: '你学坏了。|好，我数格子。一张图纸上有四千八百个格子。|数到第九个，我就又在想你了。',
          meet: '林澈站在一地图纸中间，桌面已经自己清空了，擦得干干净净。她看看你，又看看桌子，耳朵一点一点红透：“我……只是顺手收拾了一下。”', start: '你把她抱上桌沿，桌腿响了一声。她慌忙去扶，扶到的却是你的肩膀，就再也没有松开。“承重我算过了，”她小声说，“两个人，没有问题。”' }, {
          first: '我不等你找我了。|我现在要说一句很不讲道理的话。|想要你。没有理由，没有尺寸，没有比例尺。', open: '在想你什么时候会问。|我连回答都写好了，写了三稿，最后留下来的只有两个字：过来。', miss: '那你怎么不早说。|我等了一天，把橡皮都捏碎了。', tease: '我画了一整套。|平面，立面，还有节点大样。|第三页你要有心理准备，那个姿势，我查了结构手册。',
          wear: '毛衣，脱了。|搭在台灯上，整个屋子都变成灰蓝色了。|还要继续吗？我不冷。', photo: '这是我最想让你看的。|以前我总站在光照不到的地方。这次我自己开的灯。', lower: '没有撤回。|你看多久都可以。|我也在看着你看。', hand: '一。二。|你数得太慢了。|……你数到七了吗？对不起，我没有等你。', talk: '语音 1:12|中间有一段没有声音，是我把脸埋起来了。|后面那一段，是没有来得及埋。', hold: '不讲道理。|我明天会去找你的，不敲门，用你给我的钥匙。|你最好把桌子也清空。',
          meet: '灯是亮着的，全都亮着。林澈就站在最亮的那一盏底下，没有躲，没有拿图纸挡着自己。“我以前觉得，被看见是一件很危险的事，”她朝你张开手，“你看。”', start: '她搂着你，踮起脚，一边吻一边把你往后推，推得一点章法也没有。撞到墙的时候，她还腾出一只手，垫在了你的脑后：“这面墙，硬。”她喘着说，“我不想停下来，等你疼完。”' }],
        shen: [{
          first: '在吗在吗在吗|没有事！|就是我刚刚打了一个喷嚏，想问问，是不是你在想我。', open: '在练习不看手机！|练习失败了。都怪你。', miss: '哼。|才分开多久呀。|……我也是。从你转身的那一秒开始的。', tease: '哪、哪个部分？|前面的我都记得。后面的，我只记得天花板在转。|要不你再示范一下，我好好记。',
          wear: '在我枕头底下！|我没有藏！就是，抱着睡比较容易睡着。', photo: '这次我用了滤镜。|没有用，骗你的。脸红是真的。', lower: '开亮了……啊不行不行！|太亮了，什么都藏不住了！|你、你就当是流星，看见了就许个愿。', hand: '闭上啦。|你先亲亲我的眼睛，然后往下。|往下……再往下一点点……|你怎么连想象里都这么会呀。', talk: '想要抱。|想要亲，亲到我说不出话的那种。|还想要那个。就是那个嘛！你明明知道的，非要人家打字！', hold: '那我睡前可以想你吗？|想也不可以？|那我偷偷想，不告诉你。啊，已经告诉你了。',
          meet: '沈微躲在帘子后面，以为自己藏得很好，底下露着一双光脚，脚趾头紧张得蜷了起来。你走过去，她在里面憋着气问：“猜，我是谁？”', start: '你连帘子带人一起抱住了。她在里头笑得直扭，好不容易露出一张脸，头发全带了电，毛茸茸地翘着。“猜对了，”她捧着你的脸宣布，“奖品是我，不许退货！”' }, {
          first: '我今天不想当乖小孩了。|我把灯留着，衣服没留。|你有十秒钟决定要不要回我。十，九，三，一。', open: '在想怎么把你骗过来。|我想了五个办法。第六个是直接说：我要你。', miss: '那我命令你，以后不许等。|想我了就要立刻、马上、跑着来。', tease: '这次换我折腾你。|我做了攻略的！|第一步，不许你动。第二步我忘了。反正就不许你动。',
          wear: '脱了。|脱的是发卡。嘻嘻。|好啦好啦，这次是真的。……风吹过来，才知道自己这么烫。', photo: '以前我只敢拍一个角。|这次我对着镜子，看着自己按的。|我觉得，我还挺好看的。', lower: '不撤回！|我数到三，也没有撤回！|你快夸我，快点快点。', hand: '你数，我听你的。|一……二……|不许跳数字！三后面怎么是三点五呀！你欺负人！', talk: '语音 0:58|你不许外放！！|最后那声不是哭，你知道的吧，是、是太喜欢了。', hold: '不听。|不听不听。|……听。可是明天你要赔我双份的，一份都不许少。',
          meet: '灯亮着，沈微端端正正坐在正中间，身上只裹着一条毯子，像一份包好的礼物，脖子上还给自己系了个蝴蝶结。“当当——”喊完她就害羞了，声音直往下掉，“……请、请签收。”', start: '你去解那个蝴蝶结，解了两下，变成了死结。她笑得倒在你怀里，又忽然不笑了，拉着你的手从毯子的缝里伸进去：“走后门吧，”她贴着你的耳朵，气声里全是得意，“我早就给你留好了。”' }],
        gu: [{
          first: '有空吗。|没空也得有。|我的日程表上，这个时段写的是你。', open: '看账。|看了三遍，每一遍加出来都多一个人。', miss: '分开十七分钟而已。|别误会，我没有在计时。是手表自己走的。', tease: '记得每一笔。|你欠我两次，我欠你一次。|利息另算。你打算怎么还？',
          wear: '送去干洗了。|老板问我，是什么场合，能皱成这样。|我说，商务谈判。谈得很激烈。', photo: '增发。限量。|别人出价多少，我都不会卖。', lower: '灯光是会计师最好的朋友，也是我最大的敌人。|已撤回。|……你看见了哪一处？说。我要评估损失。', hand: '闭眼这件事，我在外面从来不做。|闭上了。|你的手比你的嘴诚实。嗯。再诚实一点。', talk: '一，你今天那条领带，我要亲手拆。|二，我不想谈，不想算，不想赢。|三，……你过来，我当面告诉你。算了，我现在就要告诉你。我想输给你。', hold: '驳回。|驳回无效？|顾言活了二十八年，还没有人敢让她排队。你是第一个。',
          meet: '顾言面前摆着两杯酒，自己的那杯已经空了。她撑着额头看你走过来，眼神比平时松了几分，“迟到一分半，”她把另一杯推到你手边，指尖没有收回去，“罚酒。喝完，罚别的。”', start: '酒还在你嘴里，她就凑过来尝了，尝得很仔细，一点也没有浪费。“年份不错，”她坐到你腿上，慢慢地抽走了你的领带，“第一条，现在执行。”' }, {
          first: '我刚推掉了一笔七位数的生意。|理由是身体不适。|症状是：想你。你来看看，能不能治。', open: '在签字。|签到一半发现，签的是你的名字。文件作废了，三百万。你赔。', miss: '那是你管理不善。|我就在这里，随时可以提取，不限额度。', tease: '我一向亲自操盘。|今天的计划是，先把你做空，再慢慢地，满仓。',
          wear: '耳环，先摘了。|不满意？|……拉链在背后，我一只手够得到。你听。', photo: '核心资产。|没有审计过，没有估过值，没有给任何人看过。|现在归你了。', lower: '不撤。|落子无悔。|你要是敢截图，我就……算了。截吧。', hand: '数。|我给你十个数，换作别人，一个都没有。|……七。你跳过了七。不许，再数一遍，慢一点。', talk: '语音 1:30|商业机密，听后即焚。|里面有一句求你，我只说一次。你最好听清楚了。', hold: '你知道我最恨什么吗。|延期交付。|可是你这么说的时候，我居然觉得……很好。真是疯了。',
          meet: '没有正装，没有高跟鞋。顾言赤着脚，穿着你落下的那件外套，头发随便挽着，正靠在那里等你。她抬起眼，第一次没有先看表：“今天没有价格，”她说，“你想要什么，直接拿。”', start: '你抱起她，她轻得让你意外，两只手自然而然地环了上来。平日里那些锋利的话，一句也没有了，她只是把嘴唇贴在你的颈侧，一遍一遍地，低声念你的名字，像念一笔终于对上了的账。' }],
        xu: [{
          first: '紧急线报。|目标人物，也就是你，已经两个小时没有出现在我的视线里了。|请立即说明去向。', open: '在写稿。标题是《论某人为什么还不发消息》。|撤稿了，你发了。', miss: '收到，来源可靠。|我这边也有一条，未经证实：本人心跳过快，原因不明。', tease: '我有完整的笔记。|日期，地点，你说过的每一句混账话。|关键段落我涂黑了。涂得我脸红。',
          wear: '作为物证，保存在密封袋里。|我每天检查一次封条。|好吧，两次。好吧，每次检查，都会拆开。', photo: '第二期。订户只有一个人。|不许转载。', lower: '太亮了，会暴露拍摄地点！|撤了。|……你别光笑，你先说，好看不好看。', hand: '你知道让我闭眼，等于让我缴械吧。|闭了。|没有人靠近。只有你。怎么到处都是你。', talk: '好，独家专访，只此一次。|问：你想要什么。答：想要他把门反锁。|问：然后呢。答：然后，本报记者，失去了客观立场。', hold: '你这是新闻管制！|我抗议。|抗议无效是吧。行，我忍，我把它写成连载，明天当面念给你听，羞死你。',
          meet: '许诺坐在暗处，膝上摊着笔记本，头也不抬：“姓名。”你报了。“来这里做什么。”你说，来见你。她的笔停住了，合上本子，嘴角压也压不下去：“……口供属实。放行。”', start: '“例行搜身，”她把你推到墙边，两只手从你的肩膀一路往下，越搜越慢，越搜越不像话，最后停在那里，抬起头来看你，声音发紧，“发现可疑物品。……我得，深入调查。”' }, {
          first: '我没有看走廊。|我没有检查锁。|我坐在这里，满脑子都是你，来个贼把我偷走，我都不会发现。', open: '在想头条。|想了十个标题，每一个的主语都是你，谓语都不能见报。', miss: '你敢等？|我这一天看了一百四十次手机。我有截图为证。', tease: '这次没有计划，没有退路，没有假名。|我就是要明目张胆地折腾你。',
          wear: '风衣，脱了。|挂在门把手上了，就当是请勿打扰。|你别以为我里面还有什么。', photo: '这次我没有裁掉脸。|你要是出卖我，我就完了。|我知道你不会。', lower: '不撤了。|我这辈子撤过那么多稿子，就这一篇，我想让它留着。', hand: '你数。我不看门，不听声音，只听你。|一。|……六。你声音怎么也抖了？好，那就一起抖。', talk: '语音 2:03|没有变声，没有杂音处理。|从头到尾，都是我本人。你可以拿去当证据，证明我爱上了一个混蛋。', hold: '好。|没有讨价还价，奇怪吧。|因为我知道，你说了明天，就会有明天。这件事，我以前谁都没有信过。',
          meet: '门是开着的。许诺背对着门口坐着，这在从前是绝不可能的事。她听见你的脚步，没有回头，也没有去摸口袋：“我知道是你，”她说，肩膀松松地垂着，“别人走路，没有你这么让我心烦。”', start: '你从身后抱住她，她往后一仰，把整个后背都交给了你。“门没有锁，”她反手勾下你的头，气息热得像刚刚跑过一场，“锁不锁，随便吧。我现在，只怕你停下来。”' }],
        jiang: [{
          first: '你听。|（一段十秒的琴声）|最后一个音我没有弹完。你知道该怎么补上。', open: '在给琴弦上油。|手指滑滑的，忽然就想到你了。……我说的是琴油。', miss: '我听见了。|就在你发过来之前，我的弦自己响了一下。', tease: '记得你喘气的地方。|我在谱子上，都标了换气记号。|排练的时候，她们问我，这里为什么要停这么久。',
          wear: '在，我穿着呢。|每一道皱褶我都舍不得抚平。它们是你写的，我看得懂。', photo: '我把琴弓也拍进来了一点点。|它也想你。', lower: '啊，太亮了，像舞台上的追光。|我一到光底下，就会忍不住想表演……|撤回啦。这一场，不公开售票。', hand: '闭上眼睛，我的耳朵就会变得很灵。|我听见你在解我的扣子。一颗，一颗。|是心跳？那么响的，原来是我自己。', talk: '想要你从很弱很弱开始。|想要你在我最想要的时候，慢下来。|然后，渐强。一直渐强。写不下去了，谱纸不够了。', hold: '休止符，要休到明天吗？|好长的一个休止符。|我会在里面，把你默唱一整夜的。',
          meet: '还没有走近，就听见她在哼那段没有弹完的调子，哼到最后，总是悬在同一个地方。你走过去，在她耳边把那个音补上了。江晚的声音断了，她慢慢地转过来，眼眶微微地红：“……就是这个音。”', start: '她捉住你的手，引着它从自己的后颈慢慢滑下去，像教人认谱。“这里是引子，”她轻轻颤了一下，“这里，主题。这里……”她不再说了，仰起脸来，把剩下的都交给了你的嘴唇。' }, {
          first: '我睡不着。不是，我不想睡。|身体里有一支曲子，它不肯停。|只有你按得住它。你来按住它，好不好？', open: '在等你。|不弹琴，不写谱，什么都不做，就只是等你。原来等待，也可以是满满的。', miss: '不许只是想。|我的每一根弦都调好了，松一分嫌低，紧一分嫌高，就等你的手。', tease: '今天不许你看谱。|我要你闭着眼睛，全凭记性。弹错一个音，就罚你，从头再来。',
          wear: '裙子滑下去了，声音很轻，像翻过一页谱子。|下一页，是空白的。|你来写。', photo: '我把台灯放在身后，这样，你就能看见我的轮廓了。|像不像一把琴？', lower: '留着吧。|我以前总担心，被人看见会弹错。|现在我只担心，你看得不够久。', hand: '你数拍子，我跟着。|一，二，三……|你的四拍怎么这么长。我快要，抢拍了。', talk: '语音 3:20|没有伴奏。|是我第一次，不修，不剪，把自己完完整整地唱完。', hold: '你真坏。|停在属七和弦上，明明知道，它是一定要解决的。|明天，你要亲手解决它。',
          meet: '没有琴，也没有灯，只有江晚站在微光里，头发披着，两只手空空地垂在身侧。“今天我什么乐器都没有带，”她朝你走过来，一步一步，脚步声和你的心跳叠在一起，“因为我就是。”', start: '她先吻了你，又深又长，好像要把这一整天的寂静全都还给你。分开的时候，她含着泪笑了，把你的两只手按在自己腰侧，那道弧线刚好合掌：“来吧，”她说，“别怕弹坏我。”' }],
        su: [{
          first: '喂！|三秒钟之内不回我，老娘就去你房里偷你的裤子！|三！二！……已经偷了。', open: '数钱呢。|数到一百二十，就忘了，全赖你那张脸突然冒出来。', miss: '哟哟哟，黏人精。|……再黏一会儿。老娘还没黏够。', tease: '记得啊！你求饶的样子，我能笑一年！|什么？求饶的是我？|放屁！那叫……那叫战术性认输！',
          wear: '在呢，扣子崩掉两颗，我愣是没缝。|留着，天凉了拿出来瞅一眼，比喝酒暖和。', photo: '新鲜出炉！趁热！|凉了可就没这个味儿了。', lower: '好嘞，灯给你开了！|哎不对，连上回掐的那块儿都照出来了，不成不成，撤了撤了！|你下手也太狠了，哼。', hand: '成，闭眼。|一闭眼你就上来了，跟真的似的，沉甸甸的。|哎哟。你、你在我脑子里，也这么不老实。', talk: '想要你把我扛走！|想要你堵住我这张嘴，用啥都成！|想要……哎呀，怎么越说，腿越软了呢。', hold: '憋着？又憋着？！|上回那坛还没找你算账呢！|行，记两坛，外加一碟花生米。',
          meet: '苏棠不知道从哪儿翻出一条你的裤子，套在自己身上，裤腰大得要用手提着，正学你走路的样子，学得摇摇晃晃。一回头看见你，也不躲，反而一叉腰：“还你？”裤子立刻就掉了下去，“……哎哟。”', start: '她低头看看地上的裤子，又看看你，哈哈大笑，笑到一半就被你拦腰抱了起来。“别、别闹，痒——”她捶着你的背，两条光溜溜的腿却老老实实地缠了上来，“行了行了，裤子还你，人你也一块儿拿走！”' }, {
          first: '不跟你贫了。|我把店关了，灯也关了，酒也没喝。|我清醒得很。清清醒醒地，想你想得，浑身都疼。', open: '在给你留门。|从你走的那会儿，就一直留着呢。蚊子都放进来八只了。', miss: '那你倒是找我啊！|老娘这一天，摔了四个杯子，看谁都像你。', tease: '今天不耍花招，不灌你酒。|老娘就凭自己，把你拿下！|你就说，你怕不怕吧！',
          wear: '脱啦。|外头那件，扔梁上去了。明儿还得找梯子够。|接着说呀，老娘身上，还有两件呢。', photo: '没摆姿势，没涂口红。|就是苏棠。你要是说不好看，我就再也不理你了。', lower: '不撤！撤什么撤！|我苏棠敢发就敢认！|……你、你慢慢看，我先去喝口凉水。', hand: '数吧，我听着呢。|一……哎你别用这个声儿数啊，要命了。|四！五！十！我数完了！你输了！', talk: '语音 0:49|前头三十秒是在骂你。|后头，后头你自己听吧。骂不动了。', hold: '唉。|成。听你的。|你说怪不怪，搁从前，谁敢叫老娘等，我拿酒坛子砸他。',
          meet: '桌上只摆了两副碗筷，一碗面，还冒着热气。苏棠系着袖子，难得安静地看着你：“先吃。”等你吃完最后一口，她把碗一推，绕过桌子，坐到你面前：“吃饱了吧，”她眼里的火慢慢烧了起来，“那该我了。”', start: '她没有笑，也没有闹，捧着你的头，认认真真地亲了下去，舌尖上有葱花的香。“我以前老怕冷清，所以才嚷嚷，”她贴着你的额头说，手已经扯开了自己的衣襟，“有你在，我就不用嚷了。”话是这么说，没过多久，她又嚷了起来。' }],
        wen: [{
          first: '打扰一下。|我正在写你的观察记录，写到“触感”这一栏，发现记忆已经不够用了。|需要复核。', open: '在整理笔记。|今天所有的人，都说了很多话。我一句也没有记住，因为我一直在等这个提示音。', miss: '嗯，分离焦虑。|两个人同时出现，就不需要治疗了。需要的是见面。', tease: '细节都在。|你想听时间顺序，还是，想听强度顺序？|按强度的话，要从最后讲起。',
          wear: '我把它叠好，又打开，又叠好。|第三次的时候，我就直接穿上了。|很不专业，是不是？', photo: '光从左边来，所以右边的，要靠你自己想象。|我猜，你会想得比我拍得好。', lower: '我刚刚打开了灯，然后看见了镜子里的自己。|那个表情，我只在别人身上见过。|已撤回。请给我一点时间，认识她。', hand: '闭上眼睛。放松肩膀。|平时这些话，是我对别人说的。|现在是你的手，在对我说。……嗯，我听得很清楚。', talk: '我想要不被理解。|不要你问我感觉怎么样，不要你等我准备好。|我想要你，把我想说的下一句话，堵回去。', hold: '你在练习我。|没有关系，我愿意被你练习。|只是记录上，今晚这一栏，我会写：睡眠质量，极差。',
          meet: '温以宁穿着那件被你弄皱的衣服，坐得很端正，膝上放着一个本子。你走近去看，“触感”那一栏空着，铅笔搁在旁边。她抬起头，把笔递给你：“当事人来了，”她微笑着，“那么，请你来填。”', start: '你没有接那支笔，用手指在她的手臂上写。写到第三个字，她就不再笑了，呼吸跟着你的笔画走，一会儿长，一会儿短。“写了什么？”她闭着眼问。你说，猜。她握住你的手指，把它含进了唇间，算是回答。' }, {
          first: '今天我遇到一个病例。|症状是无法集中精神，体温偏高，反复查看手机。|是我。我不打算治。', open: '我在发呆。|我曾经以为，人不可能什么都不想。原来可以，只要把别的都换成你。', miss: '我知道。我也知道，你在等我先开口。|两个聪明人，浪费了一整天。我们笨一点吧。', tease: '这一次，我不预告，不解释，不观察。|你会看见一个，连我自己都没有见过的温以宁。',
          wear: '高领的那件，脱了。|脖子忽然凉了，像是第一次，被人看见。|你想让我继续吗？说想，不要说，都可以。', photo: '我不知道这张好不好看。|我没有检查。拍完，就直接发给你了。这对我来说，是天大的事。', lower: '好，不撤回。|让它留在那里，让我也留在那里，在你眼前，没有退路。|感觉……出乎意料地，自由。', hand: '你来数。我把控制权，交给你。|三。四。|数到几了？我听不见数字了，我只听得见你。', talk: '语音 2:41|没有一句完整的话。|我听了一遍，差点认不出那是我。然后，我又听了一遍。', hold: '好。|从前我会分析，你为什么要这样要求我。|现在我只想问，明天，是几点？',
          meet: '温以宁把所有的书都合上了，眼镜也不知道放到了哪里。她眯着眼睛看你走近，看不清，就伸出手来，摸到你的脸，才安心地笑了：“我现在什么都看不清，”她说，“这样很好。剩下的，都用摸的。”', start: '她的手指从你的眉骨开始，一点一点地往下读，读得比任何一本书都慢。读到嘴唇，她忽然没有了耐心，自己吻了上来，长发散开，像一场憋了很久的雨，“不读了，”她含糊地说，“直接，给我结局。”' }],
        lu: [{
          first: '例行通讯。|一切正常。|除了我。', open: '在擦枪。|擦了四遍。教官说，心里有事的人，才擦这么多遍。', miss: '分离时长：十九分钟。|警戒等级：上调。|（我也是。）', tease: '全程有记录。|你的战术很有效，我全线溃败。|申请复盘。申请实地复盘。',
          wear: '制服，左肩，有你的指甲印。|按条例应该更换。|我申请了保留，理由写的是：战损，光荣。', photo: '侦察照片，第二张。|目标距离：太远了。', lower: '照明弹已发射。|……完了，暴露了。全体撤退。|你刚才那三秒，笑了没有？老实回答。', hand: '闭眼，是哨兵的大忌。|闭上了。|你在我身后。我没有回头。我让你过来了。', talk: '是。汇报需求。|需求一，你的手。需求二，你的重量。|需求三，不要对我太客气。我很结实。', hold: '明白。|今晚加练，五公里，十公里，十五公里。|跑到腿断，也会往你的方向跑。',
          meet: '陆昭立正站着，面前的地上用粉笔画了一个圈，圈里面写着：指定位置。你站了进去，刚刚好。她绷着脸，向前一步，也站了进来，圈就显得太小了：“……设计缺陷，”她低声说，“我故意的。”', start: '“复盘开始，”她抓住你的手，按在自己左肩那道印子上，“上次，从这里突破。”她领着你往下走，一处一处，报得清清楚楚，直到声音自己乱了队形，“然后是……这里……别管顺序了，直接，总攻。”' }, {
          first: '不是例行通讯。|没有理由。没有事由。|陆昭想你。报告完毕。', open: '在你门口。|站了二十分钟，又走开了。怕你还没有想我。', miss: '你应该拉警报的。|不管多晚，多远，我都会第一个到。', tease: '今天我不请示了。|今天，你归我指挥。|第一条命令：不许你先忍不住。',
          wear: '武装带，卸了。|落在地上的时候，声音很响。|继续吗？……我自己来。我想自己来。', photo: '这张不是侦察照片。|是投降书。', lower: '不撤退。|我守了那么多年的防线，今天，自己打开的。|你进来看吧。', hand: '你来喊口令。|一。……二。|我的身体，现在只认得你的口令了。', talk: '语音 1:05|我从来没有让人听过，这样的声音。|连我自己，都是第一次听见。', hold: '是。|……不是。|是。我服从。但是请你知道，这个“是”字，我咬着牙写了三遍。',
          meet: '没有制服，没有武器。陆昭穿着一件最普通的旧汗衫，坐在那里，看见你，下意识想要站起来立正，又慢慢地坐了回去，拍了拍身边的位置。“今天，”她有些生疏地笑了一下，“我不站岗了。”', start: '你吻她手上的茧，一个一个地吻过去。她看了很久，忽然一把将你带倒，自己翻身压上来，眼睛亮得像夜里的火：“我保护过很多人，”她说，声音抖得厉害，动作却没有一点犹豫，“只有你，我想占为己有。”' }]
      };
      const CHAT_SAY = {
        miss: ['在想你。', '刚分开，就又想你了。', '我一整天都在等你找我。'], tease: ['在想你上次没说完的那句话。', '上一次的事，你还记得多少？', '说吧，又想怎么折腾我？'],
        photo: ['给我看一眼。', '再拍一张给我。', '这次，拍你最想让我看的。'], wear: ['你现在穿着什么？', '我弄皱的那件，还在吗？', '听我的，脱一件。'],
        hand: ['把手放在我碰过的地方。', '闭上眼睛，当作是我。', '慢一点，等我数到十。'], lower: ['再低一点。', '灯开亮一点。', '这张，别撤回。'],
        come: ['我现在就过去。', '我现在就过去。', '等着，我这就来。'], talk: ['别过来，就这样说给我听。', '念给我听，你现在想要什么。', '不许打字，发语音。'], hold: ['忍着，今晚不许。', '忍着，今晚不许。', '忍着，今晚不许。']
      };
      function chatLine(id, set, k) { return (set && CHAT_MORE[id][set - 1][k]) || CHAT[id][k]; }
      // 亲近越深，可聊的越多；优先没听过的，再轮着来
      function chatSet(c, low) {
        const top = [0, 1, 1, 2][bondTier(c.id)], seen = c.chatSeen || {};
        let best = top;
        for (let s = top; s >= Math.min(low, top); s--) if ((seen[s] || 0) < (seen[best] || 0)) best = s;
        c.chatSeen = Object.assign({}, seen, { [best]: (seen[best] || 0) + 1 });
        return best;
      }
      // 熟了以后，她会先发来
      function raiseChat() {
        state.chat = null;
        if (liveInvite() || liveEnvy() || state.arrival || Math.random() >= 0.45) return;
        const pool = state.characters.filter(c => bondTier(c.id) >= 1 && c.trust >= 60 && chatReady(c) && !(state.threat && state.threat.id === c.id) && c.id !== state.lastChat);
        if (!pool.length) return;
        const c = pool[Math.floor(Math.random() * pool.length) % pool.length], set = chatSet(c, 1);
        c.chatKey = phaseIndex(); state.lastChat = c.id; state.chat = { id: c.id, key: c.chatKey, step: 1, set };
        chatLine(c.id, set, 'first').split('|').forEach(x => pushIncomingDm(c.id, x));
        state.dmThreads[c.id].unread = 1; addLog('【私聊】' + c.name + '先发来了消息。', 'info');
      }
      const CHAT_PICK = {
        1: [['miss', '在想你。', '+信任'], ['tease', '在想你上次没说完的那句话。', '+依赖']],
        2: [['photo', '给我看一眼。', ''], ['wear', '你现在穿着什么？', '+依赖']],
        3: [['hand', '把手放在我碰过的地方。', '+依赖'], ['lower', '再低一点。', '+依赖 · 她会慌']],
        4: [['come', '我现在就过去。', '约她见面'], ['talk', '别过来，就这样说给我听。', '+依赖'], ['hold', '忍着，今晚不许。', '明天她会来找你']]
      };
      function chatReady(c) { return c.trust >= 55 && c.alert < 65 && !c.restrained && c.zone !== state.player.zone && c.chatKey !== phaseIndex() && !openDebts(c.id).length && !busy() && !liveInvite(); }
      function liveChat() { const h = state.chat, c = h && getChar(h.id); return c && h.key === phaseIndex() && !c.restrained && c.zone !== state.player.zone ? h : null; }
      // 她身边最近的人，可能看见她的屏幕
      function chatPeeker(c) { const w = state.characters.find(o => o.id !== c.id && o.zone === c.zone); return w ? { w, risk: Math.min(60, Math.round(18 + w.alert * 0.4)) } : null; }
      function sayMine(id, text) { const th = state.dmThreads[id]; th.msgs.push({ from: 'me', time: formatClock(state.minutes), text }); if (th.msgs.length > 80) th.msgs.splice(0, th.msgs.length - 80); th.unread = 0; }
      function sayLater(id, replies) {
        const th = state.dmThreads[id];
        (th.pending ||= []).push(...replies.map(x => Object.assign({ from: 'them', time: formatClock(state.minutes) }, typeof x === 'string' ? { text: x } : x)));
        const next = () => setTimeout(() => {
          if (state.dmThreads[id] !== th || !th.pending || !th.pending.length) return;
          deliverReply(state, id, th.pending.shift());
          playTone('ok'); saveState(); renderUI();
          if (th.pending.length) next();
        }, 800);
        saveState(); renderUI(); next();
      }
      function startChat(id) {
        const c = getChar(id);
        if (!c || !chatReady(c) || !advanceMinutes(5)) return;
        c.chatKey = phaseIndex(); const set = chatSet(c, 0); state.chat = { id, key: c.chatKey, step: 1, set };
        sayMine(id, '在做什么？'); addLog('【私聊】你给' + c.name + '发了一条消息。', 'info');
        sayLater(id, chatLine(id, set, 'open').split('|'));
      }
      function chatSay(k) {
        const h = liveChat(); if (!h) return;
        const c = getChar(h.id), set = h.set || 0, L = CHAT[h.id], say = x => chatLine(c.id, set, x).split('|'), th = state.dmThreads[h.id];
        if (th.pending && th.pending.length) return;
        if (k === 'bye') { sayMine(c.id, '先聊到这里。早点歇着。'); state.chat = null; gainTrust(c, 2); saveState(); renderUI(); return; }
        const line = Object.values(CHAT_PICK).flat().find(x => x[0] === k); if (!line) return;
        if (k === 'come' && !advanceMinutes(5)) return;
        sayMine(c.id, CHAT_SAY[k][set]);
        if (k === 'miss') gainTrust(c, 4); else if (k !== 'come' && k !== 'hold') gainDep(c, k === 'talk' ? 10 : 5);
        let out;
        if (k === 'photo') {
          keepsake(c.id, 'photo', ['snap'], '“' + CHAT_SAY.photo[set] + '”\n\n' + say('photo').join('\n'));
          h.photo = true; out = [{ text: '照片', pic: c.id }, ...say('photo')];
          const s = chatPeeker(c);
          if (s && Math.random() * 100 < s.risk) {
            gainAlert(s.w, 8); c.alert = clamp100(c.alert + 5); bumpRumor(4, s.w.name + '看见了她的屏幕');
            addLog('【私聊】' + s.w.name + '看见了' + c.name + '的屏幕。', 'warn'); out.push(...L.caught(s.w.name).split('|'));
          }
        } else if (k === 'lower') out = [set === 2 ? { text: '照片', pic: c.id, near: true } : { text: '对方撤回了一张照片', gone: true }, ...say('lower')];
        else if (k === 'come') {
          const zones = INVITE_ZONES[c.id].filter(z => ROOMS[z] && z !== state.player.zone), z = zones[state.night % zones.length];
          state.characters.filter(o => o.id !== c.id && o.zone === z && !o.restrained && !o.following).forEach(o => { o.zone = z === 'living' ? 'garden' : 'living'; });
          c.zone = z; c.tipZone = null; c.following = false;
          state.lastInvite = c.id; state.invite = { id: c.id, zone: z, knock: false, done: false, chat: set + 1 };
          addLog('【私聊】' + c.name + '去' + ROOMS[z].name + '等你了。', 'info'); out = L.come(inviteZoneName(z)).split('|');
        } else { out = say(k); if (k === 'hold') state.denied = c.id; }
        if (h.step === 4) { state.chat = null; if (k === 'talk') addMemory(c.id, '她隔着屏幕，把想你的样子说给你听。'); } else h.step += 1;
        checkEvolution(c); if (h.step > 1) vibrate([15, 40, 15]);
        sayLater(c.id, out);
      }
      function chatOptions(h) {
        const c = getChar(h.id), s = chatPeeker(c), photo = ['photo', CHAT_SAY.photo[h.set || 0], ''], seen = s ? s.w.name + '在旁边 · ' + s.risk + '% 被看见' : '+依赖';
        const set = h.set || 0;
        let list = CHAT_PICK[h.step].map(x => [x[0], CHAT_SAY[x[0]][set], x[0] === 'lower' && set === 2 ? '+依赖' : x[2]]);
        if (h.step === 3 && !h.photo) list[1] = photo;
        if (h.step === 4 && (state.phase !== 'night' || state.denied)) list = list.slice(0, 2);
        return [...list.map(x => x[0] === 'photo' ? [x[0], x[1], seen] : x), ['bye', '先聊到这里', '']];
      }
      // 照片只露出一角：灯影里的下颌、颈与肩
      function artSnap(id, near) {
        return '<svg viewBox="0 0 200 220" role="img" aria-label="一张只露出一角的剪影"><defs><radialGradient id="sn_' + id + '" cx=".72" cy=".3"><stop offset="0" stop-color="#e8c48c"/><stop offset=".5" stop-color="#8d6340"/><stop offset="1" stop-color="#1f1612"/></radialGradient></defs><rect width="200" height="220" fill="url(#sn_' + id + ')"/>' +
          '<g fill="#0c0a09" transform="' + (near ? 'translate(74 44) rotate(-30) scale(1.62)' : 'translate(84 30) rotate(-9) scale(1.5)') + '"><path d="' + PROFILE + '"/>' + HAIR[id] + '</g></svg>';
      }

      function summonViaDm() { inviteGuestHere(state.activeDmId); }
      function inviteGuestHere(id) {
        if (busy()) return;
        const char = getChar(id);
        const th = state.dmThreads[id];
        if (!char || !th) return;
        if (char.restrained) { showToast(char.name + '正处于地下室限制状态，无法自行前来', 'warn'); return; }
        if (char.zone === state.player.zone) { showToast(char.name + '已经在你当前所在的' + ROOMS[state.player.zone].name, 'info'); return; }
        if (!advanceMinutes(5)) return;
        const zName = ROOMS[state.player.zone].name;
        th.msgs.push({ from: 'me', time: formatClock(state.minutes), text: '我现在在' + zName + '，方便单独过来一下吗？' });
        const willing = willingToMeet(char);
        if (willing) {
          char.zone = state.player.zone;
          const pos = roomCenter(state.player.zone, 1); char.tx = pos.nx; char.ty = pos.ny;
          th.msgs.push({ from: 'them', time: formatClock(state.minutes), text: '好，我这就来' + zName + '找你，别让第三个人看到。' });
          addLog('【私信约见】' + char.name + '应约来到了' + zName + '。', 'info');
          showToast(char.name + '已前往' + zName + '与你汇合', 'info');
          playTone('ok');
        } else {
          th.msgs.push({ from: 'them', time: formatClock(state.minutes), text: '现在去' + zName + '太显眼了，等我信任你一点再说吧。' });
          showToast(char.name + '婉拒了邀约（信任不足）', 'warn');
          playTone('warn');
        }
        saveState(); renderUI();
      }

      function computeRouteEval() {
        const avgTrust = Math.round(state.characters.reduce((s, c) => s + c.trust, 0) / state.characters.length);
        const trans = state.records.filter(r => r.type === 'transgression' || (r.type === 'debt' && !r.resolved)).length;
        const levs = state.records.filter(r => r.type === 'leverage' && r.holderId === 'player' && !r.resolved).length;
        const heldCount = state.characters.filter(c => c.restrained).length;
        if (heldCount >= 2) return { title: '封闭回声', desc: '地下室同时留住了不止一人，整座别墅的呼吸都变得沉重而危险。' };
        const devoted = state.characters.filter(c => c.dependency >= 80 && c.trust >= 75 && openDebts(c.id).length === 0).sort((a, b) => (b.trust + b.dependency) - (a.trust + a.dependency))[0];
        if (devoted && trans <= 1) return { title: '专属余温 · ' + devoted.name, desc: '在所有错综复杂的试探之中，你与' + devoted.name + '留下了最深、也最清醒的默契。' };
        if (state.characters.every(c => c.trust >= 62) && trans === 0) return { title: '雨后长明', desc: '每一位宾客都卸下了防备，天亮时无人带着伤口离开这座别墅。' };
        if (trans >= 3) return { title: '失控走钢丝', desc: '你留下了过多越界与违约债务，宅内警觉正在逼近临界点，黎明前随时可能反噬。' };
        if (avgTrust >= 55 && trans === 0) return { title: '克制守界人', desc: '你始终在伦理边界内稳步建立信任与依赖，没有留下任何可供反制的污点。' };
        if (levs >= 3 && state.discoveredClues.length >= 2) return { title: '暗影控局者', desc: '你掌握了别墅多件核心证物与隐秘把柄，几乎能左右所有人的表态与退路。' };
        const caseCount = CASES.filter(x => state.caseResults && state.caseResults[x.id]).length;
        if (caseCount >= CASES.length && trans === 0) return { title: '雨夜拼图', desc: '十二件证物被一一核对，六条支线都有了去处。你没有靠把柄收场，而是把每一段真相交还给了该知道的人。' };
        if ((state.questsDone || 0) >= 8 && avgTrust >= 50 && trans === 0) return { title: '长夜守灯人', desc: '你记得每一次托付，也回应过每一个等在门口的人。天亮时，老宅里留下的是一盏盏没有被辜负的灯。' };
        return { title: '潜行观察者', desc: '局势仍在发酵。搜查房间证物、善用加密私信与环境机关，将决定黎明的终局。' };
      }
      // ===== 专属结局：由你和她之间真正发生过的事决定 =====
      // love 同行 / trust 信任 / cling 放不下 / hurt 受伤 / held 被留下 / far 疏远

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

      function storyOf(c) { return (state.stories && state.stories[c.id]) || { step: 0, picks: [], at: -1 }; }
      function storyReady(c) {
        const s = storyOf(c);
        return s.step < 3 && s.at !== phaseIndex() && c.trust >= STORY_NEED[s.step] && c.alert < 60 && !c.restrained && !openDebts(c.id).length;
      }
      function storyHint(c) {
        const s = storyOf(c);
        if (s.step >= 3) return '心事 3/3' + (state.letters?.[c.id] ? ' · 已读后续' : ' · 独处时听后续');
        const why = c.trust < STORY_NEED[s.step] ? '信任到 ' + STORY_NEED[s.step] + ' 她会开口' : c.restrained ? '先解开她' : openDebts(c.id).length ? '先还清欠她的' : c.alert >= 60 ? '等她放下警觉' : s.at === phaseIndex() ? '下个时段再听' : '她有话想说，和她独处时去听';
        return '心事 ' + s.step + '/3 · ' + why;
      }
      function storyText(id, k, picks) { const ch = window.nightStories.STORIES[id][k]; return (ch.echo ? ch.echo[picks[0] ? 1 : 0] : '') + ch.text; }
      function openStory(charId) {
        const c = getChar(charId);
        if (!c || busy() || outOfTime() || !storyReady(c) || c.zone !== state.player.zone || state.characters.some(o => o.id !== charId && o.zone === c.zone)) return;
        if (needStories(() => openStory(charId))) return;
        const s = storyOf(c), k = s.step, ch = window.nightStories.STORIES[charId][k];
        closeSheet('sheetAction');
        showMoment(cinematicArt(state.player.zone, [charId], "她的心事", artStory(charId, k)), c.name + ' · ' + ch.title, storyText(charId, k, s.picks), null, true);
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
        const c = getChar(charId), s = storyOf(c), ch = window.nightStories.STORIES[charId][k];
        if (s.step !== k || outOfTime()) return;
        checkpoint('心事 · ' + ch.title);
        advanceMinutes(20);
        state.stories[charId] = { step: k + 1, picks: [...s.picks, i], at: phaseIndex() };
        bump(charId, i ? { trust: 3, dep: 7, alert: -6 } : { trust: 7, dep: 2, alert: -8 });
        addMemory(charId, '「' + ch.title + '」' + ch.choices[i][0].replace(/[“”]/g, '') + '。');
        addLog('【心事】' + c.name + '说起了「' + ch.title + '」。' + (k === 2 ? '她把最后一件心事也交给了你，往后更愿意配合你。' : ''), 'info');
        markAlbum('stories', charId + k);
        saveState(); renderUI();
        showMoment(cinematicArt(state.player.zone, [charId], "她的心事", artStory(charId, k)), k === 2 ? c.name + '不再有事瞒着你' : c.name, ch.choices[i][1], null, true);
      }
      function rereadStory(charId, k) {
        const c = getChar(charId), s = storyOf(c);
        if (k >= s.step) return;
        if (needStories(() => rereadStory(charId, k))) return;
        const ch = window.nightStories.STORIES[charId][k];
        showMoment(cinematicArt(state.player.zone, [charId], "她的心事", artStory(charId, k)), c.name + ' · ' + ch.title, storyText(charId, k, s.picks) + '\n\n' + ch.choices[s.picks[k]][1],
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
        if (needStories(() => showFate(index))) return;
        const c = state.characters[index], kind = fateOf(c), [title, text] = window.nightStories.ENDINGS[c.id][kind], next = state.characters[index + 1];
        markFate(c.id + ':' + kind);
        const caseEntry = CASES.find(x => x.contact === c.id), caseResult = caseEntry && state.caseResults ? state.caseResults[caseEntry.id] : null;
        const caseText = kind === 'hurt' || kind === 'held' ? '' : caseResult === 'private' ? caseEntry.reply : caseResult === 'public' ? caseEntry.ending : '';
        const storyText = (kind === 'love' || kind === 'trust') && storyOf(c).step === 3 ? window.nightStories.STORIES[c.id][2].choices[storyOf(c).picks[2]][2] : '';
        showMoment(kind === 'held' ? artChair(true) : artDawn(kind, c.id), c.name + ' · ' + title, text + (storyText ? '\n' + storyText : '') + (caseText ? '\n' + caseText : '') + (kind === 'hurt' || kind === 'held' ? '' : letterEnding(c.id)),
          next ? { label: '下一位：' + next.name, run: () => showFate(index + 1) } : null, true);
        renderFateList();
      }
      function renderFateList() {
        const seen = seenFates(), box = document.getElementById('endingEpilogues');
        box.innerHTML = '';
        state.characters.forEach((c, i) => {
          const kind = fateOf(c), b = document.createElement('button');
          b.type = 'button'; b.className = 'opt fate';
          b.innerHTML = '<img class="face" src="' + ASSETS.chars[c.id] + '" alt="" /><span>' + c.name + '<small>' + storyIndex[c.id].endings[kind] + '</small></span><em class="' + (kind === 'hurt' || kind === 'held' ? 'rose' : '') + '">' + FATE_NAMES[kind] + '</em>';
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
        document.getElementById('freePlay').classList.toggle('hidden', !state.dawnEnded || !!state.freePlay);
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
          b.addEventListener('click', () => { checkpoint('时段抉择 · ' + evt.title, 'report'); ch.apply(); markAlbum('events', evt.id); if (!state.seenEvents) state.seenEvents = []; state.seenEvents.push(evt.id); state.pendingEvent = null; state.pendingMod = null; confirmNightNext(); });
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
        raiseInvite(); raiseChat(); planEncounters();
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
        saveState();
        if (nextPhase === 'day') startChapter();
        if (nextPhase === 'day' && nextNight >= 7 && !state.dawnEnded) {
          state.dawnEnded = true;
          evaluateBadges();
          saveState();
          openEndingModal();
        }
      }

      function bindHoldButton(btn, onComplete) {
        let timer = null;
        const fill = btn.querySelector('.hold-fill');
        const duration = 432;
        function clearHold() {
          clearTimeout(timer);
          timer = null;
          if (fill) { fill.style.transition = 'none'; fill.style.width = '0%'; }
        }
        function startHold(e) {
          if (e) e.preventDefault();
          clearHold();
          if (fill) {
            fill.getBoundingClientRect();
            fill.style.transition = 'width ' + duration + 'ms linear';
            fill.style.width = '100%';
          }
          // 以实际等待时间判定，低帧率下无需等到十二次重绘。
          timer = setTimeout(() => { clearHold(); onComplete(); }, duration);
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
      // ===== 关系走向：不显示数值，只给一句她此刻的状态 =====
      const FATE_HINTS = {
        love: '她开始把「以后」说成「我们」。',
        trust: '她愿意信你，却还在给自己留一条退路。',
        cling: '她越来越难在你离开以后安下心。',
        hurt: '她已经开始防着你，再这样下去，天亮时她会清算这一切。',
        held: '她被困在这里。先恢复她的自由，别的都谈不上。',
        far: '她仍然礼貌，但你们之间还隔着一层没有碰过的雨。'
      };
      function fateHint(c) {
        if (c.restrained) return FATE_HINTS.held;
        const kind = fateOf(c), debts = openDebts(c.id).length;
        const crossed = state.records.some(x => x.type === 'transgression' && x.targetId === c.id);
        if (kind === 'far' && !debts && !crossed) {
          if (c.dependency >= 45) return '她在意你，却还不知道自己能不能信你。';
          if (c.trust >= 45) return '她愿意让你靠近，但还没有把心事交出来。';
          return FATE_HINTS.far;
        }
        if (kind === 'trust' && c.dependency >= 45) return '她信你，也在等你先说一句舍不得。';
        if (kind === 'cling') return FATE_HINTS.cling;
        return FATE_HINTS[kind];
      }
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
      // 网页只内置目录。离线单文件直接携带全文。
      const storyIndex = {"lin":{"titles":["没有窗的房间","被改掉的署名","第一扇门"],"endings":{"love":"第九扇门","trust":"图纸副本","cling":"没有出口的走廊","hurt":"拆除通知","held":"地下室平面图","far":"比例尺"},"letter":"给旧屋开一扇窗"},"shen":{"titles":["第七遍名单","不敢出声的那年","最左边那幅"],"endings":{"love":"会游泳的人","trust":"空白的录音","cling":"循环播放","hurt":"证据","held":"雷声","far":"第一场雨之后"},"letter":"没有标签的展品"},"gu":{"titles":["一笔算不清的账","她留的后手","不必对账"],"endings":{"love":"坏账","trust":"对等条款","cling":"应收未收","hurt":"清算","held":"遗漏事项","far":"两清"},"letter":"一笔零元的账"},"xu":{"titles":["撤掉的那一版","关掉的三个设备","署真名的稿子"],"endings":{"love":"独家","trust":"匿名来源","cling":"追踪报道","hurt":"头版","held":"失联七十二小时","far":"无可奉告"},"letter":"末版留白"},"jiang":{"titles":["弹错的那个音","替人传过的话","不为谁弹的曲子"],"endings":{"love":"四手联弹","trust":"为自己而奏","cling":"延音踏板","hurt":"断弦","held":"休止符","far":"背景音乐"},"letter":"休止符"},"su":{"titles":["改过的年份","一个人的饭","真的那一瓶"],"endings":{"love":"开瓶即饮","trust":"真年份","cling":"宿醉","hurt":"酸败","held":"封瓶","far":"试饮"},"letter":"最后一张酒单"},"wen":{"titles":["合不上的本子","没有同意的人","第一人称"],"endings":{"love":"未记录","trust":"知情同意","cling":"移情","hurt":"诊断","held":"第一视角","far":"旁观者"},"letter":"留给自己的钟点"},"lu":{"titles":["最后一剑","值夜的人","卸下面罩"],"endings":{"love":"卸甲","trust":"平手","cling":"夜巡","hurt":"出剑","held":"失守","far":"交接班"},"letter":"交班以后"}};
      const storySource = 'story-pack.js?v=d05b1fabdcd48ba4';
      let storyLoading = false;
      function needStories(retry) {
        if (window.nightStories) return false;
        if (storyLoading) return true;
        storyLoading = true;
        const current = state, script = document.createElement('script');
        const layer = document.querySelector('.veil:not(.hidden)');
        script.src = storySource;
        script.onload = () => {
          storyLoading = false;
          script.remove();
          if (window.nightStories && current === state && (!layer || !layer.classList.contains('hidden'))) retry();
        };
        script.onerror = () => {
          storyLoading = false;
          script.remove();
          showToast('剧情载入失败，请检查网络后重试', 'warn');
        };
        document.head.appendChild(script);
        return true;
      }
      function letterReady(c) {
        return storyOf(c).step === 3 && !state.letters?.[c.id] && !c.restrained && !openDebts(c.id).length;
      }
      function openLetter(id) {
        const c = getChar(id);
        if (!c || !letterReady(c) || !alone(c) || busy() || outOfTime()) return;
        if (needStories(() => openLetter(id))) return;
        const [title, intro, ...choices] = window.nightStories.letters[id];
        closeSheet('sheetAction');
        openingStep(cinematicArt(state.player.zone, [id], "她的后续", artStory(id, 2)), title, intro, choices.map(([label, reply], i) => [
          label, '15 分钟 · ' + (i ? '依赖上升' : '信任上升') + ' · 改变尾声', () => {
            if (!letterReady(c) || outOfTime()) return;
            checkpoint(title);
            advanceMinutes(15);
            (state.letters ||= {})[id] = i + 1;
            bump(id, i ? { dep: 5 } : { trust: 5 });
            addMemory(id, title + ' · ' + label);
            addLog('【后续】' + c.name + ' · ' + title + ' · ' + label, 'info');
            saveState(); renderUI();
            showMoment(cinematicArt(state.player.zone, [id], "她的后续", artStory(id, 2)), title, reply, null, true);
          }
        ]));
      }
      function letterEnding(id) {
        const pick = state.letters?.[id];
        return pick === 1 || pick === 2 ? '\n' + window.nightStories.letters[id][pick + 1][2] : '';
      }
      // ===== 自定义弹层的键盘与读屏支持 =====
      // 页面里很多弹层是直接切换 hidden 类打开的，用 MutationObserver 统一补上焦点管理。
      const DIALOG_ORDER = ['sheetKeep', 'sheetAction', 'sheetSave', 'nightReportModal', 'endingModal', 'moment', 'ageGateModal', 'disguiseOverlay'];
      let dialogCurrent = null, dialogReturnFocus = null;
      function dialogPanel(id) {
        const el = document.getElementById(id);
        return el && el.classList.contains('veil') ? el.querySelector('.sheet') || el : el;
      }
      function dialogFocusables(panel) {
        return [...panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')]
          .filter(el => el.getClientRects().length > 0);
      }
      function syncDialogs() {
        const open = DIALOG_ORDER.filter(isOpen);
        const top = open[open.length - 1] || null;
        const shell = document.getElementById('appShell');
        if (shell) shell.inert = open.length > 0;
        if (top === dialogCurrent) return;
        if (top) {
          if (!dialogCurrent) dialogReturnFocus = document.activeElement;
          dialogCurrent = top;
          const panel = dialogPanel(top);
          panel.setAttribute('role', 'dialog');
          panel.setAttribute('aria-modal', 'true');
          // 读屏需要弹层的名字：没有现成名字时，用弹层里第一个标题
          const head = panel.querySelector('h1, h2');
          if (head && !panel.hasAttribute('aria-label') && !panel.hasAttribute('aria-labelledby')) {
            if (!head.id) head.id = top + 'Heading';
            panel.setAttribute('aria-labelledby', head.id);
          }
          if (!panel.hasAttribute('tabindex')) panel.tabIndex = -1;
          const first = dialogFocusables(panel)[0];
          (first || panel).focus({ preventScroll: true });
        } else {
          dialogCurrent = null;
          const back = dialogReturnFocus;
          dialogReturnFocus = null;
          if (back && back.isConnected) back.focus({ preventScroll: true });
        }
      }
      function initDialogA11y() {
        document.querySelectorAll('.veil, #moment, #ageGateModal, #disguiseOverlay').forEach(el => {
          new MutationObserver(syncDialogs).observe(el, { attributes: true, attributeFilter: ['class'] });
        });
        document.addEventListener('keydown', e => {
          if (e.key !== 'Tab' || !dialogCurrent) return;
          const panel = dialogPanel(dialogCurrent);
          if (!panel) return;
          const items = dialogFocusables(panel);
          if (!items.length) { e.preventDefault(); panel.focus({ preventScroll: true }); return; }
          const first = items[0], last = items[items.length - 1], active = document.activeElement;
          if (!panel.contains(active)) { e.preventDefault(); first.focus({ preventScroll: true }); }
          else if (e.shiftKey && active === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
          else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
        });
        syncDialogs();
      }

      // 大段 HTML 内容没变就不重写：关系图和档案里内嵌了立绘，重新解析很贵，也会打断焦点和滚动
      function setHTML(el, html) {
        if (!el) return;
        if (el.__html === html) return;
        el.innerHTML = html;
        el.__html = html;
      }

      // renderUI() 会重建一部分按钮。键盘操作后把焦点还给同一位置，避免每次回到 body。
      function captureFocusPath() {
        const el = document.activeElement;
        const shell = document.getElementById('appShell');
        if (!el || el === document.body || !shell || !shell.contains(el)) return null;
        const parts = [];
        let node = el;
        while (node && node !== document.body) {
          if (node.id) { parts.unshift('#' + node.id); break; }
          const parent = node.parentElement;
          if (!parent) return null;
          parts.unshift(node.tagName.toLowerCase() + ':nth-child(' + ([...parent.children].indexOf(node) + 1) + ')');
          node = parent;
        }
        return parts.join(' > ');
      }
      function restoreFocusPath(path) {
        if (!path) return;
        const active = document.activeElement;
        if (active && active !== document.body && active.isConnected) return;
        try {
          const el = document.querySelector(path);
          if (el && !el.disabled) el.focus({ preventScroll: true });
        } catch (e) {}
      }
      // 任何弹层打开时，宅内时间静止；返回键与 Esc 先关最上面一层
      const LAYERS = ['moment', 'sheetKeep', 'sheetAction', 'sheetSave', 'endingModal', 'nightReportModal'];
      function isOpen(id) { return !document.getElementById(id).classList.contains('hidden'); }
      function disguised() { return isOpen('disguiseOverlay'); }
      function anyLayer() { return disguised() || document.getElementById('portrait').open || isOpen('ageGateModal') || LAYERS.some(isOpen); }
      function goBack() {
        if (disguised() || isOpen('ageGateModal')) return true;
        const pic = document.getElementById('portrait');
        if (pic.open) { pic.close(); return true; }
        const top = LAYERS.find(isOpen);
        if (openingOn && top === 'moment') {
          if (state.arrival && GUESTS.some(g => g.id === state.arrival)) deferArrival(); else skipOpening();
          return true;
        }
        if (top) { document.getElementById(top).classList.add('hidden'); return true; }
        if (state.activeTab !== 'scene') { state.activeTab = 'scene'; saveState(); renderUI(); return true; }
        return false;
      }
      function closeSheet(id) { document.getElementById(id).classList.add('hidden'); }

      function openActionSheet(charId) {
        sheetSelectedConds = [];
        const char = getChar(charId);
        if (!char) return;
        document.getElementById('sheetCharImg').src = ASSETS.chars[char.id];
        const pRoom = CHAR_PRIVATE_ROOMS[char.id], zone = state.player.zone;
        document.getElementById('sheetCharTitle').textContent = char.name;
        document.getElementById('sheetCharBio').textContent = [char.evolvedTrait || char.trait, '信任 ' + char.trust, '依赖 ' + char.dependency, '警觉 ' + char.alert].join(' · ');

        const levChk = document.getElementById('chkSheetLev');
        levChk.checked = false;
        const levs = getPlayerLeverages(char.id);
        document.getElementById('sheetLevHint').textContent = '你掌握 ' + levs.length + ' 条，她更可能让步，但信任会降低';
        const box = document.getElementById('sheetBtnContainer'), urgent = document.getElementById('sheetUrgent'), tabs = document.getElementById('sheetTabs');
        let tab = 'talk';

        const make = (parent, cls, html, fn, holdMode) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = cls + (holdMode ? ' hold-btn' : '');
          b.innerHTML = holdMode ? '<div class="hold-fill"></div>' + (/^<span/.test(html) ? html : '<span>' + html + '</span>') : html;
          if (holdMode) bindHoldButton(b, fn); else if (fn) b.addEventListener('click', fn); else b.disabled = true;
          parent.appendChild(b);
        };
        // 一行一件事：左边是什么，右边是代价，或她此刻的态度
        const item = (name, desc, note, fn, opts = {}) => make(opts.to || box, 'opt' + (opts.no ? ' no' : ''), '<span>' + name + '<small>' + desc + '</small></span><em>' + note + '</em>', fn, opts.hold);
        const mind = (ok, cost) => ok ? cost || '她愿意' : '她会拒绝';

        // 开口之前，先看她现在愿不愿意（与实际判定同一套算法）
        const showWill = () => {
          const no = sheetSelectedConds.filter(id => refusalReason(char, id)), ok = sheetSelectedConds.filter(id => !no.includes(id));
          const v = evaluateCompliance(char, ok, levChk.checked), parts = [];
          parts.push('<span class="' + (v < 52 ? 'rose' : 'brass') + '">配合 ' + v + (v < 52 ? '，现在开口会被拒绝' : '，她愿意谈') + '</span>');
          if (no.length) parts.push('她不信「' + no.map(id => condLabel(id, char.id)).join('、') + '」');
          document.getElementById('sheetWill').innerHTML = parts.join(' · ');
        };
        const grid = document.getElementById('sheetCondGrid');
        grid.innerHTML = '';
        CONDITIONS.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = condLabel(c.id, char.id); b.setAttribute('aria-pressed', 'false');
          b.addEventListener('click', () => {
            const on = !sheetSelectedConds.includes(c.id);
            sheetSelectedConds = on ? [...sheetSelectedConds, c.id] : sheetSelectedConds.filter(x => x !== c.id);
            b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); showWill();
          });
          grid.appendChild(b);
        });


        const pages = {
          talk: () => {
            const pt = privateTalkOffer(char);
            if (pt) {
              const L = PRIVATE_TALKS[char.id][pt.stage];
              item('私密话题 · ' + L.title, pt.ok ? '有些话只在这个时候说' : '要等只剩你们两个', pt.ok ? '15 分钟' : '还有别人', pt.ok ? () => openPrivateTalk(char.id) : null);
            }
            Object.keys(GIFT_ITEMS).filter(k => (state.items[k] || 0) > 0).forEach(k => {
              const ok = canGift(char);
              item('送礼 · ' + GIFT_ITEMS[k] + ' ×' + state.items[k], giftHint(char.id, k), ok ? '5 分钟' : char.giftKey === phaseIndex() ? '本时段已收过' : '不能送', ok ? () => giveGift(char.id, k) : null);
            });
            const acts = document.createElement('div');
            acts.className = 'acts';
            if (canWarm(char)) item('陪她待一会儿', '不谈，也不问，只是靠近一点', '20 分钟', () => warmUp(char.id));
            make(acts, 'btn', '开始谈话', () => startNegotiation(char.id, sheetSelectedConds, levChk.checked, false));
            const force = document.createElement('div');
            make(force, 'rose', '长按无视拒绝，强行推进', () => startNegotiation(char.id, sheetSelectedConds, levChk.checked, true), true);
            acts.appendChild(force);
            box.appendChild(acts);
          },
          together: () => {
            if (char.restrained) { item('她此刻行动受限', '解除之后才能同行', '', null); return; }
            const base = evaluateCompliance(char, [], levChk.checked);
            if (zone === 'basement') item('长按施加限制', '跨晚保留，直到你解除', mind(base - 15 >= 52, '10 分钟'), () => toggleRestraint(char.id, levChk.checked), { hold: true, no: base - 15 < 52 });
            if (zone === 'rooftop') item('天台展示', '走到栏杆边，一步步来，随时可以收手', mind(base - displayFear(char) >= 52, '15 分钟'), () => triggerRooftopDisplay(char.id, levChk.checked), { no: base - displayFear(char) < 52 });
            if (char.following) item('取消跟随', '让她留在这里', '', () => toggleFollow(char.id));
            else item('邀请跟随', char.trust >= 55 ? '路上只有你们两个' : '你去哪里，她去哪里', mind(willingToMeet(char)), () => toggleFollow(char.id), { no: !willingToMeet(char) });
            if (pRoom && zone !== 'room_' + char.id) item('邀去' + pRoom.name, '她的房间，进去后会反锁', mind(char.trust >= 55 || willingToMeet(char), '10 分钟'), inviteRoom, { no: !(char.trust >= 55 || willingToMeet(char)) });
            const others = state.characters.filter(c => c.id !== char.id && c.zone === zone && !c.restrained);
            const asked = state.shareKey === phaseIndex();
            if (others.length) item('提议加入第三个人', '两人都同意才会开始，把柄在这里没有用', asked ? '本时段已提过' : '选择', asked ? null : () => { tab = 'third'; render(); });
          },
          third: () => {
            state.characters.filter(c => c.id !== char.id && c.zone === zone && !c.restrained).forEach(o => {
              item('与' + o.name + '，三人相处', '你们三个人一起', '10 分钟', () => proposeShare(char.id, o.id, 'share'));
              item('与' + o.name + '，交换独处', '她们单独相处，你守在门外；' + o.name + '用一条情报交换', '10 分钟', () => proposeShare(char.id, o.id, 'swap'));
            });
          },
          vow: () => {
            VOW_KEYS.forEach(k => item(STANDING[k].title, STANDING[k].desc, char.standing === k ? '解除' : '5 分钟', char.obey >= 50 ? () => setStanding(char.id, k) : null));
          },
          pact: () => {
            const rule = CHAR_RULES[char.id], has = state.rules && state.rules[char.id];
            const can = char.trust >= 60 || char.dependency >= 50 || levs.length > 0;
            if (rule) item('长期约定 · ' + rule.title, has || can ? rule.desc : rule.desc.replace(/。$/, '') + '。需信任 60 或依赖 50', has ? '已生效' : can ? '立约' : '还不行', has || !can ? null : () => establishRule(char.id));
            if (!char.pact) {
              if (!char.restrained) item('约定由你下指令', '她随时可以说不，把柄在这里没有用', mind(orderBase(char) >= 25, '10 分钟'), () => makePact(char.id), { no: orderBase(char) < 25 });
            } else {
              const done = char.orderKey === phaseIndex();
              item('下达指令', '默契 ' + char.obey + (done ? ' · 这个时段已经够了' : char.obey < 50 ? ' · 到 50 可立私密约定' : ''), '25 分钟', done ? null : () => startOrders(char.id));
              if (char.obey >= 50 || char.standing) item('私密约定' + (char.standing ? ' · ' + STANDING[char.standing].title : ''), char.standing ? '她带着它，夜里等你检查' : '她白天也带着，人前只有你们两个懂', char.standing ? '更换' : '选择', () => { tab = 'vow'; render(); });
            }
            if (char.dependency >= 40 && !isCooling(char)) item('拉开距离', '依赖 -20，今明两个时段不再加深，她会受伤', '15 分钟', () => breakDependency(char.id));
          }
        };
        const inviteRoom = () => {
          if (outOfTime()) return;
          if (char.trust < 55 && !willingToMeet(char)) {
            char.alert = clamp100(char.alert + 5);
            addLog('【私人区域】' + char.name + '婉拒了你前往她的「' + pRoom.name + '」。', 'warn');
            showToast(char.name + '还不愿带你进她的私人房间', 'warn');
            playTone('warn');
          } else {
            const pZone = ROOMS['room_' + char.id] ? 'room_' + char.id : pRoom.base;
            advanceMinutes(10);
            state.player.zone = pZone; char.zone = pZone; char.following = false;
            const dst = roomCenter(pZone, 0); state.player.tx = dst.nx; state.player.ty = dst.ny;
            const cdst = roomCenter(pZone, 1); char.tx = cdst.nx; char.ty = cdst.ny;
            if (ROOMS[pZone].lockable) state.lockedRooms[pZone] = true;
            gainTrust(char, 5); char.alert = Math.max(0, char.alert - 8);
            addMemory(char.id, '曾邀你进入「' + ROOMS[pZone].name + '」独处');
            addLog('【私人区域】' + char.name + '领你走进了她的「' + ROOMS[pZone].name + '」，关上门后外界声音渐远。', 'info');
            showToast('已受邀进入' + char.name + '的「' + ROOMS[pZone].name + '」', 'info');
            playTone('ok');
          }
          closeSheet('sheetAction'); saveState(); renderUI();
        };
        const render = () => {
          const page = tab === 'third' ? 'together' : tab === 'vow' ? 'pact' : tab;
          tabs.innerHTML = '';
          [['talk', '谈话'], ['together', '同行'], ['pact', '约定']].forEach(([k, name]) => {
            make(tabs, k === page ? 'on' : '', name, () => { tab = k; render(); });
            tabs.lastChild.setAttribute('aria-pressed', String(k === page));
          });
          document.getElementById('sheetTalkSetup').classList.toggle('hidden', tab !== 'talk');
          document.getElementById('sheetWill').classList.toggle('hidden', tab !== 'talk');
          const usesLev = tab === 'talk' || (tab === 'together' && !char.restrained && (zone === 'basement' || zone === 'rooftop'));
          document.getElementById('sheetLevBox').classList.toggle('hidden', !levs.length || !usesLev);
          box.innerHTML = '';
          pages[tab]();
          showWill();
        };
        levChk.onchange = render;

        const refreshSheet = () => {
          renderRoomGuests(document.getElementById('sheetGuests'), char.id, refreshSheet);
          if (tab === 'third' && !others(char).some(c => !c.restrained)) tab = 'together';
          // 需要你先回应的事，放在最上面
          urgent.innerHTML = '';
          if (char.restrained && zone === 'basement') item('解除限制', '她仍被束缚着', '松开', () => toggleRestraint(char.id), { to: urgent });
          if (liveEnvy() && state.envy.id === char.id && char.zone === zone) item('她在吃醋', '因为你和' + getChar(state.envy.about).name, '去她身边', meetEnvy, { to: urgent });
          if (canCue(char)) item('给她一个眼神', '当着' + others(char).map(o => o.name).join('、') + '的面，只有她懂', '10 分钟', () => giveCue(char.id), { to: urgent });
          if (vowReady(char) && dueCheck(char)) item('检查她有没有做到', '「' + STANDING[char.standing].title + '」' + (others(char).length ? '，要等只剩你们两个' : ''), others(char).length ? '还有别人' : '15 分钟', others(char).length ? null : () => checkVow(char.id), { to: urgent });
          if (char.craving) item('陪她一会儿', '她在等你回应，两次落空她会自己离开', '20 分钟', () => comfortChar(char.id), { to: urgent });
          if (dreamReady(char)) item('听她说一个梦', '她好像记得你' + (alone(char) ? '' : '，要等只剩你们两个'), alone(char) ? '15 分钟' : '还有别人', alone(char) ? () => hearDream(char.id) : null, { to: urgent });
          if (soreReady(char)) item('她在怕你', '她不记得为什么' + (alone(char) ? '' : '，要等只剩你们两个'), alone(char) ? '20 分钟' : '还有别人', alone(char) ? () => meetSore(char.id) : null, { to: urgent });
          if (letterReady(char)) item('听她说 · 后续', storyIndex[char.id].letter, alone(char) ? '15 分钟' : '还有别人', alone(char) ? () => openLetter(char.id) : null, { to: urgent });
          if (storyReady(char)) {
            const alone = !state.characters.some(o => o.id !== char.id && o.zone === zone);
            item('听她说', '「' + storyIndex[char.id].titles[storyOf(char).step] + '」' + (alone ? '' : '，要等只剩你们两个'), alone ? '20 分钟' : '还有别人', alone ? () => openStory(char.id) : null, { to: urgent });
          }
          const debts = openDebts(char.id);
          if (debts.length) item('偿还债务', debts[0].summary.replace(/^条件债务：/, ''), '20 分钟', () => repayDebt(char.id), { to: urgent });
          render();
        };
        refreshSheet();

        openSheet('sheetAction');
      }
      // 在场名单按实时位置计算，与已经发生的目击记录分开。
      function roomGuests(selectedId) {
        return state.characters.filter(c => c.zone === state.player.zone && c.id !== selectedId && !inTalk(c.id));
      }

      function stayReason(c) {
        if (c.restrained) return '行动受限';
        if (state.negotiation?.scare) return '先应对门外动静';
        return '';
      }

      function waitingForVisit(c) {
        const invite = liveInvite();
        return invite && invite.id === c.id && !invite.knock;
      }

      function excusedFromTalk(id) {
        const talk = state.negotiation || state.share || state.orders;
        return !!talk?.excused?.includes(id);
      }

      function askGuestToLeave(id, selectedId, batch = false) {
        const c = roomGuests(selectedId).find(guest => guest.id === id);
        if (!c || stayReason(c)) return;
        const zone = state.player.zone;
        const dest = ['living', 'garden', 'kitchen'].find(z => z !== zone && !state.lockedRooms[z]);
        if (!dest) { showToast('暂时没有可以去的房间', 'warn'); return; }
        const talk = state.negotiation || state.share || state.orders;
        if (talk && !excusedFromTalk(id)) talk.excused = [...(talk.excused || []), id];
        if (waitingForVisit(c)) declineInvite();
        c.following = false;
        c.tipZone = null;
        c.zone = dest;
        const pos = roomCenter(dest, state.characters.indexOf(c) + 1);
        c.tx = pos.nx; c.ty = pos.ny;
        c.patrolCd = 12;
        const line = c.name + '去了' + ROOMS[dest].name + (state.lockedRooms[zone] ? '，门已重新反锁' : '');
        addLog('【请离】' + line + '。', 'info');
        if (batch) return true;
        saveState();
        renderUI();
        showToast(line, 'info');
      }

      function renderRoomGuests(box, selectedId, refreshSheet) {
        const guests = roomGuests(selectedId);
        const zone = state.player.zone;
        const status = ROOMS[zone].name + (state.lockedRooms[zone] ? ' · 已反锁' : '') +
          (guests.length ? ' · 另有 ' + guests.length + ' 人在场' : ' · 没有其他人在场');
        box.replaceChildren();
        box.appendChild(document.createElement('span')).textContent = status;
        const risk = computeExposure(zone, selectedId);
        const riskLabel = risk >= 65 ? '高' : risk >= 35 ? '中' : '低';
        box.firstChild.textContent += ' · 暴露风险' + riskLabel + (state.immersive ? '' : ' ' + risk + '%');
        const eligible = guests.filter(c => !stayReason(c));
        if (eligible.length > 1) {
          const all = box.appendChild(document.createElement('button'));
          all.type = 'button';
          all.textContent = '一键请离 ' + eligible.length + ' 人' + (eligible.some(waitingForVisit) ? '（含婉拒邀约）' : '') +
            (eligible.some(c => c.following) ? '（结束跟随）' : '');
          all.onclick = () => {
            const count = eligible.filter(c => askGuestToLeave(c.id, selectedId, true)).length;
            saveState(); renderUI();
            if (refreshSheet) refreshSheet();
            showToast('已请离 ' + count + ' 人', 'info');
          };
        }
        for (const c of guests) {
          const reason = stayReason(c);
          const btn = box.appendChild(document.createElement('button'));
          btn.type = 'button';
          btn.dataset.dismissGuest = c.id;
          btn.disabled = !!reason;
          const actions = [waitingForVisit(c) && '婉拒邀约', c.following && '结束跟随', '请离'];
          btn.textContent = c.name + ' · ' + (reason || actions.filter(Boolean).join('并'));
          btn.addEventListener('click', () => {
            askGuestToLeave(c.id, selectedId);
            if (refreshSheet) refreshSheet();
          });
        }
      }
      // ===== 2D CANVAS RENDER LOOP =====
      function resizeCanvas() {
        if (!canvas) return;
        const wrap = document.getElementById('canvasWrap');
        if (!wrap || wrap.clientWidth === 0) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = wrap.clientWidth, h = wrap.clientHeight;
        canvas.width = Math.max(1, Math.floor(w * dpr));
        canvas.height = Math.max(1, Math.floor(h * dpr));
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function drawCanvas(ts) {
        if (state.viewMode !== 'map') ripples.length = 0;
        if (!ctx || !canvas) return;
        const dt = Math.min(0.5, (ts - lastTs) / 1000 || 0.016);
        lastTs = ts;
        if (document.hidden) { animId = setTimeout(() => { animId = requestAnimationFrame(drawCanvas); }, 500); return; }
        stepNpcPatrol(dt);

        const lerp = 1 - Math.exp(-7 * dt);
        state.player.nx += (state.player.tx - state.player.nx) * lerp;
        state.player.ny += (state.player.ty - state.player.ny) * lerp;
        state.characters.forEach(c => {
          const dx = c.tx - c.nx, dy = c.ty - c.ny;
          if (Math.hypot(dx, dy) > 0.004) c.facing = Math.atan2(dy, dx);
          else c.facing += Math.sin(ts * 0.001 + c.age) * 0.004;
          c.nx += dx * lerp; c.ny += dy * lerp;
        });

        if (state.viewMode === 'map' && canvas.clientWidth > 0) {
          const w = canvas.clientWidth, h = canvas.clientHeight;
          ctx.clearRect(0, 0, w, h);
          const isDay = state.phase === 'day';

          PUBLIC_ROOM_IDS.map(id => ROOMS[id]).forEach(r => {
            const rx = r.x * w, ry = r.y * h, rw = r.w * w, rh = r.h * h;
            const isHere = state.player.zone === r.id;
            ctx.fillStyle = isDay ? (isHere ? '#f0e6d5' : '#e6ddd0') : (isHere ? '#25211c' : '#1b1917');
            ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 3); ctx.fill();
            ctx.strokeStyle = isHere ? (isDay ? '#9e6f31' : '#cda873') : (isDay ? 'rgba(45,38,28,0.16)' : 'rgba(235,229,218,0.1)'); ctx.lineWidth = isHere ? 1.5 : 1;
            ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 3); ctx.stroke();

            const clue = ROOM_CLUES[r.id];
            const hasClue = clue && !state.discoveredClues.includes(clue.id);
            ctx.fillStyle = isDay ? (isHere ? '#241f19' : '#52493d') : (isHere ? '#ffffff' : 'rgba(226,232,240,0.72)');
            ctx.font = '600 11px sans-serif';
            ctx.fillText(r.name + (state.lockedRooms[r.id] ? '·锁' : '') + (hasClue ? '·' : ''), rx + 8, ry + 16);
            ctx.fillStyle = isDay ? '#6d6253' : 'rgba(148,163,184,0.78)'; ctx.font = '11px sans-serif'; ctx.textAlign = 'right';
            ctx.fillText(computeExposure(r.id) + '%', rx + rw - 8, ry + 16); ctx.textAlign = 'left';
          });

          for (let i = ripples.length - 1; i >= 0; i--) {
            const rp = ripples[i]; rp.r += 42 * dt; rp.alpha -= 1.3 * dt;
            if (rp.alpha <= 0) { ripples.splice(i, 1); continue; }
            ctx.strokeStyle = rp.color; ctx.globalAlpha = rp.alpha; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.arc(rp.nx * w, rp.ny * h, rp.r, 0, Math.PI * 2); ctx.stroke(); ctx.globalAlpha = 1;
          }

          state.characters.forEach(c => {
            const cx = c.nx * w, cy = c.ny * h, col = CHAR_COLORS[c.id];
            if (!c.restrained) {
              ctx.save(); ctx.fillStyle = c.alert > 65 ? 'rgba(251,113,133,0.16)' : 'rgba(255,255,255,0.06)';
              ctx.beginPath(); ctx.moveTo(cx, cy); ctx.arc(cx, cy, 30, c.facing - 0.45, c.facing + 0.45); ctx.closePath(); ctx.fill(); ctx.restore();
            }
            ctx.fillStyle = '#0c0f18'; ctx.beginPath(); ctx.arc(cx, cy, 10, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = c.restrained ? '#fb7185' : col; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#f8fafc'; ctx.font = '600 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
            ctx.fillText(c.short, cx, cy + 0.5);
          });

          const px = state.player.nx * w, py = state.player.ny * h;
          ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(px, py, 10, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#090b11'; ctx.font = '700 10px sans-serif'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('你', px, py + 0.5); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
        }
        const mapVisible = state.viewMode === 'map' && canvas.clientWidth > 0 && !anyLayer();
        const delay = mapVisible ? (state.powerMode ? 65 : 0) : (state.powerMode && !state.negotiation?.scare ? 480 : 250);
        animId = delay ? setTimeout(() => { animId = requestAnimationFrame(drawCanvas); }, delay) : requestAnimationFrame(drawCanvas);
      }

      function renderNetworkSvg() {
        const rows = Math.ceil(state.characters.length / 2), pos = { player: [175, rows * 52 - 6] };
        state.characters.forEach((c, i) => { pos[c.id] = [i % 2 ? 302 : 48, 46 + 104 * Math.floor(i / 2)]; });
        document.getElementById('networkSvg').setAttribute('viewBox', '0 0 350 ' + (rows * 104 + 2));
        let edges = '';
        const line = (a, b, attrs) => '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" ' + attrs + '/>';
        for (let i = 0; i < state.characters.length; i++) {
          for (let j = i + 1; j < state.characters.length; j++) {
            const a = state.characters[i], b = state.characters[j];
            const sc = pairScore(a.id, b.id);
            if (sc >= 6) edges += line(pos[a.id], pos[b.id], 'stroke="#7da68b" stroke-opacity=".48" stroke-width="1.3"');
            else if (sc <= -8) edges += line(pos[a.id], pos[b.id], 'stroke="#d58a82" stroke-opacity=".48" stroke-dasharray="2 4" stroke-width="1.2"');
          }
        }
        state.characters.forEach(c => {
          if (c.dependency >= 35) edges += line(pos.player, pos[c.id], 'stroke="var(--ink)" stroke-opacity=".35" stroke-width="' + (c.dependency >= 60 ? 2 : 1) + '"');
        });
        state.records.filter(r => r.type === 'leverage' && !r.resolved).forEach(r => {
          const from = pos[r.holderId] || pos.player, to = pos[r.targetId];
          if (to && from !== to) edges += line([from[0], from[1] + 5], [to[0], to[1] + 5], 'stroke="var(--brass)" stroke-dasharray="3 5"');
        });
        const node = (p, label, img, id) => '<g' + (id ? ' data-dm-jump="' + id + '" role="button" tabindex="0" aria-label="私信' + label + '" style="cursor:pointer"' : '') + '><circle cx="' + p[0] + '" cy="' + p[1] + '" r="30" fill="var(--bg)"/>' +
          (img ? '<clipPath id="clip_' + id + '"><circle cx="' + p[0] + '" cy="' + p[1] + '" r="26"/></clipPath><image href="' + img + '" x="' + (p[0] - 26) + '" y="' + (p[1] - 26) + '" width="52" height="52" clip-path="url(#clip_' + id + ')"/>' +
            '<text x="' + p[0] + '" y="' + (p[1] + 45) + '" text-anchor="middle" fill="var(--soft)" font-size="13">' + label + '</text>'
            : '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="22" fill="none" stroke="var(--ink)" stroke-opacity=".4"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle" fill="var(--ink)" font-size="14">你</text>') + '</g>';
        setHTML(document.getElementById('networkSvg'), edges + node(pos.player, '你') + state.characters.map(c => node(pos[c.id], c.name, ASSETS.chars[c.id], c.id)).join(''));
      }

      function openDm(id) {
        if (!getChar(id) || !state.dmThreads[id]) return;
        if (state.dmThreads[id].unread) readingPositions.delete(state.dmThreads[id]);
        state.activeDmId = id;
        state.activeTab = 'messages';
        dmDivertOpen = false;
        state.dmThreads[id].unread = 0;
        saveState(); renderUI();
      }

      const portrait = document.getElementById('portrait');
      let portraitId;
      function showPortrait(id) {
        const c = getChar(id);
        if (!c) return;
        portraitId = id;
        document.getElementById('portraitImage').src = ASSETS.chars[id];
        document.getElementById('portraitName').textContent = c.name;
        document.getElementById('portraitInfo').textContent = [c.role, c.evolvedTrait || c.trait, ROOMS[c.zone].name].join(' · ');
        document.getElementById('portraitStats').innerHTML = statsHtml(c);
        document.getElementById('portraitMessage').textContent = '私信' + c.name;
        if (!portrait.open) portrait.showModal();
      }
      function stepPortrait(delta) {
        const list = state.characters;
        const index = list.findIndex(c => c.id === portraitId);
        showPortrait(list[(index + delta + list.length) % list.length].id);
      }
      document.getElementById('charDossierList').addEventListener('click', e => {
        const keep = e.target.closest('[data-keep]');
        if (keep) { openKeep(keep.dataset.keep); return; }
        const again = e.target.closest('[data-reread]');
        if (again) { rereadStory(again.dataset.reread, 0); return; }
        const button = e.target.closest('[data-portrait]');
        if (button) showPortrait(button.dataset.portrait);
      });
      document.getElementById('btnDmPortrait').onclick = () => showPortrait(state.activeDmId);
      document.getElementById('portraitPrev').onclick = () => stepPortrait(-1);
      document.getElementById('portraitNext').onclick = () => stepPortrait(1);
      document.getElementById('portraitClose').onclick = () => portrait.close();
      document.getElementById('portraitMessage').onclick = () => {
        portrait.close();
        openDm(portraitId);
      };

      const msgBox = document.getElementById('dmThreadMessages');
      const latest = document.getElementById('dmLatest');
      const nextUnread = document.getElementById('dmNextUnread');
      const readingPositions = new WeakMap();
      let displayedThread;
      function rememberReadingPosition() {
        if (!displayedThread || !msgBox.clientHeight) return;
        const atEnd = msgBox.scrollHeight - msgBox.scrollTop - msgBox.clientHeight < 24;
        if (atEnd) readingPositions.delete(displayedThread);
        else readingPositions.set(displayedThread, msgBox.scrollTop);
        latest.classList.toggle('hidden', atEnd);
      }
      msgBox.addEventListener('scroll', rememberReadingPosition);
      latest.onclick = () => { msgBox.scrollTop = msgBox.scrollHeight; };
      nextUnread.onclick = () => {
        const next = state.characters.find(c => state.dmThreads[c.id].unread > 0);
        if (next) openDm(next.id);
      };

      function renderDmTab() {
        const totalUnread = Object.values(state.dmThreads).reduce((s, t) => s + t.unread, 0);
        document.querySelector('[data-tab="messages"]').classList.toggle('new', totalUnread > 0);

        if (state.activeTab !== 'messages') return;
        nextUnread.classList.toggle('hidden', !totalUnread);
        nextUnread.textContent = totalUnread + ' 条未读 · 去查看 ›';
        const bar = document.getElementById('dmContactBar');
        // 联系人栏里有八张立绘，只有人员、当前对象或未读数变化时才重建
        const barKey = state.activeDmId + '|' + state.characters.map(c => c.id + ':' + state.dmThreads[c.id].unread).join(',');
        if (bar.__key !== barKey) {
        bar.__key = barKey;
        bar.innerHTML = '';
        state.characters.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button';
          const unread = state.dmThreads[c.id].unread;
          b.classList.toggle('on', c.id === state.activeDmId);
          b.setAttribute('aria-pressed', String(c.id === state.activeDmId));
          b.setAttribute('aria-label', c.name + (unread ? '，' + unread + ' 条未读' : ''));
          b.innerHTML = '<img src="' + ASSETS.chars[c.id] + '" alt="" />' + c.name;
          if (unread) {
            const badge = document.createElement('span');
            badge.className = 'unread';
            badge.textContent = unread;
            b.appendChild(badge);
          }
          b.addEventListener('click', () => openDm(c.id));
          bar.appendChild(b);
        });
        }

        const cur = getChar(state.activeDmId);
        bar.classList.toggle('hidden', !!liveChat() && state.chat.id === cur.id);
        document.getElementById('dmHeaderLoc').textContent = cur.name + '在' + ROOMS[cur.zone].name + (cur.restrained ? '，行动受限' : '');

        displayedThread = state.dmThreads[cur.id];
        const messages = displayedThread.msgs.map((m, k, all) => {
          const nx = all[k + 1], stamp = !nx || nx.from !== m.from || nx.time !== m.time || nx.gone;
          const row = document.createElement('div');
          row.className = m.from === 'me' ? 'msg me' : 'msg';
          if (m.gone) { row.className = 'msg gone'; row.textContent = m.text; return row; }
          if (m.pic && ASSETS.chars[m.pic]) { const fig = row.appendChild(document.createElement('div')); fig.className = 'snap'; fig.innerHTML = artSnap(m.pic, m.near); if (stamp) row.appendChild(document.createElement('small')).textContent = m.time; return row; }
          const say = row.appendChild(document.createElement('p')); say.style.whiteSpace = 'pre-line'; say.textContent = m.text;
          if (stamp) row.appendChild(document.createElement('small')).textContent = m.time;
          return row;
        });
        if (displayedThread.pending?.length) {
          const typing = document.createElement('div');
          typing.className = 'msg';
          typing.appendChild(document.createElement('small')).textContent = '正在输入…';
          messages.push(typing);
        }
        msgBox.replaceChildren(...messages);
        msgBox.scrollTop = readingPositions.get(displayedThread) ?? msgBox.scrollHeight;
        rememberReadingPosition();

        const replyBox = document.getElementById('dmReplyBox');
        replyBox.innerHTML = '';
        if (state.threat && state.threat.id === cur.id) {
          [['yield', '答应她，今晚的一个小时归她', '60 分钟'], ...(getPlayerLeverages(cur.id).length ? [['counter', '反将一军：我也有你的把柄', '两件抵消']] : []), ['refuse', '随她说出去', getChar(state.threat.about).name + ' -信任']].forEach(([k, label, s]) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'choice';
            b.innerHTML = '<span>' + label + '</span><small>' + s + '</small>';
            b.addEventListener('click', () => answerThreat(k));
            replyBox.appendChild(b);
          });
          return;
        }
        const line = liveChat(), typingNow = displayedThread.pending && displayedThread.pending.length;
        const option = (label, s, fn) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'choice'; b.innerHTML = '<span>' + label + '</span><small>' + s + '</small>'; b.addEventListener('click', fn); replyBox.appendChild(b);
        };
        if (typingNow && (line && line.id === cur.id || cur.chatKey === phaseIndex())) return;
        if (line && line.id === cur.id) { chatOptions(line).forEach(([k, label, s]) => option(k === 'bye' ? label : '“' + label + '”', s, () => chatSay(k))); return; }
        if (liveInvite() && state.invite.id === cur.id) {
          [['go', state.invite.knock ? '回主卧等她' : '现在过去', '5 分钟'], ['no', '这次不行，改天', '她会明白']].forEach(([k, label, s]) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'choice'; b.innerHTML = '<span>' + label + '</span><small>' + s + '</small>';
            b.addEventListener('click', () => { if (k === 'no') { declineInvite(); return; } if (busy()) { showToast('先结束眼前的谈话', 'warn'); return; } const z = state.invite.zone; state.dmThreads[cur.id].unread = 0; state.activeTab = 'scene'; if (state.player.zone === z) { renderUI(); meetInvite(); } else movePlayerTo(z); renderUI(); });
            replyBox.appendChild(b);
          });
          return;
        }
        if (dmDivertOpen) {
          const zones = PUBLIC_ROOM_IDS.filter(z => z !== state.player.zone && z !== cur.zone);
          zones.forEach(zid => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'choice';
            b.innerHTML = '<span>支她去' + ROOMS[zid].name + '</span><small>' + PRIVACY_LABEL[ROOMS[zid].privacy] + '</small>';
            b.addEventListener('click', () => sendDmReply(cur.id, 'divert', zid));
            replyBox.appendChild(b);
          });
          const cancel = document.createElement('button');
          cancel.type = 'button'; cancel.className = 'choice';
          cancel.innerHTML = '<span>取消</span><small></small>';
          cancel.addEventListener('click', () => { dmDivertOpen = false; renderDmTab(); });
          replyBox.appendChild(cancel);
          return;
        }
        if (chatReady(cur)) option('和她私聊', '5 分钟 · 只有你们两个', () => startChat(cur.id));
        [...(cur.craving ? [['decline', '婉拒：今天不方便', '-依赖 -信任']] : []), ['reassure', '安抚她', '+信任 -警觉'], ['divert', '把她支去别的房间', '选房间 · 每时段一次'], ['probe', '点破她来这里的目的', '+依赖 +警觉']].filter(x => !(state.dmThreads[cur.id].sent || []).includes(phaseIndex() + x[0])).forEach(([k, t, s]) => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'choice';
          b.innerHTML = '<span>' + t + '</span><small>' + s + '</small>';
          b.addEventListener('click', () => {
            if (k === 'decline') declineCraving(cur.id);
            else if (k === 'divert') { dmDivertOpen = true; renderDmTab(); }
            else sendDmReply(cur.id, k);
          });
          replyBox.appendChild(b);
        });
      }

      function statsHtml(c) {
        return '<div class="stats"><span>信任<b>' + c.trust + '</b></span><span>依赖<b>' + c.dependency + '</b></span><span class="' + (c.alert >= 65 ? 'rose' : '') + '">警觉<b>' + c.alert + '</b></span></div>';
      }

      function renderNegotiation() {
        const n = state.negotiation;
        const tChar = getChar(n.targetId);
        const r = ROOMS[state.player.zone];
        document.getElementById('negStepper').innerHTML = STEP_NAMES.map((nm, i) => '<i class="' + (i === n.step ? 'now' : i < n.step ? 'past' : '') + '"></i>').join('');
        document.getElementById('negStepper').setAttribute('aria-label', STEP_NAMES[n.step] + '阶段');

        const demand = pendingTerm(), scare = n.scare;
        // 门外动静继续使用原提示图，其余面对面镜头由真实肖像层呈现。
        setHero(scare ? 'door' : '', () => artDoor());
        document.getElementById('appShell').classList.toggle('tense', !!scare);
        document.getElementById('negDialogueText').textContent = scare ? '脚步声停在门外。\n是' + getChar(scare.who).name + '。她抓住你的手腕，两个人都屏住了呼吸。' : dayText(n.dialogue) + (demand ? '\n' + CHAR_TERMS[tChar.id].ask[demand.id] : '');
        const termList = n.terms || n.conditions.map(id => ({ id, by: 'player', status: 'accepted' }));
        document.getElementById('negCondChips').innerHTML = termList.map(x => {
          const vio = n.violated.includes(x.id);
          const cls = vio ? 'broken' : x.status === 'accepted' ? 'kept' : x.status === 'pending' ? 'open' : '';
          const st = vio ? '已违背' : x.status === 'accepted' ? '已约定' : x.status === 'pending' ? '待回应' : (x.by === 'npc' ? '你已拒绝' : '她已拒绝');
          return '<span class="' + cls + '">' + condLabel(x.id, tChar.id) + ' ' + st + '</span>';
        }).join('');

        const seen = n.witnesses.length ? '<span class="rose">被' + n.witnesses.join('、') + '撞见</span>' : '';
        document.getElementById('negMeters').innerHTML = '<span>配合<b>' + n.compliance + '</b></span><span>张力<b>' + n.tension + '</b></span><span>声响<b>' + n.noise + '</b></span>' + seen;
        document.getElementById('btnNegQuickLock').classList.toggle('hidden', !(r.lockable && !state.lockedRooms[r.id]));

        const stack = document.getElementById('negChoicesStack');
        stack.innerHTML = '';
        const addChoice = (text, sub, cls, move) => {
          const pref = tChar.trust >= 50 && (CHAR_PREFS[tChar.id] || []).includes(move);
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'choice ' + cls;
          b.innerHTML = '<span>' + text + '</span><small>' + (pref ? (sub ? sub + ' · 偏爱' : '偏爱') : sub) + '</small>';
          b.addEventListener('click', () => move === 'accept' || move === 'reject' ? answerDemand(move === 'accept') : playNegMove(move));
          stack.appendChild(b);
        };
        if (scare) {
          stack.innerHTML = '<div class="fuse"><i id="scareBar" style="transform:scaleX(' + (state.calmMode ? 1 : Math.max(0, scare.left / (scare.max || SCARE_SECONDS))) + ')"></i></div>';
          [['hold', '一动不动，等她走'], ['close', '拉她躲进暗处，贴得更近'], ['ignore', '不停下']].forEach(([k, label]) => {
            const b = document.createElement('button');
            b.type = 'button'; b.className = 'choice';
            b.innerHTML = '<span>' + label + '</span><small>被发现 ' + scareRisk(k) + '%</small>';
            b.addEventListener('click', () => resolveScare(k));
            stack.appendChild(b);
          });
        } else if (demand) {
          addChoice('答应她：' + condLabel(demand.id, tChar.id), '+配合 +信任', 'main', 'accept');
          addChoice('不答应', n.compliance - 14 < 52 ? '她会离开' : '-配合 +警觉', '', 'reject');
        } else if (n.step < 2) {
          const fresh = m => !(n.moves || []).includes(n.step + m);
          if (n.step === 1 && n.invited && !n.herWay && willing(n) && bondTier(tChar.id) >= 1) addChoice('别动，由她来', '+依赖 +张力', '', 'her_way');
          const nearNow = n.step === 1 && willing(n) && n.compliance >= 55;
          if (canTouch(n)) {
            const row = document.createElement('div');
            row.className = 'act-row n3'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', '触碰');
            TOUCH.forEach(x => {
              const b = document.createElement('button'), done = (n.touched || []).includes(x.id), known = touchKnown(tChar.id) && TOUCH_SECRET[tChar.id] === x.id;
              b.type = 'button'; b.disabled = done; b.innerHTML = x.label + (known ? '<small class="brass">她的秘密</small>' : '');
              if (!done) b.addEventListener('click', () => playNegMove('touch:' + x.id));
              row.appendChild(b);
            });
            stack.appendChild(row);
          }
          if (fresh('soothe')) addChoice('放缓语调，安抚她', '+配合 +信任', '', 'soothe');
          if (fresh('whisper')) addChoice('贴近耳侧，压低声音', '+依赖 +张力', '', 'whisper');
          if (!nearNow && fresh('window_breeze')) addChoice('并肩到窗边吹风', '+配合 -警觉', '', 'window_breeze');
          if (!nearNow && fresh('touch_hair')) addChoice('轻拂她的碎发', '视信任度 · +张力', '', 'touch_hair');
          if (state.items && state.items.wine > 0 && fresh('offer_wine')) addChoice('递上一杯红酒', '+配合 -警觉', '', 'offer_wine');
          if (state.items && state.items.coffee > 0 && fresh('offer_coffee')) addChoice('递上一杯热咖啡', '+配合 +信任', '', 'offer_coffee');
          if (state.items && state.items.flower > 0 && fresh('give_flower')) addChoice('送出绣球花束', '+依赖 +信任', '', 'give_flower');
          if (state.items && state.items.noisebox > 0 && fresh('use_noise')) addChoice('打开白噪音器', '声响 -24', '', 'use_noise');
          if (state.items && state.items.sheetmusic > 0 && fresh('play_music')) addChoice('放一张旧唱片', '+配合 +张力', '', 'play_music');
          if (getPlayerLeverages(tChar.id).length > 0) { if (fresh('flash_leverage')) addChoice('低声亮出把柄', '+配合 +警觉', '', 'flash_leverage'); }
          else if (!n.invited && fresh('pressure')) addChoice('“现在退开，反而更说不清。”', '+配合 +警觉', '', 'pressure');
          addChoice('到此为止，尊重她的边界', '+信任', '', 'stop');
          addChoice('继续：' + STEP_NAMES[n.step + 1], n.compliance < 55 ? '配合需达 55' : '', 'main', 'advance');
        } else if (n.step === 2) {
          if (willing(n) && n.compliance >= 55) {
            if (n.wish && !n.act) addChoice('依她：' + actLabel(n.wish), '她想要的', '', 'wish');
            // 四类只展开一类；选定后收起，结果留在分类名上
            const scenes = SCENES.filter(sceneAvailable);
            const groups = [
              { key: 'act', name: '动作', rows: [['互动方式', MORE_ACTS, 4], ['身体部位', ACTS, 5]] },
              { key: 'pace', name: '节奏', rows: [['节奏，先问她', PACES, 4]] },
              { key: 'toy', name: '道具', rows: [['道具，先问她', TOYS, 4]] },
              ...(scenes.length ? [{ key: 'scene', name: '场面', rows: [['场面，先问她', scenes, scenes.length >= 4 ? 4 : scenes.length]] }] : [])
            ];
            const open = groups.find(g => g.key === n.askTab && !n[g.key]) || (n.act ? null : groups[0]);
            const tabs = document.createElement('div');
            tabs.className = 'ask-tabs';
            groups.forEach(g => {
              const b = document.createElement('button'), picked = n[g.key], mood = n[g.key + 'Mood'];
              b.type = 'button'; b.disabled = !!picked;
              b.className = picked ? 'done' + (mood === 'cool' ? ' cool' : '') : g === open ? 'on' : '';
              b.setAttribute('aria-expanded', String(g === open));
              b.innerHTML = g.name + (picked ? '<small>' + actLabel(picked) + (mood === 'like' ? ' · 合意' : mood === 'cool' ? ' · 勉强' : '') + '</small>' : '<small>' + (g.key === 'act' ? '必选一项' : '可选一项') + '</small>');
              if (!picked) b.addEventListener('click', () => { n.askTab = g.key; saveState(); renderUI(); });
              tabs.appendChild(b);
            });
            stack.appendChild(tabs);
            if (open) open.rows.forEach(([label, items, cols]) => {
              const row = document.createElement('div');
              if (open.key === 'act') {
                const heading = document.createElement('div');
                heading.className = 'note';
                heading.textContent = label;
                stack.appendChild(heading);
              }
              row.className = 'act-row n' + cols;
              row.setAttribute('role', 'group');
              row.setAttribute('aria-label', label);
              items.forEach(act => {
                const tried = (n[open.key + 'Tried'] || []).includes(act.id), b = document.createElement('button');
                b.type = 'button'; b.disabled = tried;
                const fit = tried ? null : softFit(act.id);
                b.innerHTML = act.label + '<small>' + (tried ? '已拒' : fit === 'up' ? '这里合适' : fit === 'down' ? '这里勉强' : act.hint) + '</small>';
                if (fit) b.dataset.fit = fit;
                if (!tried) b.addEventListener('click', () => playNegMove(open.key + ':' + act.id));
                row.appendChild(b);
              });
              stack.appendChild(row);
            });
          }
          const steps = sceneSteps(n);
          if (steps && !(n.sceneDone || []).includes('free') && (n.sceneDone || []).length < 4) {
            const row = document.createElement('div'), done = n.sceneDone || [];
            row.className = 'act-row n4'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', n.scene === 'bind' ? '束缚中' : '支配中');
            steps.forEach(([id, label], k) => {
              const b = document.createElement('button'), off = done.includes(id) || (!done.length && k > 0);
              b.type = 'button'; b.disabled = off; b.innerHTML = label + (!done.length && !k ? '<small class="brass">先做这个</small>' : '');
              if (!off) b.addEventListener('click', () => playNegMove('play:' + id));
              row.appendChild(b);
            });
            stack.appendChild(row);
          }
          if (willing(n) && n.compliance >= 55 && n.act && !n.lead) {
            const row = document.createElement('div');
            row.className = 'act-row n2'; row.setAttribute('role', 'group'); row.setAttribute('aria-label', '谁来主导');
            LEAD.forEach(x => {
              const b = document.createElement('button'); b.type = 'button'; b.textContent = x.label;
              b.addEventListener('click', () => playNegMove('lead:' + x.id)); row.appendChild(b);
            });
            stack.appendChild(row);
          }
          if (willing(n) && n.compliance >= 55 && (n.linger || 0) < 3) addChoice(['再靠近一点，看谁先忍不住', '不急着结束，让她来', '再要一次'][n.linger || 0], '+依赖 +张力 +声响', '', 'linger');
          addChoice('遵守约定，完成这一次', willing(n) && n.compliance >= 55 && !n.act ? '先选动作' : '', 'main', 'advance');
          addChoice('就此停下', '中途止步', '', 'stop');
          const breakable = n.conditions.find(x => !n.violated.includes(x));
          addChoice(breakable ? '无视「' + condLabel(breakable, tChar.id) + '」，越过边界' : '无视她的边界，强行推进', breakable ? '记为债务' : '记为越界', 'bad', 'violate');
        } else if (n.step === 3) {
          addChoice('整理现场', '', 'main', 'advance');
        } else {
          if (!n.held && !n.stopped && willing(n)) addChoice('抱着她，先不说话', '10 分钟', '', 'hold');
          if (afterReady(n)) {
            if (n.tempted && !n.answered) { addChoice('再来一次', '15 分钟 · 完成后另计一次', '', 'after:again'); addChoice('按住她，只抱着', '+信任', '', 'after:hush'); }
            else {
              if (!n.bath) addChoice('一起去洗', '10 分钟', '', 'after:bath');
              if (!n.shirt) addChoice('拿你的衬衫给她穿', '', '', 'after:shirt');
            }
          }
          addChoice('轻声安抚，送她离开', '+信任 +依赖', 'main', 'finish_warm');
          addChoice('各自错开离开', '+依赖 +警觉', '', 'finish_cold');
        }
      }
      // 新手引导：一次只提示一件事，做完自动换下一条
      const GUIDE = [
        { text: '点画面里发光的物件，看看这里藏着什么', done: () => state.discoveredClues.length > 0 },
        { text: '点一位宾客，和她谈一谈', done: () => state.records.some(x => x.type === 'intimacy') || !!state.negotiation },
        { text: '有人发来消息。去私信里回应她', done: () => Object.values(state.dmThreads).some(x => x.msgs.some(m => m.from === 'me')) },
        { text: '去书房、琴房或地下室，反锁房门，再谈会更安全', done: () => Object.values(state.lockedRooms).some(Boolean) },
        { text: '准备好了，就结束今晚', done: () => state.night > 1 }
      ];
      // 新手引导结束后的情境提示：每条只在用得上的时候出现一次，用过或点「跳过」就不再出现
      const TIPS = [
        { id: 'chance', text: '房间里有一件小事等你。点「去看看」，态度没有对错，只看她习惯怎样被对待', when: () => !!liveChance() && !busy() },
        { id: 'gift', text: '带着东西时，谈话页可以送礼。每个人喜好不同，送过才知道', when: () => !busy() && Object.keys(GIFT_ITEMS).some(k => (state.items[k] || 0) > 0) && state.characters.some(c => c.zone === state.player.zone && !c.restrained) },
        { id: 'pause', text: '想先说几句话？节奏里的「停一停」会让气氛放缓，她也更信你', when: () => !!state.negotiation && state.negotiation.step === 2 && !state.negotiation.pace },
        { id: 'swipe', text: '在手机上，左右滑动可以切换老宅、私信、关系和档案', when: () => state.night >= 2 && !busy() },
        { id: 'codex', text: '档案里有「图鉴」，记着你见过的人、她们的喜好，和你做过的选择', when: () => state.night >= 2 && !busy() && loadAlbum().gifts && loadAlbum().gifts.length > 0 }
      ];
      let guideTip = null;
      function markTip(id) { if (!state.tipsSeen || !state.tipsSeen[id]) state.tipsSeen = Object.assign({}, state.tipsSeen, { [id]: true }); }
      function renderGuide() {
        if (state.night > 1) state.guideStep = GUIDE.length;
        while ((state.guideStep || 0) < GUIDE.length && GUIDE[state.guideStep || 0].done()) state.guideStep = (state.guideStep || 0) + 1;
        // 她正等着你赴约时，先不插话
        const step = liveInvite() && state.invite.first ? null : GUIDE[state.guideStep || 0];
        guideTip = null;
        let shown = step;
        if (!step && state.guideStep >= GUIDE.length && !(liveInvite() && state.invite.first)) {
          guideTip = TIPS.find(t => !(state.tipsSeen && state.tipsSeen[t.id]) && t.when()) || null;
          shown = guideTip;
        }
        document.getElementById('guide').classList.toggle('hidden', !shown);
        if (shown) document.getElementById('guideText').textContent = shown.text;
      }

      // 每种场面第一次出现时，在选项下方解释一句
      const TALK_TIPS = {
        talk: '配合到 55 才能继续。每种说法在同一阶段只管用一次；答应的条件要守住，违背会成为债务。亲近之后可选动作、节奏、道具和场面，都要她点头，随时可以停下。',
        scare: '声响越低越安全，反锁房门也有帮助。线烧完之前，选一个。',
        share: '两个人都可以随时停下。有人迟疑时，先问她。',
        orders: '她可以拒绝任何一条。尊重她的“不”，她会更信任你；强迫会让约定作废。'
      };
      function renderTalkTip() {
        const kind = state.negotiation ? (state.negotiation.scare ? 'scare' : 'talk') : state.share ? 'share' : state.orders ? 'orders' : null;
        if (!state.tipsDone) state.tipsDone = state.records.some(x => x.type === 'intimacy') ? ['talk'] : [];
        if (state.tipNow && state.tipNow !== kind) { state.tipsDone.push(state.tipNow); state.tipNow = null; }
        const show = kind && !state.tipsDone.includes(kind);
        if (show) state.tipNow = kind;
        document.getElementById('talkTip').classList.toggle('hidden', !show);
        if (show) document.getElementById('talkTip').textContent = TALK_TIPS[kind];
      }

      const logSearch = document.getElementById('logSearch');
      const logsList = document.getElementById('logsList');
      function renderLogs() {
        const query = logSearch.value.trim().toLowerCase();
        const matches = state.logs.filter(l => {
          if (state.logFilter === 'danger' && !['danger', 'warn'].includes(l.level)) return false;
          if (state.logFilter === 'info' && l.level !== 'info') return false;
          return (l.timeLabel + ' ' + l.text).toLowerCase().includes(query);
        });
        document.getElementById('logCount').textContent = matches.length + ' / ' + state.logs.length;
        logsList.replaceChildren(...matches.map(l => {
          const row = document.createElement('div');
          row.className = 'log ' + l.level;
          row.appendChild(document.createElement('small')).textContent = l.timeLabel;
          row.append(l.text);
          return row;
        }));
        if (!matches.length) {
          const empty = logsList.appendChild(document.createElement('p'));
          empty.className = 'empty';
          empty.textContent = query ? '没有匹配的经过，试试其他关键词或分类。' : '暂无记录。';
        }
        document.querySelectorAll('.log-filter-btn').forEach(b => {
          const active = b.dataset.logFilter === state.logFilter;
          b.classList.toggle('on', active);
          b.setAttribute('aria-pressed', String(active));
        });
      }
      logSearch.oninput = () => { logsList.scrollTop = 0; renderLogs(); };

      const $id = id => document.getElementById(id);
      const activeLeverages = () => state.records.filter(x => x.type === 'leverage' && !x.resolved);
      // 关系页：关系图、把柄、人物档案。只在关系页可见时调用
      function renderNetworkTab() {
        const $ = $id, activeLevs = activeLeverages(), kept = loadKeep();
        renderNetworkSvg();

        const shownLevs = state.levFilter === 'mine' ? activeLevs.filter(x => x.holderId === 'player') : activeLevs;
        const levList = $('leverageActionList');
        levList.innerHTML = shownLevs.length ? '' : '<p class="empty">' + (state.levFilter === 'mine' ? '你手里目前没有把柄。' : '还没有人的把柄。') + '</p>';
        shownLevs.forEach(rec => {
          const row = document.createElement('div');
          row.className = 'item';
          const hidNote = rec.hiddenIn && ROOMS[rec.hiddenIn] ? '（藏于' + ROOMS[rec.hiddenIn].name + '）' : '';
          row.innerHTML = '<div><p>' + rec.summary.replace(/^[^：]{2,6}：/, '') + (hidNote ? '<span class="brass">' + hidNote + '</span>' : '') + '</p></div>';
          if (rec.holderId === 'player' && !rec.hiddenIn) {
            if (levHandoverId === rec.id) {
              const pick = document.createElement('div');
              pick.className = 'pair'; pick.style.flexWrap = 'wrap'; pick.style.gap = '10px 14px';
              state.characters.filter(c => c.id !== rec.targetId).forEach(c => {
                const b = document.createElement('button');
                b.type = 'button'; b.textContent = '交给' + c.name;
                b.addEventListener('click', () => handoverLeverage(rec.id, c.id));
                pick.appendChild(b);
              });
              const cancel = document.createElement('button');
              cancel.type = 'button'; cancel.className = 'soft'; cancel.textContent = '取消';
              cancel.addEventListener('click', () => { levHandoverId = null; renderUI(); });
              pick.appendChild(cancel);
              row.firstChild.appendChild(pick);
            } else {
              const pair = document.createElement('div');
              pair.className = 'pair';
              [['归还换信任', '', () => tradeLeverage(rec.id)], ['转交', '', () => { levHandoverId = rec.id; renderUI(); }], ['公开', 'rose', () => leakLeverage(rec.id)]].forEach(([t, cls, fn]) => {
                const b = document.createElement('button');
                b.type = 'button'; b.className = cls; b.textContent = t;
                b.addEventListener('click', fn);
                pair.appendChild(b);
              });
              row.firstChild.appendChild(pair);
            }
          }
          levList.appendChild(row);
        });

        setHTML($('charDossierList'), state.characters.map(c => {
          const pr = CHAR_PRIVATE_ROOMS[c.id];
          const mems = (state.memories && state.memories[c.id]) || [];
          const memHtml = mems.length ? '<p class="note" style="margin-top:4px">' + mems.slice(0, 2).map(m => '· ' + m).join('<br>') + '</p>' : '';
          const fresh = freshBoost(c) > 1 ? ' <span class="brass">初来乍到</span>' : '';
          return '<div class="item" style="align-items:flex-start"><button type="button" class="face" data-portrait="' + c.id + '" aria-label="查看' + c.name + '立绘"><img class="face" src="' + ASSETS.chars[c.id] + '" alt="" /></button><div><h3>' + c.name + '<small>' + c.role + ' · ' +
          (c.evolvedTrait ? c.trait + ' → ' + c.evolvedTrait : c.trait) + (pr ? ' · ' + pr.name : '') + fresh + '</small></h3><p>' + c.bio + '</p>' + memHtml + statsHtml(c) + '<p class="note fate-hint" style="margin-top:4px">天亮以前 · ' + fateHint(c) + '</p>' + (bondTier(c.id) ? '<p class="note" style="margin-top:4px">亲近 ' + bondOf(c.id).n + ' 次 · ' + BOND_NAMES[bondTier(c.id)] + '</p>' : '') + (storyOf(c).step ? '<button type="button" class="reread" data-reread="' + c.id + '">' + storyHint(c) + ' · 重读</button>' : '<p class="note" style="margin-top:4px">' + storyHint(c) + '</p>') + '<button type="button" class="reread" data-keep="' + c.id + '">回忆 ' + keepCount(c.id, kept) + ' / ' + KEEP.length + '</button></div></div>';
        }).join(''));
      }

      // 档案页：路线、调查、证物、图鉴、徽章、经过、跨晚记录。只在档案页可见时调用
      function renderArchiveTab() {
        const $ = $id, activeLevs = activeLeverages(), kept = loadKeep();
        const route = computeRouteEval();
        $('routeBadge').textContent = route.title;
        $('routeDesc').textContent = route.desc;
        $('archiveStats').textContent = '风声 ' + (state.rumor || 0) + ' · 证物 ' + state.discoveredClues.length + '/' + Object.keys(ROOM_CLUES).length + ' · 越界与债务 ' + state.records.filter(x => x.type === 'transgression' || (x.type === 'debt' && !x.resolved)).length + ' · 把柄 ' + activeLevs.length;
        setHTML($('cluesFoundList'), state.discoveredClues.map(cid => {
          const c = Object.values(ROOM_CLUES).find(x => x.id === cid);
          return c ? '<div class="item"><div><h3>' + c.title + '</h3><p>' + c.desc + '</p><p class="note">' + c.effectText + '</p></div></div>' : '';
        }).join('') || '<p class="empty">还没有找到证物。</p>');

        renderCodex();
        const alb = loadAlbum();
        const badgeNames = BADGES.filter(b => (alb.badges || []).includes(b.id)).map(b => b.label);
        setHTML($('albumView'), '<div class="album-box">' +
          '<div class="album-card"><b>证物收集</b><strong>' + alb.clues.length + ' / ' + Object.keys(ROOM_CLUES).length + '</strong></div>' +
          '<div class="album-card"><b>夜末事件</b><strong>' + alb.events.length + ' / ' + NIGHT_EVENTS.length + '</strong></div>' +
          '<div class="album-card"><b>成就徽章</b><strong>' + badgeNames.length + ' / ' + BADGES.length + '</strong></div>' +
          '<div class="album-card"><b>她们的心事</b><strong>' + (alb.stories || []).length + ' / 24</strong></div>' +
          '<div class="album-card"><b>回忆</b><strong>' + Object.keys(ASSETS.chars).reduce((s, id) => s + keepCount(id, kept), 0) + ' / 96</strong></div>' +
          '<div class="album-card"><b>终局路线</b><strong>' + alb.endings.length + ' 项</strong></div>' +
          '<div class="album-card full"><b>已解锁徽章</b><span>' + (badgeNames.length ? badgeNames.join(' · ') : '尚未解锁') + '</span></div>' +
          '<div class="album-card full"><b>过场剪影 · ' + alb.moments.length + ' 幕</b><span>' + (alb.moments.length ? alb.moments.join('、') : '尚未解锁') + '</span></div>' +
          (alb.endings.length ? '<div class="album-card full"><b>已达成终局</b><span>' + alb.endings.join('、') + '</span></div>' : '') +
          '</div>');

        renderLogs();
        const typeLabels = { intimacy: '往来', share: '分享', order: '指令', debt: '债务', restraint: '限制', witness: '目击', transgression: '越界', leverage: '把柄' };
        setHTML($('recordsList'), state.records.map(x => '<div class="log"><small>第' + x.night + '晚 · ' + (typeLabels[x.type] || x.type) + (x.resolved ? ' · 已结' : '') + '</small>' + x.summary + '</div>').join(''));
      }

      let renderedGame;
      let renderedTab;
      const tabOffsets = new Map();
      let wasTalking = false;
      // ===== renderUI 的各个部分：每块只管一片界面 =====
      // 随身物品与已布置的房间状态，按显示顺序排列
      const HELD_ITEMS = [['wine', '红酒'], ['coffee', '咖啡'], ['flower', '花束'], ['noisebox', '白噪音器'], ['sheetmusic', '旧唱片'], ['book', '旧书'], ['tea', '热茶'], ['scarf', '围巾'], ['shell', '贝壳']];
      const PERK_NOTES = [['studyDimmed', '书房已调暗'], ['dim_bar', () => ROOMS.bar.name + '已调暗'], ['dim_gaming', () => ROOMS.gaming.name + '已调暗'], ['poolDimmed', '池灯已调暗'], ['curtainDrawn', '露台已拉帘'], ['basementSoundproof', '地下室已隔音'], ['hiddenDoorReady', '暗门庇护就绪'], ['rooftopScouted', '已知天台盲区']];
      function renderHud() {
        const $ = id => document.getElementById(id);
        const clockText = dayLabel() + ' ' + formatClock(state.minutes), modText = getMod().label;
        $('hudClockBadge').textContent = clockText;
        $('hudClockBadge').setAttribute('aria-label', clockText + '，查看剩余行动时间');
        $('hudModifierBadge').textContent = modText;
        $('hudModifierBadge').setAttribute('aria-label', modText + '，查看今夜天气');
        $('viewModeLabel').textContent = state.viewMode === 'cinematic' ? '实景' : '平面图';
        $('toneLabel').textContent = state.intenseTone ? '浓郁' : '克制';
        $('immersiveLabel').textContent = state.immersive ? '关' : '开';
        $('menuSummary').textContent = (saveFailed ? '未保存 · ' : '') + dayLabel() + ' · 风声 ' + (state.rumor || 0) + ' · 证物 ' + state.discoveredClues.length + '/' + Object.keys(ROOM_CLUES).length + ' · 委托 ' + (state.questsDone || 0);
        $('btnMaxRelations').disabled = busy();
        $('maxRelationsHint').textContent = busy() ? '请先结束当前互动' : '已登场 ' + state.characters.length + ' 人：信任、依赖 100 · 警觉 0；不代替本人同意';
        $('calmLabel').textContent = state.calmMode ? '关' : '开';
        $('momentsLabel').textContent = state.momentsOff ? '关' : '开';
        $('soundLabel').textContent = state.soundEnabled ? '开' : '关';
        $('btnTogglePausePatrol').textContent = state.patrolPaused ? '恢复走动' : '暂停走动';
      }
      // 面对面叙事：以当前房间实景和现有肖像呈现人物身份，
      // 淡出只保留会动的环境；结算恢复大幅肖像与缓慢运镜，不叠加具体身体动作。
      function renderInteractionCast(room, n, s, o) {
        const cast = document.getElementById('interactionCast');
        const stage = document.getElementById('cinematicStageBox');
        const ids = o || n?.scare ? [] : n ? [n.targetId] : s ? [s.a, s.b] : [];
        const people = [...new Set(ids)].filter(id => Object.hasOwn(ASSETS.chars, id) && getChar(id));
        const blocked = n && (n.forced || n.crossed || n.stopped) || s && (s.crossed || s.stopped) || people.some(id => getChar(id).restrained);
        const privateFrame = n?.step === 2 || s?.stage === 'during';
        const closingFrame = n?.step === 3 || s?.stage === 'after';
        const mode = !people.length || blocked ? '' : privateFrame ? 'fade' : closingFrame ? 'outro' : 'dialogue';
        stage.classList.toggle('portrait-scene', !!mode);
        stage.classList.toggle('portrait-fade', mode === 'fade');
        stage.classList.toggle('portrait-outro', mode === 'outro');
        cast.classList.toggle('hidden', !mode);
        if (!mode) {
          if (cast.dataset.key) { cast.dataset.key = ''; cast.dataset.shot = ''; cast.replaceChildren(); }
          return false;
        }
        const key = [room.id, state.phase, mode, ...people].join(':');
        // 心率、数值更新时不重建肖像；只在换场、换人或分镜变化时淡入。
        if (cast.dataset.key !== key) {
          cast.dataset.key = key;
          cast.dataset.shot = mode;
          cast.replaceChildren();
          const title = cast.appendChild(document.createElement('div'));
          title.className = 'interaction-kicker';
          title.textContent = room.name + ' · ' + (mode === 'fade' ? '流动光影' : mode === 'outro' ? '余韵' : '面对面');
          if (mode !== 'dialogue') {
            const atmosphere = cast.appendChild(document.createElement('div'));
            atmosphere.className = 'interaction-atmosphere';
            atmosphere.appendChild(document.createElement('i'));
            atmosphere.appendChild(document.createElement('i'));
          }
          if (mode === 'fade') return true;
          const photos = cast.appendChild(document.createElement('div'));
          photos.className = 'interaction-photos' + (people.length > 1 ? ' interaction-duo' : '');
          for (const id of people) {
            const frame = photos.appendChild(document.createElement('div'));
            frame.className = 'interaction-person';
            const img = frame.appendChild(document.createElement('img'));
            img.src = ASSETS.chars[id];
            img.alt = '';
            img.decoding = 'async';
          }
        }
        return true;
      }

      function renderCaption(r, talking) {
        const $ = id => document.getElementById(id);
        const s = state.share, o = state.orders, n = state.negotiation;
        const exp = computeExposure(r.id);
        if (s) {
          $('sceneZoneName').textContent = getChar(s.a).name + '与' + getChar(s.b).name;
          $('sceneAtmosphereText').textContent = SHARE_MODES[s.mode] + '，在' + r.name;
          $('sceneExposurePct').textContent = '暴露 ' + exp + '%';
        } else if (o) {
          const c = getChar(o.id);
          $('sceneZoneName').textContent = c.name;
          $('sceneAtmosphereText').textContent = c.restrained ? '行动受限，仍可随时说不' : '她随时可以说不';
          $('sceneExposurePct').textContent = '指令 · 暴露 ' + exp + '%';
        } else if (n) {
          const bpm = Math.min(126, Math.round(68 + n.tension * 0.42 + n.step * 5 + (getChar(n.targetId).alert > 65 ? 8 : 0)));
          $('sceneZoneName').textContent = getChar(n.targetId).name;
          $('sceneAtmosphereText').textContent = n.expr;
          $('sceneExposurePct').textContent = STEP_NAMES[n.step] + ' · 心率 ' + bpm;
        } else {
          $('sceneZoneName').innerHTML = r.name + '<span class="priv-tag ' + r.privacy + '">' + (r.isPersonal ? (r.owner === 'player' ? '你的房间' : ownerName(r) + '的房间') : PRIVACY_LABEL[r.privacy]) + '</span>';
          const hereChars = state.characters.filter(c => c.zone === r.id);
          let banter = '';
          if (hereChars.length >= 2) {
            for (let i = 0; i < hereChars.length && !banter; i++) {
              for (let j = i + 1; j < hereChars.length; j++) {
                if (pairScore(hereChars[i].id, hereChars[j].id) >= 6) {
                  banter = hereChars[i].name + '与' + hereChars[j].name + '正聊得投机。';
                  break;
                }
              }
            }
          }
          $('sceneAtmosphereText').textContent = state.phase === 'day' && r.atmoDay ? r.atmoDay : r.atmo;
          $('sceneBanter').textContent = banter; $('sceneBanter').classList.toggle('hidden', !banter);
          $('sceneExposurePct').textContent = (state.lockedRooms[r.id] ? '已反锁 · ' : '') + '暴露 ' + exp + '%';
        }
        $('sceneExposurePct').className = !talking && exp >= 65 ? 'rose' : '';
      }
      function renderHotspots(r, talking) {
        const $ = id => document.getElementById(id);
        const hsLayer = $('hotspotLayer');
        const key = JSON.stringify([r.id, talking, state.perks.hiddenDoorUnlocked, state.hiddenCache?.[r.id],
          dutyRoomFound(), state.dutyRoom, state.exploredRooms, state.discoveredClues]);
        if (hsLayer.dataset.layout === key) return;
        hsLayer.dataset.layout = key;
        hsLayer.innerHTML = '';
        if (!talking) (ROOM_HOTSPOTS[r.id] || []).filter(hs => !hs.req || (hs.req === 'hiddenDoor' && state.perks && state.perks.hiddenDoorUnlocked) || (hs.req === 'hasHidden' && state.hiddenCache && state.hiddenCache[r.id] > 0) || (hs.req === 'dutyRoom' && dutyRoomFound())).forEach(hs => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.style.left = hs.x; btn.style.top = hs.y;
          const isDone = (hs.action === 'search' && ROOM_CLUES[r.id] && state.discoveredClues.includes(ROOM_CLUES[r.id].id)) ||
            (hs.action === 'explore_private' && (state.exploredRooms || []).includes(r.id)) || (hs.action === 'duty_room' && state.dutyRoom === 'open');
          btn.className = 'spot' + (isDone ? ' done' : '');
          btn.textContent = hs.label;
          btn.addEventListener('click', () => {
            if (hs.action === 'search') searchCurrentRoom();
            else if (hs.action === 'blackout') triggerManualBlackout();
            else if (hs.action !== 'inspect') handleHotspotSpecial(hs.action);
            else { playTone('ok'); showToast(hs.msg, 'info'); addLog('【观察 · ' + r.name + '】' + hs.msg, 'info'); saveState(); renderUI(); }
          });
          hsLayer.appendChild(btn);
        });
      }
      function renderRoomPills(r) {
        const $ = id => document.getElementById(id);
        const pillsEl = $('quickRoomPills');
        const key = JSON.stringify([r.id, state.characters.map(c => [c.id, c.zone]), state.hiddenCache]);
        if (pillsEl.dataset.layout === key) return;
        pillsEl.dataset.layout = key;
        pillsEl.innerHTML = '';
        PUBLIC_ROOM_IDS.forEach(zid => {
          const cnt = state.characters.filter(c => c.zone === zid).length;
          const b = document.createElement('button');
          b.type = 'button'; b.className = zid === r.id ? 'on' : '';
          b.innerHTML = ROOMS[zid].name + (cnt ? '<sup>' + cnt + '</sup>' : '');
          b.addEventListener('click', () => movePlayerTo(zid));
          pillsEl.appendChild(b);
        });

        const privEl = $('privateRoomPills');
        privEl.innerHTML = '';
        ['room_player', ...state.characters.map(c => 'room_' + c.id).filter(zid => ROOMS[zid])].forEach(zid => {
          const rm = ROOMS[zid];
          const cnt = state.characters.filter(c => c.zone === zid).length;
          const hid = (state.hiddenCache && state.hiddenCache[zid]) || 0;
          const b = document.createElement('button');
          b.type = 'button'; b.className = zid === r.id ? 'on' : '';
          const mine = rm.owner === 'player', home = state.characters.some(c => c.id === rm.owner && c.zone === zid);
          b.innerHTML = rm.name + '<small class="' + (cnt ? 'in' : '') + '">' + (mine ? '可以小憩' : ownerName(rm) + '的房间') + (home ? ' · 她在' : cnt ? ' · ' + cnt + ' 人' : '') + (hid ? ' · 藏' + hid : '') + '</small>';
          b.addEventListener('click', () => { homeFold = null; movePlayerTo(zid); });
          privEl.appendChild(b);
        });
      }
      function renderHeldItems() {
        const $ = id => document.getElementById(id);
        const items = state.items || {}, perks = state.perks || {};
        const held = HELD_ITEMS.filter(([k]) => items[k] > 0).map(([k, name]) => name + ' ' + items[k]);
        const totalHid = state.records.filter(x => x.type === 'leverage' && !x.resolved && x.hiddenIn).length;
        if (totalHid > 0) held.push('已藏隐私 ' + totalHid);
        PERK_NOTES.forEach(([k, note]) => { if (perks[k]) held.push(typeof note === 'function' ? note() : note); });
        $('activeItemsBar').classList.toggle('hidden', !held.length);
        $('activeItemsBar').innerHTML = held.join(' · ');
      }
      function renderPresentChars(r, talking) {
        const $ = id => document.getElementById(id);
        const pList = $('presentCharsList');
        const present = state.characters.filter(c => c.zone === r.id);
        pList.innerHTML = present.length ? '' : '<p class="empty">这里没有别人。可以查看画面中的物件，或在私信里约人过来。</p>';
        present.forEach(c => {
          const b = document.createElement('button');
          b.type = 'button'; b.className = 'item'; b.dataset.openChar = c.id; b.disabled = talking;
          const tags = [c.evolvedTrait || c.trait];
          if (c.restrained) tags.push('受限'); else if (c.following) tags.push('随行');
          if (c.standing) tags.push(dueCheck(c) ? '等你检查' : STANDING[c.standing].title);
          if (c.craving) tags.push('在等你');
          if (liveEnvy() && state.envy.id === c.id) tags.push('在吃醋');
          if (dreamReady(c)) tags.push('好像记得你'); else if (soreReady(c)) tags.push('在怕你');
          if (storyReady(c) || letterReady(c)) tags.push('有话想说');
          if (state.dmThreads[c.id] && state.dmThreads[c.id].unread > 0) tags.push('新私信');
          if (openDebts(c.id).length) tags.push('欠她 ' + openDebts(c.id).length + ' 笔');
          b.innerHTML = '<img class="face' + (c.restrained ? ' held' : '') + '" src="' + ASSETS.chars[c.id] + '" alt="" /><div><h3>' + c.name + '<small>' + tags.join(' · ') + '</small></h3>' + statsHtml(c) + '</div>';
          b.addEventListener('click', () => openActionSheet(c.id));
          pList.appendChild(b);
        });
      }

      function renderUI() {
        const focusPath = captureFocusPath();
        const r = ROOMS[state.player.zone];
        const n = state.negotiation;
        const $ = id => document.getElementById(id);
        if (renderedGame !== state) {
          renderedGame = state;
          renderedTab = null;
          tabOffsets.clear();
          logSearch.value = '';
          logsList.scrollTop = 0;
          dmDivertOpen = false;
        }
        if (renderedTab) tabOffsets.set(renderedTab, window.scrollY);
        const isDayPhase = state.phase === 'day';
        $('appShell').classList.toggle('is-day', isDayPhase);
        document.body.classList.toggle('is-day', isDayPhase);
        renderHud();
        renderExtras();
        if (!busy() && state.activeTab === 'scene') renderQuest();

        // 谈话时只留人物、台词与选项
        const s = state.share, o = state.orders, talking = !!(n || s || o);
        $('appShell').classList.toggle('talking', talking && state.activeTab === 'scene');
        if (talking && !wasTalking) { state.activeTab = 'scene'; $('appShell').classList.add('talking'); tabOffsets.set('scene', 0); window.scrollTo(0, 0); }
        wasTalking = talking;
        const showMap = state.viewMode === 'map' && !talking;
        const wasMapHidden = $('canvasStageBox').classList.contains('hidden');
        $('cinematicStageBox').classList.toggle('hidden', showMap);
        $('canvasStageBox').classList.toggle('hidden', !showMap);
        if (showMap && wasMapHidden) setTimeout(resizeCanvas, 20);
        const bgKey = r.bgScene || r.id;
        $('cinematicStageBox').classList.toggle('talk', !!(n || o));
        $('cinematicStageBox').classList.toggle('day-src', !talking && ['garden', 'pool', 'kitchen', 'balcony'].includes(bgKey));
        $('cinematicStageBox').classList.toggle('dark', !talking && state.modifierId === 'blackout');
        $('cinematicStageBox').dataset.fx = ROOM_FX[r.id] || '';
        const moodChar = n ? getChar(n.targetId) : null;
        $('cinematicStageBox').dataset.mood = moodChar ? (moodChar.alert >= 65 ? 'tense' : moodChar.trust >= 70 ? 'warm' : '') : '';
        const realistic = renderInteractionCast(r, n, s, o);
        const src = realistic ? ASSETS.scenes[bgKey] || ASSETS.scenes.living : n || o ? ASSETS.chars[n ? n.targetId : o.id] : ASSETS.scenes[bgKey];
        if ($('sceneBgImg').getAttribute('src') !== src) $('sceneBgImg').src = src;

        renderCaption(r, talking);
        if (state.activeTab === 'scene') {
          renderHotspots(r, talking);
          if (!talking) renderRoomPills(r);
        }

        const lockBtn = $('btnToggleDoorLock');
        lockBtn.classList.toggle('hidden', !r.lockable);
        lockBtn.textContent = state.lockedRooms[r.id] ? '解除反锁' : '反锁房门';
        $('btnAdvancePhase').textContent = state.phase === 'night' ? '结束今晚' : '等到入夜';

        renderHeldItems();

        $('negotiationPanel').classList.toggle('hidden', !talking);
        if (talking) renderRoomGuests($('talkGuests'));
        if (n) renderNegotiation();
        else if (talking) { if (s) renderShare(); else renderOrders(); $('btnNegQuickLock').classList.toggle('hidden', !(r.lockable && !state.lockedRooms[r.id])); }

        if (!(state.negotiation && state.negotiation.scare)) $('appShell').classList.remove('tense');
        if (!busy()) setHero('');
        renderGuide();
        renderTalkTip();
        renderInvite();
        renderChance();
        if (!talking && state.activeTab === 'scene') renderPresentChars(r, talking);

        $('loopBox').classList.toggle('hidden', !state.dawnEnded); if (state.dawnEnded) $('loopNote').textContent = loopHint();
        // 关系与档案只在可见时重建：其余时候只更新标签上的提示，省下手机上的重绘
        if (state.activeTab === 'network') renderNetworkTab();
        renderCases();
        if (state.activeTab === 'archive') renderArchiveTab();

        rememberReadingPosition();
        [['tabScene', 'scene'], ['tabMessages', 'messages'], ['tabNetwork', 'network'], ['tabArchive', 'archive']].forEach(([id, k]) => $(id).classList.toggle('hidden', state.activeTab !== k));
        renderDmTab();
        if (renderedTab !== state.activeTab) {
          renderedTab = state.activeTab;
          window.scrollTo(0, tabOffsets.get(renderedTab) || 0);
        }
        document.querySelectorAll('.nav-tab-btn').forEach(b => b.classList.toggle('on', b.dataset.tab === state.activeTab));
        document.querySelectorAll('.lev-filter-btn').forEach(b => b.classList.toggle('on', b.dataset.levFilter === (state.levFilter || 'all')));
        restoreFocusPath(focusPath);
      }

      document.addEventListener('DOMContentLoaded', () => {
        canvas = document.getElementById('mansionCanvas');
        ctx = canvas.getContext('2d');
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
        canvas.addEventListener('click', e => {
          const rect = canvas.getBoundingClientRect();
          const nx = (e.clientX - rect.left) / rect.width;
          const ny = (e.clientY - rect.top) / rect.height;
          const hit = Object.values(ROOMS).find(r => nx >= r.x && nx <= r.x + r.w && ny >= r.y && ny <= r.y + r.h);
          if (hit) movePlayerTo(hit.id);
        });
        if (animId) cancelAnimationFrame(animId);
        animId = requestAnimationFrame(drawCanvas);
        renderUI();
        document.getElementById('loading').remove();
      });

      document.getElementById('hudClockBadge').addEventListener('click', () => {
        const left = Math.max(0, PHASE_LIMIT - state.minutes);
        showToast(dayLabel() + '剩余行动时间：' + left + ' 分钟（至 ' + formatClock(PHASE_LIMIT) + '）', left <= 45 ? 'warn' : 'info');
      });
      const modBadge = document.getElementById('hudModifierBadge');
      modBadge.style.cursor = 'pointer';
      modBadge.addEventListener('click', () => {
        const m = getMod();
        showToast(m.label + '：' + m.desc, 'info');
      });
      document.getElementById('btnToggleViewMode').addEventListener('click', () => { state.viewMode = state.viewMode === 'cinematic' ? 'map' : 'cinematic'; saveState(); renderUI(); });
      document.getElementById('btnToggleTone').addEventListener('click', () => { state.intenseTone = !state.intenseTone; showToast(state.intenseTone ? '已切换为「浓郁」氛围模式' : '已切换为「克制」氛围模式', 'info'); saveState(); renderUI(); });
      document.getElementById('btnToggleImmersive').addEventListener('click', () => { state.immersive = !state.immersive; showToast(state.immersive ? '已隐藏事件选项的具体数值' : '已显示事件选项的具体数值', 'info'); saveState(); renderUI(); });
      document.getElementById('btnQuestCheck').onclick = () => {
        const q = state.quest;
        if (!q || q.done || busy()) return;
        const zone = questZone(q);
        if (zone !== state.player.zone) return movePlayerTo(zone);
        if (q.kind === 'lock') return toggleDoorLock();
        if (q.kind === 'clue') return searchCurrentRoom();
        if (q.kind === 'coffee' && !state.items.coffee) return handleHotspotSpecial('brew_coffee');
        if (q.kind !== 'visit' && q.kind !== 'coffee') return;
        const c = getChar(q.charId);
        if (c.restrained) return showToast('她现在行动受限，请先解除限制', 'warn');
        const cost = q.kind === 'visit' ? 10 : 5;
        if (state.minutes + cost > PHASE_LIMIT) return showToast('本时段剩余时间不足', 'warn');
        if (!advanceMinutes(cost)) return;
        if (q.kind === 'coffee') state.items.coffee--;
        checkQuest(q.kind, c.id);
        playTone('ok'); saveState(); renderUI();
      };
      document.getElementById('networkSvg').addEventListener('click', e => {
        const g = e.target.closest('[data-dm-jump]');
        if (!g) return;
        openDm(g.dataset.dmJump);
      });
      document.getElementById('networkSvg').addEventListener('keydown', e => {
        const g = e.target.closest('[data-dm-jump]');
        if (!g || (e.key !== 'Enter' && e.key !== ' ')) return;
        e.preventDefault();
        openDm(g.dataset.dmJump);
      });
      document.querySelectorAll('.lev-filter-btn').forEach(b => b.addEventListener('click', () => { state.levFilter = b.dataset.levFilter; saveState(); renderUI(); }));
      document.getElementById('btnGuideSkip').addEventListener('click', () => { if (guideTip) markTip(guideTip.id); else state.guideStep = GUIDE.length; saveState(); renderUI(); });
      document.getElementById('btnMomentClose').addEventListener('click', () => document.getElementById('moment').classList.add('hidden'));
      document.getElementById('btnToggleCalm').addEventListener('click', () => { state.calmMode = !state.calmMode; saveState(); renderUI(); });
      document.getElementById('inviteBar').addEventListener('click', () => { const v = liveInvite(); if (v) { if (state.player.zone === v.zone) meetInvite(); else movePlayerTo(v.zone); return; } const e = liveEnvy(); if (!e) return; const z = getChar(e.id).zone; if (state.player.zone !== z) movePlayerTo(z); if (state.player.zone === z) meetEnvy(); });
      document.getElementById('btnToggleMoments').addEventListener('click', () => { state.momentsOff = !state.momentsOff; if (state.momentsOff) state.skipRead = false; saveState(); renderUI(); });
      document.getElementById('btnReportBack').addEventListener('click', () => { pendingNextPhase = null; closeSheet('nightReportModal'); });
      document.getElementById('btnBackToScene').addEventListener('click', () => { state.viewMode = 'cinematic'; saveState(); renderUI(); });
      document.querySelectorAll('#sheetAction, #sheetSave').forEach(v => v.addEventListener('click', e => { if (e.target === v) closeSheet(v.id); }));
      document.getElementById('btnDmSummon').addEventListener('click', summonViaDm);
      document.getElementById('btnViewEnding').addEventListener('click', openEndingModal);
      document.getElementById('btnCloseEnding').addEventListener('click', () => document.getElementById('endingModal').classList.add('hidden'));
      document.getElementById('btnTogglePausePatrol').addEventListener('click', () => { state.patrolPaused = !state.patrolPaused; saveState(); renderUI(); });
      document.getElementById('btnNegQuickLock').addEventListener('click', () => {
        const z = state.player.zone;
        if (!ROOMS[z].lockable || state.lockedRooms[z]) return;
        state.lockedRooms[z] = true;
        addLog('【临场反应】你在互动间隙顺手反锁了' + ROOMS[z].name + '房门，阻断了走廊巡逻。', 'info');
        playTone('ok'); showToast('已顺手反锁' + ROOMS[z].name + '房门', 'info');
        saveState(); renderUI();
      });
      function toggleDoorLock() {
        const z = state.player.zone;
        if (!ROOMS[z].lockable) return;
        if (!advanceMinutes(5)) return;
        state.lockedRooms[z] = !state.lockedRooms[z];
        addLog(ROOMS[z].name + (state.lockedRooms[z] ? '已反锁，可阻挡常规巡逻推门。' : '已解除反锁。'), 'info');
        if (state.lockedRooms[z]) checkQuest('lock');
        playTone('ok'); saveState(); renderUI();
      }
      document.getElementById('btnToggleDoorLock').addEventListener('click', toggleDoorLock);
      document.getElementById('btnFoldRooms').addEventListener('click', () => toggleFold('rooms'));
      document.getElementById('btnFoldQuest').addEventListener('click', () => toggleFold('quest'));
      document.getElementById('btnListenStep').addEventListener('click', () => {
        if (!advanceMinutes(5)) return;
        const exact = state.exactLocPhase === phaseIndex() || state.characters.some(c => c.standing === 'report');
        if (exact) {
          const nearby = state.characters.filter(c => c.zone !== state.player.zone).map(c => c.name + '(' + ROOMS[c.zone].name + ')');
          showToast('听声辨位：' + (nearby.length ? nearby.join(' · ') : '所有人都在当前房间'), 'info');
        } else {
          const counts = {};
          state.characters.filter(c => c.zone !== state.player.zone).forEach(c => { counts[c.zone] = (counts[c.zone] || 0) + 1; });
          const hints = Object.keys(counts).map(z => ROOMS[z].name + '有动静(' + counts[z] + ')');
          showToast('隐约听见：' + (hints.length ? hints.join(' · ') : '楼内很安静') + '（书房雨窗可看清具体是谁）', 'info');
        }
        state.characters.forEach(c => spawnRipple(c.nx, c.ny, CHAR_COLORS[c.id]));
        playTone('ok'); saveState(); renderUI();
      });
      document.getElementById('btnAdvancePhase').addEventListener('click', openNightReport);
      document.getElementById('btnMomentAdvance').addEventListener('click', () => {
        if (state.minutes < PHASE_LIMIT || busy() || openingOn || !isOpen('moment')) return;
        stopFuse();
        closeSheet('moment');
        openNightReport();
      });
      document.getElementById('btnToggleSound').addEventListener('click', () => { state.soundEnabled = !state.soundEnabled; updateRainAcoustics(); saveState(); renderUI(); });
      document.getElementById('btnOpenSave').addEventListener('click', () => openSheet('sheetSave'));
      document.getElementById('btnDisguise').addEventListener('click', () => {
        document.getElementById('disguiseOverlay').classList.remove('hidden');
        document.getElementById('toastContainer').innerHTML = ''; document.title = '备忘录'; updateRainAcoustics();
      });
      document.getElementById('btnExitDisguise').addEventListener('click', () => {
        document.getElementById('disguiseOverlay').classList.add('hidden'); document.title = PAGE_TITLE; updateRainAcoustics();
      });
      document.addEventListener('visibilitychange', updateRainAcoustics);
      document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('portrait').open) goBack(); });
      // 部分手机端网页查看器和受限浏览器不允许修改历史，不能因此影响进入游戏
      function armBackTrap() { try { history.pushState({ in: 1 }, ''); } catch (e) {} }
      armBackTrap();
      window.addEventListener('popstate', () => { if (goBack()) armBackTrap(); else { try { history.back(); } catch (e) {} } });
      document.querySelectorAll('[data-close-sheet]').forEach(b => b.addEventListener('click', () => closeSheet(b.dataset.closeSheet)));
      document.querySelectorAll('.nav-tab-btn').forEach(b => b.addEventListener('click', () => {
        state.activeTab = b.dataset.tab;
        if (state.activeTab === 'messages') {
          openDm(state.activeDmId);
          return;
        }
        saveState(); renderUI();
      }));
      document.querySelectorAll('.log-filter-btn').forEach(b => b.addEventListener('click', () => { state.logFilter = b.dataset.logFilter; logsList.scrollTop = 0; saveState(); renderLogs(); }));

      document.getElementById('btnSaveNow').addEventListener('click', () => {
        saveState();
        renderUI();
        showToast(document.getElementById('saveStatus').textContent, saveFailed ? 'warn' : 'info');
      });

      // 菜单测试辅助：只改当前已登场角色三项数值，不改变其他关系状态或互动确认。
      document.getElementById('btnMaxRelations').addEventListener('click', () => {
        if (busy()) { showToast('请先结束当前互动', 'warn'); return; }
        checkpoint('一键满额之前');
        const count = state.characters.length;
        state.characters.forEach(c => { c.trust = 100; c.dependency = 100; c.alert = 0; });
        const saved = saveState();
        renderUI();
        renderHistory();
        renderSaveSlots();
        showToast('已调整 ' + count + ' 人的关系数值' + (saved ? ' · 已保存' : ' · ' + document.getElementById('saveStatus').textContent), saved ? 'info' : 'warn');
      });

      function saveCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(state)))); }
      document.getElementById('btnShowCode').addEventListener('click', () => {
        const input = document.getElementById('saveCodeInput');
        input.value = saveCode();
        input.select();
      });
      document.getElementById('btnExportSave').addEventListener('click', () => {
        const link = document.createElement('a');
        const stamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        link.download = 'night-date-' + stamp + '.txt';
        link.href = URL.createObjectURL(new Blob([saveCode()], { type: 'text/plain' }));
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(link.href), 60000);
        showToast('已请求下载，请检查下载列表。若未下载，可展开「使用存档码」。', 'info');
      });

      // 导入与重新开始都会先留一份旧进度，可以换回来
      const BACKUP_KEY = STORAGE_KEY + '_prev';
      function readBackup() { return readProgress(BACKUP_KEY); }
      function showBackup() { document.getElementById('btnRestoreSave').classList.toggle('hidden', !readBackup()); }
      function keepBackup() {
        const mode = writeProgress(BACKUP_KEY, JSON.stringify(state));
        showBackup();
        if (mode === 'session') showToast('上一份进度仅保留在当前标签页，请及时导出。', 'warn');
        if (mode === 'failed') showToast('无法备份当前进度，请先导出存档。', 'warn');
        return mode !== 'failed';
      }

      function replaceProgress(next, message, restoreRaw = null) {
        if (!keepBackup() && !window.confirm('当前进度无法备份。继续将替换当前进度，确定继续吗？')) return false;
        state = next;
        const saved = saveState();
        // 换回旧档时，若本机写入失败，保留原来的持久备份。
        if (!saved && restoreRaw) writeProgress(BACKUP_KEY, restoreRaw);
        renderUI();
        closeSheet('sheetSave');
        showToast(saved ? message + dayLabel() + '的进度' : document.getElementById('saveStatus').textContent, saved ? 'info' : 'warn');
        return saved;
      }
      document.getElementById('btnRestoreSave').addEventListener('click', () => {
        try {
          const raw = readBackup();
          const old = normalizeState(JSON.parse(raw));
          if (!validSave(old)) throw new Error('bad');
          replaceProgress(old, '已换回', raw);
        } catch (e) { showToast('旧进度无法读取', 'danger'); }
      });
      showBackup();

      // 读档失败时原存档另存在 _bad 里。旧版本曾把正常存档误判为坏档，这里检查它现在能不能读回
      const BAD_KEY = STORAGE_KEY + '_bad';
      function rescuable() {
        try {
          const raw = localStorage.getItem(BAD_KEY);
          if (!raw) return null;
          const p = JSON.parse(raw);
          if (!(p && p.player && Array.isArray(p.characters) && p.dmThreads)) return null;
          const next = normalizeState(p);
          return validShape(next) ? next : null;
        } catch (e) { return null; }
      }
      function showRescue() {
        const found = rescuable();
        document.getElementById('btnRescueSave').classList.toggle('hidden', !found);
        if (found) document.getElementById('rescueLabel').textContent = '第' + found.night + (found.phase === 'day' ? '天' : '晚');
        return found;
      }
      document.getElementById('btnRescueSave').addEventListener('click', () => {
        const found = rescuable();
        if (!found) { showRescue(); showToast('那份进度已经读不回来了', 'danger'); return; }
        if (!replaceProgress(found, '已找回')) return;
        try { localStorage.removeItem(BAD_KEY); } catch (e) {}
        showRescue();
      });
      if (showRescue()) setTimeout(() => showToast('之前的进度可以找回：打开菜单，点「找回之前的进度」', 'warn'), 1200);

      function importSave(raw) {
        if (!raw) { showToast('请先粘贴存档码', 'warn'); return; }
        try {
          const dec = JSON.parse(decodeURIComponent(escape(atob(raw))));
          if (!dec || !dec.player || !Array.isArray(dec.characters) || !dec.dmThreads) throw new Error('bad');
          const next = normalizeState(dec);
          if (!validSave(next)) throw new Error('bad');
          replaceProgress(next, '已导入');
        } catch (e) { showToast('存档码无效', 'danger'); }
      }
      document.getElementById('btnImportSave').addEventListener('click', () => {
        importSave(document.getElementById('saveCodeInput').value.trim());
      });
      const saveFile = document.getElementById('saveFile');
      document.getElementById('btnImportFile').addEventListener('click', () => saveFile.click());
      saveFile.addEventListener('change', async () => {
        const file = saveFile.files[0];
        if (!file) return;
        saveFile.value = '';
        try { importSave((await file.text()).trim()); }
        catch (e) { showToast('文件读取失败，请选择导出的存档文件', 'danger'); }
      });

      document.getElementById('chanceBar').addEventListener('click', openChance);
      // 左右滑动切换底部页面：只在页面内容区、没有弹层、没有横向滚动时生效
      (function bindSwipeTabs() {
        const order = ['scene', 'messages', 'network', 'archive'];
        let sx = 0, sy = 0, st = 0, ok = false;
        const main = document.querySelector('main');
        main.addEventListener('touchstart', e => {
          const t = e.touches[0];
          sx = t.clientX; sy = t.clientY; st = Date.now();
          ok = e.touches.length === 1 && !anyLayer() && !busy() && !e.target.closest('textarea, input, #networkSvg, #dmThreadMessages, .spot, svg');
        }, { passive: true });
        main.addEventListener('touchend', e => {
          if (!ok) return;
          const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
          if (Date.now() - st > 600 || Math.abs(dx) < 80 || Math.abs(dy) > 45 || Math.abs(dx) < Math.abs(dy) * 2) return;
          const i = order.indexOf(state.activeTab), next = order[i + (dx < 0 ? 1 : -1)];
          if (!next) return;
          state.activeTab = next; markTip('swipe');
          if (next === 'messages') { openDm(state.activeDmId); return; }
          saveState(); renderUI();
        }, { passive: true });
      })();
      initDialogA11y();
      bindHoldButton(document.getElementById('btnLoopEnd'), startLoop);
      bindHoldButton(document.getElementById('btnLoop'), startLoop);
      bindHoldButton(document.getElementById('btnResetGame'), () => {
        if (!keepBackup()) return;
        const next = normalizeState(createInitialState());
        next.difficulty = document.getElementById('difficulty').value;
        next.powerMode = state.powerMode;
        next.skipRead = state.skipRead;
        state = next; saveState(); renderUI(); closeSheet('sheetSave'); showToast('已重置到第 1 晚 21:00', 'info'); startOpening();
      });
      // ===== 三个手动存档位 =====
      // 每个位置存一份完整进度和存的时间。读档前先把当前进度留底，可以用「换回上一份进度」回来。
      // 覆盖已有的存档位要在 3 秒内再点一次，避免误点。
      const SLOT_COUNT = 3;
      const slotKey = i => STORAGE_KEY + '_slot' + i;
      let slotArmed = null, slotArmTimer = 0;

      function readSlot(i) {
        try {
          const raw = localStorage.getItem(slotKey(i));
          if (!raw) return null;
          const box = JSON.parse(raw);
          const p = box && box.state;
          if (!(p && p.player && Array.isArray(p.characters) && p.dmThreads)) return { broken: true };
          const next = normalizeState(p);
          return validShape(next) ? { name: typeof box.name === 'string' ? box.name.slice(0, 20) : '', at: Number(box.at) || 0, state: next } : { broken: true };
        } catch (e) { return { broken: true }; }
      }
      function slotLabel(p) {
        const total = ((PHASE_START[p.phase] || PHASE_START.night) + (Number(p.minutes) || 0)) % (24 * 60);
        const clock = String(Math.floor(total / 60)).padStart(2, '0') + ':' + String(total % 60).padStart(2, '0');
        return '第' + p.night + (p.phase === 'day' ? '天' : '晚') + ' ' + clock + (p.loop ? ' · 第' + p.loop.n + '周目' : '');
      }
      function slotTime(at) {
        if (!at) return '';
        const d = new Date(at), pad = v => String(v).padStart(2, '0');
        return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
      }
      function renderSaveSlots() {
        const box = document.getElementById('saveSlots');
        if (!box) return;
        box.innerHTML = '';
        for (let i = 1; i <= SLOT_COUNT; i++) {
          const slot = readSlot(i);
          const row = box.appendChild(document.createElement('div'));
          row.className = 'opt slot';
          const info = row.appendChild(document.createElement('span'));
          info.textContent = '存档 ' + i + (slot?.name ? ' · ' + slot.name : '');
          const sub = info.appendChild(document.createElement('small'));
          sub.textContent = !slot ? '空' : slot.broken ? '这份存档读不出来了' : saveSummary(slot.state) + ' · 存于 ' + slotTime(slot.at);
          const btns = row.appendChild(document.createElement('div'));
          btns.className = 'pair';
          const save = btns.appendChild(document.createElement('button'));
          save.type = 'button'; save.dataset.slotSave = i;
          save.textContent = slotArmed === i ? '再点覆盖' : '存到这里';
          save.setAttribute('aria-label', '把当前进度存到存档 ' + i);
          save.addEventListener('click', () => saveToSlot(i));
          const load = btns.appendChild(document.createElement('button'));
          load.type = 'button'; load.dataset.slotLoad = i; load.textContent = '读取';
          load.disabled = !slot || !!slot.broken;
          load.setAttribute('aria-label', '读取存档 ' + i);
          load.addEventListener('click', () => loadFromSlot(i));
        }
      }
      function saveToSlot(i) {
        const old = readSlot(i);
        if (old && !old.broken && slotArmed !== i) {
          slotArmed = i; clearTimeout(slotArmTimer);
          slotArmTimer = setTimeout(() => { slotArmed = null; renderSaveSlots(); }, 3000);
          renderSaveSlots();
          return;
        }
        slotArmed = null; clearTimeout(slotArmTimer);
        try {
          const input = document.getElementById('slotName');
          const name = input.value.trim() || old?.name || '';
          localStorage.setItem(slotKey(i), JSON.stringify({ name, at: Date.now(), state }));
          input.value = '';
          showToast('已存到存档 ' + i + '：' + slotLabel(state), 'info');
        } catch (e) {
          showToast('存档 ' + i + ' 写入失败：浏览器存储不可用或已满', 'danger');
        }
        renderSaveSlots();
      }
      function loadFromSlot(i) {
        const slot = readSlot(i);
        if (!slot || slot.broken) { showToast('存档 ' + i + ' 读不出来', 'danger'); renderSaveSlots(); return; }
        replaceProgress(slot.state, '已读取存档 ' + i + ' · ');
      }
      document.getElementById('btnOpenSave').addEventListener('click', renderSaveSlots);
      // ===== 文字大小 =====
      // 四档，存在单独的键里：重新开始、读档、换存档位都不会改掉它。样式里所有字号都乘以 --fs。
      const TEXT_SIZE_KEY = 'night_date_text_size_v1';
      const TEXT_SIZES = [['s', '小'], ['m', '标准'], ['l', '大'], ['xl', '特大']];
      function readTextSize() {
        try { const v = localStorage.getItem(TEXT_SIZE_KEY); return TEXT_SIZES.some(([k]) => k === v) ? v : 'm'; } catch (e) { return 'm'; }
      }
      function applyTextSize(size) {
        const root = document.documentElement;
        TEXT_SIZES.forEach(([k]) => root.classList.toggle('fs-' + k, k === size && k !== 'm'));
        const label = TEXT_SIZES.find(([k]) => k === size)[1];
        document.getElementById('textSizeLabel').textContent = label;
        document.getElementById('btnTextSize').setAttribute('aria-label', '文字大小：' + label + '，点一下换一档');
      }
      document.getElementById('btnTextSize').addEventListener('click', () => {
        const i = TEXT_SIZES.findIndex(([k]) => k === readTextSize());
        const next = TEXT_SIZES[(i + 1) % TEXT_SIZES.length][0];
        try { localStorage.setItem(TEXT_SIZE_KEY, next); } catch (e) { showToast('文字大小没能记住：浏览器存储不可用', 'warn'); }
        applyTextSize(next);
      });
      applyTextSize(readTextSize());
      // 备份与主存档分开，写入一份只需替换最旧的槽位。
      const historyKeys = Array.from({ length: 5 }, (_, i) => STORAGE_KEY + '_auto_' + i);
      function saveSummary(p) {
        const closest = p.characters.reduce((a, b) => a.trust >= b.trust ? a : b);
        return slotLabel(p) + ' · ' + ROOMS[p.player.zone].name + ' · ' + closest.name + ' 信任 ' + closest.trust;
      }
      function readHistory() {
        const rows = [];
        for (const key of historyKeys) {
          try {
            const row = JSON.parse(localStorage.getItem(key));
            if (row && validShape(row.game)) rows.push({ ...row, key });
          } catch (e) {}
        }
        return rows.sort((a, b) => b.at - a.at);
      }
      // 仅在首次使用和其他标签页有写入时重读完整备份，平时只保留槽位时间。
      let historyOrder = null;
      window.addEventListener('storage', e => {
        if (!e.key || historyKeys.includes(e.key)) historyOrder = null;
      });
      let lastActionGame = null, lastActionTime = '', historyWarning = false;
      function checkpoint(label, resume) {
        try {
          const rows = historyOrder || readHistory().map(({ key, at }) => ({ key, at }));
          const key = historyKeys.find(k => !rows.some(r => r.key === k)) || rows[rows.length - 1].key;
          const at = Math.max(Date.now(), (rows[0]?.at || 0) + 1);
          localStorage.setItem(key, JSON.stringify({ at, label, resume, game: state }));
          historyOrder = [{ key, at }, ...rows.filter(r => r.key !== key)];
          historyWarning = false;
        } catch (e) {
          if (!historyWarning) showToast('自动备份空间不足，请下载存档。', 'warn');
          historyWarning = true;
        }
      }
      function recordAction() {
        const time = phaseIndex() + '/' + state.minutes;
        if (lastActionGame === state && lastActionTime === time) return;
        lastActionGame = state;
        lastActionTime = time;
        checkpoint('行动记录');
      }
      function renderHistory() {
        const list = document.getElementById('historyList');
        list.replaceChildren();
        const rows = readHistory();
        if (!rows.length) list.textContent = '推进时间或遇到重要选择后会自动备份。';
        for (const row of rows) {
          const btn = list.appendChild(document.createElement('button'));
          btn.className = 'opt'; btn.type = 'button';
          const info = btn.appendChild(document.createElement('span'));
          info.textContent = row.label + ' · ' + slotTime(row.at);
          info.appendChild(document.createElement('small')).textContent = saveSummary(row.game);
          btn.appendChild(document.createElement('em')).textContent = '恢复';
          btn.onclick = () => {
            const next = normalizeState(row.game);
            replaceProgress(next, '已恢复');
            if (state !== next) return;
            if (row.resume === 'chapter') startChapter();
            if (row.resume === 'report') openNightReport();
          };
        }
      }
      document.getElementById('historyPanel').addEventListener('toggle', renderHistory);
      document.getElementById('btnOpenSave').addEventListener('click', () => {
        if (document.getElementById('historyPanel').open) renderHistory();
      });
      const DIFFICULTY = {
        easy: { name: '轻松', risk: -12, patrol: 0.65 },
        normal: { name: '标准', risk: 0, patrol: 1 },
        hard: { name: '挑战', risk: 12, patrol: 1.35 }
      };
      function difficultyRules() {
        return Object.hasOwn(DIFFICULTY, state.difficulty) ? DIFFICULTY[state.difficulty] : DIFFICULTY.normal;
      }
      function actionButton(box, label, run, note) {
        const button = box.appendChild(document.createElement('button'));
        button.type = 'button';
        button.textContent = label;
        if (note) button.appendChild(document.createElement('small')).textContent = note;
        button.disabled = !run;
        button.onclick = run;
        return button;
      }
      function renderDirectory() {
        const box = document.getElementById('directory');
        if (box.classList.contains('hidden')) return;
        box.replaceChildren();
        for (const c of state.characters) {
          const row = box.appendChild(document.createElement('div'));
          row.className = 'guest-line';
          const here = c.zone === state.player.zone;
          const place = ROOMS[c.zone];
          const info = row.appendChild(document.createElement('span'));
          info.textContent = c.name;
          info.appendChild(document.createElement('small')).textContent = place.name + (here ? ' · 同室' : '');
          if (here) {
            actionButton(row, '交流', () => openActionSheet(c.id));
          } else {
            actionButton(row, '前往', () => movePlayerTo(c.zone), place.isPersonal ? '5 分钟 · 需敲门' : '5 分钟');
            actionButton(row, '邀请', c.restrained ? null : () => inviteGuestHere(c.id),
              c.restrained ? '行动受限' : willingToMeet(c) ? '5 分钟 · 愿意' : '5 分钟 · 会婉拒');
          }
        }
      }
      function toggleQuickPanel(id) {
        const box = document.getElementById(id);
        box.classList.toggle('hidden');
        document.getElementById(id === 'directory' ? 'exploration' : 'directory').classList.add('hidden');
        renderExtras();
      }
      document.getElementById('locate').onclick = () => toggleQuickPanel('directory');
      document.getElementById('quickExplore').onclick = () => toggleQuickPanel('exploration');
      document.getElementById('quickLock').onclick = toggleDoorLock;
      document.getElementById('quickSave').onclick = () => document.getElementById('btnSaveNow').click();
      for (const key of ['powerMode', 'skipRead']) {
        document.getElementById(key).onclick = () => {
          state[key] = !state[key];
          if (key === 'skipRead' && state[key]) state.momentsOff = false;
          saveState(); renderUI();
        };
      }
      document.getElementById('freePlay').onclick = () => {
        if (!state.dawnEnded) return;
        state.freePlay = true;
        if (!state.visitOffer && !state.pairOffer) planEncounters();
        closeSheet('endingModal');
        addLog('【自由模式】此后可以不限天数地探索老宅，宾客也会更常来访。', 'info');
        saveState(); renderUI();
      };
      function renderExtras() {
        const $ = id => document.getElementById(id);
        document.body.classList.toggle('low-power', !!state.powerMode);
        for (const key of ['powerMode', 'skipRead']) {
          $(key).querySelector('em').textContent = state[key] ? '开' : '关';
          $(key).setAttribute('aria-pressed', String(!!state[key]));
        }
        $('difficultyHint').textContent = '当前 · ' + difficultyRules().name + (state.freePlay ? ' · 自由模式' : '') +
          '。轻松降低暴露和走动频率，挑战则提高。长按重新开始后生效。';
        if (busy() || state.activeTab !== 'scene') return;
        const z = state.player.zone;
        $('quickLock').classList.toggle('hidden', !ROOMS[z].lockable);
        $('quickLock').textContent = (state.lockedRooms[z] ? '解锁' : '反锁') + ' · 5分';
        $('locate').setAttribute('aria-expanded', String(!$('directory').classList.contains('hidden')));
        $('quickExplore').setAttribute('aria-expanded', String(!$('exploration').classList.contains('hidden')));
        renderDirectory();
        renderExploration();
        renderEncounters();
      }
      // 在不同房间找到钥匙和图纸，开启双向暗道。
      const FURNITURE = {
        living: ['壁炉架', '一把细小的铜钥匙藏在钟摆后，齿口还沾着书架的木屑。'],
        study: ['书柜夹层', '旧平面图上，书房与花园之间有一条细线。旁边画了一把铜钥匙。'],
        garden: ['石凳', '石缝里有一支压平的干花。石凳背后隐约可见一道门缝。', 'flower', '干花'],
        kitchen: ['茶柜', '瓷罐底还有一包没拆封的桂花茶。', 'tea', '茶叶'],
        music: ['琴凳', '翻开坐垫，一页手写的旋律掉到了地上。', 'sheetmusic', '乐谱'],
        balcony: ['藤椅', '毯子里卷着一条干净的围巾。', 'scarf', '围巾'],
        pool: ['储物柜', '柜子内侧粘着一枚彩色贝壳。', 'shell', '贝壳'],
        bar: ['吧台抽屉', '一瓶未开的红酒，上面写着明年再喝。', 'wine', '红酒']
      };
      function renderExploration() {
        const box = document.getElementById('exploration');
        if (box.classList.contains('hidden')) return;
        const zone = state.player.zone, seen = state.furniture || {}, entry = FURNITURE[zone];
        box.replaceChildren();
        box.appendChild(document.createElement('p')).textContent =
          '暗道 · ' + (seen.living ? '已得铜钥匙' : '去客厅找钥匙') + ' · ' + (seen.study ? '已得图纸' : '去书房找图纸');
        if (entry && !seen[zone]) {
          const [name, text, item, label] = entry;
          actionButton(box, '查看' + name, () => {
            if (busy() || state.player.zone !== zone || state.furniture?.[zone] || !advanceMinutes(5)) return;
            (state.furniture ||= {})[zone] = true;
            if (item) state.items[item] = (state.items[item] || 0) + 1;
            addLog('【' + name + '】' + text, 'info');
            saveState(); renderUI();
            showMoment(cinematicArt(zone, [], "探索发现", artDoor()), name, text, null, true);
          }, '5 分钟 · ' + (label || '暗道线索'));
        } else if (entry) box.appendChild(document.createElement('p')).textContent = entry[1];
        if (seen.living && seen.study && ['study', 'garden'].includes(zone)) {
          const to = zone === 'study' ? 'garden' : 'study';
          actionButton(box, '穿过暗道去' + ROOMS[to].name, () => movePlayerTo(to, 2), '2 分钟');
        }
        const here = state.characters.filter(c => c.zone === zone && !c.restrained);
        for (const spot of ROOM_HOTSPOTS[zone] || []) {
          const d = TOGETHER[spot.action];
          if (!d) continue;
          const used = state.togetherKey?.[spot.action] === phaseIndex();
          const reactions = here.map(c => c.name + (d.dislikes?.includes(c.id) ? '会不自在，信任下降' :
            d.likes?.includes(c.id) ? '喜欢，信任额外上升' : '信任上升'));
          const effect = reactions.join('、') || (state.immersive ? '风声下降' : '风声 -3');
          actionButton(box, spot.label, used ? null : () => doTogether(spot.action),
            used ? '本时段已完成' : d.cost + ' 分钟 · ' + effect);
        }
        if (ROOM_CLUES[zone] && !hasClue(zone)) actionButton(box, '搜查证物', searchCurrentRoom, '15 分钟');
        if (!box.querySelector('button') && !entry) box.appendChild(document.createElement('p')).textContent = '这间屋子没有新的发现。';
      }

      const HOUSE_EVENTS = [
        ['lights', '突然停电', '灯灭了。楼梯上有人停下脚步，摸索着找扶手。', '点亮应急灯', '全员警觉-4', () => everyone({ alert: -4 }), '去配电箱查原因', '风声-8', () => bumpRumor(-8)],
        ['knock', '三声轻叩', '门口放着一封没有收信人的信，信封上只有一朵花。', '交到前台', '风声-6', () => bumpRumor(-6), '逐个询问失主', '全员信任+2', () => everyone({ trust: 2 })],
        ['meeting', '楼梯间偶遇', '两个人抱着同一摞档案，一上一下，都笑了起来。', '帮忙整理', '全员信任+2', () => everyone({ trust: 2 }), '替她们守住秘密', '风声-7', () => bumpRumor(-7)],
        ['missing', '找不到的房卡', '雨伞桶里压着一张被水泡皱的房卡。', '擦干后挂回原处', '全员警觉-5', () => everyone({ alert: -5 }), '请管家换锁', '风声-9', () => bumpRumor(-9)]
      ];
      HOUSE_EVENTS.forEach(([id, title, text, a, x, first, b, y, second]) => {
        NIGHT_EVENTS.push({ id: 'house_' + id, title, text, choices: [[a,x,first],[b,y,second]].map(([label, hint, run]) => ({
          label: label + '（' + hint + '）', apply: () => { run(); addLog('【' + title + '】' + label, 'info'); }
        })) });
      });

      const PAIR_SCENES = {
        friends: ['一起修相册', '两人把褪色的照片排满长桌，想请你帮忙挑封面。', '一起挑一张', '友谊加深'],
        compete: ['同一把钥匙', '两个人都想第一个进档案室，谁也不肯让步。', '提议轮流保管', '缓和竞争'],
        mistake: ['拿错的信', '一封寄错的信让两人误以为对方在打听自己的事。', '请她们核对邮戳', '解开误会'],
        peace: ['迟来的道歉', '两人各自带来一杯茶，却谁都不好意思先坐下。', '腾出一张空桌', '促成和解']
      };
      function planEncounters() {
        state.visitOffer = null;
        state.pairOffer = null;
        const pool = state.characters.filter(c => !c.restrained && !c.following && c.id !== state.arrival &&
          c.id !== liveInvite()?.id && c.id !== liveChat()?.id && c.id !== liveEnvy()?.id);
        if (!state.arrival && !liveChat() && !liveInvite() && (state.freePlay || Math.random() < 0.45)) {
          const candidates = pool.filter(c => c.trust >= 50 && c.alert < 60 && c.zone !== state.player.zone && willingToMeet(c) && !openDebts(c.id).length);
          const c = candidates[Math.floor(Math.random() * candidates.length)];
          if (c) {
            const visit = c.trust >= 70 || Math.random() < 0.5;
            state.visitOffer = { id: c.id, visit };
            pushIncomingDm(c.id, visit ? '有件事想当面告诉你。我可以去找你吗？' : '我在' + ROOMS[c.zone].name + '，要过来喝杯茶吗？');
          }
        }
        const rest = pool.filter(c => c.id !== state.visitOffer?.id);
        if (rest.length < 2 || (!state.freePlay && Math.random() > 0.45)) return;
        const a = rest.splice(Math.floor(Math.random() * rest.length), 1)[0];
        const b = rest[Math.floor(Math.random() * rest.length)];
        const score = pairScore(a.id, b.id);
        const kind = score < 0 ? 'peace' : Math.random() < 0.35 ? 'mistake' : score >= 6 ? 'friends' : 'compete';
        state.pairOffer = { a: a.id, b: b.id, kind };
      }
      function renderEncounters() {
        const visit = document.getElementById('visitOffer'), pair = document.getElementById('pairOffer');
        const v = state.visitOffer, c = v && getChar(v.id);
        visit.classList.toggle('hidden', !c || c.restrained);
        if (c) {
          const here = c.zone === state.player.zone;
          visit.textContent = c.name + (here ? '在这里等你 · 交流' : v.visit ? '想来找你 · 邀请 5 分钟' : '邀你去' + ROOMS[c.zone].name + ' · 前往 5 分钟');
          visit.onclick = () => {
            if (busy() || v !== state.visitOffer || c.restrained) return;
            if (c.zone !== state.player.zone) {
              if (v.visit) inviteGuestHere(c.id); else movePlayerTo(c.zone);
            }
            if (c.zone !== state.player.zone) return;
            state.visitOffer = null;
            addLog('【相约】你和' + c.name + '在' + ROOMS[c.zone].name + '碰面了。', 'info');
            saveState(); renderUI();
            if (!anyLayer()) openActionSheet(c.id);
          };
        }
        const e = state.pairOffer, a = e && getChar(e.a), b = e && getChar(e.b);
        const scene = e && Object.hasOwn(PAIR_SCENES, e.kind) && PAIR_SCENES[e.kind];
        pair.classList.toggle('hidden', !scene || !a || !b || a.restrained || b.restrained);
        if (!scene || !a || !b) return;
        const title = a.name + '与' + b.name + ' · ' + scene[0];
        pair.textContent = title + ' ›';
        pair.onclick = () => {
          const resolve = help => {
            if (state.pairOffer !== e || busy()) return;
            if (help && state.minutes + 10 > PHASE_LIMIT) return showToast('需要 10 分钟，时间不够了', 'warn');
            checkpoint(title);
            if (help) advanceMinutes(10);
            const delta = help ? (e.kind === 'peace' ? 16 : 8) : (e.kind === 'friends' ? 2 : -6);
            shiftPair(a.id, b.id, delta);
            if (help) for (const person of [a,b]) gainTrust(person, 3);
            state.pairOffer = null;
            addLog('【' + title + '】' + (help ? scene[3] : '让她们自己决定') + '，关系' + (delta > 0 ? '好转' : '变冷') + '。', 'info');
            closeSheet('moment'); saveState(); renderUI();
          };
          openingStep(artDoor(), title, scene[1], [
            [scene[2], '10 分钟 · ' + scene[3] + ' · 双方信任上升', () => resolve(true)],
            ['让她们自己决定', e.kind === 'friends' ? '友谊略增' : '关系变冷', () => resolve(false)]
          ]);
        };
      }
      // ===== 启动：放在最后一个文件 =====
      // 前面的文件只做声明和事件绑定；读档、规范化存档、开场都在这里，确保用到的内容表都已存在。
      // tools/check-tdz.js 会检查：这一行之前执行的代码不能读 state。
      state = loadState();
      if (saveFailed) setSaveStatus('session');

      let ageOk = false;
      try { ageOk = localStorage.getItem(AGE_KEY) === '1'; } catch (e) {}
      if (!ageOk && state.opening === 0 && !state.difficulty) document.getElementById('startDifficulty').classList.remove('hidden');
      if (!ageOk) document.getElementById('ageGateImg').src = ASSETS.scenes.living;
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('appShell').classList.add('ready')));
      if (!ageOk) document.getElementById('ageGateModal').classList.remove('hidden');
      else { startOpening(); startArrival(); }
      document.getElementById('btnConfirmAge').addEventListener('click', () => {
        try { localStorage.setItem(AGE_KEY, '1'); } catch (e) {}
        document.getElementById('ageGateModal').classList.add('hidden');
        if (!document.getElementById('startDifficulty').classList.contains('hidden')) {
          state.difficulty = document.getElementById('initialDifficulty').value;
          saveState(); renderUI();
        }
        initAmbientRain();
        playTone('ok');
        startOpening();
      });
    })();

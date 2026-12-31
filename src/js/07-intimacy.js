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


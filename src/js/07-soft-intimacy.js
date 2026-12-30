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

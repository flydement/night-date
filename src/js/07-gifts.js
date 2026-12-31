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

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

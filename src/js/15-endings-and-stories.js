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

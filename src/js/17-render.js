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
        const heroKey = scare ? 'door' : n.step === 2 && n.linger && willing(n) ? tChar.id + n.linger : '';
        setHero(heroKey, () => scare ? artDoor() : artPair(tChar.id, n.linger));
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


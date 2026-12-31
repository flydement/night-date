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

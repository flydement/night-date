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

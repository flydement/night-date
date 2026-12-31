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

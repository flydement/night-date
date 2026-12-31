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

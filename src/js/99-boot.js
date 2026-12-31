      // ===== 启动：放在最后一个文件 =====
      // 前面的文件只做声明和事件绑定；读档、规范化存档、开场都在这里，确保用到的内容表都已存在。
      // tools/check-tdz.js 会检查：这一行之前执行的代码不能读 state。
      state = loadState();
      if (saveFailed) setSaveStatus('session');

      let ageOk = false;
      try { ageOk = localStorage.getItem(AGE_KEY) === '1'; } catch (e) {}
      if (!ageOk && state.opening === 0 && !state.difficulty) document.getElementById('startDifficulty').classList.remove('hidden');
      if (!ageOk) document.getElementById('ageGateImg').src = ASSETS.scenes.living;
      requestAnimationFrame(() => requestAnimationFrame(() => document.getElementById('appShell').classList.add('ready')));
      if (!ageOk) document.getElementById('ageGateModal').classList.remove('hidden');
      else { startOpening(); startArrival(); }
      document.getElementById('btnConfirmAge').addEventListener('click', () => {
        try { localStorage.setItem(AGE_KEY, '1'); } catch (e) {}
        document.getElementById('ageGateModal').classList.add('hidden');
        if (!document.getElementById('startDifficulty').classList.contains('hidden')) {
          state.difficulty = document.getElementById('initialDifficulty').value;
          saveState(); renderUI();
        }
        initAmbientRain();
        playTone('ok');
        startOpening();
      });

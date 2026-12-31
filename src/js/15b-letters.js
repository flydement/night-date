      // 网页只内置目录。离线单文件直接携带全文。
      const storyIndex = '@@catalog@@';
      const storySource = '@@storyFile@@';
      let storyLoading = false;
      function needStories(retry) {
        if (window.nightStories) return false;
        if (storyLoading) return true;
        storyLoading = true;
        const current = state, script = document.createElement('script');
        const layer = document.querySelector('.veil:not(.hidden)');
        script.src = storySource;
        script.onload = () => {
          storyLoading = false;
          script.remove();
          if (window.nightStories && current === state && (!layer || !layer.classList.contains('hidden'))) retry();
        };
        script.onerror = () => {
          storyLoading = false;
          script.remove();
          showToast('剧情载入失败，请检查网络后重试', 'warn');
        };
        document.head.appendChild(script);
        return true;
      }
      function letterReady(c) {
        return storyOf(c).step === 3 && !state.letters?.[c.id] && !c.restrained && !openDebts(c.id).length;
      }
      function openLetter(id) {
        const c = getChar(id);
        if (!c || !letterReady(c) || !alone(c) || busy() || outOfTime()) return;
        if (needStories(() => openLetter(id))) return;
        const [title, intro, ...choices] = window.nightStories.letters[id];
        closeSheet('sheetAction');
        openingStep(cinematicArt(state.player.zone, [id], "她的后续", artStory(id, 2)), title, intro, choices.map(([label, reply], i) => [
          label, '15 分钟 · ' + (i ? '依赖上升' : '信任上升') + ' · 改变尾声', () => {
            if (!letterReady(c) || outOfTime()) return;
            checkpoint(title);
            advanceMinutes(15);
            (state.letters ||= {})[id] = i + 1;
            bump(id, i ? { dep: 5 } : { trust: 5 });
            addMemory(id, title + ' · ' + label);
            addLog('【后续】' + c.name + ' · ' + title + ' · ' + label, 'info');
            saveState(); renderUI();
            showMoment(cinematicArt(state.player.zone, [id], "她的后续", artStory(id, 2)), title, reply, null, true);
          }
        ]));
      }
      function letterEnding(id) {
        const pick = state.letters?.[id];
        return pick === 1 || pick === 2 ? '\n' + window.nightStories.letters[id][pick + 1][2] : '';
      }

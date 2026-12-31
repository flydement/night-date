      // ===== 文字大小 =====
      // 四档，存在单独的键里：重新开始、读档、换存档位都不会改掉它。样式里所有字号都乘以 --fs。
      const TEXT_SIZE_KEY = 'night_date_text_size_v1';
      const TEXT_SIZES = [['s', '小'], ['m', '标准'], ['l', '大'], ['xl', '特大']];
      function readTextSize() {
        try { const v = localStorage.getItem(TEXT_SIZE_KEY); return TEXT_SIZES.some(([k]) => k === v) ? v : 'm'; } catch (e) { return 'm'; }
      }
      function applyTextSize(size) {
        const root = document.documentElement;
        TEXT_SIZES.forEach(([k]) => root.classList.toggle('fs-' + k, k === size && k !== 'm'));
        const label = TEXT_SIZES.find(([k]) => k === size)[1];
        document.getElementById('textSizeLabel').textContent = label;
        document.getElementById('btnTextSize').setAttribute('aria-label', '文字大小：' + label + '，点一下换一档');
      }
      document.getElementById('btnTextSize').addEventListener('click', () => {
        const i = TEXT_SIZES.findIndex(([k]) => k === readTextSize());
        const next = TEXT_SIZES[(i + 1) % TEXT_SIZES.length][0];
        try { localStorage.setItem(TEXT_SIZE_KEY, next); } catch (e) { showToast('文字大小没能记住：浏览器存储不可用', 'warn'); }
        applyTextSize(next);
      });
      applyTextSize(readTextSize());

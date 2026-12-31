      // ===== 自定义弹层的键盘与读屏支持 =====
      // 页面里很多弹层是直接切换 hidden 类打开的，用 MutationObserver 统一补上焦点管理。
      const DIALOG_ORDER = ['sheetKeep', 'sheetAction', 'sheetSave', 'nightReportModal', 'endingModal', 'moment', 'ageGateModal', 'disguiseOverlay'];
      let dialogCurrent = null, dialogReturnFocus = null;
      function dialogPanel(id) {
        const el = document.getElementById(id);
        return el && el.classList.contains('veil') ? el.querySelector('.sheet') || el : el;
      }
      function dialogFocusables(panel) {
        return [...panel.querySelectorAll('button:not([disabled]), [href], input:not([disabled]), textarea:not([disabled]), select:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')]
          .filter(el => el.getClientRects().length > 0);
      }
      function syncDialogs() {
        const open = DIALOG_ORDER.filter(isOpen);
        const top = open[open.length - 1] || null;
        const shell = document.getElementById('appShell');
        if (shell) shell.inert = open.length > 0;
        if (top === dialogCurrent) return;
        if (top) {
          if (!dialogCurrent) dialogReturnFocus = document.activeElement;
          dialogCurrent = top;
          const panel = dialogPanel(top);
          panel.setAttribute('role', 'dialog');
          panel.setAttribute('aria-modal', 'true');
          // 读屏需要弹层的名字：没有现成名字时，用弹层里第一个标题
          const head = panel.querySelector('h1, h2');
          if (head && !panel.hasAttribute('aria-label') && !panel.hasAttribute('aria-labelledby')) {
            if (!head.id) head.id = top + 'Heading';
            panel.setAttribute('aria-labelledby', head.id);
          }
          if (!panel.hasAttribute('tabindex')) panel.tabIndex = -1;
          const first = dialogFocusables(panel)[0];
          (first || panel).focus({ preventScroll: true });
        } else {
          dialogCurrent = null;
          const back = dialogReturnFocus;
          dialogReturnFocus = null;
          if (back && back.isConnected) back.focus({ preventScroll: true });
        }
      }
      function initDialogA11y() {
        document.querySelectorAll('.veil, #moment, #ageGateModal, #disguiseOverlay').forEach(el => {
          new MutationObserver(syncDialogs).observe(el, { attributes: true, attributeFilter: ['class'] });
        });
        document.addEventListener('keydown', e => {
          if (e.key !== 'Tab' || !dialogCurrent) return;
          const panel = dialogPanel(dialogCurrent);
          if (!panel) return;
          const items = dialogFocusables(panel);
          if (!items.length) { e.preventDefault(); panel.focus({ preventScroll: true }); return; }
          const first = items[0], last = items[items.length - 1], active = document.activeElement;
          if (!panel.contains(active)) { e.preventDefault(); first.focus({ preventScroll: true }); }
          else if (e.shiftKey && active === first) { e.preventDefault(); last.focus({ preventScroll: true }); }
          else if (!e.shiftKey && active === last) { e.preventDefault(); first.focus({ preventScroll: true }); }
        });
        syncDialogs();
      }

      // 大段 HTML 内容没变就不重写：关系图和档案里内嵌了立绘，重新解析很贵，也会打断焦点和滚动
      function setHTML(el, html) {
        if (!el) return;
        if (el.__html === html) return;
        el.innerHTML = html;
        el.__html = html;
      }

      // renderUI() 会重建一部分按钮。键盘操作后把焦点还给同一位置，避免每次回到 body。
      function captureFocusPath() {
        const el = document.activeElement;
        const shell = document.getElementById('appShell');
        if (!el || el === document.body || !shell || !shell.contains(el)) return null;
        const parts = [];
        let node = el;
        while (node && node !== document.body) {
          if (node.id) { parts.unshift('#' + node.id); break; }
          const parent = node.parentElement;
          if (!parent) return null;
          parts.unshift(node.tagName.toLowerCase() + ':nth-child(' + ([...parent.children].indexOf(node) + 1) + ')');
          node = parent;
        }
        return parts.join(' > ');
      }
      function restoreFocusPath(path) {
        if (!path) return;
        const active = document.activeElement;
        if (active && active !== document.body && active.isConnected) return;
        try {
          const el = document.querySelector(path);
          if (el && !el.disabled) el.focus({ preventScroll: true });
        } catch (e) {}
      }

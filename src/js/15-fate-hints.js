      // ===== 关系走向：不显示数值，只给一句她此刻的状态 =====
      const FATE_HINTS = {
        love: '她开始把「以后」说成「我们」。',
        trust: '她愿意信你，却还在给自己留一条退路。',
        cling: '她越来越难在你离开以后安下心。',
        hurt: '她已经开始防着你，再这样下去，天亮时她会清算这一切。',
        held: '她被困在这里。先恢复她的自由，别的都谈不上。',
        far: '她仍然礼貌，但你们之间还隔着一层没有碰过的雨。'
      };
      function fateHint(c) {
        if (c.restrained) return FATE_HINTS.held;
        const kind = fateOf(c), debts = openDebts(c.id).length;
        const crossed = state.records.some(x => x.type === 'transgression' && x.targetId === c.id);
        if (kind === 'far' && !debts && !crossed) {
          if (c.dependency >= 45) return '她在意你，却还不知道自己能不能信你。';
          if (c.trust >= 45) return '她愿意让你靠近，但还没有把心事交出来。';
          return FATE_HINTS.far;
        }
        if (kind === 'trust' && c.dependency >= 45) return '她信你，也在等你先说一句舍不得。';
        if (kind === 'cling') return FATE_HINTS.cling;
        return FATE_HINTS[kind];
      }

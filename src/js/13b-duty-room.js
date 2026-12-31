      // ===== 雨夜谜题：旧值班室 =====
      // 结案「消失的楼梯」后，地下室墙上多出一扇小门。门上三道拨盘，每道问一件你查过的事。
      // 三道都答对才能开门；答错一道要花 5 分钟重新拨回原位，从第一道再来。答案都写在证物与结案文字里。
      const DUTY_ROOM_QUESTIONS = [
        { q: '第一道拨盘刻着一行小字：“那一晚的巡逻，是谁写下了『已处理』？”', hint: '健身房储物柜里的旧值班表',
          options: [['lu', '陆昭'], ['lin', '林澈'], ['gu', '顾言']], answer: 'lu' },
        { q: '第二道拨盘：“每个周四，是谁在听那首夜曲？”', hint: '琴凳里的点播单与主机里的语音',
          options: [['xu', '许诺'], ['shen', '沈微'], ['wen', '温以宁']], answer: 'shen' },
        { q: '第三道拨盘：“门禁副卡的背面，写着哪里的编号？”', hint: '凉亭石缝里的门禁卡',
          options: [['basement', '地下室'], ['rooftop', '天台'], ['suite', '二楼套房']], answer: 'suite' }
      ];
      const DUTY_ROOM_LOG = '门开了。屋里只有一张铁桌和一本值班日志。\n' +
        '最后一页写着：“雨夜停电那次，是我把楼梯封上的。值班的人都走了，脚步声还会在夜里响。不是鬼，是风从楼梯缝里过。”\n' +
        '下面没有署名，只画了一个小小的灯泡。你把日志合上，放回原处。';

      function dutyRoomFound() { return !!(state.caseResults && state.caseResults.key); }
      function openDutyRoom() {
        if (!dutyRoomFound() || busy()) return;
        if (state.player.zone !== 'basement') return;
        if (state.dutyRoom === 'open') {
          showMoment(artDoor(), '旧值班室', '日志还放在铁桌上。最后一页的小灯泡，你已经认得了。', null, true);
          momentOptions([['离开', '', () => closeSheet('moment')]]);
          return;
        }
        dutyRoomStep(0);
      }
      function dutyRoomStep(i) {
        const d = DUTY_ROOM_QUESTIONS[i];
        showMoment(artDoor(), '旧值班室 · 第' + (i + 1) + '道', d.q + '\n（线索：' + d.hint + '）', null, true);
        momentOptions([
          ...d.options.map(([id, label]) => [label, '', () => dutyRoomAnswer(i, id)]),
          ['先不开了', '下次从第一道开始', () => closeSheet('moment')]
        ]);
      }
      function dutyRoomAnswer(i, id) {
        if (id !== DUTY_ROOM_QUESTIONS[i].answer) {
          closeSheet('moment');
          if (!advanceMinutes(5)) { saveState(); renderUI(); return; }
          addLog('【旧值班室】拨盘咔哒一声弹回原位。你花了 5 分钟把三道拨盘重新拨好。', 'warn');
          playTone('warn'); showToast('拨盘弹回去了，要从第一道重新来（5 分钟）', 'warn');
          saveState(); renderUI();
          return;
        }
        playTone('ok');
        if (i + 1 < DUTY_ROOM_QUESTIONS.length) { dutyRoomStep(i + 1); return; }
        state.dutyRoom = 'open';
        bumpRumor(-10);
        state.characters.forEach(c => { c.alert = clamp100(c.alert - 6); });
        addLog('【旧值班室】三道拨盘都对上了。值班日志解释了夜里的脚步声，宅里的人都松了口气（风声 -10，全员警觉 -6）。', 'info');
        evaluateBadges();
        saveState(); renderUI();
        showMoment(artDoor(), '旧值班室', DUTY_ROOM_LOG, null, true);
        momentOptions([['合上日志', '风声 -10 · 全员警觉 -6', () => closeSheet('moment')]]);
      }

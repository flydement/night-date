      // ===== 十二间房的共同消遣：有人喜欢，有人不自在 =====
      // likes / dislikes 对应人物。合她心意时额外加信任与依赖；不合时她会礼貌退出。
      Object.assign(TOGETHER, {
        play_piano: {
          cost: 15, trust: 4, dep: 2, alert: -6, likes: ['jiang', 'shen'], dislikes: ['gu'],
          alone: '你独自弹完一支慢曲，楼里的闲话也跟着低了下去。',
          with: n => '你弹了一支慢曲。' + n + '靠着琴，等最后一个音落尽才抬头。',
          liked: n => n + '没有只听，她轻轻哼起了下一小节，等你跟上。',
          disliked: n => n + '把账本合上，礼貌地听完，说自己更习惯安静。'
        },
        play_duel: {
          cost: 20, trust: 5, dep: 2, alert: -4, likes: ['shen', 'lu'], dislikes: ['wen'],
          alone: '你一个人打完了那局没人收场的比赛。',
          with: n => '你和' + n + '挤在同一块屏幕前。输的那一刻，她先笑了。',
          liked: n => n + '赢了也不肯起身，拉着重赛，说三局才算完。',
          disliked: n => n + '看了两局就起身，说自己不太会从输赢里找乐趣。'
        },
        work_out: {
          cost: 20, trust: 4, dep: 3, alert: -5, likes: ['lu', 'xu'], dislikes: ['jiang'],
          alone: '你独自练完一组，镜子里只剩起伏的呼吸。',
          with: n => '你替' + n + '扶住最后一下。她松开手，呼吸还没平，先看了你一眼。',
          liked: n => n + '把节奏压得很稳，最后一下交给你，像一次很短的托付。',
          disliked: n => n + '练到一半便停了，笑着说手指还想留给别的事。'
        },
        sit_fire: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['lin', 'wen'], dislikes: ['su'],
          alone: '你把壁炉拨旺了一点，火光里没有人催你说话。',
          with: n => '你和' + n + '坐在炉边。她把靠垫让给你一半，谁也没有急着开口。',
          liked: n => n + '把椅子往你这边挪了挪，说火光照着人，比较容易说真话。',
          disliked: n => n + '坐了没多久便去开酒，说火太暖，人会犯困。'
        },
        read_together: {
          cost: 15, trust: 5, dep: 2, alert: -4, likes: ['lin', 'wen'], dislikes: ['su', 'lu'],
          alone: '你翻完半本旧书，雨把每一页都衬得很安静。',
          with: n => '你和' + n + '并排翻同一本书。她看完了，会替你按住页角。',
          liked: n => n + '把你停下的那一页读出声，读到一半，忽然不读了。',
          disliked: n => n + '翻了几页便合上书，说字太密，不如出去走走。'
        },
        sort_boxes: {
          cost: 20, trust: 4, dep: 2, alert: -3, likes: ['lin', 'lu'], dislikes: ['shen'],
          alone: '你把散落的旧物一件件归位，地下室终于有了一条能走的路。',
          with: n => '你和' + n + '蹲在箱子两侧，把每一件旧物递到对方手里。',
          liked: n => n + '记得每只箱子的位置，最后把最轻的那只留给你。',
          disliked: n => n + '在门口站了一会儿，说这里的空气让她想上去透口气。'
        },
        count_lights: {
          cost: 15, trust: 4, dep: 2, alert: -4, likes: ['xu', 'lu'], dislikes: ['shen'],
          alone: '你数了一遍对楼的灯，又数了一遍，有几扇窗一直没有亮。',
          with: n => '你和' + n + '靠在栏杆内侧，一盏一盏数对楼的灯。',
          liked: n => n + '忽然按住你的手，让你别出声，等一扇窗里的影子走远。',
          disliked: n => n + '看了两眼便退到门边，说风大，眼睛被吹得发酸。'
        },
        walk_rain: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['shen', 'jiang'], dislikes: ['gu'],
          alone: '你在廊下走了一圈，雨点落在肩上，像有人很轻地拍了拍你。',
          with: n => '你和' + n + '共撑一把伞，走到花园尽头，又慢慢走回来。',
          liked: n => n + '把伞往你这边偏了偏，自己半边肩膀湿了也没有说。',
          disliked: n => n + '站在廊下等你，说鞋是新的，雨也是真的。'
        },
        pool_feet: {
          cost: 15, trust: 3, dep: 3, alert: -4, likes: ['su', 'shen'], dislikes: ['lu'],
          alone: '你把脚浸进温水里，池面的光晃了很久。',
          with: n => '你和' + n + '并排坐在池边，脚在水下碰了一下，谁也没有先移开。',
          liked: n => n + '用脚背碰了碰你的小腿，笑得差点把手里那杯东西洒了。',
          disliked: n => n + '只坐了一会儿，说水声太满，听不清门外的动静。'
        },
        cook_snack: {
          cost: 20, trust: 5, dep: 3, alert: -4, likes: ['su', 'wen'], dislikes: ['xu'],
          alone: '你给自己做了一份很简单的宵夜，锅里还有一点余温。',
          with: n => '你和' + n + '在灶台边分工，切菜、试味、洗碗，谁也没闲着。',
          liked: n => n + '把最后一口喂到你嘴边，自己只留了一点汤。',
          disliked: n => n + '尝了一口便去看手机，说自己最近总忘记吃饭。'
        },
        share_music: {
          cost: 15, trust: 4, dep: 3, alert: -5, likes: ['jiang', 'wen'], dislikes: ['xu'],
          alone: '你一个人听完半张唱片，另一只耳机一直空着。',
          with: n => '你和' + n + '分一副耳机。线太短，你们只好坐得很近。',
          liked: n => n + '把下一首让给你选，自己闭上眼，听你为什么选它。',
          disliked: n => n + '听了一会儿便摘下耳机，说她习惯同时留意门外。'
        },
        taste_wine: {
          cost: 15, trust: 4, dep: 2, alert: -3, likes: ['gu', 'su'], dislikes: ['shen'],
          alone: '你倒了很小的一口，闻了很久，最后还是没有全喝。',
          with: n => '你和' + n + '各倒了一口，先闻，再尝，谁也不许报年份。',
          liked: n => n + '只闻了一下便说中了产地，却把自己那杯推给你。',
          disliked: n => n + '沾了一点便放下，说自己喝这个容易把话说多。'
        }
      });

      ROOM_HOTSPOTS.living.push({ x: '60%', y: '74%', label: '炉边长椅', action: 'sit_fire' });
      ROOM_HOTSPOTS.study.push({ x: '52%', y: '24%', label: '并排读书', action: 'read_together' });
      ROOM_HOTSPOTS.basement.push({ x: '50%', y: '24%', label: '整理旧箱', action: 'sort_boxes' });
      ROOM_HOTSPOTS.rooftop.push({ x: '52%', y: '76%', label: '数对楼的灯', action: 'count_lights' });
      ROOM_HOTSPOTS.garden.push({ x: '70%', y: '76%', label: '雨中散步', action: 'walk_rain' });
      ROOM_HOTSPOTS.pool.push({ x: '50%', y: '76%', label: '池边泡脚', action: 'pool_feet' });
      ROOM_HOTSPOTS.kitchen.push({ x: '55%', y: '74%', label: '做份宵夜', action: 'cook_snack' });
      ROOM_HOTSPOTS.balcony.push({ x: '60%', y: '76%', label: '分一副耳机', action: 'share_music' });
      ROOM_HOTSPOTS.bar.push({ x: '24%', y: '72%', label: '盲品一杯', action: 'taste_wine' });

      function findActivityLabel(action) {
        for (const spots of Object.values(ROOM_HOTSPOTS)) {
          const hs = spots.find(h => h.action === action);
          if (hs) return hs.label;
        }
        return '一起消遣';
      }

      // 事件选项的数值提示：沉浸模式下只说方向，不改实际效果
      function eventChoiceText(label) {
        if (!state.immersive) return label;
        const m = label.match(/^(.*?)（(.*)）$/);
        if (!m) return label;
        const hint = m[2].replace(/[^，、；]+/g, part => {
          const n = part.match(/^(.*?)([+-])(\d+)(.*)$/);
          return n ? n[1] + (n[2] === '+' ? '上升' : '下降') + n[4] : part;
        });
        return m[1] + '（' + hint + '）';
      }

// =========================================================
// PACK: Junior Pack 3 (CASE #50 - CASE #55)
// 中学英語レベル 最終6事件パック（これで中学英語 30本コンプリート！）
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #50 ====================
  {
    id: 'case50',
    code: 'CASE #50',
    levelTag: 'junior',
    title: 'The Freezing Science Room',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '理科室から顕微鏡が盗まれた！「暑かったから30℃の部屋で半袖だった」と言う容疑者だが、理科室のエアコンは18℃設定でキンキンに冷えていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking AC temperature 18°C...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking suspects...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing hot room lie...', transUsed: 0 }
      ]
    },
    hints: [
      '理科室のエアコンは故障して「18℃の冷房（freezing cold 18°C）」がつけっぱなしになっていました！',
      '16:00に理科室に入った人は全員「寒くて震えた（freezing）」はずです。',
      'Riku は「16:00に理科室で宿題をしていたけど、30℃もあって暑かった！」と嘘をつきます！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Science Club)' },
      { id: 'haru', name: 'Haru (2nd Year)' },
      { id: 'riku', name: 'Riku (3rd Year)' }
    ],
    solution: {
      culpritId: 'riku',
      evidenceId: 'ev_c50_ac_lie',
      truthJa: '真犯人は Riku。18℃で極寒だった理科室を「30℃で暑かった」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Riku（3年生）\n【決定的証拠】Hot Room Lie（30℃の嘘）\n\n【事件の詳しい解説】\n・理科室は18℃の冷房が全開で非常に寒かったのに、Rikuは「16:00に理科室で勉強していたけど30℃で暑かった」と嘘をつき、アリバイ工作が崩壊しました。'
    },
    evidences: {
      ev_c50_ac: { id: 'ev_c50_ac', title: '18°C Cold Science Room (18℃の理科室)', desc: 'The science room AC was stuck at 18°C all afternoon—freezing cold!', descJa: '理科室のエアコンは午後ずっと18℃設定で極寒だった！', source: 'Officer Bob' },
      ev_c50_ac_lie: { id: 'ev_c50_ac_lie', title: 'Hot Room Lie (暑い部屋の嘘)', desc: 'Riku claimed the science room was 30°C and super hot at 16:00—impossible!', descJa: 'Rikuは16:00の理科室が30℃で暑かったと嘘をついた！', source: 'Riku' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Science Club', avatar: '🔬', unlocked: true, startNodeId: 'yui_start' },
      { id: 'haru', name: 'Haru', role: '2nd Year', avatar: '🧥', unlocked: true, startNodeId: 'haru_start' },
      { id: 'riku', name: 'Riku', role: '3rd Year', avatar: '🥵', unlocked: true, startNodeId: 'riku_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:25', delay: 600, en: 'A microscope was stolen from the science room around 16:00!', ja: '16:00頃に理科室から顕微鏡が盗まれた！' },
          { sender: 'partner', time: '16:25', delay: 750, en: 'Important: The science room AC was stuck at 18°C all afternoon—super cold!', ja: '重要：理科室のエアコンが午後ずっと18℃で壊れており、めちゃくちゃ寒かったぞ！' }
        ],
        giveEvidence: 'ev_c50_ac',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Anyone inside at 16:00 would feel freezing cold!', labelJa: '16:00に中にいた人は寒かったはずですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s turn up the heater!', labelJa: '暖房をつけましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui right away!', labelJa: '今すぐYuiを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:26', delay: 650, en: 'Question Yui, Haru, and Riku first!', ja: 'まずYui、Haru、Rikuに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:26', delay: 600, en: 'See who lies about the room temperature!', ja: '室温について嘘をつく人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '16:27', delay: 650, en: 'I left at 15:30 because the room was freezing at 18°C!', ja: '18℃で凍えそうだったから15:30に出ました！' }],
        choices: [
          { labelEn: 'Did you see Riku near the science room?', labelJa: '理科室付近でRikuを見ましたか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the microscope?', labelJa: '顕微鏡を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Was it 30°C inside?', labelJa: '中は30℃でしたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '16:28', delay: 650, en: 'No! It was 18°C! Riku was outside the room!', ja: '違います！18℃です！Rikuが部屋の外にいました！' }],
        choices: [{ labelEn: 'Got it, thanks.', labelJa: '了解、ありがとう。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '16:28', delay: 650, en: 'Riku was carrying a large box at 16:05!', ja: 'Rikuが16:05に大きな箱を運んでいました！' }], advanceChapter: 2, choices: [] },
      haru_start: {
        messages: [{ sender: 'partner', time: '16:29', delay: 650, en: 'I was in the library wearing my jacket. Everyone knows the science room is an icebox today!', ja: 'ジャケットを着て図書室にいたよ。今日理科室が冷蔵庫みたいに寒いのはみんな知ってるよ！' }],
        choices: [
          { labelEn: 'Thanks for confirming!', labelJa: '確認ありがとう！', nextNodeId: 'haru_ok' },
          { labelEn: 'Did you break the AC?', labelJa: 'エアコンを壊しましたか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is 18°C hot?', labelJa: '18℃は暑いですか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      haru_wrong: {
        messages: [{ sender: 'partner', time: '16:30', delay: 650, en: 'No, 18°C is freezing! Talk to Riku!', ja: '違うよ、18℃は極寒だ！Rikuと話してみて！' }],
        choices: [{ labelEn: 'Talking to Riku now.', labelJa: 'Rikuと話します。', nextNodeId: 'haru_ok' }]
      },
      haru_ok: { messages: [{ sender: 'partner', time: '16:30', delay: 600, en: 'Go ask Riku!', ja: 'Rikuに聞いてみて！' }], choices: [] },
      riku_start: {
        messages: [{ sender: 'partner', time: '16:31', delay: 700, en: 'I didn’t steal it! I was sweating inside the science room at 16:00 because it was 30°C and super hot!', ja: '盗んでないぞ！16:00に理科室で汗だくになってたんだ、30℃もあって超暑かったからな！' }],
        choices: [
          { labelEn: '[Present Evidence] The science room AC was stuck at 18°C—freezing cold! You weren’t inside!', labelJa: '【証拠突きつけ】理科室のエアコンは18℃で極寒でした！中に入っていたというのは嘘ですね！', requiresEvidence: 'ev_c50_ac', nextNodeId: 'riku_cornered' },
          { labelEn: 'Drink some cold water!', labelJa: '冷たい水を飲んでくださいね！', nextNodeId: 'riku_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Summer is so hot!', labelJa: '夏は本当に暑いですね！', nextNodeId: 'riku_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      riku_wrong: {
        messages: [{ sender: 'partner', time: '16:32', delay: 650, en: 'Right?! So I’m cleared!', ja: 'だろ！？これで無実だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It was 18°C inside! You lied!', labelJa: '【証拠突きつけ】待て！中は18℃だったんだぞ！嘘をついたな！', requiresEvidence: 'ev_c50_ac', nextNodeId: 'riku_cornered' }
        ]
      },
      riku_cornered: {
        messages: [{ sender: 'partner', time: '16:33', delay: 850, en: '18°C?! I only reached in from the hallway to grab the box...!!', ja: '18℃！？廊下から手だけ伸ばして箱を掴んだから気づかなかった…！！' }],
        giveEvidence: 'ev_c50_ac_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #51 ====================
  {
    id: 'case51',
    code: 'CASE #51',
    levelTag: 'junior',
    title: 'The Broken Umbrella Alibi',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '土砂降りの日に昇降口からスニーカーが盗まれた！「傘を差して走って帰った」と言う容疑者だが、その傘は骨が折れて開かなかった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking broken umbrella...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing umbrella lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Kenta の青い傘は骨が折れていて「絶対に開かない（cannot open）」状態でした！',
      'つまり「青い傘を差して雨の中を歩いて帰った」は嘘です！',
      'なぜ雨に濡れていなかったのか？実は校舎の中に隠れていたからです！'
    ],
    suspects: [
      { id: 'mio', name: 'Mio (1st Year)' },
      { id: 'ren', name: 'Ren (2nd Year)' },
      { id: 'kenta', name: 'Kenta (2nd Year)' }
    ],
    solution: {
      culpritId: 'kenta',
      evidenceId: 'ev_c51_umbrella',
      truthJa: '真犯人は Kenta。開かない壊れた傘を「差して帰った」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Kenta（2年生）\n【決定的証拠】Broken Umbrella（開かない傘）\n\n【事件の詳しい解説】\n・Kentaの傘は骨が折れて完全に開かない状態なのに、Kentaは「16:00に傘を差して帰宅したから濡れていない」と主張して嘘がバレました。'
    },
    evidences: {
      ev_c51_umbrella: { id: 'ev_c51_umbrella', title: 'Broken Umbrella (壊れた傘)', desc: 'Mio saw Kenta’s blue umbrella—its frame is snapped and it CANNOT open at all!', descJa: 'Mioの証言：Kentaの青い傘は骨が折れていて一切開かない状態だった！', source: 'Mio' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'mio', name: 'Mio', role: '1st Year', avatar: '☔', unlocked: true, startNodeId: 'mio_start' },
      { id: 'ren', name: 'Ren', role: '2nd Year', avatar: '👟', unlocked: true, startNodeId: 'ren_start' },
      { id: 'kenta', name: 'Kenta', role: '2nd Year', avatar: '🎒', unlocked: true, startNodeId: 'kenta_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:30', delay: 600, en: 'Brand-new sneakers were stolen from the shoe lockers in pouring rain at 16:10!', ja: '土砂降りの16:10に下駄箱から新品のスニーカーが盗まれた！' },
          { sender: 'partner', time: '16:30', delay: 700, en: 'Talk to Mio, Ren, and Kenta!', ja: 'Mio、Ren、Kentaに話を聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! Checking their umbrellas and alibis.', labelJa: '了解！傘とアリバイを調べます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s check the roof!', labelJa: '屋上を調べましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Ren right now!', labelJa: '今すぐRenを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:31', delay: 650, en: 'Question everyone first!', ja: 'まず全員に聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:31', delay: 600, en: 'Check their umbrellas!', ja: '傘の状態を確認してくれ！' }], choices: [] },
      mio_start: {
        messages: [{ sender: 'partner', time: '16:32', delay: 650, en: 'I saw Kenta’s blue umbrella in the stand at 15:50!', ja: '15:50に傘立てでKentaの青い傘を見ました！' }],
        choices: [
          { labelEn: 'Was anything wrong with Kenta’s umbrella?', labelJa: 'Kentaの傘に何か異常はありましたか？', nextNodeId: 'mio_saw' },
          { labelEn: 'Did you steal the sneakers?', labelJa: 'スニーカーを盗みましたか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is it raining hard?', labelJa: '雨は強いですか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mio_wrong: {
        messages: [{ sender: 'partner', time: '16:33', delay: 650, en: 'Ask about Kenta’s umbrella!', ja: 'Kentaの傘について聞いてください！' }],
        choices: [{ labelEn: 'What was wrong with his umbrella?', labelJa: '彼の傘はどうなっていましたか？', nextNodeId: 'mio_saw' }]
      },
      mio_saw: {
        messages: [{ sender: 'partner', time: '16:33', delay: 750, en: 'The metal frame was snapped in half—it CANNOT open at all!', ja: '金属の骨が真っ二つに折れていて、絶対に開かない状態でした！' }],
        giveEvidence: 'ev_c51_umbrella',
        advanceChapter: 2,
        choices: []
      },
      ren_start: {
        messages: [{ sender: 'partner', time: '16:34', delay: 650, en: 'I took the school bus at 16:00. Kenta stayed inside the building!', ja: '僕は16:00のスクールバスで帰ったよ。Kentaは校舎に残っていた！' }],
        choices: [
          { labelEn: 'Thanks for the info!', labelJa: '情報ありがとう！', nextNodeId: 'ren_ok' },
          { labelEn: 'Did you take the sneakers?', labelJa: 'スニーカーを取りましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What bus did you ride?', labelJa: 'どのバスに乗りましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '16:35', delay: 650, en: 'No! Talk to Kenta!', ja: '違うよ！Kentaと話してみて！' }],
        choices: [{ labelEn: 'Checking Kenta now.', labelJa: 'Kentaに聞きます。', nextNodeId: 'ren_ok' }]
      },
      ren_ok: { messages: [{ sender: 'partner', time: '16:35', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      kenta_start: {
        messages: [{ sender: 'partner', time: '16:36', delay: 700, en: 'I wasn’t inside at 16:10! I opened my blue umbrella at 16:00 and walked home dry!', ja: '16:10に中になんかいなかったぞ！16:00に青い傘を開いて濡れずに帰ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your blue umbrella is broken in half and CANNOT open! You stayed inside!', labelJa: '【証拠突きつけ】あなたの青い傘は骨が折れて開きません！校舎内に残っていましたね！', requiresEvidence: 'ev_c51_umbrella', nextNodeId: 'kenta_cornered' },
          { labelEn: 'Nice blue umbrella!', labelJa: '素敵な青い傘ですね！', nextNodeId: 'kenta_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, stay dry!', labelJa: '分かりました、濡れないように！', nextNodeId: 'kenta_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kenta_wrong: {
        messages: [{ sender: 'partner', time: '16:37', delay: 650, en: 'Thanks, bye!', ja: 'サンキュー、じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your umbrella CANNOT open!', labelJa: '【証拠突きつけ】待て！お前の傘は壊れて開かないんだぞ！', requiresEvidence: 'ev_c51_umbrella', nextNodeId: 'kenta_cornered' }
        ]
      },
      kenta_cornered: {
        messages: [{ sender: 'partner', time: '16:38', delay: 850, en: 'B-Broken?! I forgot I snapped it this morning...!!', ja: 'お、折れてた！？今朝折ったのを忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #52 ====================
  {
    id: 'case52',
    code: 'CASE #52',
    levelTag: 'junior',
    title: 'The Old Vending Machine',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '体育館前の自販機が壊されお金が盗まれた！「500円玉を入れてお釣りを待っていた」と言う容疑者だが、その古い自販機は500円玉非対応だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking vending machine coins...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing 500-yen coin lie...', transUsed: 0 }
      ]
    },
    hints: [
      '古い自販機には「100円玉と10円玉のみ（100-yen & 10-yen coins ONLY）」と書かれています！500円玉は入りません！',
      'Taro は「500円玉を入れたのに戻ってこないから叩いただけ！」と言い訳します。',
      'そもそも500円玉が入らない機械なので、嘘がバレバレです！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Volleyball Club)' },
      { id: 'ken', name: 'Ken (Basketball Club)' },
      { id: 'taro', name: 'Taro (3rd Year)' }
    ],
    solution: {
      culpritId: 'taro',
      evidenceId: 'ev_c52_coins',
      truthJa: '真犯人は Taro。500円玉非対応の自販機に「500円玉を入れた」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Taro（3年生）\n【決定的証拠】No 500-Yen Coins Sign（500円玉非対応の貼り紙）\n\n【事件の詳しい解説】\n・自販機は100円玉と10円玉専用で500円玉は入らないのに、Taroが「500円玉が詰まったから蹴っただけ」と嘘をつき、窃盗目的の破壊がバレました！'
    },
    evidences: {
      ev_c52_coins: { id: 'ev_c52_coins', title: '100-Yen Only Machine (100円玉専用機)', desc: 'The old vending machine accepts ONLY 100-yen and 10-yen coins—it CANNOT accept 500-yen coins!', descJa: '古い自販機は100円玉・10円玉専用で、500円玉は一切使えない！', source: 'Officer Bob' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'hana', name: 'Hana', role: 'Volleyball Club', avatar: '🏐', unlocked: true, startNodeId: 'hana_start' },
      { id: 'ken', name: 'Ken', role: 'Basketball Club', avatar: '🏀', unlocked: true, startNodeId: 'ken_start' },
      { id: 'taro', name: 'Taro', role: '3rd Year', avatar: '🪙', unlocked: true, startNodeId: 'taro_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:15', delay: 600, en: 'Someone broke open the old vending machine by the gym and stole the coins!', ja: '体育館横の古い自販機が壊されて小銭が盗まれた！' },
          { sender: 'partner', time: '16:15', delay: 750, en: 'Note: That old machine accepts ONLY 100-yen and 10-yen coins (NO 500-yen coins)!', ja: '注意：その古い自販機は「100円玉と10円玉専用（500円玉不可）」だ！' }
        ],
        giveEvidence: 'ev_c52_coins',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! No 500-yen coins fit in it.', labelJa: '了解！500円玉は使えないんですね。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s put a 500-yen coin in!', labelJa: '500円玉を入れてみましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Hana immediately!', labelJa: '今すぐHanaを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:16', delay: 650, en: 'It won’t fit! Question Hana, Ken, and Taro!', ja: '入らないぞ！Hana、Ken、Taroに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:16', delay: 600, en: 'Listen to their excuses!', ja: '言い訳をよく聞いてくれ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'I saw Taro hitting the vending machine with a metal bat at 16:00!', ja: '16:00にTaroが金属バットで自販機を叩いているのを見ました！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Taro!', labelJa: 'ありがとう、Taroに聞いてみます！', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you use a 500-yen coin?', labelJa: '500円玉を使いましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you drink juice?', labelJa: 'ジュースを飲みましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '16:18', delay: 650, en: 'No! Talk to Taro!', ja: '違います！Taroと話してください！' }],
        choices: [{ labelEn: 'Talking to Taro now.', labelJa: 'Taroと話します。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '16:18', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '16:19', delay: 650, en: 'I was inside the gym playing basketball. That machine never takes 500-yen coins!', ja: '体育館でバスケをしていたよ。あの自販機は昔から500円玉が使えないんだ！' }],
        choices: [
          { labelEn: 'Good to know, thanks!', labelJa: '参考になります、ありがとう！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you break the machine?', labelJa: '自販機を壊しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Who won the game?', labelJa: '試合はどちらが勝ちましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '16:20', delay: 650, en: 'Ask Taro why he hit it!', ja: 'なぜ叩いたのかTaroに聞いてくれ！' }],
        choices: [{ labelEn: 'Asking Taro now.', labelJa: 'Taroに聞きます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '16:20', delay: 600, en: 'Go get him!', ja: '追い詰めてくれ！' }], choices: [] },
      taro_start: {
        messages: [{ sender: 'partner', time: '16:21', delay: 700, en: 'I wasn’t stealing! The machine ate my 500-yen coin, so I just hit it to get my 500-yen coin back!', ja: '盗んだんじゃない！自販機が俺の「500円玉」を飲み込んだから取り返そうとして叩いただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] That machine accepts ONLY 100-yen and 10-yen coins! It CANNOT take a 500-yen coin!', labelJa: '【証拠突きつけ】その自販機は100円玉・10円玉専用で500円玉は入りません！嘘ですね！', requiresEvidence: 'ev_c52_coins', nextNodeId: 'taro_cornered' },
          { labelEn: 'Oh no, losing 500 yen hurts!', labelJa: 'うわ、500円失くすのは痛いですね！', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'What drink did you try to buy?', labelJa: '何の飲み物を買おうとしましたか？', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      taro_wrong: {
        messages: [{ sender: 'partner', time: '16:22', delay: 650, en: 'Right?! Totally unfair!', ja: 'だろ！？ひどい話だよな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It CANNOT accept 500-yen coins!', labelJa: '【証拠突きつけ】待て！500円玉はそもそも入らないんだぞ！', requiresEvidence: 'ev_c52_coins', nextNodeId: 'taro_cornered' }
        ]
      },
      taro_cornered: {
        messages: [{ sender: 'partner', time: '16:23', delay: 850, en: 'N-No 500-yen coins?! I didn’t read the sign...!!', ja: 'ご、500円玉不可！？貼り紙を読んでなかった…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #53 ====================
  {
    id: 'case53',
    code: 'CASE #53',
    levelTag: 'junior',
    title: 'The Secret Language Map',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '遠足の宝探しマップが盗まれた！警察が秘密にしていた「フランス語で書かれた地図」という事実をうっかり口走った犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking map secret...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Questioning students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Catching French slip...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob は「盗まれた地図がフランス語（French）で書かれていた」ことを秘密にしています！',
      '普通は日本語か英語だと思うはずです。',
      '「フランス語（French）の地図なんか読めないよ！」と口走った人物が犯人です！'
    ],
    suspects: [
      { id: 'yuka', name: 'Yuka (Class Leader)' },
      { id: 'daiki', name: 'Daiki (2nd Year)' },
      { id: 'leo', name: 'Leo (3rd Year)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c53_french_slip',
      truthJa: '真犯人は Leo。警察が伏せていた「地図がフランス語（French）である」という事実を口走った。',
      detailedSolutionJa:
        '【真犯人】Leo（3年生）\n【決定的証拠】French Map Slip（フランス語の失言）\n\n【事件の詳しい解説】\n・地図の言語（French）は犯人しか知らない秘密でした。Leoが「フランス語の地図なんか盗んでない！」と口を滑らせて犯行が確定しました。'
    },
    evidences: {
      ev_c53_secret: { id: 'ev_c53_secret', title: 'Secret Map Language (秘密の言語)', desc: 'The stolen treasure map was written in FRENCH! Keep this secret!', descJa: '盗まれた宝の地図は「フランス語（French）」で書かれていた。秘密にせよ！', source: 'Officer Bob' },
      ev_c53_french_slip: { id: 'ev_c53_french_slip', title: 'French Map Slip (フランス語失言)', desc: 'Leo shouted "I can’t even read French!" even though nobody told him the map was in French!', descJa: '誰もフランス語と教えていないのにLeoが「フランス語なんか読めない！」と口走った！', source: 'Leo' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yuka', name: 'Yuka', role: 'Class Leader', avatar: '🗺️', unlocked: true, startNodeId: 'yuka_start' },
      { id: 'daiki', name: 'Daiki', role: '2nd Year', avatar: '🧭', unlocked: true, startNodeId: 'daiki_start' },
      { id: 'leo', name: 'Leo', role: '3rd Year', avatar: '🇫🇷', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '14:10', delay: 600, en: 'The treasure hunt map was stolen from the teacher’s desk!', ja: '先生の机から宝探しマップが盗まれた！' },
          { sender: 'partner', time: '14:10', delay: 750, en: 'Secret: The map was written in FRENCH! Do NOT mention "French" to anyone!', ja: '秘密：その地図は「フランス語（FRENCH）」で書かれていた。誰にも言うなよ！' }
        ],
        giveEvidence: 'ev_c53_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "French" secret! Asking Yuka, Daiki, and Leo.', labelJa: '「フランス語」は秘密ですね！3人に聞きます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Should I ask them if they speak French?', labelJa: 'フランス語を話せるか聞きましょうか？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yuka right away!', labelJa: '今すぐYukaを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '14:11', delay: 650, en: 'Don’t mention French!', ja: 'フランス語と言うな！' }],
        choices: [{ labelEn: 'Got it, keeping it secret.', labelJa: '了解、秘密にします。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '14:11', delay: 600, en: 'Watch who mentions the language!', ja: '言語を口走る人物を探せ！' }], choices: [] },
      yuka_start: {
        messages: [{ sender: 'partner', time: '14:12', delay: 650, en: 'I saw Leo near the teacher’s desk during break!', ja: '休み時間に先生の机の近くでLeoを見ました！' }],
        choices: [
          { labelEn: 'Did Leo touch the desk?', labelJa: 'Leoは机に触りましたか？', nextNodeId: 'yuka_ok' },
          { labelEn: 'Can you read French?', labelJa: 'フランス語が読めますか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you steal the map?', labelJa: '地図を盗みましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuka_wrong: {
        messages: [{ sender: 'partner', time: '14:13', delay: 650, en: 'No! Check Leo!', ja: 'いいえ！Leoを確認してください！' }],
        choices: [{ labelEn: 'Did Leo touch the desk?', labelJa: 'Leoは机に触りましたか？', nextNodeId: 'yuka_ok' }]
      },
      yuka_ok: { messages: [{ sender: 'partner', time: '14:13', delay: 650, en: 'Yes, he opened the folder!', ja: 'はい、ファイルを開けていました！' }], advanceChapter: 2, choices: [] },
      daiki_start: {
        messages: [{ sender: 'partner', time: '14:14', delay: 650, en: 'I was outside playing soccer! Leo ran past me looking confused.', ja: '外でサッカーをしていたよ！Leoが困惑した顔で走り抜けていったな。' }],
        choices: [
          { labelEn: 'Good to know, thanks!', labelJa: 'ありがとう！', nextNodeId: 'daiki_ok' },
          { labelEn: 'Did you take the French map?', labelJa: 'フランス語の地図を取りましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Who won soccer?', labelJa: 'サッカーはどちらが勝ちましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      daiki_wrong: {
        messages: [{ sender: 'partner', time: '14:15', delay: 650, en: 'Talk to Leo!', ja: 'Leoと話してみて！' }],
        choices: [{ labelEn: 'Talking to Leo now.', labelJa: 'Leoと話します。', nextNodeId: 'daiki_ok' }]
      },
      daiki_ok: { messages: [{ sender: 'partner', time: '14:15', delay: 600, en: 'Go ask Leo!', ja: 'Leoに聞いてみて！' }], choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '14:16', delay: 700, en: 'I didn’t steal the treasure map! Why would I want it?!', ja: '俺は宝の地図なんて盗んでない！欲しがる理由がないだろ！？' }],
        choices: [
          { labelEn: 'Yuka saw you opening the teacher’s folder!', labelJa: 'Yukaがあなたが先生のファイルを開けているのを見ています！', nextNodeId: 'leo_slip' },
          { labelEn: 'Can you read French?', labelJa: 'フランス語は読めますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, sorry!', labelJa: '分かりました、すみません！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '14:17', delay: 650, en: 'Stop wasting my time!', ja: '時間の無駄だ！' }],
        choices: [{ labelEn: 'Yuka saw you opening the folder!', labelJa: 'ファイルを開けているのを見られていますよ！', nextNodeId: 'leo_slip' }]
      },
      leo_slip: {
        messages: [{ sender: 'partner', time: '14:17', delay: 850, en: 'Fine, I looked—and I threw it away because I can’t read FRENCH!! ...Wait—oops!', ja: '分かったよ、見ただけだ——「フランス語」なんか読めないから捨てたんだ！！……あっ！' }],
        giveEvidence: 'ev_c53_french_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #54 ====================
  {
    id: 'case54',
    code: 'CASE #54',
    levelTag: 'junior',
    title: 'PUSH vs PULL Door',
    difficulty: '🌱 中学英語 (英語標識)',
    summary: '体育館倉庫の扉が壊された！「中から全力で押して（PUSH）出た」と言う容疑者だが、その扉は内側から「引く（PULL）」専用だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking PUSH vs PULL sign...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking gym students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing door direction lie...', transUsed: 0 }
      ]
    },
    hints: [
      '倉庫のドアの内側には大きく「PULL（引く）」と書かれています！外に向かって押しても開きません！',
      'もし「中から押して（pushed from inside）」出ようとしたら、ドアはビクともしないはずです。',
      '「中から押して開けた（pushed the door open）」と嘘をついている人物を見つけましょう！'
    ],
    suspects: [
      { id: 'sara', name: 'Sara (Badminton Club)' },
      { id: 'jin', name: 'Jin (Volleyball Club)' },
      { id: 'mao', name: 'Mao (Gym Helper)' }
    ],
    solution: {
      culpritId: 'jin',
      evidenceId: 'ev_c54_push_lie',
      truthJa: '真犯人は Jin。内側からは「引く（PULL）」専用のドアを「中から押して開けた」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Jin（バレー部）\n【決定的証拠】PUSH vs PULL Lie（ドアの開閉方向の嘘）\n\n【事件の詳しい解説】\n・倉庫のドアは外からはPUSH、中からはPULL（引く）専用でした。\n・Jinは「中に閉じ込められて中から押して開けた」と嘘をつきましたが、中から押しても開かないため外から蹴破ったことがバレました！'
    },
    evidences: {
      ev_c54_pull: { id: 'ev_c54_pull', title: 'PULL-Only Inside Door (内側PULL専用)', desc: 'From INSIDE the storage room, the door ONLY opens by PULLING ("PULL" sign). Pushing does nothing!', descJa: '倉庫の内側からは「PULL（引く）」でしか開かない！押しても開かない！', source: 'Officer Bob' },
      ev_c54_push_lie: { id: 'ev_c54_push_lie', title: 'Pushed From Inside Lie (内側から押した嘘)', desc: 'Jin claimed he "pushed the door open from inside"—impossible on a PULL door!', descJa: 'Jinは「内側から押して開けた」と物理的に不可能な嘘をついた！', source: 'Jin' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'sara', name: 'Sara', role: 'Badminton Club', avatar: '🏸', unlocked: true, startNodeId: 'sara_start' },
      { id: 'mao', name: 'Mao', role: 'Gym Helper', avatar: '🔑', unlocked: true, startNodeId: 'mao_start' },
      { id: 'jin', name: 'Jin', role: 'Volleyball Club', avatar: '🏐', unlocked: true, startNodeId: 'jin_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:15', delay: 600, en: 'The gym storage door lock was smashed, and new rackets are missing!', ja: '体育館倉庫のドアの鍵が壊され、新品のラケットが盗まれた！' },
          { sender: 'partner', time: '16:15', delay: 750, en: 'Clue: Inside the room, the door has a big "PULL" sign—it ONLY opens inward!', ja: '手がかり：部屋の内側には大きな「PULL（引く）」の表示があり、内開き専用だ！' }
        ],
        giveEvidence: 'ev_c54_pull',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So from inside, you MUST pull it—you cannot push it open!', labelJa: 'つまり中からは引くしかなく、押しては開けられないのですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s push it from inside!', labelJa: '中から押してみましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Sara right away!', labelJa: '今すぐSaraを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:16', delay: 650, en: 'It won’t budge! Question Sara, Mao, and Jin.', ja: 'びくともしないぞ！Sara、Mao、Jinに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:16', delay: 600, en: 'Watch who mixes up PUSH and PULL!', ja: 'PUSHとPULLを間違える人物を探せ！' }], choices: [] },
      sara_start: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Those were my badminton rackets! I saw Jin near the storage room!', ja: 'あれは私のバドミントンラケットよ！倉庫の近くでJinを見たわ！' }],
        choices: [
          { labelEn: 'Was Jin inside or outside the storage room?', labelJa: 'Jinは倉庫の中と外どちらにいましたか？', nextNodeId: 'sara_ok' },
          { labelEn: 'Did you break the door?', labelJa: 'ドアを壊しましたか？', nextNodeId: 'sara_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What does PULL mean?', labelJa: 'PULLの意味は何ですか？', nextNodeId: 'sara_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sara_wrong: {
        messages: [{ sender: 'partner', time: '16:18', delay: 650, en: 'It means 引く! Ask Jin what happened!', ja: '「引く」ですよ！Jinに何が起きたか聞いてみてください！' }],
        choices: [{ labelEn: 'Checking Jin now.', labelJa: 'Jinに聞きます。', nextNodeId: 'sara_ok' }]
      },
      sara_ok: { messages: [{ sender: 'partner', time: '16:18', delay: 650, en: 'He ran away from the outside of the door!', ja: 'ドアの外側から走って逃げていきました！' }], advanceChapter: 2, choices: [] },
      mao_start: {
        messages: [{ sender: 'partner', time: '16:19', delay: 650, en: 'Everyone knows the door opens inward from inside ("PULL").', ja: '中からは手前に引く（PULL）ドアだって誰でも知ってるよ。' }],
        choices: [
          { labelEn: 'Thanks for confirming!', labelJa: '確認ありがとう！', nextNodeId: 'mao_ok' },
          { labelEn: 'Did you steal the rackets?', labelJa: 'ラケットを盗みましたか？', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the lock heavy?', labelJa: '鍵は重いですか？', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mao_wrong: {
        messages: [{ sender: 'partner', time: '16:20', delay: 650, en: 'No! Talk to Jin!', ja: '違うよ！Jinと話してみて！' }],
        choices: [{ labelEn: 'Talking to Jin now.', labelJa: 'Jinと話します。', nextNodeId: 'mao_ok' }]
      },
      mao_ok: { messages: [{ sender: 'partner', time: '16:20', delay: 600, en: 'Go ask Jin!', ja: 'Jinに聞いて！' }], choices: [] },
      jin_start: {
        messages: [{ sender: 'partner', time: '16:21', delay: 700, en: 'I got locked inside by accident, so I simply PUSHED the door hard from the inside and broke the lock to get out!', ja: '間違えて中に閉じ込められたんだ！だから「内側からドアを思い切り押して（PUSH）」鍵を壊して出ただけだぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] From inside, that door is PULL-only! Pushing does nothing—you kicked it from OUTSIDE!', labelJa: '【証拠突きつけ】中からは「PULL（引く）」専用です！押しても開きません、外から蹴破ったんですね！', requiresEvidence: 'ev_c54_pull', nextNodeId: 'jin_cornered' },
          { labelEn: 'You must be very strong!', labelJa: 'すごく力持ちなんですね！', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Glad you escaped safely!', labelJa: '無事に出られてよかったですね！', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      jin_wrong: {
        messages: [{ sender: 'partner', time: '16:22', delay: 650, en: 'Yeah, super strong!', ja: 'だろ、怪力なんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! That door is PULL-only from inside!', labelJa: '【証拠突きつけ】待て！中からはPULL専用だ！押して出られるはずがない！', requiresEvidence: 'ev_c54_pull', nextNodeId: 'jin_cornered' }
        ]
      },
      jin_cornered: {
        messages: [{ sender: 'partner', time: '16:23', delay: 850, en: 'P-PULL?! I always mix up PUSH and PULL in English...!!', ja: 'ひ、引く！？英語のPUSHとPULLいつも間違えるんだよ…！！' }],
        giveEvidence: 'ev_c54_push_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #55 ====================
  {
    id: 'case55',
    code: 'CASE #55',
    levelTag: 'junior',
    title: 'The Digital Alarm Clock',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '合宿所で全員が寝坊した！「目覚まし時計の針が3時で止まっていた」と言う容疑者だが、その時計は数字だけのデジタル時計だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking digital clock...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking campers...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing clock hands lie...', transUsed: 0 }
      ]
    },
    hints: [
      '合宿所の時計は「デジタル時計（digital clock）」で、針（hands）はありません！',
      '「時計の長い針と短い針（hands）が止まっていた」という言い訳は完全な作り話です！',
      'デジタル時計に針があると嘘をついた人物を追い詰めましょう。'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Camp Leader)' },
      { id: 'sora', name: 'Sora (2nd Year)' },
      { id: 'kota', name: 'Kota (3rd Year)' }
    ],
    solution: {
      culpritId: 'kota',
      evidenceId: 'ev_c55_hands_lie',
      truthJa: '真犯人は Kota。針のないデジタル時計を見て「短い針が動かなかった」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Kota（3年生）\n【決定的証拠】Clock Hands Lie（時計の針の嘘）\n\n【事件の詳しい解説】\n・合宿所の目覚まし時計は液晶のデジタル時計（digital clock）でした。\n・Kotaは「短い針が止まっていて故障していたから鳴らなかった」と主張しましたが、デジタル時計に針はなく、電池を抜いた犯行がバレました！'
    },
    evidences: {
      ev_c55_digital: { id: 'ev_c55_digital', title: 'Digital Alarm Clock (デジタル時計)', desc: 'The camp alarm clock is 100% DIGITAL—it shows numbers on a screen and has NO clock hands!', descJa: '合宿所の目覚まし時計はデジタル式で、針（hands）は一切ない！', source: 'Officer Bob' },
      ev_c55_hands_lie: { id: 'ev_c55_hands_lie', title: 'Clock Hands Lie (時計の針の嘘)', desc: 'Kota claimed "the clock’s short hand was broken"—impossible on a digital clock!', descJa: 'Kotaは「短い針が壊れていた」とデジタル時計にありえない嘘をついた！', source: 'Kota' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Camp Leader', avatar: '⛺', unlocked: true, startNodeId: 'yui_start' },
      { id: 'sora', name: 'Sora', role: '2nd Year', avatar: '🛌', unlocked: true, startNodeId: 'sora_start' },
      { id: 'kota', name: 'Kota', role: '3rd Year', avatar: '⏰', unlocked: true, startNodeId: 'kota_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '08:15', delay: 600, en: 'Someone turned off the camp’s main alarm clock and stole the breakfast snacks!', ja: '誰かが合宿所の目覚まし時計を止めて、朝食のお菓子を盗んだ！' },
          { sender: 'partner', time: '08:15', delay: 750, en: 'Clue: It is a DIGITAL alarm clock—it shows numbers ONLY and has NO clock hands!', ja: '手がかり：それは「デジタル時計」で、数字だけで針（hands）はないぞ！' }
        ],
        giveEvidence: 'ev_c55_digital',
        advanceChapter: 1,
        choices: [
          { labelEn: 'No hands on a digital clock! Let’s question everyone.', labelJa: 'デジタル時計に針はありませんね！全員に聞いてみます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s wind up the clock hands!', labelJa: '時計の針を回しましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui immediately!', labelJa: '今すぐYuiを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '08:16', delay: 650, en: 'There are NO hands! Ask Yui, Sora, and Kota.', ja: '針はないんだ！Yui、Sora、Kotaに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '08:16', delay: 600, en: 'Watch who mentions clock hands!', ja: '時計の針の話を出す人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '08:17', delay: 650, en: 'I set the digital alarm for 06:30, and someone pulled out the batteries!', ja: '06:30にデジタルアラームをセットしたのに、誰かが電池を抜いたんです！' }],
        choices: [
          { labelEn: 'Who was awake near the clock at 05:00?', labelJa: '05:00に時計の近くで起きていたのは誰ですか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the snacks?', labelJa: 'お菓子を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did the clock hands fall off?', labelJa: '時計の針が落ちましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '08:18', delay: 650, en: 'No hands! Kota was awake at 05:00!', ja: '針はありません！05:00に起きていたのはKotaです！' }],
        choices: [{ labelEn: 'Checking Kota now.', labelJa: 'Kotaに聞きます。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '08:18', delay: 650, en: 'Kota was walking around at 05:00!', ja: 'Kotaが05:00に歩き回っていました！' }], advanceChapter: 2, choices: [] },
      sora_start: {
        messages: [{ sender: 'partner', time: '08:19', delay: 650, en: 'I slept until 08:00 because the alarm never rang! Kota said the clock was broken.', ja: 'アラームが鳴らなかったから8時まで寝ちゃったよ！Kotaが時計が壊れてたって言ってた。' }],
        choices: [
          { labelEn: 'Thanks for telling me!', labelJa: '教えてくれてありがとう！', nextNodeId: 'sora_ok' },
          { labelEn: 'Did you eat the snacks?', labelJa: 'お菓子を食べましたか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you still sleepy?', labelJa: 'まだ眠いですか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sora_wrong: {
        messages: [{ sender: 'partner', time: '08:20', delay: 650, en: 'Talk to Kota!', ja: 'Kotaと話してみて！' }],
        choices: [{ labelEn: 'Talking to Kota now.', labelJa: 'Kotaと話します。', nextNodeId: 'sora_ok' }]
      },
      sora_ok: { messages: [{ sender: 'partner', time: '08:20', delay: 600, en: 'Ask Kota how it "broke"!', ja: 'どうやって「壊れていた」のかKotaに聞いてみて！' }], choices: [] },
      kota_start: {
        messages: [{ sender: 'partner', time: '08:21', delay: 700, en: 'I didn’t touch the batteries! Look—the clock’s short hand and long hand were stuck at 3:00!', ja: '電池なんて抜いてないぞ！時計の長い針と短い針が3時で止まって壊れてたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] That is a DIGITAL clock—it has NO hands! You pulled the batteries!', labelJa: '【証拠突きつけ】あれはデジタル時計なので「針」はありません！電池を抜きましたね！', requiresEvidence: 'ev_c55_digital', nextNodeId: 'kota_cornered' },
          { labelEn: 'Maybe the hands need oil!', labelJa: '針に油が必要なのかも！', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Oh, broken clock hands are annoying.', labelJa: 'ああ、針が壊れるのは困りますね。', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kota_wrong: {
        messages: [{ sender: 'partner', time: '08:22', delay: 650, en: 'Yeah, totally broken!', ja: 'だろ、完全に壊れてたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It’s a DIGITAL clock with NO hands!', labelJa: '【証拠突きつけ】待て！デジタル時計に針はないぞ！', requiresEvidence: 'ev_c55_digital', nextNodeId: 'kota_cornered' }
        ]
      },
      kota_cornered: {
        messages: [{ sender: 'partner', time: '08:23', delay: 850, en: 'D-Digital?! I didn’t even look at the screen... I was hungry at 05:00...!', ja: 'で、デジタル！？画面すら見てなかった…朝5時にお腹が空いてたんだ…！' }],
        giveEvidence: 'ev_c55_hands_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

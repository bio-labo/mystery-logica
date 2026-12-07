// =========================================================
// PACK: High School Pack 3 (CASE #66 - CASE #72)
// 高校標準レベル 最終7事件パック（これで高校標準 30本コンプリート！）
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #66 ====================
  {
    id: 'case66',
    code: 'CASE #66',
    levelTag: 'high',
    title: 'The Mirror Clock 3:00 vs 9:00',
    difficulty: '📘 高校標準 (鏡時計トリック)',
    summary: '防犯カメラに映った「鏡の中の時計」が3時を指していた！しかし鏡に映ったアナログ時計の3時は、現実では9時（09:00）だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 210,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking mirror clock angle...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Converting 3:00 to 9:00...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing 3:00 alibi lie...', transUsed: 1 }
      ]
    },
    hints: [
      '監視カメラは「壁の鏡に映ったアナログ時計」を撮影していました！',
      'アナログ時計で「3時（03:00：長針が12、短針が右の3）」が鏡に映ると、左右反転して「9時（09:00：長針が12、短針が左の9）」に見えます！',
      'つまりカメラに映った「9時」は現実では「3時（03:00）」ではなく、カメラが「3時」なら現実は「9時（09:00）」です！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Store Manager)' },
      { id: 'ken', name: 'Ken (Guard)' },
      { id: 'taiga', name: 'Taiga (Ex-Staff)' }
    ],
    solution: {
      culpritId: 'taiga',
      evidenceId: 'ev_c66_clock_flip',
      truthJa: '真犯人は Taiga。鏡に映った「3時」を現実の3時だと勘違いして「9時のアリバイ」ではなく「3時のアリバイ」を作って自滅した。',
      detailedSolutionJa:
        '【真犯人】Taiga（元スタッフ）\n【決定的証拠】Mirror Clock 3:00 = 9:00（鏡時計の左右反転）\n\n【事件の詳しい解説】\n・鏡の中の時計は「3:00（右向き）」に見えていましたが、鏡反転のため実際の犯行時刻は「9:00（左向き）」でした。Taigaが3:00のアリバイだけを主張したことで犯行がバレました！'
    },
    evidences: {
      ev_c66_clock_flip: { id: 'ev_c66_clock_flip', title: 'Mirror Clock Reflection (鏡時計の反転)', desc: 'The security camera filmed the wall clock IN A MIRROR! Looking like 3:00 in the mirror means real time was 9:00!', descJa: 'カメラは「鏡に映った時計」を撮影！鏡で3:00に見えるのは現実の「9:00」だ！', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Store Manager', avatar: '🏪', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Guard', avatar: '🔦', unlocked: true, startNodeId: 'ken_start' },
      { id: 'taiga', name: 'Taiga', role: 'Ex-Staff', avatar: '🕒', unlocked: true, startNodeId: 'taiga_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '10:30', delay: 600, en: 'Cash was stolen from the jewelry store! The camera filmed the wall clock IN A MIRROR showing 3:00!', ja: '宝石店から現金が盗まれた！カメラは「鏡に映った壁時計」が3:00を指しているのを映している！' },
          { sender: 'partner', time: '10:30', delay: 750, en: 'Wait: In a mirror, 9:00 flips horizontally to look like 3:00! So the real crime happened at 9:00 AM!', ja: '待て：鏡では9:00が左右反転して3:00に見える！つまり実際の犯行時刻は「朝9:00」だ！' }
        ],
        giveEvidence: 'ev_c66_clock_flip',
        advanceChapter: 1,
        choices: [
          { labelEn: '3:00 in mirror = 9:00 in reality! Checking their 9:00 alibis!', labelJa: '鏡の3時＝現実の9時ですね！9時のアリバイを調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'So the crime happened at 3:00 AM!', labelJa: 'つまり深夜3時の犯行ですね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui!', labelJa: 'Yuiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '10:31', delay: 650, en: 'No, 9:00 AM! Question Yui, Ken, and Taiga.', ja: '違う、朝9:00だ！Yui、Ken、Taigaに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '10:31', delay: 600, en: 'Watch who gives a 3:00 alibi instead of 9:00!', ja: '9時ではなく「3時のアリバイ」を語る人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '10:32', delay: 650, en: 'I saw Taiga sneaking around the store at 9:00 AM!', ja: '朝9:00に店の周りをうろつくTaigaを見ました！' }],
        choices: [
          { labelEn: 'Thanks, I will question Taiga!', labelJa: 'ありがとう、Taigaに聞きます！', nextNodeId: 'yui_ok' },
          { labelEn: 'Were you here at 3:00 AM?', labelJa: '深夜3時にいましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you steal the cash?', labelJa: '現金を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '10:33', delay: 650, en: 'No! Talk to Taiga!', ja: 'いいえ！Taigaと話してください！' }],
        choices: [{ labelEn: 'Talking to Taiga now.', labelJa: 'Taigaと話します。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '10:33', delay: 600, en: 'Go ask him!', ja: '聞いてみて！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '10:34', delay: 650, en: 'The store was totally locked at 3:00 AM. The theft definitely happened at 9:00 AM!', ja: '深夜3時は完全に施錠されていたよ。盗みは間違いなく朝9:00に起きたんだ！' }],
        choices: [
          { labelEn: 'Got it, thanks!', labelJa: '了解、ありがとう！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you check the mirror?', labelJa: '鏡を確認しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you sleepy?', labelJa: '眠いですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '10:35', delay: 650, en: 'Confront Taiga!', ja: 'Taigaを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Taiga now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '10:35', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      taiga_start: {
        messages: [{ sender: 'partner', time: '10:36', delay: 700, en: 'Ha! Your camera showed the clock at 3:00 AM! I was sleeping in my bed at 3:00 AM with my roommate!', ja: 'ハハ！カメラの時計は3:00だったんだろ？俺は3:00にはルームメイトと家で寝ていたぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] The camera filmed the clock IN A MIRROR! Mirror 3:00 = Real 9:00 AM!', labelJa: '【証拠突きつけ】カメラは「鏡に映った時計」を撮影していました！鏡の3時は現実の朝9時です！', requiresEvidence: 'ev_c66_clock_flip', nextNodeId: 'taiga_cornered' },
          { labelEn: 'Did you sleep well?', labelJa: 'よく眠れましたか？', nextNodeId: 'taiga_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, 3:00 AM alibi clears you!', labelJa: 'なるほど、3時のアリバイで無実ですね！', nextNodeId: 'taiga_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      taiga_wrong: {
        messages: [{ sender: 'partner', time: '10:37', delay: 650, en: 'Totally cleared!', ja: '完全に無実さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Mirror 3:00 means REAL 9:00 AM!', labelJa: '【証拠突きつけ】待て！鏡の3時は現実の朝9:00だ！', requiresEvidence: 'ev_c66_clock_flip', nextNodeId: 'taiga_cornered' }
        ]
      },
      taiga_cornered: {
        messages: [{ sender: 'partner', time: '10:38', delay: 850, en: 'M-Mirror clock?! I stole it at 9:00 AM and thought the camera said 3:00...!!', ja: 'か、鏡時計！？朝9時に盗んで、カメラが3時だと思ったのに…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #67 ====================
  {
    id: 'case67',
    code: 'CASE #67',
    levelTag: 'high',
    title: 'The "Read" Receipt Trap',
    difficulty: '📘 高校標準 (既読マーク矛盾)',
    summary: 'デザイン室のデータ漏洩事件！「19:00からずっと寝ていてスマホを一切見ていない」と言う社員だが、19:30のDMに既読（Read）がついていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 200,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking DM read receipt...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking 19:30 login...', transUsed: 1 },
        { atSec: 135, chapter: 3, status: 'Exposing sleep lie...', transUsed: 1 }
      ]
    },
    hints: [
      'Yui が 19:30 に送ったメッセージに「Read 19:32（既読）」がついています！',
      'つまり本人が 19:32 にスマホを開いてメッセージを読んだ証拠です！',
      '「19:00から朝まで一度もスマホを触っていない」と嘘をついている人物を追い詰めましょう。'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Manager)' },
      { id: 'leo', name: 'Leo (Designer)' },
      { id: 'sho', name: 'Sho (Coder)' }
    ],
    solution: {
      culpritId: 'sho',
      evidenceId: 'ev_c67_read',
      truthJa: '真犯人は Sho。「19:00から寝ていてスマホを見ていない」と嘘をついたが、19:32に既読がついていた。',
      detailedSolutionJa:
        '【真犯人】Sho（コーダー）\n【決定的証拠】19:32 Read Receipt（19:32の既読記録）\n\n【事件の詳しい解説】\n・19:30にYuiが送ったDMに「Read 19:32」の既読がついていたため、19:00から寝ていたというShoの嘘が完全に崩壊しました！'
    },
    evidences: {
      ev_c67_read: { id: 'ev_c67_read', title: '19:32 Read Receipt (19:32の既読)', desc: 'Yui’s 19:30 DM to Sho shows "Read at 19:32"—proving Sho was awake using his phone!', descJa: '19:30にYuiがShoへ送ったDMに「Read at 19:32（既読）」がついていた！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Cyber Unit', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Manager', avatar: '💬', unlocked: true, startNodeId: 'yui_start' },
      { id: 'leo', name: 'Leo', role: 'Designer', avatar: '🎨', unlocked: true, startNodeId: 'leo_start' },
      { id: 'sho', name: 'Sho', role: 'Coder', avatar: '💻', unlocked: true, startNodeId: 'sho_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:30', delay: 600, en: 'Secret app source code was uploaded to a rival site at 19:35!', ja: '19:35に極秘アプリのソースコードがライバルサイトへ流出した！' },
          { sender: 'partner', time: '20:30', delay: 700, en: 'Ask Yui, Leo, and Sho where they were at 19:30!', ja: 'Yui、Leo、Shoに19:30の居場所を聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking everyone’s 19:30 alibi!', labelJa: '全員の19:30のアリバイを調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Leo immediately!', labelJa: '今すぐLeoを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Turn off the Wi-Fi!', labelJa: 'Wi-Fiを切りましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:31', delay: 650, en: 'Talk to everyone first!', ja: 'まず全員と話してくれ！' }],
        choices: [{ labelEn: 'Asking Yui first.', labelJa: 'まずYuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:31', delay: 600, en: 'Check DM read receipts too!', ja: 'DMの既読履歴も確認してくれ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '20:32', delay: 650, en: 'I sent a message to Sho at 19:30 asking him to lock the server.', ja: '19:30にShoへサーバーをロックするようDMを送りました。' }],
        choices: [
          { labelEn: 'Did Sho read your 19:30 message?', labelJa: 'Shoはあなたの19:30のメッセージを読みましたか？', nextNodeId: 'yui_read' },
          { labelEn: 'Did you leak the code?', labelJa: 'コードを漏らしましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What app do you use?', labelJa: 'どのアプリを使っていますか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '20:33', delay: 650, en: 'Ask if Sho read my 19:30 message!', ja: 'Shoが私のメッセージを読んだか聞いてください！' }],
        choices: [{ labelEn: 'Did Sho read it?', labelJa: 'Shoは読みましたか？', nextNodeId: 'yui_read' }]
      },
      yui_read: {
        messages: [{ sender: 'partner', time: '20:33', delay: 750, en: 'Yes! It shows "Read at 19:32" right on my screen!', ja: 'はい！私の画面にしっかり「19:32 既読（Read at 19:32）」と出ています！' }],
        giveEvidence: 'ev_c67_read',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '20:34', delay: 650, en: 'I was at a family dinner from 19:00 to 20:30. Ask Sho what he was doing!', ja: '19:00〜20:30は家族と夕食だったよ。Shoが何をしていたか聞いてみろ！' }],
        choices: [
          { labelEn: 'Checking Sho now!', labelJa: 'Shoに聞きます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you eat pizza?', labelJa: 'ピザを食べましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you upload the code?', labelJa: 'コードをアップロードしましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '20:35', delay: 650, en: 'Confront Sho!', ja: 'Shoを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Sho now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '20:35', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      sho_start: {
        messages: [{ sender: 'partner', time: '20:36', delay: 700, en: 'I went to bed at 19:00 sharp! I haven’t touched my phone or computer since 19:00!', ja: '19:00きっかりに寝たぞ！19:00からスマホもPCも一度も触っていない！' }],
        choices: [
          { labelEn: '[Present Evidence] Yui’s 19:30 DM shows "Read at 19:32"! You were awake using your phone!', labelJa: '【証拠突きつけ】Yuiの19:30のDMに「19:32 既読」がついています！起きてスマホを見ていましたね！', requiresEvidence: 'ev_c67_read', nextNodeId: 'sho_cornered' },
          { labelEn: 'How many hours do you sleep?', labelJa: '何時間寝ますか？', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sweet dreams!', labelJa: '分かりました、おやすみなさい！', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      sho_wrong: {
        messages: [{ sender: 'partner', time: '20:37', delay: 650, en: 'Zzz... innocent!', ja: 'ぐぅ…無実さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Yui’s DM was Read at 19:32!', labelJa: '【証拠突きつけ】待て！19:32に既読がついているぞ！', requiresEvidence: 'ev_c67_read', nextNodeId: 'sho_cornered' }
        ]
      },
      sho_cornered: {
        messages: [{ sender: 'partner', time: '20:38', delay: 850, en: 'R-Read receipt?! I forgot to turn off read receipts...!!', ja: 'き、既読マーク！？既読通知をオフにするのを忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #68 ====================
  {
    id: 'case68',
    code: 'CASE #68',
    levelTag: 'high',
    title: 'The Exploding Soda Bottle',
    difficulty: '📘 高校標準 (物理矛盾)',
    summary: '文化祭の模擬店でジュースが爆発！「冷蔵庫から静かに持ってきただけ」と言う店員だが、誰も触っていないのに開けた瞬間噴き出した＝誰かが直前に振った証拠！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking carbonated soda...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Checking who shook bottle...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing quiet carry lie...', transUsed: 1 }
      ]
    },
    hints: [
      '炭酸飲料（soda）は振ってからすぐ開けると噴き出しますが、冷蔵庫で2時間放置されたものなら絶対に噴き出しません！',
      '14:00に被害者がペットボトルを開けた瞬間、泡が爆発して衣装が台無しになりました！',
      '「2時間ずっと冷蔵庫に静かに置いてあったものを、振らずにそっと渡しただけ」と言う店員が嘘をついています（実は廊下で走って隠そうとして振ってしまった、あるいはわざと振った）！'
    ],
    suspects: [
      { id: 'yuna', name: 'Yuna (Booth Leader)' },
      { id: 'ken', name: 'Ken (Witness)' },
      { id: 'leo', name: 'Leo (Drink Staff)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c68_shaken',
      truthJa: '真犯人は Leo。2時間静置されていた炭酸ボトルが噴き出したことから、渡す直前に激しく振ったことがバレた。',
      detailedSolutionJa:
        '【真犯人】Leo（ドリンク担当）\n【決定的証拠】Shaken Soda Witness（炭酸を振った目撃）\n\n【事件の詳しい解説】\n・2時間冷蔵庫で静置されたペットボトルは開けても噴き出しません。Kenが「Leoが渡す直前に思い切りボトルを振っていた」のを目撃しており、犯行が確定しました！'
    },
    evidences: {
      ev_c68_shaken: { id: 'ev_c68_shaken', title: 'Shaken Soda Witness (炭酸を振った目撃)', desc: 'Ken saw Leo shaking the soda bottle hard behind the curtain right before handing it over!', descJa: 'KenはLeoがカーテンの裏でボトルを激しく振っているのを目撃した！', source: 'Ken' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Campus Security', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuna', name: 'Yuna', role: 'Booth Leader', avatar: '🥤', unlocked: true, startNodeId: 'yuna_start' },
      { id: 'ken', name: 'Ken', role: 'Witness', avatar: '👀', unlocked: true, startNodeId: 'ken_start' },
      { id: 'leo', name: 'Leo', role: 'Drink Staff', avatar: '🍾', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '14:20', delay: 600, en: 'Someone sabotaged the star singer’s soda bottle—it exploded all over her costume right before the show!', ja: '本番直前に主役歌手の炭酸ボトルが爆発し、衣装が台無しにされた！' },
          { sender: 'partner', time: '14:20', delay: 750, en: 'The bottle had been sitting untouched in the fridge for 2 hours—so someone MUST have shaken it right before 14:00!', ja: 'ボトルは2時間冷蔵庫で静置されていたため、誰かが14:00直前に激しく振ったはずだ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Let’s find out who shook the bottle before 14:00!', labelJa: '14:00前に誰がボトルを振ったか調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Fridge soda always explodes by itself!', labelJa: '冷蔵庫の炭酸は勝手に爆発しますよね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yuna!', labelJa: 'Yunaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '14:21', delay: 650, en: 'No! Question Yuna, Ken, and Leo.', ja: 'しないぞ！Yuna、Ken、Leoに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '14:21', delay: 600, en: 'Talk to Ken and Leo!', ja: 'KenとLeoと話してみてくれ！' }], choices: [] },
      yuna_start: {
        messages: [{ sender: 'partner', time: '14:22', delay: 650, en: 'Only Leo handled the drink bottles behind the curtain!', ja: 'カーテンの裏でドリンクを扱っていたのはLeoだけです！' }],
        choices: [
          { labelEn: 'Thanks, I will check with Ken too.', labelJa: 'ありがとう、Kenにも確認します。', nextNodeId: 'yuna_ok' },
          { labelEn: 'Did you shake the bottle?', labelJa: 'あなたが振りましたか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What flavor was the soda?', labelJa: '何味の炭酸でしたか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuna_wrong: {
        messages: [{ sender: 'partner', time: '14:23', delay: 650, en: 'Ask Ken—he was standing near the curtain!', ja: 'カーテンの近くにいたKenに聞いてみてください！' }],
        choices: [{ labelEn: 'Asking Ken now.', labelJa: 'Kenに聞きます。', nextNodeId: 'yuna_ok' }]
      },
      yuna_ok: { messages: [{ sender: 'partner', time: '14:23', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '14:24', delay: 650, en: 'I was waiting near the booth at 13:58 and saw behind the curtain!', ja: '13:58に屋台の近くで待っていて、カーテンの裏が見えたんだ！' }],
        choices: [
          { labelEn: 'What was Leo doing behind the curtain?', labelJa: 'Leoはカーテンの裏で何をしていましたか？', nextNodeId: 'ken_saw' },
          { labelEn: 'Did you buy a soda?', labelJa: '炭酸を買いましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the show starting?', labelJa: 'ショーは始まりますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '14:25', delay: 650, en: 'Ask what Leo was doing with the bottle!', ja: 'Leoがボトルで何をしていたか聞いてくれ！' }],
        choices: [{ labelEn: 'What was Leo doing with the bottle?', labelJa: 'Leoはボトルで何をしていましたか？', nextNodeId: 'ken_saw' }]
      },
      ken_saw: {
        messages: [{ sender: 'partner', time: '14:25', delay: 750, en: 'Leo was shaking the bottle up and down like crazy for 20 seconds right before handing it out!', ja: 'Leoは渡す直前に20秒間も狂ったようにボトルを上下に振りまくっていたよ！' }],
        giveEvidence: 'ev_c68_shaken',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '14:26', delay: 700, en: 'I didn’t shake it! I gently took it out of the fridge and handed it over without moving it!', ja: '振ってないぞ！冷蔵庫からそっと出して動かさずに渡しただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Ken saw you shaking the bottle hard for 20 seconds behind the curtain!', labelJa: '【証拠突きつけ】Kenがカーテンの裏で20秒間ボトルを激しく振るあなたを目撃しています！', requiresEvidence: 'ev_c68_shaken', nextNodeId: 'leo_cornered' },
          { labelEn: 'Maybe the fridge vibrated!', labelJa: '冷蔵庫が振動したのかも！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, sorry!', labelJa: '分かりました、すみません！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '14:27', delay: 650, en: 'Yeah, blame the fridge!', ja: 'そう、冷蔵庫のせいさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Ken saw you shaking it for 20 seconds!', labelJa: '【証拠突きつけ】待て！20秒間振っていたのを見られているぞ！', requiresEvidence: 'ev_c68_shaken', nextNodeId: 'leo_cornered' }
        ]
      },
      leo_cornered: {
        messages: [{ sender: 'partner', time: '14:28', delay: 850, en: 'K-Ken saw me?! She stole my solo part in the show, so I wanted to ruin her dress...!', ja: 'け、Kenに見られてた！？あいつが俺のソロパートを奪ったから衣装を台無しにしてやりたかったんだ…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #69 ====================
  {
    id: 'case69',
    code: 'CASE #69',
    levelTag: 'high',
    title: 'The Wrong Currency Alibi',
    difficulty: '📘 高校標準 (通貨の矛盾)',
    summary: 'アメリカの空港ショップで売上金が盗まれた！レジ奥に隠されていた秘密の「日本の1万円札」をうっかり口走った犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking register currency...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning suspects...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing yen vs dollar lie...', transUsed: 1 }
      ]
    },
    hints: [
      '事件現場は「ロサンゼルス空港（Los Angeles Airport）」で、レジの中身は米ドル（US Dollars）のみです！',
      '犯人しか知らない秘密：実はレジの奥に「日本の1万円札（10,000-yen bill）」が1枚だけ幸運のお守りとして隠されていました！',
      'Kenji は「レジを開けていない」と言い張りながら、「1万円札なんか盗んでない！」と秘密の日本円を口走ってしまいます！'
    ],
    suspects: [
      { id: 'amy', name: 'Amy (Cashier)' },
      { id: 'ben', name: 'Ben (Cleaner)' },
      { id: 'kenji', name: 'Kenji (Traveler)' }
    ],
    solution: {
      culpritId: 'kenji',
      evidenceId: 'ev_c69_yen_slip',
      truthJa: '真犯人は Kenji。誰も知らないはずのレジ奥の秘密の「1万円札（10,000-yen bill）」をうっかり口にした。',
      detailedSolutionJa:
        '【真犯人】Kenji（旅行者）\n【決定的証拠】10,000-Yen Slip（1万円札の失言）\n\n【事件の詳しい解説】\n・米ドルだけのレジの中に、幸運のお守りとして隠されていた「1万円札」はレジを開けた犯人しか知りませんでした。Kenjiが「ドルも1万円札も盗んでない！」と失言して確定しました！'
    },
    evidences: {
      ev_c69_secret: { id: 'ev_c69_secret', title: 'Secret Yen Bill (秘密の1万円札)', desc: 'Inside the US register was a lucky 10,000-yen bill. Only the thief who opened the register knows it!', descJa: '米国レジの奥に幸運のお守りとして「1万円札」が入っていた。開けた犯人しか知らない！', source: 'Det. Miller' },
      ev_c69_yen_slip: { id: 'ev_c69_yen_slip', title: '10,000-Yen Slip (1万円札の失言)', desc: 'Kenji said "I didn’t touch the 10,000-yen bill!"—revealing he opened the register!', descJa: 'Kenjiは誰も知らないはずの「1万円札には触っていない！」と口走った！', source: 'Kenji' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Airport Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'amy', name: 'Amy', role: 'Cashier', avatar: '💵', unlocked: true, startNodeId: 'amy_start' },
      { id: 'ben', name: 'Ben', role: 'Cleaner', avatar: '🧹', unlocked: true, startNodeId: 'ben_start' },
      { id: 'kenji', name: 'Kenji', role: 'Traveler', avatar: '✈️', unlocked: true, startNodeId: 'kenji_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '14:15', delay: 600, en: 'US dollars were stolen from the Los Angeles Airport gift shop register!', ja: 'ロサンゼルス空港の売店レジから米ドルが盗まれた！' },
          { sender: 'partner', time: '14:15', delay: 750, en: 'Secret: There was a lucky Japanese 10,000-yen bill hidden inside! Do NOT mention "yen"!', ja: '秘密：レジの中に幸運の「日本円1万円札」が入っていた。誰にも「円（yen）」と言うなよ！' }
        ],
        giveEvidence: 'ev_c69_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "10,000 yen" secret! Questioning Amy, Ben, and Kenji.', labelJa: '「1万円札」は秘密ですね！3人に聞きます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Ask them about the 10,000-yen bill!', labelJa: '1万円札について聞きましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Amy!', labelJa: 'Amyを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '14:16', delay: 650, en: 'Keep it secret!', ja: '秘密にしろ！' }],
        choices: [{ labelEn: 'Got it!', labelJa: '了解！', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '14:16', delay: 600, en: 'Watch who mentions Japanese yen!', ja: '日本円を口走る人物を探せ！' }], choices: [] },
      amy_start: {
        messages: [{ sender: 'partner', time: '14:17', delay: 650, en: 'I stepped away for 2 minutes, and Ben saw Kenji behind the counter!', ja: '2分だけ席を外したら、Benがカウンター裏にKenjiがいるのを見たんです！' }],
        choices: [
          { labelEn: 'Thanks, I will talk to Ben and Kenji.', labelJa: 'ありがとう、BenとKenjiに聞きます。', nextNodeId: 'amy_ok' },
          { labelEn: 'Did you steal the yen?', labelJa: '日本円を盗みましたか？', nextNodeId: 'amy_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Is your flight delayed?', labelJa: 'フライトは遅れていますか？', nextNodeId: 'amy_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      amy_wrong: {
        messages: [{ sender: 'partner', time: '14:18', delay: 650, en: 'No! Talk to Ben!', ja: 'いいえ！Benと話してください！' }],
        choices: [{ labelEn: 'Talking to Ben now.', labelJa: 'Benと話します。', nextNodeId: 'amy_ok' }]
      },
      amy_ok: { messages: [{ sender: 'partner', time: '14:18', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 2, choices: [] },
      ben_start: {
        messages: [{ sender: 'partner', time: '14:19', delay: 650, en: 'I saw Kenji closing the register drawer at 14:05!', ja: '14:05にKenjiがレジの引き出しを閉めるのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks for telling me!', labelJa: '教えてくれてありがとう！', nextNodeId: 'ben_ok' },
          { labelEn: 'Did you open the register?', labelJa: 'レジを開けましたか？', nextNodeId: 'ben_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How many dollars were inside?', labelJa: '何ドル入っていましたか？', nextNodeId: 'ben_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ben_wrong: {
        messages: [{ sender: 'partner', time: '14:20', delay: 650, en: 'Confront Kenji!', ja: 'Kenjiを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Kenji now.', labelJa: '問い詰めます。', nextNodeId: 'ben_ok' }]
      },
      ben_ok: { messages: [{ sender: 'partner', time: '14:20', delay: 600, en: 'Go get him!', ja: '追い詰めて！' }], choices: [] },
      kenji_start: {
        messages: [{ sender: 'partner', time: '14:21', delay: 700, en: 'I didn’t open the register! I was just asking for a bag!', ja: '俺はレジを開けてないぞ！袋をもらおうとしただけだ！' }],
        choices: [
          { labelEn: 'Ben saw you closing the register drawer at 14:05!', labelJa: 'Benが14:05にレジの引き出しを閉めるあなたを見ています！', nextNodeId: 'kenji_slip' },
          { labelEn: 'Give back the 10,000 yen!', labelJa: '1万円札を返せ！', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Have a nice flight!', labelJa: '良いフライトを！', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kenji_wrong: {
        messages: [{ sender: 'partner', time: '14:22', delay: 650, en: 'Hey, don’t accuse me without proof!', ja: 'おい、証拠もなく疑うな！' }],
        choices: [{ labelEn: 'Ben saw you closing the register drawer!', labelJa: 'レジの引き出しを閉めるのを見られていますよ！', nextNodeId: 'kenji_slip' }]
      },
      kenji_slip: {
        messages: [{ sender: 'partner', time: '14:22', delay: 850, en: 'Fine, I bumped it shut—but I didn’t steal the dollars or that 10,000-YEN BILL!! ...Wait—oops!', ja: '分かった、ぶつかって閉めただけだ——ドルもあの「1万円札」も盗んでないぞ！！……あっ！' }],
        giveEvidence: 'ev_c69_yen_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #70 ====================
  {
    id: 'case70',
    code: 'CASE #70',
    levelTag: 'high',
    title: 'The Typewriter Ribbon',
    difficulty: '📘 高校標準 (痕跡トリック)',
    summary: '小説家の書斎から原稿が盗まれ、脅迫文が残された！「タイプライターは壊れていて使えない」と言う助手だが、インクリボンに最新の文字が刻まれていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking typewriter ink ribbon...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Reading ribbon text...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing assistant’s lie...', transUsed: 1 }
      ]
    },
    hints: [
      '古いタイプライターは紙に打つと、黒い「インクリボン（ink ribbon）」に同じ文字の跡がくっきり残ります！',
      '犯人は「自分のタイプライターは先週から壊れている」と嘘をついています。',
      'インクリボンを逆再生して読むと、脅迫文と同じ文章が出てきます！'
    ],
    suspects: [
      { id: 'claire', name: 'Claire (Editor)' },
      { id: 'mark', name: 'Mark (Assistant)' },
      { id: 'leo', name: 'Leo (Butler)' }
    ],
    solution: {
      culpritId: 'mark',
      evidenceId: 'ev_c70_ribbon',
      truthJa: '真犯人は助手の Mark。「壊れている」と主張したタイプライターのインクリボンに脅迫文の印字跡が残っていた。',
      detailedSolutionJa:
        '【真犯人】Mark（助手）\n【決定的証拠】Typewriter Ink Ribbon（インクリボンの印字跡）\n\n【事件の詳しい解説】\n・Markのタイプライターの新しいインクリボンに、脅迫文「PAY OR ELSE」がそのまま打ち抜かれた跡が残っており、言い逃れできなくなりました！'
    },
    evidences: {
      ev_c70_ribbon: { id: 'ev_c70_ribbon', title: 'Ink Ribbon Imprint (インクリボン印字跡)', desc: 'Mark’s typewriter ink ribbon clearly shows the exact words of the ransom note!', descJa: 'Markのタイプライターのインクリボンに脅迫文と完全に同じ文字跡が残っていた！', source: 'Claire' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'claire', name: 'Claire', role: 'Editor', avatar: '📖', unlocked: true, startNodeId: 'claire_start' },
      { id: 'leo', name: 'Leo', role: 'Butler', avatar: '🎩', unlocked: true, startNodeId: 'leo_start' },
      { id: 'mark', name: 'Mark', role: 'Assistant', avatar: '⌨️', unlocked: true, startNodeId: 'mark_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:20', delay: 600, en: 'A famous author’s manuscript was stolen and a typed ransom note was left behind!', ja: '有名作家の原稿が盗まれ、タイプライターで打たれた脅迫文が残されていた！' },
          { sender: 'partner', time: '15:20', delay: 750, en: 'Tip: Check the ink ribbon inside anyone’s typewriter—it saves an imprint of every letter typed!', ja: 'ヒント：誰かのタイプライターのインクリボンを確認しろ——打った文字がすべて跡に残るぞ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the ink ribbons with Claire and Leo!', labelJa: 'ClaireとLeoにインクリボンを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Throw away the ink ribbon!', labelJa: 'インクリボンを捨てましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Claire!', labelJa: 'Claireを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:21', delay: 650, en: 'Don’t throw it away! Question Claire, Leo, and Mark.', ja: '捨てるな！Claire、Leo、Markに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:21', delay: 600, en: 'Find the matching ribbon!', ja: '一致するインクリボンを見つけ出せ！' }], choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '15:22', delay: 650, en: 'I checked Mark’s typewriter ribbon while cleaning up!', ja: '片付けの時にMarkのタイプライターのリボンを確認しました！' }],
        choices: [
          { labelEn: 'What was imprinted on Mark’s ribbon?', labelJa: 'Markのリボンに何が印字されていましたか？', nextNodeId: 'claire_rib' },
          { labelEn: 'Did you type the note?', labelJa: 'あなたがメモを打ちましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the novel good?', labelJa: '小説は面白いですか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '15:23', delay: 650, en: 'Ask what was on Mark’s ribbon!', ja: 'Markのリボンに何が残っていたか聞いてください！' }],
        choices: [{ labelEn: 'What was on Mark’s ribbon?', labelJa: 'Markのリボンに何が残っていましたか？', nextNodeId: 'claire_rib' }]
      },
      claire_rib: {
        messages: [{ sender: 'partner', time: '15:23', delay: 750, en: 'The exact words of the ransom note—"PAY OR ELSE"—are stamped right onto Mark’s ink ribbon!', ja: '脅迫文とまったく同じ文字「PAY OR ELSE」がMarkのインクリボンにくっきり残っていました！' }],
        giveEvidence: 'ev_c70_ribbon',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '15:24', delay: 650, en: 'Only Mark had a typewriter in his room. He kept saying it was broken!', ja: '部屋にタイプライターを持っているのはMarkだけです。ずっと壊れていると言い張っていましたが！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Mark!', labelJa: 'ありがとう、Markを問い詰めます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you break it?', labelJa: 'あなたが壊しましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you use a pen?', labelJa: 'ペンを使いますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '15:25', delay: 650, en: 'Confront Mark!', ja: 'Markを問い詰めてください！' }],
        choices: [{ labelEn: 'Confronting Mark now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '15:25', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      mark_start: {
        messages: [{ sender: 'partner', time: '15:26', delay: 700, en: 'I couldn’t have typed that ransom note! My typewriter has been broken for weeks!', ja: '俺が脅迫文を打てるわけないだろ！俺のタイプライターは何週間も前から壊れてるんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your typewriter’s ink ribbon has "PAY OR ELSE" freshly imprinted on it!', labelJa: '【証拠突きつけ】あなたのタイプライターのインクリボンに "PAY OR ELSE" の文字跡が新しく残っています！', requiresEvidence: 'ev_c70_ribbon', nextNodeId: 'mark_cornered' },
          { labelEn: 'Why don’t you buy a computer?', labelJa: 'パソコンを買わないのですか？', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry for asking!', labelJa: '分かりました、すみません！', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      mark_wrong: {
        messages: [{ sender: 'partner', time: '15:27', delay: 650, en: 'Too expensive! Bye!', ja: '高すぎるからな！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your ink ribbon has the exact ransom note words!', labelJa: '【証拠突きつけ】待て！お前のインクリボンに脅迫文の文字跡があるぞ！', requiresEvidence: 'ev_c70_ribbon', nextNodeId: 'mark_cornered' }
        ]
      },
      mark_cornered: {
        messages: [{ sender: 'partner', time: '15:28', delay: 850, en: 'I-Ink ribbon?! I forgot typewriters leave letters on the ribbon...!!', ja: 'い、インクリボン！？リボンに文字跡が残るのを忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #71 ====================
  {
    id: 'case71',
    code: 'CASE #71',
    levelTag: 'high',
    title: 'The Wet Paint Park Bench',
    difficulty: '📘 高校標準 (ペンキ矛盾)',
    summary: '公園の売店荒らし！「1時間ずっと公園のベンチに座っていた」と言う容疑者だが、そのベンチは15:30に緑色のペンキで塗られたばかりだった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking fresh green paint...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Checking suspect’s jeans...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing clean pants lie...', transUsed: 1 }
      ]
    },
    hints: [
      '公園のベンチは15:30に緑色のペンキで塗り直されたばかりで、「WET PAINT」の看板が立っています！',
      'もし本当に15:30〜16:30までそのベンチに座っていたなら、ズボンの後ろが緑色のペンキだらけになるはずです！',
      'しかし容疑者の Shun のジーンズは新品同様に綺麗でペンキが1滴もついていません！'
    ],
    suspects: [
      { id: 'yuna', name: 'Yuna (Park Painter)' },
      { id: 'ken', name: 'Ken (Kiosk Owner)' },
      { id: 'shun', name: 'Shun (Visitor)' }
    ],
    solution: {
      culpritId: 'shun',
      evidenceId: 'ev_c71_clean_jeans',
      truthJa: '真犯人は Shun。塗りたての緑のベンチに「1時間座っていた」と嘘をついたが、ジーンズにペンキが全くついていなかった。',
      detailedSolutionJa:
        '【真犯人】Shun\n【決定的証拠】Clean Jeans vs Wet Bench（ペンキなしのジーンズ）\n\n【事件の詳しい解説】\n・15:30にベンチが緑に塗られたばかりなのに、Shunは「15:30〜16:30までずっと座っていた」と嘘をつきました。ズボンにペンキが一切ないためアリバイが崩壊しました！'
    },
    evidences: {
      ev_c71_clean_jeans: { id: 'ev_c71_clean_jeans', title: 'Wet Bench vs Clean Jeans (ペンキなしのズボン)', desc: 'Yuna painted the bench wet green at 15:30, yet Shun’s jeans had ZERO green paint at 16:30!', descJa: '15:30にベンチを緑ペンキで塗ったのに、16:30のShunのズボンには緑のペンキが一切なかった！', source: 'Yuna' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuna', name: 'Yuna', role: 'Park Painter', avatar: '🖌️', unlocked: true, startNodeId: 'yuna_start' },
      { id: 'ken', name: 'Ken', role: 'Kiosk Owner', avatar: '🌭', unlocked: true, startNodeId: 'ken_start' },
      { id: 'shun', name: 'Shun', role: 'Visitor', avatar: '👖', unlocked: true, startNodeId: 'shun_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '16:40', delay: 600, en: 'The park kiosk cash box was stolen at 16:15!', ja: '16:15に公園の売店のレジ箱が盗まれた！' },
          { sender: 'partner', time: '16:40', delay: 700, en: 'Talk to Yuna, Ken, and Shun!', ja: 'Yuna、Ken、Shunに話を聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking everyone’s alibis now!', labelJa: '全員のアリバイを調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Yuna!', labelJa: 'Yunaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s sit on the bench!', labelJa: 'ベンチに座りましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '16:41', delay: 650, en: 'Wait—check with Yuna first!', ja: '待て——まずYunaに確認してくれ！' }],
        choices: [{ labelEn: 'Checking Yuna now.', labelJa: 'Yunaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '16:41', delay: 600, en: 'Ask Yuna about the park bench!', ja: 'Yunaに公園のベンチについて聞いてくれ！' }], choices: [] },
      yuna_start: {
        messages: [{ sender: 'partner', time: '16:42', delay: 650, en: 'I painted the park bench bright GREEN at 15:30! It is still wet now!', ja: '15:30に公園のベンチを鮮やかな緑に塗ったばかりです！今もまだ乾いていません！' }],
        choices: [
          { labelEn: 'Did Shun have any green paint on his jeans?', labelJa: 'Shunのジーンズに緑のペンキはついていましたか？', nextNodeId: 'yuna_paint' },
          { labelEn: 'Did you steal the cash box?', labelJa: 'レジ箱を盗みましたか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why green?', labelJa: 'なぜ緑色にしたのですか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuna_wrong: {
        messages: [{ sender: 'partner', time: '16:43', delay: 650, en: 'Check Shun’s jeans!', ja: 'Shunのジーンズを見てみてください！' }],
        choices: [{ labelEn: 'Did Shun have paint on his jeans?', labelJa: 'Shunのジーンズにペンキはついていましたか？', nextNodeId: 'yuna_paint' }]
      },
      yuna_paint: {
        messages: [{ sender: 'partner', time: '16:43', delay: 750, en: 'ZERO green paint on Shun’s jeans! Not a single spot!', ja: 'Shunのジーンズには緑のペンキが1滴もついていませんでした！' }],
        giveEvidence: 'ev_c71_clean_jeans',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '16:44', delay: 650, en: 'Shun ran past my kiosk at 16:15! Now he claims he was sitting on the green bench!', ja: '16:15にShunが売店の前を走っていったんだ！今は緑のベンチに座ってたと言い張ってるけど！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Shun!', labelJa: 'ありがとう、Shunを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you paint the bench?', labelJa: 'ベンチを塗りましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you sell hot dogs?', labelJa: 'ホットドッグは売っていますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '16:45', delay: 650, en: 'Confront Shun!', ja: 'Shunを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Shun now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '16:45', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      shun_start: {
        messages: [{ sender: 'partner', time: '16:46', delay: 700, en: 'I couldn’t rob the kiosk at 16:15! I was sitting calmly on the green park bench from 15:30 to 16:30!', ja: '16:15に売店を襲えるわけないだろ！15:30から16:30までずっと緑のベンチに大人しく座っていたんだから！' }],
        choices: [
          { labelEn: '[Present Evidence] That bench was freshly painted wet green at 15:30! Yet your jeans have ZERO paint!', labelJa: '【証拠突きつけ】そのベンチは15:30に緑ペンキで塗られたばかりです！なのにあなたのジーンズには1滴もペンキがありません！', requiresEvidence: 'ev_c71_clean_jeans', nextNodeId: 'shun_cornered' },
          { labelEn: 'Nice clean jeans!', labelJa: '綺麗なジーンズですね！', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Was the bench comfortable?', labelJa: 'ベンチの座り心地はどうでしたか？', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      shun_wrong: {
        messages: [{ sender: 'partner', time: '16:47', delay: 650, en: 'Super clean and comfy!', ja: '超綺麗で快適だったよ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The bench was WET PAINT! Why are your jeans spotless?!', labelJa: '【証拠突きつけ】待て！ベンチはペンキ塗りたてだ！なぜズボンが綺麗なままなんだ！？', requiresEvidence: 'ev_c71_clean_jeans', nextNodeId: 'shun_cornered' }
        ]
      },
      shun_cornered: {
        messages: [{ sender: 'partner', time: '16:48', delay: 850, en: 'W-Wet paint?! I just picked the bench from memory without checking it...!!', ja: 'ぬ、塗りたて！？昔見たベンチを適当にアリバイにしただけだったのに…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #72 ====================
  {
    id: 'case72',
    code: 'CASE #72',
    levelTag: 'high',
    title: 'The 8-Step Staircase',
    difficulty: '📘 高校標準 (段数の矛盾)',
    summary: '古い時計塔の盗難事件！「暗い階段を降りて12段目で転んだ」と言う容疑者だが、その階段は全部で8段しかなかった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Counting tower stairs...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning suspects...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing 12th step lie...', transUsed: 1 }
      ]
    },
    hints: [
      '塔の階段は「全部で8段（only 8 steps total）」しかありません！',
      'Kaito は「12段目（the 12th step）で足を滑らせて捻挫しただけ」と言い訳をします。',
      '8段しかない階段に「12段目」は存在しません！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Tour Guide)' },
      { id: 'ren', name: 'Ren (Guard)' },
      { id: 'kaito', name: 'Kaito (Visitor)' }
    ],
    solution: {
      culpritId: 'kaito',
      evidenceId: 'ev_c72_steps',
      truthJa: '真犯人は Kaito。8段しかない階段で「12段目で転んだ」という物理的に不可能な嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Kaito（訪問者）\n【決定的証拠】8 Steps Total（全8段の階段）\n\n【事件の詳しい解説】\n・8段しかないのに「12段目で転んだ」と嘘をついたKaitoの作り話が崩壊しました！'
    },
    evidences: {
      ev_c72_steps: { id: 'ev_c72_steps', title: '8-Step Staircase (全8段の階段)', desc: 'The clock tower entrance staircase has ONLY 8 steps in total—there is no 12th step!', descJa: '時計塔の入口階段は「全部で8段（ONLY 8 steps）」しかない！12段目は存在しない！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Tour Guide', avatar: '🗼', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ren', name: 'Ren', role: 'Guard', avatar: '🛡️', unlocked: true, startNodeId: 'ren_start' },
      { id: 'kaito', name: 'Kaito', role: 'Visitor', avatar: '🥾', unlocked: true, startNodeId: 'kaito_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '17:10', delay: 600, en: 'An antique pocket watch was stolen from the old clock tower!', ja: '古い時計塔からアンティーク懐中時計が盗まれた！' },
          { sender: 'partner', time: '17:10', delay: 700, en: 'Check the tower structure with Yui, then question Ren and Kaito.', ja: 'Yuiに塔の構造を確認し、RenとKaitoを尋問してくれ。' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking with Yui first!', labelJa: 'まずYuiに確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Ren!', labelJa: 'Renを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Ring the tower bell!', labelJa: '塔の鐘を鳴らそう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '17:11', delay: 650, en: 'Talk to Yui first!', ja: 'まずYuiと話してくれ！' }],
        choices: [{ labelEn: 'Asking Yui now.', labelJa: 'Yuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '17:11', delay: 600, en: 'Pay attention to step counts!', ja: '階段の段数に注目だ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '17:12', delay: 650, en: 'I give tours of this tiny clock tower every day!', ja: '毎日この小さな時計塔のツアーガイドをしています！' }],
        choices: [
          { labelEn: 'How many steps does the tower staircase have?', labelJa: '塔の階段は全部で何段ありますか？', nextNodeId: 'yui_steps' },
          { labelEn: 'Did you steal the pocket watch?', labelJa: '懐中時計を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How old is the tower?', labelJa: '塔は築何年ですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '17:13', delay: 650, en: 'Ask how many steps the staircase has!', ja: '階段が何段あるか聞いてみてください！' }],
        choices: [{ labelEn: 'How many steps does it have?', labelJa: '何段ありますか？', nextNodeId: 'yui_steps' }]
      },
      yui_steps: {
        messages: [{ sender: 'partner', time: '17:13', delay: 750, en: 'It’s very short—ONLY 8 steps in total!', ja: 'とても短くて——全部で「たった8段（ONLY 8 steps）」しかありません！' }],
        giveEvidence: 'ev_c72_steps',
        advanceChapter: 2,
        choices: []
      },
      ren_start: {
        messages: [{ sender: 'partner', time: '17:14', delay: 650, en: 'Kaito jumped out of the ground-floor window at 17:00 and hurt his ankle!', ja: '17:00にKaitoが1階の窓から飛び降りて足首を痛めたんだ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Kaito!', labelJa: 'ありがとう、Kaitoを問い詰めます！', nextNodeId: 'ren_ok' },
          { labelEn: 'Did you push Kaito?', labelJa: 'Kaitoを突き落としましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are there 20 steps?', labelJa: '階段は20段ありますか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '17:15', delay: 650, en: 'Confront Kaito!', ja: 'Kaitoを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Kaito now.', labelJa: '問い詰めます。', nextNodeId: 'ren_ok' }]
      },
      ren_ok: { messages: [{ sender: 'partner', time: '17:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      kaito_start: {
        messages: [{ sender: 'partner', time: '17:16', delay: 700, en: 'I didn’t jump out of any window! I just tripped on the 12th step of the tower staircase while walking down!', ja: '窓からなんて飛び降りてないぞ！塔の階段を降りている途中に「12段目」で足を滑らせただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] That staircase has ONLY 8 steps! There IS no 12th step—you jumped out the window!', labelJa: '【証拠突きつけ】その階段は全部で8段しかありません！12段目は存在せず、窓から飛び降りたんですね！', requiresEvidence: 'ev_c72_steps', nextNodeId: 'kaito_cornered' },
          { labelEn: 'Does your ankle hurt?', labelJa: '足首は痛いですか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Be careful on the 12th step!', labelJa: '12段目は気をつけてくださいね！', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '17:17', delay: 650, en: 'Yeah, totally slippery!', ja: 'ああ、すごく滑りやすかったよ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! There are ONLY 8 steps total!', labelJa: '【証拠突きつけ】待て！階段は全部で8段しかないぞ！', requiresEvidence: 'ev_c72_steps', nextNodeId: 'kaito_cornered' }
        ]
      },
      kaito_cornered: {
        messages: [{ sender: 'partner', time: '17:18', delay: 850, en: 'E-Eight steps?! I guessed a random number...!!', ja: 'は、8段！？適当な段数を言ったらバレたのか…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

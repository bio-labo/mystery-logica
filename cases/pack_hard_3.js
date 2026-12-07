// =========================================================
// PACK: Hard Pack 3 (CASE #83 - CASE #89)
// 本格長編 最終7事件パック（これで全90事件コンプリート！）
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #83 ====================
  {
    id: 'case83',
    code: 'CASE #83',
    levelTag: 'hard',
    title: 'The Thermal Footprints',
    difficulty: '🔥 本格長編 (サーマル足跡)',
    summary: '極秘ラボの金庫が破られた！「監視カメラには誰も映っていない」と思われたが、床のサーマルカメラが「裸足の熱い足跡」を記録していた！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking thermal camera...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Measuring barefoot size...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking glass shield trick...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Cornering Researcher Jin...', transUsed: 2 }
      ]
    },
    hints: [
      '犯人は赤外線サーマルカメラを騙すため「大きなガラス板（glass shield）」を体の前に持って移動しましたが、床に「裸足の熱い足跡（warm footprints）」を残してしまいました！',
      '普通は靴下や靴を履いていれば床に熱い足跡は残りませんが、裸足（barefoot）だったためくっきり映っています！',
      '足跡のサイズ（27cm）と「ガラス板を持って歩いていた目撃」が一致する Jin を追い詰めましょう！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Security)' },
      { id: 'ken', name: 'Ken (Technician)' },
      { id: 'jin', name: 'Jin (Researcher)' }
    ],
    solution: {
      culpritId: 'jin',
      evidenceId: 'ev_c83_thermal',
      truthJa: '真犯人は Jin。ガラス板でサーマルカメラから体を隠したが、裸足の熱い足跡が床に残っていた。',
      detailedSolutionJa:
        '【真犯人】Jin（研究員）\n【決定的証拠】Thermal Barefoot Prints（サーマルカメラの裸足足跡）\n\n【事件の詳しい解説】\n・ガラス板は赤外線を遮るため体は映りませんでしたが、床に残った27cmの裸足の熱痕跡とKenの目撃でJinの犯行が確定しました！'
    },
    evidences: {
      ev_c83_thermal: { id: 'ev_c83_thermal', title: 'Thermal Footprints (サーマル熱足跡)', desc: 'Thermal camera recorded warm 27cm barefoot prints walking behind a glass sheet—matching Jin’s size!', descJa: 'サーマルカメラがガラス板の後ろを歩く27cmの熱い裸足足跡を記録していた！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Lab Security', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Security', avatar: '🌡️', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Technician', avatar: '🔧', unlocked: true, startNodeId: 'ken_start' },
      { id: 'jin', name: 'Jin', role: 'Researcher', avatar: '🦶', unlocked: true, startNodeId: 'jin_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:10', delay: 600, en: 'Secret chip data was stolen from Vault B! Normal cameras saw nothing!', ja: '第2金庫から極秘チップが盗まれた！通常カメラには何も映っていない！' },
          { sender: 'partner', time: '22:10', delay: 750, en: 'Ask Yui to check the floor’s thermal heat camera!', ja: 'Yuiに床のサーマル（熱感知）カメラを確認してくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the thermal heat camera with Yui!', labelJa: 'Yuiにサーマルカメラを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Ken!', labelJa: 'Kenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe the thief was invisible!', labelJa: '透明人間だったのかも！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:11', delay: 650, en: 'Talk to Yui!', ja: 'Yuiと話してくれ！' }],
        choices: [{ labelEn: 'Asking Yui now.', labelJa: 'Yuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:11', delay: 600, en: 'Check heat traces!', ja: '熱の痕跡を調べてくれ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '22:12', delay: 650, en: 'Look at the thermal floor recording! Someone held a glass sheet to block their body heat, BUT...', ja: '床のサーマル映像を見てください！誰かがガラス板で体温を隠しましたが、しかし…' }],
        choices: [
          { labelEn: 'What heat trace was left on the floor?', labelJa: '床にどんな熱の痕跡が残っていましたか？', nextNodeId: 'yui_heat' },
          { labelEn: 'Did you steal the chip?', labelJa: 'チップを盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the floor cold?', labelJa: '床は冷たいですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '22:13', delay: 650, en: 'Ask about the heat footprints!', ja: '熱い足跡について聞いてください！' }],
        choices: [{ labelEn: 'What footprints were left?', labelJa: 'どんな足跡が残っていましたか？', nextNodeId: 'yui_heat' }]
      },
      yui_heat: {
        messages: [{ sender: 'partner', time: '22:13', delay: 800, en: 'Warm 27cm BAREFOOT prints glowed bright red on the floor—and Ken saw Jin carrying a glass sheet barefoot!', ja: '27cmの熱い「裸足の足跡」が真っ赤に光って残っていました！しかもKenが裸足でガラス板を運ぶJinを見ています！' }],
        giveEvidence: 'ev_c83_thermal',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '22:14', delay: 650, en: 'I saw Jin taking off his shoes and carrying a big glass panel toward Vault B!', ja: 'Jinが靴を脱いで大きなガラス板を第2金庫の方へ運ぶのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Jin!', labelJa: 'ありがとう、Jinを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'What size are your shoes?', labelJa: '靴のサイズは何センチですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did Jin carry glass?', labelJa: 'なぜガラスを運んだのですか？', nextNodeId: 'ken_ok' }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '22:15', delay: 650, en: 'Confront Jin!', ja: 'Jinを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Jin now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '22:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      jin_start: {
        messages: [{ sender: 'partner', time: '22:16', delay: 700, en: 'The thermal camera didn’t show my body at all! You have zero proof I was in Vault B!', ja: 'サーマルカメラに俺の体は一切映っていないはずだ！第2金庫にいた証拠なんてゼロだろ！' }],
        choices: [
          { labelEn: '[Present Evidence] Glass blocks body heat, NOT floor heat—you left glowing 27cm barefoot prints behind!', labelJa: '【証拠突きつけ】ガラス板で体温は隠せても床の足跡は隠せません！27cmの裸足の熱足跡がバッチリ残っています！', requiresEvidence: 'ev_c83_thermal', nextNodeId: 'jin_cornered' },
          { labelEn: 'Why were you barefoot?', labelJa: 'なぜ裸足だったのですか？', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, invisible!', labelJa: 'なるほど、映ってないですね！', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      jin_wrong: {
        messages: [{ sender: 'partner', time: '22:17', delay: 650, en: 'Totally invisible!', ja: '完全に透明人間さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your warm 27cm barefoot prints glowed on the floor!', labelJa: '【証拠突きつけ】待て！床に27cmの熱い裸足足跡が残っているぞ！', requiresEvidence: 'ev_c83_thermal', nextNodeId: 'jin_cornered' }
        ]
      },
      jin_cornered: {
        messages: [{ sender: 'partner', time: '22:18', delay: 850, en: 'F-Footprints on the floor?! I took off my shoes to stay quiet and forgot about heat...!!', ja: 'ゆ、床に足跡！？足音を消すために靴を脱いだのに熱の跡を忘れてた…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #84 ====================
  {
    id: 'case84',
    code: 'CASE #84',
    levelTag: 'hard',
    title: 'Reading in Total Darkness',
    difficulty: '🔥 本格長編 (暗闇と活字の矛盾)',
    summary: '停電で真っ暗な地下室で殺人事件！「暗闇の中で落ちてきた新聞の見出しを読んだ」と言う容疑者だが、電気も懐中電灯もない暗闇で活字は読めない！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking blackout darkness...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking flashlight logs...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Testing newspaper reading...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing Roy’s pitch-black lie...', transUsed: 2 }
      ]
    },
    hints: [
      '20:00〜21:00は地下室が停電で「完全な漆黒の闇（100% pitch black）」でした！窓もありません！',
      '容疑者の Roy は「20:30に地下室で、懐中電灯も持たずに手探りでテーブルの新聞の見出しを読んでいた」と言います。',
      '光がゼロの暗闇で印刷された文字（newspaper headline）が読めるわけがありません！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Archivist)' },
      { id: 'ken', name: 'Ken (Electrician)' },
      { id: 'roy', name: 'Roy (Visitor)' }
    ],
    solution: {
      culpritId: 'roy',
      evidenceId: 'ev_c84_dark_lie',
      truthJa: '真犯人は Roy。窓のない完全暗闇の地下室で「明かりなしで新聞の見出しを読んでいた」と不可能な嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Roy（訪問者）\n【決定的証拠】Reading in Pitch Black（暗闇読書の嘘）\n\n【事件の詳しい解説】\n・停電中の窓のない地下室は光ゼロの漆黒の闇。ライトなしで新聞の見出しが読めるはずがなく、嘘がバレました！'
    },
    evidences: {
      ev_c84_dark_lie: { id: 'ev_c84_dark_lie', title: 'Pitch Black Reading Lie (暗闇読書の嘘)', desc: 'The basement has zero windows and was 100% pitch black—Roy couldn’t possibly read a newspaper headline without a light!', descJa: '窓ゼロの地下室は停電で完全な闇だったのに、Royは明かりなしで新聞の見出しを読んだと嘘をついた！', source: 'Ken' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Archivist', avatar: '📰', unlocked: true, startNodeId: 'hana_start' },
      { id: 'ken', name: 'Ken', role: 'Electrician', avatar: '🔌', unlocked: true, startNodeId: 'ken_start' },
      { id: 'roy', name: 'Roy', role: 'Visitor', avatar: '🕶️', unlocked: true, startNodeId: 'roy_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '21:15', delay: 600, en: 'A curator was killed in the windowless basement during a 20:00–21:00 power blackout!', ja: '20:00〜21:00の停電中に、窓のない地下室で学芸員が殺害された！' },
          { sender: 'partner', time: '21:15', delay: 750, en: 'Check with Electrician Ken if ANY light was on in that basement!', ja: '電気技師のKenに地下室に何か明かりがあったか確認してくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking basement lighting with Ken!', labelJa: 'Kenに地下室の照明を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Hana!', labelJa: 'Hanaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe the newspaper glowed in the dark!', labelJa: '新聞が暗闇で光ったのでは！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '21:16', delay: 650, en: 'Talk to Ken and Hana!', ja: 'KenとHanaと話してくれ！' }],
        choices: [{ labelEn: 'Checking Ken now.', labelJa: 'Kenに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '21:16', delay: 600, en: 'Watch who claims to see in pitch darkness!', ja: '漆黒の闇の中で見えたと嘘をつく人物を探せ！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '21:17', delay: 650, en: 'The basement has ZERO windows, and even the emergency lights were dead—100% pitch black from 20:00 to 21:00!', ja: '地下室は窓がゼロで非常灯も切れていました——20:00〜21:00は100%漆黒の闇でしたよ！' }],
        choices: [
          { labelEn: 'So nobody could read text without a flashlight!', labelJa: 'つまり懐中電灯なしでは文字は一切読めませんね！', nextNodeId: 'ken_dark' },
          { labelEn: 'Did you steal the flashlight?', labelJa: '懐中電灯を盗みましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why are there no windows?', labelJa: 'なぜ窓がないのですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '21:18', delay: 650, en: 'Impossible to see anything without a light!', ja: '明かりなしでは何も見えませんよ！' }],
        choices: [{ labelEn: 'Got it, zero visibility!', labelJa: '了解、視界ゼロですね！', nextNodeId: 'ken_dark' }]
      },
      ken_dark: {
        messages: [{ sender: 'partner', time: '21:18', delay: 750, en: 'Exactly! Zero light means nobody could read a printed newspaper!', ja: 'その通りです！光がゼロなので新聞の文字なんて絶対に読めません！' }],
        giveEvidence: 'ev_c84_dark_lie',
        advanceChapter: 2,
        choices: []
      },
      hana_start: {
        messages: [{ sender: 'partner', time: '21:19', delay: 650, en: 'Roy ran upstairs at 20:45! He didn’t even have a flashlight!', ja: '20:45にRoyが階段を駆け上がってきました！懐中電灯も持っていませんでしたよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Roy!', labelJa: 'ありがとう、Royを問い詰めます！', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you read the newspaper?', labelJa: '新聞を読みましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is Roy scared of the dark?', labelJa: 'Royは暗闇が怖いですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '21:20', delay: 650, en: 'Confront Roy!', ja: 'Royを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Roy now.', labelJa: '問い詰めます。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '21:20', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      roy_start: {
        messages: [{ sender: 'partner', time: '21:21', delay: 700, en: 'I had no flashlight, okay? I just sat in the dark basement at 20:30 quietly reading today’s newspaper headline!', ja: '懐中電灯なんて持ってなかったよ！20:30は暗い地下室で大人しく今日の新聞の見出しを読んでいただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The basement has zero windows and was 100% pitch black! You CANNOT read a newspaper in pitch darkness!', labelJa: '【証拠突きつけ】窓ゼロの地下室は100%漆黒の闇でした！明かりなしで新聞の見出しを読めるはずがありません！', requiresEvidence: 'ev_c84_dark_lie', nextNodeId: 'roy_cornered' },
          { labelEn: 'What did the headline say?', labelJa: '見出しには何て書いてありましたか？', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'You have great night vision!', labelJa: 'すごい夜目ですね！', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      roy_wrong: {
        messages: [{ sender: 'partner', time: '21:22', delay: 650, en: 'Like an owl! So I’m cleared!', ja: 'フクロウ並みさ！これで無実だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It was 100% pitch black—you CANNOT read print in zero light!', labelJa: '【証拠突きつけ】待て！光ゼロの完全な闇で活字が読めるわけがない！', requiresEvidence: 'ev_c84_dark_lie', nextNodeId: 'roy_cornered' }
        ]
      },
      roy_cornered: {
        messages: [{ sender: 'partner', time: '21:23', delay: 850, en: 'P-Pitch black?! I forgot there were no windows...!!', ja: 'し、漆黒の闇！？窓がないのを忘れてた…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #85 ====================
  {
    id: 'case85',
    code: 'CASE #85',
    levelTag: 'hard',
    title: 'The Fallen Hourglass',
    difficulty: '🔥 本格長編 (砂時計タイマー)',
    summary: '骨董品店の密室殺人！机の上で横倒しになって止まっていた「30分計の砂時計」の砂の量から、正確な犯行時刻（15:20）を逆算せよ！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking 30-min hourglass...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Calculating sand ratio 2/3...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Pinpointing 15:20 struggle...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing Victor’s 15:00 alibi...', transUsed: 2 }
      ]
    },
    hints: [
      '被害者は「15:00きっかり」に30分計の砂時計をひっくり返しました！',
      '犯人と揉み合った時に砂時計が横に倒れて砂が止まりました——その時、下に落ちていた砂は「全体の3分の2（20分ぶん）」、上に残っていたのは「3分の1（10分ぶん）」でした！',
      'つまり砂時計が倒れた（＝犯行が起きた）のは「15:20」です！15:00のアリバイしか持たない Victor が犯人です！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Clerk)' },
      { id: 'ken', name: 'Ken (Delivery)' },
      { id: 'victor', name: 'Victor (Collector)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c85_sand',
      truthJa: '真犯人は Victor。15:00に始まった30分砂時計が「2/3（20分）落ちた15:20」で倒れて止まっていたことから15:20の犯行がバレた。',
      detailedSolutionJa:
        '【真犯人】Victor（コレクター）\n【決定的証拠】20-Min Sand Ratio（3分の2落ちた砂時計）\n\n【事件の詳しい解説】\n・30分砂時計が15:00に開始され、20分（2/3）落ちた15:20に揉み合いで倒れて停止。15:20に店にいたVictorが犯人でした！'
    },
    evidences: {
      ev_c85_sand: { id: 'ev_c85_sand', title: 'Fallen 30-Min Hourglass (横倒しの砂時計)', desc: 'Started at 15:00, the 30-minute hourglass fell over when 2/3 of the sand (20 minutes) had dropped—pinpointing the struggle at 15:20!', descJa: '15:00開始の30分砂時計が、砂が2/3（20分ぶん）落ちた「15:20」の時点で倒れて止まっていた！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Clerk', avatar: '⏳', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Delivery', avatar: '📦', unlocked: true, startNodeId: 'ken_start' },
      { id: 'victor', name: 'Victor', role: 'Collector', avatar: '🎩', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:45', delay: 600, en: 'An antique shop owner was killed during a struggle! A 30-minute hourglass fell sideways on the desk!', ja: '骨董品店の店主が揉み合いの末に殺された！机の上で30分計の砂時計が横倒しになっている！' },
          { sender: 'partner', time: '15:45', delay: 750, en: 'Ask Clerk Yui when the hourglass was flipped and how much sand dropped!', ja: '店員のYuiに砂時計がいつひっくり返され、どれだけ砂が落ちたか聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the hourglass math with Yui!', labelJa: 'Yuiに砂時計の時刻を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Stand the hourglass back up!', labelJa: '砂時計を元通りに立てましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Arrest Ken!', labelJa: 'Kenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:46', delay: 650, en: 'Don’t touch the evidence! Talk to Yui.', ja: '証拠に触るな！Yuiと話してくれ。' }],
        choices: [{ labelEn: 'Asking Yui now.', labelJa: 'Yuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:46', delay: 600, en: 'Calculate the exact minute it fell!', ja: '倒れた正確な時刻を計算してくれ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '15:47', delay: 650, en: 'The owner ALWAYS flips that 30-minute hourglass at 15:00 sharp! Before I left at 15:05, it was running.', ja: '店主はいつも15:00きっかりにその30分砂時計を返します！私が15:05に出た時は落ちていました。' }],
        choices: [
          { labelEn: 'How much sand dropped before it fell sideways?', labelJa: '横に倒れるまでにどれくらいの砂が落ちていましたか？', nextNodeId: 'yui_sand' },
          { labelEn: 'Did you knock it over?', labelJa: 'あなたが倒しましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How much is the hourglass?', labelJa: '砂時計はいくらですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '15:48', delay: 650, en: 'Ask how much sand dropped!', ja: 'どれだけ砂が落ちたか聞いてください！' }],
        choices: [{ labelEn: 'How much sand had dropped?', labelJa: 'どれくらい砂が落ちていましたか？', nextNodeId: 'yui_sand' }]
      },
      yui_sand: {
        messages: [{ sender: 'partner', time: '15:48', delay: 800, en: 'Exactly 2/3 of the sand (20 minutes worth!) had dropped to the bottom—meaning it fell at 15:20!', ja: 'ちょうど「3分の2（20分ぶん！）」が下に落ちていました——つまり15:20に倒れたということです！' }],
        giveEvidence: 'ev_c85_sand',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '15:49', delay: 650, en: 'I delivered a package at 15:18 and saw Victor entering the shop!', ja: '15:18に荷物を届けた時、Victorが店に入るのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Victor!', labelJa: 'ありがとう、Victorを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you flip the hourglass?', labelJa: '砂時計を返しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What was in the package?', labelJa: '荷物の中身は何でしたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '15:50', delay: 650, en: 'Confront Victor!', ja: 'Victorを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Victor now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '15:50', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      victor_start: {
        messages: [{ sender: 'partner', time: '15:51', delay: 700, en: 'I left the shop before 15:05! At 15:20 I wasn’t even there—prove the struggle happened at 15:20!', ja: '俺は15:05前には店を出たぞ！15:20に争いが起きたなんてどうやって証明するんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The 30-min hourglass flipped at 15:00 fell sideways with 2/3 sand (20 min) dropped—proving 15:20!', labelJa: '【証拠突きつけ】15:00に返された30分砂時計が「2/3（20分ぶん）」落ちた状態で倒れています！まさに15:20です！', requiresEvidence: 'ev_c85_sand', nextNodeId: 'victor_cornered' },
          { labelEn: 'Maybe it stopped at 15:05!', labelJa: '15:05に止まったのかも！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Nice antique shop!', labelJa: '素敵な骨董品店ですね！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '15:52', delay: 650, en: 'Yeah, 15:05!', ja: 'そう、15:05さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! 2/3 of a 30-minute hourglass = 20 minutes = 15:20!', labelJa: '【証拠突きつけ】待て！30分砂時計の2/3＝20分＝15:20だ！', requiresEvidence: 'ev_c85_sand', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '15:53', delay: 850, en: 'H-Hourglass math?! I forgot the sand stops falling when it tips over...!!', ja: 'す、砂時計の計算！？横に倒れたら砂が止まるのを忘れてた…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #86 ====================
  {
    id: 'case86',
    code: 'CASE #86',
    levelTag: 'hard',
    title: 'The Dog Collar Key Trick',
    difficulty: '🔥 本格長編 (ペットの首輪密室)',
    summary: 'マンション3階の密室殺人！鍵は部屋の中から見つかったのに——実は「飼い犬の首輪」に鍵をつけてペットドアから中へ運び込んでいた！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking locked apartment...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking pet flap door...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking dog collar...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing Neighbor’s dog trick...', transUsed: 2 }
      ]
    },
    hints: [
      '部屋は施錠されてたった1本の鍵が部屋の中から見つかりましたが、玄関ドアの下に「小さなペット用ドア（small pet flap）」がついていました！人間は通れませんが小型犬は通れます！',
      '隣の部屋の住人 Leo は、外からその鍵で施錠したあと、細い糸で飼い犬の首輪に鍵をつけてペットドアから中へ送り込み、室内に鍵を落とさせてから犬を呼び戻しました！',
      '管理人の Ken がその瞬間を目撃しています！Ken の証言を Leo に突きつけましょう！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Sister)' },
      { id: 'ken', name: 'Ken (Manager)' },
      { id: 'leo', name: 'Leo (Next-door Neighbor)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c86_dog_key',
      truthJa: '真犯人は隣人の Leo。外から鍵を閉めた後、犬の首輪に鍵を結びつけてペット用ドアから室内に運び込み、密室を偽装した。',
      detailedSolutionJa:
        '【真犯人】Leo（隣人）\n【決定的証拠】Pet Flap & Collar Key（ペットドアと首輪の鍵）\n\n【事件の詳しい解説】\n・外から部屋の鍵で施錠したあと、細い糸で飼い犬の首輪に鍵をつけてペット用ドア（pet flap）から中へ送り込み、部屋の中で鍵を落とさせて犬を呼び戻すことで完全密室を作りました！'
    },
    evidences: {
      ev_c86_dog_key: { id: 'ev_c86_dog_key', title: 'Pet Flap & Dog Collar (ペットドアと首輪)', desc: 'The apartment has a pet flap—and Ken saw Leo putting the room key onto his dog’s collar to drop it inside!', descJa: '玄関下にペット用ドアがあり、KenはLeoが犬の首輪に部屋の鍵をつけて中へ送り込むのを目撃した！', source: 'Ken' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Sister', avatar: '🐕', unlocked: true, startNodeId: 'hana_start' },
      { id: 'ken', name: 'Ken', role: 'Building Manager', avatar: '🔑', unlocked: true, startNodeId: 'ken_start' },
      { id: 'leo', name: 'Leo', role: 'Neighbor', avatar: '🕶️', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:00', delay: 600, en: 'Locked-room murder on the 3rd floor! The ONLY key was found INSIDE the locked room!', ja: '3階で密室殺人！たった1本の鍵が「施錠された部屋の中」で見つかったぞ！' },
          { sender: 'partner', time: '20:00', delay: 750, en: 'Notice anything unusual on the front door? Ask Building Manager Ken!', ja: '玄関のドアに変な設備はないか？管理人のKenに聞いてみてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the front door with Ken!', labelJa: 'Kenに玄関ドアを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Hana!', labelJa: 'Hanaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe the key teleported inside!', labelJa: '鍵がテレポートしたのでは！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:01', delay: 650, en: 'No teleporting! Talk to Ken.', ja: 'テレポートなどない！Kenと話してくれ。' }],
        choices: [{ labelEn: 'Asking Ken now.', labelJa: 'Kenに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:01', delay: 600, en: 'Look for small openings in the door!', ja: 'ドアの小さな隙間を探せ！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '20:02', delay: 650, en: 'There is a small PET FLAP at the bottom of the door—too small for a human, big enough for a small dog!', ja: 'ドアの下に小さな「ペット用ドア（pet flap）」があります！人間は通れませんが小型犬なら通れます！' }],
        choices: [
          { labelEn: 'Did anyone put a dog through that pet flap?', labelJa: '誰かがそのペットドアに犬を通しましたか？', nextNodeId: 'ken_dog' },
          { labelEn: 'Did you crawl through the flap?', labelJa: 'あなたが潜りましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is the door?', labelJa: 'ドアは何色ですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '20:03', delay: 650, en: 'Too small for humans! Ask about Leo’s dog!', ja: '人間は通れません！Leoの犬について聞いてください！' }],
        choices: [{ labelEn: 'What did Leo do with his dog?', labelJa: 'Leoは犬で何をしましたか？', nextNodeId: 'ken_dog' }]
      },
      ken_dog: {
        messages: [{ sender: 'partner', time: '20:03', delay: 800, en: 'I saw Leo tie the key to his dog’s collar with a weak thread, push the dog through the pet flap to drop the key inside, then call the dog back!', ja: 'Leoが鍵を細い糸で犬の首輪につけてペットドアから中へ入れ、部屋の中で鍵を落とさせてから犬を呼び戻すのを見ました！' }],
        giveEvidence: 'ev_c86_dog_key',
        advanceChapter: 2,
        choices: []
      },
      hana_start: {
        messages: [{ sender: 'partner', time: '20:04', delay: 650, en: 'Leo’s little dog always runs right through my brother’s pet flap when Leo whistles!', ja: 'Leoの小型犬は、Leoが口笛を吹くと兄の家のペットドアをすぐ通り抜けるんです！' }],
        choices: [
          { labelEn: 'Thanks, that explains the locked room!', labelJa: 'ありがとう、それで密室の謎が解けました！', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you train the dog?', labelJa: 'あなたが犬を訓練しましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What breed is the dog?', labelJa: '犬種は何ですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '20:05', delay: 650, en: 'Confront Leo!', ja: 'Leoを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Leo now.', labelJa: '問い詰めます。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '20:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '20:06', delay: 700, en: 'The key was INSIDE the locked apartment! Nobody could leave from outside!', ja: '鍵は施錠された部屋の中にあったんだぞ！外から出られるわけないだろ！' }],
        choices: [
          { labelEn: '[Present Evidence] You locked it from outside, then sent your dog through the pet flap to drop the key inside!', labelJa: '【証拠突きつけ】外から施錠した後、ペット用ドアから飼い犬を中へ入れて首輪の鍵を室内に落とさせましたね！', requiresEvidence: 'ev_c86_dog_key', nextNodeId: 'leo_cornered' },
          { labelEn: 'You have a cute dog!', labelJa: '可愛い犬を飼っていますね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'True, locked room!', labelJa: '確かに完全密室ですね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '20:07', delay: 650, en: 'Completely impossible!', ja: '完全に不可能さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! You used your dog and the pet flap to drop the key inside!', labelJa: '【証拠突きつけ】待て！犬とペットドアを使って鍵を中に落としたな！', requiresEvidence: 'ev_c86_dog_key', nextNodeId: 'leo_cornered' }
        ]
      },
      leo_cornered: {
        messages: [{ sender: 'partner', time: '20:08', delay: 850, en: 'K-Ken saw my dog?! I thought the pet flap trick was foolproof...!!', ja: 'け、Kenに犬を見られてた！？ペットドアの密室トリックは完璧だと思ったのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #87 ====================
  {
    id: 'case87',
    code: 'CASE #87',
    levelTag: 'hard',
    title: 'The Ultrasonic Dog Whistle',
    difficulty: '🔥 本格長編 (超音波の罠)',
    summary: 'ペットホテルの金庫盗難事件！番犬が「21:00に突然吠えた」ため全員が21:00の犯行だと思い込んだが、人間には聞こえない「超音波犬笛」の罠だった！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking watchdog barking time...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking ultrasonic whistle...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking 20:30 vs 21:00...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Cornering Trainer Max...', transUsed: 2 }
      ]
    },
    hints: [
      '番犬は侵入者が来た時に吠えたのではなく、21:00に人間には聞こえない「超音波犬笛（ultrasonic dog whistle）」を吹かれて吠えたのです！',
      '実際の犯行は20:30に行われており、21:00にみんなが「番犬が吠えた＝今犯人が来た！」と思い込むようアリバイ工作されました。',
      'ペットトレーナーの Max が21:00に外で超音波犬笛を吹いていた目撃証言を突きつけましょう！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Vet)' },
      { id: 'ken', name: 'Ken (Night Staff)' },
      { id: 'max', name: 'Max (Dog Trainer)' }
    ],
    solution: {
      culpritId: 'max',
      evidenceId: 'ev_c87_whistle',
      truthJa: '真犯人はトレーナーの Max。20:30に犯行を済ませ、21:00に外から超音波犬笛で犬を吠えさせてアリバイを作った。',
      detailedSolutionJa:
        '【真犯人】Max（ドッグトレーナー）\n【決定的証拠】Ultrasonic Dog Whistle（超音波犬笛）\n\n【事件の詳しい解説】\n・人間には無音でも犬には聞こえる超音波犬笛を21:00に吹いて時刻を誤認させたトリック。Yuiの目撃でMaxの工作が暴かれました！'
    },
    evidences: {
      ev_c87_whistle: { id: 'ev_c87_whistle', title: 'Ultrasonic Whistle (超音波犬笛)', desc: 'Yui saw Max blowing a silent ultrasonic dog whistle outside at 21:00—making the guard dog bark on cue!', descJa: 'Yuiの証言：21:00にMaxが外で無音の超音波犬笛を吹き、合図で番犬を吠えさせていた！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Vet', avatar: '🩺', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Night Staff', avatar: '🔦', unlocked: true, startNodeId: 'ken_start' },
      { id: 'max', name: 'Max', role: 'Dog Trainer', avatar: '🐕', unlocked: true, startNodeId: 'max_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '21:30', delay: 600, en: 'Safe theft at the pet hotel! Everyone heard the guard dog bark at 21:00, so they think the crime happened at 21:00.', ja: 'ペットホテルで金庫が襲われた！全員21:00に番犬が吠えるのを聞いたため、21:00の犯行だと思っている。' },
          { sender: 'partner', time: '21:30', delay: 750, en: 'Wait—check with Vet Yui if someone triggered the dog’s barking on purpose!', ja: '待て——獣医のYuiに、誰かがわざと犬を吠えさせた可能性がないか聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking with Vet Yui now!', labelJa: 'Yuiに確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest the guard dog!', labelJa: '番犬を逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Dogs only bark at 21:00!', labelJa: '犬は21:00にしか吠えません！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '21:31', delay: 650, en: 'Talk to Yui!', ja: 'Yuiと話してくれ！' }],
        choices: [{ labelEn: 'Asking Yui now.', labelJa: 'Yuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '21:31', delay: 600, en: 'Look for silent sound tricks!', ja: '無音のトリックを探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '21:32', delay: 650, en: 'At 21:00, I looked out the window and saw Max putting a strange metal tube to his lips...', ja: '21:00に窓の外を見たら、Maxが奇妙な金属の筒を口にくわえて吹くマネをしていて…' }],
        choices: [
          { labelEn: 'What was that silent metal tube?', labelJa: 'その無音の金属の筒は何だったのですか？', nextNodeId: 'yui_whistle' },
          { labelEn: 'Did you steal the safe?', labelJa: '金庫を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the dog okay?', labelJa: '犬は元気ですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '21:33', delay: 650, en: 'Ask what Max was blowing!', ja: 'Maxが何を吹いていたか聞いてください！' }],
        choices: [{ labelEn: 'What was Max blowing?', labelJa: 'Maxは何を吹いていたのですか？', nextNodeId: 'yui_whistle' }]
      },
      yui_whistle: {
        messages: [{ sender: 'partner', time: '21:33', delay: 800, en: 'An ultrasonic dog whistle! Humans hear nothing, so Max stood next to Ken at 21:00 and silently made the dog bark to fake the crime time!', ja: '「超音波犬笛」です！人間には聞こえないので、21:00にKenの横に立ちつつ無音で犬を吠えさせて犯行時刻を偽装したんです！' }],
        giveEvidence: 'ev_c87_whistle',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '21:34', delay: 650, en: 'Yeah! At 21:00, Max was standing right beside me when the dog started barking!', ja: 'ああ！21:00に犬が吠え始めた時、Maxは俺の真横に立っていたんだ！' }],
        choices: [
          { labelEn: 'Did you hear Max blowing a whistle?', labelJa: 'Maxが笛を吹く音は聞こえましたか？', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you bark at the dog?', labelJa: 'あなたが犬に吠えましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where was Max at 20:30?', labelJa: '20:30にMaxはどこにいましたか？', nextNodeId: 'ken_ok' }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '21:35', delay: 650, en: 'Confront Max!', ja: 'Maxを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Max now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '21:35', delay: 600, en: 'I heard zero sound, and Max was missing at 20:30!', ja: '音は全然聞こえなかったし、Maxは20:30には姿が見えなかったな！' }], advanceChapter: 3, choices: [] },
      max_start: {
        messages: [{ sender: 'partner', time: '21:36', delay: 700, en: 'I was standing right next to Ken when the guard dog barked at 21:00! Everyone knows the thief broke in at 21:00!', ja: '21:00に番犬が吠えた時、俺はKenの真横にいたんだぞ！犯人が21:00に入ったのは確実だろ！' }],
        choices: [
          { labelEn: '[Present Evidence] You blew a silent ultrasonic dog whistle at 21:00 to fake the time—after robbing the safe at 20:30!', labelJa: '【証拠突きつけ】20:30に犯行を済ませた後、21:00に無音の超音波犬笛を吹いて時刻を偽装しましたね！', requiresEvidence: 'ev_c87_whistle', nextNodeId: 'max_cornered' },
          { labelEn: 'Dogs bark loudly!', labelJa: '犬は大きな声で吠えますね！', nextNodeId: 'max_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Solid 21:00 alibi!', labelJa: '完璧な21:00のアリバイですね！', nextNodeId: 'max_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      max_wrong: {
        messages: [{ sender: 'partner', time: '21:37', delay: 650, en: 'Rock solid!', ja: '岩のように堅いアリバイさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Yui saw you blowing a silent ultrasonic dog whistle at 21:00!', labelJa: '【証拠突きつけ】待て！21:00に超音波犬笛を吹くのを見られているぞ！', requiresEvidence: 'ev_c87_whistle', nextNodeId: 'max_cornered' }
        ]
      },
      max_cornered: {
        messages: [{ sender: 'partner', time: '21:38', delay: 850, en: 'U-Ultrasonic?! Humans can’t hear it, how did anyone spot me...?!', ja: 'ち、超音波！？人間には聞こえないのにどうしてバレたんだ…！？' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #88 ====================
  {
    id: 'case88',
    code: 'CASE #88',
    levelTag: 'hard',
    title: 'The Two-Way Mirror Room',
    difficulty: '🔥 本格長編 (マジックミラー)',
    summary: '警察署内の証拠品室で盗難！「明るい部屋からマジックミラーの向こうの暗い部屋で誰かが動くのを見た」と言う容疑者の致命的な物理矛盾を突け！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking two-way mirror physics...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking bright vs dark room...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Testing witness claim...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing bright-side lie...', transUsed: 2 }
      ]
    },
    hints: [
      'マジックミラー（two-way mirror）は「暗い部屋 → 明るい部屋」は見えますが、「明るい部屋 → 暗い部屋」はただの鏡（mirror）にしか見えず、向こう側は一切見えません！',
      'Room A は明るく電気がついており、Room B は消灯して真っ暗でした。',
      '「明るい Room A からマジックミラー越しに暗い Room B の中を見た！」と嘘をついた人物を追い詰めましょう！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Clerk)' },
      { id: 'ken', name: 'Ken (Officer)' },
      { id: 'mark', name: 'Mark (IT Contractor)' }
    ],
    solution: {
      culpritId: 'mark',
      evidenceId: 'ev_c88_mirror',
      truthJa: '真犯人は Mark。明るい部屋からマジックミラー越しに「暗い部屋の内部を見た」という物理的に不可能な嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Mark（外部IT業者）\n【決定的証拠】Two-Way Mirror Physics（マジックミラーの法則）\n\n【事件の詳しい解説】\n・明るい側からは鏡にしか見えず、暗い側は一切見えません。Markが暗いRoom Bに侵入したのを隠すため逆の証言をして自滅しました！'
    },
    evidences: {
      ev_c88_mirror: { id: 'ev_c88_mirror', title: 'Two-Way Mirror Law (マジックミラー法則)', desc: 'Room A was bright and Room B was dark! From bright Room A, the two-way mirror acts like a normal mirror—you CANNOT see into dark Room B!', descJa: 'Room Aは明るくRoom Bは真っ暗！明るいRoom Aからはただの鏡に見え、暗いRoom Bの中は絶対に見えない！', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Internal Affairs', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Clerk', avatar: '📋', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Officer', avatar: '🔦', unlocked: true, startNodeId: 'ken_start' },
      { id: 'mark', name: 'Mark', role: 'IT Contractor', avatar: '🪞', unlocked: true, startNodeId: 'mark_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:30', delay: 600, en: 'Evidence vanished from Dark Room B! Between Bright Room A and Dark Room B is a TWO-WAY MIRROR!', ja: '暗いRoom Bから証拠品が消えた！明るいRoom Aと暗いRoom Bの間は「マジックミラー」だ！' },
          { sender: 'partner', time: '20:30', delay: 800, en: 'Physics check: From BRIGHT Room A, you only see your own reflection—you CANNOT see into dark Room B!', ja: '物理確認：明るいRoom Aからは自分の姿が映るだけで、暗いRoom Bの中は一切見えないぞ！' }
        ],
        giveEvidence: 'ev_c88_mirror',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Let’s see who claims to have seen into Dark Room B from Bright Room A!', labelJa: '明るいRoom Aから暗いRoom Bを見たと言う人物を探します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe you can see through it from the bright side!', labelJa: '明るい側から向こうが見えますよね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui!', labelJa: 'Yuiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:31', delay: 650, en: 'No! Bright side sees a mirror! Question Yui, Ken, and Mark.', ja: 'ダメだ！明るい側はただの鏡だ！Yui、Ken、Markに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:31', delay: 600, en: 'Check their statements!', ja: '証言を確認してくれ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '20:32', delay: 650, en: 'Room A’s lights were super bright at 20:00, and Room B was completely dark!', ja: '20:00はRoom Aの電気は煌々とついていて、Room Bは真っ暗でした！' }],
        choices: [
          { labelEn: 'Who was near Room A and Room B at 20:00?', labelJa: '20:00にRoom AとBの近くにいたのは誰ですか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the evidence?', labelJa: '証拠品を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Could you see into Room B?', labelJa: 'Room Bの中が見えましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '20:33', delay: 650, en: 'No! Mark was near those rooms!', ja: 'いいえ！その部屋の近くにいたのはMarkです！' }],
        choices: [{ labelEn: 'Checking Mark now.', labelJa: 'Markに聞きます。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '20:33', delay: 650, en: 'Mark was outside Room B at 20:05!', ja: '20:05にMarkがRoom Bの外にいました！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '20:34', delay: 650, en: 'Mark said he saw a shadow moving inside Room B while standing in bright Room A!', ja: 'Markが「明るいRoom AからRoom Bの中の影を見た」って言ってたぞ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Mark!', labelJa: 'ありがとう、Markを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you turn off Room A?', labelJa: 'Room Aの電気を消しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the mirror broken?', labelJa: '鏡は割れていますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '20:35', delay: 650, en: 'Confront Mark!', ja: 'Markを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Mark now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '20:35', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      mark_start: {
        messages: [{ sender: 'partner', time: '20:36', delay: 700, en: 'I never entered Room B! I was sitting in bright Room A, and through the two-way mirror I saw a masked thief inside dark Room B!', ja: '俺はRoom Bになんか入っていない！明るいRoom Aにいて、マジックミラー越しに暗いRoom Bの中にマスクの泥棒を見たんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] From bright Room A, you CANNOT see into dark Room B—you only see a mirror reflection!', labelJa: '【証拠突きつけ】明るいRoom Aからはただの鏡に見え、暗いRoom Bの中は絶対に見えません！嘘ですね！', requiresEvidence: 'ev_c88_mirror', nextNodeId: 'mark_cornered' },
          { labelEn: 'What mask was the thief wearing?', labelJa: '泥棒はどんなマスクをしていましたか？', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Great witness report!', labelJa: '素晴らしい目撃証言ですね！', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      mark_wrong: {
        messages: [{ sender: 'partner', time: '20:37', delay: 650, en: 'A black mask! Now catch him!', ja: '黒いマスクさ！早く捕まえてくれ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! You CANNOT see into a dark room from the bright side of a two-way mirror!', labelJa: '【証拠突きつけ】待て！明るい側からマジックミラーの暗い側は絶対に見えないぞ！', requiresEvidence: 'ev_c88_mirror', nextNodeId: 'mark_cornered' }
        ]
      },
      mark_cornered: {
        messages: [{ sender: 'partner', time: '20:38', delay: 850, en: 'O-Only one way?! I got the bright and dark sides backwards...!!', ja: 'い、一方向だけ！？明るい側と暗い側を逆に覚えてた…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #89 (GRAND FINALE - 90問目) ====================
  {
    id: 'case89',
    code: 'CASE #89',
    levelTag: 'hard',
    title: 'Grand Finale: Murder at Logica Manor',
    difficulty: '🔥 本格長編 (第90問・最終章)',
    summary: '全90事件の最終章！ロジカ邸の館主が密室で殺害された！12:00 AM/PMの罠・鏡時計・隠し通路を組み合わせた執事の三重トリックを解き明かせ！',
    totalChapters: 5,
    aiProfile: {
      name: 'AI NOVA (Grandmaster)',
      targetSeconds: 310,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Entering Logica Manor...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Checking 12:00 AM vs PM...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Verifying mirror clock lie...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Finding Secret Passage Key...', transUsed: 2 },
        { atSec: 280, chapter: 5, status: 'Solving the Grand Finale...', transUsed: 2 }
      ]
    },
    hints: [
      'ロジカ邸の書斎で館主が殺害されました！まずは Det. Miller から「12:00 AM（深夜0時）」の時刻を確認し、Yui に書斎の暖炉裏を調べてもらいましょう。',
      '執事の Arthur は「12:00 PM（正午）のランチレシート」と「鏡に映った時計が 3:00 だった（実際は 9:00）」と主張しますが、どちらも英語＆鏡の罠で矛盾しています！',
      'さらに Yui が書斎の本棚裏から見つけた「秘密の隠し通路の鍵（Secret Passage Key）」を Arthur に突きつけて、最終事件を完全解決しましょう！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Guest Detective)' },
      { id: 'ken', name: 'Ken (Estate Lawyer)' },
      { id: 'arthur', name: 'Arthur (Head Butler)' }
    ],
    solution: {
      culpritId: 'arthur',
      evidenceId: 'ev_c89_finale_key',
      truthJa: '真犯人は執事の Arthur。英語の12:00 AMと鏡時計3:00の矛盾に加え、書斎と自室を結ぶ隠し通路の鍵で密室殺人を行っていた。',
      detailedSolutionJa:
        '【真犯人】Arthur（執事長）\n【決定的証拠】Secret Passage Key（隠し通路の鍵）\n\n【最終章（CASE #89）総決算の解説】\n1. 深夜0時（12:00 AM）に書斎で館主が殺害される。\n2. Arthurは「鏡に映った時計が3:00だった（実際は9:00）」＋「12:00 PM（正午）のレシート」という二重の嘘をつき、アリバイを偽装。\n3. さらにYuiが書斎の本棚裏からArthurの部屋へ直結する「隠し通路の鍵（Secret Passage Key）」を発見し、密室トリックも完全に崩壊！全90事件コンプリートおめでとうございます！'
    },
    evidences: {
      ev_c89_manor: { id: 'ev_c89_manor', title: 'Logica Manor Report (館の現場報告)', desc: 'Lord Logica was murdered at 12:00 AM (midnight) inside the locked study.', descJa: 'ロジカ卿は深夜0時（12:00 AM）に施錠された書斎で殺害された。', source: 'Det. Miller' },
      ev_c89_finale_key: { id: 'ev_c89_finale_key', title: 'Secret Passage Key (隠し通路の鍵)', desc: 'Yui discovered a hidden passage behind the study bookcase leading straight to Arthur’s room, along with the Secret Passage Key!', descJa: 'Yuiが書斎の本棚裏からArthurの部屋へ直結する隠し通路と「隠し通路の鍵」を発見した！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Chief Inspector', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Guest Detective', avatar: '🕵️‍♀️', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Estate Lawyer', avatar: '📜', unlocked: true, startNodeId: 'ken_start' },
      { id: 'arthur', name: 'Arthur', role: 'Head Butler', avatar: '🎩', unlocked: true, startNodeId: 'arthur_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '00:30', delay: 650, en: 'Welcome to the Grand Finale! Lord Logica was murdered inside his locked study at midnight (12:00 AM)!', ja: '最終章へようこそ！深夜0時（12:00 AM）にロジカ卿が密室の書斎で殺害された！' },
          { sender: 'partner', time: '00:30', delay: 800, en: 'Every trick you learned—timezones, mirrors, and secret clues—is in play tonight. Good luck, Detective!', ja: 'これまで学んだすべてのトリックが今夜試される。健闘を祈る、探偵！' }
        ],
        giveEvidence: 'ev_c89_manor',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Let’s solve this final case together!', labelJa: 'この最後の事件を一緒に解決しましょう！', nextNodeId: 'miller_ok' },
          { labelEn: '12:00 AM means noon, right?', labelJa: '12:00 AM は正午ですよね？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Give up before starting!', labelJa: '始める前に諦めます！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '00:31', delay: 650, en: '12:00 AM is MIDNIGHT! Never give up—talk to Yui, Ken, and Arthur!', ja: '12:00 AMは深夜0時だ！諦めずにYui、Ken、Arthurと話してくれ！' }],
        choices: [{ labelEn: 'Starting the final investigation!', labelJa: '最終捜査を開始します！', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '00:31', delay: 600, en: 'Check Yui’s findings right away!', ja: 'Yuiの発見をすぐ確認してくれ！' }], advanceChapter: 2, choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '00:32', delay: 650, en: 'Detective! I’m inspecting the fireplace wall inside the study!', ja: '探偵！今書斎の暖炉の壁を調べています！' }],
        choices: [
          { labelEn: 'Did you find a hidden passage?', labelJa: '隠し通路が見つかりましたか？', nextNodeId: 'yui_find_key' },
          { labelEn: 'Did you light the fireplace?', labelJa: '暖炉に火をつけましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the mansion haunted?', labelJa: 'お化け屋敷ですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '00:33', delay: 650, en: 'No ghosts! Look behind the fireplace!', ja: '幽霊じゃないわ！暖炉の裏を見て！' }],
        choices: [{ labelEn: 'Check behind the fireplace!', labelJa: '暖炉の裏を調べて！', nextNodeId: 'yui_find_key' }]
      },
      yui_find_key: {
        messages: [{ sender: 'partner', time: '00:33', delay: 850, en: 'BINGO! A hidden passage behind the bookcase connects straight to Arthur’s room—and here is the Secret Passage Key!', ja: 'ビンゴ！本棚の裏の隠し通路がArthurの部屋に直結していて——これが「隠し通路の鍵」です！' }],
        giveEvidence: 'ev_c89_finale_key',
        advanceChapter: 3,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '00:34', delay: 650, en: 'Lord Logica told me tonight he was cutting Arthur out of his will!', ja: '今夜ロジカ卿はArthurを遺産から外すと言っていたんだ！' }],
        choices: [
          { labelEn: 'That gives Arthur a clear motive!', labelJa: 'それでArthurに明確な動機ができますね！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you write the will?', labelJa: '遺言書を書きましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How rich is Lord Logica?', labelJa: 'ロジカ卿はどれくらいお金持ちですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '00:35', delay: 650, en: 'Confront Arthur!', ja: 'Arthurを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Arthur now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '00:35', delay: 600, en: 'Go finish the final case!', ja: '最終事件を決着させてくれ！' }], advanceChapter: 4, choices: [] },
      arthur_start: {
        messages: [{ sender: 'partner', time: '00:36', delay: 700, en: 'Impossible! The study was locked from the inside! For 12:00 AM I have a 12:00 PM lunch receipt—and earlier I even checked the hallway clock in the mirror and saw 3:00! You have no way into that room!', ja: '不可能です！書斎は内側から施錠されており、12:00 AMには昼12:00 PMのレシートがあります——それにさっき廊下の鏡に映った時計も3:00でした！部屋に入る方法などないはずです！' }],
        choices: [
          { labelEn: '[Present Evidence] 12:00 AM is midnight (not 12:00 PM!), 3:00 in a mirror is 9:00, AND we found the Secret Passage Key from your room to the study!', labelJa: '【証拠突きつけ】12:00 AMは深夜0時、鏡の3:00は9:00です！さらにあなたの部屋から書斎へ直結する「隠し通路の鍵」が見つかりました！', requiresEvidence: 'ev_c89_finale_key', nextNodeId: 'arthur_cornered' },
          { labelEn: 'Nice butler suit!', labelJa: '素敵な執事服ですね！', nextNodeId: 'arthur_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, 12:00 PM clears 12:00 AM!', labelJa: 'なるほど、12:00 PMで無実ですね！', nextNodeId: 'arthur_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      arthur_wrong: {
        messages: [{ sender: 'partner', time: '00:37', delay: 650, en: 'Indeed, completely untouchable!', ja: 'ええ、完全に完璧ですから！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! 12:00 AM is MIDNIGHT, mirror 3:00 is 9:00, and we found the Secret Passage Key!', labelJa: '【証拠突きつけ】待て！12:00 AMは深夜0時、鏡の3:00は9:00、そして隠し通路の鍵が見つかったぞ！', requiresEvidence: 'ev_c89_finale_key', nextNodeId: 'arthur_cornered' }
        ]
      },
      arthur_cornered: {
        messages: [{ sender: 'partner', time: '00:38', delay: 950, en: 'T-The Secret Passage Key?! Brilliant deduction, Detective... I surrender! Congratulations on solving all 90 mysteries!', ja: 'か、隠し通路の鍵！？見事な推理です、探偵…降参します！全90事件の完全解決、おめでとうございます！' }],
        advanceChapter: 5,
        choices: []
      }
    }
  }
);

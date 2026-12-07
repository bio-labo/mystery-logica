// =========================================================
// PACK: Hard Pack 2 (CASE #73 - CASE #82)
// 本格長編・二転三転トリック 10事件パック 第2弾
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #73 ====================
  {
    id: 'case73',
    code: 'CASE #73',
    levelTag: 'hard',
    title: 'The Submarine Oxygen Leak',
    difficulty: '🔥 本格長編 (酸素消費の謎)',
    summary: '深海調査艇で乗組員1名が殺害された！酸素が「1人分ではなく2人分の速さ」で減っていたことから、外部犯ではなく艇内に潜む犯人の存在が暴かれる！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking oxygen consumption...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Calculating 2-person breathing rate...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Searching diving locker...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing Dr. Ray’s lie...', transUsed: 2 }
      ]
    },
    hints: [
      '1人だけ乗っていたはずの調査艇なのに、酸素が「2人分（double speed）」のスピードで減っていました！',
      'つまり18:00〜19:00の間、艇内の物置に誰かが隠れて呼吸していたのです！',
      '「18:00〜19:00は潜水艇に入っていない」と嘘をつく Dr. Ray ですが、Capt. Leo が19:02に潜水艇のハッチからこっそり出てくる姿を目撃しています！'
    ],
    suspects: [
      { id: 'capt', name: 'Capt. Leo (Pilot)' },
      { id: 'maya', name: 'Maya (Engineer)' },
      { id: 'ray', name: 'Dr. Ray (Researcher)' }
    ],
    solution: {
      culpritId: 'ray',
      evidenceId: 'ev_c73_oxygen',
      truthJa: '真犯人は Dr. Ray。無人のはずの調査艇に潜み、酸素を2人分消費していたことで潜伏がバレた。',
      detailedSolutionJa:
        '【真犯人】Dr. Ray（研究員）\n【決定的証拠】Double Oxygen Drop（2人分の酸素消費）\n\n【事件の詳しい解説】\n・調査艇の酸素消費量が通常の2倍（1人ではなく2人分）になっていたため、被害者以外にDr. Rayが艇内のロッカーに潜んでいたことが証明されました！'
    },
    evidences: {
      ev_c73_oxygen: { id: 'ev_c73_oxygen', title: 'Double Oxygen Drop (2倍の酸素消費)', desc: 'Oxygen dropped at TWICE the normal rate for 1 person between 18:00 and 19:00—someone else was hiding inside!', descJa: '18:00〜19:00の間、酸素が1人分の「2倍の速さ」で減っていた＝誰かが艇内に隠れていた！', source: 'Maya' },
      ev_c73_capt: { id: 'ev_c73_capt', title: 'Capt. Leo’s Harbor Log (船長のアリバイ)', desc: 'Capt. Leo was in the Harbor Control Room on camera from 17:45 to 19:15.', descJa: 'Leo船長は17:45〜19:15まで港湾管制室でカメラに映っていた。', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Coast Guard', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'capt', name: 'Capt. Leo', role: 'Pilot', avatar: '⚓', unlocked: true, startNodeId: 'capt_start' },
      { id: 'maya', name: 'Maya', role: 'Engineer', avatar: '🔧', unlocked: true, startNodeId: 'maya_start' },
      { id: 'ray', name: 'Dr. Ray', role: 'Researcher', avatar: '🤿', unlocked: true, startNodeId: 'ray_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '19:30', delay: 600, en: 'A diver was found murdered inside the docked mini-submarine at 19:05!', ja: '19:05に停泊中の小型潜水艇の中でダイバーが殺害されていた！' },
          { sender: 'partner', time: '19:30', delay: 750, en: 'Capt. Leo is cleared on Harbor Camera. Ask Maya to check the submarine’s oxygen log!', ja: 'Leo船長は港カメラでシロだ。Mayaに潜水艇の酸素ログを確認してくれ！' }
        ],
        giveEvidence: 'ev_c73_capt',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking oxygen logs with Maya!', labelJa: 'Mayaに酸素ログを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Capt. Leo!', labelJa: 'Leo船長を逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Open all submarine hatches!', labelJa: 'ハッチを全部開けよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '19:31', delay: 650, en: 'Leo is on camera! Talk to Maya and Dr. Ray.', ja: 'Leoはカメラに映っている！MayaとDr. Rayと話してくれ。' }],
        choices: [{ labelEn: 'Checking Maya now.', labelJa: 'Mayaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '19:31', delay: 600, en: 'Check the oxygen consumption rate!', ja: '酸素の消費速度を調べてくれ！' }], choices: [] },
      capt_start: {
        messages: [{ sender: 'partner', time: '19:32', delay: 650, en: 'I saw Dr. Ray sneaking out of the submarine hatch at 19:02!', ja: '19:02にDr. Rayが潜水艇のハッチからこっそり出てくるのを見たぞ！' }],
        choices: [
          { labelEn: 'Thanks, checking with Maya too!', labelJa: 'ありがとう、Mayaにも確認します！', nextNodeId: 'capt_ok' },
          { labelEn: 'Did you dive today?', labelJa: '今日潜りましたか？', nextNodeId: 'capt_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How deep is the sea?', labelJa: '海の深さはどれくらいですか？', nextNodeId: 'capt_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      capt_wrong: {
        messages: [{ sender: 'partner', time: '19:33', delay: 650, en: 'Check Maya’s oxygen data!', ja: 'Mayaの酸素データを見てくれ！' }],
        choices: [{ labelEn: 'Checking Maya now.', labelJa: 'Mayaに聞きます。', nextNodeId: 'capt_ok' }]
      },
      capt_ok: { messages: [{ sender: 'partner', time: '19:33', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 2, choices: [] },
      maya_start: {
        messages: [{ sender: 'partner', time: '19:34', delay: 650, en: 'Look at this submarine computer graph from 18:00 to 19:00!', ja: '18:00〜19:00の潜水艇コンピュータのグラフを見てください！' }],
        choices: [
          { labelEn: 'Why did the oxygen drop so fast?', labelJa: 'なぜこんなに早く酸素が減っているのですか？', nextNodeId: 'maya_oxy' },
          { labelEn: 'Is there an oxygen leak?', labelJa: '酸素漏れですか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you fix the engine?', labelJa: 'エンジンを直しましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '19:35', delay: 650, en: 'Zero leaks! Look at the rate—it’s 2x!', ja: '漏れはゼロです！減り方が2倍なんです！' }],
        choices: [{ labelEn: 'Explain the 2x oxygen drop!', labelJa: '2倍の酸素消費について教えてください！', nextNodeId: 'maya_oxy' }]
      },
      maya_oxy: {
        messages: [{ sender: 'partner', time: '19:35', delay: 800, en: 'No hull leak—the oxygen dropped at TWICE the 1-person rate because TWO people were breathing inside between 18:00 and 19:00!', ja: '漏れはありません——18:00〜19:00の間、艇内で「2人が呼吸していた」ため酸素が2倍の速さで減っていたんです！' }],
        giveEvidence: 'ev_c73_oxygen',
        advanceChapter: 3,
        choices: []
      },
      ray_start: {
        messages: [{ sender: 'partner', time: '19:36', delay: 700, en: 'The victim was totally alone inside that submarine! I never entered the sub between 18:00 and 19:00!', ja: '被害者は潜水艇の中に1人きりだったはずだ！俺は18:00〜19:00に艇内になんか入っていない！' }],
        choices: [
          { labelEn: '[Present Evidence] Oxygen dropped at 2x speed (2 people breathing!), and Capt. Leo saw you leaving at 19:02!', labelJa: '【証拠突きつけ】酸素が2人分の速さで減っており、19:02にハッチから出るのを見られています！', requiresEvidence: 'ev_c73_oxygen', nextNodeId: 'ray_cornered' },
          { labelEn: 'What are you researching?', labelJa: '何を研究しているのですか？', nextNodeId: 'ray_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry!', labelJa: '分かりました、すみません！', nextNodeId: 'ray_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      ray_wrong: {
        messages: [{ sender: 'partner', time: '19:37', delay: 650, en: 'Deep sea fish! Bye!', ja: '深海魚だよ！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Oxygen dropped at 2x rate—someone else was breathing inside!', labelJa: '【証拠突きつけ】待て！酸素が2倍の速さで減っていたんだぞ！', requiresEvidence: 'ev_c73_oxygen', nextNodeId: 'ray_cornered' }
        ]
      },
      ray_cornered: {
        messages: [{ sender: 'partner', time: '19:38', delay: 850, en: 'T-Twice the oxygen rate?! I hid in the diving locker and forgot the sensor records breathing...!!', ja: 'に、2倍の酸素消費！？物置に隠れた時、センサーが呼吸量を記録するのを忘れてた…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #74 ====================
  {
    id: 'case74',
    code: 'CASE #74',
    levelTag: 'hard',
    title: 'The Poisoned Ice Cube',
    difficulty: '🔥 本格長編 (氷の時間差トリック)',
    summary: '高級バーで同じボトルのウイスキーを飲んだ2人のうち1人だけが毒死！生き残った秘書が「氷が溶ける前に一気飲みした」理由とは？',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Testing whisky bottle vs ice...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking drinking speed...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Analyzing melted poison ice...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Cornering Secretary Claire...', transUsed: 2 }
      ]
    },
    hints: [
      'ウイスキーのボトル自体は無毒（clean）で、実は「氷（ice cubes）」の中に毒が仕込まれていました！',
      '秘書の Claire は「同じお酒を飲んだのに私だけ助かった！偶然よ！」と言います。',
      'しかしバーテンダーは「Claire だけが氷が溶ける前の10秒で一気飲みし、社長にはゆっくり飲ませた」のを目撃しています！'
    ],
    suspects: [
      { id: 'sam', name: 'Sam (Bartender)' },
      { id: 'victor', name: 'Victor (Client)' },
      { id: 'claire', name: 'Claire (Secretary)' }
    ],
    solution: {
      culpritId: 'claire',
      evidenceId: 'ev_c74_ice_poison',
      truthJa: '真犯人は秘書の Claire。毒入りの氷を使い、自分は氷が溶ける前に一気飲みして生き残り、社長だけを毒殺した。',
      detailedSolutionJa:
        '【真犯人】Claire（秘書）\n【決定的証拠】Poisoned Ice Cubes（毒入りの氷）\n\n【事件の詳しい解説】\n・ボトルから直接注いだウイスキーには毒がなく、毒は「氷」の中に凍らせてありました。\n・Claireは同じグラスを頼みつつ「10秒で一気飲み」して氷が溶ける前に飲み終え、社長には会話を引き延ばして氷を溶かさせて毒殺しました！'
    },
    evidences: {
      ev_c74_ice_poison: { id: 'ev_c74_ice_poison', title: 'Poison Inside Ice (氷の中の毒)', desc: 'The whisky bottle was clean! The poison was frozen INSIDE the ice cubes—and Claire chugged hers in 10 seconds before any ice melted!', descJa: 'ボトルは無毒！毒は「氷」の中に凍らせてあり、Claireは氷が溶ける前の10秒で一気飲みしていた！', source: 'Sam' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'sam', name: 'Sam', role: 'Bartender', avatar: '🍸', unlocked: true, startNodeId: 'sam_start' },
      { id: 'victor', name: 'Victor', role: 'Client', avatar: '💼', unlocked: true, startNodeId: 'victor_start' },
      { id: 'claire', name: 'Claire', role: 'Secretary', avatar: '🧊', unlocked: true, startNodeId: 'claire_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:00', delay: 600, en: 'A CEO died from poisoned whisky at the Sky Bar—yet his secretary Claire drank from the SAME bottle and survived!', ja: 'スカイバーで社長が毒入りウイスキーで死亡——だが秘書のClaireは同じボトルから飲んだのに無事だ！' },
          { sender: 'partner', time: '22:00', delay: 750, en: 'Lab test: The whisky bottle itself is 100% clean! Ask Sam how the drinks were served!', ja: '検査結果：ウイスキーのボトル自体は100%無毒だった！Samにどう提供したか聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'If the bottle is clean, the poison was in the ICE! Asking Sam.', labelJa: 'ボトルが無毒なら、毒は「氷」ですね！Samに聞きます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe Claire is immune to poison!', labelJa: 'Claireは毒に免疫があるのでは！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Victor!', labelJa: 'Victorを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:01', delay: 650, en: 'Nobody is immune! Talk to Sam, Victor, and Claire.', ja: '免疫などない！Sam、Victor、Claireと話してくれ。' }],
        choices: [{ labelEn: 'Asking Sam now.', labelJa: 'Samに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:01', delay: 600, en: 'Watch who drank fast before the ice melted!', ja: '氷が溶ける前に急いで飲んだ人物を探せ！' }], choices: [] },
      sam_start: {
        messages: [{ sender: 'partner', time: '22:02', delay: 650, en: 'Wait—Claire brought her own "special VIP ice box" for the CEO, and she put ice in BOTH glasses!', ja: '待ってください——Claireが社長用にと「特製氷ボックス」を持ち込み、2人のグラスに氷を入れていたんです！' }],
        choices: [
          { labelEn: 'How did Claire drink her whisky?', labelJa: 'Claireはどうやってウイスキーを飲みましたか？', nextNodeId: 'sam_ice' },
          { labelEn: 'Did you poison the bottle?', labelJa: 'ボトルに毒を入れましたか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How old is the whisky?', labelJa: '何年もののウイスキーですか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sam_wrong: {
        messages: [{ sender: 'partner', time: '22:03', delay: 650, en: 'Ask how fast Claire drank hers!', ja: 'Claireがどれだけ早く飲んだか聞いてください！' }],
        choices: [{ labelEn: 'How fast did Claire drink hers?', labelJa: 'Claireはどれくらい早く飲みましたか？', nextNodeId: 'sam_ice' }]
      },
      sam_ice: {
        messages: [{ sender: 'partner', time: '22:03', delay: 800, en: 'Claire chugged her entire glass in 10 seconds BEFORE the ice melted, while keeping the CEO talking for 20 minutes!', ja: 'Claireは氷が溶ける前の10秒で一気に飲み干し、社長には20分も話し続けて氷を溶かさせていました！' }],
        giveEvidence: 'ev_c74_ice_poison',
        advanceChapter: 2,
        choices: []
      },
      victor_start: {
        messages: [{ sender: 'partner', time: '22:04', delay: 650, en: 'I left at 21:00 before the drinks arrived. Claire knew the CEO was firing her tomorrow!', ja: '飲み物が来る前の21:00に帰ったよ。Claireは明日クビになることを知っていたんだ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Claire!', labelJa: 'ありがとう、Claireを問い詰めます！', nextNodeId: 'victor_ok' },
          { labelEn: 'Did you bring the ice?', labelJa: 'あなたが氷を持ち込みましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What did you drink?', labelJa: '何を飲みましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '22:05', delay: 650, en: 'Confront Claire!', ja: 'Claireを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Claire now.', labelJa: '問い詰めます。', nextNodeId: 'victor_ok' }]
      },
      victor_ok: { messages: [{ sender: 'partner', time: '22:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '22:06', delay: 700, en: 'I drank from the exact same bottle as the CEO! How could I possibly poison him?!', ja: '私も社長とまったく同じボトルから飲んだんですよ！どうやって毒殺できるんですか！？' }],
        choices: [
          { labelEn: '[Present Evidence] The poison was inside YOUR ice cubes! You chugged yours in 10 seconds before it melted!', labelJa: '【証拠突きつけ】毒はあなたが持ち込んだ「氷」の中です！氷が溶ける前の10秒で一気飲みして助かったんですね！', requiresEvidence: 'ev_c74_ice_poison', nextNodeId: 'claire_cornered' },
          { labelEn: 'Lucky you survived!', labelJa: '助かって幸運でしたね！', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you like the whisky?', labelJa: 'ウイスキーは美味しかったですか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '22:07', delay: 650, en: 'Yes, pure luck!', ja: 'ええ、ただの幸運です！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The poison was frozen in YOUR ice cubes!', labelJa: '【証拠突きつけ】待て！毒はあなたの氷の中に凍らせてあったんだ！', requiresEvidence: 'ev_c74_ice_poison', nextNodeId: 'claire_cornered' }
        ]
      },
      claire_cornered: {
        messages: [{ sender: 'partner', time: '22:08', delay: 850, en: 'I-Ice cubes?! You figured out why I drank it so fast...!!', ja: 'こ、氷！？どうしてあんなに早く飲み干したか見抜いたの…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #75 ====================
  {
    id: 'case75',
    code: 'CASE #75',
    levelTag: 'hard',
    title: 'The Fake Left-Handed Note',
    difficulty: '🔥 本格長編 (利き手とインク擦れ)',
    summary: '左利きの社長の書斎で遺書が見つかった！しかし万年筆の「インクの擦れ方（smudge）」から、右利きの犯人が偽造したことが暴かれる！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Inspecting fountain pen ink...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking left vs right hand...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking smudge marks...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing fake suicide note...', transUsed: 2 }
      ]
    },
    hints: [
      '横書きの英語を万年筆で左から右へ書く時、**左利き（left-handed）**の人は書いたばかりのインクの上を左手でこすってしまいます（ink smudges）！',
      '逆に**右利き（right-handed）**の人が書くと、手は常に乾いた右側にあるためインクの擦れが一切つきません！',
      '生粋の左利きだった社長の遺書に「インクの擦れがゼロ」だったことから、右利きの秘書または部下による偽造と判明します！'
    ],
    suspects: [
      { id: 'yuka', name: 'Yuka (Left-handed Maid)' },
      { id: 'leo', name: 'Leo (Right-handed Partner)' },
      { id: 'ken', name: 'Ken (Driver)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c75_smudge',
      truthJa: '真犯人は右利きの Leo。左利きの社長になりすまして遺書を書いたが、左利き特有のインク擦れがなかった。',
      detailedSolutionJa:
        '【真犯人】Leo（右利きの共同経営者）\n【決定的証拠】Right-Handed Ink Test（利き手とインク擦れの矛盾）\n\n【事件の詳しい解説】\n・左利きの社長が万年筆で英語を書くと必ず手がインクを擦りますが、遺書は完璧に綺麗で擦れがゼロでした。右利きのLeoが偽造したことが確定しました！'
    },
    evidences: {
      ev_c75_smudge: { id: 'ev_c75_smudge', title: 'Zero Ink Smudges (インク擦れゼロ)', desc: 'The victim was left-handed and ALWAYS smudged fountain pen ink—yet the "suicide note" has ZERO smudges (written by a right-handed person)!', descJa: '左利きの被害者が万年筆で書くと必ず擦れるのに、遺書に擦れがゼロ＝右利きが偽造した！', source: 'Det. Miller' },
      ev_c75_leo: { id: 'ev_c75_leo', title: 'Leo’s Right Hand (Leoは右利き)', desc: 'Yuka confirmed Leo is right-handed and was alone in the study at 21:00!', descJa: 'Yukaの証言：Leoは右利きで、21:00に書斎に一人でいた！', source: 'Yuka' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Forensics', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuka', name: 'Yuka', role: 'Maid', avatar: '🖋️', unlocked: true, startNodeId: 'yuka_start' },
      { id: 'ken', name: 'Ken', role: 'Driver', avatar: '🚗', unlocked: true, startNodeId: 'ken_start' },
      { id: 'leo', name: 'Leo', role: 'Partner', avatar: '💼', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:00', delay: 600, en: 'A CEO was found dead with a handwritten English "suicide note" written in fountain pen!', ja: '万年筆で書かれた英語の「遺書」とともに社長が死亡しているのが見つかった！' },
          { sender: 'partner', time: '22:00', delay: 800, en: 'Oddity: The CEO was LEFT-handed (always smudging wet ink), yet this note has ZERO ink smudges—it was written by a RIGHT-handed person!', ja: '奇妙な点：社長は「左利き」で万年筆だと必ずインクが擦れるのに、この遺書には擦れがゼロ＝右利きの人間が書いたぞ！' }
        ],
        giveEvidence: 'ev_c75_smudge',
        advanceChapter: 1,
        choices: [
          { labelEn: 'A right-handed killer forged the note! Checking everyone’s dominant hand.', labelJa: '右利きの犯人が偽造しましたね！全員の利き手を調べます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe he suddenly became right-handed!', labelJa: '急に右利きになったのかも！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yuka because she is left-handed!', labelJa: '左利きのYukaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:01', delay: 650, en: 'Look for a RIGHT-handed suspect! Talk to Yuka, Ken, and Leo.', ja: '「右利き」の容疑者を探せ！Yuka、Ken、Leoと話してくれ。' }],
        choices: [{ labelEn: 'Checking Yuka first.', labelJa: 'まずYukaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:01', delay: 600, en: 'Find out who is right-handed and entered the study!', ja: '右利きで書斎に入った人物を探せ！' }], choices: [] },
      yuka_start: {
        messages: [{ sender: 'partner', time: '22:02', delay: 650, en: 'I’m left-handed like the boss—my hand always smudges fountain pen ink! Leo is right-handed and was in the study at 21:00!', ja: '私も社長と同じ左利きだから万年筆はいつも擦れます！Leoは右利きで、21:00に書斎にいました！' }],
        choices: [
          { labelEn: 'Did Leo know the boss was left-handed?', labelJa: 'Leoは社長が左利きだと知っていましたか？', nextNodeId: 'yuka_info' },
          { labelEn: 'Did you forge the note?', labelJa: '遺書を偽造しましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What pen did you use?', labelJa: 'どのペンを使いましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuka_wrong: {
        messages: [{ sender: 'partner', time: '22:03', delay: 650, en: 'If I wrote it, there would be smudges! Confront Leo!', ja: '私が書いたらインクが擦れるはず！Leoを問い詰めて！' }],
        choices: [{ labelEn: 'Did Leo know he was left-handed?', labelJa: 'Leoは左利きだと知っていましたか？', nextNodeId: 'yuka_info' }]
      },
      yuka_info: {
        messages: [{ sender: 'partner', time: '22:03', delay: 700, en: 'Leo never paid attention to small details like that!', ja: 'Leoはそういう細かいことを全く気にしない人です！' }],
        giveEvidence: 'ev_c75_leo',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '22:04', delay: 650, en: 'I was washing the car from 20:30 to 21:30. Leo was arguing with the boss inside!', ja: '20:30〜21:30は洗車していたよ。中でLeoが社長と口論していたな！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Leo!', labelJa: 'ありがとう、Leoを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Are you left-handed?', labelJa: '左利きですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the car clean?', labelJa: '車は綺麗になりましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '22:05', delay: 650, en: 'Confront Leo!', ja: 'Leoを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Leo now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '22:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '22:06', delay: 700, en: 'It was clearly a suicide! Look how neat and clean the handwriting is!', ja: '明らかに自殺だよ！筆跡がどれだけ綺麗で汚れ一つないか見てみろよ！' }],
        choices: [
          { labelEn: '[Present Evidence] Too clean! The left-handed CEO ALWAYS smudged ink—only a RIGHT-handed person like you wrote it!', labelJa: '【証拠突きつけ】綺麗すぎるのが証拠です！左利きの社長なら必ずインクが擦れます——書いたのは右利きのあなたですね！', requiresEvidence: 'ev_c75_smudge', nextNodeId: 'leo_cornered' },
          { labelEn: 'Very neat handwriting!', labelJa: '本当に綺麗な字ですね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'How sad!', labelJa: '悲しいですね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '22:07', delay: 650, en: 'Yeah, totally neat!', ja: 'だろ、完璧に綺麗さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Left-handed writers smudge ink—a RIGHT-handed person forged this!', labelJa: '【証拠突きつけ】待て！左利きならインクが擦れる——右利きが偽造したな！', requiresEvidence: 'ev_c75_smudge', nextNodeId: 'leo_cornered' }
        ]
      },
      leo_cornered: {
        messages: [{ sender: 'partner', time: '22:08', delay: 850, en: 'I-Ink smudges?! I tried so hard to copy his handwriting...!!', ja: 'い、インク擦れ！？あんなに筆跡を真似したのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #76 ====================
  {
    id: 'case76',
    code: 'CASE #76',
    levelTag: 'hard',
    title: 'The International Date Line',
    difficulty: '🔥 本格長編 (日付変更線)',
    summary: '国際線の機内殺人！「日付変更線を越えながら機内Wi-Fiでメールを送っていた」と言う容疑者だが、その便のWi-Fiは完全に故障していた！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking flight route...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Analyzing Date Line jump...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking passenger manifest...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing date lie...', transUsed: 2 }
      ]
    },
    hints: [
      '東京からハワイ（ホノルル）へ飛行機で飛ぶと、日付変更線（International Date Line）を越えるため「日付が1日戻ります」！',
      '2月10日に東京を出発すると、ホノルル到着は「2月9日」または「2月10日の朝」になります！',
      'さらに、機内Wi-Fiが完全に故障していた便なのに「機内からメールした」と嘘をついている人物（または日付を間違えた人物）を追い詰めましょう！'
    ],
    suspects: [
      { id: 'attendant', name: 'Mina (Flight Attendant)' },
      { id: 'victor', name: 'Victor (Passenger)' },
      { id: 'ken', name: 'Ken (Passenger)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c76_wifi_down',
      truthJa: '真犯人は Victor。機内Wi-Fiが故障中だったのに「機内でメールを送っていた」と嘘をつき、日付変更線の時差を悪用しようとした。',
      detailedSolutionJa:
        '【真犯人】Victor（乗客）\n【決定的証拠】Broken Plane Wi-Fi（機内Wi-Fi故障）\n\n【事件の詳しい解説】\n・Victorは日付変更線の時差トリックを悪用して送信時刻を偽装しようとしましたが、そもそもその便の機内Wi-Fiが全便故障で繋がらなかったため嘘が完全に崩壊しました！'
    },
    evidences: {
      ev_c76_wifi_down: { id: 'ev_c76_wifi_down', title: 'Plane Wi-Fi Outage (機内Wi-Fi故障)', desc: 'Mina confirmed the airplane’s Wi-Fi was 100% offline the entire flight—ZERO emails could be sent in flight!', descJa: 'Minaの証言：その便の機内Wi-Fiは飛行中100%故障しており、1通もメール送信できなかった！', source: 'Mina' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Sky Marshal', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'attendant', name: 'Mina', role: 'Flight Attendant', avatar: '✈️', unlocked: true, startNodeId: 'attendant_start' },
      { id: 'ken', name: 'Ken', role: 'Passenger', avatar: '🧳', unlocked: true, startNodeId: 'ken_start' },
      { id: 'victor', name: 'Victor', role: 'Passenger', avatar: '💻', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '12:00', delay: 600, en: 'A passenger was poisoned mid-flight from Tokyo to Honolulu!', ja: '東京発ホノルル行きの機内で乗客が毒殺された！' },
          { sender: 'partner', time: '12:00', delay: 750, en: 'Check with Flight Attendant Mina about the cabin systems and alibis!', ja: '客室乗務員のMinaに機内システムと乗客の状況を聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Asking Mina about the flight now!', labelJa: 'Minaにフライト状況を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Open the plane door mid-air!', labelJa: '空中で飛行機のドアを開けましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Arrest Ken!', labelJa: 'Kenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '12:01', delay: 650, en: 'Don’t do that! Talk to Mina, Ken, and Victor.', ja: 'やるな！Mina、Ken、Victorと話してくれ。' }],
        choices: [{ labelEn: 'Talking to Mina now.', labelJa: 'Minaと話します。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '12:01', delay: 600, en: 'Check if anyone claims to have used the internet mid-flight!', ja: '飛行中にネットを使ったと言う者がいないか確認してくれ！' }], choices: [] },
      attendant_start: {
        messages: [{ sender: 'partner', time: '12:02', delay: 650, en: 'Welcome aboard, Detective. We had a technical issue on this flight...', ja: 'お疲れ様です、探偵。この便には技術的なトラブルがありまして…' }],
        choices: [
          { labelEn: 'What technical issue happened on this flight?', labelJa: 'この便でどんなトラブルがありましたか？', nextNodeId: 'attendant_wifi' },
          { labelEn: 'Did you poison the food?', labelJa: '機内食に毒を入れましたか？', nextNodeId: 'attendant_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What is the flight time?', labelJa: '飛行時間は何時間ですか？', nextNodeId: 'attendant_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      attendant_wrong: {
        messages: [{ sender: 'partner', time: '12:03', delay: 650, en: 'No! Ask about the plane’s Wi-Fi system!', ja: '違います！機内Wi-Fiについて聞いてください！' }],
        choices: [{ labelEn: 'How was the plane Wi-Fi?', labelJa: '機内Wi-Fiはどうでしたか？', nextNodeId: 'attendant_wifi' }]
      },
      attendant_wifi: {
        messages: [{ sender: 'partner', time: '12:03', delay: 800, en: 'Our satellite Wi-Fi antenna broke before takeoff! Nobody could send a single email mid-flight!', ja: '離陸前に衛星Wi-Fiアンテナが故障しました！飛行中、誰一人として1通もメール送信できなかったんです！' }],
        giveEvidence: 'ev_c76_wifi_down',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '12:04', delay: 650, en: 'I slept the whole flight. Victor kept tapping on a timed-out laptop trying to fake something!', ja: 'ずっと寝ていたよ。Victorがパソコンをカタカタ打って何か細工していたな！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Victor!', labelJa: 'ありがとう、Victorを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you use the Wi-Fi?', labelJa: 'Wi-Fiを使いましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you cross the Date Line?', labelJa: '日付変更線を越えましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '12:05', delay: 650, en: 'Wi-Fi was dead! Confront Victor!', ja: 'Wi-Fiは死んでたよ！Victorを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Victor now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '12:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      victor_start: {
        messages: [{ sender: 'partner', time: '12:06', delay: 700, en: 'I wasn’t near the victim! I was in my seat sending live emails over the plane Wi-Fi across the Date Line!', ja: '被害者の近くになんかいなかった！席で日付変更線を越えながら機内Wi-Fiでライブメールを送っていたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The plane’s satellite Wi-Fi was 100% broken the entire flight! You couldn’t send any emails!', labelJa: '【証拠突きつけ】機内Wi-Fiは離陸前から100%故障していました！メール送信は不可能です！', requiresEvidence: 'ev_c76_wifi_down', nextNodeId: 'victor_cornered' },
          { labelEn: 'How fast was the Wi-Fi?', labelJa: 'Wi-Fiの速度は速かったですか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, good email alibi!', labelJa: 'なるほど、いいメールのアリバイですね！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '12:07', delay: 650, en: 'Blazing fast! So I’m cleared!', ja: '爆速だったよ！これで無実だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The plane Wi-Fi was completely broken!', labelJa: '【証拠突きつけ】待て！機内Wi-Fiは完全に故障していたんだぞ！', requiresEvidence: 'ev_c76_wifi_down', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '12:08', delay: 850, en: 'B-Broken?! I just changed my laptop clock and saved a fake draft...!!', ja: 'こ、故障！？パソコンの時計をいじって偽装の下書きを作ったのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #77 ====================
  {
    id: 'case77',
    code: 'CASE #77',
    levelTag: 'hard',
    title: 'The Midnight Pollen Clue',
    difficulty: '🔥 本格長編 (夜咲き花粉)',
    summary: '植物学者が殺害された！「昼の14:00に倒れた」と見せかけた犯人だが、被害者の袖から検出された「深夜にしか咲かない花（月下美人）の花粉」が嘘を暴く！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Inspecting rare flower pollen...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking bloom time 23:00...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking noon vs midnight alibi...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Cornering Assistant Roy...', transUsed: 2 }
      ]
    },
    hints: [
      '被害者の靴と袖についた珍しい花粉は「月下美人（Moonflower）」のもので、この花は「深夜23:00〜2:00」にしか咲きません！',
      '犯人は被害者の腕時計を14:00で止めて「昼の14:00の事件」に見せかけました。',
      '助手の Roy は「昼の14:00は銀行にいた」と主張しますが、真の犯行時刻は花粉がついた深夜23:00です！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Botanist)' },
      { id: 'leo', name: 'Leo (Guard)' },
      { id: 'roy', name: 'Roy (Assistant)' }
    ],
    solution: {
      culpritId: 'roy',
      evidenceId: 'ev_c77_moonflower',
      truthJa: '真犯人は助手の Roy。時計を14:00に偽装したが、被害者についた「深夜しか咲かない花の花粉」で23:00の犯行が暴かれた。',
      detailedSolutionJa:
        '【真犯人】Roy（助手）\n【決定的証拠】Midnight Moonflower Pollen（深夜咲き花粉）\n\n【事件の詳しい解説】\n・月下美人は深夜23:00〜2:00にしか開花せず花粉を出さないため、14:00の時計は偽装であり、23:00に温室にいたRoyが犯人だと確定しました！'
    },
    evidences: {
      ev_c77_moonflower: { id: 'ev_c77_moonflower', title: 'Moonflower Pollen (深夜咲き花粉)', desc: 'Fresh Moonflower pollen was on the victim’s sleeve—and it blooms ONLY at midnight (23:00–02:00)!', descJa: '被害者の袖に新鮮な月下美人の花粉——この花は深夜23:00〜02:00にしか咲かない！', source: 'Hana' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Botanist', avatar: '🌺', unlocked: true, startNodeId: 'hana_start' },
      { id: 'leo', name: 'Leo', role: 'Guard', avatar: '🔦', unlocked: true, startNodeId: 'leo_start' },
      { id: 'roy', name: 'Roy', role: 'Assistant', avatar: '🕶️', unlocked: true, startNodeId: 'roy_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '08:00', delay: 600, en: 'A botanist was found dead in the greenhouse! His broken watch says 14:00.', ja: '温室で植物学者が殺害された！壊れた腕時計は14:00を指している。' },
          { sender: 'partner', time: '08:00', delay: 750, en: 'Ask Botanist Hana about the strange yellow pollen found on his sleeve!', ja: '植物学者のHanaに、被害者の袖についていた奇妙な黄色い花粉について聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Asking Hana about the pollen!', labelJa: 'Hanaに花粉のことを聞きます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Leo!', labelJa: 'Leoを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Wash off the pollen!', labelJa: '花粉を洗い流しましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '08:01', delay: 650, en: 'Talk to Hana first!', ja: 'まずHanaと話してくれ！' }],
        choices: [{ labelEn: 'Asking Hana now.', labelJa: 'Hanaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '08:01', delay: 600, en: 'Find out when that flower blooms!', ja: 'その花がいつ咲くのか突き止めろ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '08:02', delay: 650, en: 'That yellow dust is fresh Moonflower pollen!', ja: 'その黄色い粉は新鮮な「月下美人（Moonflower）」の花粉です！' }],
        choices: [
          { labelEn: 'When does the Moonflower bloom?', labelJa: '月下美人はいつ咲くのですか？', nextNodeId: 'hana_bloom' },
          { labelEn: 'Did you kill the botanist?', labelJa: 'あなたが殺しましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the flower pretty?', labelJa: 'その花は綺麗ですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '08:03', delay: 650, en: 'Ask when the Moonflower blooms!', ja: '月下美人がいつ咲くか聞いてください！' }],
        choices: [{ labelEn: 'When does it bloom?', labelJa: 'いつ咲きますか？', nextNodeId: 'hana_bloom' }]
      },
      hana_bloom: {
        messages: [{ sender: 'partner', time: '08:03', delay: 800, en: 'It ONLY blooms at MIDNIGHT (23:00–02:00)! At 14:00, its petals are tightly shut with zero pollen!', ja: '深夜（23:00〜02:00）にしか咲きません！昼の14:00には蕾が固く閉じて花粉はゼロです！' }],
        giveEvidence: 'ev_c77_moonflower',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '08:04', delay: 650, en: 'I saw Roy entering the greenhouse at 23:10 last night!', ja: '昨夜の23:10にRoyが温室に入るのを見たぞ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Roy!', labelJa: 'ありがとう、Royを問い詰めます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you water the plants?', labelJa: '水やりをしましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Was it 14:00?', labelJa: '14:00でしたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '08:05', delay: 650, en: 'Confront Roy!', ja: 'Royを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Roy now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '08:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      roy_start: {
        messages: [{ sender: 'partner', time: '08:06', delay: 700, en: 'His watch stopped at 14:00! And at 14:00 yesterday, I was at the downtown bank on camera!', ja: '時計は14:00で止まってるんだろ！昨日の14:00は銀行のカメラに映っているから俺は無実だ！' }],
        choices: [
          { labelEn: '[Present Evidence] Fresh Moonflower pollen blooms ONLY at midnight (23:00)! You smashed the watch to fake 14:00!', labelJa: '【証拠突きつけ】月下美人の花粉は深夜23:00にしか咲きません！14:00に見せかけるため時計を壊しましたね！', requiresEvidence: 'ev_c77_moonflower', nextNodeId: 'roy_cornered' },
          { labelEn: 'Good bank alibi!', labelJa: 'いい銀行のアリバイですね！', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'What did you do at the bank?', labelJa: '銀行で何をしましたか？', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      roy_wrong: {
        messages: [{ sender: 'partner', time: '08:07', delay: 650, en: 'Totally solid alibi!', ja: '完璧なアリバイさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Moonflower blooms ONLY at midnight (23:00)!', labelJa: '【証拠突きつけ】待て！月下美人は深夜23:00にしか咲かないぞ！', requiresEvidence: 'ev_c77_moonflower', nextNodeId: 'roy_cornered' }
        ]
      },
      roy_cornered: {
        messages: [{ sender: 'partner', time: '08:08', delay: 850, en: 'M-Midnight bloom?! I didn’t notice the flower brushed against his sleeve at 23:10...!!', ja: 'し、深夜咲き！？23:10に花が袖に触れたのに気づかなかった…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #78 ====================
  {
    id: 'case78',
    code: 'CASE #78',
    levelTag: 'hard',
    title: 'The Feb 29th Fake Passport',
    difficulty: '🔥 本格長編 (うるう年の罠)',
    summary: '空港ラウンジの殺人事件！「2025年2月29日」に入国したと言う容疑者のパスポートスタンプだが、2025年はうるう年（Leap Year）ではなかった！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking passport stamp...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Verifying Leap Year 2024 vs 2025...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Exposing fake date stamp...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Arresting Victor...', transUsed: 2 }
      ]
    },
    hints: [
      '2月29日（Feb 29）は4年に一度の「うるう年（Leap Year：2024, 2028...）」にしか存在しません！',
      '2025年はうるう年ではないため、「Feb 29, 2025」という日付はこの世に存在しません！',
      'パスポートに「Feb 29, 2025」と偽造スタンプを押していた人物を追い詰めましょう！'
    ],
    suspects: [
      { id: 'claire', name: 'Claire (Customs Officer)' },
      { id: 'ken', name: 'Ken (Pilot)' },
      { id: 'victor', name: 'Victor (VIP Passenger)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c78_feb29',
      truthJa: '真犯人は Victor。存在しない日付「2025年2月29日（Feb 29, 2025）」の偽造スタンプでアリバイを作ろうとした。',
      detailedSolutionJa:
        '【真犯人】Victor（VIP乗客）\n【決定的証拠】Impossible Feb 29, 2025（存在しない日付）\n\n【事件の詳しい解説】\n・2025年はうるう年（Leap Year）ではないため2月29日は存在しません。偽造スタンプの日付ミスで密入国＆殺人犯行が確定しました！'
    },
    evidences: {
      ev_c78_feb29: { id: 'ev_c78_feb29', title: 'Impossible Feb 29, 2025 (ありえない日付)', desc: 'Victor’s passport stamp says "Feb 29, 2025"—impossible because 2025 is NOT a leap year!', descJa: 'Victorのパスポートに「2025年2月29日」と押されているが、2025年はうるう年ではない！', source: 'Claire' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Airport Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'claire', name: 'Claire', role: 'Customs Officer', avatar: '🛂', unlocked: true, startNodeId: 'claire_start' },
      { id: 'ken', name: 'Ken', role: 'Pilot', avatar: '✈️', unlocked: true, startNodeId: 'ken_start' },
      { id: 'victor', name: 'Victor', role: 'VIP Passenger', avatar: '🧳', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '14:00', delay: 600, en: 'A diplomat was killed in the VIP lounge! Check who holds a fake passport!', ja: 'VIPラウンジで外交官が殺害された！誰が偽造パスポートを持っているか調べてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking passport records with Customs Officer Claire!', labelJa: '税関のClaireにパスポート記録を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Ken immediately!', labelJa: '今すぐKenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: '2025 was a leap year, right?', labelJa: '2025年はうるう年ですよね？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '14:01', delay: 650, en: '2024 was a leap year, NOT 2025! Talk to Claire.', ja: 'うるう年は2024年だ、2025年ではない！Claireと話してくれ。' }],
        choices: [{ labelEn: 'Asking Claire now.', labelJa: 'Claireに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '14:01', delay: 600, en: 'Check the entry dates!', ja: '入国日のスタンプを確認してくれ！' }], choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '14:02', delay: 650, en: 'I just scanned Victor’s passport entry stamp!', ja: '今Victorのパスポートの入国スタンプをスキャンしました！' }],
        choices: [
          { labelEn: 'What impossible date is on Victor’s stamp?', labelJa: 'Victorのスタンプにどんなありえない日付がありましたか？', nextNodeId: 'claire_date' },
          { labelEn: 'Did you stamp it wrong?', labelJa: 'あなたが押し間違えましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the airport busy?', labelJa: '空港は混んでいますか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '14:03', delay: 650, en: 'Ask what date is on Victor’s stamp!', ja: 'Victorのスタンプの日付を聞いてください！' }],
        choices: [{ labelEn: 'What date is on Victor’s stamp?', labelJa: 'どんな日付が押されていましたか？', nextNodeId: 'claire_date' }]
      },
      claire_date: {
        messages: [{ sender: 'partner', time: '14:03', delay: 750, en: 'His stamp says "FEB 29, 2025"—which doesn’t even exist because 2025 isn’t a leap year!', ja: '「FEB 29, 2025（2025年2月29日）」と押されています——2025年はうるう年じゃないから存在しない日付です！' }],
        giveEvidence: 'ev_c78_feb29',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '14:04', delay: 650, en: 'Victor entered the VIP lounge using a fake identity!', ja: 'Victorは偽の身分証でVIPラウンジに入ったんだ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Victor!', labelJa: 'ありがとう、Victorを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you fly on Feb 29, 2025?', labelJa: '2025年2月29日に飛びましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Is the plane ready?', labelJa: '飛行機は準備できていますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '14:05', delay: 650, en: 'Feb 29, 2025 doesn’t exist! Confront Victor!', ja: '2025年2月29日は存在しないぞ！Victorを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Victor now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '14:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      victor_start: {
        messages: [{ sender: 'partner', time: '14:06', delay: 700, en: 'My passport is 100% real! Look at my arrival stamp: "Entered Feb 29, 2025!"', ja: '俺のパスポートは100%本物だ！入国スタンプを見ろ：「2025年2月29日入国」だぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] 2025 is NOT a leap year! "Feb 29, 2025" does not exist—your passport is fake!', labelJa: '【証拠突きつけ】2025年はうるう年ではありません！「2025年2月29日」は存在しないため偽造パスポートです！', requiresEvidence: 'ev_c78_feb29', nextNodeId: 'victor_cornered' },
          { labelEn: 'Nice arrival date!', labelJa: 'いい入国日ですね！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Where did you fly from?', labelJa: 'どこから飛んできましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '14:07', delay: 650, en: 'Totally legit!', ja: '完全に合法さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! "Feb 29, 2025" doesn’t exist!', labelJa: '【証拠突きつけ】待て！2025年2月29日は存在しない日付だ！', requiresEvidence: 'ev_c78_feb29', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '14:08', delay: 850, en: 'L-Leap year?! I made the fake stamp myself and picked random numbers...!!', ja: 'う、うるう年！？自分で偽造スタンプを作って適当な数字にしたのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #79 ====================
  {
    id: 'case79',
    code: 'CASE #79',
    levelTag: 'hard',
    title: 'The Locked Sauna Heatstroke',
    difficulty: '🔥 本格長編 (外付温度コントローラー)',
    summary: '高級ホテルのサウナ室で宿泊客が熱中症死！「内側から鍵がかかっていた」密室だが、実は外にある温度パネルで130℃に設定変更されていた！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking sauna door lock...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking outside control panel...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Tracing master PIN code...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing Manager’s PIN...', transUsed: 2 }
      ]
    },
    hints: [
      'サウナの扉は内側からロックされていましたが、温度を上げる操作パネルは「廊下側（OUTSIDE）」についています！',
      '130℃の危険温度に設定するには「管理者PINコード（Manager PIN）」が必要です！',
      'ホテル支配人の Roy だけが管理者PINを知っており、19:05に廊下パネルを操作したログが残っています！'
    ],
    suspects: [
      { id: 'maya', name: 'Maya (Spa Staff)' },
      { id: 'ken', name: 'Ken (Guest)' },
      { id: 'roy', name: 'Roy (Spa Manager)' }
    ],
    solution: {
      culpritId: 'roy',
      evidenceId: 'ev_c79_pin',
      truthJa: '真犯人は支配人の Roy。外にある操作パネルへ管理者PINを入力して130℃に設定し、密室殺人を実行した。',
      detailedSolutionJa:
        '【真犯人】Roy（スパ支配人）\n【決定的証拠】Outside Panel PIN Log（外付パネルのPIN入力記録）\n\n【事件の詳しい解説】\n・被害者が中で寝ている間に外側のパネルで130℃へ書き換えられたため、内側から鍵がかかっていても殺害が可能でした！'
    },
    evidences: {
      ev_c79_pin: { id: 'ev_c79_pin', title: '130°C Panel PIN Log (外部パネルPIN記録)', desc: 'The sauna temperature was raised to 130°C from the OUTSIDE wall panel at 19:05 using Roy’s Manager PIN!', descJa: '19:05に廊下側の外部パネルからRoyの管理者PINで130℃へ設定変更されていた！', source: 'Maya' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'maya', name: 'Maya', role: 'Spa Staff', avatar: '🧖‍♀️', unlocked: true, startNodeId: 'maya_start' },
      { id: 'ken', name: 'Ken', role: 'Guest', avatar: '🛁', unlocked: true, startNodeId: 'ken_start' },
      { id: 'roy', name: 'Roy', role: 'Spa Manager', avatar: '🔑', unlocked: true, startNodeId: 'roy_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '19:40', delay: 600, en: 'A guest died of extreme heatstroke inside the locked VIP sauna!', ja: '鍵のかかったVIPサウナ内で宿泊客が極度の熱中症で死亡した！' },
          { sender: 'partner', time: '19:40', delay: 750, en: 'Ask Maya how the sauna temperature can reach 130°C!', ja: 'Mayaにどうやってサウナの温度が130℃になったのか聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the sauna controls with Maya!', labelJa: 'Mayaに温度操作パネルを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Ken!', labelJa: 'Kenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Turn the sauna back to 130°C!', labelJa: 'サウナをまた130℃にしよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '19:41', delay: 650, en: 'Don’t touch it! Ask Maya.', ja: '触るな！Mayaに聞いてくれ。' }],
        choices: [{ labelEn: 'Asking Maya now.', labelJa: 'Mayaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '19:41', delay: 600, en: 'Look for external controls!', ja: '外部の操作パネルを調べろ！' }], choices: [] },
      maya_start: {
        messages: [{ sender: 'partner', time: '19:42', delay: 650, en: 'Wait—you CANNOT change the temperature from inside the sauna! The digital panel is on the OUTSIDE hallway wall!', ja: '待って——サウナの中からは温度を変えられません！デジタルパネルは外の廊下の壁にあるんです！' }],
        choices: [
          { labelEn: 'Who used the outside panel at 19:05?', labelJa: '19:05に外のパネルを操作したのは誰ですか？', nextNodeId: 'maya_pin' },
          { labelEn: 'Did you lock the door?', labelJa: 'ドアに鍵をかけましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is 130°C normal?', labelJa: '130℃は普通ですか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '19:43', delay: 650, en: 'No! Check the PIN log on the outside panel!', ja: 'いいえ！外パネルのPIN記録を見てください！' }],
        choices: [{ labelEn: 'Check the PIN log!', labelJa: 'PIN記録を確認してください！', nextNodeId: 'maya_pin' }]
      },
      maya_pin: {
        messages: [{ sender: 'partner', time: '19:43', delay: 800, en: 'At 19:05, Manager Roy’s personal PIN raised the outside panel to 130°C and jammed the latch!', ja: '19:05に支配人Royの個人PINで外のパネルが130℃に設定され、さらにラッチも固定されていました！' }],
        giveEvidence: 'ev_c79_pin',
        advanceChapter: 2,
        choices: []
      },
      ken_start: {
        messages: [{ sender: 'partner', time: '19:44', delay: 650, en: 'I saw Roy standing by the hallway wall panel at 19:05!', ja: '19:05にRoyが廊下の壁パネルの前に立っているのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Roy!', labelJa: 'ありがとう、Royを問い詰めます！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you use the sauna?', labelJa: 'サウナに入りましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What is the PIN?', labelJa: 'PINは何番ですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '19:45', delay: 650, en: 'Confront Roy!', ja: 'Royを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Roy now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '19:45', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      roy_start: {
        messages: [{ sender: 'partner', time: '19:46', delay: 700, en: 'The door was locked from INSIDE! How could anyone kill him from the outside?!', ja: 'ドアは内側から鍵がかかっていたんだぞ！外からどうやって殺せるっていうんだ！？' }],
        choices: [
          { labelEn: '[Present Evidence] The temperature panel is OUTSIDE! Your Manager PIN raised it to 130°C at 19:05!', labelJa: '【証拠突きつけ】温度パネルは「外側」にあります！19:05にあなたの管理者PINで130℃に上げられています！', requiresEvidence: 'ev_c79_pin', nextNodeId: 'roy_cornered' },
          { labelEn: 'Maybe he turned it up inside!', labelJa: '本人が中で温度を上げたのかも！', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Saunas are dangerous!', labelJa: 'サウナは危険ですね！', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      roy_wrong: {
        messages: [{ sender: 'partner', time: '19:47', delay: 650, en: 'Yeah, totally his own fault!', ja: 'そう、完全に本人のミスさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your PIN raised the OUTSIDE panel to 130°C!', labelJa: '【証拠突きつけ】待て！お前のPINで外のパネルが130℃に上げられている！', requiresEvidence: 'ev_c79_pin', nextNodeId: 'roy_cornered' }
        ]
      },
      roy_cornered: {
        messages: [{ sender: 'partner', time: '19:48', delay: 850, en: 'P-PIN log?! I thought nobody would check the hallway panel...!!', ja: 'ぴ、PIN記録！？廊下のパネルまで調べられるとは思わなかった…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #80 ====================
  {
    id: 'case80',
    code: 'CASE #80',
    levelTag: 'hard',
    title: 'The Echoing Canyon Shot',
    difficulty: '🔥 本格長編 (エコー反響音)',
    summary: '山荘での射殺事件！「2発の銃声を聞いた」と言う目撃者だが、銃には1発しか撃った跡がない——谷の「反響音（echo）」を使った時刻トリック！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking bullet count...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Measuring canyon echo delay...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking Hunter’s alibi...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing fake 2nd shot...', transUsed: 2 }
      ]
    },
    hints: [
      '現場のライフルからは「1発（ONE bullet）」しか発射されていません！',
      'しかし深い谷（canyon）では、3秒遅れて同じ銃声が「反響音（echo）」としてもう1回聞こえます！',
      '犯人の Hunter は「2発目を聞いた時、俺は小屋の外にみんなといた！」とアリバイを主張しますが、2発目の音はただの「エコー（echo）」です！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Hiker)' },
      { id: 'ken', name: 'Ken (Guide)' },
      { id: 'hunter', name: 'Mr. Ford (Hunter)' }
    ],
    solution: {
      culpritId: 'hunter',
      evidenceId: 'ev_c80_echo',
      truthJa: '真犯人は Mr. Ford。1発しか撃っていないのに谷のエコーを「2発目」だと主張してアリバイを作ろうとした。',
      detailedSolutionJa:
        '【真犯人】Mr. Ford（ハンター）\n【決定的証拠】Single Bullet & Canyon Echo（1発のみの弾痕と谷のエコー）\n\n【事件の詳しい解説】\n・銃は1発しか発射されておらず、2発目の音は3秒後の反響音（echo）でした。Mr. Fordが3秒で外へ飛び出して「2発目を聞いた」とアリバイを作ろうとしたトリックが暴かれました！'
    },
    evidences: {
      ev_c80_echo: { id: 'ev_c80_echo', title: '1 Bullet + 3s Echo (1発＋3秒後エコー)', desc: 'Only ONE bullet was fired! The "second gunshot" 3 seconds later was just the canyon echo!', descJa: '発射された弾は1発だけ！3秒後に聞こえた「2発目の音」はただの谷のエコー（反響音）だった！', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Mountain Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Hiker', avatar: '🥾', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Guide', avatar: '🏔️', unlocked: true, startNodeId: 'ken_start' },
      { id: 'hunter', name: 'Mr. Ford', role: 'Hunter', avatar: '🎯', unlocked: true, startNodeId: 'hunter_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '16:30', delay: 600, en: 'A man was shot inside the canyon lodge! Witnesses heard TWO gunshots 3 seconds apart!', ja: '渓谷ロッジで男性が撃たれた！目撃者は3秒間隔で「2発の銃声」を聞いている！' },
          { sender: 'partner', time: '16:30', delay: 800, en: 'Yet our forensic scan proves ONLY ONE bullet was ever fired! The second sound was a canyon echo!', ja: 'だが鑑識の結果、発射された弾丸は「1発だけ」だった！2回目の音は谷のエコー（反響音）だ！' }
        ],
        giveEvidence: 'ev_c80_echo',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So anyone using the "2nd gunshot" as an alibi is lying!', labelJa: 'つまり「2発目の銃声」をアリバイにする人物が怪しいですね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the gun fired an invisible bullet!', labelJa: '見えない弾丸が撃たれたのかも！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui!', labelJa: 'Yuiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '16:31', delay: 650, en: 'No! Question Yui, Ken, and Mr. Ford!', ja: '違う！Yui、Ken、Fordに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '16:31', delay: 600, en: 'See who talks about hearing the 2nd shot!', ja: '「2発目の銃声を聞いた」と言う人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '16:32', delay: 650, en: 'I heard BANG... then 3 seconds later, BANG! Right at the second BANG, Mr. Ford ran out the back door!', ja: 'バン！と鳴って…3秒後にまたバン！と鳴りました！その2発目の瞬間にFordさんが裏口から走ってきました！' }],
        choices: [
          { labelEn: 'Thanks, that proves Mr. Ford ran out right after firing!', labelJa: 'ありがとう、撃った直後に走って出た証拠になります！', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you shoot the rifle?', labelJa: 'ライフルを撃ちましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How wide is the canyon?', labelJa: '谷の幅はどれくらいですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '16:33', delay: 650, en: 'No! Confront Mr. Ford!', ja: '違います！Fordさんを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Mr. Ford now.', labelJa: '問い詰めます。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '16:33', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '16:34', delay: 650, en: 'In this deep canyon, every loud sound echoes back 3 seconds later!', ja: 'この深い渓谷では、大きな音は必ず3秒後に反響（エコー）して戻ってくるんだ！' }],
        choices: [
          { labelEn: 'Got it, thanks!', labelJa: '了解、ありがとう！', nextNodeId: 'ken_ok' },
          { labelEn: 'Are there two echoes?', labelJa: 'エコーは2回鳴りますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you fire a gun?', labelJa: '銃を撃ちましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '16:35', delay: 650, en: 'Confront Mr. Ford!', ja: 'Fordを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Mr. Ford now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '16:35', delay: 600, en: 'Go get him!', ja: '追い詰めて！' }], advanceChapter: 3, choices: [] },
      hunter_start: {
        messages: [{ sender: 'partner', time: '16:36', delay: 700, en: 'I couldn’t be the killer! When the SECOND gunshot fired, I was already outside standing right next to Yui!', ja: '俺が犯人なわけないだろ！2発目の銃声が鳴った時、俺はもう外でYuiの横に立っていたんだからな！' }],
        choices: [
          { labelEn: '[Present Evidence] Only ONE bullet was fired! That "2nd shot" was just the 3-second canyon echo—after YOU shot him!', labelJa: '【証拠突きつけ】発射された弾は1発だけです！「2発目」は3秒後のエコーであり、あなたが撃って外へ飛び出した直後の音です！', requiresEvidence: 'ev_c80_echo', nextNodeId: 'hunter_cornered' },
          { labelEn: 'Who fired the 2nd shot then?', labelJa: 'では誰が2発目を撃ったのですか？', nextNodeId: 'hunter_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Great alibi!', labelJa: '素晴らしいアリバイですね！', nextNodeId: 'hunter_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      hunter_wrong: {
        messages: [{ sender: 'partner', time: '16:37', delay: 650, en: 'Clearly the real killer!', ja: '真犯人に決まってるだろ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Only ONE bullet was fired—the 2nd sound was an ECHO!', labelJa: '【証拠突きつけ】待て！弾は1発しか撃たれていない——2回目の音はエコーだ！', requiresEvidence: 'ev_c80_echo', nextNodeId: 'hunter_cornered' }
        ]
      },
      hunter_cornered: {
        messages: [{ sender: 'partner', time: '16:38', delay: 850, en: 'E-Echo?! You realized I ran out during the 3-second delay...!!', ja: 'え、エコー！？3秒の遅れの間に外へ飛び出したのを見破ったのか…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #81 ====================
  {
    id: 'case81',
    code: 'CASE #81',
    levelTag: 'hard',
    title: 'The Silent Violin Wire',
    difficulty: '🔥 本格長編 (松脂と弦)',
    summary: 'コンサートホールで指揮者が絞殺された！犯人が使ったのは「バイオリンの弦」ではなく、首に残った「黒色の松脂（dark rosin）」が犯人を特定する！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking rosin dust clue...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking string instruments...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking cello vs violin...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Cornering Cellist Leo...', transUsed: 2 }
      ]
    },
    hints: [
      '犯行には弦楽器の「太いC線（cello C-string）」が使われ、被害者の首に「黒い松脂（dark cello rosin）」がついていました！',
      'バイオリン奏者は「明るい金色の松脂（light gold rosin）」を使いますが、チェロ奏者だけが「濃い黒色の松脂（dark rosin）」を使います！',
      '「バイオリンの弦が凶器だ」と罪をなすりつけるチェロ奏者 Leo に、チェロ専用の黒い松脂の証拠を突きつけましょう！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Violinist)' },
      { id: 'maya', name: 'Maya (Pianist)' },
      { id: 'leo', name: 'Leo (Cellist)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c81_rosin',
      truthJa: '真犯人はチェロ奏者の Leo。現場の首に残った「黒色の松脂（dark rosin）」とチェロC線が決定打となった。',
      detailedSolutionJa:
        '【真犯人】Leo（チェロ奏者）\n【決定的証拠】Dark Cello Rosin（黒色のチェロ用松脂）\n\n【事件の詳しい解説】\n・バイオリン用は金色（gold）、チェロ用は黒色（dark）の松脂を使います。被害者の首の擦過痕からチェロ用の黒い松脂と太い弦が検出され、Leoの犯行が確定しました！'
    },
    evidences: {
      ev_c81_rosin: { id: 'ev_c81_rosin', title: 'Dark Cello Rosin (黒色のチェロ用松脂)', desc: 'Dark cello rosin and a thick C-string fiber were found on the victim! Violins use light gold rosin.', descJa: '被害者の首にチェロ専用の「黒色の松脂（dark rosin）」と太いC線繊維が付着していた！', source: 'Hana' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Violinist', avatar: '🎻', unlocked: true, startNodeId: 'hana_start' },
      { id: 'maya', name: 'Maya', role: 'Pianist', avatar: '🎹', unlocked: true, startNodeId: 'maya_start' },
      { id: 'leo', name: 'Leo', role: 'Cellist', avatar: '🎼', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '21:10', delay: 600, en: 'The orchestra conductor was strangled with a musical instrument string!', ja: 'オーケストラの指揮者が楽器の弦で絞殺された！' },
          { sender: 'partner', time: '21:10', delay: 750, en: 'We found dark sticky powder on the string—ask Violinist Hana what it is!', ja: '弦に黒いベタベタした粉がついていた——バイオリニストのHanaにそれが何か聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Asking Hana about the dark powder!', labelJa: 'Hanaに黒い粉のことを聞きます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Maya!', labelJa: 'Mayaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe it’s piano dust!', labelJa: 'ピアノの埃では！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '21:11', delay: 650, en: 'Pianos don’t use rosin! Talk to Hana.', ja: 'ピアノに松脂は使わない！Hanaと話してくれ。' }],
        choices: [{ labelEn: 'Asking Hana now.', labelJa: 'Hanaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '21:11', delay: 600, en: 'Check violin vs cello rosin!', ja: 'バイオリンとチェロの松脂の違いを調べろ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '21:12', delay: 650, en: 'That sticky powder is rosin! Violins always use light GOLD rosin, while ONLY cellos use DARK rosin!', ja: 'そのベタつく粉は松脂（rosin）です！バイオリンは明るい「金色」、チェロだけが「黒色（dark）」を使います！' }],
        choices: [
          { labelEn: 'So the dark rosin and thick string belong to a CELLO!', labelJa: 'つまり黒い松脂と太い弦はチェロのものですね！', nextNodeId: 'hana_rosin' },
          { labelEn: 'Did you use dark rosin?', labelJa: 'あなたは黒い松脂を使いましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can you play cello?', labelJa: 'チェロは弾けますか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '21:13', delay: 650, en: 'I play violin (gold rosin)! Only Leo plays cello!', ja: '私はバイオリン（金色の松脂）よ！チェロはLeoだけ！' }],
        choices: [{ labelEn: 'So it belongs to a cello!', labelJa: 'つまりチェロのものですね！', nextNodeId: 'hana_rosin' }]
      },
      hana_rosin: {
        messages: [{ sender: 'partner', time: '21:13', delay: 750, en: 'Yes! Only Cellist Leo uses dark rosin and thick C-strings!', ja: 'はい！黒い松脂と太いC線を使うのはチェロのLeoだけです！' }],
        giveEvidence: 'ev_c81_rosin',
        advanceChapter: 2,
        choices: []
      },
      maya_start: {
        messages: [{ sender: 'partner', time: '21:14', delay: 650, en: 'I saw Leo cutting a thick string off his cello right before the concert!', ja: '本番直前にLeoがチェロから太い弦を切り取っているのを見ました！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Leo!', labelJa: 'ありがとう、Leoを問い詰めます！', nextNodeId: 'maya_ok' },
          { labelEn: 'Does a piano have rosin?', labelJa: 'ピアノに松脂はありますか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you hear the music?', labelJa: '音楽は聞こえましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '21:15', delay: 650, en: 'Confront Leo!', ja: 'Leoを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Leo now.', labelJa: '問い詰めます。', nextNodeId: 'maya_ok' }]
      },
      maya_ok: { messages: [{ sender: 'partner', time: '21:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '21:16', delay: 700, en: 'Clearly a violinist killed him! A violin string is the murder weapon, not my cello!', ja: 'バイオリニストの犯行に決まってるだろ！凶器はバイオリンの弦だ、俺のチェロじゃない！' }],
        choices: [
          { labelEn: '[Present Evidence] Forensics found DARK cello rosin and a thick C-string—NOT gold violin rosin!', labelJa: '【証拠突きつけ】鑑識で見つかったのは金色のバイオリン松脂ではなく「黒色のチェロ用松脂とC線」です！', requiresEvidence: 'ev_c81_rosin', nextNodeId: 'leo_cornered' },
          { labelEn: 'True, violins have strings!', labelJa: '確かにバイオリンにも弦はありますね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'How long have you played cello?', labelJa: 'チェロ歴は何年ですか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '21:17', delay: 650, en: 'Blame Hana!', ja: 'Hanaのせいさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Dark rosin is ONLY for cellos!', labelJa: '【証拠突きつけ】待て！黒色の松脂はチェロ専用だ！', requiresEvidence: 'ev_c81_rosin', nextNodeId: 'leo_cornered' }
        ]
      },
      leo_cornered: {
        messages: [{ sender: 'partner', time: '21:18', delay: 850, en: 'D-Dark rosin?! I didn’t think anyone knew the difference in color...!!', ja: 'く、黒い松脂！？色の違いに誰も気づかないと思ったのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #82 ====================
  {
    id: 'case82',
    code: 'CASE #82',
    levelTag: 'hard',
    title: 'The Reverse Fingerprint Wipe',
    difficulty: '🔥 本格長編 (綺麗すぎるドア)',
    summary: '社長室の殺人事件！「ドアノブが指紋一つなくピカピカだった」という不自然な状況から、犯人が犯行後に拭き取った決定的な矛盾を暴け！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking clean doorknob...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking victim’s own prints...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Questioning who wiped knob...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing Claire’s cloth...', transUsed: 2 }
      ]
    },
    hints: [
      '社長室のドアノブから「犯人の指紋」だけでなく「毎日使っていたはずの社長本人の指紋すらゼロ（ZERO fingerprints）」でした！',
      '犯人は自分の指紋を消そうとして、社長の指紋まで全部拭き取ってしまったのです！',
      '「掃除のついでにドアノブを拭いただけ」と言いつつ、指紋を消す必要があったのは誰でしょうか？実は防犯カメラに21:10に布で拭く姿が映っていました！'
    ],
    suspects: [
      { id: 'ken', name: 'Ken (Night Guard)' },
      { id: 'leo', name: 'Leo (IT)' },
      { id: 'claire', name: 'Claire (Secretary)' }
    ],
    solution: {
      culpritId: 'claire',
      evidenceId: 'ev_c82_wiped',
      truthJa: '真犯人は秘書の Claire。自分の指紋を消すためにドアノブを拭きすぎて社長本人の指紋すら消してしまい、カメラにも記録されていた。',
      detailedSolutionJa:
        '【真犯人】Claire（秘書）\n【決定的証拠】Wiped Doorknob Video（拭かれたドアノブの映像）\n\n【事件の詳しい解説】\n・社長本人の指紋すらゼロの不自然な状態は、犯行後に拭き取った証拠。カメラに21:10に拭き取るClaireが映っていました！'
    },
    evidences: {
      ev_c82_wiped: { id: 'ev_c82_wiped', title: 'Wiped Doorknob Video (ドアノブ拭き取り映像)', desc: 'Zero fingerprints (not even the victim’s!) were on the knob—and Ken’s camera shows Claire wiping it with a cloth at 21:10!', descJa: '被害者の指紋すらゼロの不自然なドアノブを、21:10にClaireが布で拭いている映像が見つかった！', source: 'Ken' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Forensics', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'ken', name: 'Ken', role: 'Night Guard', avatar: '📹', unlocked: true, startNodeId: 'ken_start' },
      { id: 'leo', name: 'Leo', role: 'IT', avatar: '💻', unlocked: true, startNodeId: 'leo_start' },
      { id: 'claire', name: 'Claire', role: 'Secretary', avatar: '🧽', unlocked: true, startNodeId: 'claire_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '21:40', delay: 600, en: 'The CEO was poisoned in his office at 21:05!', ja: '21:05に社長室で社長が毒殺された！' },
          { sender: 'partner', time: '21:40', delay: 750, en: 'Strange clue: The doorknob has ZERO fingerprints—not even the CEO’s own prints! Someone wiped it clean!', ja: '奇妙な手がかり：ドアノブに指紋が1つもない——社長本人の指紋すらゼロだ！誰かが拭き取ったぞ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Check the hallway camera with Ken to see who wiped it!', labelJa: 'Kenに廊下のカメラで誰が拭いたか確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the CEO had no fingers!', labelJa: '社長に指がなかったのでは！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Leo!', labelJa: 'Leoを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '21:41', delay: 650, en: 'Check the camera with Ken!', ja: 'Kenにカメラを確認してくれ！' }],
        choices: [{ labelEn: 'Checking Ken now.', labelJa: 'Kenに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '21:41', delay: 600, en: 'Find out who wiped the knob at 21:10!', ja: '21:10に誰がドアノブを拭いたか突き止めろ！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '21:42', delay: 650, en: 'I just checked the hallway camera from 21:00 to 21:15!', ja: '21:00〜21:15の廊下カメラを確認しました！' }],
        choices: [
          { labelEn: 'Who wiped the doorknob at 21:10?', labelJa: '21:10に誰がドアノブを拭いていましたか？', nextNodeId: 'ken_video' },
          { labelEn: 'Did you wipe the knob?', labelJa: 'あなたが拭きましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the camera broken?', labelJa: 'カメラは壊れていますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '21:43', delay: 650, en: 'Ask who appeared on camera at 21:10!', ja: '21:10に誰が映っていたか聞いてください！' }],
        choices: [{ labelEn: 'Who was on camera at 21:10?', labelJa: '21:10に誰が映っていましたか？', nextNodeId: 'ken_video' }]
      },
      ken_video: {
        messages: [{ sender: 'partner', time: '21:43', delay: 800, en: 'Claire carefully wiped the doorknob with a cloth at 21:10, then threw the cloth in the trash!', ja: '21:10にClaireが布でドアノブを念入りに拭き取り、その布をゴミ箱に捨てるのが映っています！' }],
        giveEvidence: 'ev_c82_wiped',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '21:44', delay: 650, en: 'Cleaning staff never work at 21:10—they leave at 18:00!', ja: '清掃スタッフは18:00に帰るから、21:10に掃除なんてありえないよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Claire!', labelJa: 'ありがとう、Claireを問い詰めます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you clean the knob?', labelJa: 'ドアノブを掃除しましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you work at 21:10?', labelJa: '21:10に働いていますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '21:45', delay: 650, en: 'Confront Claire!', ja: 'Claireを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Claire now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '21:45', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 3, choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '21:46', delay: 700, en: 'I haven’t touched the CEO’s office door since 17:00! Check for my fingerprints—there are NONE!', ja: '17:00以降、社長室のドアに触れてすらいません！指紋を調べてください——1つもないはずです！' }],
        choices: [
          { labelEn: '[Present Evidence] Not even the CEO’s prints were left—and Ken’s camera caught YOU wiping the knob at 21:10!', labelJa: '【証拠突きつけ】社長本人の指紋すらゼロでした——しかも21:10にあなたが布で拭き取る姿がカメラに映っています！', requiresEvidence: 'ev_c82_wiped', nextNodeId: 'claire_cornered' },
          { labelEn: 'No prints means innocent!', labelJa: '指紋がないなら無実ですね！', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Did you wear gloves?', labelJa: '手袋をしていましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '21:47', delay: 650, en: 'Exactly, zero prints!', ja: 'ええ、指紋ゼロですから！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Ken’s camera caught you wiping the knob at 21:10!', labelJa: '【証拠突きつけ】待て！21:10にドアノブを拭く姿がカメラに映っているぞ！', requiresEvidence: 'ev_c82_wiped', nextNodeId: 'claire_cornered' }
        ]
      },
      claire_cornered: {
        messages: [{ sender: 'partner', time: '21:48', delay: 850, en: 'C-Camera?! I wiped off the CEO’s prints too by mistake...!!', ja: 'か、カメラ！？社長の指紋まで一緒に拭き取っちゃったのね…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  }
);

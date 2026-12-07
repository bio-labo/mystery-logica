// =========================================================
// PACK: High School Pack 2 (CASE #56 - CASE #65)
// 高校標準レベル 10事件パック 第2弾
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #56 ====================
  {
    id: 'case56',
    code: 'CASE #56',
    levelTag: 'high',
    title: 'Cherry Blossoms in December',
    difficulty: '📘 高校標準 (季節矛盾)',
    summary: '12月の冬休み前の盗難事件！「12月に公園で撮った写真」をアリバイに出してきた容疑者だが、背景に満開の桜（cherry blossoms）が咲いていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking December weather...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Inspecting alibi photo...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing spring cherry blossoms...', transUsed: 1 }
      ]
    },
    hints: [
      '事件日は「12月20日（December 20th）」、真冬です！',
      'Yuta は「12月20日に公園で撮った写真」をアリバイとして送ってきました。',
      'しかし写真の中には満開の桜（blooming cherry blossoms）が映っています！春（4月）の写真を使った偽装アリバイです！'
    ],
    suspects: [
      { id: 'mio', name: 'Mio (Student Council)' },
      { id: 'ken', name: 'Ken (Track Club)' },
      { id: 'yuta', name: 'Yuta (3rd Year)' }
    ],
    solution: {
      culpritId: 'yuta',
      evidenceId: 'ev_c56_spring',
      truthJa: '真犯人は Yuta。12月のアリバイ写真として「満開の桜」が写った春の写真を提出してバレた。',
      detailedSolutionJa:
        '【真犯人】Yuta（3年生）\n【決定的証拠】Blooming Cherry Blossoms（満開の桜の写真）\n\n【事件の詳しい解説】\n・12月20日の冬に部室から楽器が盗まれました。\n・Yutaは「12月20日に公園にいた証拠写真」を見せましたが、背景が満開の桜（4月）だったため古い写真による偽装アリバイが崩壊しました！'
    },
    evidences: {
      ev_c56_dec: { id: 'ev_c56_dec', title: 'December 20th Date (12月20日・冬)', desc: 'Today is December 20th (freezing winter). All park trees are bare!', descJa: '今日は12月20日（真冬）。公園の木々は葉が落ちて枯れている。', source: 'Det. Miller' },
      ev_c56_spring: { id: 'ev_c56_spring', title: 'Spring Blossom Photo (春の桜写真)', desc: 'Yuta’s "December 20th" photo shows full-bloom cherry blossoms in the background!', descJa: 'Yutaの「12月20日」の写真の背景に満開の桜が写っていた！', source: 'Yuta' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'mio', name: 'Mio', role: 'Student Council', avatar: '❄️', unlocked: true, startNodeId: 'mio_start' },
      { id: 'ken', name: 'Ken', role: 'Track Club', avatar: '🏃', unlocked: true, startNodeId: 'ken_start' },
      { id: 'yuta', name: 'Yuta', role: '3rd Year', avatar: '🌸', unlocked: true, startNodeId: 'yuta_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '17:00', delay: 600, en: 'A saxophone was stolen from the band room on December 20th!', ja: '12月20日の今日、吹奏楽部室からサックスが盗まれた！' },
          { sender: 'partner', time: '17:00', delay: 750, en: 'Check any alibi photos closely—make sure they actually match winter!', ja: 'アリバイ写真があればしっかり確認してくれ——本当に冬の写真か見極めるんだ！' }
        ],
        giveEvidence: 'ev_c56_dec',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking their winter alibis now!', labelJa: '冬のアリバイを確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Cherry blossoms bloom in December!', labelJa: '12月に桜が咲きますよね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Mio immediately!', labelJa: '今すぐMioを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '17:01', delay: 650, en: 'No! Question Mio, Ken, and Yuta!', ja: '違う！Mio、Ken、Yutaに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '17:01', delay: 600, en: 'Look closely at photo backgrounds!', ja: '写真の背景をよく見てくれ！' }], choices: [] },
      mio_start: {
        messages: [{ sender: 'partner', time: '17:02', delay: 650, en: 'I saw Yuta near the band room at 16:30!', ja: '16:30に吹奏楽部室の近くでYutaを見ました！' }],
        choices: [
          { labelEn: 'Thanks, I will ask Yuta.', labelJa: 'ありがとう、Yutaに聞いてみます。', nextNodeId: 'mio_ok' },
          { labelEn: 'Did you steal the sax?', labelJa: 'サックスを盗みましたか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you cold?', labelJa: '寒いですか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mio_wrong: {
        messages: [{ sender: 'partner', time: '17:03', delay: 650, en: 'Talk to Yuta!', ja: 'Yutaと話してください！' }],
        choices: [{ labelEn: 'Talking to Yuta now.', labelJa: 'Yutaと話します。', nextNodeId: 'mio_ok' }]
      },
      mio_ok: { messages: [{ sender: 'partner', time: '17:03', delay: 600, en: 'Ask him about his park photo!', ja: '公園の写真について聞いてみて！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '17:04', delay: 650, en: 'I was running in the park at 16:30. All the trees are bare winter branches—freezing!', ja: '16:30に公園を走っていたよ。木は全部冬の枯れ枝で寒かったな！' }],
        choices: [
          { labelEn: 'Did you see Yuta in the park?', labelJa: '公園でYutaを見ましたか？', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you see cherry blossoms?', labelJa: '桜は見ましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can you play sax?', labelJa: 'サックスを吹けますか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '17:05', delay: 650, en: 'In December? No way!', ja: '12月に？まさか！' }],
        choices: [{ labelEn: 'Did you see Yuta in the park?', labelJa: '公園でYutaを見ましたか？', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '17:05', delay: 650, en: 'Nope! Yuta wasn’t in the park at all!', ja: 'いや！Yutaなんて公園にいなかったぞ！' }], choices: [] },
      yuta_start: {
        messages: [{ sender: 'partner', time: '17:06', delay: 700, en: 'I was in the park on December 20th! Look at my selfie—full-bloom pink cherry blossoms behind me!', ja: '12月20日に公園にいたんだ！俺の自撮りを見ろ——後ろに満開のピンクの桜が咲いてるだろ！' }],
        choices: [
          { labelEn: '[Present Evidence] Cherry blossoms bloom in SPRING, not December 20th! That’s an old photo!', labelJa: '【証拠突きつけ】桜は春に咲くもので12月20日に満開になるはずがありません！古い写真ですね！', requiresEvidence: 'ev_c56_dec', nextNodeId: 'yuta_cornered' },
          { labelEn: 'Wow, winter sakura is rare!', labelJa: 'わあ、冬の桜は珍しいですね！', nextNodeId: 'yuta_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Nice pink background!', labelJa: '綺麗なピンクの背景ですね！', nextNodeId: 'yuta_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      yuta_wrong: {
        messages: [{ sender: 'partner', time: '17:07', delay: 650, en: 'Super rare, right?!', ja: '超珍しいだろ！？' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Cherry blossoms don’t bloom in December!', labelJa: '【証拠突きつけ】待て！12月に満開の桜が咲くわけがない！', requiresEvidence: 'ev_c56_dec', nextNodeId: 'yuta_cornered' }
        ]
      },
      yuta_cornered: {
        messages: [{ sender: 'partner', time: '17:08', delay: 850, en: 'S-Spring?! I just picked a nice selfie from my phone...!!', ja: 'は、春！？スマホから適当に映える自撮りを選んだだけなのに…！！' }],
        giveEvidence: 'ev_c56_spring',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #57 ====================
  {
    id: 'case57',
    code: 'CASE #57',
    levelTag: 'high',
    title: 'The One-Way Street Lie',
    difficulty: '📘 高校標準 (交通ルール)',
    summary: '駅前通りのひき逃げ事件！「北から南へルール通り走った」と言う運転手だが、その道は南から北への一方通行だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking one-way street sign...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning drivers...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing wrong-way lie...', transUsed: 1 }
      ]
    },
    hints: [
      'Oak Street は「南から北（South to North ONLY）」の一方通行です！',
      '北から南（North to South）へ走ると逆走になります。',
      '「北から南へ標識通りに走った」と嘘をついている人物を見つけましょう！'
    ],
    suspects: [
      { id: 'claire', name: 'Claire (Witness)' },
      { id: 'sam', name: 'Sam (Delivery Driver)' },
      { id: 'victor', name: 'Victor (Driver)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c57_oneway_lie',
      truthJa: '真犯人は Victor。南から北への一方通行を「北から南へ正しく走った」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Victor（運転手）\n【決定的証拠】One-Way Street Lie（一方通行の嘘）\n\n【事件の詳しい解説】\n・Oak Streetは南→北の一方通行でした。Victorが「北→南へルール通り走った」と嘘をつき、逆走逃走したことがバレました！'
    },
    evidences: {
      ev_c57_sign: { id: 'ev_c57_sign', title: 'One-Way Sign (一方通行標識)', desc: 'Oak Street is ONE-WAY going SOUTH TO NORTH ONLY!', descJa: 'Oak通りは「南から北（South to North）」への一方通行専用！', source: 'Det. Miller' },
      ev_c57_oneway_lie: { id: 'ev_c57_oneway_lie', title: 'Wrong Direction Lie (逆走の嘘)', desc: 'Victor claimed he drove North-to-South legally on Oak Street—impossible!', descJa: 'Victorは「北から南へ合法的に走った」とありえない嘘をついた！', source: 'Victor' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Traffic Unit', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'claire', name: 'Claire', role: 'Witness', avatar: '🚶‍♀️', unlocked: true, startNodeId: 'claire_start' },
      { id: 'sam', name: 'Sam', role: 'Delivery Driver', avatar: '🚚', unlocked: true, startNodeId: 'sam_start' },
      { id: 'victor', name: 'Victor', role: 'Driver', avatar: '🚗', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '21:10', delay: 600, en: 'A hit-and-run happened on Oak Street at 20:50!', ja: '20:50にOak通りでひき逃げ事件が起きた！' },
          { sender: 'partner', time: '21:10', delay: 750, en: 'Note: Oak Street is ONE-WAY going SOUTH TO NORTH ONLY!', ja: '注意：Oak通りは「南から北（SOUTH TO NORTH）」への一方通行だ！' }
        ],
        giveEvidence: 'ev_c57_sign',
        advanceChapter: 1,
        choices: [
          { labelEn: 'South to North only! Checking the drivers now.', labelJa: '南から北のみですね！運転手たちに聞きます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Can you drive North to South legally?', labelJa: '北から南へ走っても合法ですよね？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Claire!', labelJa: 'Claireを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '21:11', delay: 650, en: 'That would be driving the wrong way! Talk to Claire, Sam, and Victor.', ja: 'それは逆走だ！Claire、Sam、Victorと話してくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '21:11', delay: 600, en: 'Watch who lies about direction!', ja: '走る方角の嘘に気をつけろ！' }], choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '21:12', delay: 650, en: 'A black car sped the wrong way down Oak Street at 20:50! Victor drives a black car!', ja: '20:50に黒い車がOak通りを猛スピードで逆走していきました！Victorの車が黒です！' }],
        choices: [
          { labelEn: 'Thanks, I will question Victor!', labelJa: 'ありがとう、Victorに聞きます！', nextNodeId: 'claire_ok' },
          { labelEn: 'Did you drive the car?', labelJa: 'あなたが運転しましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color was the street?', labelJa: '通りは何色でしたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '21:13', delay: 650, en: 'Talk to Victor!', ja: 'Victorと話してください！' }],
        choices: [{ labelEn: 'Talking to Victor now.', labelJa: 'Victorと話します。', nextNodeId: 'claire_ok' }]
      },
      claire_ok: { messages: [{ sender: 'partner', time: '21:13', delay: 600, en: 'Be careful!', ja: '気をつけて！' }], advanceChapter: 2, choices: [] },
      sam_start: {
        messages: [{ sender: 'partner', time: '21:14', delay: 650, en: 'I drive South-to-North on Oak Street every day! Never North-to-South!', ja: '毎日Oak通りを南から北へ走ってるよ！北から南は逆走だからね！' }],
        choices: [
          { labelEn: 'Got it, thanks!', labelJa: '了解、ありがとう！', nextNodeId: 'sam_ok' },
          { labelEn: 'Did you hit someone?', labelJa: '誰かを轢きましたか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is your truck black?', labelJa: 'トラックは黒いですか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sam_wrong: {
        messages: [{ sender: 'partner', time: '21:15', delay: 650, en: 'White truck! Ask Victor!', ja: '白いトラックだよ！Victorに聞いてくれ！' }],
        choices: [{ labelEn: 'Asking Victor now.', labelJa: 'Victorに聞きます。', nextNodeId: 'sam_ok' }]
      },
      sam_ok: { messages: [{ sender: 'partner', time: '21:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      victor_start: {
        messages: [{ sender: 'partner', time: '21:16', delay: 700, en: 'I follow every traffic law! At 20:50, I drove legally from NORTH to SOUTH on Oak Street without breaking any rule!', ja: '俺は交通ルールを守る男だ！20:50はOak通りを「北から南へ」ルール通りに合法的に走っていたぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Oak Street is ONE-WAY South-to-North! Driving North-to-South is illegal wrong-way driving!', labelJa: '【証拠突きつけ】Oak通りは南から北への一方通行です！北から南へ走ったら逆走になります！', requiresEvidence: 'ev_c57_sign', nextNodeId: 'victor_cornered' },
          { labelEn: 'Great safe driving!', labelJa: '安全運転で素晴らしいですね！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where did you go?', labelJa: 'どこへ行きましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '21:17', delay: 650, en: 'Always safe!', ja: 'いつでも安全運転さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Oak Street is South-to-North ONLY!', labelJa: '【証拠突きつけ】待て！Oak通りは南から北への一方通行だ！', requiresEvidence: 'ev_c57_sign', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '21:18', delay: 850, en: 'O-One-way?! I didn’t see the sign in the dark...!!', ja: 'い、一方通行！？暗くて標識が見えなかったんだ…！！' }],
        giveEvidence: 'ev_c57_oneway_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #58 ====================
  {
    id: 'case58',
    code: 'CASE #58',
    levelTag: 'high',
    title: 'The Spotless Coffee Mug',
    difficulty: '📘 高校標準 (物的矛盾)',
    summary: '会社の休憩室で社員が毒入りコーヒーで倒れた！「自分も同じポットからマグに注いで飲んだ」と言う同僚だが、彼のマグカップは新品同様に真っ白だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking poisoned coffee pot...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Inspecting everyone’s mugs...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing clean mug lie...', transUsed: 1 }
      ]
    },
    hints: [
      '休憩室のコーヒーポットに毒が入っていました。本当にそのポットから飲んだなら、マグカップの内側に「コーヒーの跡（coffee stains）」がついているはずです。',
      'しかし Ken のマグカップだけは中が「1滴も飲まれていないかのように真っ白（completely clean, zero stains）」でした！',
      'なぜ Ken だけがコーヒーを注ぐフリをして飲まなかったのでしょうか？中に毒が入っていることを知っていたからです！'
    ],
    suspects: [
      { id: 'anna', name: 'Anna (Designer)' },
      { id: 'leo', name: 'Leo (Engineer)' },
      { id: 'ken', name: 'Ken (Accountant)' }
    ],
    solution: {
      culpritId: 'ken',
      evidenceId: 'ev_c58_clean_mug',
      truthJa: '真犯人は Ken。毒入りポットから「飲んだ」と嘘をついたが、マグカップにコーヒーの跡が一滴もついていなかった。',
      detailedSolutionJa:
        '【真犯人】Ken（経理）\n【決定的証拠】Spotless White Mug（一滴の跡もないマグ）\n\n【事件の詳しい解説】\n・Kenは「自分も同じポットから飲んで無事だった」とアリバイを作ろうとしましたが、彼の白いマグカップの内側は完全に綺麗（zero coffee stains）で、一口も飲んでいないことがバレました！'
    },
    evidences: {
      ev_c58_clean_mug: { id: 'ev_c58_clean_mug', title: 'Spotless White Mug (真っ白なマグ)', desc: 'Anna noticed Ken’s white mug has ZERO coffee stains inside—he never poured or drank any coffee!', descJa: 'Annaの証言：Kenの白いマグカップの内側にはコーヒーの跡が1滴もなかった！', source: 'Anna' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'anna', name: 'Anna', role: 'Designer', avatar: '☕', unlocked: true, startNodeId: 'anna_start' },
      { id: 'leo', name: 'Leo', role: 'Engineer', avatar: '💻', unlocked: true, startNodeId: 'leo_start' },
      { id: 'ken', name: 'Ken', role: 'Accountant', avatar: '🥤', unlocked: true, startNodeId: 'ken_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:10', delay: 600, en: 'Someone poisoned the breakroom coffee pot at 14:50!', ja: '14:50に休憩室のコーヒーポットに毒が入れられた！' },
          { sender: 'partner', time: '15:10', delay: 750, en: 'Check who actually drank from the pot and who only pretended!', ja: '誰が本当に飲んで、誰が飲むフリをしたのか調べてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking everyone’s coffee mugs now!', labelJa: '全員のマグカップを調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Let’s drink from the pot!', labelJa: 'ポットから飲んでみましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Arrest Anna!', labelJa: 'Annaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:11', delay: 650, en: 'Do NOT drink it! Ask Anna, Leo, and Ken.', ja: '飲むな！Anna、Leo、Kenに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:11', delay: 600, en: 'Look at the mugs!', ja: 'マグカップに注目だ！' }], choices: [] },
      anna_start: {
        messages: [{ sender: 'partner', time: '15:12', delay: 650, en: 'I only drank tea today, thank goodness! Wait—I noticed something weird about Ken’s white mug!', ja: '私は今日紅茶だけだったから助かったわ！待って——Kenの白いマグに変な点があったの！' }],
        choices: [
          { labelEn: 'What did you notice about Ken’s mug?', labelJa: 'Kenのマグの何に気づきましたか？', nextNodeId: 'anna_saw' },
          { labelEn: 'Did you poison the tea?', labelJa: '紅茶に毒を入れましたか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you like coffee?', labelJa: 'コーヒーは好きですか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      anna_wrong: {
        messages: [{ sender: 'partner', time: '15:13', delay: 650, en: 'Ask about Ken’s white mug!', ja: 'Kenの白いマグについて聞いてください！' }],
        choices: [{ labelEn: 'What about Ken’s mug?', labelJa: 'Kenのマグはどうでしたか？', nextNodeId: 'anna_saw' }]
      },
      anna_saw: {
        messages: [{ sender: 'partner', time: '15:13', delay: 750, en: 'Ken’s white mug is 100% spotless inside—ZERO coffee stains or drops, and it wasn’t washed!', ja: 'Kenの白いマグの内側が100%真っ白で、コーヒーのシミも水滴も一切なかったの！洗ってもいないのに！' }],
        giveEvidence: 'ev_c58_clean_mug',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '15:14', delay: 650, en: 'I drank water all afternoon. Ken was bragging that he drank two cups of coffee!', ja: '午後は水しか飲んでないよ。Kenはコーヒーを2杯飲んだって自慢してたな！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Ken!', labelJa: 'ありがとう、Kenに聞いてみます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you poison the water?', labelJa: '水に毒を入れましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How many cups did you drink?', labelJa: '何杯飲みましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '15:15', delay: 650, en: 'Confront Ken!', ja: 'Kenを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Ken now.', labelJa: 'Kenを問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '15:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '15:16', delay: 700, en: 'I couldn’t be the poisoner! I drank a full cup of coffee from that exact pot at 14:55 and I feel fine!', ja: '俺が犯人なわけないだろ！14:55にその同じポットからコーヒーを1杯丸々飲んだのにピンピンしてるんだぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your unwashed white mug is 100% spotless inside—you NEVER drank a drop!', labelJa: '【証拠突きつけ】洗っていないのにあなたの白いマグの内側は真っ白で跡がありません！1滴も飲んでいませんね！', requiresEvidence: 'ev_c58_clean_mug', nextNodeId: 'ken_cornered' },
          { labelEn: 'You have a strong stomach!', labelJa: '胃腸が強いんですね！', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you add sugar?', labelJa: '砂糖を入れましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '15:17', delay: 650, en: 'Super strong! So leave me alone.', ja: '超強いんだ！もう放っておいてくれ。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your mug has ZERO coffee stains!', labelJa: '【証拠突きつけ】待て！お前のマグにはコーヒーの跡が1滴もないぞ！', requiresEvidence: 'ev_c58_clean_mug', nextNodeId: 'ken_cornered' }
        ]
      },
      ken_cornered: {
        messages: [{ sender: 'partner', time: '15:18', delay: 850, en: 'S-Spotless?! I only pretended to sip from an empty mug...!!', ja: 'ま、真っ白！？空のマグカップで飲むフリをしただけだったのに…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #59 ====================
  {
    id: 'case59',
    code: 'CASE #59',
    levelTag: 'high',
    title: 'The 0% Battery Call',
    difficulty: '📘 高校標準 (スマホ電源矛盾)',
    summary: '塾の自習室から参考書と財布が盗まれた！「18:00に友達からスマホに電話がかかってきて話していた」と言う容疑者だが、スマホの電池は17:30に0%になっていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking phone battery log...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Checking call history...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing dead phone lie...', transUsed: 1 }
      ]
    },
    hints: [
      '犯行時刻は「18:00」。Daiki のスマホは「17:30にバッテリー残量0%で電源が切れた」状態です（充電器も持っていない）。',
      '18:00に電源が切れたスマホで友達と通話することは不可能です！',
      'スマホの電源切れ記録を突きつけて、Daiki の嘘を暴きましょう。'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Reception)' },
      { id: 'leo', name: 'Leo (Student)' },
      { id: 'daiki', name: 'Daiki (Student)' }
    ],
    solution: {
      culpritId: 'daiki',
      evidenceId: 'ev_c59_battery',
      truthJa: '真犯人は Daiki。17:30に電池が切れたスマホで「18:00に通話していた」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Daiki\n【決定的証拠】0% Battery Since 17:30（17:30から電池切れ）\n\n【事件の詳しい解説】\n・Daikiは「18:00は廊下でスマホ通話していた」と主張しましたが、17:30から電池0%で電源が落ちており（充電器もなし）、通話が不可能だったため嘘がバレました！'
    },
    evidences: {
      ev_c59_battery: { id: 'ev_c59_battery', title: '0% Battery Since 17:30 (17:30から電池切れ)', desc: 'Yui saw Daiki’s phone die at 0% battery at 17:30, and he had no charger!', descJa: 'Yuiの証言：Daikiのスマホは17:30に0%で電源が切れ、充電器も持っていなかった！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Reception', avatar: '🔋', unlocked: true, startNodeId: 'yui_start' },
      { id: 'leo', name: 'Leo', role: 'Student', avatar: '📖', unlocked: true, startNodeId: 'leo_start' },
      { id: 'daiki', name: 'Daiki', role: 'Student', avatar: '📱', unlocked: true, startNodeId: 'daiki_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '18:25', delay: 600, en: 'A wallet was stolen from the cram school study room at 18:00!', ja: '18:00に塾の自習室から財布が盗まれた！' },
          { sender: 'partner', time: '18:25', delay: 750, en: 'Question Yui, Leo, and Daiki carefully!', ja: 'Yui、Leo、Daikiを慎重に尋問してくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Starting interviews now!', labelJa: '聞き込みを始めます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Leo!', labelJa: 'Leoを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Check the blackboard.', labelJa: '黒板を調べよう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '18:26', delay: 650, en: 'Talk to everyone first!', ja: 'まず全員と話してくれ！' }],
        choices: [{ labelEn: 'Checking Yui first.', labelJa: 'まずYuiに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '18:26', delay: 600, en: 'Watch for phone alibis!', ja: 'スマホのアリバイに注意だ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '18:27', delay: 650, en: 'Daiki asked me for a phone charger at 17:30 because his battery hit 0%!', ja: '17:30にDaikiが「電池0%で切れたから充電器貸して」と聞きに来ました！' }],
        choices: [
          { labelEn: 'Did you lend him a charger?', labelJa: '充電器を貸してあげましたか？', nextNodeId: 'yui_info' },
          { labelEn: 'Did you steal the wallet?', labelJa: '財布を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What phone do you use?', labelJa: '何のスマホを使っていますか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '18:28', delay: 650, en: 'Ask if I lent him a charger!', ja: '充電器を貸したかどうか聞いてください！' }],
        choices: [{ labelEn: 'Did you lend him a charger?', labelJa: '充電器を貸しましたか？', nextNodeId: 'yui_info' }]
      },
      yui_info: {
        messages: [{ sender: 'partner', time: '18:28', delay: 750, en: 'No, we didn’t have his cable! His phone stayed completely dead at 0%!', ja: 'いいえ、彼のケーブルがなくて！彼のスマホは0%のまま完全に死んでいました！' }],
        giveEvidence: 'ev_c59_battery',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '18:29', delay: 650, en: 'I was in math class from 17:45 to 18:45. Daiki skipped class!', ja: '17:45〜18:45まで数学の授業にいたよ。Daikiは授業をサボっていたな！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Daiki!', labelJa: 'ありがとう、Daikiを問い詰めます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you steal the wallet?', labelJa: '財布を盗みましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is math fun?', labelJa: '数学は楽しいですか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '18:30', delay: 650, en: 'Talk to Daiki!', ja: 'Daikiと話してみて！' }],
        choices: [{ labelEn: 'Talking to Daiki now.', labelJa: 'Daikiと話します。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '18:30', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      daiki_start: {
        messages: [{ sender: 'partner', time: '18:31', delay: 700, en: 'I wasn’t in the study room at 18:00! I was outside talking on my smartphone with my friend from 17:55 to 18:10!', ja: '18:00に自習室になんかいなかった！17:55から18:10まで外で友達とスマホで通話していたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your phone died at 0% battery at 17:30 with NO charger! You couldn’t make a call at 18:00!', labelJa: '【証拠突きつけ】17:30に電池0%で電源が切れ充電器もありませんでした！18:00に通話できるはずがありません！', requiresEvidence: 'ev_c59_battery', nextNodeId: 'daiki_cornered' },
          { labelEn: 'Who did you call?', labelJa: '誰に電話しましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, good alibi!', labelJa: 'なるほど、いいアリバイですね！', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      daiki_wrong: {
        messages: [{ sender: 'partner', time: '18:32', delay: 650, en: 'Just a friend! Bye!', ja: 'ただの友達だよ！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your phone was dead at 0% since 17:30!', labelJa: '【証拠突きつけ】待て！17:30からスマホは電池0%で死んでいたぞ！', requiresEvidence: 'ev_c59_battery', nextNodeId: 'daiki_cornered' }
        ]
      },
      daiki_cornered: {
        messages: [{ sender: 'partner', time: '18:33', delay: 850, en: 'B-Battery?! I forgot I asked Yui for a charger...!!', ja: 'で、電池！？Yuiに充電器を借りに行ったのを忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #60 ====================
  {
    id: 'case60',
    code: 'CASE #60',
    levelTag: 'high',
    title: 'The Mirror Image Scar',
    difficulty: '📘 高校標準 (鏡像の罠)',
    summary: 'ダンススタジオの金庫破り事件！「鏡に映った犯人の左腕に傷があった」と言う目撃者の証言。鏡の法則なら本当の傷は「右腕」にあるはず！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 215,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking mirror reflection...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Comparing left vs right arm...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Identifying true scar side...', transUsed: 1 }
      ]
    },
    hints: [
      'ダンススタジオの壁一面の「鏡（mirror）」に映った姿を見た目撃者は「鏡の中の左腕に傷があった」と言いました！',
      '鏡は左右反転するため、鏡の中で左腕に見えた傷は、本人の実際の体では「右腕（RIGHT arm）」にあります！',
      '左腕に傷がある Jin は冤罪！右腕に傷があり、しかも19:00のアリバイが怪しい Ryota が真犯人です！'
    ],
    suspects: [
      { id: 'jin', name: 'Jin (Left-arm Scar)' },
      { id: 'mina', name: 'Mina (Witness)' },
      { id: 'ryota', name: 'Ryota (Right-arm Scar)' }
    ],
    solution: {
      culpritId: 'ryota',
      evidenceId: 'ev_c60_mirror_flip',
      truthJa: '真犯人は右腕に傷がある Ryota。鏡越しに見えた「左腕の傷」は左右反転で実際は右腕だった。',
      detailedSolutionJa:
        '【真犯人】Ryota（右腕に傷）\n【決定的証拠】Mirror Left/Right Flip（鏡の左右反転）\n\n【事件の詳しい解説】\n・Minaはスタジオの鏡越しに「左腕に傷がある男」を見ました。\n・そのため左腕に傷があるJinが疑われましたが、鏡像は左右反転するため、実際の傷は「右腕（right arm）」にあるRyotaが真犯人でした！'
    },
    evidences: {
      ev_c60_mirror_flip: { id: 'ev_c60_mirror_flip', title: 'Mirror Reflection Witness (鏡越しの目撃)', desc: 'Mina saw the thief IN THE MIRROR with a scar on the "left arm"—which means the real scar is on the RIGHT arm!', descJa: 'Minaは「鏡の中」で左腕に傷を見た！＝実際の犯人の傷は「右腕（RIGHT arm）」にある！', source: 'Mina' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'mina', name: 'Mina', role: 'Witness', avatar: '🪞', unlocked: true, startNodeId: 'mina_start' },
      { id: 'jin', name: 'Jin', role: 'Left-arm Scar', avatar: '💃', unlocked: true, startNodeId: 'jin_start' },
      { id: 'ryota', name: 'Ryota', role: 'Right-arm Scar', avatar: '🕺', unlocked: true, startNodeId: 'ryota_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '19:30', delay: 600, en: 'Cash was stolen from the dance studio safe at 19:00!', ja: '19:00にダンススタジオの金庫から現金が盗まれた！' },
          { sender: 'partner', time: '19:30', delay: 750, en: 'Ask Mina carefully how she saw the culprit!', ja: 'Minaがどうやって犯人を見たのか詳しく聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking with Mina now!', labelJa: 'Minaに確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Jin right away!', labelJa: '今すぐJinを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Let’s dance!', labelJa: '踊りましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '19:31', delay: 650, en: 'Talk to Mina first!', ja: 'まずMinaと話してくれ！' }],
        choices: [{ labelEn: 'Asking Mina now.', labelJa: 'Minaに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '19:31', delay: 600, en: 'Watch out for mirrors!', ja: '鏡のトリックに気をつけろ！' }], choices: [] },
      mina_start: {
        messages: [{ sender: 'partner', time: '19:32', delay: 650, en: 'I peeked through the doorway and saw the thief’s reflection IN THE STUDIO MIRROR!', ja: 'ドアの隙間から覗いたら、スタジオの「鏡に映った」犯人が見えました！' }],
        choices: [
          { labelEn: 'Which arm had a scar in the mirror reflection?', labelJa: '鏡に映った姿のどちらの腕に傷がありましたか？', nextNodeId: 'mina_scar' },
          { labelEn: 'Did you steal the cash?', labelJa: 'お金を盗みましたか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How big is the mirror?', labelJa: '鏡はどれくらいの大きさですか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mina_wrong: {
        messages: [{ sender: 'partner', time: '19:33', delay: 650, en: 'Ask which arm had the scar in the mirror!', ja: '鏡の中でどちらの腕に傷があったか聞いて！' }],
        choices: [{ labelEn: 'Which arm had the scar in the mirror?', labelJa: '鏡の中でどちらの腕に傷がありましたか？', nextNodeId: 'mina_scar' }]
      },
      mina_scar: {
        messages: [{ sender: 'partner', time: '19:33', delay: 750, en: 'In the mirror reflection, the scar was on the LEFT arm! Wait—so in real life, that’s the RIGHT arm!', ja: '鏡の反射では「左腕」に見えました！待って——つまり現実では「右腕」ですね！' }],
        giveEvidence: 'ev_c60_mirror_flip',
        advanceChapter: 2,
        choices: []
      },
      jin_start: {
        messages: [{ sender: 'partner', time: '19:34', delay: 650, en: 'Yes, I have a scar on my LEFT arm, but I was at home! Plus Mina saw a mirror image!', ja: '俺の傷は「左腕」だけど家にいたよ！それにMinaが見たのは鏡像だろ！' }],
        choices: [
          { labelEn: 'True! A mirror flips left to right!', labelJa: '確かに！鏡は左右反転しますね！', nextNodeId: 'jin_ok' },
          { labelEn: 'You have a scar on your left arm, so you’re guilty!', labelJa: '左腕に傷があるからあなたが犯人です！', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Where did you get the scar?', labelJa: 'どこで怪我をしたのですか？', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      jin_wrong: {
        messages: [{ sender: 'partner', time: '19:35', delay: 650, en: 'Check Ryota! He has a scar on his RIGHT arm!', ja: 'Ryotaを調べろ！あいつの傷は「右腕」だぞ！' }],
        choices: [{ labelEn: 'Checking Ryota now!', labelJa: 'Ryotaを調べます！', nextNodeId: 'jin_ok' }]
      },
      jin_ok: { messages: [{ sender: 'partner', time: '19:35', delay: 600, en: 'Go confront Ryota!', ja: 'Ryotaを問い詰めてくれ！' }], choices: [] },
      ryota_start: {
        messages: [{ sender: 'partner', time: '19:36', delay: 700, en: 'Ha! Mina said she saw a scar on the LEFT arm! My scar is on my RIGHT arm, so it wasn’t me!', ja: 'ハハ！Minaは「左腕の傷」を見たんだろ？俺の傷は「右腕」だから俺じゃないな！' }],
        choices: [
          { labelEn: '[Present Evidence] Mina saw you IN THE MIRROR! A mirror flips left and right—so the real scar is on the RIGHT arm!', labelJa: '【証拠突きつけ】Minaは「鏡の中」で見たんです！鏡は左右反転するので、本当の傷はあなたの「右腕」です！', requiresEvidence: 'ev_c60_mirror_flip', nextNodeId: 'ryota_cornered' },
          { labelEn: 'Oh, sorry! Right arm clears you!', labelJa: 'あ、すみません！右腕なら無実ですね！', nextNodeId: 'ryota_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'How did you hurt your right arm?', labelJa: '右腕はどうして怪我したのですか？', nextNodeId: 'ryota_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ryota_wrong: {
        messages: [{ sender: 'partner', time: '19:37', delay: 650, en: 'Totally cleared!', ja: '完全に無実さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! She saw you IN THE MIRROR! Left in a mirror = RIGHT in reality!', labelJa: '【証拠突きつけ】待て！鏡越しの左腕＝現実の右腕だ！', requiresEvidence: 'ev_c60_mirror_flip', nextNodeId: 'ryota_cornered' }
        ]
      },
      ryota_cornered: {
        messages: [{ sender: 'partner', time: '19:38', delay: 850, en: 'M-Mirror?! I forgot mirrors flip left and right...!!', ja: 'か、鏡！？鏡が左右反転するのを忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #61 ====================
  {
    id: 'case61',
    code: 'CASE #61',
    levelTag: 'high',
    title: 'The Overweight Elevator',
    difficulty: '📘 高校標準 (重量制限)',
    summary: '倉庫の350kgの金庫から大金が消えた！「1人でエレベーターに350kgの金庫を乗せて運んだ」と言う容疑者だが、最大積載量は300kgだった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking elevator weight limit...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Checking 350kg safe...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing fake move story...', transUsed: 1 }
      ]
    },
    hints: [
      '倉庫の貨物エレベーターは最大積載量「300kg（Max Load: 300kg）」で、超えると警報が鳴って動きません！',
      'Kaito は「上司に頼まれて350kgの金庫をエレベーターで1人で1階へ運んだだけ」と嘘をつきます。',
      '350kgの金庫を乗せたら重量オーバーで動かないため、実際は金庫ではなく「中身のお金だけ」を抜いた犯人です！'
    ],
    suspects: [
      { id: 'yuka', name: 'Yuka (Warehouse Chief)' },
      { id: 'ren', name: 'Ren (Driver)' },
      { id: 'kaito', name: 'Kaito (Part-timer)' }
    ],
    solution: {
      culpritId: 'kaito',
      evidenceId: 'ev_c61_weight',
      truthJa: '真犯人は Kaito。最大積載300kgのエレベーターで「350kgの金庫を運んだ」と不可能な嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Kaito（アルバイト）\n【決定的証拠】300kg Elevator Limit（300kg積載制限）\n\n【事件の詳しい解説】\n・エレベーターは300kgを超えると停止するため、350kgの金庫を乗せることは不可能。Kaitoの作り話がバレました！'
    },
    evidences: {
      ev_c61_weight: { id: 'ev_c61_weight', title: '300kg Max Load (積載制限300kg)', desc: 'The cargo elevator stops and alarms if weight exceeds 300kg. The safe weighs 350kg!', descJa: '貨物エレベーターは最大300kg制限。金庫は350kgあるため絶対に乗らない！', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuka', name: 'Yuka', role: 'Warehouse Chief', avatar: '📦', unlocked: true, startNodeId: 'yuka_start' },
      { id: 'ren', name: 'Ren', role: 'Driver', avatar: '🚚', unlocked: true, startNodeId: 'ren_start' },
      { id: 'kaito', name: 'Kaito', role: 'Part-timer', avatar: '⚖️', unlocked: true, startNodeId: 'kaito_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Cash vanished from the 350kg safe on the 3rd floor!', ja: '3階にある350kgの金庫から現金が消えた！' },
          { sender: 'partner', time: '16:10', delay: 750, en: 'Note: The cargo elevator has a strict 300kg Max Load—it locks automatically over 300kg!', ja: '注意：貨物エレベーターは最大積載300kg制限で、超えるとロックして動かないぞ！' }
        ],
        giveEvidence: 'ev_c61_weight',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So a 350kg safe CANNOT ride that elevator!', labelJa: 'つまり350kgの金庫はそのエレベーターに乗せられませんね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Let’s put 400kg in it!', labelJa: '400kg乗せてみましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yuka!', labelJa: 'Yukaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'No! Question Yuka, Ren, and Kaito!', ja: 'ダメだ！Yuka、Ren、Kaitoに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'Listen to their stories!', ja: '言い分を聞いてくれ！' }], choices: [] },
      yuka_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'I left the 350kg safe on the 3rd floor, and only Kaito stayed behind!', ja: '350kgの金庫は3階に置いたままで、残っていたのはKaitoだけです！' }],
        choices: [
          { labelEn: 'Did Kaito say he moved the safe?', labelJa: 'Kaitoは金庫を動かしたと言っていましたか？', nextNodeId: 'yuka_ok' },
          { labelEn: 'Did you carry 350kg?', labelJa: '350kgを運びましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How heavy is a truck?', labelJa: 'トラックは何kgですか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuka_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Ask Kaito!', ja: 'Kaitoに聞いてください！' }],
        choices: [{ labelEn: 'Asking Kaito now.', labelJa: 'Kaitoに聞きます。', nextNodeId: 'yuka_ok' }]
      },
      yuka_ok: { messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Yes, Kaito made up a weird story about moving it!', ja: 'はい、Kaitoが金庫を運んだと変な話をしていました！' }], advanceChapter: 2, choices: [] },
      ren_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I was parked outside. Kaito came out with a heavy backpack!', ja: '外にトラックを停めていたよ。Kaitoが重いリュックを背負って出てきたんだ！' }],
        choices: [
          { labelEn: 'Got it, thanks!', labelJa: '了解、ありがとう！', nextNodeId: 'ren_ok' },
          { labelEn: 'Did you lift 350kg?', labelJa: '350kgを持ち上げましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where are you driving?', labelJa: 'どこへ運転しますか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'Confront Kaito!', ja: 'Kaitoを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Kaito now.', labelJa: 'Kaitoを問い詰めます。', nextNodeId: 'ren_ok' }]
      },
      ren_ok: { messages: [{ sender: 'partner', time: '16:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      kaito_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'I didn’t steal the cash! I put the entire 350kg safe onto the cargo elevator by myself and took it to the 1st floor!', ja: '現金なんて盗んでないぞ！俺一人で350kgの金庫ごと貨物エレベーターに乗せて1階に降ろしただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The elevator locks over 300kg! You CANNOT put a 350kg safe on it!', labelJa: '【証拠突きつけ】エレベーターは300kg制限で止まります！350kgの金庫を乗せられるはずがありません！', requiresEvidence: 'ev_c61_weight', nextNodeId: 'kaito_cornered' },
          { labelEn: 'Wow, you are super strong!', labelJa: 'わあ、すごく力持ちですね！', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, good work!', labelJa: '分かりました、お疲れ様です！', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Haha, thanks!', ja: 'ハハ、どうも！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! 350kg exceeds the 300kg elevator limit!', labelJa: '【証拠突きつけ】待て！350kgは300kg制限を超えている！', requiresEvidence: 'ev_c61_weight', nextNodeId: 'kaito_cornered' }
        ]
      },
      kaito_cornered: {
        messages: [{ sender: 'partner', time: '16:18', delay: 850, en: '300kg limit?! I didn’t look at the sign... I took the cash in my backpack...!', ja: '300kg制限！？看板を見てなかった…リュックに現金を入れて持ち出したんだ…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #62 ====================
  {
    id: 'case62',
    code: 'CASE #62',
    levelTag: 'high',
    title: 'Color vs Colour Trap',
    difficulty: '📘 高校標準 (米英スペル)',
    summary: '米国人社員になりすました脅迫メールが送られた！しかし文中の "colour" や "favour" という英国式スペルから真犯人が判明する！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 215,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking email spelling...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Comparing US vs UK spelling...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Identifying UK writer...', transUsed: 1 }
      ]
    },
    hints: [
      '脅迫メールには「"colour"（米: color）」と「"favour"（米: favor）」というイギリス英語のスペルが使われていました！',
      '犯人は「アメリカ人の Tom が書いた」と思わせようとしていますが、生粋のアメリカ人は `colour` とは書きません。',
      'イギリス出身で、普段のDMでも `colour` を使っている人物を探しましょう！'
    ],
    suspects: [
      { id: 'tom', name: 'Tom (US Staff)' },
      { id: 'yuki', name: 'Yuki (JP Staff)' },
      { id: 'olivia', name: 'Olivia (UK Staff)' }
    ],
    solution: {
      culpritId: 'olivia',
      evidenceId: 'ev_c62_uk_spell',
      truthJa: '真犯人はイギリス出身の Olivia。米国人Tomになりすました脅迫メールで、うっかり英国式スペル（colour / favour）を使ってしまった。',
      detailedSolutionJa:
        '【真犯人】Olivia（英国出身スタッフ）\n【決定的証拠】British Spelling Match（英国式スペル一致）\n\n【英語の推理ポイント】\n・アメリカ英語：color / favor\n・イギリス英語：colour / favour\n・脅迫メールに "colour" と "favour" が使われており、Olivia自身のDMとも一致したため、米国人Tomへのなりすましが暴かれました！'
    },
    evidences: {
      ev_c62_uk_spell: { id: 'ev_c62_uk_spell', title: 'British Spelling Match (英国式スペル)', desc: 'The fake email used UK spelling ("colour", "favour")—matching Olivia’s British English!', descJa: '偽装メールに英国式スペル（"colour", "favour"）が使われており、Oliviaの英語と一致！', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Cyber Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'tom', name: 'Tom', role: 'US Staff', avatar: '🇺🇸', unlocked: true, startNodeId: 'tom_start' },
      { id: 'yuki', name: 'Yuki', role: 'JP Staff', avatar: '🇯🇵', unlocked: true, startNodeId: 'yuki_start' },
      { id: 'olivia', name: 'Olivia', role: 'UK Staff', avatar: '🇬🇧', unlocked: true, startNodeId: 'olivia_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '14:00', delay: 600, en: 'Someone sent a blackmail email pretending to be Tom (our American manager)!', ja: '誰かが米国人マネージャーのTomになりすまして脅迫メールを送った！' },
          { sender: 'partner', time: '14:00', delay: 750, en: 'Clue: The email uses British spelling—"colour" and "favour" instead of "color" and "favor"!', ja: '手がかり：そのメールは米国式の "color / favor" ではなく英国式の "colour / favour" を使っているぞ！' }
        ],
        giveEvidence: 'ev_c62_uk_spell',
        advanceChapter: 1,
        choices: [
          { labelEn: 'A British speaker wrote it! Let’s check their spelling.', labelJa: 'イギリス英語の話者が書いたのですね！スペルを確認します。', nextNodeId: 'miller_ok' },
          { labelEn: 'Americans always write "colour"!', labelJa: 'アメリカ人はいつも "colour" と書きますよね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Tom immediately!', labelJa: '今すぐTomを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '14:01', delay: 650, en: 'No, Americans write "color"! Talk to Tom, Yuki, and Olivia.', ja: '違う、アメリカ人は "color" だ！Tom、Yuki、Oliviaと話してくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '14:01', delay: 600, en: 'Check how each suspect spells!', ja: 'それぞれのスペル癖を確認してくれ！' }], choices: [] },
      tom_start: {
        messages: [{ sender: 'partner', time: '14:02', delay: 650, en: 'I’m from New York! I ALWAYS write "color" and "favor"—never with a "u"!', ja: '俺はニューヨーク出身だ！いつも "color" と "favor" と書くぞ、"u" なんて入れない！' }],
        choices: [
          { labelEn: 'Who in the office uses British spelling?', labelJa: '社内でイギリス式スペルを使うのは誰ですか？', nextNodeId: 'tom_ok' },
          { labelEn: 'Why did you write "colour"?', labelJa: 'なぜ "colour" と書いたのですか？', nextNodeId: 'tom_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Do you like London?', labelJa: 'ロンドンは好きですか？', nextNodeId: 'tom_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      tom_wrong: {
        messages: [{ sender: 'partner', time: '14:03', delay: 650, en: 'I didn’t! Olivia is from London!', ja: '書いてないよ！Oliviaがロンドン出身だ！' }],
        choices: [{ labelEn: 'Checking Olivia now.', labelJa: 'Oliviaに確認します。', nextNodeId: 'tom_ok' }]
      },
      tom_ok: { messages: [{ sender: 'partner', time: '14:03', delay: 650, en: 'Olivia uses "colour" and "favour" in every email!', ja: 'Oliviaはメールでいつも "colour" や "favour" を使っているぞ！' }], advanceChapter: 2, choices: [] },
      yuki_start: {
        messages: [{ sender: 'partner', time: '14:04', delay: 650, en: 'I learned American English at school, so I write "color" too! Olivia was angry at Tom yesterday.', ja: '私は学校でアメリカ英語を習ったので "color" と書きます！昨日OliviaがTomに怒っていましたよ。' }],
        choices: [
          { labelEn: 'Thanks, I will talk to Olivia!', labelJa: 'ありがとう、Oliviaと話します！', nextNodeId: 'yuki_ok' },
          { labelEn: 'Did you write "favour"?', labelJa: '"favour" と書きましたか？', nextNodeId: 'yuki_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is English hard?', labelJa: '英語は難しいですか？', nextNodeId: 'yuki_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuki_wrong: {
        messages: [{ sender: 'partner', time: '14:05', delay: 650, en: 'Confront Olivia!', ja: 'Oliviaを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Olivia now.', labelJa: 'Oliviaを問い詰めます。', nextNodeId: 'yuki_ok' }]
      },
      yuki_ok: { messages: [{ sender: 'partner', time: '14:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      olivia_start: {
        messages: [{ sender: 'partner', time: '14:06', delay: 700, en: 'Why are you blaming me? Tom clearly sent that email himself! Do me a favour and check his favourite colour!', ja: 'どうして私を疑うの？Tomが自分で送ったに決まってるわ！お願いだから（favour）彼の好きな色（colour）でも調べたら？' }],
        choices: [
          { labelEn: '[Present Evidence] You just used "favour" and "colour"—the EXACT British spellings from the fake email!', labelJa: '【証拠突きつけ】今まさに "favour" と "colour" を使いましたね！偽装メールの英国式スペルと完全一致です！', requiresEvidence: 'ev_c62_uk_spell', nextNodeId: 'olivia_cornered' },
          { labelEn: 'What is your favorite color?', labelJa: '好きな色は何ですか？', nextNodeId: 'olivia_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry for bothering you!', labelJa: '分かりました、失礼しました！', nextNodeId: 'olivia_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      olivia_wrong: {
        messages: [{ sender: 'partner', time: '14:07', delay: 650, en: 'Blue! Now leave me alone.', ja: '青よ！もう放っておいて。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! You used British spelling "colour" and "favour", just like the fake email!', labelJa: '【証拠突きつけ】待て！偽装メールと同じ英国式スペル "colour / favour" を使っている！', requiresEvidence: 'ev_c62_uk_spell', nextNodeId: 'olivia_cornered' }
        ]
      },
      olivia_cornered: {
        messages: [{ sender: 'partner', time: '14:08', delay: 850, en: 'U-UK spelling?! I tried to copy Tom’s style, I forgot to drop the "u"...!!', ja: 'え、英国式スペル！？Tomの文体を真似たつもりだったのに、"u" を抜くのを忘れた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #63 ====================
  {
    id: 'case63',
    code: 'CASE #63',
    levelTag: 'high',
    title: 'The Sealed Red Envelope',
    difficulty: '📘 高校標準 (失言トラップ)',
    summary: '社長室の極秘書類が盗み見られた！「封筒は開けていない」と主張する秘書だが、中にしか入っていないはずの「青いスタンプ」を知っていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking sealed envelope...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Asking office staff...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Catching stamp slip...', transUsed: 1 }
      ]
    },
    hints: [
      '極秘書類は分厚い封筒に入っており、中身（青いスタンプが押された契約書）は開けない限り絶対に見えません。',
      'Kaito は「封筒は開けていない！」と主張します。',
      'しかし「その青いスタンプ（blue stamp）が押された紙は見ていない！」と口走ってしまいます！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Reception)' },
      { id: 'leo', name: 'Leo (Legal)' },
      { id: 'kaito', name: 'Kaito (Assistant)' }
    ],
    solution: {
      culpritId: 'kaito',
      evidenceId: 'ev_c63_stamp_slip',
      truthJa: '真犯人は Kaito。未開封だと主張した封筒の中身（青いスタンプ）を口走ってしまった。',
      detailedSolutionJa:
        '【真犯人】Kaito（アシスタント）\n【決定的証拠】Blue Stamp Slip（青いスタンプの失言）\n\n【事件の詳しい解説】\n・封筒を開けた者しか知らない「青いスタンプ（blue stamp）」をKaitoが口にしたため、盗み見が確定しました！'
    },
    evidences: {
      ev_c63_secret: { id: 'ev_c63_secret', title: 'Secret Inside Envelope (封筒の秘密)', desc: 'Inside the sealed envelope is a contract with a BLUE stamp. Keep "blue stamp" secret!', descJa: '封筒の中には「青いスタンプ」の契約書が入っている。秘密にせよ！', source: 'Det. Miller' },
      ev_c63_stamp_slip: { id: 'ev_c63_stamp_slip', title: 'Blue Stamp Slip (青いスタンプ失言)', desc: 'Kaito shouted "I didn’t read the paper with the blue stamp!" even though the envelope was supposedly unopened!', descJa: 'Kaitoは封筒を開けていないと言ったのに「青いスタンプの紙」を口走った！', source: 'Kaito' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Reception', avatar: '📩', unlocked: true, startNodeId: 'yui_start' },
      { id: 'leo', name: 'Leo', role: 'Legal', avatar: '⚖️', unlocked: true, startNodeId: 'leo_start' },
      { id: 'kaito', name: 'Kaito', role: 'Assistant', avatar: '🕶️', unlocked: true, startNodeId: 'kaito_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Someone opened a confidential envelope and leaked our secret contract!', ja: '誰かが極秘の封筒を開けて、秘密契約書の内容を漏洩させた！' },
          { sender: 'partner', time: '16:10', delay: 750, en: 'Secret: The contract inside has a BLUE stamp. Do NOT mention "blue stamp"!', ja: '秘密：中の契約書には「青いスタンプ（BLUE stamp）」が押されている。誰にも言うなよ！' }
        ],
        giveEvidence: 'ev_c63_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "blue stamp" secret! Questioning them now.', labelJa: '「青いスタンプ」は秘密ですね！聞き込みます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Should I ask about the blue stamp?', labelJa: '青いスタンプについて聞きましょうか？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui!', labelJa: 'Yuiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'Keep it secret!', ja: '秘密にしろ！' }],
        choices: [{ labelEn: 'Got it!', labelJa: '了解！', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'Watch who slips up!', ja: '誰が失言するか見極めろ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'I saw Kaito holding that envelope alone in the copy room!', ja: 'コピー室でKaitoが一人でその封筒を持っているのを見ました！' }],
        choices: [
          { labelEn: 'Did Kaito open it?', labelJa: 'Kaitoは封筒を開けましたか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you see the blue stamp?', labelJa: '青いスタンプを見ましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where is the copy machine?', labelJa: 'コピー機はどこですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'What blue stamp? Talk to Kaito!', ja: '何の青いスタンプですか？Kaitoと話して！' }],
        choices: [{ labelEn: 'Talking to Kaito now.', labelJa: 'Kaitoと話します。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '16:13', delay: 600, en: 'Go ask Kaito!', ja: 'Kaitoに聞いてみて！' }], advanceChapter: 2, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I was in court all afternoon. Only Kaito touched that envelope!', ja: '午後はずっと裁判所にいたよ。その封筒に触ったのはKaitoだけだ！' }],
        choices: [
          { labelEn: 'Thanks for confirming!', labelJa: '確認ありがとう！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you stamp it blue?', labelJa: '青くスタンプを押しましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'How was court?', labelJa: '裁判はどうでしたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'Confront Kaito!', ja: 'Kaitoを問い詰めてくれ！' }],
        choices: [{ labelEn: 'Confronting Kaito now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '16:15', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      kaito_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'I only carried the envelope! It was sealed—I never looked inside!', ja: '封筒を運んだだけだ！封がしてあったから中なんて一切見ていない！' }],
        choices: [
          { labelEn: 'Yui saw you alone in the copy room with the envelope!', labelJa: 'Yuiがコピー室で一人きりで封筒を持つあなたを見ています！', nextNodeId: 'kaito_slip' },
          { labelEn: 'Did you see the blue stamp?', labelJa: '青いスタンプを見ましたか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, sorry!', labelJa: '分かりました、すみません！', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Stop bothering me!', ja: '邪魔するな！' }],
        choices: [{ labelEn: 'Yui saw you alone in the copy room!', labelJa: 'コピー室で一人だったのを見られていますよ！', nextNodeId: 'kaito_slip' }]
      },
      kaito_slip: {
        messages: [{ sender: 'partner', time: '16:17', delay: 850, en: 'I didn’t copy anything—and I definitely didn’t read the contract with the BLUE STAMP!! ...Oops!', ja: 'コピーなんてしてない——それに「青いスタンプ」の契約書なんて絶対に読んでないぞ！！……あっ！' }],
        giveEvidence: 'ev_c63_stamp_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #64 ====================
  {
    id: 'case64',
    code: 'CASE #64',
    levelTag: 'high',
    title: 'Sunset in the East',
    difficulty: '📘 高校標準 (方角の矛盾)',
    summary: '公園の銅像破壊事件！「17:30に東の空（East）に沈む夕日を見ていた」と言う容疑者だが、太陽は西（West）に沈む！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking sunset direction...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning suspects...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing East sunset lie...', transUsed: 1 }
      ]
    },
    hints: [
      '太陽は「東（East）から昇り、西（West）に沈みます」！',
      '事件は夕方17:30に発生。容疑者の Ren は「東の丘に沈む美しい夕日（sunset in the East）を見ていた」と言います。',
      '夕日は西に沈むため、風景を見ていない作り話がバレます！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Painter)' },
      { id: 'ken', name: 'Ken (Jogger)' },
      { id: 'ren', name: 'Ren (Photographer)' }
    ],
    solution: {
      culpritId: 'ren',
      evidenceId: 'ev_c64_sunset_lie',
      truthJa: '真犯人は Ren。「東の空に沈む夕日を見ていた」という自然法則に反する嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Ren（写真家）\n【決定的証拠】Sunset in East Lie（東の夕日の嘘）\n\n【事件の詳しい解説】\n・太陽は西（West）に沈むのに、Renが「東（East）に沈む夕日を見ていた」と嘘をついてアリバイが崩壊しました！'
    },
    evidences: {
      ev_c64_sunset_lie: { id: 'ev_c64_sunset_lie', title: 'East Sunset Lie (東の夕日の嘘)', desc: 'Ren claimed he was watching the sun set in the EAST at 17:30—impossible, as the sun sets in the WEST!', descJa: 'Renは「17:30に東（East）へ沈む夕日を見ていた」とありえない嘘をついた！', source: 'Ren' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Painter', avatar: '🎨', unlocked: true, startNodeId: 'hana_start' },
      { id: 'ken', name: 'Ken', role: 'Jogger', avatar: '🏃', unlocked: true, startNodeId: 'ken_start' },
      { id: 'ren', name: 'Ren', role: 'Photographer', avatar: '🌅', unlocked: true, startNodeId: 'ren_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '18:00', delay: 600, en: 'Someone spray-painted the park statue at 17:30!', ja: '17:30に公園の銅像にスプレーで落書きされた！' },
          { sender: 'partner', time: '18:00', delay: 700, en: 'Check everyone’s 17:30 alibi carefully!', ja: '全員の17:30のアリバイをよく確認してくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking Hana, Ken, and Ren now!', labelJa: 'Hana、Ken、Renに聞きます！', nextNodeId: 'miller_ok' },
          { labelEn: 'The sun sets in the East, right?', labelJa: '太陽は東に沈みますよね？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Hana!', labelJa: 'Hanaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '18:01', delay: 650, en: 'The sun sets in the WEST! Question them now.', ja: '西に沈むんだ！今すぐ聞き込んでくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '18:01', delay: 600, en: 'Watch for direction mistakes!', ja: '方角の間違いに注意だ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '18:02', delay: 650, en: 'I was painting the sunset in the WEST at 17:30. Ren was near the statue!', ja: '17:30に西の空の夕日を描いていたわ。Renが銅像の近くにいたよ！' }],
        choices: [
          { labelEn: 'Thanks, I will question Ren!', labelJa: 'ありがとう、Renに聞きます！', nextNodeId: 'hana_ok' },
          { labelEn: 'Why did you paint the East?', labelJa: 'なぜ東を描いたのですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you spray the statue?', labelJa: '銅像にスプレーしましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '18:03', delay: 650, en: 'WEST! Talk to Ren!', ja: '西ですよ！Renと話して！' }],
        choices: [{ labelEn: 'Talking to Ren now.', labelJa: 'Renと話します。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '18:03', delay: 600, en: 'Good luck!', ja: '頑張って！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '18:04', delay: 650, en: 'I saw Ren holding a spray can near the statue at 17:30!', ja: '17:30に銅像の近くでRenがスプレー缶を持っているのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks for telling me!', labelJa: '教えてくれてありがとう！', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you steal the spray can?', labelJa: 'スプレー缶を盗みましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How fast did you run?', labelJa: 'どれくらい速く走りましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '18:05', delay: 650, en: 'Confront Ren!', ja: 'Renを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Ren now.', labelJa: '問い詰めます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '18:05', delay: 600, en: 'Go get him!', ja: '追い詰めて！' }], choices: [] },
      ren_start: {
        messages: [{ sender: 'partner', time: '18:06', delay: 700, en: 'I wasn’t near the statue at 17:30! I was on the hilltop watching the sun setting in the EAST!', ja: '17:30に銅像の近くになんかいなかった！丘の上で「東（EAST）に沈む夕日」を見ていたんだ！' }],
        choices: [
          { labelEn: '[Present Logic] The sun sets in the WEST, NOT the East! You made up that sunset story!', labelJa: '【論理突きつけ】太陽は東ではなく「西（WEST）」に沈みます！見ていない作り話ですね！', nextNodeId: 'ren_cornered' },
          { labelEn: 'Was the East sunset pretty?', labelJa: '東の夕日は綺麗でしたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Nice alibi!', labelJa: 'いいアリバイですね！', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '18:07', delay: 650, en: 'Gorgeous! So I’m cleared!', ja: '最高だったよ！これで無実だな！' }],
        choices: [
          { labelEn: '[Present Logic] Wait! The sun sets in the WEST, not the East!', labelJa: '【論理突きつけ】待て！太陽は西に沈むんだ、東ではない！', nextNodeId: 'ren_cornered' }
        ]
      },
      ren_cornered: {
        messages: [{ sender: 'partner', time: '18:08', delay: 850, en: 'W-West?! Oh no... I always mix up East and West...!!', ja: 'に、西！？しまった…東と西をいつも間違えるんだ…！！' }],
        giveEvidence: 'ev_c64_sunset_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #65 ====================
  {
    id: 'case65',
    code: 'CASE #65',
    levelTag: 'high',
    title: 'The Unmuted Microphone',
    difficulty: '📘 高校標準 (録音ログ)',
    summary: '極秘会議の内容が外部に漏れた！「ずっとマイクをミュートにしていた」と言う社員だが、会議録画に本人の独り言がバッチリ録音されていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking meeting recording...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Inspecting audio track...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing mute button lie...', transUsed: 1 }
      ]
    },
    hints: [
      '14:00のオンライン会議の自動録画ファイルをチェックしましょう。',
      'Yui が録音ファイルを聞き直すと、14:15に「誰かが小声でパスワードを読み上げてメール送信する音」が入っていました！',
      'ずっとミュートにしていたと嘘をついたのは誰でしょうか？'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Manager)' },
      { id: 'leo', name: 'Leo (Designer)' },
      { id: 'shun', name: 'Shun (Sales)' }
    ],
    solution: {
      culpritId: 'shun',
      evidenceId: 'ev_c65_mic_log',
      truthJa: '真犯人は Shun。「ミュートにしていた」と嘘をついたが、会議の自動録画にShunが秘密を漏洩する音声が録音されていた。',
      detailedSolutionJa:
        '【真犯人】Shun（営業）\n【決定的証拠】Unmuted Recording（ミュート忘れの録音）\n\n【事件の詳しい解説】\n・Shunはミュートボタンを押したつもりで外部へ機密を読み上げており、会議録画に声が丸々残っていました！'
    },
    evidences: {
      ev_c65_mic_log: { id: 'ev_c65_mic_log', title: 'Unmuted Recording (録音された音声)', desc: 'The 14:00 meeting recording clearly captured Shun’s voice leaking the secret code at 14:15!', descJa: '14:00の会議録画に、14:15にShunが極秘コードを読み上げる声がはっきり録音されていた！', source: 'Yui' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Cyber Unit', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Manager', avatar: '👩‍💼', unlocked: true, startNodeId: 'yui_start' },
      { id: 'leo', name: 'Leo', role: 'Designer', avatar: '🎨', unlocked: true, startNodeId: 'leo_start' },
      { id: 'shun', name: 'Shun', role: 'Sales', avatar: '🎙️', unlocked: true, startNodeId: 'shun_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:00', delay: 600, en: 'Our new product code was leaked right after the 14:00 online meeting!', ja: '14:00のオンライン会議直後に新製品のコードが外部へ漏洩した！' },
          { sender: 'partner', time: '15:00', delay: 750, en: 'Check the automatic meeting recording with Yui!', ja: 'Yuiに会議の自動録画を確認してもらってくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Checking the recording with Yui!', labelJa: 'Yuiに録画を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Delete the meeting recording!', labelJa: '会議録画を削除しましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Leo!', labelJa: 'Leoを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:01', delay: 650, en: 'No! Talk to Yui, Leo, and Shun!', ja: 'ダメだ！Yui、Leo、Shunと話してくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:01', delay: 600, en: 'Listen to the audio track!', ja: '音声トラックを確認してくれ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '15:02', delay: 650, en: 'I just replayed the 14:00 meeting recording!', ja: '今ちょうど14:00の会議録画を再生しました！' }],
        choices: [
          { labelEn: 'Whose voice was recorded on the meeting track?', labelJa: '会議の録音に誰の声が残っていましたか？', nextNodeId: 'yui_audio' },
          { labelEn: 'Did you leak the code?', labelJa: 'あなたがコードを漏らしましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Was the video HD?', labelJa: '画質はHDでしたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '15:03', delay: 650, en: 'Ask whose voice was recorded at 14:15!', ja: '14:15に誰の声が録音されていたか聞いてください！' }],
        choices: [{ labelEn: 'Whose voice was recorded?', labelJa: '誰の声が録音されていましたか？', nextNodeId: 'yui_audio' }]
      },
      yui_audio: {
        messages: [{ sender: 'partner', time: '15:03', delay: 800, en: 'At 14:15, Shun’s mic wasn’t muted—it clearly recorded him whispering the secret code over the phone!', ja: '14:15にShunのマイクがミュートになっておらず、彼が電話で秘密コードを読み上げる声が丸々録音されていました！' }],
        giveEvidence: 'ev_c65_mic_log',
        advanceChapter: 2,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '15:04', delay: 650, en: 'I saw Shun’s mic icon stay green at 14:15!', ja: '14:15にShunのマイクアイコンがずっと緑（オン）だったのを見たよ！' }],
        choices: [
          { labelEn: 'Thanks, I will confront Shun!', labelJa: 'ありがとう、Shunを問い詰めます！', nextNodeId: 'leo_ok' },
          { labelEn: 'Was your mic green?', labelJa: 'あなたのマイクも緑でしたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you mute Shun?', labelJa: 'Shunをミュートにしましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '15:05', delay: 650, en: 'Confront Shun!', ja: 'Shunを問い詰めて！' }],
        choices: [{ labelEn: 'Confronting Shun now.', labelJa: '問い詰めます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '15:05', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      shun_start: {
        messages: [{ sender: 'partner', time: '15:06', delay: 700, en: 'I kept my microphone muted the entire meeting! Nobody heard a single word from me!', ja: '会議中はずっとマイクをミュートにしていたぞ！俺の声なんて一言も入っていないはずだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your mic was unmuted at 14:15—the recording captured you leaking the secret code!', labelJa: '【証拠突きつけ】14:15にマイクがオンになっており、秘密コードを読み上げる声が会議録画に丸々残っています！', requiresEvidence: 'ev_c65_mic_log', nextNodeId: 'shun_cornered' },
          { labelEn: 'Good mute discipline!', labelJa: 'しっかりミュートして偉いですね！', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'What headset do you use?', labelJa: '何のヘッドセットを使っていますか？', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      shun_wrong: {
        messages: [{ sender: 'partner', time: '15:07', delay: 650, en: 'Always muted!', ja: 'いつもミュートさ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The 14:15 recording captured your voice!', labelJa: '【証拠突きつけ】待て！14:15の録画にお前の声が録音されているぞ！', requiresEvidence: 'ev_c65_mic_log', nextNodeId: 'shun_cornered' }
        ]
      },
      shun_cornered: {
        messages: [{ sender: 'partner', time: '15:08', delay: 850, en: 'U-Unmuted?! I pressed the spacebar by mistake...!!', ja: 'み、ミュート解除されてた！？間違えてスペースキーを押したのか…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

// =========================================================
// CASE #08: Phantom Hacker in Room 302 (高校標準)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case8',
  code: 'CASE #08',
  levelTag: 'high',
  title: 'Phantom Hacker in Room 302',
  difficulty: '📘 高校標準 (時差・英語トリック)',
  summary: 'IT企業のサーバールームでエンジニアが殺害された！サーバーログに刻まれた「UTC（世界標準時）」の罠と偽りのアリバイを暴け。',
  totalChapters: 4,

  aiProfile: {
    name: 'AI NOVA (Standard)',
    targetSeconds: 235,
    transCount: 1,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Checking server intrusion log...', transUsed: 0 },
      { atSec: 75, chapter: 2, status: 'Converting UTC to JST...', transUsed: 1 },
      { atSec: 150, chapter: 3, status: 'Checking Alex & Nina’s alibis...', transUsed: 1 },
      { atSec: 205, chapter: 4, status: 'Exposing Alex’s timezone slip...', transUsed: 1 }
    ]
  },

  hints: [
    'Det. Miller の報告：サーバーログは「UTC（協定世界時）」で記録されています。日本時間（JST）は UTC + 9時間 です！',
    'サーバーへの不正アクセス時刻は「12:15 UTC」＝ 日本時間の「21:15 JST」です。',
    '営業の Alex は「12:15のランチタイムにはずっと会議室にいた！」と自慢しますが、本当の問題は「21:15」です。さらにRyanが21:15にAlexが302号室から出るのを見ています！'
  ],

  suspects: [
    { id: 'alex', name: 'Alex (Sales Manager)' },
    { id: 'nina', name: 'Nina (Tech Lead)' },
    { id: 'ryan', name: 'Ryan (Intern)' }
  ],

  solution: {
    culpritId: 'alex',
    evidenceId: 'ev_utc_log',
    truthJa: '真犯人は営業部長の Alex。サーバーログの「12:15 UTC」を昼の12:15と勘違いし、夜21:15の犯行を隠そうとして自滅した。',
    detailedSolutionJa:
      '【真犯人】Alex（営業部長）\n【決定的証拠】Server UTC Log（UTC時刻のサーバーログ）\n\n【事件タイムライン＆時差トリック】\n・サーバーの記録：不正ログイン時刻は「12:15 UTC」。\n・日本時間（JST = UTC + 9時間）に直すと、実際の犯行時刻は「21:15 JST（夜9時15分）」！\n\n【なぜAlexが犯人と分かったのか？】\n1. Alexは顧客データを外部に売っており、エンジニアに気づかれて21:15に302号室で口封じの殺害を実行（インターンのRyanが21:15に目撃）。\n2. 尋問されたAlexは「12:15にはランチミーティングをしていた！」と主張。しかし事件は昼の12:15ではなく「12:15 UTC（＝夜21:15 JST）」に起きており、ログを盗み見たAlexがUTCを昼と勘違いしてアリバイを作ったことが決定打となりました。'
  },

  evidences: {
    ev_utc_log: {
      id: 'ev_utc_log',
      title: 'Server UTC Log (UTCサーバーログ)',
      desc: 'Illegal data download & murder occurred at 12:15 UTC (which equals 21:15 JST in Tokyo!).',
      descJa: '不正ダウンロードと犯行は「12:15 UTC」に発生（東京の日本時間では 21:15 JST！）。',
      source: 'Det. Miller'
    },
    ev_nina_card: {
      id: 'ev_nina_card',
      title: 'Nina’s Gym Check-in (ジム入館記録)',
      desc: 'Nina checked into a fitness gym 10km away from 20:30 to 22:00 JST.',
      descJa: 'Ninaは20:30〜22:00 JSTまで10km離れたジムにいた入館記録がある。',
      source: 'Nina'
    },
    ev_ryan_eye: {
      id: 'ev_ryan_eye',
      title: 'Ryan’s Hallway Witness (21:15の目撃)',
      desc: 'Ryan saw Alex rushing out of Server Room 302 at 21:15 JST carrying a USB drive.',
      descJa: 'Ryanは21:15 JSTにAlexがUSBメモリを持って302号室から飛び出してくるのを目撃した。',
      source: 'Ryan'
    }
  },

  rooms: [
    { id: 'miller', name: 'Det. Miller', role: 'Cyber Crime Unit', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
    { id: 'nina', name: 'Nina', role: 'Tech Lead', avatar: '💻', unlocked: true, startNodeId: 'nina_start' },
    { id: 'ryan', name: 'Ryan', role: 'Intern', avatar: '🧑‍💻', unlocked: true, startNodeId: 'ryan_start' },
    { id: 'alex', name: 'Alex', role: 'Sales Manager', avatar: '🕶️', unlocked: true, startNodeId: 'alex_start' }
  ],

  nodes: {
    miller_start: {
      messages: [
        { sender: 'partner', time: '22:00', delay: 650, en: 'An engineer was murdered inside Server Room 302 tonight.', ja: '今夜、302号室のサーバールームでエンジニアが殺害された。' },
        { sender: 'partner', time: '22:00', delay: 850, en: 'The server security log shows the killer logged in at 12:15 UTC. Remember: Tokyo time (JST) is UTC + 9 hours!', ja: 'サーバーのセキュリティログには「12:15 UTC」に犯人がログインしたとある。東京時間（JST）は UTC + 9時間 だぞ！' }
      ],
      giveEvidence: 'ev_utc_log',
      advanceChapter: 1,
      choices: [
        { labelEn: 'So 12:15 UTC means 21:15 JST! I will check everyone’s 21:15 alibi.', labelJa: 'つまり12:15 UTCは日本時間の21:15ですね！全員の21:15のアリバイを調べます。', nextNodeId: 'miller_ok' },
        { labelEn: '12:15 means lunchtime, right?', labelJa: '12:15ということはランチタイムですね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
        { labelEn: 'Let’s unplug the server right now.', labelJa: '今すぐサーバーの電源を抜きましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    miller_wrong: {
      messages: [{ sender: 'partner', time: '22:01', delay: 700, en: 'No! 12:15 UTC + 9 hours = 21:15 JST (9:15 PM)! Don’t fall for the timezone trap!', ja: '違う！12:15 UTC + 9時間 = 21:15 JST（夜9時15分）だ！時差の罠に引っかかるな！' }],
      choices: [{ labelEn: 'Got it! Checking 21:15 JST alibis now.', labelJa: '了解！21:15 JSTのアリバイを調べます。', nextNodeId: 'miller_ok' }]
    },
    miller_ok: {
      messages: [{ sender: 'partner', time: '22:01', delay: 600, en: 'See if any suspect makes a mistake about 12:15 vs 21:15!', ja: '容疑者の中に12:15と21:15を勘違いしている者がいないか探してくれ！' }],
      choices: []
    },
    nina_start: {
      messages: [{ sender: 'partner', time: '22:02', delay: 700, en: 'This is awful... I left the office at 19:30 JST.', ja: 'ひどいわ…私は19:30 JSTに退社しました。' }],
      choices: [
        { labelEn: 'Where were you at 21:15 JST?', labelJa: '21:15 JSTはどこにいましたか？', nextNodeId: 'nina_alibi' },
        { labelEn: 'Did you hack the server at lunchtime?', labelJa: 'ランチタイムにサーバーをハッキングしましたか？', nextNodeId: 'nina_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'You pushed the engineer because of a bug!', labelJa: 'バグのせいでエンジニアを突き落としましたね！', nextNodeId: 'nina_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    nina_wrong: {
      messages: [{ sender: 'partner', time: '22:03', delay: 700, en: 'Wait, I’m a tech lead—I know UTC! Let me show you my gym check-in.', ja: 'ちょっと、私は開発リーダーだからUTCくらい知ってるわ！ジムの入館記録を見せるわ。' }],
      choices: [{ labelEn: 'Show me your 21:15 JST alibi.', labelJa: '21:15 JSTのアリバイを見せてください。', nextNodeId: 'nina_alibi' }]
    },
    nina_alibi: {
      messages: [{ sender: 'partner', time: '22:03', delay: 800, en: 'I was at FitPlus Gym from 20:30 to 22:00 JST. My digital pass proves it.', ja: '20:30〜22:00 JSTまでFitPlusジムにいました。デジタル会員証が証明になります。' }],
      giveEvidence: 'ev_nina_card',
      advanceChapter: 2,
      choices: []
    },
    ryan_start: {
      messages: [{ sender: 'partner', time: '22:04', delay: 700, en: 'I was working overtime at my desk until 21:30 JST.', ja: '僕は21:30 JSTまで自分のデスクで残業していました。' }],
      choices: [
        { labelEn: 'Did you see anyone near Room 302 around 21:15 JST?', labelJa: '21:15 JST頃に302号室付近で誰かを見ましたか？', nextNodeId: 'ryan_saw' },
        { labelEn: 'Did you steal the secret data?', labelJa: '機密データを盗んだのはあなたですか？', nextNodeId: 'ryan_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Why were you still in the office at 12:15?', labelJa: 'なぜ12:15にオフィスにいたんですか？', nextNodeId: 'ryan_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    ryan_wrong: {
      messages: [{ sender: 'partner', time: '22:05', delay: 700, en: 'No! Ask me who I saw coming out of Room 302 at 21:15!', ja: '違います！21:15に誰が302号室から出てくるのを見たか聞いてください！' }],
      choices: [{ labelEn: 'Who did you see at 21:15 JST?', labelJa: '21:15 JSTに誰を見ましたか？', nextNodeId: 'ryan_saw' }]
    },
    ryan_saw: {
      messages: [{ sender: 'partner', time: '22:05', delay: 800, en: 'At 21:15 JST, I saw Alex rushing out of Server Room 302 with a silver USB drive!', ja: '21:15 JSTに、Alexさんが銀色のUSBメモリを持って302号室から飛び出してくるのを見ました！' }],
      giveEvidence: 'ev_ryan_eye',
      advanceChapter: 3,
      choices: []
    },
    alex_start: {
      messages: [{ sender: 'partner', time: '22:06', delay: 750, en: 'I saw the "12:15" log! I was in a lunch meeting from 12:00 to 13:00 with five clients! I have a rock-solid alibi!', ja: '「12:15」のログを見たぞ！俺は12:00から13:00まで顧客5人とランチミーティングをしていた！完璧なアリバイだ！' }],
      choices: [
        { labelEn: '[Present Evidence] 12:15 UTC is 21:15 JST! And Ryan saw you leaving Room 302 at 21:15!', labelJa: '【証拠突きつけ】12:15 UTCは日本時間の21:15です！しかも21:15に302号室から出るのを見られています！', requiresEvidence: 'ev_ryan_eye', nextNodeId: 'alex_cornered' },
        { labelEn: 'What did you eat for lunch at 12:15?', labelJa: '12:15のランチは何を食べましたか？', nextNodeId: 'alex_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Okay, your lunch alibi clears you!', labelJa: 'なるほど、ランチのアリバイで無実ですね！', nextNodeId: 'alex_wrong', isWrong: true, penaltySec: 12 }
      ]
    },
    alex_wrong: {
      messages: [{ sender: 'partner', time: '22:07', delay: 700, en: 'Haha, glad you understand! Now leave me alone.', ja: 'ハハ、分かってくれて嬉しいよ！もう放っておいてくれ。' }],
      choices: [
        { labelEn: '[Present Evidence] Wait! 12:15 UTC is 21:15 JST! Ryan saw you at 21:15!', labelJa: '【証拠突きつけ】待て！12:15 UTCは21:15 JSTです！21:15に目撃されています！', requiresEvidence: 'ev_ryan_eye', nextNodeId: 'alex_cornered' }
      ]
    },
    alex_cornered: {
      messages: [{ sender: 'partner', time: '22:08', delay: 900, en: 'W-What?! "UTC" means +9 hours?! No... I thought I was safe with my lunch alibi...!', ja: 'な、なんだと！？「UTC」って+9時間なのか！？嘘だろ…ランチのアリバイで逃げ切れると思ったのに…！' }],
      advanceChapter: 4,
      choices: []
    }
  }
});

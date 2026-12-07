// =========================================================
// CASE #03: The Silent Studio Mystery (高校標準)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case3',
  code: 'CASE #03',
  levelTag: 'high',
  title: 'The Silent Studio Mystery',
  difficulty: '📘 高校標準 (CEFR B1)',
  summary: '防音スタジオで人気ボーカルが殺害された！録音データのタイムスタンプと「ノイズキャンセリング・ヘッドホン」の矛盾を解き明かせ。',
  totalChapters: 4,

  aiProfile: {
    name: 'AI NOVA (Standard)',
    targetSeconds: 225,
    transCount: 1,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Checking studio lock & mic log...', transUsed: 0 },
      { atSec: 70, chapter: 2, status: 'Questioning Leo & Mia...', transUsed: 1 },
      { atSec: 140, chapter: 3, status: 'Analyzing audio waveform...', transUsed: 1 },
      { atSec: 190, chapter: 4, status: 'Exposing Kai’s headphone lie...', transUsed: 1 }
    ]
  },

  hints: [
    'Det. Miller の情報：防音スタジオの扉は分厚く、中の音が外に漏れることはありません。',
    'ギタリストの Leo は21:05に外のカフェのレシートがありアリバイ成立。マネージャーの Mia は録音ログを調べてくれます。',
    'エンジニアの Kai は「21:10に外から悲鳴が聞こえた」と言っていますが、防音スタジオ＋ヘッドホン装着中で外の音が聞こえるでしょうか？さらに録音データを確認しましょう！'
  ],

  suspects: [
    { id: 'leo', name: 'Leo (Guitarist)' },
    { id: 'mia', name: 'Mia (Band Manager)' },
    { id: 'kai', name: 'Kai (Sound Engineer)' }
  ],

  solution: {
    culpritId: 'kai',
    evidenceId: 'ev_audio_log',
    truthJa: '真犯人はエンジニアの Kai。完全防音のスタジオAなのに「壁越しに悲鳴が聞こえた」と嘘をつき、録音データのタイムスタンプで21:12にブースA内にいたことが証明された。',
    detailedSolutionJa:
      '【真犯人】Kai（サウンドエンジニア）\n【決定的証拠】Studio Audio Log（スタジオ録音データ）\n\n【事件タイムライン＆矛盾の検証】\n・21:05：Leoは2駅離れたカフェでコーヒーを購入（レシートでアリバイ成立）。\n・21:00〜21:20：Miaは外でレコード会社と電話中（通話記録あり）。\n・21:10〜21:15：完全防音（100% soundproof）の録音ブースA内でRenが毒殺される。\n\n【2つの決定的な嘘】\n1. 発言の矛盾：Kaiは「ミキシング室でヘッドホンをしていたのに、21:10に防音壁越しにブースAから悲鳴が聞こえた」と嘘をつきましたが、スタジオA（録音ブース）は完全防音で外の部屋に音は一切漏れません。\n2. 物的証拠：バックアップマイクの自動録音ログ（ev_audio_log）に、21:12にブースA内でKaiが「Drink it...」と呟く声が鮮明に記録されていました！'
  },

  evidences: {
    ev_studio_spec: {
      id: 'ev_studio_spec',
      title: 'Soundproof Studio Spec (防音仕様)',
      desc: 'Studio A is 100% soundproof. Zero sound can pass between the recording booth and the outside lobby.',
      descJa: 'スタジオAは100%完全防音。録音ブースと外ロビーの間で音は一切漏れない。',
      source: 'Det. Miller'
    },
    ev_leo_receipt: {
      id: 'ev_leo_receipt',
      title: 'Cafe Receipt (カフェレシート)',
      desc: 'Leo bought coffee two stations away at 21:05.',
      descJa: 'Leoは21:05に2駅離れたカフェでコーヒーを購入していた。',
      source: 'Leo'
    },
    ev_audio_log: {
      id: 'ev_audio_log',
      title: 'Studio Audio Log (自動録音ログ)',
      desc: 'The mic inside Booth A recorded Kai’s voice and footsteps at 21:12—right during the murder!',
      descJa: 'ブースAのマイクが21:12（犯行時刻）にKaiの声と足音を録音していた！',
      source: 'Mia'
    }
  },

  rooms: [
    { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
    { id: 'leo', name: 'Leo', role: 'Guitarist', avatar: '🎸', unlocked: true, startNodeId: 'leo_start' },
    { id: 'mia', name: 'Mia', role: 'Band Manager', avatar: '🎧', unlocked: true, startNodeId: 'mia_start' },
    { id: 'kai', name: 'Kai', role: 'Sound Engineer', avatar: '🎚️', unlocked: true, startNodeId: 'kai_start' }
  ],

  nodes: {
    miller_start: {
      messages: [
        { sender: 'partner', time: '21:40', delay: 650, en: 'Vocalist Ren was found poisoned inside Recording Booth A. Time of death: 21:10–21:15.', ja: 'ボーカルのRenが録音ブースAで毒殺された。死亡推定時刻は21:10〜21:15だ。' },
        { sender: 'partner', time: '21:40', delay: 850, en: 'Note this: Booth A is 100% soundproof. No outside noise can enter, and no inside scream can escape.', ja: '注目点：ブースAは100%完全防音だ。外の音は入らず、中の悲鳴も外に漏れない。' }
      ],
      giveEvidence: 'ev_studio_spec',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Understood. I will check the band members and engineer.', labelJa: '了解。バンドメンバーとエンジニアを調べます。', nextNodeId: 'miller_ok' },
        { labelEn: 'Maybe he died from loud guitar music.', labelJa: '大音量のギターで亡くなったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Arrest Mia right now, she manages the schedule.', labelJa: 'スケジュール管理者のMiaを今すぐ逮捕しましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    miller_wrong: {
      messages: [
        { sender: 'partner', time: '21:41', delay: 700, en: 'Focus, Detective. It was poison! Question Leo, Mia, and Kai.', ja: '集中してくれ、探偵。死因は毒物だ！Leo、Mia、Kaiを尋問してくれ。' }
      ],
      choices: [
        { labelEn: 'Got it, starting interviews now.', labelJa: '分かりました、聞き込みを始めます。', nextNodeId: 'miller_ok' }
      ]
    },
    miller_ok: {
      messages: [
        { sender: 'partner', time: '21:41', delay: 600, en: 'Ask Mia about the studio recording system too. It might have caught something!', ja: 'Miaにはスタジオの録音システムについても聞いてみてくれ。何か記録されているかも！' }
      ],
      choices: []
    },
    leo_start: {
      messages: [
        { sender: 'partner', time: '21:42', delay: 700, en: 'I can’t believe Ren is dead... I wasn’t even at the studio at 21:10!', ja: 'Renが死んだなんて信じられない…21:10にはスタジオにすら居なかったのに！' }
      ],
      choices: [
        { labelEn: 'Where were you at 21:10? Any proof?', labelJa: '21:10はどこにいましたか？証拠は？', nextNodeId: 'leo_alibi' },
        { labelEn: 'Did you poison Ren’s water to become the lead singer?', labelJa: 'リードボーカルになりたくて毒を盛ったの？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Are you wearing noise-canceling headphones?', labelJa: 'ノイズキャンセリング・ヘッドホンをつけていますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    leo_wrong: {
      messages: [
        { sender: 'partner', time: '21:43', delay: 700, en: 'What?! No! Let me show you my receipt from tonight.', ja: 'はあ！？違うよ！今夜のレシートを見せるよ。' }
      ],
      choices: [
        { labelEn: 'Show me your alibi proof.', labelJa: 'アリバイの証拠を見せてください。', nextNodeId: 'leo_alibi' }
      ]
    },
    leo_alibi: {
      messages: [
        { sender: 'partner', time: '21:43', delay: 800, en: 'Here is my coffee receipt from 21:05 at Central Cafe, two stations away. I didn’t get back until 21:25.', ja: '21:05に2駅離れたセントラルカフェで買ったコーヒーのレシートだ。戻ったのは21:25だよ。' }
      ],
      giveEvidence: 'ev_leo_receipt',
      advanceChapter: 2,
      choices: []
    },
    mia_start: {
      messages: [
        { sender: 'partner', time: '21:44', delay: 700, en: 'This is a nightmare. I was outside talking to the label on my phone from 21:00 to 21:20.', ja: '悪夢だわ。私は21:00から21:20まで外でレコード会社と電話していました。' }
      ],
      choices: [
        { labelEn: 'Does Booth A have an automatic recording log?', labelJa: 'ブースAに自動録音ログは残っていますか？', nextNodeId: 'mia_log' },
        { labelEn: 'Did you hear a scream from inside Booth A?', labelJa: 'ブースAの中から悲鳴は聞こえましたか？', nextNodeId: 'mia_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Why did you fire Ren yesterday?', labelJa: 'なぜ昨日Renをクビにしたのですか？', nextNodeId: 'mia_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    mia_wrong: {
      messages: [
        { sender: 'partner', time: '21:45', delay: 700, en: 'Booth A is 100% soundproof, and I never fired Ren! Ask about the studio equipment.', ja: 'ブースAは完全防音だし、クビになんてしていません！スタジオの機材について聞いてください。' }
      ],
      choices: [
        { labelEn: 'Right. Does Booth A have an automatic recording log?', labelJa: '失礼。ブースAに自動録音ログは残っていますか？', nextNodeId: 'mia_log' }
      ]
    },
    mia_log: {
      messages: [
        { sender: 'partner', time: '21:45', delay: 900, en: 'Yes! The backup mic stays on automatically. Wait... look at the 21:12 timestamp!', ja: 'はい！バックアップマイクが自動でオンになっています。待って…21:12の記録を見て！' },
        { sender: 'partner', time: '21:46', delay: 850, en: 'It recorded Kai’s voice muttering "Drink it..." inside Booth A at 21:12!!', ja: '21:12にブースAの中でKaiが「飲め…」と呟く声が録音されているわ！！' }
      ],
      giveEvidence: 'ev_audio_log',
      advanceChapter: 3,
      choices: []
    },
    kai_start: {
      messages: [
        { sender: 'partner', time: '21:46', delay: 750, en: 'I was in the mixing room wearing my headphones from 21:00 to 21:20. I never entered Booth A!', ja: '俺は21:00から21:20までミキシング室でヘッドホンをして作業していた。ブースAには入っていない！' }
      ],
      choices: [
        { labelEn: 'Did you hear anything unusual around 21:10?', labelJa: '21:10頃に何か異常な音は聞こえましたか？', nextNodeId: 'kai_slip' },
        { labelEn: '[Present Audio] Your voice was recorded inside Booth A at 21:12!', labelJa: '【証拠突きつけ】21:12にブースA内であなたの声が録音されています！', requiresEvidence: 'ev_audio_log', nextNodeId: 'kai_cornered' },
        { labelEn: 'You broke Leo’s guitar, didn’t you?', labelJa: 'Leoのギターを壊したのはあなたですね？', nextNodeId: 'kai_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    kai_wrong: {
      messages: [
        { sender: 'partner', time: '21:47', delay: 700, en: 'What are you talking about? Stop wasting my time.', ja: '何の話をしているんだ？時間の無駄だ。' }
      ],
      choices: [
        { labelEn: 'Did you hear anything unusual around 21:10?', labelJa: '21:10頃に何か異常な音は聞こえましたか？', nextNodeId: 'kai_slip' },
        { labelEn: '[Present Audio] Your voice was recorded inside Booth A at 21:12!', labelJa: '【証拠突きつけ】21:12にブースA内であなたの声が録音されています！', requiresEvidence: 'ev_audio_log', nextNodeId: 'kai_cornered' }
      ]
    },
    kai_slip: {
      messages: [
        { sender: 'partner', time: '21:47', delay: 800, en: 'Yeah, actually I heard Ren screaming inside Booth A at 21:10 right through the soundproof wall!', ja: 'ああ、実は21:10に防音壁越しにブースAの中からRenの悲鳴が聞こえたんだ！' }
      ],
      choices: [
        { labelEn: '[Present Audio] Booth A is 100% soundproof—no scream can leak out! AND your voice was recorded inside Booth A at 21:12!', labelJa: '【証拠突きつけ】ブースAは完全防音で悲鳴は漏れません！しかも21:12にブース内であなたの声が録音されています！', requiresEvidence: 'ev_audio_log', nextNodeId: 'kai_cornered' },
        { labelEn: 'That makes total sense. Thanks!', labelJa: 'なるほど納得です。ありがとう！', nextNodeId: 'kai_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    kai_cornered: {
      messages: [
        { sender: 'partner', time: '21:49', delay: 900, en: 'W-What?! The backup mic was still recording?! Damn it... Ren was going to kick me out of the studio!', ja: 'な、なんだと！？バックアップマイクがまだ録音してたのか！？クソッ…Renは俺をスタジオから追い出そうとしていたんだ！' }
      ],
      advanceChapter: 4,
      choices: []
    }
  }
});

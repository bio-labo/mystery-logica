// =========================================================
// CASE #06: Trouble at the Science Fair (中学英語)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case6',
  code: 'CASE #06',
  levelTag: 'junior',
  title: 'Trouble at the Science Fair',
  difficulty: '🌱 中学英語 (標準)',
  summary: '科学コンクール会場で優勝候補のロボットが破壊された！床に残された「28cmの泥だらけの足跡」と嘘のアリバイを暴け。',
  totalChapters: 3,

  aiProfile: {
    name: 'AI NOVA (Rookie)',
    targetSeconds: 185,
    transCount: 0,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Measuring footprint size...', transUsed: 0 },
      { atSec: 65, chapter: 2, status: 'Checking Rina & Daiki’s shoes...', transUsed: 0 },
      { atSec: 130, chapter: 3, status: 'Finding the muddy boots...', transUsed: 0 }
    ]
  },

  hints: [
    'Officer Bob のメモ：「床に残された泥の足跡はサイズ 28cm のブーツ（28cm muddy boot prints）」です。',
    'Rina（23cm）と Daiki（25cm）に靴のサイズと13:00頃の目撃情報を聞きましょう。',
    'Mr. Kudo（用務員）は「28cmのブーツは持っていない」と嘘をつきますが、Daikiが「ロッカーに泥のついた大きなブーツを隠していた」と証言してくれます！'
  ],

  suspects: [
    { id: 'rina', name: 'Rina (Robot Club)' },
    { id: 'daiki', name: 'Daiki (Rival Team)' },
    { id: 'kudo', name: 'Mr. Kudo (Janitor)' }
  ],

  solution: {
    culpritId: 'kudo',
    evidenceId: 'ev_muddy_boots',
    truthJa: '真犯人は用務員の Mr. Kudo。28cmの泥だらけのブーツをロッカーに隠し、「靴は25cmだ」と嘘をついていた。',
    detailedSolutionJa:
      '【真犯人】Mr. Kudo（用務員）\n【決定的証拠】Muddy 28cm Boots（泥付きの28cmブーツ）\n\n【事件タイムライン】\n・12:50：雨が上がり、校庭が泥だらけになる。\n・13:05：科学コンクール会場（体育館）でロボットが破壊され、28cmの泥の足跡が残る。\n\n【容疑者別の検証】\n・Rina（シロ）：靴のサイズは23cm。13:00〜13:15は職員室で先生と打ち合わせ中。\n・Daiki（シロ）：靴のサイズは25cm。13:05にMr. Kudoがロッカーに泥だらけの大きなブーツを隠すのを目撃。\n・Mr. Kudo（クロ）：ロボットのバッテリーが危険だと思い込んで壊した上、「自分の靴は25cmだ」と嘘をつきましたが、ロッカーの28cmブーツが証拠となりました。'
  },

  evidences: {
    ev_footprints: {
      id: 'ev_footprints',
      title: '28cm Footprints (28cmの足跡)',
      desc: 'Large muddy boot prints (size 28cm) were found next to the broken robot at 13:05.',
      descJa: '13:05に壊されたロボットの横に、サイズ28cmの泥だらけのブーツの足跡が残っていた。',
      source: 'Officer Bob'
    },
    ev_rina_size: {
      id: 'ev_rina_size',
      title: 'Rina’s Alibi & Size (Rinaの記録)',
      desc: 'Rina wears size 23cm sneakers and was talking with a teacher at 13:05.',
      descJa: 'Rinaの靴は23cmで、13:05は先生と話していた。',
      source: 'Rina'
    },
    ev_muddy_boots: {
      id: 'ev_muddy_boots',
      title: 'Muddy 28cm Boots (泥付き28cmブーツ)',
      desc: 'Daiki saw Mr. Kudo hiding muddy size 28cm boots inside Locker #7!',
      descJa: 'DaikiはMr. Kudoが7番ロッカーに泥だらけの28cmブーツを隠すのを目撃した！',
      source: 'Daiki'
    }
  },

  rooms: [
    { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
    { id: 'rina', name: 'Rina', role: 'Robot Club', avatar: '🤖', unlocked: true, startNodeId: 'rina_start' },
    { id: 'daiki', name: 'Daiki', role: 'Rival Team', avatar: '🔬', unlocked: true, startNodeId: 'daiki_start' },
    { id: 'kudo', name: 'Mr. Kudo', role: 'School Janitor', avatar: '🧹', unlocked: true, startNodeId: 'kudo_start' }
  ],

  nodes: {
    bob_start: {
      messages: [
        { sender: 'partner', time: '13:20', delay: 600, en: 'Someone smashed the prize-winning robot in the gym at 13:05!', ja: '13:05に体育館で優勝候補のロボットが誰かに壊された！' },
        { sender: 'partner', time: '13:20', delay: 800, en: 'We found muddy boot prints on the floor. The shoe size is 28cm!', ja: '床に泥だらけのブーツの足跡があった。靴のサイズは 28cm だ！' }
      ],
      giveEvidence: 'ev_footprints',
      advanceChapter: 1,
      choices: [
        { labelEn: 'I will check everyone’s shoe size and where they were.', labelJa: '全員の靴のサイズと居場所を調べます。', nextNodeId: 'bob_ok' },
        { labelEn: 'Maybe the robot broke itself.', labelJa: 'ロボットが自分で壊れたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Let’s wash the floor immediately.', labelJa: '今すぐ床を水洗いしましょう。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    bob_wrong: {
      messages: [{ sender: 'partner', time: '13:21', delay: 700, en: 'Don’t wash away the evidence! Ask Rina, Daiki, and Mr. Kudo!', ja: '証拠を洗い流すな！Rina、Daiki、Mr. Kudoに聞いてくれ！' }],
      choices: [{ labelEn: 'Got it, asking them now.', labelJa: '了解、今から聞きます。', nextNodeId: 'bob_ok' }]
    },
    bob_ok: {
      messages: [{ sender: 'partner', time: '13:21', delay: 600, en: 'Remember: 28cm muddy boots!', ja: '覚えておけ：28cmの泥だらけのブーツだぞ！' }],
      choices: []
    },
    rina_start: {
      messages: [{ sender: 'partner', time: '13:22', delay: 700, en: 'That was my team’s robot! Why would I break my own robot?!', ja: 'あれは私のチームのロボットよ！自分で壊すわけないでしょ！？' }],
      choices: [
        { labelEn: 'What is your shoe size, and where were you at 13:05?', labelJa: '靴のサイズはいくつで、13:05はどこにいましたか？', nextNodeId: 'rina_alibi' },
        { labelEn: 'Did you kick the robot?', labelJa: 'ロボットを蹴りましたか？', nextNodeId: 'rina_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'You wear size 28cm boots, right?', labelJa: '28cmのブーツを履いていますよね？', nextNodeId: 'rina_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    rina_wrong: {
      messages: [{ sender: 'partner', time: '13:23', delay: 700, en: 'Look at my feet! My shoes are tiny!', ja: '私の足を見てよ！靴はすごく小さいわ！' }],
      choices: [{ labelEn: 'Sorry. Tell me your shoe size and alibi.', labelJa: 'ごめん。靴のサイズとアリバイを教えて。', nextNodeId: 'rina_alibi' }]
    },
    rina_alibi: {
      messages: [{ sender: 'partner', time: '13:23', delay: 750, en: 'My sneakers are size 23cm, and I was talking with Mr. Sato in the teachers’ room at 13:05.', ja: '私のスニーカーは23cmだし、13:05は職員室で先生と話していたわ。' }],
      giveEvidence: 'ev_rina_size',
      choices: []
    },
    daiki_start: {
      messages: [{ sender: 'partner', time: '13:24', delay: 700, en: 'I know Rina’s robot is my rival, but I didn’t break it! My shoes are size 25cm.', ja: 'Rinaのロボットはライバルだけど、壊してないよ！僕の靴は25cmだ。' }],
      choices: [
        { labelEn: 'Did you see anyone near the lockers around 13:05?', labelJa: '13:05頃にロッカーの近くで誰か見ましたか？', nextNodeId: 'daiki_saw' },
        { labelEn: 'You wore bigger boots to fool us!', labelJa: '騙すために大きいブーツを履いたんだろ！', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Did you steal Rina’s remote control?', labelJa: 'Rinaのリモコンを盗みましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    daiki_wrong: {
      messages: [{ sender: 'partner', time: '13:25', delay: 700, en: 'No way! I was practicing my speech, and I saw someone hiding something!', ja: 'まさか！スピーチの練習をしていて、誰かが何かを隠すのを見たんだ！' }],
      choices: [{ labelEn: 'Who did you see, and what did they hide?', labelJa: '誰が何を隠しているのを見たのですか？', nextNodeId: 'daiki_saw' }]
    },
    daiki_saw: {
      messages: [{ sender: 'partner', time: '13:25', delay: 850, en: 'At 13:08, I saw Mr. Kudo hiding huge muddy boots (size 28cm!) inside Locker #7!', ja: '13:08に、Mr. Kudoが7番ロッカーの中に巨大な泥だらけのブーツ（28cm！）を隠しているのを見たよ！' }],
      giveEvidence: 'ev_muddy_boots',
      advanceChapter: 2,
      choices: []
    },
    kudo_start: {
      messages: [{ sender: 'partner', time: '13:26', delay: 700, en: 'I was cleaning the hallway. My shoes are size 25cm, and I never wear boots!', ja: '廊下を掃除していたよ。私の靴は25cmだし、ブーツなんて履かないよ！' }],
      choices: [
        { labelEn: '[Present Witness] Daiki saw you hiding muddy 28cm boots in Locker #7!', labelJa: '【証言突きつけ】7番ロッカーに泥付きの28cmブーツを隠すのを見られています！', requiresEvidence: 'ev_muddy_boots', nextNodeId: 'kudo_cornered' },
        { labelEn: 'Where is your broom?', labelJa: 'ホウキはどこですか？', nextNodeId: 'kudo_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Did Rina ask you to clean the robot?', labelJa: 'Rinaにロボットの掃除を頼まれましたか？', nextNodeId: 'kudo_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    kudo_wrong: {
      messages: [{ sender: 'partner', time: '13:27', delay: 700, en: 'Stop asking silly questions. I have work to do.', ja: '変な質問はやめてくれ。仕事があるんだ。' }],
      choices: [
        { labelEn: '[Present Witness] Daiki saw you hiding muddy 28cm boots in Locker #7!', labelJa: '【証言突きつけ】7番ロッカーに泥付きの28cmブーツを隠すのを見られています！', requiresEvidence: 'ev_muddy_boots', nextNodeId: 'kudo_cornered' }
      ]
    },
    kudo_cornered: {
      messages: [{ sender: 'partner', time: '13:28', delay: 900, en: 'Gah! You found Locker #7?! I thought that robot’s battery was going to explode and burn my school down, so I smashed it...!', ja: 'うわっ！7番ロッカーを見つけたのか！？あのロボットの電池が爆発して学校が燃えると思い込んで、壊してしまったんだ…！' }],
      advanceChapter: 3,
      choices: []
    }
  }
});

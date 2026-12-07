// =========================================================
// CASE #02: Midnight at the School Library (中学英語)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case2',
  code: 'CASE #02',
  levelTag: 'junior',
  title: 'Midnight at the School Library',
  difficulty: '🌱 中学英語 (基礎〜標準)',
  summary: '放課後の図書室で先生が襲われ、金庫からテスト問題が消えた！停電で止まった時計と貸出カードの記録から嘘つきを見つけ出せ。',
  totalChapters: 3,

  aiProfile: {
    name: 'AI NOVA (Rookie)',
    targetSeconds: 180,
    transCount: 0,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Reading power outage report...', transUsed: 0 },
      { atSec: 65, chapter: 2, status: 'Checking library card logs...', transUsed: 0 },
      { atSec: 125, chapter: 3, status: 'Spotting the clock contradiction...', transUsed: 0 }
    ]
  },

  hints: [
    'Officer Bob の報告で「17:15に学校全体が停電した」ことに注目してください。',
    'Yuki から「図書室の入室記録（IDカードログ）」、Taro から「17:20に誰が図書室にいたか」を聞きましょう。',
    'Mr. Tanaka は「17:30に図書室を見回った時、壁の時計が17:30を指していた」と言いますが、停電で時計は17:15に止まっているはずです！'
  ],

  suspects: [
    { id: 'yuki', name: 'Yuki (Library Committee)' },
    { id: 'taro', name: 'Taro (Soccer Club)' },
    { id: 'tanaka', name: 'Mr. Tanaka (Night Guard)' }
  ],

  solution: {
    culpritId: 'tanaka',
    evidenceId: 'ev_tanaka_clock',
    truthJa: '真犯人は警備員の Mr. Tanaka。17:15の停電で止まった壁時計を「17:30だった」と嘘をついたことで、実は停電前に犯行を行っていたことがバレた。',
    detailedSolutionJa:
      '【真犯人】Mr. Tanaka（夜間警備員）\n【決定的証拠】Mr. Tanaka’s Clock Lie（時計の嘘）\n\n【事件タイムライン】\n・17:00：YukiがIDカードをスキャンして図書室を退室（102教室で友達とゲーム）。\n・17:10：図書室で先生が襲われ、期末テストが盗まれる。\n・17:15：学校全体が停電（Power Outage）。電気式の壁時計が17:15で停止。\n・17:20：Taroが暗い図書室から大きなバッグを持って出てくるMr. Tanakaを目撃。\n\n【決定的矛盾と英語ポイント】\nMr. Tanakaは「17:30に見回った時、壁の時計が17:30だった（clearly said 17:30）」と証言しました。しかし停電のせいで電気時計は17:15から動いていないため、見ていない時刻を適当に言った嘘が完全に崩壊しました！'
  },

  evidences: {
    ev_blackout: {
      id: 'ev_blackout',
      title: 'Power Outage Log (停電記録)',
      desc: 'A power outage hit the school at 17:15. The electric wall clock in the library stopped at 17:15!',
      descJa: '17:15に学校で停電が発生。図書室の電気時計は17:15で止まっている！',
      source: 'Officer Bob'
    },
    ev_yuki_card: {
      id: 'ev_yuki_card',
      title: 'Library Exit Log (退室ログ)',
      desc: 'Yuki scanned her ID card to exit the library at 17:00.',
      descJa: 'Yukiは17:00にIDカードをスキャンして図書室を出ている。',
      source: 'Yuki'
    },
    ev_taro_flash: {
      id: 'ev_taro_flash',
      title: 'Taro’s Testimony (Taroの目撃)',
      desc: 'At 17:20, Taro saw Mr. Tanaka coming out of the dark library holding a big bag.',
      descJa: '17:20にTaroは、暗い図書室から大きなバッグを持って出てくるMr. Tanakaを目撃した。',
      source: 'Taro'
    },
    ev_tanaka_clock: {
      id: 'ev_tanaka_clock',
      title: 'Mr. Tanaka’s Clock Lie (時計の嘘)',
      desc: 'Mr. Tanaka claimed the library wall clock showed 17:30 when he checked—impossible because it stopped at 17:15!',
      descJa: 'Mr. Tanakaは「壁の時計が17:30だった」と主張したが、時計は17:15の停電で止まっていたため完全に嘘！',
      source: 'Mr. Tanaka'
    }
  },

  rooms: [
    { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
    { id: 'yuki', name: 'Yuki', role: 'Library Committee', avatar: '📚', unlocked: true, startNodeId: 'yuki_start' },
    { id: 'taro', name: 'Taro', role: 'Soccer Club', avatar: '⚽', unlocked: true, startNodeId: 'taro_start' },
    { id: 'tanaka', name: 'Mr. Tanaka', role: 'Night Guard', avatar: '🔦', unlocked: true, startNodeId: 'tanaka_start' }
  ],

  nodes: {
    bob_start: {
      messages: [
        {
          sender: 'partner',
          time: '17:45',
          delay: 600,
          en: 'We have a robbery and assault case at the school library! Someone stole the final exam papers around 17:10.',
          ja: '図書室で強盗傷害事件が発生した！17:10頃に誰かが期末テストの問題を盗んだんだ。'
        },
        {
          sender: 'partner',
          time: '17:45',
          delay: 800,
          en: 'Also, a power outage hit the school at 17:15, so the library’s electric wall clock stopped at 17:15.',
          ja: 'あと、17:15に学校全体が停電して、図書室の電気時計は17:15で止まっているよ。'
        }
      ],
      giveEvidence: 'ev_blackout',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Got it! Who was near the library around 17:10?', labelJa: '了解！17:10頃に図書室の近くにいたのは誰？', nextNodeId: 'bob_suspects' },
        { labelEn: 'Let’s fix the wall clock right now.', labelJa: '今すぐ壁の時計を直しましょう。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Maybe the exam papers flew out the window.', labelJa: 'たぶんテスト問題が窓から飛んでいったんですよ。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    bob_wrong: {
      messages: [
        { sender: 'partner', time: '17:46', delay: 700, en: 'Be serious! Question the three people near the library!', ja: '真面目にやってくれ！図書室付近にいた3人に話を聞いてくれ！' }
      ],
      choices: [
        { labelEn: 'Okay! Who are the three suspects?', labelJa: '分かりました！3人の容疑者は誰ですか？', nextNodeId: 'bob_suspects' }
      ]
    },
    bob_suspects: {
      messages: [
        { sender: 'partner', time: '17:46', delay: 700, en: 'Talk to Yuki, Taro, and Mr. Tanaka (the night guard).', ja: 'Yuki、Taro、そして警備員のMr. Tanakaと話してみてくれ。' }
      ],
      choices: []
    },
    yuki_start: {
      messages: [
        { sender: 'partner', time: '17:47', delay: 700, en: 'I didn’t steal the test! I left the library at 17:00!', ja: 'テストなんて盗んでないよ！私は17:00に図書室を出たもん！' }
      ],
      choices: [
        { labelEn: 'How can you prove you left at 17:00?', labelJa: '17:00に出たことをどうやって証明できる？', nextNodeId: 'yuki_prove' },
        { labelEn: 'You hid the papers inside a book, right?', labelJa: '本の中にテストを隠したんだろ？', nextNodeId: 'yuki_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Did you turn off the school power?', labelJa: '学校のブレーカーを落としたのはあなた？', nextNodeId: 'yuki_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    yuki_wrong: {
      messages: [
        { sender: 'partner', time: '17:48', delay: 700, en: 'No! Check the ID card machine at the door!', ja: '違うよ！ドアのIDカード記録を見てよ！' }
      ],
      choices: [
        { labelEn: 'Okay, tell me about the ID card log.', labelJa: '分かった、IDカードの記録について教えて。', nextNodeId: 'yuki_prove' }
      ]
    },
    yuki_prove: {
      messages: [
        { sender: 'partner', time: '17:48', delay: 800, en: 'I scanned my student ID card at 17:00 to exit, and I played games with my friends in Room 102 after that!', ja: '17:00に生徒証をスキャンして退室したし、その後は102教室で友達とゲームをしてたよ！' }
      ],
      giveEvidence: 'ev_yuki_card',
      advanceChapter: 2,
      choices: []
    },
    taro_start: {
      messages: [
        { sender: 'partner', time: '17:48', delay: 700, en: 'Soccer practice stopped because of the blackout at 17:15.', ja: '17:15の停電でサッカーの練習が中止になったんだ。' }
      ],
      choices: [
        { labelEn: 'Did you walk past the library after 17:15?', labelJa: '17:15のあと図書室の前を通りましたか？', nextNodeId: 'taro_saw' },
        { labelEn: 'Did you steal the exam papers to pass math?', labelJa: '数学に合格するためにテストを盗んだ？', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Do you know who broke the library clock?', labelJa: '図書室の時計を壊したのは誰か知ってる？', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    taro_wrong: {
      messages: [
        { sender: 'partner', time: '17:49', delay: 700, en: 'Hey, I’m good at math! Just ask me what I saw in the hallway!', ja: 'おい、俺は数学得意だぞ！廊下で何を見たか聞いてくれよ！' }
      ],
      choices: [
        { labelEn: 'Sorry. What did you see near the library after 17:15?', labelJa: 'ごめん。17:15のあと図書室付近で何を見た？', nextNodeId: 'taro_saw' }
      ]
    },
    taro_saw: {
      messages: [
        { sender: 'partner', time: '17:49', delay: 800, en: 'At 17:20, I saw Mr. Tanaka coming out of the dark library with a big heavy bag!', ja: '17:20に、暗い図書室から重そうな大きなバッグを持って出てくるMr. Tanakaを見たよ！' }
      ],
      giveEvidence: 'ev_taro_flash',
      choices: []
    },
    tanaka_start: {
      messages: [
        { sender: 'partner', time: '17:50', delay: 700, en: 'I am the night guard. Everything was normal during my patrol!', ja: '私は夜間警備員だ。見回りの時はすべて異常なかったぞ！' }
      ],
      choices: [
        { labelEn: '[Present Witness] Taro saw you leaving the library at 17:20 with a big bag!', labelJa: '【証言突きつけ】17:20に大きなバッグを持って図書室から出るのを見られています！', requiresEvidence: 'ev_taro_flash', nextNodeId: 'tanaka_lie' },
        { labelEn: 'What time did you start your job today?', labelJa: '今日は何時から勤務ですか？', nextNodeId: 'tanaka_job' },
        { labelEn: 'You hit the teacher with a soccer ball!', labelJa: 'サッカーボールで先生を殴りましたね！', nextNodeId: 'tanaka_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    tanaka_wrong: {
      messages: [
        { sender: 'partner', time: '17:51', delay: 700, en: 'A soccer ball? Don’t be silly! Talk to the students first.', ja: 'サッカーボール？馬鹿なことを言うな！' }
      ],
      choices: [
        { labelEn: '[Present Witness] Taro saw you leaving the library at 17:20 with a big bag!', labelJa: '【証言突きつけ】17:20に大きなバッグを持って図書室から出るのを見られています！', requiresEvidence: 'ev_taro_flash', nextNodeId: 'tanaka_lie' }
      ]
    },
    tanaka_job: {
      messages: [
        { sender: 'partner', time: '17:51', delay: 650, en: 'I started at 17:00. Now leave me alone unless you have real questions.', ja: '17:00から勤務している。用がないなら帰ってくれ。' }
      ],
      choices: [
        { labelEn: '[Present Witness] Taro saw you leaving the library at 17:20 with a big bag!', labelJa: '【証言突きつけ】17:20に大きなバッグを持って図書室から出るのを見られています！', requiresEvidence: 'ev_taro_flash', nextNodeId: 'tanaka_lie' }
      ]
    },
    tanaka_lie: {
      messages: [
        { sender: 'partner', time: '17:52', delay: 850, en: 'Oh, that was my tool bag! I checked the library at 17:30—I looked at the wall clock and it clearly said 17:30!', ja: 'ああ、あれは道具袋だ！17:30に図書室を見回った時は異常なかったぞ。壁の時計もはっきり17:30を指していた！' },
        { sender: 'partner', time: '17:52', delay: 750, en: '...Wait, why are you looking at me like that?', ja: '……待て、なんだその目は？' }
      ],
      giveEvidence: 'ev_tanaka_clock',
      advanceChapter: 3,
      choices: []
    }
  }
});

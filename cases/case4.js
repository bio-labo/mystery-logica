// =========================================================
// CASE #04: Death on the Snowbound Express (本格長編)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case4',
  code: 'CASE #04',
  levelTag: 'hard',
  title: 'Death on the Snowbound Express',
  difficulty: '🔥 本格長編 (密室トリック)',
  summary: '雪山で立ち往生した豪華寝台列車で社長が殺害された。完全密室と「時差・腕時計」のトリック、そして真犯人の二段階工作を暴け！',
  totalChapters: 5,

  aiProfile: {
    name: 'AI NOVA (Master)',
    targetSeconds: 295,
    transCount: 2,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Inspecting locked Cabin 4...', transUsed: 0 },
      { atSec: 75, chapter: 2, status: 'Checking Victor & Dr. Grant...', transUsed: 1 },
      { atSec: 150, chapter: 3, status: 'Investigating broken watch trick...', transUsed: 1 },
      { atSec: 225, chapter: 4, status: 'Uncovering Cabin 3 secret door...', transUsed: 2 },
      { atSec: 270, chapter: 5, status: 'Cornering the real mastermind...', transUsed: 2 }
    ]
  },

  hints: [
    '最初は Victor が怪しく見えますが、被害者の「割れた腕時計（22:00）」と車掌の時刻表に違和感があります。',
    'Dr. Grant の検視で「死亡時刻は22:00ではなく23:00頃（ヒーターが切れていたため冷え方が違った）」ことが判明します！',
    '23:00頃に隣室（3号室）との連結ドアの鍵を使えたのは、社長のスペアキーと合鍵を持っていた秘書の Claire だけです！'
  ],

  suspects: [
    { id: 'victor', name: 'Victor (Business Partner)' },
    { id: 'claire', name: 'Claire (Executive Secretary)' },
    { id: 'grant', name: 'Dr. Grant (Passenger / Doctor)' },
    { id: 'conductor', name: 'Mr. Vance (Train Conductor)' }
  ],

  solution: {
    culpritId: 'claire',
    evidenceId: 'ev_master_key_log',
    truthJa: '真犯人は秘書の Claire。ヒーターを切って体温低下を早め、腕時計を22:00で壊して死亡時刻を1時間偽装した上で、隣室との連結ドアから密室殺人を実行した。',
    detailedSolutionJa:
      '【真犯人】Claire（社長秘書）\n【決定的証拠】Connecting Door Key（連結ドアの鍵）\n\n【事件タイムライン＆二段階密室トリック】\n・21:55：Victorと社長が口論。\n・22:30〜23:30：Victorは食堂車で車掌Mr. Vanceとチェス（完璧なアリバイ）。\n・23:00（真の死亡時刻）：Claireが隣室（3号室）とのVIP連結ドアから4号室へ侵入し社長を殺害。その後ヒーターを切って窓を開け室温を下げ、腕時計を22:00で壊す。\n\n【なぜ見破れたのか？】\n1. 体温低下の謎：Dr. Grantが「部屋が極寒にされていたため遺体が早く冷えた。真の死亡時刻は23:00だ」と見抜いたことで、Victorのアリバイが証明されました。\n2. 密室の抜け道：廊下側ドアが内側からチェーンロックされていても、3号室と4号室を繋ぐ「connecting door（連結ドア）」の鍵を持っていたClaireだけは出入りが可能でした！'
  },

  evidences: {
    ev_cabin_lock: {
      id: 'ev_cabin_lock',
      title: 'Cabin 4 Lock Report (密室状況)',
      desc: 'The corridor door of Cabin 4 was chained from inside. Victim’s watch stopped at 22:00.',
      descJa: '4号室の廊下側ドアは内側からチェーンロック。被害者の腕時計は22:00で止まっていた。',
      source: 'Det. Miller'
    },
    ev_victor_alibi: {
      id: 'ev_victor_alibi',
      title: 'Dining Car Chess Log (23:00のアリバイ)',
      desc: 'Victor played chess with the Conductor in the Dining Car from 22:30 to 23:30.',
      descJa: 'Victorは22:30〜23:30まで食堂車で車掌とチェスをしており、23:00のアリバイは完璧。',
      source: 'Mr. Vance'
    },
    ev_cold_room: {
      id: 'ev_cold_room',
      title: 'Heater & Body Temp (体温低下の謎)',
      desc: 'Dr. Grant found the heater was turned off to freeze the room. True time of death was 23:00, NOT 22:00!',
      descJa: 'Dr. Grantの調査でヒーターが切られ室温が下げられていたと判明。真の死亡時刻は22:00ではなく23:00！',
      source: 'Dr. Grant'
    },
    ev_master_key_log: {
      id: 'ev_master_key_log',
      title: 'Connecting Door Key (連結ドアの鍵)',
      desc: 'Cabin 3 (Claire’s room) and Cabin 4 share a VIP connecting door. Only Claire held that connecting key!',
      descJa: '3号室（Claireの部屋）と4号室にはVIP用連結ドアがあり、その鍵を持っていたのはClaireだけだった！',
      source: 'Mr. Vance'
    }
  },

  evidenceTriggers: {
    ev_cold_room: [
      { roomId: 'conductor', nodeId: 'conductor_secret_door' }
    ]
  },

  rooms: [
    { id: 'miller', name: 'Det. Miller', role: 'Police (Satellite DM)', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
    { id: 'victor', name: 'Victor', role: 'Business Partner', avatar: '💼', unlocked: true, startNodeId: 'victor_start' },
    { id: 'grant', name: 'Dr. Grant', role: 'Doctor on Board', avatar: '🩺', unlocked: true, startNodeId: 'grant_start' },
    { id: 'conductor', name: 'Mr. Vance', role: 'Train Conductor', avatar: '🚆', unlocked: true, startNodeId: 'conductor_start' },
    { id: 'claire', name: 'Claire', role: 'Secretary (Cabin 3)', avatar: '🕶️', unlocked: false, startNodeId: 'claire_start' }
  ],

  nodes: {
    miller_start: {
      messages: [
        { sender: 'partner', time: '23:45', delay: 650, en: 'Detective! A CEO was murdered inside Cabin 4 on the Snowbound Express!', ja: '探偵！雪山で立ち往生中の特急列車4号室で社長が殺害された！' },
        { sender: 'partner', time: '23:45', delay: 850, en: 'The corridor door was chained from the inside, and his broken watch stopped at 22:00.', ja: '廊下側のドアは内側からチェーンがかかっており、壊れた腕時計は22:00で止まっている。' }
      ],
      giveEvidence: 'ev_cabin_lock',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Ask Dr. Grant to check the body temperature carefully.', labelJa: 'Dr. Grantに体温と死亡時刻を詳しく診てもらいましょう。', nextNodeId: 'miller_tip' },
        { labelEn: 'Break the train window and jump out.', labelJa: '列車の窓を割って外に飛び降りましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
        { labelEn: 'Arrest Victor immediately because he argued at 22:00.', labelJa: '22:00に口論していたVictorを即逮捕しよう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
      ]
    },
    miller_wrong: {
      messages: [
        { sender: 'partner', time: '23:46', delay: 700, en: 'Hold on! Check Dr. Grant’s medical findings and the Conductor’s records first.', ja: '待て！まずはDr. Grantの医学的所見と車掌の記録を確認してくれ。' }
      ],
      choices: [
        { labelEn: 'Right. I will talk to Dr. Grant, Victor, and the Conductor.', labelJa: '了解。Dr. Grant、Victor、車掌に話を聞きます。', nextNodeId: 'miller_tip' }
      ]
    },
    miller_tip: {
      messages: [
        { sender: 'partner', time: '23:46', delay: 650, en: 'Good plan. Keep an eye on the room temperature and everyone’s whereabouts at 23:00 too.', ja: 'いい方針だ。室温と23:00時点の全員の居場所も確認してみてくれ。' }
      ],
      choices: []
    },
    victor_start: {
      messages: [
        { sender: 'partner', time: '23:47', delay: 700, en: 'Yes, we argued at 21:55, but I did NOT kill him! After 22:30 I was in the Dining Car!', ja: '確かに21:55に口論はしたが、殺していない！22:30以降は食堂車にいたんだ！' }
      ],
      choices: [
        { labelEn: 'Who can prove you were in the Dining Car from 22:30?', labelJa: '22:30から食堂車にいたことを誰が証明できますか？', nextNodeId: 'victor_alibi' },
        { labelEn: 'You broke his watch at 22:00 to frame yourself?!', labelJa: '自分で罪を被るために22:00に時計を壊したのか！？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Give me your chess pieces, they are the murder weapon!', labelJa: 'チェスの駒が凶器だろ、渡せ！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    victor_wrong: {
      messages: [
        { sender: 'partner', time: '23:48', delay: 700, en: 'Are you crazy?! Ask the Conductor—we played chess together!', ja: '正気か！？車掌に聞いてくれ、一緒にチェスをしていたんだ！' }
      ],
      choices: [
        { labelEn: 'Alright, I will verify your chess alibi with Mr. Vance.', labelJa: '分かった、Mr. Vanceにチェスのアリバイを確認する。', nextNodeId: 'victor_alibi' }
      ]
    },
    victor_alibi: {
      messages: [
        { sender: 'partner', time: '23:48', delay: 750, en: 'Ask Mr. Vance (the Conductor). He played chess with me from 22:30 until 23:30!', ja: '車掌のMr. Vanceに聞いてくれ。22:30から23:30までずっと一緒にチェスを指していたんだ！' }
      ],
      choices: []
    },
    grant_start: {
      messages: [
        { sender: 'partner', time: '23:49', delay: 700, en: 'Wait a minute, Detective. Something is very strange about Cabin 4...', ja: '待ってください、探偵。4号室には非常に奇妙な点があります…' }
      ],
      choices: [
        { labelEn: 'What did you find about the body temperature?', labelJa: '体温と室温について何が見つかりましたか？', nextNodeId: 'grant_temp' },
        { labelEn: 'Did he die of frostbite?', labelJa: '凍死したんですか？', nextNodeId: 'grant_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Was his watch just out of battery?', labelJa: '腕時計はただの電池切れですか？', nextNodeId: 'grant_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    grant_wrong: {
      messages: [
        { sender: 'partner', time: '23:50', delay: 700, en: 'No, it was strangulation! Look at why the body cooled so fast.', ja: '違います、絞殺です！なぜ遺体がこれほど早く冷えたのかに注目してください。' }
      ],
      choices: [
        { labelEn: 'Explain what you found about the heater and time of death.', labelJa: 'ヒーターと死亡時刻について説明してください。', nextNodeId: 'grant_temp' }
      ]
    },
    grant_temp: {
      messages: [
        { sender: 'partner', time: '23:50', delay: 900, en: 'Someone turned off the cabin heater and cracked the window! Because the room was freezing, the body cooled faster.', ja: '誰かが部屋のヒーターを切って窓を少し開けていたんです！部屋が極寒だったため、遺体が早く冷えていました。' },
        { sender: 'partner', time: '23:51', delay: 850, en: 'That means the victim did NOT die at 22:00. The true time of death was 23:00! Someone smashed the watch to fake the time!', ja: 'つまり被害者は22:00に死んだのではありません。真の死亡時刻は23:00です！犯人が時刻を偽装するために時計を壊したのです！' }
      ],
      giveEvidence: 'ev_cold_room',
      advanceChapter: 3,
      choices: []
    },
    conductor_start: {
      messages: [
        { sender: 'partner', time: '23:49', delay: 700, en: 'I am Mr. Vance, the train conductor. How can I assist you?', ja: '車掌のMr. Vanceです。何かお手伝いできますか？' }
      ],
      choices: [
        { labelEn: 'Did you play chess with Victor from 22:30 to 23:30?', labelJa: '22:30から23:30までVictorとチェスをしていましたか？', nextNodeId: 'conductor_chess' },
        { labelEn: 'Can you drive the train faster through the snow?', labelJa: '雪の中、列車をもっと速く走らせられませんか？', nextNodeId: 'conductor_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Did you steal the CEO’s watch?', labelJa: '社長の腕時計を盗みましたね？', nextNodeId: 'conductor_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    conductor_wrong: {
      messages: [
        { sender: 'partner', time: '23:50', delay: 700, en: 'That is impossible, sir. Please ask about the passengers’ alibis.', ja: 'それは不可能です。乗客のアリバイについてお尋ねください。' }
      ],
      choices: [
        { labelEn: 'Okay. Did you play chess with Victor from 22:30 to 23:30?', labelJa: '失礼。22:30〜23:30までVictorとチェスをしていましたか？', nextNodeId: 'conductor_chess' }
      ]
    },
    conductor_chess: {
      messages: [
        { sender: 'partner', time: '23:50', delay: 800, en: 'Yes! Victor sat across from me in the Dining Car the entire time from 22:30 to 23:30.', ja: 'はい！Victorさんは22:30から23:30までずっと食堂車で私と向かい合ってチェスをしていました。' }
      ],
      giveEvidence: 'ev_victor_alibi',
      advanceChapter: 2,
      choices: []
    },
    // ev_cold_room 入手で自動発火
    conductor_secret_door: {
      messages: [
        { sender: 'partner', time: '23:53', delay: 850, en: 'WAIT! If the murder happened at 23:00 when the corridor door was chained...', ja: 'お待ちください！もし23:00に廊下側ドアがチェーンロックされた状態で殺されたなら…' },
        { sender: 'partner', time: '23:53', delay: 950, en: 'There is a VIP connecting door between Cabin 4 and Cabin 3 (his secretary Claire’s room)! Only Claire holds the key to that door!', ja: '4号室と3号室（秘書のClaireの部屋）の間にはVIP用の連結ドアがあります！その鍵を持っているのはClaireだけです！' }
      ],
      giveEvidence: 'ev_master_key_log',
      unlockRoom: 'claire',
      advanceChapter: 4,
      choices: [
        { labelEn: 'By the way, can you confirm you played chess with Victor from 22:30 to 23:30?', labelJa: '念のため、22:30〜23:30にVictorとチェスをしていたことも確認させてください。', hideIfEvidence: 'ev_victor_alibi', nextNodeId: 'conductor_chess' }
      ]
    },
    claire_start: {
      messages: [
        { sender: 'partner', time: '23:55', delay: 800, en: 'Detective... why are you messaging me so suddenly? I was asleep in Cabin 3.', ja: '探偵さん…どうして急に連絡を？私は3号室で寝ていました。' }
      ],
      choices: [
        { labelEn: '[Present Evidence] The death was at 23:00, and ONLY you have the Cabin 3–4 connecting door key!', labelJa: '【証拠突きつけ】死亡時刻は23:00で、3号室と4号室の連結ドアの鍵を持つのはあなただけです！', requiresEvidence: ['ev_cold_room', 'ev_master_key_log'], nextNodeId: 'claire_cornered' },
        { labelEn: 'You poisoned the Dining Car chess board!', labelJa: '食堂車のチェス盤に毒を塗りましたね！', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 12 },
        { labelEn: 'Did you hear Victor shouting at 23:00?', labelJa: '23:00にVictorが叫ぶ声を聞きましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    claire_wrong: {
      messages: [
        { sender: 'partner', time: '23:56', delay: 750, en: 'That makes no sense. You have no real proof against me.', ja: '意味が分かりません。私に対する証拠などないはずです。' }
      ],
      choices: [
        { labelEn: '[Present Evidence] The death was at 23:00, and ONLY you have the Cabin 3–4 connecting door key!', labelJa: '【証拠突きつけ】死亡時刻は23:00で、3号室と4号室の連結ドアの鍵を持つのはあなただけです！', requiresEvidence: ['ev_cold_room', 'ev_master_key_log'], nextNodeId: 'claire_cornered' }
      ]
    },
    claire_cornered: {
      messages: [
        { sender: 'partner', time: '23:57', delay: 950, en: 'No... you figured out the heater trick?! I broke his watch at 22:00 so everyone would blame Victor...!', ja: '嘘…ヒーターのトリックを見破ったの！？全員がVictorを疑うように22:00で時計を壊したのに…！' }
      ],
      advanceChapter: 5,
      choices: []
    }
  }
});

// =========================================================
// PACK: Junior Pack 2 (CASE #40 - CASE #49)
// 中学英語レベル 10事件パック 第2弾
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #40 ====================
  {
    id: 'case40',
    code: 'CASE #40',
    levelTag: 'junior',
    title: 'The Broken Electronic Lock',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '校長室のトロフィーが盗まれた！「17:10にカードキーで入った」と言う容疑者だが、17:00〜17:30はカードリーダーが故障していた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking card reader error...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking suspects about 17:10...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing keycard lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob の情報：校長室の電子カードリーダーは「17:00〜17:30」の間、故障して動かなかったため、金属の合鍵でしか開けられませんでした！',
      'Mina と Taro の証言を確認しましょう。',
      'Kenji は「17:10にカードキー（keycard）をピッとタッチして入った」と言いますが、故障中で使えないはずなので真っ赤な嘘です！'
    ],
    suspects: [
      { id: 'mina', name: 'Mina (Student Council)' },
      { id: 'taro', name: 'Taro (Office Helper)' },
      { id: 'kenji', name: 'Kenji (3rd Year)' }
    ],
    solution: {
      culpritId: 'kenji',
      evidenceId: 'ev_c40_card_lie',
      truthJa: '真犯人は Kenji。故障中のカードリーダーを「17:10にカードキーで開けた」と嘘をつき、合鍵で侵入したことがバレた。',
      detailedSolutionJa:
        '【真犯人】Kenji（3年生）\n【決定的証拠】Broken Card Reader Lie（カードキーの嘘）\n\n【事件タイムライン】\n・17:00〜17:30：校長室の電子カードリーダーが故障で停止。\n・17:10：誰かが金属の合鍵で校長室に入りトロフィーを盗む。\n・Kenji（クロ）：「17:10にカードキーで入っただけだ！」と嘘をついたが、カードリーダーが動いていない時間にカードキーで開くはずがなく犯行が確定しました！'
    },
    evidences: {
      ev_c40_broken: { id: 'ev_c40_broken', title: 'Card Reader Outage (カードリーダー故障)', desc: 'The principal’s electronic card reader was broken from 17:00 to 17:30! Only a metal key worked.', descJa: '17:00〜17:30まで校長室のカードリーダーは故障中！金属の鍵しか使えなかった。', source: 'Officer Bob' },
      ev_c40_card_lie: { id: 'ev_c40_card_lie', title: 'Keycard Lie (カードキーの嘘)', desc: 'Kenji claimed he tapped his keycard at 17:10—impossible because the reader was broken!', descJa: 'Kenjiは17:10にカードキーをタッチしたと嘘をついたが、故障中だった！', source: 'Kenji' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'mina', name: 'Mina', role: 'Student Council', avatar: '📋', unlocked: true, startNodeId: 'mina_start' },
      { id: 'taro', name: 'Taro', role: 'Office Helper', avatar: '🔑', unlocked: true, startNodeId: 'taro_start' },
      { id: 'kenji', name: 'Kenji', role: '3rd Year', avatar: '🏆', unlocked: true, startNodeId: 'kenji_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '17:40', delay: 600, en: 'The silver trophy was stolen from the principal’s office at 17:10!', ja: '17:10に校長室から銀のトロフィーが盗まれた！' },
          { sender: 'partner', time: '17:40', delay: 750, en: 'Fact: The electronic card reader was broken from 17:00 to 17:30. Only a metal key could open the door!', ja: '事実：17:00〜17:30まで電子カードリーダーは故障していた。金属の鍵でしか開かなかったぞ！' }
        ],
        giveEvidence: 'ev_c40_broken',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So nobody could use a keycard at 17:10!', labelJa: 'つまり17:10にカードキーは使えなかったのですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s tap our keycards right now!', labelJa: '今すぐカードキーをタッチしましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the trophy jumped out.', labelJa: 'トロフィーが飛び出したのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '17:41', delay: 650, en: 'Focus! Ask Mina, Taro, and Kenji about 17:10!', ja: '集中してくれ！Mina、Taro、Kenjiに17:10のことを聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '17:41', delay: 600, en: 'Watch who claims to have used a keycard!', ja: 'カードキーを使ったと嘘をつく人物を探せ！' }], choices: [] },
      mina_start: {
        messages: [{ sender: 'partner', time: '17:42', delay: 650, en: 'I was in the student council room until 17:30 with four classmates.', ja: '17:30までクラスメイト4人と生徒会室にいたわ。' }],
        choices: [
          { labelEn: 'Did you see anyone near the principal’s office?', labelJa: '校長室付近で誰か見ましたか？', nextNodeId: 'mina_ok' },
          { labelEn: 'Did you steal the trophy?', labelJa: 'トロフィーを盗みましたか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is your keycard?', labelJa: 'カードキーはどこですか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mina_wrong: {
        messages: [{ sender: 'partner', time: '17:43', delay: 650, en: 'No! Kenji was near the office at 17:10!', ja: '違うわ！17:10に校長室付近にいたのはKenjiよ！' }],
        choices: [{ labelEn: 'Thanks, I will check.', labelJa: 'ありがとう、確認します。', nextNodeId: 'mina_ok' }]
      },
      mina_ok: { messages: [{ sender: 'partner', time: '17:43', delay: 650, en: 'Kenji walked past the office at 17:10!', ja: 'Kenjiが17:10に校長室の前を通っていました！' }], choices: [] },
      taro_start: {
        messages: [{ sender: 'partner', time: '17:44', delay: 650, en: 'I tried to enter at 17:05 with my card, but the reader was dead! Wait—a metal spare key was missing from the desk!', ja: '17:05にカードで入ろうとしたけど故障してたんだ！あっ——机の金属製スペアキーが消えてたよ！' }],
        choices: [
          { labelEn: 'Who knew about the metal spare key?', labelJa: '金属のスペアキーを知っていたのは誰ですか？', nextNodeId: 'taro_ok' },
          { labelEn: 'Did you fix the card reader?', labelJa: 'カードリーダーを直しましたか？', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the trophy heavy?', labelJa: 'トロフィーは重いですか？', nextNodeId: 'taro_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      taro_wrong: {
        messages: [{ sender: 'partner', time: '17:45', delay: 650, en: 'No, ask who knew about the metal key!', ja: '違うよ、金属の鍵を知っていたのは誰か聞いて！' }],
        choices: [{ labelEn: 'Who knew about it?', labelJa: '誰が知っていましたか？', nextNodeId: 'taro_ok' }]
      },
      taro_ok: { messages: [{ sender: 'partner', time: '17:45', delay: 650, en: 'Kenji helped in the office yesterday and saw the metal key!', ja: 'Kenjiが昨日手伝って金属の鍵を見ていたよ！' }], advanceChapter: 2, choices: [] },
      kenji_start: {
        messages: [{ sender: 'partner', time: '17:46', delay: 700, en: 'I only went into the principal’s office at 17:10 to drop off papers! I tapped my keycard, the green light blinked, and the door opened!', ja: '17:10に書類を置きに校長室へ入っただけだ！カードキーをタッチしたら緑のランプが光って開いたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The card reader was BROKEN from 17:00 to 17:30! You used the stolen metal key!', labelJa: '【証拠突きつけ】17:00〜17:30はカードリーダーが故障中です！盗んだ金属の鍵で入りましたね！', requiresEvidence: 'ev_c40_broken', nextNodeId: 'kenji_cornered' },
          { labelEn: 'What color was the light?', labelJa: 'ランプは何色でしたか？', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, thank you!', labelJa: '分かりました、ありがとう！', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kenji_wrong: {
        messages: [{ sender: 'partner', time: '17:47', delay: 650, en: 'Green! Now leave me alone.', ja: '緑だよ！もう放っておいてくれ。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The card reader was BROKEN at 17:10! You lied!', labelJa: '【証拠突きつけ】待て！17:10はカードリーダー故障中だ！嘘をついたな！', requiresEvidence: 'ev_c40_broken', nextNodeId: 'kenji_cornered' }
        ]
      },
      kenji_cornered: {
        messages: [{ sender: 'partner', time: '17:48', delay: 850, en: 'B-Broken?! I didn’t notice because I used the metal key...!!', ja: 'こ、故障中！？金属の鍵を使ったから気づかなかった…！！' }],
        giveEvidence: 'ev_c40_card_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #41 ====================
  {
    id: 'case41',
    code: 'CASE #41',
    levelTag: 'junior',
    title: 'The Red Chalk Dust',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '黒板に大きなイタズラ書きがされた！「赤いチョーク」を折って書いた犯人は、服のポケットの粉をごまかせない！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking red chalk clue...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Questioning students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Checking pocket dust...', transUsed: 0 }
      ]
    },
    hints: [
      '黒板の落書きは「赤いチョーク（red chalk）」だけで書かれていました。',
      'Hana は白いチョークしか使っておらずスカートにポケットもありません。Sora に誰か怪しい人物を見なかったか聞いてみましょう。',
      'Kaito は「白いチョークで数学を解いていただけ」と言いますが、Sora が「Kaitoのポケットが赤いチョークの粉だらけ」なのを見つけています！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Class 1-B)' },
      { id: 'sora', name: 'Sora (Class 1-B)' },
      { id: 'kaito', name: 'Kaito (Class 1-B)' }
    ],
    solution: {
      culpritId: 'kaito',
      evidenceId: 'ev_c41_dust',
      truthJa: '真犯人は Kaito。「白いチョークしか使っていない」と嘘をついたが、ポケットに赤いチョークの粉がついていた。',
      detailedSolutionJa:
        '【真犯人】Kaito（1年B組）\n【決定的証拠】Red Chalk Dust in Pocket（ポケットの赤いチョーク粉）\n\n【事件の詳しい解説】\n・黒板の落書きはすべて赤いチョークで書かれており、現場に折れた赤いチョークが落ちていました。\n・Kaitoは「白いチョークしか触っていない」と主張しましたが、Soraが「Kaitoのポケットの入り口が赤いチョークの粉で真っ赤だった」と証言し、犯行が確定しました！'
    },
    evidences: {
      ev_c41_chalk: { id: 'ev_c41_chalk', title: 'Red Chalk Graffiti (赤いチョーク落書き)', desc: 'The giant graffiti was drawn ONLY with RED chalk.', descJa: '黒板の落書きは「赤いチョーク」だけで描かれていた。', source: 'Officer Bob' },
      ev_c41_dust: { id: 'ev_c41_dust', title: 'Red Chalk Dust (赤いチョークの粉)', desc: 'Sora noticed bright RED chalk dust inside Kaito’s pants pocket!', descJa: 'SoraはKaitoのズボンのポケットに真っ赤なチョークの粉がついているのを目撃した！', source: 'Sora' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'hana', name: 'Hana', role: 'Class 1-B', avatar: '📓', unlocked: true, startNodeId: 'hana_start' },
      { id: 'sora', name: 'Sora', role: 'Class 1-B', avatar: '🖍️', unlocked: true, startNodeId: 'sora_start' },
      { id: 'kaito', name: 'Kaito', role: 'Class 1-B', avatar: '🧢', unlocked: true, startNodeId: 'kaito_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Someone drew a giant angry face on the blackboard using ONLY RED chalk!', ja: '誰かが「赤いチョーク」だけを使って黒板に巨大な落書きをした！' },
          { sender: 'partner', time: '16:10', delay: 750, en: 'The red chalk broke, so the culprit probably hid it in a pocket! Check Hana, Sora, and Kaito.', ja: '赤いチョークが折れていたから、犯人はポケットに隠したはずだ！Hana、Sora、Kaitoに聞いてくれ。' }
        ],
        giveEvidence: 'ev_c41_chalk',
        advanceChapter: 1,
        choices: [
          { labelEn: 'I will look for red chalk dust on their clothes!', labelJa: '服に赤いチョークの粉がついていないか調べます！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s erase the blackboard right away!', labelJa: '今すぐ黒板を消しましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the chalk drew by itself.', labelJa: 'チョークが勝手に描いたのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'Don’t erase it yet! Ask the three students!', ja: 'まだ消すな！3人に聞いてくれ！' }],
        choices: [{ labelEn: 'Asking them now.', labelJa: '聞いてみます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'Find out who has red chalk dust!', ja: '赤いチョークの粉がついている人物を探せ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'I only used white chalk for math homework, and I have no pockets on my skirt!', ja: '私は数学の宿題で白いチョークを使っただけだし、スカートにポケットはないわ！' }],
        choices: [
          { labelEn: 'Did you see anyone near the blackboard?', labelJa: '黒板の近くで誰か見ましたか？', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you draw with red chalk?', labelJa: '赤いチョークで描きましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is math hard?', labelJa: '数学は難しいですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'No! Ask Sora—he saw someone’s pocket!', ja: '違うわ！Soraに聞いてみて、誰かのポケットを見ていたから！' }],
        choices: [{ labelEn: 'Asking Sora now.', labelJa: 'Soraに聞きます。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Kaito stayed by the blackboard after everyone left!', ja: 'みんなが出た後もKaitoが黒板の近くにいました！' }], choices: [] },
      sora_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I came back for my pencil case and saw Kaito hiding something in his pocket!', ja: '筆箱を取りに戻ったら、Kaitoがポケットに何かを隠すのを見たよ！' }],
        choices: [
          { labelEn: 'What color dust was on Kaito’s pocket?', labelJa: 'Kaitoのポケットに何色の粉がついていましたか？', nextNodeId: 'sora_saw' },
          { labelEn: 'Did you break the red chalk?', labelJa: '赤いチョークを折りましたか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is your pencil case?', labelJa: '筆箱はどこですか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sora_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'Ask what color dust was on Kaito’s pocket!', ja: 'Kaitoのポケットに何色の粉がついていたか聞いてくれ！' }],
        choices: [{ labelEn: 'What color dust was on his pocket?', labelJa: 'ポケットに何色の粉がついていましたか？', nextNodeId: 'sora_saw' }]
      },
      sora_saw: {
        messages: [{ sender: 'partner', time: '16:15', delay: 750, en: 'His right pants pocket was covered in bright RED chalk dust!', ja: '彼の右ポケットが真っ赤なチョークの粉だらけだったよ！' }],
        giveEvidence: 'ev_c41_dust',
        advanceChapter: 2,
        choices: []
      },
      kaito_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'I only touched WHITE chalk! I never touched any red chalk today!', ja: '俺は白いチョークしか触っていない！今日赤いチョークなんて一度も触ってないぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Then why is your right pants pocket covered in RED chalk dust?!', labelJa: '【証拠突きつけ】ではなぜ右のポケットが赤いチョークの粉だらけなんですか！？', requiresEvidence: 'ev_c41_dust', nextNodeId: 'kaito_cornered' },
          { labelEn: 'Can you draw a cat?', labelJa: '猫の絵を描けますか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry for asking!', labelJa: '分かりました、すみません！', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Yeah, totally innocent!', ja: 'だろ、完全に無実さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Sora saw RED chalk dust in your pocket!', labelJa: '【証拠突きつけ】待て！ポケットに赤いチョークの粉がついているのを見られているぞ！', requiresEvidence: 'ev_c41_dust', nextNodeId: 'kaito_cornered' }
        ]
      },
      kaito_cornered: {
        messages: [{ sender: 'partner', time: '16:18', delay: 850, en: 'Agh!! Red dust in my pocket?! I hid the broken piece there when Sora walked in...!', ja: 'うわっ！！ポケットに赤い粉！？Soraが入ってきたから折れたやつを隠したのに…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #42 ====================
  {
    id: 'case42',
    code: 'CASE #42',
    levelTag: 'junior',
    title: 'The Quiet Dog Lie',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '公園のベンチに置かれたバッグが盗まれた！「犬がずっと吠えていた」と言う容疑者だが、その公園はペット禁止で犬はいなかった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking park rules...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Checking witnesses...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing barking dog lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob の情報：事件のあった「さくら公園（Sakura Park）」は「ペット立入禁止（No Pets Allowed）」で、犬は1匹もいませんでした！',
      'Mina と Daiki の証言を確認しましょう。',
      'Shun は「大きな茶色い犬が吠えてバッグを奪ったから追いかけた」と嘘をつきますが、そもそも犬が1匹もいない公園で犬が吠えるはずがありません！'
    ],
    suspects: [
      { id: 'mina', name: 'Mina (Jogger)' },
      { id: 'daiki', name: 'Daiki (Cyclist)' },
      { id: 'shun', name: 'Shun (Visitor)' }
    ],
    solution: {
      culpritId: 'shun',
      evidenceId: 'ev_c42_dog_lie',
      truthJa: '真犯人は Shun。ペット禁止で犬がいない公園なのに「犬の鳴き声が聞こえた」と嘘の目撃証言を作った。',
      detailedSolutionJa:
        '【真犯人】Shun（訪問者）\n【決定的証拠】Barking Dog Lie（犬の鳴き声の嘘）\n\n【事件の詳しい解説】\n・さくら公園はペット禁止（No Pets Allowed）で、当日犬は1匹もいませんでした。\n・Shunは「別の犬がバッグを噛んで逃げたから追いかけた」と作り話をしましたが、犬がいない公園のため嘘がバレました！'
    },
    evidences: {
      ev_c42_nopets: { id: 'ev_c42_nopets', title: 'No Pets Allowed Park (ペット禁止公園)', desc: 'Sakura Park strictly bans all dogs. There were ZERO dogs in the park today!', descJa: 'さくら公園はペット厳禁で、今日犬は1匹もいなかった！', source: 'Officer Bob' },
      ev_c42_dog_lie: { id: 'ev_c42_dog_lie', title: 'Barking Dog Lie (犬の嘘)', desc: 'Shun claimed "a big brown dog barked and ran off with the bag"—impossible in a zero-dog park!', descJa: 'Shunは「茶色い犬がバッグを咥えて逃げた」とありえない作り話をした！', source: 'Shun' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'mina', name: 'Mina', role: 'Jogger', avatar: '🏃‍♀️', unlocked: true, startNodeId: 'mina_start' },
      { id: 'daiki', name: 'Daiki', role: 'Cyclist', avatar: '🚴', unlocked: true, startNodeId: 'daiki_start' },
      { id: 'shun', name: 'Shun', role: 'Visitor', avatar: '🎒', unlocked: true, startNodeId: 'shun_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '15:20', delay: 600, en: 'A wallet and bag were stolen from a bench in Sakura Park at 15:00!', ja: '15:00にさくら公園のベンチから財布とバッグが盗まれた！' },
          { sender: 'partner', time: '15:20', delay: 750, en: 'Remember: Sakura Park has a strict "NO PETS ALLOWED" gate. There were ZERO dogs inside!', ja: '覚えておけ：さくら公園は「ペット立入禁止」だ。中に犬は1匹もいなかったぞ！' }
        ],
        giveEvidence: 'ev_c42_nopets',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Zero dogs! Let’s see if anyone blames a dog.', labelJa: '犬はゼロですね！誰かが犬のせいにしないか見てみます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s search for a dog inside the park!', labelJa: '公園の中で犬を探しましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Mina immediately!', labelJa: '今すぐMinaを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '15:21', delay: 650, en: 'No dogs exist there! Question Mina, Daiki, and Shun.', ja: '犬はいないんだ！Mina、Daiki、Shunに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '15:21', delay: 600, en: 'Listen closely to their excuses!', ja: '言い訳をよく聞いてくれ！' }], choices: [] },
      mina_start: {
        messages: [{ sender: 'partner', time: '15:22', delay: 650, en: 'I was jogging around the track at 15:00. I saw Shun near the bench!', ja: '15:00にトラックをジョギングしていたわ。ベンチの近くにShunがいたよ！' }],
        choices: [
          { labelEn: 'Did you see any dogs in the park?', labelJa: '公園で犬を見ましたか？', nextNodeId: 'mina_ok' },
          { labelEn: 'Did you steal the bag?', labelJa: 'バッグを盗みましたか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How fast do you jog?', labelJa: 'どれくらいの速さで走りますか？', nextNodeId: 'mina_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mina_wrong: {
        messages: [{ sender: 'partner', time: '15:23', delay: 650, en: 'No! Zero dogs in the park!', ja: '違うわ！公園に犬なんていなかったよ！' }],
        choices: [{ labelEn: 'Got it, thanks.', labelJa: '了解、ありがとう。', nextNodeId: 'mina_ok' }]
      },
      mina_ok: { messages: [{ sender: 'partner', time: '15:23', delay: 650, en: 'No dogs at all! Just Shun standing by the bench!', ja: '犬は一匹もいなかった！ベンチの横にShunが立っていただけよ！' }], choices: [] },
      daiki_start: {
        messages: [{ sender: 'partner', time: '15:24', delay: 650, en: 'I rode past the park gate at 15:02 and saw Shun running away with a bag!', ja: '15:02に公園の門を自転車で通った時、Shunがバッグを持って走って逃げるのを見たよ！' }],
        choices: [
          { labelEn: 'Was Shun chasing a dog?', labelJa: 'Shunは犬を追いかけていましたか？', nextNodeId: 'daiki_ok' },
          { labelEn: 'Did you steal the bag?', labelJa: 'バッグを盗みましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is your bike?', labelJa: '自転車は何色ですか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      daiki_wrong: {
        messages: [{ sender: 'partner', time: '15:25', delay: 650, en: 'No dogs anywhere! Shun was alone!', ja: '犬なんてどこにもいなかったよ！Shun一人だった！' }],
        choices: [{ labelEn: 'Thanks for confirming!', labelJa: '確認ありがとう！', nextNodeId: 'daiki_ok' }]
      },
      daiki_ok: { messages: [{ sender: 'partner', time: '15:25', delay: 650, en: 'No dog at all—Shun just ran off by himself!', ja: '犬なんていない、Shun一人で走っていたよ！' }], advanceChapter: 2, choices: [] },
      shun_start: {
        messages: [{ sender: 'partner', time: '15:26', delay: 700, en: 'Wait! I wasn’t stealing it! A big brown dog barked loudly, grabbed the bag from the bench, and I chased the dog!', ja: '待ってくれ！盗んだんじゃないんだ！大きな茶色い犬がワンワン吠えてバッグを奪ったから、犬を追いかけただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Sakura Park bans all pets—there were ZERO dogs in the park! You made that up!', labelJa: '【証拠突きつけ】さくら公園はペット禁止で犬は1匹もいません！作り話ですね！', requiresEvidence: 'ev_c42_nopets', nextNodeId: 'shun_cornered' },
          { labelEn: 'What breed was the dog?', labelJa: '犬種は何でしたか？', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Thank you for chasing the dog!', labelJa: '犬を追いかけてくれてありがとう！', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      shun_wrong: {
        messages: [{ sender: 'partner', time: '15:27', delay: 650, en: 'You’re welcome! Gotta go!', ja: 'どういたしまして！じゃあね！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! There are ZERO dogs in Sakura Park!', labelJa: '【証拠突きつけ】待て！さくら公園に犬は1匹もいないんだぞ！', requiresEvidence: 'ev_c42_nopets', nextNodeId: 'shun_cornered' }
        ]
      },
      shun_cornered: {
        messages: [{ sender: 'partner', time: '15:28', delay: 850, en: 'N-No pets allowed?! Oh man... I didn’t see the sign at the gate...!', ja: 'ぺ、ペット禁止！？しまった…門の看板を見落としてた…！' }],
        giveEvidence: 'ev_c42_dog_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #43 ====================
  {
    id: 'case43',
    code: 'CASE #43',
    levelTag: 'junior',
    title: 'The Unbroken Tape Seal',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '部室のロッカーから合宿費が盗まれた！「17:00にロッカーを開けた」と言う部員だが、16:50に貼られた修理用テープが一度も破られていなかった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking yellow repair tape...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Checking locker times...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing unbroken tape lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob のメモ：黄色い修理テープが「16:50」にロッカーの扉へ貼られました。開けたら必ずテープが破れます！',
      '17:20に確認した時も、その黄色いテープは無傷で貼られたままでした！',
      'つまり「17:00に自分のロッカーを開けて見てみた」と嘘をつき、実は16:50より前（テープが貼られる前）に盗みを終えていた人物が犯人です！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Club Manager)' },
      { id: 'ryo', name: 'Ryo (2nd Year)' },
      { id: 'taiga', name: 'Taiga (3rd Year)' }
    ],
    solution: {
      culpritId: 'taiga',
      evidenceId: 'ev_c43_tape_lie',
      truthJa: '真犯人は Taiga。16:50に貼られたテープが破れていないのに「17:00にロッカーを開けた」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Taiga（3年生）\n【決定的証拠】Unbroken Tape Lie（破れていないテープの嘘）\n\n【事件の詳しい解説】\n・16:40にTaigaがロッカーから合宿費を盗み、その後16:50にYuiが壊れた蝶番を直すため黄色いテープをロッカー扉全体に貼りました。\n・17:20時点でテープは無傷のままでしたが、Taigaは「17:00にロッカーを開けた時はお金があった」と嘘をついたため、16:50より前に嘘をついていることが確定しました！'
    },
    evidences: {
      ev_c43_tape: { id: 'ev_c43_tape', title: 'Unbroken Yellow Tape (無傷の黄色いテープ)', desc: 'Yellow tape was sealed across Locker #3 at 16:50, and was still 100% unbroken at 17:20!', descJa: '16:50に3番ロッカーに貼られた黄色いテープは、17:20まで一度も破られていなかった！', source: 'Officer Bob' },
      ev_c43_tape_lie: { id: 'ev_c43_tape_lie', title: '17:00 Locker Lie (17:00開錠の嘘)', desc: 'Taiga claimed he opened Locker #3 at 17:00—impossible without breaking the yellow tape!', descJa: 'Taigaは17:00にロッカーを開けたと嘘をついたが、テープは無傷だった！', source: 'Taiga' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Club Manager', avatar: '🩹', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ryo', name: 'Ryo', role: '2nd Year', avatar: '⚽', unlocked: true, startNodeId: 'ryo_start' },
      { id: 'taiga', name: 'Taiga', role: '3rd Year', avatar: '🎒', unlocked: true, startNodeId: 'taiga_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '17:30', delay: 600, en: 'Club camp money vanished from Locker #3!', ja: '部室の3番ロッカーから合宿費が消えた！' },
          { sender: 'partner', time: '17:30', delay: 750, en: 'Clue: Yui sealed Locker #3 with yellow tape at 16:50, and the tape was STILL unbroken at 17:20!', ja: '手がかり：16:50にYuiが3番ロッカーに黄色いテープを貼ったが、17:20になってもテープは一度も破れていなかったぞ！' }
        ],
        giveEvidence: 'ev_c43_tape',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So nobody opened Locker #3 between 16:50 and 17:20!', labelJa: 'つまり16:50〜17:20に3番ロッカーを開けた人はいないですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe someone walked through the closed door.', labelJa: '誰かが閉まった扉をすり抜けたのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s peel off the tape!', labelJa: 'テープを剥がしましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '17:31', delay: 650, en: 'No! Question Yui, Ryo, and Taiga!', ja: 'ダメだ！Yui、Ryo、Taigaに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '17:31', delay: 600, en: 'Watch who lies about opening the locker after 16:50!', ja: '16:50以降にロッカーを開けたと嘘をつく人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '17:32', delay: 650, en: 'I put yellow tape on Locker #3 at 16:50 because the hinge was loose. It wasn’t broken at all at 17:20!', ja: '蝶番が緩んでいたので16:50に黄色いテープを貼りました。17:20でも全く破れていませんでしたよ！' }],
        choices: [
          { labelEn: 'Who was near Locker #3 before 16:50?', labelJa: '16:50より前に3番ロッカー付近にいたのは誰ですか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the money at 17:00?', labelJa: '17:00にお金を盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color was the tape?', labelJa: 'テープは何色でしたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '17:33', delay: 650, en: 'No! Yellow tape! Ask who was near it earlier.', ja: '違います！黄色いテープです！さっき誰が近くにいたか聞いてください。' }],
        choices: [{ labelEn: 'Who was near Locker #3 earlier?', labelJa: 'さっき誰が近くにいましたか？', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '17:33', delay: 650, en: 'Taiga was near Locker #3 at 16:40!', ja: '16:40にTaigaが3番ロッカーの近くにいました！' }], advanceChapter: 2, choices: [] },
      ryo_start: {
        messages: [{ sender: 'partner', time: '17:34', delay: 650, en: 'I was running laps on the field from 16:30 to 17:20 with the coach.', ja: '16:30〜17:20はコーチとグラウンドを走っていたよ。' }],
        choices: [
          { labelEn: 'Did Taiga say he checked the locker at 17:00?', labelJa: 'Taigaは17:00にロッカーを見たと言っていましたか？', nextNodeId: 'ryo_ok' },
          { labelEn: 'Did you break the yellow tape?', labelJa: '黄色いテープを破りましたか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How many laps did you run?', labelJa: '何周走りましたか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ryo_wrong: {
        messages: [{ sender: 'partner', time: '17:35', delay: 650, en: 'No! Talk to Taiga!', ja: '違うよ！Taigaと話してみて！' }],
        choices: [{ labelEn: 'Okay, checking Taiga.', labelJa: '了解、Taigaに聞きます。', nextNodeId: 'ryo_ok' }]
      },
      ryo_ok: { messages: [{ sender: 'partner', time: '17:35', delay: 650, en: 'Yes, Taiga claimed he opened Locker #3 at 17:00!', ja: 'うん、Taigaは17:00にロッカーを開けたって言ってたよ！' }], choices: [] },
      taiga_start: {
        messages: [{ sender: 'partner', time: '17:36', delay: 700, en: 'I didn’t take the money! I opened Locker #3 at 17:00 to grab my shoes, and the money was still inside!', ja: '俺は盗んでないぞ！17:00に靴を取ろうと3番ロッカーを開けた時、お金はまだ入っていた！' }],
        choices: [
          { labelEn: '[Present Evidence] Yui sealed it with yellow tape at 16:50, and it was UNBROKEN at 17:20! You couldn’t open it at 17:00!', labelJa: '【証拠突きつけ】16:50に貼られた黄色いテープが17:20まで無傷でした！17:00に開けられるはずがありません！', requiresEvidence: 'ev_c43_tape', nextNodeId: 'taiga_cornered' },
          { labelEn: 'What size are your shoes?', labelJa: '靴のサイズは何センチですか？', nextNodeId: 'taiga_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Oh, okay! Thanks for checking at 17:00.', labelJa: 'あ、そうなんですね！17:00の確認ありがとう。', nextNodeId: 'taiga_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      taiga_wrong: {
        messages: [{ sender: 'partner', time: '17:37', delay: 650, en: 'No problem! Bye!', ja: 'どういたしまして！じゃあね！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The yellow tape was UNBROKEN from 16:50 to 17:20!', labelJa: '【証拠突きつけ】待て！16:50〜17:20までテープは無傷だったんだぞ！', requiresEvidence: 'ev_c43_tape', nextNodeId: 'taiga_cornered' }
        ]
      },
      taiga_cornered: {
        messages: [{ sender: 'partner', time: '17:38', delay: 850, en: 'T-Tape?! I took the money at 16:40 BEFORE the tape was put on...!!', ja: 'て、テープ！？テープが貼られる前の16:40にお金を取ったんだ…！！' }],
        giveEvidence: 'ev_c43_tape_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #44 ====================
  {
    id: 'case44',
    code: 'CASE #44',
    levelTag: 'junior',
    title: 'The Identical Sports Bags',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '駅のベンチで全く同じデザインの黒いバッグがすり替えられた！バッグを開ける前に「中身がノートPCだ」と知っていた怪しい人物は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking identical bag swap...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking travelers...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Spotting bag content slip...', transUsed: 0 }
      ]
    },
    hints: [
      '2つの黒いバッグは外見が100%同じで、開けてみるまで中身は誰にも分かりません！',
      'Kenta さんのバッグには「ノートPC」、もう1つのダミーバッグには「古い雑誌（old magazines）」が入っていました。',
      '犯人の Shun は「俺は自分のバッグだと思って持ってきただけ！開けてもいないし、中身が『ノートPC』だなんて知らないよ！」と口を滑らせます！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Ticket Gate)' },
      { id: 'ryo', name: 'Ryo (Traveler)' },
      { id: 'shun', name: 'Shun (Stranger)' }
    ],
    solution: {
      culpritId: 'shun',
      evidenceId: 'ev_c44_laptop_slip',
      truthJa: '真犯人は Shun。開けてもいないバッグの中身が「ノートPC（laptop）」であることを口にしてしまった。',
      detailedSolutionJa:
        '【真犯人】Shun\n【決定的証拠】Laptop Slip（ノートPCの失言）\n\n【事件の詳しい解説】\n・駅で全く同じ見た目の黒いバッグがすり替えられ、KentaさんのノートPC入りバッグが盗まれました。\n・Shunは「間違えて持って帰っただけで、一度も開けていない」と主張したのに、質問されると「ノートPCなんか盗んでない！」と誰も言っていない中身を口にしてしまい、犯行がバレました！'
    },
    evidences: {
      ev_c44_bags: { id: 'ev_c44_bags', title: 'Identical Black Bags (同じ黒いバッグ)', desc: 'The victim’s bag has a laptop inside. Nobody knows what is inside without opening it!', descJa: '被害者のバッグにはノートPCが入っている。開けない限り中身は分からない！', source: 'Officer Bob' },
      ev_c44_laptop_slip: { id: 'ev_c44_laptop_slip', title: 'Laptop Content Slip (ノートPC失言)', desc: 'Shun said "I didn’t steal your laptop!" even though he claimed he never opened the bag!', descJa: 'Shunはバッグを開けていないと言ったのに「ノートPCは盗んでない！」と中身を言い当てた！', source: 'Shun' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Station Staff', avatar: '🎫', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ryo', name: 'Ryo', role: 'Traveler', avatar: '🧳', unlocked: true, startNodeId: 'ryo_start' },
      { id: 'shun', name: 'Shun', role: 'Stranger', avatar: '🕶️', unlocked: true, startNodeId: 'shun_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '14:15', delay: 600, en: 'Someone swapped two identical black bags at the station bench!', ja: '駅のベンチでまったく同じ見た目の黒いバッグがすり替えられた！' },
          { sender: 'partner', time: '14:15', delay: 750, en: 'Secret: The stolen bag has an expensive LAPTOP inside. Do NOT mention "laptop" to anyone!', ja: '秘密：盗まれたバッグには高価な「ノートPC（LAPTOP）」が入っている。誰にも言うなよ！' }
        ],
        giveEvidence: 'ev_c44_bags',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "laptop" secret! Let’s see who knows what is inside.', labelJa: '「ノートPC」は秘密ですね！誰が中身を知っているか探ります。', nextNodeId: 'bob_ok' },
          { labelEn: 'Tell everyone a laptop was stolen!', labelJa: 'みんなにノートPCが盗まれたと伝えましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the bag turned into a dog.', labelJa: 'バッグが犬に変身したのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '14:16', delay: 650, en: 'Keep it secret! Talk to Yui, Ryo, and Shun.', ja: '秘密にしろ！Yui、Ryo、Shunと話してくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '14:16', delay: 600, en: 'See who slips up about the bag’s contents!', ja: '中身をうっかり口にする人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '14:17', delay: 650, en: 'I saw Shun rushing out of the ticket gate holding a black bag at 14:05!', ja: '14:05にShunが黒いバッグを抱えて改札を急いで出るのを見ました！' }],
        choices: [
          { labelEn: 'Did Shun open the bag at the gate?', labelJa: 'Shunは改札でバッグを開けましたか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the laptop?', labelJa: 'ノートPCを盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'How much is the train fare?', labelJa: '電車の運賃はいくらですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '14:18', delay: 650, en: 'Laptop? I don’t know what was inside!', ja: 'ノートPC？中身なんて知りませんよ！' }],
        choices: [{ labelEn: 'Sorry, did Shun open the bag?', labelJa: 'すみません、Shunはバッグを開けましたか？', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '14:18', delay: 650, en: 'No, the bag was zipped completely shut!', ja: 'いいえ、ジッパーは完全に閉まっていました！' }], choices: [] },
      ryo_start: {
        messages: [{ sender: 'partner', time: '14:19', delay: 650, en: 'I was reading a newspaper next to the bench. Shun swapped the bags on purpose!', ja: 'ベンチの横で新聞を読んでいたよ。Shunがわざとバッグをすり替えていたな！' }],
        choices: [
          { labelEn: 'Did you hear Shun say anything?', labelJa: 'Shunが何か言っているのを聞きましたか？', nextNodeId: 'ryo_ok' },
          { labelEn: 'Did you read the newspaper about a laptop?', labelJa: 'ノートPCについての新聞を読みましたか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Is your bag black?', labelJa: 'あなたのバッグは黒いですか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ryo_wrong: {
        messages: [{ sender: 'partner', time: '14:20', delay: 650, en: 'No, talk to Shun right now!', ja: '違うよ、今すぐShunと話してみろ！' }],
        choices: [{ labelEn: 'Talking to Shun now.', labelJa: 'Shunと話します。', nextNodeId: 'ryo_ok' }]
      },
      ryo_ok: { messages: [{ sender: 'partner', time: '14:20', delay: 650, en: 'He ran straight toward the exit!', ja: 'そのまま出口へ走っていったよ！' }], advanceChapter: 2, choices: [] },
      shun_start: {
        messages: [{ sender: 'partner', time: '14:21', delay: 700, en: 'Hey! I just grabbed the black bag by mistake! I haven’t even opened it yet!', ja: 'おい！間違えて黒いバッグを取っただけだ！まだ一度も開けてすらいないぞ！' }],
        choices: [
          { labelEn: 'Why did you run away from the bench so fast?', labelJa: 'なぜベンチからそんなに急いで走って逃げたのですか？', nextNodeId: 'shun_slip' },
          { labelEn: 'Give back the laptop!', labelJa: 'ノートPCを返せ！', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, mistakes happen!', labelJa: 'なるほど、間違いは誰にでもありますね！', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      shun_wrong: {
        messages: [{ sender: 'partner', time: '14:22', delay: 650, en: 'Hey, don’t jump to conclusions!', ja: 'おい、勝手に決めつけるな！' }],
        choices: [{ labelEn: 'Why did you run away from the bench?', labelJa: 'なぜベンチから走って逃げたのですか？', nextNodeId: 'shun_slip' }]
      },
      shun_slip: {
        messages: [{ sender: 'partner', time: '14:22', delay: 850, en: 'I wasn’t running away! And I definitely didn’t steal anyone’s LAPTOP!! ...Oops!', ja: '逃げてなんかない！それに誰かの「ノートPC（LAPTOP）」を盗んだわけでもないぞ！！……あっ！' }],
        giveEvidence: 'ev_c44_laptop_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #45 ====================
  {
    id: 'case45',
    code: 'CASE #45',
    levelTag: 'junior',
    title: 'The Unmelted Ice Cream',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '真夏の35℃の部室から部費が消えた！「14:00に部室を出た」と言う容疑者だが、机の上のアイスクリームが14:30になってもまだ凍っていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking room temperature 35°C...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Checking ice cream clue...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing 14:00 alibi lie...', transUsed: 0 }
      ]
    },
    hints: [
      '部室はエアコンがなく「35℃（35°C）」の真夏日です！アイスクリームは10分で完全に溶けてしまいます。',
      '警察が14:30に部室へ入った時、机の上のアイスクリームはまだ「凍って冷たい（still frozen）」状態でした！＝14:25頃までそこに誰かがいた証拠！',
      '「14:00に部室を出た（left at 14:00）」と主張する人物の嘘を暴きましょう！'
    ],
    suspects: [
      { id: 'mio', name: 'Mio (Tennis Club)' },
      { id: 'ren', name: 'Ren (Soccer Club)' },
      { id: 'kota', name: 'Kota (Baseball Club)' }
    ],
    solution: {
      culpritId: 'kota',
      evidenceId: 'ev_c45_frozen',
      truthJa: '真犯人は Kota。35℃の部室で14:30まで凍っていたアイスクリームが、14:00に帰宅したという嘘を暴いた。',
      detailedSolutionJa:
        '【真犯人】Kota（野球部）\n【決定的証拠】Still Frozen Ice Cream（溶けていないアイス）\n\n【事件の詳しい解説】\n・気温35℃の部室ではアイスクリームは10分で溶けます。\n・14:30に警察が到着した時、Kotaの机のアイスはまだ凍っていました（＝14:25頃に冷凍庫から出したばかり）。\n・それなのにKotaが「14:00に帰った」と嘘をついたため、14:25の犯行時刻に部室にいたことがバレました！'
    },
    evidences: {
      ev_c45_frozen: { id: 'ev_c45_frozen', title: 'Unmelted Ice Cream (溶けていないアイス)', desc: 'At 14:30 in a 35°C room, the ice cream on Kota’s desk was STILL FROZEN! Ice cream melts in 10 minutes at 35°C!', descJa: '35℃の部屋で14:30になっても机のアイスがまだ凍っていた（10分で溶けるはず）！', source: 'Officer Bob' },
      ev_c45_mio: { id: 'ev_c45_mio', title: 'Mio’s Convenience Store Receipt (コンビニ記録)', desc: 'Mio bought sports drinks at 14:20 three blocks away.', descJa: 'Mioは14:20に3ブロック先のコンビニにいた。', source: 'Mio' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'mio', name: 'Mio', role: 'Tennis Club', avatar: '🎾', unlocked: true, startNodeId: 'mio_start' },
      { id: 'ren', name: 'Ren', role: 'Soccer Club', avatar: '⚽', unlocked: true, startNodeId: 'ren_start' },
      { id: 'kota', name: 'Kota', role: 'Baseball Club', avatar: '🍦', unlocked: true, startNodeId: 'kota_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '14:35', delay: 600, en: 'Club money was stolen from the 35°C club room around 14:25!', ja: '14:25頃に気温35℃の部室から部費が盗まれた！' },
          { sender: 'partner', time: '14:35', delay: 750, en: 'When I arrived at 14:30, an ice cream cup on Kota’s desk was STILL FROZEN! At 35°C, ice cream melts completely in 10 minutes!', ja: '14:30に到着した時、Kotaの机のアイスがまだ凍っていた！35℃なら10分で完全に溶けるはずだぞ！' }
        ],
        giveEvidence: 'ev_c45_frozen',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So whoever put that ice cream on the desk was here around 14:25!', labelJa: 'つまりアイスを机に置いた人は14:25頃にここにいたのですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s eat the ice cream before it melts!', labelJa: '溶ける前にアイスを食べましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Ice cream never melts at 35°C.', labelJa: '35℃でアイスは溶けませんよ。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '14:36', delay: 650, en: 'Of course it melts! Talk to Mio, Ren, and Kota!', ja: '溶けるに決まってるだろ！Mio、Ren、Kotaと話してくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '14:36', delay: 600, en: 'Check everyone’s 14:00–14:30 alibi!', ja: '14:00〜14:30のみんなのアリバイを確認してくれ！' }], choices: [] },
      mio_start: {
        messages: [{ sender: 'partner', time: '14:37', delay: 650, en: 'I was buying cold drinks at the convenience store at 14:20! Here is my receipt.', ja: '14:20にコンビニで冷たい飲み物を買っていたわ！レシートもあるよ。' }],
        choices: [
          { labelEn: 'Did you see Kota at 14:00?', labelJa: '14:00にKotaを見ましたか？', nextNodeId: 'mio_ok' },
          { labelEn: 'Did you buy ice cream for Kota?', labelJa: 'Kotaにアイスを買いましたか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is it hot today?', labelJa: '今日は暑いですか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mio_wrong: {
        messages: [{ sender: 'partner', time: '14:38', delay: 650, en: 'No! Ask about Kota!', ja: '違うわ！Kotaについて聞いて！' }],
        choices: [{ labelEn: 'Did you see Kota?', labelJa: 'Kotaを見ましたか？', nextNodeId: 'mio_ok' }]
      },
      mio_ok: { messages: [{ sender: 'partner', time: '14:38', delay: 650, en: 'Kota bought ice cream at 14:20 too!', ja: 'Kotaも14:20にアイスを買っていたわ！' }], giveEvidence: 'ev_c45_mio', advanceChapter: 2, choices: [] },
      ren_start: {
        messages: [{ sender: 'partner', time: '14:39', delay: 650, en: 'I was resting in the nurse’s office from 14:00 to 14:35.', ja: '14:00から14:35まで保健室で休んでいたよ。' }],
        choices: [
          { labelEn: 'Did anyone enter the club room at 14:25?', labelJa: '14:25に部室に入った人はいましたか？', nextNodeId: 'ren_ok' },
          { labelEn: 'Did you steal the money?', labelJa: 'お金を盗みましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you like vanilla ice cream?', labelJa: 'バニラアイスは好きですか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '14:40', delay: 650, en: 'No! Ask Kota about his ice cream!', ja: '違うよ！Kotaにアイスのことを聞いてみろ！' }],
        choices: [{ labelEn: 'Asking Kota now.', labelJa: 'Kotaに聞きます。', nextNodeId: 'ren_ok' }]
      },
      ren_ok: { messages: [{ sender: 'partner', time: '14:40', delay: 650, en: 'Kota loves eating ice cream in the club room!', ja: 'Kotaは部室でアイスを食べるのが大好きなんだ！' }], choices: [] },
      kota_start: {
        messages: [{ sender: 'partner', time: '14:41', delay: 700, en: 'I wasn’t in the club room at 14:25! I left that ice cream on my desk at 13:55 and went straight home at 14:00!', ja: '14:25に部室になんかいなかったぞ！あのアイスは13:55に机に置いて、14:00にまっすぐ帰ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] At 35°C, ice cream melts in 10 minutes! Yet it was STILL FROZEN at 14:30!', labelJa: '【証拠突きつけ】35℃なら10分で溶けます！なのに14:30でもまだ凍っていました！', requiresEvidence: 'ev_c45_frozen', nextNodeId: 'kota_cornered' },
          { labelEn: 'What flavor was it?', labelJa: '何味でしたか？', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, have a good afternoon!', labelJa: '分かりました、良い午後を！', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kota_wrong: {
        messages: [{ sender: 'partner', time: '14:42', delay: 650, en: 'Chocolate! See ya!', ja: 'チョコ味だよ！じゃあね！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It was STILL FROZEN at 14:30 in a 35°C room!', labelJa: '【証拠突きつけ】待て！35℃の部屋で14:30にまだ凍っていたんだぞ！', requiresEvidence: 'ev_c45_frozen', nextNodeId: 'kota_cornered' }
        ]
      },
      kota_cornered: {
        messages: [{ sender: 'partner', time: '14:43', delay: 850, en: 'S-Still frozen?! I forgot how fast ice cream melts in summer...!!', ja: 'ま、まだ凍ってた！？夏にアイスがどれだけ早く溶けるか忘れてた…！！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #46 ====================
  {
    id: 'case46',
    code: 'CASE #46',
    levelTag: 'junior',
    title: 'The Sunday Bus Lie',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '日曜日の校門前でカバンが盗まれた！「15:00の北行きバスに乗って帰った」と言う容疑者だが、日曜日は北行きバスが運休だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking Sunday bus schedule...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking witnesses...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing Sunday bus lie...', transUsed: 0 }
      ]
    },
    hints: [
      '今日は「日曜日（Sunday）」です！',
      '北行きバス（Northbound Bus）は「月曜〜土曜のみ運行（Mon–Sat only）」で、日曜日は完全運休（NO buses on Sunday）です！',
      '「日曜の15:00に北行きバスに乗って遠くへ行った」と主張する人物が嘘をついています！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Student)' },
      { id: 'leo', name: 'Leo (Shop Clerk)' },
      { id: 'daiki', name: 'Daiki (Visitor)' }
    ],
    solution: {
      culpritId: 'daiki',
      evidenceId: 'ev_c46_bus_lie',
      truthJa: '真犯人は Daiki。日曜日は運休している「北行きバス」に15:00に乗ったと嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Daiki\n【決定的証拠】Sunday Bus Lie（日曜運休の嘘）\n\n【事件の詳しい解説】\n・日曜日の15:00に学校前のバス停で置き引き事件が発生。\n・Daikiは「15:00の北行きバスに乗った」とアリバイを主張しましたが、北行きバスは平日・土曜のみ運行で日曜は運休（No service on Sundays）だったため、嘘が崩壊しました！'
    },
    evidences: {
      ev_c46_sign: { id: 'ev_c46_sign', title: 'Bus Schedule Sign (バス時刻表)', desc: 'Northbound Bus runs Monday–Saturday ONLY. NO buses run on Sunday!', descJa: '北行きバスは月〜土のみ運行！日曜日（Sunday）は完全運休！', source: 'Officer Bob' },
      ev_c46_bus_lie: { id: 'ev_c46_bus_lie', title: 'Sunday Bus Lie (日曜バスの嘘)', desc: 'Daiki claimed he rode the 15:00 Northbound Bus on Sunday—impossible!', descJa: 'Daikiは日曜の15:00に北行きバスに乗ったと嘘をついた！', source: 'Daiki' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Student', avatar: '🚌', unlocked: true, startNodeId: 'yui_start' },
      { id: 'leo', name: 'Leo', role: 'Shop Clerk', avatar: '🏪', unlocked: true, startNodeId: 'leo_start' },
      { id: 'daiki', name: 'Daiki', role: 'Visitor', avatar: '🎒', unlocked: true, startNodeId: 'daiki_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '15:25', delay: 600, en: 'A bag was stolen at the school bus stop this SUNDAY afternoon at 15:00!', ja: '今日「日曜日」の午後15:00に、学校前バス停でカバンが盗まれた！' },
          { sender: 'partner', time: '15:25', delay: 750, en: 'Look at the bus sign: The Northbound Bus runs Mon–Sat ONLY. Zero buses on Sunday!', ja: 'バス停の看板を見ろ：北行きバスは月〜土のみ運行。日曜日はゼロ本だ！' }
        ],
        giveEvidence: 'ev_c46_sign',
        advanceChapter: 1,
        choices: [
          { labelEn: 'No Northbound buses on Sunday! Let’s see who claims to have ridden one.', labelJa: '日曜は北行きバス運休ですね！乗ったと嘘をつく人を探します。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s wait for the next Northbound bus today!', labelJa: '今日次の北行きバスを待ちましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui immediately!', labelJa: '今すぐYuiを逮捕しよう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '15:26', delay: 650, en: 'You’ll wait until Monday! Question Yui, Leo, and Daiki.', ja: '月曜日まで待つことになるぞ！Yui、Leo、Daikiに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '15:26', delay: 600, en: 'Watch out for bus alibis!', ja: 'バスのアリバイに注意だ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '15:27', delay: 650, en: 'I walked to the bus stop at 15:00, and saw Daiki running away toward the park!', ja: '15:00にバス停へ歩いたら、Daikiが公園の方へ走って逃げるのを見ました！' }],
        choices: [
          { labelEn: 'Were any Northbound buses running today?', labelJa: '今日、北行きバスは走っていましたか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you steal the bag?', labelJa: 'カバンを盗みましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you walk on Sunday?', labelJa: 'なぜ日曜日に歩いたのですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '15:28', delay: 650, en: 'No! No Northbound buses on Sunday!', ja: '違います！日曜は北行きバスはありません！' }],
        choices: [{ labelEn: 'Thanks for confirming.', labelJa: '確認ありがとう。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '15:28', delay: 650, en: 'Zero buses! Everyone knows that except visitors!', ja: 'ゼロ本ですよ！訪問者以外はみんな知っています！' }], advanceChapter: 2, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '15:29', delay: 650, en: 'I was working at the corner store across the street. Daiki looked suspicious!', ja: '向かいのコンビニで働いていたよ。Daikiが怪しかったな！' }],
        choices: [
          { labelEn: 'Did you see Daiki get on any bus?', labelJa: 'Daikiがバスに乗るのを見ましたか？', nextNodeId: 'leo_ok' },
          { labelEn: 'Do you sell bus tickets?', labelJa: 'バスの切符を売っていますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you steal the bag?', labelJa: 'カバンを盗みましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '15:30', delay: 650, en: 'No! Talk to Daiki!', ja: '違うよ！Daikiと話してみて！' }],
        choices: [{ labelEn: 'Asking Daiki now.', labelJa: 'Daikiに聞きます。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '15:30', delay: 650, en: 'Not a single bus passed by at 15:00!', ja: '15:00にバスなんて1台も通らなかったよ！' }], choices: [] },
      daiki_start: {
        messages: [{ sender: 'partner', time: '15:31', delay: 700, en: 'I wasn’t at the bus stop at 15:00! I got on the 14:55 Northbound Bus and went downtown!', ja: '15:00にバス停になんかいなかったぞ！14:55発の北行きバスに乗って街へ行ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Today is SUNDAY! The Northbound Bus does NOT run on Sundays!', labelJa: '【証拠突きつけ】今日は日曜日です！日曜日に北行きバスは運行していません！', requiresEvidence: 'ev_c46_sign', nextNodeId: 'daiki_cornered' },
          { labelEn: 'Was the bus crowded?', labelJa: 'バスは混んでいましたか？', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, enjoy downtown!', labelJa: '分かりました、街を楽しんでください！', nextNodeId: 'daiki_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      daiki_wrong: {
        messages: [{ sender: 'partner', time: '15:32', delay: 650, en: 'Super crowded! Bye!', ja: '激混みだったよ！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! No Northbound buses run on SUNDAY!', labelJa: '【証拠突きつけ】待て！日曜日は北行きバス運休だぞ！', requiresEvidence: 'ev_c46_sign', nextNodeId: 'daiki_cornered' }
        ]
      },
      daiki_cornered: {
        messages: [{ sender: 'partner', time: '15:33', delay: 850, en: 'S-Sunday?! I didn’t check the Sunday schedule...!!', ja: 'に、日曜日！？日曜の時刻表を見てなかった…！！' }],
        giveEvidence: 'ev_c46_bus_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #47 ====================
  {
    id: 'case47',
    code: 'CASE #47',
    levelTag: 'junior',
    title: 'The Cut Guitar Strings',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '軽音部の高級ギターが壊された！警察が秘密にしていた「切られた弦の本数（3本）」をうっかり口にしてしまった犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking guitar clue...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking band members...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Catching string count slip...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob は「ギターの弦が何本切られたか（3本）」を誰にも教えていません！',
      'Kana と Riku の証言を確認しましょう。',
      'Toma は「ギターを見ていない」と言いつつ、「3本しか切られてない（only three strings）」と口走ってしまいます！'
    ],
    suspects: [
      { id: 'kana', name: 'Kana (Vocalist)' },
      { id: 'riku', name: 'Riku (Drummer)' },
      { id: 'toma', name: 'Toma (Guitarist)' }
    ],
    solution: {
      culpritId: 'toma',
      evidenceId: 'ev_c47_three_slip',
      truthJa: '真犯人は Toma。警察が秘密にしていた「切られた弦が3本」という事実をうっかり口にした。',
      detailedSolutionJa:
        '【真犯人】Toma（ギタリスト）\n【決定的証拠】Three Strings Slip（3本の失言）\n\n【事件の詳しい解説】\n・軽音部のギターの弦がハサミで切られ、警察は被害状況（切られたのが3本であること）を伏せて捜査していました。\n・Tomaは「部室に行っていない」と言い張りましたが、問い詰められると「たった3本しか切れていないのに大騒ぎするな！（only three strings）」と失言し、犯行が確定しました！'
    },
    evidences: {
      ev_c47_secret: { id: 'ev_c47_secret', title: 'Secret String Count (秘密の本数)', desc: 'Only the culprit knows how many strings were cut (3 strings). Keep it secret!', descJa: '切られた弦の本数（3本）は犯人しか知らない秘密！', source: 'Officer Bob' },
      ev_c47_three_slip: { id: 'ev_c47_three_slip', title: 'Three Strings Slip (3本の失言)', desc: 'Toma shouted "It was only three strings!" even though nobody told him how many were cut!', descJa: '誰も本数を教えていないのにTomaが「たった3本だろ！」と口走った！', source: 'Toma' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'kana', name: 'Kana', role: 'Vocalist', avatar: '🎤', unlocked: true, startNodeId: 'kana_start' },
      { id: 'riku', name: 'Riku', role: 'Drummer', avatar: '🥁', unlocked: true, startNodeId: 'riku_start' },
      { id: 'toma', name: 'Toma', role: 'Guitarist', avatar: '🎸', unlocked: true, startNodeId: 'toma_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:20', delay: 600, en: 'Someone cut the strings on our band’s guitar in the music room!', ja: '音楽室でバンドのギターの弦が誰かに切られた！' },
          { sender: 'partner', time: '16:20', delay: 750, en: 'Secret: Exactly 3 strings were cut. Do NOT tell anyone the number "3"!', ja: '秘密：ちょうど「3本」の弦が切られた。誰にも「3本」と言うなよ！' }
        ],
        giveEvidence: 'ev_c47_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "3 strings" secret! I will question Kana, Riku, and Toma.', labelJa: '「3本」は秘密ですね！Kana、Riku、Tomaに聞きます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Should I ask why they cut 3 strings?', labelJa: 'なぜ3本切ったのか聞きましょうか？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the guitar broke itself.', labelJa: 'ギターが自分で切れたのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:21', delay: 650, en: 'Don’t mention the number 3!', ja: '「3」という数字を口にするな！' }],
        choices: [{ labelEn: 'Got it, keeping it secret.', labelJa: '了解、秘密にします。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:21', delay: 600, en: 'Watch who mentions the exact number!', ja: '正確な本数を口にする人物を探せ！' }], choices: [] },
      kana_start: {
        messages: [{ sender: 'partner', time: '16:22', delay: 650, en: 'I was practicing vocals in the hall! I heard Toma was jealous of our new guitarist.', ja: 'ホールでボーカル練習をしていました！Tomaが新しいギタリストに嫉妬していたと聞きましたよ。' }],
        choices: [
          { labelEn: 'Did Toma go into the music room?', labelJa: 'Tomaは音楽室に入りましたか？', nextNodeId: 'kana_ok' },
          { labelEn: 'Did you cut the 3 strings?', labelJa: '3本の弦を切りましたか？', nextNodeId: 'kana_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Can you play guitar?', labelJa: 'ギターは弾けますか？', nextNodeId: 'kana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kana_wrong: {
        messages: [{ sender: 'partner', time: '16:23', delay: 650, en: 'No! I don’t even know how many strings were cut!', ja: 'いいえ！何本切られたかも知りません！' }],
        choices: [{ labelEn: 'Did Toma go to the music room?', labelJa: 'Tomaは音楽室に行きましたか？', nextNodeId: 'kana_ok' }]
      },
      kana_ok: { messages: [{ sender: 'partner', time: '16:23', delay: 650, en: 'Yes, Riku saw Toma near the music room!', ja: 'はい、Rikuが音楽室付近でTomaを見ています！' }], choices: [] },
      riku_start: {
        messages: [{ sender: 'partner', time: '16:24', delay: 650, en: 'I saw Toma walking out of the music room holding scissors at 16:05!', ja: '16:05にTomaがハサミを持って音楽室から出てくるのを見たよ！' }],
        choices: [
          { labelEn: 'Did Toma say anything to you?', labelJa: 'Tomaは何か言っていましたか？', nextNodeId: 'riku_ok' },
          { labelEn: 'Did you cut 3 strings with drumsticks?', labelJa: 'ドラムスティックで3本切りましたか？', nextNodeId: 'riku_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Why did Toma have scissors?', labelJa: 'なぜTomaはハサミを持っていたのですか？', nextNodeId: 'riku_ok' }
        ]
      },
      riku_wrong: {
        messages: [{ sender: 'partner', time: '16:25', delay: 650, en: 'Impossible! Talk to Toma!', ja: '無理だよ！Tomaと話してみてくれ！' }],
        choices: [{ labelEn: 'Talking to Toma now.', labelJa: 'Tomaと話します。', nextNodeId: 'riku_ok' }]
      },
      riku_ok: { messages: [{ sender: 'partner', time: '16:25', delay: 650, en: 'He hid the scissors in his bag fast!', ja: 'すぐバッグにハサミを隠していたよ！' }], advanceChapter: 2, choices: [] },
      toma_start: {
        messages: [{ sender: 'partner', time: '16:26', delay: 700, en: 'I didn’t cut the guitar! I haven’t even been inside the music room today!', ja: '俺はギターを切ってない！今日音楽室に入ってすらいないぞ！' }],
        choices: [
          { labelEn: 'Riku saw you leaving the music room with scissors!', labelJa: 'Rikuがハサミを持って音楽室から出るあなたを見ています！', nextNodeId: 'toma_slip' },
          { labelEn: 'Did you cut all 3 strings?', labelJa: '3本全部切りましたか？', nextNodeId: 'toma_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, sorry for bothering you.', labelJa: '分かりました、失礼しました。', nextNodeId: 'toma_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      toma_wrong: {
        messages: [{ sender: 'partner', time: '16:27', delay: 650, en: 'Hey, watch it! Ask a real question!', ja: 'おい、気をつけろよ！まともな質問をしろ！' }],
        choices: [{ labelEn: 'Riku saw you leaving the music room with scissors!', labelJa: 'Rikuがハサミを持って音楽室から出るあなたを見ています！', nextNodeId: 'toma_slip' }]
      },
      toma_slip: {
        messages: [{ sender: 'partner', time: '16:27', delay: 850, en: 'So what?! It was ONLY THREE STRINGS! That’s not a big deal!! ...Wait—oops!', ja: 'だから何だよ！？「たった3本」しか切ってないんだぞ！大したことないだろ！！……あっ！' }],
        giveEvidence: 'ev_c47_three_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #48 ====================
  {
    id: 'case48',
    code: 'CASE #48',
    levelTag: 'junior',
    title: 'The Glued Poster Secret',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '文化祭のポスターに書かれた秘密の番号が盗まれた！「貼られたポスターの裏側を見た」と言う容疑者だが、ポスターは壁に糊でべったり貼られていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking glued poster...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking festival staff...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Exposing back-of-poster lie...', transUsed: 0 }
      ]
    },
    hints: [
      'ポスターは壁に「強い糊（strong glue）」で完全に貼り付けられており、剥がすことができません！',
      'つまり「ポスターの裏側（back of the poster）に書かれていたメモ」は、貼られる前（印刷した時）か、破って剥がした犯人しか見られません！',
      '「壁に貼ってあるポスターの端をめくって裏を見ただけ」と嘘をついている人物を見つけましょう！'
    ],
    suspects: [
      { id: 'yuna', name: 'Yuna (Art Committee)' },
      { id: 'ken', name: 'Ken (Stage Team)' },
      { id: 'mao', name: 'Mao (3rd Year)' }
    ],
    solution: {
      culpritId: 'mao',
      evidenceId: 'ev_c48_glue_lie',
      truthJa: '真犯人は Mao。壁に糊で全面貼り付けられたポスターを「めくって裏を見た」と物理的に不可能な嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Mao（3年生）\n【決定的証拠】Glued Poster Lie（糊付けポスターの嘘）\n\n【事件の詳しい解説】\n・壁のポスターは全面に強い糊が塗られて貼り付けられており、裏を見ることは不可能です。\n・Maoは「ポスターの端をめくって裏のパスワードを見ただけ」と主張しましたが、全面糊付けなのでめくることはできず、盗んだ別の予備ポスターの裏を見たことがバレました！'
    },
    evidences: {
      ev_c48_glue: { id: 'ev_c48_glue', title: 'Fully Glued Poster (全面糊付けポスター)', desc: 'The poster is 100% glued flat to the brick wall—nobody can lift the corner to see the back!', descJa: 'ポスターは壁に100%糊で貼り付けられており、角をめくって裏を見ることは不可能！', source: 'Officer Bob' },
      ev_c48_glue_lie: { id: 'ev_c48_glue_lie', title: 'Lifted Corner Lie (裏側を見た嘘)', desc: 'Mao claimed she lifted the corner of the glued poster to read the back—impossible!', descJa: 'Maoは「糊付けされたポスターの端をめくって裏を見た」と不可能な嘘をついた！', source: 'Mao' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yuna', name: 'Yuna', role: 'Art Committee', avatar: '🎨', unlocked: true, startNodeId: 'yuna_start' },
      { id: 'ken', name: 'Ken', role: 'Stage Team', avatar: '🎭', unlocked: true, startNodeId: 'ken_start' },
      { id: 'mao', name: 'Mao', role: '3rd Year', avatar: '📌', unlocked: true, startNodeId: 'mao_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '15:10', delay: 600, en: 'Someone stole the secret prize box using a password written on the BACK of a spare festival poster!', ja: '文化祭の予備ポスターの「裏側」に書かれたパスワードを使って、景品ボックスが盗まれた！' },
          { sender: 'partner', time: '15:10', delay: 750, en: 'Clue: The wall poster is 100% glued flat to the brick wall. You CANNOT lift its corners!', ja: '手がかり：廊下の壁のポスターは全面が強力な糊でべったり貼られており、端をめくることは不可能だ！' }
        ],
        giveEvidence: 'ev_c48_glue',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So anyone who saw the back must have stolen the spare poster!', labelJa: 'つまり裏を見た人は予備ポスターを盗んだ犯人ですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s peel the poster off the wall!', labelJa: '壁からポスターを剥がしましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the wall is see-through.', labelJa: '壁が透けているのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '15:11', delay: 650, en: 'It’s a brick wall! Question Yuna, Ken, and Mao!', ja: 'レンガの壁だぞ！Yuna、Ken、Maoに聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '15:11', delay: 600, en: 'Watch who claims to have looked behind the wall poster!', ja: '壁のポスターの裏を見たと嘘をつく人物を探せ！' }], choices: [] },
      yuna_start: {
        messages: [{ sender: 'partner', time: '15:12', delay: 650, en: 'I glued that poster onto the wall myself—using glue on every single inch!', ja: '私が自分の手で全面に糊を塗ってあのポスターを壁に貼ったんです！' }],
        choices: [
          { labelEn: 'Did you see anyone near the spare poster box?', labelJa: '予備ポスターの箱の近くで誰か見ましたか？', nextNodeId: 'yuna_ok' },
          { labelEn: 'Did you steal the prize box?', labelJa: '景品ボックスを盗みましたか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is the glue?', labelJa: '糊は何色ですか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuna_wrong: {
        messages: [{ sender: 'partner', time: '15:13', delay: 650, en: 'No! Ask about the spare poster box!', ja: '違います！予備ポスターの箱について聞いてください！' }],
        choices: [{ labelEn: 'Who was near the spare box?', labelJa: '誰が予備の箱の近くにいましたか？', nextNodeId: 'yuna_ok' }]
      },
      yuna_ok: { messages: [{ sender: 'partner', time: '15:13', delay: 650, en: 'Mao was looking around the spare poster room earlier!', ja: 'さっきMaoが予備ポスターの部屋の周りをうろうろしていました！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '15:14', delay: 650, en: 'I was building the stage. Mao suddenly knew the secret password!', ja: 'ステージを組んでいたよ。Maoが急に秘密のパスワードを知っていたんだ！' }],
        choices: [
          { labelEn: 'Where did Mao say she saw the password?', labelJa: 'Maoはどこでパスワードを見たと言っていましたか？', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you write the password?', labelJa: 'あなたがパスワードを書きましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the stage ready?', labelJa: 'ステージは完成しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '15:15', delay: 650, en: 'No! Ask Mao directly!', ja: '違うよ！Maoに直接聞いてみて！' }],
        choices: [{ labelEn: 'Asking Mao now.', labelJa: 'Maoに聞きます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '15:15', delay: 650, en: 'She said she peeked behind the wall poster!', ja: '壁のポスターの裏を覗いただけだって言ってたよ！' }], advanceChapter: 2, choices: [] },
      mao_start: {
        messages: [{ sender: 'partner', time: '15:16', delay: 700, en: 'I didn’t steal the spare poster! I just gently lifted the corner of the hallway wall poster and read the password on the back!', ja: '予備ポスターなんて盗んでないわ！廊下の壁のポスターの角をそっとめくって、裏のパスワードを読んだだけよ！' }],
        choices: [
          { labelEn: '[Present Evidence] That poster is 100% glued flat to the brick wall! You CANNOT lift the corner!', labelJa: '【証拠突きつけ】あのポスターは全面が壁に糊付けされていて角をめくることは不可能です！', requiresEvidence: 'ev_c48_glue', nextNodeId: 'mao_cornered' },
          { labelEn: 'What was the password?', labelJa: 'パスワードは何番でしたか？', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Good eyesight!', labelJa: '目が良いですね！', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      mao_wrong: {
        messages: [{ sender: 'partner', time: '15:17', delay: 650, en: 'Thanks! Totally innocent!', ja: 'ありがとう！完全に無実よ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The wall poster is 100% glued! You couldn’t lift it!', labelJa: '【証拠突きつけ】待て！壁のポスターは全面糊付けだ！めくれるはずがない！', requiresEvidence: 'ev_c48_glue', nextNodeId: 'mao_cornered' }
        ]
      },
      mao_cornered: {
        messages: [{ sender: 'partner', time: '15:18', delay: 850, en: 'G-Glued all the way?! I didn’t check the wall poster... I stole the spare one...!', ja: 'ぜ、全面糊付け！？壁のポスターを確認してなかった…予備のを盗んだのよ…！' }],
        giveEvidence: 'ev_c48_glue_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #49 ====================
  {
    id: 'case49',
    code: 'CASE #49',
    levelTag: 'junior',
    title: 'The Birthday Cake Mystery',
    difficulty: '🌱 中学英語 (基礎)',
    summary: 'サプライズ用の誕生日ケーキが誰かに食べられた！箱を開けていないと言いながら「秘密のフルーツ（メロン）」を口走った犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking cake box clues...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking party planners...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Catching melon topping slip...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob の情報：ケーキの上のフルーツ（メロンが乗っていたこと）は犯人しか知らない秘密です！',
      'Yui と Haru に16:00頃の教室付近の様子を聞いてみましょう。',
      'Takeru は「箱を開けてもいない」と言いつつ、「メロン（melon）なんか食べてないぞ！」と秘密のフルーツを口走ってしまいます！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Party Planner)' },
      { id: 'haru', name: 'Haru (Decorator)' },
      { id: 'takeru', name: 'Takeru (Classmate)' }
    ],
    solution: {
      culpritId: 'takeru',
      evidenceId: 'ev_c49_melon_slip',
      truthJa: '真犯人は Takeru。誰も教えていないはずの秘密のトッピング「メロン（melon）」をうっかり口にした。',
      detailedSolutionJa:
        '【真犯人】Takeru（クラスメイト）\n【決定的証拠】Melon Topping Slip（メロンの失言）\n\n【事件の詳しい解説】\n・箱の中身が「メロンケーキ（melon cake）」であることは犯人しか知りませんでした（普通はイチゴケーキを想像します）。\n・Takeruは「ケーキの箱を開けてすらいない」と言ったのに、「メロンなんか食べてないぞ！」と中身を口走ってしまい、犯行が確定しました！'
    },
    evidences: {
      ev_c49_secret: { id: 'ev_c49_secret', title: 'Secret Cake Fruit (秘密のフルーツ)', desc: 'Only the culprit knows what special fruit was on top of the cake (melon). Keep it secret!', descJa: 'ケーキの上の特別なフルーツ（メロン）は犯人しか知らない秘密！', source: 'Officer Bob' },
      ev_c49_melon_slip: { id: 'ev_c49_melon_slip', title: 'Melon Cake Slip (メロンの失言)', desc: 'Takeru shouted "I didn’t eat the melon!" even though nobody told him the cake had melon!', descJa: '誰も教えていないのにTakeruが「メロンは食べてない！」と口走った！', source: 'Takeru' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Party Planner', avatar: '🎈', unlocked: true, startNodeId: 'yui_start' },
      { id: 'haru', name: 'Haru', role: 'Decorator', avatar: '🎀', unlocked: true, startNodeId: 'haru_start' },
      { id: 'takeru', name: 'Takeru', role: 'Classmate', avatar: '🍈', unlocked: true, startNodeId: 'takeru_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Someone ate half of the surprise birthday cake inside the closed box!', ja: '閉まった箱の中のサプライズ誕生日ケーキが誰かに半分食べられた！' },
          { sender: 'partner', time: '16:10', delay: 750, en: 'Secret: The cake had MELON on top, not strawberries. Do NOT say "melon" to anyone!', ja: '秘密：ケーキの上にはイチゴではなく「メロン（MELON）」が乗っていた。誰にも言うなよ！' }
        ],
        giveEvidence: 'ev_c49_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Keep "melon" secret! Let’s question Yui, Haru, and Takeru.', labelJa: '「メロン」は秘密ですね！Yui、Haru、Takeruに聞きます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Should I ask if they like melon?', labelJa: 'メロンが好きか聞きましょうか？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the cake ate itself.', labelJa: 'ケーキが自分で食べたのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'Do NOT mention melon! Question the three suspects.', ja: 'メロンの話をするな！3人に聞いてくれ。' }],
        choices: [{ labelEn: 'Got it, keeping it secret.', labelJa: '了解、秘密にします。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'See who slips up about the fruit!', ja: 'フルーツの名前をうっかり言う人物を探せ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'I was blowing up balloons in the gym! I haven’t even opened the cake box yet.', ja: '体育館で風船を膨らませていたわ！まだケーキの箱を開けてすらいないよ。' }],
        choices: [
          { labelEn: 'Who was alone in the classroom with the cake box?', labelJa: 'ケーキの箱がある教室に一人でいたのは誰ですか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you eat the melon?', labelJa: 'メロンを食べましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'How many balloons did you blow up?', labelJa: '風船を何個膨らませましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Melon? What are you talking about?', ja: 'メロン？何の話ですか？' }],
        choices: [{ labelEn: 'Who was near the cake box?', labelJa: '誰がケーキの箱の近くにいましたか？', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Haru saw Takeru coming out of that classroom!', ja: 'HaruがTakeruの出てくるのを見ています！' }], choices: [] },
      haru_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I saw Takeru wiping his mouth outside the classroom at 16:00!', ja: '16:00にTakeruが教室の外で口を拭いているのを見ました！' }],
        choices: [
          { labelEn: 'Did Takeru say anything about the cake?', labelJa: 'Takeruはケーキについて何か言っていましたか？', nextNodeId: 'haru_ok' },
          { labelEn: 'Did you decorate the melon?', labelJa: 'メロンを飾り付けましたか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Are you hungry?', labelJa: 'お腹が空いていますか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      haru_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'No! Talk to Takeru right now!', ja: '違います！今すぐTakeruと話してみてください！' }],
        choices: [{ labelEn: 'Talking to Takeru now.', labelJa: 'Takeruと話します。', nextNodeId: 'haru_ok' }]
      },
      haru_ok: { messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'He ran away fast when he saw me!', ja: '私を見たら急いで逃げていきました！' }], advanceChapter: 2, choices: [] },
      takeru_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'I didn’t eat any birthday cake! I never even opened that box!', ja: '俺は誕生日ケーキなんか食べてない！あの箱を開けてすらいないぞ！' }],
        choices: [
          { labelEn: 'Haru saw you wiping your mouth outside the classroom at 16:00!', labelJa: '16:00に教室の外で口を拭いているのをHaruに見られています！', nextNodeId: 'takeru_slip' },
          { labelEn: 'Did you eat the melon on top?', labelJa: '上のメロンを食べましたか？', nextNodeId: 'takeru_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, sorry!', labelJa: '分かりました、すみません！', nextNodeId: 'takeru_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      takeru_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Hey, don’t accuse me without proof!', ja: 'おい、証拠もなく疑うなよ！' }],
        choices: [{ labelEn: 'Haru saw you wiping your mouth outside the classroom!', labelJa: '教室の外で口を拭いているのを見られていますよ！', nextNodeId: 'takeru_slip' }]
      },
      takeru_slip: {
        messages: [{ sender: 'partner', time: '16:17', delay: 850, en: 'That was just juice! I definitely didn’t eat the MELON off the cake!! ...Wait—oops!', ja: 'あれはただのジュースだ！ケーキの「メロン」なんか絶対に食べてないぞ！！……あっ！' }],
        giveEvidence: 'ev_c49_melon_slip',
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

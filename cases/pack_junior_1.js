// =========================================================
// PACK: Junior Pack 1 (CASE #10 - CASE #19)
// 中学英語レベル 10事件パック
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #10 ====================
  {
    id: 'case10',
    code: 'CASE #10',
    levelTag: 'junior',
    title: 'The Broken Piano Key',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '音楽室のグランドピアノの鍵盤が壊され、楽譜が破られた！「11ページと12ページの間」に隠したという嘘を見抜け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 170,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking music room clues...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking Miku & Ren...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Spotting page number lie...', transUsed: 0 }
      ]
    },
    hints: [
      '本のページ番号を思い出してください！11ページと12ページは「同じ1枚の紙の表と裏」です。',
      'Miku と Ren のアリバイを聞くと、音楽室には入っていないことが分かります。',
      'Kenta は「11ページと12ページの間に鍵を挟んだ」と言いますが、表と裏のページの間に物を挟むことはできません！'
    ],
    suspects: [
      { id: 'miku', name: 'Miku (Choir Leader)' },
      { id: 'ren', name: 'Ren (Flute Player)' },
      { id: 'kenta', name: 'Kenta (Stage Crew)' }
    ],
    solution: {
      culpritId: 'kenta',
      evidenceId: 'ev_c10_page',
      truthJa: '真犯人は Kenta。「11ページと12ページの間に挟んだ」という物理的に不可能な嘘で自滅した。',
      detailedSolutionJa:
        '【真犯人】Kenta（舞台係）\n【決定的証拠】Kenta’s Page Lie（ページ番号の嘘）\n\n【事件タイムライン】\n・15:40：Mikuは職員室で先生と合唱の打ち合わせ。\n・15:45：Renは中庭でフルートの練習中。\n・15:50：音楽室のピアノの鍵盤が壊され、楽譜の11〜12ページが破られる。\n\n【英語の推理ポイント】\n本を開いた時、奇数ページ（11）と次の偶数ページ（12）は「1枚の紙の表と裏」です。Kentaの "between page 11 and page 12"（11ページと12ページの間）は物理的に不可能なので、作り話の嘘がバレました！'
    },
    evidences: {
      ev_c10_piano: { id: 'ev_c10_piano', title: 'Music Book Clue (楽譜の記録)', desc: 'Someone broke the piano key at 15:50 and tore pages 11–12 of the music book.', descJa: '15:50にピアノの鍵盤が壊され、楽譜の11〜12ページが破られた。', source: 'Officer Bob' },
      ev_c10_miku: { id: 'ev_c10_miku', title: 'Miku’s Meeting (職員室の記録)', desc: 'Miku was talking with Ms. White in the teachers’ room from 15:30 to 16:00.', descJa: 'Mikuは15:30〜16:00まで職員室にいた。', source: 'Miku' },
      ev_c10_page: { id: 'ev_c10_page', title: 'Kenta’s Page Lie (ページ番号の嘘)', desc: 'Kenta said he hid the key "between page 11 and page 12"—impossible because they are front and back of the same sheet!', descJa: 'Kentaは「11と12ページの間に隠した」と言ったが、表と裏なので不可能！', source: 'Kenta' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'miku', name: 'Miku', role: 'Choir Leader', avatar: '🎼', unlocked: true, startNodeId: 'miku_start' },
      { id: 'ren', name: 'Ren', role: 'Flute Player', avatar: '🎵', unlocked: true, startNodeId: 'ren_start' },
      { id: 'kenta', name: 'Kenta', role: 'Stage Crew', avatar: '🧰', unlocked: true, startNodeId: 'kenta_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Someone broke the grand piano in the music room at 15:50!', ja: '15:50に音楽室のグランドピアノが壊された！' },
          { sender: 'partner', time: '16:10', delay: 750, en: 'Pages 11 and 12 of the music book were torn out. Ask Miku, Ren, and Kenta!', ja: '楽譜の11ページと12ページが破られている。Miku、Ren、Kentaに話を聞いてくれ！' }
        ],
        giveEvidence: 'ev_c10_piano',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! I will check their alibis.', labelJa: '了解！3人のアリバイを調べます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe the piano broke from loud singing.', labelJa: '大きな歌声でピアノが壊れたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s throw away the music book.', labelJa: '楽譜を捨ててしまいましょう。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'Don’t be silly! Question the three students now.', ja: 'ふざけないで！3人に聞き込みをしてくれ。' }],
        choices: [{ labelEn: 'Okay, starting interviews.', labelJa: '分かりました、聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'Listen carefully for any impossible story!', ja: 'ありえない作り話をしていないか注意して聞いてくれ！' }], choices: [] },
      miku_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'That piano is our treasure! I wasn’t even in the music room at 15:50.', ja: 'あのピアノは私たちの宝物よ！15:50には音楽室にいなかったわ。' }],
        choices: [
          { labelEn: 'Where were you at 15:50?', labelJa: '15:50はどこにいましたか？', nextNodeId: 'miku_alibi' },
          { labelEn: 'Did you kick the piano keys?', labelJa: 'ピアノの鍵盤を蹴りましたか？', nextNodeId: 'miku_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you tear page 10?', labelJa: 'なぜ10ページを破ったのですか？', nextNodeId: 'miku_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      miku_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Never! Ask Ms. White where I was!', ja: '絶対に違う！White先生に私の居場所を聞いて！' }],
        choices: [{ labelEn: 'Where were you at 15:50?', labelJa: '15:50はどこにいましたか？', nextNodeId: 'miku_alibi' }]
      },
      miku_alibi: {
        messages: [{ sender: 'partner', time: '16:13', delay: 750, en: 'I was in the teachers’ room with Ms. White from 15:30 to 16:00!', ja: '15:30から16:00まで職員室でWhite先生と話していたわ！' }],
        giveEvidence: 'ev_c10_miku',
        advanceChapter: 2,
        choices: []
      },
      ren_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I was practicing my flute outside in the courtyard from 15:30 to 16:00.', ja: '15:30から16:00までずっと中庭でフルートを吹いていたよ。' }],
        choices: [
          { labelEn: 'Did you see anyone near the music room?', labelJa: '音楽室の近くで誰か見ましたか？', nextNodeId: 'ren_saw' },
          { labelEn: 'Did you hit the piano with your flute?', labelJa: 'フルートでピアノを叩きましたか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can you play the piano?', labelJa: 'ピアノは弾けますか？', nextNodeId: 'ren_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ren_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'No! Ten students saw me in the courtyard. I saw Kenta near the music room!', ja: '違うよ！10人の生徒が中庭で僕を見ている。僕は音楽室付近でKentaを見たんだ！' }],
        choices: [{ labelEn: 'Tell me what Kenta was doing.', labelJa: 'Kentaが何をしていたか教えてください。', nextNodeId: 'ren_saw' }]
      },
      ren_saw: {
        messages: [{ sender: 'partner', time: '16:15', delay: 750, en: 'I saw Kenta walking out of the music room at 15:52 looking super nervous!', ja: '15:52にKentaがすごく焦った顔で音楽室から出てくるのを見たよ！' }],
        choices: []
      },
      kenta_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'I only went to the music room to leave a spare key for the choir! I didn’t break the piano!', ja: '合唱部のために合鍵を置きに音楽室へ行っただけだ！ピアノは壊していない！' }],
        choices: [
          { labelEn: 'Where exactly did you put the spare key?', labelJa: 'その合鍵を正確にどこに置いたのですか？', nextNodeId: 'kenta_lie' },
          { labelEn: 'Did you play the flute?', labelJa: 'フルートを吹きましたか？', nextNodeId: 'kenta_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you go to the courtyard?', labelJa: 'なぜ中庭に行ったのですか？', nextNodeId: 'kenta_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kenta_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'What? I just left the key in the music book and left!', ja: 'は？楽譜に鍵を挟んですぐ出ただけだぞ！' }],
        choices: [{ labelEn: 'Which pages did you put the key between?', labelJa: '何ページと何ページの間に挟んだのですか？', nextNodeId: 'kenta_lie' }]
      },
      kenta_lie: {
        messages: [
          { sender: 'partner', time: '16:17', delay: 850, en: 'I put the flat key right between page 11 and page 12 of the music book! Wait... why are you smiling?', ja: '楽譜の11ページと12ページの間に挟んだよ！……待て、なんで笑ってるんだ？' },
          { sender: 'partner', time: '16:18', delay: 750, en: 'Oh no... page 11 and page 12 are on the same sheet of paper...!', ja: 'しまった…11ページと12ページは同じ紙の表と裏だ……！' }
        ],
        giveEvidence: 'ev_c10_page',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #11 ====================
  {
    id: 'case11',
    code: 'CASE #11',
    levelTag: 'junior',
    title: 'The Green Paint Mystery',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '美術室の高価な絵の具が盗まれ、床に「緑色の靴跡」が残った！青と黄色の絵の具が消えていた理由と犯人のバッグの中身とは？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 175,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking paint colors...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Questioning art students...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Checking Shun’s paint tubes...', transUsed: 0 }
      ]
    },
    hints: [
      '緑色（green）を作るには「青（blue）」と「黄色（yellow）」の絵の具が必要です！',
      '床に緑の靴跡がありましたが、美術室から消えたのは「青と黄色」の絵の具でした。',
      'Haru と Mio ではなく、バッグの中に「青と黄色の絵の具」を持っていた人物を探しましょう！'
    ],
    suspects: [
      { id: 'haru', name: 'Haru (Art Club)' },
      { id: 'mio', name: 'Mio (Poster Team)' },
      { id: 'shun', name: 'Shun (3rd Year)' }
    ],
    solution: {
      culpritId: 'shun',
      evidenceId: 'ev_c11_tubes',
      truthJa: '真犯人は Shun。緑を作るための「青と黄色」の絵の具を盗み、自分のバッグに隠していた。',
      detailedSolutionJa:
        '【真犯人】Shun（3年生）\n【決定的証拠】Blue & Yellow Paint Tubes（青と黄色の絵の具）\n\n【事件タイムライン】\n・16:00：美術室から高価な絵の具セット（青・黄色）が盗まれ、こぼれた絵の具が混ざって床に「緑の靴跡」が残る。\n・Haru（シロ）：赤と白だけを使って花を描いており、職員室で目撃されている。\n・Mio（シロ）：15:50に帰宅済み。\n・Shun（クロ）：「俺が持っているのは青と黄色だけだから緑の靴跡とは関係ない！」と言い訳したが、青＋黄色＝緑になるため自白同然の決定打となった！'
    },
    evidences: {
      ev_c11_green: { id: 'ev_c11_green', title: 'Green Footprints (緑の靴跡)', desc: 'Green paint footprints were found on the art room floor. Blue and yellow tubes were stolen!', descJa: '美術室の床に緑色の靴跡。棚からは青と黄色の絵の具が盗まれていた！', source: 'Officer Bob' },
      ev_c11_haru: { id: 'ev_c11_haru', title: 'Haru’s Red Paint (Haruの証言)', desc: 'Haru only uses red and white paint and saw Shun running with a wet bag.', descJa: 'Haruは赤と白しか使っておらず、Shunが濡れたバッグを持って走るのを見た。', source: 'Haru' },
      ev_c11_tubes: { id: 'ev_c11_tubes', title: 'Blue & Yellow Tubes (青と黄の絵の具)', desc: 'Shun had stolen blue and yellow paint tubes in his bag—which mix to make green!', descJa: 'Shunのバッグに青と黄色の絵の具が入っていた（混ぜると緑になる！）。', source: 'Shun' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'haru', name: 'Haru', role: 'Art Club', avatar: '🎨', unlocked: true, startNodeId: 'haru_start' },
      { id: 'mio', name: 'Mio', role: 'Poster Team', avatar: '🖌️', unlocked: true, startNodeId: 'mio_start' },
      { id: 'shun', name: 'Shun', role: '3rd Year', avatar: '🎒', unlocked: true, startNodeId: 'shun_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:20', delay: 600, en: 'Expensive paint tubes (blue and yellow) were stolen from the art room at 16:00!', ja: '16:00に美術室から高価な絵の具（青と黄色）が盗まれた！' },
          { sender: 'partner', time: '16:20', delay: 750, en: 'Strange clue: The thief stepped in spilled paint and left GREEN footprints on the floor!', ja: '奇妙な手がかり：犯人はこぼれた絵の具を踏み、床に「緑色の靴跡」を残している！' }
        ],
        giveEvidence: 'ev_c11_green',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Blue + Yellow makes Green! I will check everyone’s bags.', labelJa: '青＋黄色＝緑ですね！全員のバッグを調べます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe a green frog walked inside.', labelJa: '緑色のカエルが歩いたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Red + White makes Green, right?', labelJa: '赤＋白＝緑ですよね？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:21', delay: 650, en: 'No! Blue and yellow mix to make green! Question Haru, Mio, and Shun.', ja: '違う！青と黄色を混ぜると緑になるんだ！Haru、Mio、Shunに聞いてくれ。' }],
        choices: [{ labelEn: 'Got it, starting now.', labelJa: '了解、始めます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:21', delay: 600, en: 'Find out who has blue and yellow paint!', ja: '青と黄色の絵の具を持っている人物を探してくれ！' }], choices: [] },
      haru_start: {
        messages: [{ sender: 'partner', time: '16:22', delay: 650, en: 'I’m painting red and white flowers. I didn’t touch the blue or yellow paint!', ja: '僕は赤と白で花を描いてるよ。青や黄色の絵の具は触ってない！' }],
        choices: [
          { labelEn: 'Did you see anyone leaving the art room at 16:00?', labelJa: '16:00に美術室から出る人を見ましたか？', nextNodeId: 'haru_saw' },
          { labelEn: 'Do you have green shoes?', labelJa: '緑色の靴を持っていますか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you paint the floor?', labelJa: 'なぜ床に絵の具を塗ったのですか？', nextNodeId: 'haru_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      haru_wrong: {
        messages: [{ sender: 'partner', time: '16:23', delay: 650, en: 'Check my shoes—zero green paint! Ask me who I saw!', ja: '靴を見てよ、緑なんてついてない！誰を見たか聞いてよ！' }],
        choices: [{ labelEn: 'Who did you see at 16:00?', labelJa: '16:00に誰を見ましたか？', nextNodeId: 'haru_saw' }]
      },
      haru_saw: {
        messages: [{ sender: 'partner', time: '16:23', delay: 750, en: 'I saw Shun running out of the art room at 16:01 holding his school bag!', ja: '16:01にShunがスクールバッグを抱えて美術室から走り去るのを見たよ！' }],
        giveEvidence: 'ev_c11_haru',
        advanceChapter: 2,
        choices: []
      },
      mio_start: {
        messages: [{ sender: 'partner', time: '16:24', delay: 650, en: 'I went home at 15:50 with my friends. Check the front gate camera!', ja: '私は15:50に友達と一緒に帰ったわ。正門のカメラを見て！' }],
        choices: [
          { labelEn: 'What color paint did Shun ask for earlier?', labelJa: 'Shunはさっき何色の絵の具を欲しがっていましたか？', nextNodeId: 'mio_info' },
          { labelEn: 'Did you steal the red paint?', labelJa: '赤い絵の具を盗みましたか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you in the choir club?', labelJa: '合唱部ですか？', nextNodeId: 'mio_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mio_wrong: {
        messages: [{ sender: 'partner', time: '16:25', delay: 650, en: 'What? No! Ask me about Shun!', ja: 'えっ？違うわ！Shunについて聞いて！' }],
        choices: [{ labelEn: 'What did Shun want earlier?', labelJa: 'Shunはさっき何を欲しがっていましたか？', nextNodeId: 'mio_info' }]
      },
      mio_info: {
        messages: [{ sender: 'partner', time: '16:25', delay: 700, en: 'Shun said he needed blue and yellow paint for a huge sign!', ja: 'Shunは大きな看板用に青と黄色の絵の具が必要だって言ってたわ！' }],
        choices: []
      },
      shun_start: {
        messages: [{ sender: 'partner', time: '16:26', delay: 700, en: 'Hey, I have nothing to do with those GREEN footprints! Look in my bag—I only have BLUE and YELLOW paint!', ja: 'おい、俺はあの「緑の靴跡」とは無関係だぞ！バッグを見ろよ、俺が持ってるのは「青と黄色」だけだ！' }],
        choices: [
          { labelEn: '[Present Logic] Blue and yellow mix to make GREEN! And Haru saw you running out!', labelJa: '【論理突きつけ】青と黄色を混ぜると緑になります！しかもHaruに目撃されています！', requiresEvidence: 'ev_c11_haru', nextNodeId: 'shun_cornered' },
          { labelEn: 'Oh, sorry! Blue and yellow cannot make green.', labelJa: 'あ、すみません！青と黄色では緑になりませんね。', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where is your red paint?', labelJa: '赤い絵の具はどこですか？', nextNodeId: 'shun_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      shun_wrong: {
        messages: [{ sender: 'partner', time: '16:27', delay: 650, en: 'Exactly! So leave me alone!', ja: 'だろ！だから放っておいてくれ！' }],
        choices: [
          { labelEn: '[Present Logic] Wait! Blue and yellow DO make green! You stole them!', labelJa: '【論理突きつけ】待て！青と黄色を混ぜれば緑になる！お前が盗んだんだ！', requiresEvidence: 'ev_c11_haru', nextNodeId: 'shun_cornered' }
        ]
      },
      shun_cornered: {
        messages: [{ sender: 'partner', time: '16:28', delay: 850, en: 'Uh-oh...! Wait, blue plus yellow makes green?! I dropped them on the floor and stepped on them...!', ja: 'うわっ…！待て、青と黄色を混ぜると緑になるのか！？床に落として踏んでしまったんだ…！' }],
        giveEvidence: 'ev_c11_tubes',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #12 ====================
  {
    id: 'case12',
    code: 'CASE #12',
    levelTag: 'junior',
    title: 'Lunchbox Thief in Class 2-B',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '2年B組の教室からお弁当とテスト用紙が消えた！犯人しか知らない「お弁当の具材」をうっかり言ったクラスメイトは誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking lunchbox secret...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking classmates...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Catching Yuta’s food slip...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob は「お弁当の中身（特に特別なサンドイッチの具）」を秘密にしています。',
      'Aoi と Kaito のアリバイを確認しましょう。',
      'Yuta は「教室に入っていない」と言いつつ、「タマゴサンド（egg sandwich）なんか食べてない！」と失言します！'
    ],
    suspects: [
      { id: 'aoi', name: 'Aoi (Class 2-B)' },
      { id: 'kaito', name: 'Kaito (Class 2-B)' },
      { id: 'yuta', name: 'Yuta (Class 2-B)' }
    ],
    solution: {
      culpritId: 'yuta',
      evidenceId: 'ev_c12_egg',
      truthJa: '真犯人は Yuta。誰も知らないはずの「タマゴサンド」を口にしたため犯行がバレた。',
      detailedSolutionJa:
        '【真犯人】Yuta（2年B組）\n【決定的証拠】Yuta’s Egg Sandwich Slip（タマゴサンドの失言）\n\n【事件の詳しい解説】\n・昼休み前の休憩時間、2年B組のYukiの机からお弁当と英語テストが盗まれました。\n・警察（Officer Bob）はお弁当の中身が「egg sandwich（タマゴサンド）」であることを伏せて捜査。\n・Aoi は図書室、Kaito は先生の手伝いでアリバイ成立。\n・Yuta は問い詰められると「俺はタマゴサンド（egg sandwich）なんか食べてないぞ！」と中身を言い当ててしまい、盗み食いが確定しました！'
    },
    evidences: {
      ev_c12_secret: { id: 'ev_c12_secret', title: 'Secret Lunch Menu (秘密の中身)', desc: 'Only the thief knows what food was inside the stolen lunchbox!', descJa: '盗まれたお弁当の中身は犯人しか知らない！', source: 'Officer Bob' },
      ev_c12_kaito: { id: 'ev_c12_kaito', title: 'Kaito’s Note (Kaitoの目撃)', desc: 'Kaito saw Yuta hiding behind the lockers at 12:15.', descJa: 'Kaitoは12:15にYutaがロッカーの裏に隠れているのを見た。', source: 'Kaito' },
      ev_c12_egg: { id: 'ev_c12_egg', title: 'Egg Sandwich Slip (タマゴサンド失言)', desc: 'Yuta shouted "I didn’t eat the egg sandwich!" even though nobody told him what was inside!', descJa: '誰も中身を教えていないのに、Yutaが「タマゴサンドは食べてない！」と口走った！', source: 'Yuta' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'aoi', name: 'Aoi', role: 'Class 2-B', avatar: '🎀', unlocked: true, startNodeId: 'aoi_start' },
      { id: 'kaito', name: 'Kaito', role: 'Class 2-B', avatar: '👓', unlocked: true, startNodeId: 'kaito_start' },
      { id: 'yuta', name: 'Yuta', role: 'Class 2-B', avatar: '🥪', unlocked: true, startNodeId: 'yuta_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '12:30', delay: 600, en: 'Someone stole a student’s lunchbox and test paper from Class 2-B at 12:15!', ja: '12:15に2年B組から生徒のお弁当とテスト用紙が盗まれた！' },
          { sender: 'partner', time: '12:30', delay: 750, en: 'Keep the lunch menu secret! Only the thief knows what was inside the box!', ja: 'お弁当の中身は秘密にしておけ！中身を知っているのは犯人だけだ！' }
        ],
        giveEvidence: 'ev_c12_secret',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Understood! I will question Aoi, Kaito, and Yuta.', labelJa: '了解！Aoi、Kaito、Yutaに聞きます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Should I tell everyone what food was in the lunchbox?', labelJa: 'みんなにお弁当の中身を伝えてもいいですか？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe a bird ate the lunchbox.', labelJa: '鳥がお弁当を食べたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '12:31', delay: 650, en: 'Don’t mention the food! Let the culprit slip up!', ja: '食べ物の名前を言うな！犯人がうっかり口にするのを待つんだ！' }],
        choices: [{ labelEn: 'Got it, keeping it secret.', labelJa: '了解、秘密にします。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '12:31', delay: 600, en: 'Go talk to the three classmates!', ja: '3人のクラスメイトに話を聞いてきてくれ！' }], choices: [] },
      aoi_start: {
        messages: [{ sender: 'partner', time: '12:32', delay: 650, en: 'I was in the library from 12:10 to 12:25. The librarian saw me!', ja: '私は12:10から12:25まで図書室にいたわ。司書の先生も見ているよ！' }],
        choices: [
          { labelEn: 'Did you see anyone in the hallway at 12:15?', labelJa: '12:15に廊下で誰か見ましたか？', nextNodeId: 'aoi_ok' },
          { labelEn: 'Did you eat the missing lunch?', labelJa: 'なくなったお弁当を食べましたか？', nextNodeId: 'aoi_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you steal the test?', labelJa: 'なぜテストを盗んだのですか？', nextNodeId: 'aoi_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      aoi_wrong: {
        messages: [{ sender: 'partner', time: '12:33', delay: 650, en: 'No! I wasn’t even in Class 2-B!', ja: '違うわ！2年B組にいなかったのに！' }],
        choices: [{ labelEn: 'Did you see anyone near the classroom?', labelJa: '教室の近くで誰か見ましたか？', nextNodeId: 'aoi_ok' }]
      },
      aoi_ok: {
        messages: [{ sender: 'partner', time: '12:33', delay: 700, en: 'Ask Kaito—he was helping the teacher near Class 2-B.', ja: 'Kaitoに聞いてみて、2年B組の近くで先生を手伝っていたから。' }],
        choices: []
      },
      kaito_start: {
        messages: [{ sender: 'partner', time: '12:34', delay: 650, en: 'I was carrying notebooks for Mr. Sato near Class 2-B at 12:15.', ja: '12:15に2年B組の近くで佐藤先生のノートを運んでいたよ。' }],
        choices: [
          { labelEn: 'Who did you see near Class 2-B at 12:15?', labelJa: '12:15に2年B組の近くで誰を見ましたか？', nextNodeId: 'kaito_saw' },
          { labelEn: 'Did you hide the lunchbox?', labelJa: 'お弁当を隠しましたか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you hungry?', labelJa: 'お腹が空いていますか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '12:35', delay: 650, en: 'No! I saw Yuta acting super weird!', ja: '違うよ！Yutaがすごく怪しい動きをしているのを見たんだ！' }],
        choices: [{ labelEn: 'Tell me what Yuta was doing.', labelJa: 'Yutaが何をしていたか教えて。', nextNodeId: 'kaito_saw' }]
      },
      kaito_saw: {
        messages: [{ sender: 'partner', time: '12:35', delay: 750, en: 'I saw Yuta hiding behind the lockers near Class 2-B at 12:15!', ja: '12:15にYutaが2年B組近くのロッカーの裏に隠れているのを見たよ！' }],
        giveEvidence: 'ev_c12_kaito',
        advanceChapter: 2,
        choices: []
      },
      yuta_start: {
        messages: [{ sender: 'partner', time: '12:36', delay: 700, en: 'Why are you texting me? I stayed at the gym the whole break!', ja: 'なんで俺にメッセージしてくるんだよ？休み時間はずっと体育館にいたぞ！' }],
        choices: [
          { labelEn: '[Present Witness] Kaito saw you hiding behind the lockers at 12:15!', labelJa: '【証言突きつけ】12:15にロッカーの裏に隠れているのをKaitoに見られています！', requiresEvidence: 'ev_c12_kaito', nextNodeId: 'yuta_slip' },
          { labelEn: 'Did you play basketball?', labelJa: 'バスケをしていましたか？', nextNodeId: 'yuta_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry to bother you.', labelJa: 'すみません、お邪魔しました。', nextNodeId: 'yuta_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuta_wrong: {
        messages: [{ sender: 'partner', time: '12:37', delay: 650, en: 'Yeah, leave me alone!', ja: 'ああ、放っておいてくれ！' }],
        choices: [
          { labelEn: '[Present Witness] Wait! Kaito saw you behind the lockers at 12:15!', labelJa: '【証言突きつけ】待て！12:15にロッカーの裏にいたのを見られています！', requiresEvidence: 'ev_c12_kaito', nextNodeId: 'yuta_slip' }
        ]
      },
      yuta_slip: {
        messages: [{ sender: 'partner', time: '12:37', delay: 850, en: 'N-No! I didn’t steal the test, and I definitely didn’t eat that delicious egg sandwich!! ...Oops!', ja: 'ち、違う！テストは盗んでないし、あの美味しい「タマゴサンド」も絶対に食べてないぞ！！……あっ！' }],
        giveEvidence: 'ev_c12_egg',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #13 ====================
  {
    id: 'case13',
    code: 'CASE #13',
    levelTag: 'junior',
    title: 'The Poolside Whistle',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '水泳部の更衣室から時計が盗まれた！「ずっとプールで泳いでいた」と言い張る部員の髪と水着に注目せよ。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 170,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking pool locker clues...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking swimmers’ alibis...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Checking dry swimsuit clue...', transUsed: 0 }
      ]
    },
    hints: [
      'ずっとプールで泳いでいたなら、髪も水着も「濡れている（wet）」はずです！',
      'Nana と Tsubasa の練習状況を確認しましょう。',
      'Sho は「16:00から16:30までずっと泳いでいた」と言いますが、16:35に彼の髪と水着は「完全に乾いている（completely dry）」状態でした！'
    ],
    suspects: [
      { id: 'nana', name: 'Nana (Swim Captain)' },
      { id: 'tsubasa', name: 'Tsubasa (Timer)' },
      { id: 'sho', name: 'Sho (Swim Member)' }
    ],
    solution: {
      culpritId: 'sho',
      evidenceId: 'ev_c13_dry',
      truthJa: '真犯人は Sho。「16:30までずっとプールで泳いでいた」と主張したが、5分後の16:35に髪と水着が完全に乾いていた。',
      detailedSolutionJa:
        '【真犯人】Sho（水泳部員）\n【決定的証拠】Completely Dry Hair & Swimsuit（乾いた髪と水着）\n\n【事件タイムライン】\n・16:00〜16:30：水泳部練習。16:15頃に更衣室からコーチの腕時計が盗まれる。\n・16:35：警察が全員をチェック。NanaもTsubasaも濡れている／記録係をしていた。\n・Sho（クロ）：「16:30までずっと泳いでいた」と主張したが、ドライヤーも使っていないのに16:35時点で髪と水着が完全に乾いていた（dry）ため、そもそもプールに入らず更衣室で盗みを働いていたことが判明しました！'
    },
    evidences: {
      ev_c13_watch: { id: 'ev_c13_watch', title: 'Locker Room Theft (更衣室の盗難)', desc: 'Coach’s watch was stolen from the locker room around 16:15 during swim practice.', descJa: '16:15頃の水泳練習中に更衣室からコーチの腕時計が盗まれた。', source: 'Officer Bob' },
      ev_c13_tsubasa: { id: 'ev_c13_tsubasa', title: 'Tsubasa’s Timer Note (タイム計測記録)', desc: 'Tsubasa was timing Nana in the pool, and noticed Sho’s hair and swimsuit were completely dry at 16:35!', descJa: 'Tsubasaは16:35時点でShoの髪と水着が完全に乾いているのに気づいた！', source: 'Tsubasa' },
      ev_c13_dry: { id: 'ev_c13_dry', title: 'Dry Swimsuit Lie (乾いた水着の矛盾)', desc: 'Sho claimed he swam until 16:30, yet his hair and swimsuit were bone dry at 16:35!', descJa: 'Shoは16:30まで泳いでいたと言ったが、16:35に髪も水着もカラカラに乾いていた！', source: 'Sho' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'nana', name: 'Nana', role: 'Swim Captain', avatar: '🏊‍♀️', unlocked: true, startNodeId: 'nana_start' },
      { id: 'tsubasa', name: 'Tsubasa', role: 'Timer', avatar: '⏱️', unlocked: true, startNodeId: 'tsubasa_start' },
      { id: 'sho', name: 'Sho', role: 'Swim Member', avatar: '🩳', unlocked: true, startNodeId: 'sho_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:40', delay: 600, en: 'Coach’s gold watch was stolen from the pool locker room at 16:15!', ja: '16:15にプール更衣室からコーチの金時計が盗まれた！' },
          { sender: 'partner', time: '16:40', delay: 750, en: 'Practice ended at 16:30, and all hair dryers are broken today. Talk to Nana, Tsubasa, and Sho!', ja: '練習は16:30に終わり、今日ドライヤーはすべて故障中だ。Nana、Tsubasa、Shoと話してくれ！' }
        ],
        giveEvidence: 'ev_c13_watch',
        advanceChapter: 1,
        choices: [
          { labelEn: 'No hair dryers! So anyone who swam should still be wet!', labelJa: 'ドライヤーが壊れているなら、泳いだ人はまだ濡れているはずですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe the watch fell into the pool.', labelJa: '時計がプールに落ちたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest the coach!', labelJa: 'コーチを逮捕しましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:41', delay: 650, en: 'No! Check who is wet and who is dry!', ja: '違う！誰が濡れていて誰が乾いているか調べてくれ！' }],
        choices: [{ labelEn: 'Got it, checking everyone now.', labelJa: '了解、全員確認します。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:41', delay: 600, en: 'Question the three swim club members!', ja: '水泳部の3人に質問してくれ！' }], choices: [] },
      nana_start: {
        messages: [{ sender: 'partner', time: '16:42', delay: 650, en: 'I’m still dripping wet! I swam 2,000 meters from 16:00 to 16:30.', ja: '私はまだびしょ濡れよ！16:00から16:30まで2000m泳いでいたもの。' }],
        choices: [
          { labelEn: 'Did you see Sho in the pool?', labelJa: 'プールでShoを見ましたか？', nextNodeId: 'nana_info' },
          { labelEn: 'Did you swim with the gold watch?', labelJa: '金時計を着けて泳ぎましたか？', nextNodeId: 'nana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you break the hair dryers?', labelJa: 'なぜドライヤーを壊したのですか？', nextNodeId: 'nana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      nana_wrong: {
        messages: [{ sender: 'partner', time: '16:43', delay: 650, en: 'Of course not! Ask Tsubasa—he was watching the pool!', ja: 'そんなわけないでしょ！プールを見ていたTsubasaに聞いてみて！' }],
        choices: [{ labelEn: 'Did you see Sho in the pool?', labelJa: 'プールでShoを見ましたか？', nextNodeId: 'nana_info' }]
      },
      nana_info: {
        messages: [{ sender: 'partner', time: '16:43', delay: 700, en: 'Come to think of it, I didn’t see Sho in my lane at all!', ja: 'そういえば、私のレーンにShoは全然いなかったわね！' }],
        choices: []
      },
      tsubasa_start: {
        messages: [{ sender: 'partner', time: '16:44', delay: 650, en: 'I was holding the stopwatch poolside from 16:00 to 16:30.', ja: '僕は16:00から16:30までプールサイドでストップウォッチを持っていたよ。' }],
        choices: [
          { labelEn: 'Did you notice anything strange about Sho at 16:35?', labelJa: '16:35にShoについて何か変なことに気づきましたか？', nextNodeId: 'tsubasa_saw' },
          { labelEn: 'Did you steal the coach’s watch because you needed a timer?', labelJa: 'タイマーが必要で時計を盗みましたか？', nextNodeId: 'tsubasa_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How fast did Nana swim?', labelJa: 'Nanaはどれくらい速く泳ぎましたか？', nextNodeId: 'tsubasa_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      tsubasa_wrong: {
        messages: [{ sender: 'partner', time: '16:45', delay: 650, en: 'No! Ask me what I noticed about Sho!', ja: '違うよ！Shoについて気づいたことを聞いてくれ！' }],
        choices: [{ labelEn: 'What did you notice about Sho?', labelJa: 'Shoについて何に気づきましたか？', nextNodeId: 'tsubasa_saw' }]
      },
      tsubasa_saw: {
        messages: [{ sender: 'partner', time: '16:45', delay: 800, en: 'At 16:35, Sho’s hair and swimsuit were 100% DRY! Even though the hair dryers are broken!', ja: '16:35の時点で、Shoの髪と水着が100%乾いていたんだ！ドライヤーは壊れてるのに！' }],
        giveEvidence: 'ev_c13_tsubasa',
        advanceChapter: 2,
        choices: []
      },
      sho_start: {
        messages: [{ sender: 'partner', time: '16:46', delay: 700, en: 'I swam hard in the pool until 16:30! I never went into the locker room at 16:15!', ja: '16:30までプールで必死に泳いでいたよ！16:15に更衣室になんて行ってない！' }],
        choices: [
          { labelEn: '[Present Evidence] How are your hair and swimsuit 100% dry at 16:35 without hair dryers?!', labelJa: '【証拠突きつけ】ドライヤーがないのに、なぜ16:35に髪も水着も完全に乾いているんですか！？', requiresEvidence: 'ev_c13_tsubasa', nextNodeId: 'sho_cornered' },
          { labelEn: 'Did you swim faster than Nana?', labelJa: 'Nanaより速く泳ぎましたか？', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Good job practicing!', labelJa: '練習お疲れ様！', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sho_wrong: {
        messages: [{ sender: 'partner', time: '16:47', delay: 650, en: 'Thanks! See ya!', ja: 'サンキュー！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Why are your hair and swimsuit completely dry at 16:35?!', labelJa: '【証拠突きつけ】待て！なぜ16:35に髪と水着が完全に乾いているんですか！？', requiresEvidence: 'ev_c13_tsubasa', nextNodeId: 'sho_cornered' }
        ]
      },
      sho_cornered: {
        messages: [{ sender: 'partner', time: '16:48', delay: 850, en: 'Uh... I forgot to get wet first?! Fine... I hid in the locker room and took the watch...!', ja: 'あ…先に濡れておくのを忘れた…！？分かったよ、更衣室に隠れて時計を取ったんだ…！' }],
        giveEvidence: 'ev_c13_dry',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #14 ====================
  {
    id: 'case14',
    code: 'CASE #14',
    levelTag: 'junior',
    title: 'Mystery at the School Bakery',
    difficulty: '🌱 中学英語 (基礎)',
    summary: '購買部の売上金が消えた！「16:00にパンを買いに行った」という容疑者の言い訳と、購買部の「閉店時間」の矛盾を突け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 165,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking bakery hours...', transUsed: 0 },
        { atSec: 60, chapter: 2, status: 'Asking students...', transUsed: 0 },
        { atSec: 120, chapter: 3, status: 'Spotting closing time lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob の情報：購買部（School Bakery）は毎日「15:30に閉店（closes at 15:30）」します。',
      'Hina と Kota の証言を確認しましょう。',
      'Daichi は「16:00にパン（メロンパン）を買いに行ったから店が開いていた」と言いますが、15:30に閉まっている店をどうやって開けたのでしょう？'
    ],
    suspects: [
      { id: 'hina', name: 'Hina (Bakery Staff)' },
      { id: 'kota', name: 'Kota (Track Club)' },
      { id: 'daichi', name: 'Daichi (Class 3-A)' }
    ],
    solution: {
      culpritId: 'daichi',
      evidenceId: 'ev_c14_open_lie',
      truthJa: '真犯人は Daichi。15:30に閉店する購買部に「16:00にパンを買いに行った」と嘘をつき、合鍵で侵入していたことがバレた。',
      detailedSolutionJa:
        '【真犯人】Daichi（3年A組）\n【決定的証拠】16:00 Bakery Lie（16時の嘘）\n\n【事件タイムライン】\n・15:30：購買部が閉店し、Hinaが売上金をレジに入れて施錠。\n・16:00：合鍵で何者かが侵入し売上金を盗む（Kotaが窓から人影を目撃）。\n・Daichi（クロ）：「16:00にパンを買いに行ったらドアが開いていた！」と主張したが、購買部は15:30に閉店するため、鍵を壊すか合鍵を使わない限り開いているはずがなく嘘が崩壊しました！'
    },
    evidences: {
      ev_c14_hours: { id: 'ev_c14_hours', title: 'Bakery Closing Time (閉店時間)', desc: 'The School Bakery always closes and locks at 15:30 sharp.', descJa: '学校の購買部は毎日15:30きっかりに閉店して施錠される。', source: 'Officer Bob' },
      ev_c14_kota: { id: 'ev_c14_kota', title: 'Kota’s Window Sighting (窓の目撃)', desc: 'Kota saw Daichi near the bakery back door at 16:00.', descJa: 'Kotaは16:00に購買部の裏口付近でDaichiを目撃した。', source: 'Kota' },
      ev_c14_open_lie: { id: 'ev_c14_open_lie', title: '16:00 Bakery Lie (閉店後の嘘)', desc: 'Daichi claimed he went to buy bread at 16:00—impossible because the shop closes at 15:30!', descJa: 'Daichiは16:00にパンを買いに行ったと言ったが、店は15:30に閉まっている！', source: 'Daichi' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'hina', name: 'Hina', role: 'Bakery Staff', avatar: '🥐', unlocked: true, startNodeId: 'hina_start' },
      { id: 'kota', name: 'Kota', role: 'Track Club', avatar: '🏃', unlocked: true, startNodeId: 'kota_start' },
      { id: 'daichi', name: 'Daichi', role: 'Class 3-A', avatar: '🥖', unlocked: true, startNodeId: 'daichi_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:25', delay: 600, en: 'Money was stolen from the School Bakery cash box around 16:00!', ja: '16:00頃に学校の購買部のレジからお金が盗まれた！' },
          { sender: 'partner', time: '16:25', delay: 750, en: 'Important fact: The bakery ALWAYS closes and locks at 15:30!', ja: '重要な事実：購買部は毎日「15:30」に必ず閉店して施錠されるぞ！' }
        ],
        giveEvidence: 'ev_c14_hours',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! Closed at 15:30. Let me question Hina, Kota, and Daichi.', labelJa: '了解！15:30閉店ですね。Hina、Kota、Daichiに聞きます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe the thief bought bread at 16:00.', labelJa: '犯人は16:00にパンを買ったのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s bake more bread!', labelJa: 'もっとパンを焼きましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:26', delay: 650, en: 'No! Nobody can buy bread at 16:00 when it closes at 15:30!', ja: 'ダメだ！15:30に閉まるのに16:00にパンは買えないぞ！' }],
        choices: [{ labelEn: 'Right! Questioning the suspects now.', labelJa: '確かに！容疑者に聞いてみます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:26', delay: 600, en: 'Watch out for any timeline lies!', ja: '時間の嘘に気をつけて聞いてくれ！' }], choices: [] },
      hina_start: {
        messages: [{ sender: 'partner', time: '16:27', delay: 650, en: 'I locked the bakery door at 15:30 and left school at 15:40 with Ms. Tanaka.', ja: '私は15:30に購買部の鍵を閉めて、15:40に田中先生と一緒に帰りました。' }],
        choices: [
          { labelEn: 'Did anyone else have a spare key?', labelJa: '他にスペアキーを持っている人はいますか？', nextNodeId: 'hina_key' },
          { labelEn: 'Why did you stay until 16:00?', labelJa: 'なぜ16:00まで残っていたのですか？', nextNodeId: 'hina_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you eat the money?', labelJa: 'お金を食べましたか？', nextNodeId: 'hina_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hina_wrong: {
        messages: [{ sender: 'partner', time: '16:28', delay: 650, en: 'I left at 15:40! Ask about the spare key.', ja: '15:40に帰りました！スペアキーについて聞いてください。' }],
        choices: [{ labelEn: 'Who else knew where the spare key was?', labelJa: '他にスペアキーの場所を知っていたのは誰？', nextNodeId: 'hina_key' }]
      },
      hina_key: {
        messages: [{ sender: 'partner', time: '16:28', delay: 700, en: 'We keep a spare key in a box outside... only former staff like Daichi knew that.', ja: '外の箱に合鍵をしまっています…元スタッフのDaichiくらいしか知らないはずです。' }],
        choices: []
      },
      kota_start: {
        messages: [{ sender: 'partner', time: '16:29', delay: 650, en: 'I was stretching near the bakery window at 16:00 before track practice.', ja: '16:00に陸上部の練習前に購買部の窓の近くでストレッチをしていたんだ。' }],
        choices: [
          { labelEn: 'Did you see anyone near the bakery at 16:00?', labelJa: '16:00に購買部の近くで誰か見ましたか？', nextNodeId: 'kota_saw' },
          { labelEn: 'Did you buy bread at 16:00?', labelJa: '16:00にパンを買いましたか？', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How fast can you run 100m?', labelJa: '100mは何秒で走れますか？', nextNodeId: 'kota_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kota_wrong: {
        messages: [{ sender: 'partner', time: '16:30', delay: 650, en: 'The bakery was closed! Ask me who I saw!', ja: '購買部は閉まってたよ！誰を見たか聞いてくれ！' }],
        choices: [{ labelEn: 'Who did you see at 16:00?', labelJa: '16:00に誰を見ましたか？', nextNodeId: 'kota_saw' }]
      },
      kota_saw: {
        messages: [{ sender: 'partner', time: '16:30', delay: 750, en: 'I saw Daichi sneaking near the bakery back door at 16:00!', ja: '16:00にDaichiが購買部の裏口付近に忍び込むのを見たよ！' }],
        giveEvidence: 'ev_c14_kota',
        advanceChapter: 2,
        choices: []
      },
      daichi_start: {
        messages: [{ sender: 'partner', time: '16:31', delay: 700, en: 'Yeah, I went to the bakery at 16:00, but ONLY to buy some bread! The shop was still open!', ja: 'ああ、16:00に購買部に行ったけど、パンを買いに行っただけだ！店はまだ開いていたぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Impossible! The bakery closes at 15:30 sharp—you used the spare key!', labelJa: '【証拠突きつけ】ありえません！購買部は15:30閉店です。合鍵を使ったんですね！', requiresEvidence: 'ev_c14_kota', nextNodeId: 'daichi_cornered' },
          { labelEn: 'What kind of bread did you buy at 16:00?', labelJa: '16:00に何パンを買ったのですか？', nextNodeId: 'daichi_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Oh, okay! Have a nice day.', labelJa: 'あ、なるほど！良い一日を。', nextNodeId: 'daichi_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      daichi_wrong: {
        messages: [{ sender: 'partner', time: '16:32', delay: 650, en: 'Melon bread! Now leave me alone.', ja: 'メロンパンだよ！じゃあな。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The bakery closes at 15:30! You couldn’t buy bread at 16:00!', labelJa: '【証拠突きつけ】待て！購買部は15:30閉店です！16:00にパンは買えません！', requiresEvidence: 'ev_c14_kota', nextNodeId: 'daichi_cornered' }
        ]
      },
      daichi_cornered: {
        messages: [{ sender: 'partner', time: '16:33', delay: 850, en: 'Wait—15:30?! I forgot it closes early!! Fine... I used the spare key to take the cash...!', ja: 'えっ、15:30！？早く閉まるのを忘れてた！！分かったよ…合鍵を使ってお金を盗んだんだ…！' }],
        giveEvidence: 'ev_c14_open_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #15 ====================
  {
    id: 'case15',
    code: 'CASE #15',
    levelTag: 'junior',
    title: 'The Broken Classroom Window',
    difficulty: '🌱 中学英語 (標準)',
    summary: '放課後の教室の窓ガラスが割られた！「外から誰かが石を投げた」と言う生徒の証言と、ガラスの破片が「外側に落ちていた」矛盾を見抜け！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 175,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking broken glass location...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Asking baseball & class students...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Exposing inside-out glass...', transUsed: 0 }
      ]
    },
    hints: [
      '物理の法則：もし「外から」ボールや石が当たって割れたなら、ガラスの破片は「室内（inside）」に飛び散るはずです。',
      '今回はガラスの破片がすべて「建物の外側（outside）」に落ちていました！つまり「内側から」割られたのです！',
      '室内（教室の中）にいた人物が「外から石が飛んできた！」と嘘をついています。'
    ],
    suspects: [
      { id: 'kazu', name: 'Kazu (Baseball Club)' },
      { id: 'mei', name: 'Mei (Class Monitor)' },
      { id: 'ryo', name: 'Ryo (Cleaning Duty)' }
    ],
    solution: {
      culpritId: 'ryo',
      evidenceId: 'ev_c15_glass',
      truthJa: '真犯人は Ryo。ガラス片が「外側」に落ちていたため、外からではなく教室の内側から割ったことがバレた。',
      detailedSolutionJa:
        '【真犯人】Ryo（掃除当番）\n【決定的証拠】Glass Outside (外側のガラス片)\n\n【事件の詳しい解説】\n・16:10に1年A組の窓ガラスが割れ、教室にいた Ryo は「外から野球部がボールを投げ込んだんだ！」と主張しました。\n・しかし警察の現場検証では、割れたガラスの破片がすべて「校舎の外側（outside）」に落ちていました。\n・外からボールが当たればガラスは室内（inside）に飛び散ります。外側に落ちていたということは「教室の内側から」掃除のモップ等で割った証拠であり、Ryoの嘘が完全に崩れました！'
    },
    evidences: {
      ev_c15_glass: { id: 'ev_c15_glass', title: 'Glass Pieces Outside (外側のガラス片)', desc: 'All broken glass pieces fell OUTSIDE the building! That means it was broken from INSIDE!', descJa: '割れたガラスの破片がすべて建物の「外側」に落ちていた！＝「内側から」割られた！', source: 'Officer Bob' },
      ev_c15_kazu: { id: 'ev_c15_kazu', title: 'Kazu’s Practice Log (野球部の記録)', desc: 'Kazu’s baseball team only used soft rubber balls today and practiced far away.', descJa: '野球部は今日柔らかいゴムボールを使い、遠いグラウンドで練習していた。', source: 'Kazu' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'kazu', name: 'Kazu', role: 'Baseball Club', avatar: '⚾', unlocked: true, startNodeId: 'kazu_start' },
      { id: 'mei', name: 'Mei', role: 'Class Monitor', avatar: '📋', unlocked: true, startNodeId: 'mei_start' },
      { id: 'ryo', name: 'Ryo', role: 'Cleaning Duty', avatar: '🧹', unlocked: true, startNodeId: 'ryo_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:25', delay: 600, en: 'A window in Class 1-A was smashed at 16:10!', ja: '16:10に1年A組の窓ガラスが割られた！' },
          { sender: 'partner', time: '16:25', delay: 750, en: 'Look closely at the floor: ALL broken glass pieces fell OUTSIDE the building, not inside!', ja: '地面をよく見てくれ：割れたガラスの破片はすべて室内ではなく「建物の外側」に落ちているぞ！' }
        ],
        giveEvidence: 'ev_c15_glass',
        advanceChapter: 1,
        choices: [
          { labelEn: 'If the glass fell outside, it was broken from INSIDE the room!', labelJa: 'ガラスが外に落ちているなら、室内（内側）から割られたということですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'Someone threw a rock from outside!', labelJa: '誰かが外から石を投げたんですよ！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'The wind blew the glass outside.', labelJa: '風がガラスを外に吹き飛ばしたのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:26', delay: 650, en: 'Think about physics! A rock from outside pushes glass INSIDE! Question Kazu, Mei, and Ryo.', ja: '物理を考えろ！外から石が当たればガラスは内側に落ちる！Kazu、Mei、Ryoに聞いてくれ。' }],
        choices: [{ labelEn: 'True! Questioning them now.', labelJa: '確かに！今から聞き込みます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:26', delay: 600, en: 'Find out who was INSIDE Class 1-A at 16:10!', ja: '16:10に1年A組の「中」にいた人物を探してくれ！' }], choices: [] },
      kazu_start: {
        messages: [{ sender: 'partner', time: '16:27', delay: 650, en: 'Our baseball team was practicing 100 meters away! We didn’t hit any window!', ja: '野球部は100メートルも離れた場所で練習してたよ！窓なんて割ってない！' }],
        choices: [
          { labelEn: 'Did anyone see who was inside Class 1-A?', labelJa: '誰が1年A組の中にいたか見ましたか？', nextNodeId: 'kazu_ok' },
          { labelEn: 'You hit a homerun into the window!', labelJa: '窓に向かってホームランを打ちましたね！', nextNodeId: 'kazu_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you throw a rock?', labelJa: 'なぜ石を投げたのですか？', nextNodeId: 'kazu_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kazu_wrong: {
        messages: [{ sender: 'partner', time: '16:28', delay: 650, en: 'Impossible! We only used soft rubber balls today!', ja: '無理だよ！今日は柔らかいゴムボールしか使ってないんだから！' }],
        choices: [{ labelEn: 'Okay, good to know.', labelJa: 'なるほど、分かりました。', nextNodeId: 'kazu_ok' }]
      },
      kazu_ok: {
        messages: [{ sender: 'partner', time: '16:28', delay: 700, en: 'We saw Mei walking out of school at 16:00. Only Ryo was still inside Class 1-A!', ja: 'Meiは16:00に下校するのを見たよ。1年A組に残っていたのはRyoだけだ！' }],
        giveEvidence: 'ev_c15_kazu',
        advanceChapter: 2,
        choices: []
      },
      mei_start: {
        messages: [{ sender: 'partner', time: '16:29', delay: 650, en: 'I left school at 16:00! Ryo was on cleaning duty inside Class 1-A.', ja: '私は16:00に下校したわ！Ryoが1年A組で掃除当番をしていたよ。' }],
        choices: [
          { labelEn: 'Was the window fine when you left at 16:00?', labelJa: '16:00に出た時、窓は無事でしたか？', nextNodeId: 'mei_ok' },
          { labelEn: 'Did you break the window from outside?', labelJa: '外から窓を割りましたか？', nextNodeId: 'mei_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is your broom?', labelJa: 'ホウキはどこですか？', nextNodeId: 'mei_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mei_wrong: {
        messages: [{ sender: 'partner', time: '16:30', delay: 650, en: 'No! The window was totally fine when I left!', ja: '違うわ！私が出た時は窓は綺麗だったもん！' }],
        choices: [{ labelEn: 'Thanks for confirming.', labelJa: '確認ありがとう。', nextNodeId: 'mei_ok' }]
      },
      mei_ok: { messages: [{ sender: 'partner', time: '16:30', delay: 650, en: 'Yes, the window was 100% fine at 16:00!', ja: 'はい、16:00の時点では完全に無事でした！' }], choices: [] },
      ryo_start: {
        messages: [{ sender: 'partner', time: '16:31', delay: 700, en: 'It wasn’t me! I was sweeping inside Class 1-A, and someone outside threw a baseball through the window!', ja: '俺じゃない！教室の中で掃除してたら、外から誰かが野球ボールを投げ込んで窓を割ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] If it came from outside, glass would fall INSIDE—but all glass fell OUTSIDE!', labelJa: '【証拠突きつけ】外から飛んできたならガラスは室内に落ちるはず！でもガラスは全部外側に落ちています！', requiresEvidence: 'ev_c15_glass', nextNodeId: 'ryo_cornered' },
          { labelEn: 'Did you catch the baseball?', labelJa: 'その野球ボールをキャッチしましたか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Oh, poor you! Kazu must be the culprit.', labelJa: 'それは大変でしたね！犯人はKazuですね。', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      ryo_wrong: {
        messages: [{ sender: 'partner', time: '16:32', delay: 650, en: 'Yeah, totally Kazu’s fault!', ja: 'そうそう、絶対Kazuのせいだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! All broken glass fell OUTSIDE! You broke it from inside!', labelJa: '【証拠突きつけ】待て！ガラスは全部「外側」に落ちている！お前が中から割ったんだ！', requiresEvidence: 'ev_c15_glass', nextNodeId: 'ryo_cornered' }
        ]
      },
      ryo_cornered: {
        messages: [{ sender: 'partner', time: '16:33', delay: 850, en: 'W-What?! Glass falls inside?! Uh... I was swinging my mop like a baseball bat and hit the window...!', ja: 'えっ、ガラスって内側に落ちるの！？あ…モップをバットみたいに振ったら窓に当たっちゃって…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #16 ====================
  {
    id: 'case16',
    code: 'CASE #16',
    levelTag: 'junior',
    title: 'The Black-and-White Camera',
    difficulty: '🌱 中学英語 (標準)',
    summary: '駐輪場から自転車が盗まれた！「防犯カメラに映っていた青いジャケットと赤い自転車」を見たと言う目撃者だが、そのカメラは白黒映像だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 170,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking security camera spec...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Asking witnesses...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Exposing color video lie...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob の情報：駐輪場の防犯カメラは古い「白黒（black-and-white）」カメラです。色は映りません！',
      'Sara と Ken はアリバイがあります。',
      'Toma は「モニターに映っていた青いジャケットと赤い自転車を見た」と言いますが、白黒カメラに「青」や「赤」は映りません！現場で直接見ていた（＝本人）証拠です！'
    ],
    suspects: [
      { id: 'sara', name: 'Sara (Tennis Club)' },
      { id: 'ken', name: 'Ken (Gate Monitor)' },
      { id: 'toma', name: 'Toma (Student Council)' }
    ],
    solution: {
      culpritId: 'toma',
      evidenceId: 'ev_c16_color_lie',
      truthJa: '真犯人は Toma。白黒の防犯カメラ映像を見て「赤い自転車と青いジャケットが見えた」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Toma（生徒会）\n【決定的証拠】Color Video Lie（白黒映像の嘘）\n\n【事件の詳しい解説】\n・駐輪場から高級ロードバイクが盗まれ、Tomaは「生徒会室のモニターで防犯カメラを見ていたら、青いジャケットの男が赤い自転車を盗むのが映っていた！」と証言しました。\n・しかし、その古い防犯カメラは「black-and-white（白黒）」映像しか撮れず、色は一切分かりません！\n・実際に現場にいて色を見ていたからこそ口に出た嘘であり、Tomaの犯行が確定しました。'
    },
    evidences: {
      ev_c16_bw: { id: 'ev_c16_bw', title: 'Black & White Camera (白黒カメラ)', desc: 'The bike parking camera is very old and records ONLY in black and white (no colors!).', descJa: '駐輪場の防犯カメラは古く、白黒（black and white）でしか録画されない！', source: 'Officer Bob' },
      ev_c16_sara: { id: 'ev_c16_sara', title: 'Sara’s Tennis Match (部活記録)', desc: 'Sara was playing a tennis match in front of 30 people.', descJa: 'Saraは30人の前でテニスの試合中だった。', source: 'Sara' },
      ev_c16_color_lie: { id: 'ev_c16_color_lie', title: 'Color Video Lie (色の嘘)', desc: 'Toma claimed he saw a "blue jacket and red bike" on the black-and-white camera!', descJa: 'Tomaは白黒カメラで「青いジャケットと赤い自転車」を見たと嘘をついた！', source: 'Toma' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'sara', name: 'Sara', role: 'Tennis Club', avatar: '🎾', unlocked: true, startNodeId: 'sara_start' },
      { id: 'ken', name: 'Ken', role: 'Gate Monitor', avatar: '🚲', unlocked: true, startNodeId: 'ken_start' },
      { id: 'toma', name: 'Toma', role: 'Student Council', avatar: '📹', unlocked: true, startNodeId: 'toma_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '17:10', delay: 600, en: 'A red road bike was stolen from the school bike parking at 16:50!', ja: '16:50に駐輪場から赤いロードバイクが盗まれた！' },
          { sender: 'partner', time: '17:10', delay: 750, en: 'Note: The security camera there is super old—it records ONLY in black and white!', ja: '注意：そこの防犯カメラは超旧式で、「白黒（black and white）」でしか映らないぞ！' }
        ],
        giveEvidence: 'ev_c16_bw',
        advanceChapter: 1,
        choices: [
          { labelEn: 'No colors on the camera! I will keep that in mind.', labelJa: 'カメラに色は映らないんですね！覚えておきます。', nextNodeId: 'bob_ok' },
          { labelEn: 'Let’s zoom in on the red color in the video!', labelJa: '映像の赤色をズームしてみましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the bike rode itself home.', labelJa: '自転車が自分で家に帰ったのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '17:11', delay: 650, en: 'There is NO color in a black-and-white video! Question Sara, Ken, and Toma.', ja: '白黒映像に色はないぞ！Sara、Ken、Tomaに話を聞いてくれ。' }],
        choices: [{ labelEn: 'Right, asking them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '17:11', delay: 600, en: 'See who claims to have seen colors on that camera!', ja: 'そのカメラで「色を見た」と言う人がいないか探してくれ！' }], choices: [] },
      sara_start: {
        messages: [{ sender: 'partner', time: '17:12', delay: 650, en: 'I was playing a tennis match from 16:30 to 17:00. Everyone in the club saw me!', ja: '16:30から17:00までテニスの試合をしていたわ。部員全員が見ているよ！' }],
        choices: [
          { labelEn: 'Did you see anyone near the bike parking?', labelJa: '駐輪場付近で誰か見ましたか？', nextNodeId: 'sara_ok' },
          { labelEn: 'Did you hit the camera with a tennis ball?', labelJa: 'テニスボールでカメラを壊しましたか？', nextNodeId: 'sara_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is your bike red?', labelJa: 'あなたの自転車は赤色ですか？', nextNodeId: 'sara_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sara_wrong: {
        messages: [{ sender: 'partner', time: '17:13', delay: 650, en: 'No! Ask Ken or Toma!', ja: '違うわ！KenかTomaに聞いて！' }],
        choices: [{ labelEn: 'Okay, thanks!', labelJa: 'ありがとう！', nextNodeId: 'sara_ok' }]
      },
      sara_ok: { messages: [{ sender: 'partner', time: '17:13', delay: 650, en: 'I heard Toma was watching the camera monitor alone!', ja: 'Tomaが一人で防犯カメラのモニターを見ていたって聞いたわ！' }], giveEvidence: 'ev_c16_sara', choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '17:14', delay: 650, en: 'I was locking the back gate at 16:50, far from the bikes.', ja: '16:50は駐輪場から遠い裏門の鍵を閉めていたよ。' }],
        choices: [
          { labelEn: 'Who was in charge of the bike camera?', labelJa: '駐輪場カメラの担当は誰でしたか？', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you steal the bike?', labelJa: '自転車を盗みましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is the back gate?', labelJa: '裏門は何色ですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '17:15', delay: 650, en: 'No! Toma was in the monitor room.', ja: '違うよ！Tomaがモニタールームにいたんだ。' }],
        choices: [{ labelEn: 'Got it, I will talk to Toma.', labelJa: '了解、Tomaと話してみます。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '17:15', delay: 650, en: 'Toma said he saw the thief on the monitor!', ja: 'Tomaがモニターで犯人を見たって言ってたよ！' }], advanceChapter: 2, choices: [] },
      toma_start: {
        messages: [{ sender: 'partner', time: '17:16', delay: 700, en: 'I was in the monitor room! I clearly saw a boy in a BLUE jacket stealing the RED bike on the camera!', ja: 'モニタールームにいたよ！カメラで「青いジャケット」の男が「赤い自転車」を盗むのがはっきり映っていたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] That camera is BLACK AND WHITE! You couldn’t see blue or red on the monitor!', labelJa: '【証拠突きつけ】そのカメラは白黒です！モニターで青や赤が見えるはずがありません！', requiresEvidence: 'ev_c16_bw', nextNodeId: 'toma_cornered' },
          { labelEn: 'Who wears a blue jacket?', labelJa: '誰が青いジャケットを着ていますか？', nextNodeId: 'toma_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Great job watching the monitor!', labelJa: 'モニター監視お疲れ様！', nextNodeId: 'toma_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      toma_wrong: {
        messages: [{ sender: 'partner', time: '17:17', delay: 650, en: 'Hehe, thanks! Just look for a blue jacket!', ja: 'へへ、どうも！青いジャケットを探してくれ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! That camera is BLACK AND WHITE! You lied!', labelJa: '【証拠突きつけ】待て！そのカメラは白黒だ！お前が現場にいたから色を知っているんだ！', requiresEvidence: 'ev_c16_bw', nextNodeId: 'toma_cornered' }
        ]
      },
      toma_cornered: {
        messages: [{ sender: 'partner', time: '17:18', delay: 850, en: 'B-Black and white?! No way... I hid the bike behind the gym and made up the video story...!', ja: 'し、白黒！？嘘だろ…体育館の裏に自転車を隠して映像の作り話をしたのに…！' }],
        giveEvidence: 'ev_c16_color_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #17 ====================
  {
    id: 'case17',
    code: 'CASE #17',
    levelTag: 'junior',
    title: 'Secret of the Cooking Club',
    difficulty: '🌱 中学英語 (標準)',
    summary: '家庭科室のクッキー作り大会で、誰かが砂糖（sugar）を塩（salt）に入れ替えた！自分のクッキーを食べなかった犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 170,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Testing sugar vs salt...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking cookie tasters...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Exposing who hid the jar...', transUsed: 0 }
      ]
    },
    hints: [
      'Officer Bob のメモ：砂糖のビンの中身が「塩（salt）」にすり替えられていました。',
      'Yui と Mao はそのクッキーを食べて「しょっぱい！」と驚いています。',
      'Leo だけはクッキーを一口も食べていないのに「甘くて最高だった（sweet and delicious）」と大嘘をつきます！全員が塩味だったはずなのに、なぜ甘いと言うのでしょう？'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Cooking President)' },
      { id: 'mao', name: 'Mao (1st Year)' },
      { id: 'leo', name: 'Leo (2nd Year)' }
    ],
    solution: {
      culpritId: 'leo',
      evidenceId: 'ev_c17_sweet_lie',
      truthJa: '真犯人は Leo。塩に入れ替えたクッキーを食べずに「甘くて美味しかった」と嘘をついたことでバレた。',
      detailedSolutionJa:
        '【真犯人】Leo（2年生）\n【決定的証拠】Sweet Cookie Lie（甘いクッキーの嘘）\n\n【事件の詳しい解説】\n・調理室のクッキー大会で、全員が使う大きな砂糖（sugar）のビンが塩（salt）にすり替えられました。\n・Yui も Mao も焼きたてを食べて「Super salty!（超しょっぱい！）」と吐き出しました。\n・しかし Leo だけは自分が塩を入れたことを知っているため一口も食べず、尋問で「僕のクッキーは甘くて美味しかったよ！（sweet and delicious）」と大嘘をついてしまい、犯行が確定しました！'
    },
    evidences: {
      ev_c17_salt: { id: 'ev_c17_salt', title: 'Salt Jar Swap (塩のすり替え)', desc: 'All cookies baked today were super salty because someone swapped sugar with salt!', descJa: '今日焼かれたクッキーは砂糖と塩が入れ替えられていたため全部激辛（しょっぱい）だった！', source: 'Officer Bob' },
      ev_c17_yui: { id: 'ev_c17_yui', title: 'Yui’s Taste Test (Yuiの証言)', desc: 'Yui and Mao ate the cookies and spat them out. Leo never took a single bite!', descJa: 'YuiとMaoは食べて吐き出したが、Leoだけは一口も食べなかった！', source: 'Yui' },
      ev_c17_sweet_lie: { id: 'ev_c17_sweet_lie', title: 'Sweet Cookie Lie (甘いクッキーの嘘)', desc: 'Leo claimed "My cookies tasted sweet and delicious!"—impossible because every jar had salt!', descJa: 'Leoは「甘くて美味しかった」と嘘をついたが、全部のクッキーが塩味だった！', source: 'Leo' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yui', name: 'Yui', role: 'Cooking President', avatar: '🍪', unlocked: true, startNodeId: 'yui_start' },
      { id: 'mao', name: 'Mao', role: '1st Year', avatar: '🧁', unlocked: true, startNodeId: 'mao_start' },
      { id: 'leo', name: 'Leo', role: '2nd Year', avatar: '🧂', unlocked: true, startNodeId: 'leo_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:15', delay: 600, en: 'Prank emergency! Someone swapped the sugar jar with SALT in the cooking room!', ja: 'イタズラ事件だ！誰かが調理室の砂糖のビンを「塩（SALT）」に入れ替えたぞ！' },
          { sender: 'partner', time: '16:15', delay: 750, en: 'Every single cookie baked today is super salty! Find out who did it!', ja: '今日焼かれたクッキーは全部しょっぱい！誰がやったか突き止めてくれ！' }
        ],
        giveEvidence: 'ev_c17_salt',
        advanceChapter: 1,
        choices: [
          { labelEn: 'If all cookies are salty, I will ask how they tasted!', labelJa: '全部しょっぱいなら、みんなに味を聞いてみます！', nextNodeId: 'bob_ok' },
          { labelEn: 'Maybe salt is sweet today.', labelJa: '今日の塩は甘かったのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s eat all the salty cookies!', labelJa: 'しょっぱいクッキーを全部食べましょう！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:16', delay: 650, en: 'Ugh, no thanks! Question Yui, Mao, and Leo!', ja: 'うわ、遠慮するよ！Yui、Mao、Leoに話を聞いてくれ！' }],
        choices: [{ labelEn: 'Got it, asking them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:16', delay: 600, en: 'Watch who lies about eating the cookies!', ja: 'クッキーを食べたことについて嘘をつく人物を見抜け！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Blech! My cookies tasted like ocean water! So salty!', ja: 'うぇっ！私のクッキー、海水みたいな味だった！しょっぱすぎ！' }],
        choices: [
          { labelEn: 'Did everyone else taste the cookies too?', labelJa: '他のメンバーもクッキーの味見をしましたか？', nextNodeId: 'yui_info' },
          { labelEn: 'Did you put salt in on purpose?', labelJa: 'わざと塩を入れましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you like salty cookies?', labelJa: 'しょっぱいクッキーは好きですか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '16:18', delay: 650, en: 'No way! I’m the club president! Ask me who didn’t eat!', ja: 'まさか！私が部長よ！誰が食べなかったか聞いて！' }],
        choices: [{ labelEn: 'Who didn’t eat the cookies?', labelJa: '誰がクッキーを食べなかったのですか？', nextNodeId: 'yui_info' }]
      },
      yui_info: {
        messages: [{ sender: 'partner', time: '16:18', delay: 750, en: 'Mao and I spat them out right away, but Leo didn’t even take one bite!', ja: 'Maoと私はすぐ吐き出したけど、Leoだけは一口も食べなかったの！' }],
        giveEvidence: 'ev_c17_yui',
        advanceChapter: 2,
        choices: []
      },
      mao_start: {
        messages: [{ sender: 'partner', time: '16:19', delay: 650, en: 'So salty!! I drank three glasses of water! I saw Leo near the sugar shelf before we started.', ja: 'しょっぱすぎ！！お水3杯飲んじゃった！始める前にLeoが砂糖の棚の近くにいたのを見たよ。' }],
        choices: [
          { labelEn: 'Did Leo say anything about the cookies?', labelJa: 'Leoはクッキーについて何か言っていましたか？', nextNodeId: 'mao_ok' },
          { labelEn: 'Did you swap the sugar?', labelJa: 'あなたが砂糖を入れ替えましたか？', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How many cookies did you bake?', labelJa: 'クッキーは何枚焼きましたか？', nextNodeId: 'mao_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mao_wrong: {
        messages: [{ sender: 'partner', time: '16:20', delay: 650, en: 'No! Talk to Leo!', ja: '違うよ！Leoと話してみて！' }],
        choices: [{ labelEn: 'Okay, I will ask Leo.', labelJa: '分かった、Leoに聞いてみる。', nextNodeId: 'mao_ok' }]
      },
      mao_ok: { messages: [{ sender: 'partner', time: '16:20', delay: 650, en: 'Leo smiled and left without eating his own cookies!', ja: 'Leoはニヤッと笑って、自分のクッキーを食べずに帰ろうとしてたよ！' }], choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '16:21', delay: 700, en: 'Me? I had nothing to do with the salt! I ate two of my cookies and they tasted sweet and delicious!', ja: '俺？塩とは無関係だよ！俺は自分のクッキーを2枚食べたけど、甘くて最高に美味しかったぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Liar! Every cookie was salty, and Yui saw you never took a bite!', labelJa: '【証拠突きつけ】嘘つき！全部しょっぱかったのに、Yuiはあなたが一口も食べていないのを見ています！', requiresEvidence: 'ev_c17_yui', nextNodeId: 'leo_cornered' },
          { labelEn: 'Can I have one of your sweet cookies?', labelJa: 'その甘いクッキーを1枚もらえますか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Glad yours tasted good!', labelJa: 'あなたのは美味しくて良かったですね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '16:22', delay: 650, en: 'Haha, yeah, I’m a pro baker!', ja: 'ハハ、だろ？俺はプロの腕前だからな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Every jar had salt, and Yui saw you didn’t eat!', labelJa: '【証拠突きつけ】待て！全部塩だったし、Yuiはあなたが食べていないのを見ています！', requiresEvidence: 'ev_c17_yui', nextNodeId: 'leo_cornered' }
        ]
      },
      leo_cornered: {
        messages: [{ sender: 'partner', time: '16:23', delay: 850, en: 'Busted...!! I thought it would be a funny prank! Please don’t tell the teacher...!', ja: 'バレたか…！！面白いドッキリになると思ったんだよ！先生には言わないでくれ…！' }],
        giveEvidence: 'ev_c17_sweet_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #18 ====================
  {
    id: 'case18',
    code: 'CASE #18',
    levelTag: 'junior',
    title: 'The Spelling Mistake Note',
    difficulty: '🌱 中学英語 (英語力勝負)',
    summary: '生徒会長のロッカーに英語の脅迫メモが入っていた！犯人がメモに書いた「ある英単語のスペルミス」が、容疑者のDMと完全一致！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 175,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Reading threatening note...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking English spelling...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Matching "libary" typo...', transUsed: 0 }
      ]
    },
    hints: [
      '犯人のメモには「図書館（library）」のスペルが間違って "libary"（rが1つ抜けている）と書かれています！',
      '3人の容疑者に「放課後どこにいるか」をチャットで聞いてみましょう。',
      'DMの中で同じスペルミス "libary" を使った人物が真犯人です！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (News Club)' },
      { id: 'jin', name: 'Jin (Class 2-C)' },
      { id: 'sota', name: 'Sota (Class 2-A)' }
    ],
    solution: {
      culpritId: 'jin',
      evidenceId: 'ev_c18_typo',
      truthJa: '真犯人は Jin。脅迫メモと同じスペルミス "libary"（正しくは library）をDMでも使ってしまった。',
      detailedSolutionJa:
        '【真犯人】Jin（2年C組）\n【決定的証拠】"libary" Spelling Match（スペルミスの一致）\n\n【英語の推理ポイント】\n・脅迫メモ：「Bring the money to the libary!」（library の最初の r が抜けて "libary" になっている！）\n・Hana と Sota のDMでは正しく "library" と書かれていました。\n・しかし Jin だけがDMで "I went to the libary" とまったく同じスペルミスをしたため、メモの書き手が Jin であることが証明されました！'
    },
    evidences: {
      ev_c18_note: { id: 'ev_c18_note', title: 'Threatening Note (脅迫メモ)', desc: 'The note says: "Bring the money to the libary!" Notice the spelling mistake: "libary" instead of "library"!', descJa: 'メモには「Bring the money to the libary!」と書かれている（正しくは library のスペルミス！）。', source: 'Officer Bob' },
      ev_c18_typo: { id: 'ev_c18_typo', title: '"libary" Spelling Match (スペルミス一致)', desc: 'Jin typed "libary" in his DM—the exact same spelling mistake as the threatening note!', descJa: 'JinはDMでも "libary" と同じスペルミスをしていた！', source: 'Jin' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'hana', name: 'Hana', role: 'News Club', avatar: '📰', unlocked: true, startNodeId: 'hana_start' },
      { id: 'jin', name: 'Jin', role: 'Class 2-C', avatar: '✏️', unlocked: true, startNodeId: 'jin_start' },
      { id: 'sota', name: 'Sota', role: 'Class 2-A', avatar: '📖', unlocked: true, startNodeId: 'sota_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:10', delay: 600, en: 'Someone put a threatening English note in the student president’s locker!', ja: '生徒会長のロッカーに英語の脅迫メモが入っていた！' },
          { sender: 'partner', time: '16:10', delay: 800, en: 'The note says: "Bring the money to the libary!" Look at the spelling mistake: "libary" (missing an r)!', ja: 'メモには「libaryに金を持ってこい！」とある。スペルミス "libary"（rが抜けている）に注目だ！' }
        ],
        giveEvidence: 'ev_c18_note',
        advanceChapter: 1,
        choices: [
          { labelEn: 'I will message the suspects and check how they spell "library"!', labelJa: '容疑者たちにDMして "library" のスペルを確認します！', nextNodeId: 'bob_ok' },
          { labelEn: '"libary" is the correct spelling!', labelJa: '「libary」は正しいスペルですよ！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s fix the typo on the note.', labelJa: 'メモの誤字を直してあげましょう。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:11', delay: 650, en: 'The correct spelling is "library" (L-I-B-R-A-R-Y)! Ask them where they studied today!', ja: '正しいスペルは "library" だ！今日どこで勉強したか聞いてみてくれ！' }],
        choices: [{ labelEn: 'Got it, checking their spelling now!', labelJa: '了解、スペルをチェックします！', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:11', delay: 600, en: 'Watch their spelling closely!', ja: 'みんなの英単語のスペルをよく見てくれ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '16:12', delay: 650, en: 'I’m in the news club, so I check my spelling carefully!', ja: '私は新聞部だからスペルチェックは完璧よ！' }],
        choices: [
          { labelEn: 'Where did you study after school?', labelJa: '放課後はどこで勉強しましたか？', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you write the note in Japanese?', labelJa: '日本語でメモを書きましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'You spell terribly!', labelJa: 'スペルがひどいですね！', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '16:13', delay: 650, en: 'Excuse me?! Ask me where I studied!', ja: '失礼ね！どこで勉強したか聞いてみなさいよ！' }],
        choices: [{ labelEn: 'Where did you study after school?', labelJa: '放課後はどこで勉強しましたか？', nextNodeId: 'hana_ok' }]
      },
      hana_ok: {
        messages: [{ sender: 'partner', time: '16:13', delay: 700, en: 'I studied quietly in the school library from 15:40 to 16:10.', ja: '15:40から16:10まで学校の図書館（library）で静かに勉強していたわ。' }],
        choices: []
      },
      sota_start: {
        messages: [{ sender: 'partner', time: '16:14', delay: 650, en: 'I didn’t put any note in the locker!', ja: 'ロッカーにメモなんて入れてないよ！' }],
        choices: [
          { labelEn: 'Where did you go after school?', labelJa: '放課後はどこに行きましたか？', nextNodeId: 'sota_ok' },
          { labelEn: 'Did you steal the locker key?', labelJa: 'ロッカーの鍵を盗みましたか？', nextNodeId: 'sota_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you like English?', labelJa: '英語は好きですか？', nextNodeId: 'sota_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sota_wrong: {
        messages: [{ sender: 'partner', time: '16:15', delay: 650, en: 'No! Ask where I went after school!', ja: '違うよ！放課後どこに行ったか聞いて！' }],
        choices: [{ labelEn: 'Where did you go after school?', labelJa: '放課後はどこに行きましたか？', nextNodeId: 'sota_ok' }]
      },
      sota_ok: {
        messages: [{ sender: 'partner', time: '16:15', delay: 700, en: 'I borrowed a book from the library and went straight home!', ja: '図書館（library）で本を借りてすぐ帰ったよ！' }],
        advanceChapter: 2,
        choices: []
      },
      jin_start: {
        messages: [{ sender: 'partner', time: '16:16', delay: 700, en: 'Why are you asking me? I’m innocent!', ja: 'なんで俺に聞くんだよ？俺は無実だぞ！' }],
        choices: [
          { labelEn: 'Where did you go after school today?', labelJa: '今日の放課後はどこへ行きましたか？', nextNodeId: 'jin_typo' },
          { labelEn: 'You have bad handwriting!', labelJa: '字が汚いですね！', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you see Hana?', labelJa: 'Hanaを見ましたか？', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      jin_wrong: {
        messages: [{ sender: 'partner', time: '16:17', delay: 650, en: 'Hey! Ask me where I went after school if you want!', ja: 'おい！放課後どこに行ったか聞けばいいだろ！' }],
        choices: [{ labelEn: 'Where did you go after school?', labelJa: '放課後はどこに行きましたか？', nextNodeId: 'jin_typo' }]
      },
      jin_typo: {
        messages: [{ sender: 'partner', time: '16:17', delay: 800, en: 'I went to the libary to return my comic book, then went home!', ja: '漫画を返しに図書館（libary）に行って、それから帰ったよ！' }],
        giveEvidence: 'ev_c18_typo',
        choices: [
          { labelEn: '[Present Evidence] You spelled "libary" with the EXACT same mistake as the threatening note!', labelJa: '【証拠突きつけ】脅迫メモとまったく同じ "libary" というスペルミスをしましたね！', requiresEvidence: 'ev_c18_typo', nextNodeId: 'jin_cornered' },
          { labelEn: 'What comic book did you read?', labelJa: '何の漫画を読みましたか？', nextNodeId: 'jin_wrong2', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, good spelling!', labelJa: 'なるほど、良いスペルですね！', nextNodeId: 'jin_wrong2', isWrong: true, penaltySec: 10 }
        ]
      },
      jin_wrong2: {
        messages: [{ sender: 'partner', time: '16:18', delay: 650, en: 'Hehe, thanks! Wait—what are you staring at?', ja: 'へへ、だろ？……ん、何を見てるんだ？' }],
        choices: [
          { labelEn: '[Present Evidence] You spelled "libary" just like the threatening note!', labelJa: '【証拠突きつけ】脅迫メモとまったく同じ "libary" というスペルミスをしています！', requiresEvidence: 'ev_c18_typo', nextNodeId: 'jin_cornered' }
        ]
      },
      jin_cornered: {
        messages: [{ sender: 'partner', time: '16:19', delay: 850, en: 'Wait... "libary" is wrong?! No way! I thought I was so smart writing in English...!', ja: 'えっ…"libary" って間違いなの！？嘘だろ！英語で書けばバレないと思ったのに…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #19 ====================
  {
    id: 'case19',
    code: 'CASE #19',
    levelTag: 'junior',
    title: 'The Rainy Day Footprints',
    difficulty: '🌱 中学英語 (標準)',
    summary: '雨の日に職員室からカメラが盗まれた！外に続いていた「濡れた靴跡の向き」から、外から侵入したのか中から出たのかを見抜け！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Rookie)',
      targetSeconds: 175,
      transCount: 0,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking footprint direction...', transUsed: 0 },
        { atSec: 65, chapter: 2, status: 'Checking indoor vs outdoor alibis...', transUsed: 0 },
        { atSec: 125, chapter: 3, status: 'Exposing outgoing footprints...', transUsed: 0 }
      ]
    },
    hints: [
      '雨の日に外から歩いてくると、廊下に「濡れた足跡」がつきます。',
      'しかし今回は、玄関のマットから「外に向かって（going OUTSIDE）」足跡が薄くなっていました！つまり「校舎の中にいた誰か」が雨の靴を履いて外へ逃げたか、玄関で靴を濡らして外に出たのです。',
      'Kou は「ずっと外にいて、後から戻ってきた」と言いますが、外から戻ったなら足跡は「中（inside）」に向かっているはずです！'
    ],
    suspects: [
      { id: 'yuna', name: 'Yuna (Photo Club)' },
      { id: 'haruto', name: 'Haruto (Student)' },
      { id: 'kou', name: 'Kou (Delivery Helper)' }
    ],
    solution: {
      culpritId: 'kou',
      evidenceId: 'ev_c19_direction',
      truthJa: '真犯人は Kou。「外から校舎に入ってきた」と嘘をついたが、玄関の濡れた足跡は「内から外」に向かっていた。',
      detailedSolutionJa:
        '【真犯人】Kou（配達手伝い）\n【決定的証拠】Footprint Direction（足跡の向き）\n\n【事件タイムライン】\n・16:30：職員室からカメラが盗まれる。\n・玄関の床：濡れた足跡が校舎の中から外（toward the outside）へ向かってついていた（徐々に乾いて薄くなっている）。\n・Kou（クロ）：「雨の中ずっと外にいて、16:35に外から校舎に入った」と嘘をついたが、それなら足跡は外から中（inside）へ向かうはず。実際は中に潜んでいたKouが外へ逃げ出した証拠でした！'
    },
    evidences: {
      ev_c19_prints: { id: 'ev_c19_prints', title: 'Wet Footprints (濡れた足跡の向き)', desc: 'Wet footprints at the entrance point OUTWARD (from inside to outside)!', descJa: '玄関の濡れた足跡は「校舎の中から外（outward）」に向かってついている！', source: 'Officer Bob' },
      ev_c19_yuna: { id: 'ev_c19_yuna', title: 'Yuna’s Photo Log (撮影記録)', desc: 'Yuna was taking photos inside the gym with 15 students.', descJa: 'Yunaは体育館で生徒15人と写真撮影中だった。', source: 'Yuna' },
      ev_c19_direction: { id: 'ev_c19_direction', title: 'Direction Lie (向きの嘘)', desc: 'Kou claimed he walked IN from outside, which contradicts the footprints going OUTWARD!', descJa: 'Kouは「外から入った」と嘘をついたが、足跡は「外向き」だった！', source: 'Kou' }
    },
    rooms: [
      { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
      { id: 'yuna', name: 'Yuna', role: 'Photo Club', avatar: '📷', unlocked: true, startNodeId: 'yuna_start' },
      { id: 'haruto', name: 'Haruto', role: 'Student', avatar: '☔', unlocked: true, startNodeId: 'haruto_start' },
      { id: 'kou', name: 'Kou', role: 'Delivery Helper', avatar: '📦', unlocked: true, startNodeId: 'kou_start' }
    ],
    nodes: {
      bob_start: {
        messages: [
          { sender: 'partner', time: '16:45', delay: 600, en: 'A school camera was stolen from the teachers’ room at 16:30 in the rain!', ja: '雨の16:30に職員室から学校のカメラが盗まれた！' },
          { sender: 'partner', time: '16:45', delay: 750, en: 'We found wet footprints at the entrance—and they go from INSIDE to OUTSIDE!', ja: '玄関に濡れた足跡があったが、それは「中から外（OUTSIDE）」へ向かっているぞ！' }
        ],
        giveEvidence: 'ev_c19_prints',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So the thief was ALREADY inside and ran OUT!', labelJa: 'つまり犯人は最初から校舎内にいて、外へ逃げたんですね！', nextNodeId: 'bob_ok' },
          { labelEn: 'The thief walked IN from outside!', labelJa: '犯人は外から中に入ってきたんですよ！', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the thief walked backwards.', labelJa: '犯人が後ろ向きに歩いたのかも。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      bob_wrong: {
        messages: [{ sender: 'partner', time: '16:46', delay: 650, en: 'Look at the shoe direction! The toes point OUTSIDE! Question Yuna, Haruto, and Kou.', ja: '靴の向きを見ろ！つま先が外を向いているんだ！Yuna、Haruto、Kouに聞いてくれ。' }],
        choices: [{ labelEn: 'Got it, asking them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'bob_ok' }]
      },
      bob_ok: { messages: [{ sender: 'partner', time: '16:46', delay: 600, en: 'Find out who lies about coming in from outside!', ja: '「外から入ってきた」と嘘をつく人物を探してくれ！' }], choices: [] },
      yuna_start: {
        messages: [{ sender: 'partner', time: '16:47', delay: 650, en: 'I was taking club photos in the gym from 16:00 to 16:40 with 15 students!', ja: '16:00から16:40まで体育館で15人の生徒と部活の写真を撮っていたわ！' }],
        choices: [
          { labelEn: 'Did you see anyone near the entrance?', labelJa: '玄関の近くで誰か見ましたか？', nextNodeId: 'yuna_ok' },
          { labelEn: 'Did you steal your own camera?', labelJa: '自分のカメラを盗みましたか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are your shoes wet?', labelJa: '靴は濡れていますか？', nextNodeId: 'yuna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuna_wrong: {
        messages: [{ sender: 'partner', time: '16:48', delay: 650, en: 'No! Check Haruto’s message!', ja: '違うわ！Harutoに聞いてみて！' }],
        choices: [{ labelEn: 'Okay, I will ask Haruto.', labelJa: '分かった、Harutoに聞いてみる。', nextNodeId: 'yuna_ok' }]
      },
      yuna_ok: { messages: [{ sender: 'partner', time: '16:48', delay: 650, en: 'Haruto saw someone running out into the rain at 16:32!', ja: 'Harutoが16:32に誰かが雨の中へ走り出すのを見たって言ってたわ！' }], giveEvidence: 'ev_c19_yuna', choices: [] },
      haruto_start: {
        messages: [{ sender: 'partner', time: '16:49', delay: 650, en: 'I was waiting for my mom at the school gate with my umbrella at 16:32.', ja: '16:32に校門で傘をさしてお母さんを待っていたんだ。' }],
        choices: [
          { labelEn: 'Who ran out of the entrance at 16:32?', labelJa: '16:32に玄関から走り出たのは誰ですか？', nextNodeId: 'haruto_saw' },
          { labelEn: 'Did you walk inside with wet shoes?', labelJa: '濡れた靴で校舎に入りましたか？', nextNodeId: 'haruto_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is your umbrella?', labelJa: '傘は何色ですか？', nextNodeId: 'haruto_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      haruto_wrong: {
        messages: [{ sender: 'partner', time: '16:50', delay: 650, en: 'I stayed outside! Ask me who ran out!', ja: 'ずっと外にいたよ！誰が走り出たか聞いてくれ！' }],
        choices: [{ labelEn: 'Who ran out at 16:32?', labelJa: '16:32に誰が走り出ましたか？', nextNodeId: 'haruto_saw' }]
      },
      haruto_saw: {
        messages: [{ sender: 'partner', time: '16:50', delay: 750, en: 'I saw Kou running OUT of the entrance into the rain at 16:32 holding a box!', ja: '16:32にKouが箱を抱えて玄関から雨の中へ走り出すのを見たよ！' }],
        advanceChapter: 2,
        choices: []
      },
      kou_start: {
        messages: [{ sender: 'partner', time: '16:51', delay: 700, en: 'I wasn’t inside the school at 16:30! I just walked IN from the rainy street at 16:35! Look at my wet footprints!', ja: '16:30に校舎の中になんかいなかったぞ！16:35に雨の道から「中に入った」だけだ！俺の濡れた足跡を見ろよ！' }],
        choices: [
          { labelEn: '[Present Evidence] The wet footprints point OUTWARD, not inward! You didn’t walk in—you ran OUT!', labelJa: '【証拠突きつけ】濡れた足跡は中向きではなく「外向き」です！外から入ったのではなく、中から外へ逃げたんですね！', requiresEvidence: 'ev_c19_prints', nextNodeId: 'kou_cornered' },
          { labelEn: 'What was inside your box?', labelJa: '箱の中身は何でしたか？', nextNodeId: 'kou_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, sorry for suspecting you!', labelJa: 'すみません、疑ってしまいました！', nextNodeId: 'kou_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      kou_wrong: {
        messages: [{ sender: 'partner', time: '16:52', delay: 650, en: 'Just delivery papers! See ya!', ja: 'ただの配達書類だよ！じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The footprints go OUTWARD! You lied about walking in!', labelJa: '【証拠突きつけ】待て！足跡は「外向き」だ！外から入ったというのは嘘だな！', requiresEvidence: 'ev_c19_prints', nextNodeId: 'kou_cornered' }
        ]
      },
      kou_cornered: {
        messages: [{ sender: 'partner', time: '16:53', delay: 850, en: 'Outward?! Oh no... I hid inside the school and ran out with the camera in my box...!', ja: '外向き！？しまった…校舎の中に隠れて、箱にカメラを入れて走り出したんだ…！' }],
        giveEvidence: 'ev_c19_direction',
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

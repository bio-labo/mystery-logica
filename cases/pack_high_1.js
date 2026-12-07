// =========================================================
// PACK: High School Pack 1 (CASE #20 - CASE #29)
// 高校標準レベル 10事件パック
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #20 ====================
  {
    id: 'case20',
    code: 'CASE #20',
    levelTag: 'high',
    title: 'The Inverted Selfie',
    difficulty: '📘 高校標準 (鏡・反転トリック)',
    summary: '写真部室からカメラ機材が盗まれた！容疑者がアリバイとして提出した「鏡越しの自撮り写真」に潜む違和感を見抜け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 210,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Inspecting darkroom theft...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking selfie mirror reflection...', transUsed: 1 },
        { atSec: 150, chapter: 3, status: 'Exposing unmirrored sign trick...', transUsed: 1 }
      ]
    },
    hints: [
      'Det. Miller の情報：鏡（mirror）に映った時計や文字は「左右反転」して写るはずです。',
      'Kaito が送ってきたアリバイ写真では、背後のカフェの看板文字 "OPEN" が反転せずに普通に読めてしまいます！',
      'つまり Kaito の写真は鏡越しに撮った最新の自撮りではなく、別の日に他人から送られた画像（または編集した偽造写真）です！さらに Ryo が現場で Kaito を目撃しています。'
    ],
    suspects: [
      { id: 'ryo', name: 'Ryo (Photo Club)' },
      { id: 'erika', name: 'Erika (2nd Year)' },
      { id: 'kaito', name: 'Kaito (3rd Year)' }
    ],
    solution: {
      culpritId: 'kaito',
      evidenceId: 'ev_c20_mirror',
      truthJa: '真犯人は Kaito。鏡越しの自撮り写真をアリバイに出したが、背景の文字が左右反転しておらず偽造がバレた。',
      detailedSolutionJa:
        '【真犯人】Kaito（3年生）\n【決定的証拠】Unmirrored Cafe Sign（反転していない看板文字）\n\n【事件の詳しい解説】\n・18:10に写真部室から望遠レンズが盗まれました。\n・Kaito は「18:10にカフェの鏡の前で撮った自撮り」をアリバイとして提出。\n・しかし写真内の背景にある看板 "OPEN" の文字が左右反転せず普通に読める状態でした。鏡に映った文字は必ず左右反転するため、アリバイ写真は別の状況で加工・用意された偽物だと判明しました！'
    },
    evidences: {
      ev_c20_lens: { id: 'ev_c20_lens', title: 'Stolen Telephoto Lens (望遠レンズ盗難)', desc: 'A $2,000 lens was stolen from the photo club room at 18:10.', descJa: '18:10に写真部室から高価な望遠レンズが盗まれた。', source: 'Det. Miller' },
      ev_c20_ryo: { id: 'ev_c20_ryo', title: 'Ryo’s Witness (Ryoの目撃)', desc: 'Ryo saw Kaito near the darkroom at 18:08 holding a padded camera bag.', descJa: 'Ryoは18:08に暗室付近でカメラバッグを持つKaitoを目撃した。', source: 'Ryo' },
      ev_c20_mirror: { id: 'ev_c20_mirror', title: 'Unmirrored Sign (反転していない看板)', desc: 'Kaito’s "mirror selfie" shows the cafe sign "OPEN" reading normally instead of reversed!', descJa: 'Kaitoの「鏡越し自撮り」に映る "OPEN" の文字が左右反転していなかった！', source: 'Kaito' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'ryo', name: 'Ryo', role: 'Photo Club', avatar: '📷', unlocked: true, startNodeId: 'ryo_start' },
      { id: 'erika', name: 'Erika', role: '2nd Year', avatar: '🎞️', unlocked: true, startNodeId: 'erika_start' },
      { id: 'kaito', name: 'Kaito', role: '3rd Year', avatar: '🤳', unlocked: true, startNodeId: 'kaito_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '18:35', delay: 600, en: 'A $2,000 telephoto lens vanished from the photo club room at 18:10.', ja: '18:10に写真部室から2,000ドルの望遠レンズが消えた。' },
          { sender: 'partner', time: '18:35', delay: 800, en: 'Carefully check any "alibi photos" the suspects send you—watch out for mirror reflections!', ja: '容疑者が送ってくる「アリバイ写真」を注意深く見てくれ——鏡の反射（左右反転）に気をつけるんだ！' }
        ],
        giveEvidence: 'ev_c20_lens',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! Text in a mirror must appear backwards.', labelJa: '了解！鏡の中の文字は左右反転して映るはずですね。', nextNodeId: 'miller_ok' },
          { labelEn: 'Cameras automatically delete stolen items.', labelJa: 'カメラは盗品を自動削除しますよね。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s arrest Erika immediately.', labelJa: '今すぐErikaを逮捕しましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '18:36', delay: 650, en: 'Focus! Talk to Ryo, Erika, and Kaito first.', ja: '集中してくれ！まずRyo、Erika、Kaitoに話を聞くんだ。' }],
        choices: [{ labelEn: 'Starting interviews now.', labelJa: '聞き込みを始めます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '18:36', delay: 600, en: 'Inspect their photo alibis closely!', ja: 'アリバイ写真を細かく検証してくれ！' }], choices: [] },
      ryo_start: {
        messages: [{ sender: 'partner', time: '18:37', delay: 650, en: 'I was developing film in the darkroom until 18:05, then went to the restroom.', ja: '18:05まで暗室で現像して、そのあとトイレに行っていたよ。' }],
        choices: [
          { labelEn: 'Did you see anyone near the club room at 18:08?', labelJa: '18:08頃に部室付近で誰か見ましたか？', nextNodeId: 'ryo_saw' },
          { labelEn: 'Did you sell the lens online?', labelJa: 'レンズをネットに出品しましたか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why is the darkroom dark?', labelJa: 'なぜ暗室は暗いのですか？', nextNodeId: 'ryo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ryo_wrong: {
        messages: [{ sender: 'partner', time: '18:38', delay: 650, en: 'Seriously? Ask me who I saw at 18:08!', ja: '本気か？18:08に誰を見たか聞いてくれよ！' }],
        choices: [{ labelEn: 'Who did you see at 18:08?', labelJa: '18:08に誰を見ましたか？', nextNodeId: 'ryo_saw' }]
      },
      ryo_saw: {
        messages: [{ sender: 'partner', time: '18:38', delay: 750, en: 'I saw Kaito walking out of the club room at 18:08 holding a padded camera bag!', ja: '18:08にKaitoが緩衝材入りのカメラバッグを持って部室から出てくるのを見たよ！' }],
        giveEvidence: 'ev_c20_ryo',
        advanceChapter: 2,
        choices: []
      },
      erika_start: {
        messages: [{ sender: 'partner', time: '18:39', delay: 650, en: 'I was at cram school from 18:00 to 19:00. My teacher can confirm it.', ja: '18:00から19:00まで塾にいました。先生も証明できます。' }],
        choices: [
          { labelEn: 'Did Kaito say anything about needing money?', labelJa: 'Kaitoはお金が必要だと言っていましたか？', nextNodeId: 'erika_ok' },
          { labelEn: 'Did you take a mirror selfie?', labelJa: '鏡越しに自撮りをしましたか？', nextNodeId: 'erika_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Do you own a $2,000 lens?', labelJa: '2,000ドルのレンズを持っていますか？', nextNodeId: 'erika_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      erika_wrong: {
        messages: [{ sender: 'partner', time: '18:40', delay: 650, en: 'No! Ask about Kaito!', ja: '違います！Kaitoについて聞いてください！' }],
        choices: [{ labelEn: 'Did Kaito have money trouble?', labelJa: 'Kaitoはお金に困っていましたか？', nextNodeId: 'erika_ok' }]
      },
      erika_ok: { messages: [{ sender: 'partner', time: '18:40', delay: 650, en: 'Yes, Kaito said he owed money for a new gaming PC!', ja: 'はい、Kaitoは新しいゲーミングPCの支払いに困っていると言っていました！' }], choices: [] },
      kaito_start: {
        messages: [{ sender: 'partner', time: '18:41', delay: 750, en: 'I wasn’t at school at 18:10! Look at this mirror selfie I took at Star Cafe at 18:10—you can even see the "OPEN" sign reading normally behind me!', ja: '18:10に学校になんかいなかったぞ！18:10にスターカフェの鏡の前で撮った自撮りを見ろ——後ろの "OPEN" の看板も読めるだろ！' }],
        choices: [
          { labelEn: '[Present Logic] In a real mirror selfie, "OPEN" would be reversed! That photo is fake, and Ryo saw you at 18:08!', labelJa: '【論理突きつけ】本物の鏡自撮りなら "OPEN" は左右反転するはずです！写真は偽造で、18:08に目撃されています！', requiresEvidence: 'ev_c20_ryo', nextNodeId: 'kaito_cornered' },
          { labelEn: 'What did you order at Star Cafe?', labelJa: 'スターカフェで何を注文しましたか？', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Nice selfie! Clear alibi.', labelJa: 'いい自撮りですね！完璧なアリバイだ。', nextNodeId: 'kaito_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      kaito_wrong: {
        messages: [{ sender: 'partner', time: '18:42', delay: 650, en: 'Right? Totally innocent!', ja: 'だろ？完全に無実さ！' }],
        choices: [
          { labelEn: '[Present Logic] Wait! "OPEN" isn’t reversed in your "mirror" selfie! You faked it!', labelJa: '【論理突きつけ】待て！鏡の自撮りなのに "OPEN" が反転していない！偽造だな！', requiresEvidence: 'ev_c20_ryo', nextNodeId: 'kaito_cornered' }
        ]
      },
      kaito_cornered: {
        messages: [{ sender: 'partner', time: '18:43', delay: 850, en: 'W-What?! I forgot to flip the text when I edited my old photo...!! Fine, I took the lens...!', ja: 'な、なんだと！？古い写真を加工した時、文字を反転させるのを忘れた…！！分かった、俺がレンズを盗んだ…！' }],
        giveEvidence: 'ev_c20_mirror',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #21 ====================
  {
    id: 'case21',
    code: 'CASE #21',
    levelTag: 'high',
    title: 'Deadline at the Newspaper Club',
    difficulty: '📘 高校標準 (ファイル時刻の罠)',
    summary: '新聞部の記事データが何者かに削除された！19:00にPCの電源が落とされたはずなのに、USBの更新時刻が「19:20」になっている謎を解け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 215,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking server shutdown time...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Inspecting USB timestamps...', transUsed: 1 },
        { atSec: 150, chapter: 3, status: 'Exposing 19:20 home save...', transUsed: 1 }
      ]
    },
    hints: [
      '部室のPCは19:00に学校の電源管理で強制シャットダウンされました。',
      'Natsuki から USBメモリのファイル更新時刻（modified timestamp）を確認しましょう。',
      'Sho の USB内のファイルは「19:20」に更新されています。19:00に電源が切れた部室PCで「18:55に保存した」という主張との矛盾を突きつけましょう！'
    ],
    suspects: [
      { id: 'natsuki', name: 'Natsuki (Chief Editor)' },
      { id: 'sho', name: 'Sho (Layout Staff)' },
      { id: 'kenji', name: 'Kenji (Photographer)' }
    ],
    solution: {
      culpritId: 'sho',
      evidenceId: 'ev_c21_usb_log',
      truthJa: '真犯人は Sho。19:00に部室が停電した後に自分のPCでデータを書き換えており、USBの19:20のタイムスタンプと矛盾した。',
      detailedSolutionJa:
        '【真犯人】Sho（レイアウト担当）\n【決定的証拠】USB Modified Timestamp（USB更新時刻 19:20）\n\n【事件タイムライン】\n・18:55：記事データが部室PCで正常に保存される。\n・19:00：校舎の自動電源オフにより、部室PCが完全停止。\n・19:20：ShoのUSBメモリに、改ざんされた記事ファイルが保存される。\n\n【なぜShoの嘘がバレたのか？】\nShoは「18:55に部室PCでコピーしてすぐ帰宅した」と主張しましたが、USB内のファイル更新時刻は「19:20」でした。19:00に電源が落ちた部室PCでは不可能なため、19:20に自宅PCで記事を削除・改ざんした犯行が確定しました！'
    },
    evidences: {
      ev_c21_power: { id: 'ev_c21_power', title: 'Auto-Shutdown Log (電源停止ログ)', desc: 'All club room PCs automatically shut down at 19:00 sharp.', descJa: '部室のPCは毎日19:00きっかりに自動で電源が切れる。', source: 'Det. Miller' },
      ev_c21_usb_log: { id: 'ev_c21_usb_log', title: 'USB Timestamp 19:20 (USB更新時刻)', desc: 'The corrupted file on Sho’s USB was saved at 19:20—20 minutes AFTER the club PC shut down!', descJa: 'ShoのUSB内の破損ファイルは、部室PCが電源オフになった20分後の「19:20」に保存されていた！', source: 'Natsuki' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'natsuki', name: 'Natsuki', role: 'Chief Editor', avatar: '📰', unlocked: true, startNodeId: 'natsuki_start' },
      { id: 'kenji', name: 'Kenji', role: 'Photographer', avatar: '📸', unlocked: true, startNodeId: 'kenji_start' },
      { id: 'sho', name: 'Sho', role: 'Layout Staff', avatar: '💾', unlocked: true, startNodeId: 'sho_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:00', delay: 600, en: 'The Newspaper Club’s special article was wiped and replaced with corrupted data!', ja: '新聞部の特集記事データが消去され、破損データにすり替えられた！' },
          { sender: 'partner', time: '20:00', delay: 800, en: 'Crucial fact: The school cuts power to all club room PCs at 19:00 sharp.', ja: '重要な事実：学校は毎日19:00きっかりに部室PCの電源を強制オフにするぞ。' }
        ],
        giveEvidence: 'ev_c21_power',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So no file could be saved on a club PC after 19:00!', labelJa: 'つまり19:00以降は部室PCでファイルを保存できないですね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the PC turned itself back on.', labelJa: 'PCが勝手についたのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s blame Natsuki right away.', labelJa: 'すぐにNatsukiを犯人にしましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:01', delay: 650, en: 'No! Check the file timestamps with the club members.', ja: '違う！部員たちにファイルのタイムスタンプを確認するんだ。' }],
        choices: [{ labelEn: 'Understood, questioning them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:01', delay: 600, en: 'Talk to Natsuki, Kenji, and Sho!', ja: 'Natsuki、Kenji、Shoに話を聞いてくれ！' }], choices: [] },
      natsuki_start: {
        messages: [{ sender: 'partner', time: '20:02', delay: 650, en: 'I left at 18:50, and the article was fine! Wait—I just checked the backup USB logs.', ja: '私は18:50に帰った時は記事は無事だったわ！待って…今バックアップUSBのログを確認したの。' }],
        choices: [
          { labelEn: 'What did the USB timestamp show?', labelJa: 'USBのタイムスタンプは何時になっていましたか？', nextNodeId: 'natsuki_log' },
          { labelEn: 'Did you delete your own article?', labelJa: '自分で記事を消しましたか？', nextNodeId: 'natsuki_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you leave at 18:50?', labelJa: 'なぜ18:50に帰ったのですか？', nextNodeId: 'natsuki_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      natsuki_wrong: {
        messages: [{ sender: 'partner', time: '20:03', delay: 650, en: 'Never! Ask me about the USB timestamp!', ja: '絶対に違うわ！USBのタイムスタンプについて聞いて！' }],
        choices: [{ labelEn: 'What did the USB timestamp show?', labelJa: 'USBのタイムスタンプは何時でしたか？', nextNodeId: 'natsuki_log' }]
      },
      natsuki_log: {
        messages: [{ sender: 'partner', time: '20:03', delay: 800, en: 'The corrupted file on Sho’s USB drive has a "last modified" timestamp of 19:20!', ja: 'ShoのUSBメモリにある破損ファイルの「最終更新時刻」が 19:20 になっていたわ！' }],
        giveEvidence: 'ev_c21_usb_log',
        advanceChapter: 2,
        choices: []
      },
      kenji_start: {
        messages: [{ sender: 'partner', time: '20:04', delay: 650, en: 'I handed my photos to Sho at 18:45 and went home. Sho seemed angry about his name being cut from the front page.', ja: '18:45にShoに写真を渡して帰宅したよ。Shoは1面から自分の名前が外されたことに怒っていたな。' }],
        choices: [
          { labelEn: 'Did Sho take a USB drive home?', labelJa: 'ShoはUSBメモリを家に持ち帰りましたか？', nextNodeId: 'kenji_ok' },
          { labelEn: 'Did you delete the photos?', labelJa: '写真を消しましたか？', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What camera do you use?', labelJa: '何のカメラを使っていますか？', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kenji_wrong: {
        messages: [{ sender: 'partner', time: '20:05', delay: 650, en: 'No! Ask about Sho’s USB!', ja: '違うよ！ShoのUSBについて聞いてくれ！' }],
        choices: [{ labelEn: 'Did Sho take the USB home?', labelJa: 'ShoはUSBを持ち帰りましたか？', nextNodeId: 'kenji_ok' }]
      },
      kenji_ok: { messages: [{ sender: 'partner', time: '20:05', delay: 650, en: 'Yes, Sho put the USB in his pocket at 18:55!', ja: 'ああ、Shoは18:55にポケットにUSBを入れて帰ったよ！' }], choices: [] },
      sho_start: {
        messages: [{ sender: 'partner', time: '20:06', delay: 700, en: 'I copied the file onto my USB at 18:55 on the club PC and went straight to bed! I didn’t touch it after 19:00!', ja: '18:55に部室PCでUSBにコピーして、そのまま寝たんだ！19:00以降は一切触っていない！' }],
        choices: [
          { labelEn: '[Present Evidence] Your USB file was modified at 19:20—20 minutes AFTER the club PC shut down!', labelJa: '【証拠突きつけ】USBのファイルは部室PCが電源オフになった20分後の「19:20」に更新されています！', requiresEvidence: 'ev_c21_usb_log', nextNodeId: 'sho_cornered' },
          { labelEn: 'Did you sleep well?', labelJa: 'よく眠れましたか？', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, the club PC must have glitched!', labelJa: 'なるほど、部室PCのバグですね！', nextNodeId: 'sho_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      sho_wrong: {
        messages: [{ sender: 'partner', time: '20:07', delay: 650, en: 'Yeah, total PC glitch! Leave me alone.', ja: 'そう、ただのバグさ！放っておいてくれ。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It was modified at 19:20 on YOUR home PC!', labelJa: '【証拠突きつけ】待て！19:20に自宅のPCで書き換えたんだな！', requiresEvidence: 'ev_c21_usb_log', nextNodeId: 'sho_cornered' }
        ]
      },
      sho_cornered: {
        messages: [{ sender: 'partner', time: '20:08', delay: 850, en: 'Crap...! I forgot Windows updates the timestamp when you overwrite it at home...!', ja: 'くそっ…！自宅で上書き保存したらタイムスタンプが更新されるのを忘れてた…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #22 ====================
  {
    id: 'case22',
    code: 'CASE #22',
    levelTag: 'high',
    title: 'The Locked Greenhouse',
    difficulty: '📘 高校標準 (スプリンクラーの罠)',
    summary: '植物園の温室から希少な蘭が盗まれた！「18:10に温室を見回った」と言う警備員だが、18:00に作動したスプリンクラーに濡れていない矛盾を見抜け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking sprinkler timer...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning greenhouse staff...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing dry uniform lie...', transUsed: 1 }
      ]
    },
    hints: [
      '植物園の自動スプリンクラーは「18:00〜18:15」の間、温室全体に激しい霧雨を噴射します。',
      'もし本当に18:10に温室へ入っていたなら、服も靴もびしょ濡れになるはずです！',
      'Julian は「18:10に温室へ見回りに行った」と言いますが、なぜ服が完全に乾いていたのでしょうか？実はスプリンクラーが作動する「前（17:50）」に盗んで逃げていたのです！'
    ],
    suspects: [
      { id: 'clara', name: 'Clara (Botanist)' },
      { id: 'julian', name: 'Julian (Security Guard)' },
      { id: 'maya', name: 'Maya (Intern)' }
    ],
    solution: {
      culpritId: 'julian',
      evidenceId: 'ev_c22_dry_coat',
      truthJa: '真犯人は警備員の Julian。18:10に温室を見回ったと嘘をついたが、18:00〜18:15に作動するスプリンクラーで濡れていなかった。',
      detailedSolutionJa:
        '【真犯人】Julian（警備員）\n【決定的証拠】Dry Uniform at 18:15（乾いた制服）\n\n【事件の詳しい解説】\n・17:50頃、Julianがスプリンクラー作動前に希少な蘭を盗み出す。\n・18:00〜18:15：温室の自動スプリンクラーが15分間噴射。\n・Julianは「18:10に温室を見回った時は異常なかった！」とアリバイを主張しましたが、18:10に入っていれば制服がびしょ濡れになるはず。18:15時点で制服が完全に乾いていたことから、見回りの嘘がバレました。'
    },
    evidences: {
      ev_c22_sprinkler: { id: 'ev_c22_sprinkler', title: 'Sprinkler Timer (自動散水記録)', desc: 'High-pressure sprinklers sprayed the entire greenhouse continuously from 18:00 to 18:15.', descJa: '18:00〜18:15の間、温室全体に高圧スプリンクラーが噴射され続けていた。', source: 'Det. Miller' },
      ev_c22_dry_coat: { id: 'ev_c22_dry_coat', title: 'Dry Uniform (乾いた制服)', desc: 'Maya noticed Julian’s uniform was completely dry at 18:15, despite his claim that he entered at 18:10.', descJa: 'Mayaは18:15時点でJulianの制服が完全に乾いているのに気づいた！', source: 'Maya' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'clara', name: 'Clara', role: 'Botanist', avatar: '🌺', unlocked: true, startNodeId: 'clara_start' },
      { id: 'maya', name: 'Maya', role: 'Intern', avatar: '🌱', unlocked: true, startNodeId: 'maya_start' },
      { id: 'julian', name: 'Julian', role: 'Security Guard', avatar: '🔦', unlocked: true, startNodeId: 'julian_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '18:30', delay: 600, en: 'A rare golden orchid worth $10,000 was stolen from the Botanical Greenhouse!', ja: '植物園の温室から1万ドルの希少な黄金の蘭が盗まれた！' },
          { sender: 'partner', time: '18:30', delay: 800, en: 'Note: The automatic sprinklers soak the entire greenhouse from 18:00 to 18:15 every evening.', ja: '注目点：毎晩 18:00〜18:15 の間、自動スプリンクラーが温室全体をびしょ濡れにするぞ。' }
        ],
        giveEvidence: 'ev_c22_sprinkler',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Anyone inside between 18:00 and 18:15 would get soaked!', labelJa: '18:00〜18:15に中にいた人はびしょ濡れになるはずですね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the thief used a golden umbrella.', labelJa: '犯人は黄金の傘を使ったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Clara immediately!', labelJa: '今すぐClaraを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '18:31', delay: 650, en: 'No umbrella fits through those tight flower rows! Question Clara, Maya, and Julian.', ja: '狭い花の通路で傘は差せない！Clara、Maya、Julianに聞いてくれ。' }],
        choices: [{ labelEn: 'Got it, questioning them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '18:31', delay: 600, en: 'Check who lies about entering at 18:10!', ja: '18:10に温室へ入ったと嘘をつく人物を探せ！' }], choices: [] },
      clara_start: {
        messages: [{ sender: 'partner', time: '18:32', delay: 650, en: 'I left the greenhouse at 17:45 to attend a meeting in the main building.', ja: '本館の会議に出るため17:45に温室を出ました。' }],
        choices: [
          { labelEn: 'Who was on guard duty around 18:00?', labelJa: '18:00頃の警備担当は誰でしたか？', nextNodeId: 'clara_ok' },
          { labelEn: 'Did you steal the orchid?', labelJa: '蘭を盗みましたか？', nextNodeId: 'clara_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How do you grow orchids?', labelJa: '蘭はどうやって育てますか？', nextNodeId: 'clara_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      clara_wrong: {
        messages: [{ sender: 'partner', time: '18:33', delay: 650, en: 'No! Julian was supposed to patrol at 18:10.', ja: '違います！18:10の見回りはJulianの担当でした。' }],
        choices: [{ labelEn: 'Got it, thank you.', labelJa: '了解、ありがとう。', nextNodeId: 'clara_ok' }]
      },
      clara_ok: { messages: [{ sender: 'partner', time: '18:33', delay: 650, en: 'Julian was on patrol duty around 18:00.', ja: '18:00頃の警備はJulianでしたよ。' }], choices: [] },
      maya_start: {
        messages: [{ sender: 'partner', time: '18:34', delay: 650, en: 'I was sorting seeds in the office next door and saw Julian at 18:15!', ja: '隣の事務室で種を仕分けしていて、18:15にJulianを見ました！' }],
        choices: [
          { labelEn: 'Was Julian wet when you saw him at 18:15?', labelJa: '18:15に見た時、Julianは濡れていましたか？', nextNodeId: 'maya_saw' },
          { labelEn: 'Did you turn off the sprinklers?', labelJa: 'スプリンクラーを止めましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where did you hide the orchid?', labelJa: '蘭をどこに隠しましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '18:35', delay: 650, en: 'No! Ask me if Julian was wet or dry!', ja: '違います！Julianが濡れていたか乾いていたか聞いてください！' }],
        choices: [{ labelEn: 'Was Julian wet or dry at 18:15?', labelJa: '18:15にJulianは濡れていましたか？', nextNodeId: 'maya_saw' }]
      },
      maya_saw: {
        messages: [{ sender: 'partner', time: '18:35', delay: 750, en: 'His uniform was completely DRY at 18:15! Not a single drop of water on him!', ja: '18:15時点で彼の制服は完全に乾いていました！水滴一つついていませんでしたよ！' }],
        giveEvidence: 'ev_c22_dry_coat',
        advanceChapter: 2,
        choices: []
      },
      julian_start: {
        messages: [{ sender: 'partner', time: '18:36', delay: 700, en: 'I patrolled inside the greenhouse at 18:10, and the orchid was still there! Then I walked out at 18:15.', ja: '18:10に温室の中を見回った時は蘭はまだあったぞ！そして18:15に出たんだ。' }],
        choices: [
          { labelEn: '[Present Evidence] The sprinklers run from 18:00 to 18:15! Yet your uniform was 100% dry at 18:15!', labelJa: '【証拠突きつけ】18:00〜18:15はスプリンクラー作動中です！なのに18:15に制服が完全に乾いていました！', requiresEvidence: 'ev_c22_dry_coat', nextNodeId: 'julian_cornered' },
          { labelEn: 'Did you enjoy the mist?', labelJa: 'ミストは気持ちよかったですか？', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Good patrol work!', labelJa: '見回りお疲れ様です！', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      julian_wrong: {
        messages: [{ sender: 'partner', time: '18:37', delay: 650, en: 'Just doing my job!', ja: '当然の仕事さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Why was your uniform dry if you entered at 18:10 during sprinklers?!', labelJa: '【証拠突きつけ】待て！スプリンクラー中の18:10に入ったのになぜ制服が乾いているんだ！？', requiresEvidence: 'ev_c22_dry_coat', nextNodeId: 'julian_cornered' }
        ]
      },
      julian_cornered: {
        messages: [{ sender: 'partner', time: '18:38', delay: 850, en: 'Darn it... I forgot about the automatic timer! I stole the orchid at 17:50 before it turned on...!', ja: 'くそっ…自動タイマーのことを忘れてた！作動前の17:50に蘭を盗んだんだ…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #23 ====================
  {
    id: 'case23',
    code: 'CASE #23',
    levelTag: 'high',
    title: 'The Out-of-Service Elevator',
    difficulty: '📘 高校標準 (設備矛盾)',
    summary: 'ビルの10階オフィスから機密書類が消えた！「エレベーターが9階で止まった」と言い訳する社員だが、そのエレベーターは点検中で動いていなかった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking elevator maintenance...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning office staff...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing elevator lie...', transUsed: 1 }
      ]
    },
    hints: [
      'Det. Miller の情報：19:00〜20:00はビルの全エレベーターが点検中で完全停止（out of service）していました。',
      'つまり19:30に「エレベーターに乗っていた」という言い訳は100%嘘です！',
      'Lisa と Mark に話を聞いたあと、エレベーターの嘘をついた David を追い詰めましょう。'
    ],
    suspects: [
      { id: 'lisa', name: 'Lisa (HR Manager)' },
      { id: 'mark', name: 'Mark (IT Support)' },
      { id: 'david', name: 'David (Accountant)' }
    ],
    solution: {
      culpritId: 'david',
      evidenceId: 'ev_c23_elevator_lie',
      truthJa: '真犯人は David。点検停止中のエレベーターに「19:30に乗っていた」と嘘をついたことで犯行がバレた。',
      detailedSolutionJa:
        '【真犯人】David（経理担当）\n【決定的証拠】Elevator Outage Lie（エレベーター停止の嘘）\n\n【事件の詳しい解説】\n・19:30に10階の社長室から機密書類が盗まれました。\n・ビル全体のエレベーターは19:00〜20:00の間、定期点検のため電源が完全に落とされていました。\n・経理の David は「19:30にエレベーターが9階で止まって閉じ込められていた！」とアリバイを主張しましたが、そもそも動いていないエレベーターに乗れるはずがなく、嘘が崩壊しました。'
    },
    evidences: {
      ev_c23_maint: { id: 'ev_c23_maint', title: 'Elevator Maintenance (点検停止記録)', desc: 'All elevators were completely powered off for maintenance from 19:00 to 20:00.', descJa: '19:00〜20:00は全エレベーターが点検のため完全に電源オフだった。', source: 'Det. Miller' },
      ev_c23_elevator_lie: { id: 'ev_c23_elevator_lie', title: 'Elevator Lie (エレベーターの嘘)', desc: 'David claimed he was stuck in the elevator at 19:30—impossible because all elevators were powered off!', descJa: 'Davidは19:30にエレベーターに閉じ込められたと嘘をついたが、電源オフ中だった！', source: 'David' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'lisa', name: 'Lisa', role: 'HR Manager', avatar: '💼', unlocked: true, startNodeId: 'lisa_start' },
      { id: 'mark', name: 'Mark', role: 'IT Support', avatar: '🖥️', unlocked: true, startNodeId: 'mark_start' },
      { id: 'david', name: 'David', role: 'Accountant', avatar: '📊', unlocked: true, startNodeId: 'david_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:15', delay: 600, en: 'Confidential files were stolen from the 10th floor at 19:30.', ja: '19:30に10階から機密書類が盗まれた。' },
          { sender: 'partner', time: '20:15', delay: 750, en: 'Fact: All elevators in this building were completely powered off for maintenance from 19:00 to 20:00.', ja: '事実：このビルの全エレベーターは19:00〜20:00まで点検で電源が完全に切られていたぞ。' }
        ],
        giveEvidence: 'ev_c23_maint',
        advanceChapter: 1,
        choices: [
          { labelEn: 'So everyone had to use the stairs between 19:00 and 20:00!', labelJa: 'つまり19:00〜20:00は全員階段を使うしかなかったのですね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the thief flew up to the 10th floor.', labelJa: '犯人は空を飛んで10階へ行ったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s take the elevator to the 10th floor.', labelJa: 'エレベーターで10階へ行きましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:16', delay: 650, en: 'No! Question Lisa, Mark, and David about 19:30!', ja: '違う！Lisa、Mark、Davidに19:30のことを聞いてくれ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:16', delay: 600, en: 'See who gives an impossible alibi!', ja: 'ありえないアリバイを語る人物を見つけ出せ！' }], choices: [] },
      lisa_start: {
        messages: [{ sender: 'partner', time: '20:17', delay: 650, en: 'I walked down the stairs at 18:55 and grabbed dinner across the street.', ja: '私は18:55に階段で降りて、向かいの店で夕食を食べていました。' }],
        choices: [
          { labelEn: 'Did anyone stay on the 10th floor after 19:00?', labelJa: '19:00以降に10階に残っていた人はいますか？', nextNodeId: 'lisa_ok' },
          { labelEn: 'Did you take the elevator at 19:30?', labelJa: '19:30にエレベーターに乗りましたか？', nextNodeId: 'lisa_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is the secret file?', labelJa: '機密書類はどこですか？', nextNodeId: 'lisa_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      lisa_wrong: {
        messages: [{ sender: 'partner', time: '20:18', delay: 650, en: 'No! David was still in his office!', ja: '違います！Davidがまだオフィスに残っていました！' }],
        choices: [{ labelEn: 'Got it, thanks.', labelJa: '了解、ありがとう。', nextNodeId: 'lisa_ok' }]
      },
      lisa_ok: { messages: [{ sender: 'partner', time: '20:18', delay: 650, en: 'David said he was working late on the 10th floor!', ja: 'Davidが10階で残業すると言っていました！' }], advanceChapter: 2, choices: [] },
      mark_start: {
        messages: [{ sender: 'partner', time: '20:19', delay: 650, en: 'I was in the 1st-floor server room all evening. The elevators were dead from 19:00 to 20:00.', ja: '一晩中1階のサーバールームにいたよ。エレベーターは19:00から20:00まで止まっていたね。' }],
        choices: [
          { labelEn: 'Did David know about the elevator maintenance?', labelJa: 'Davidはエレベーター点検を知っていましたか？', nextNodeId: 'mark_ok' },
          { labelEn: 'Did you hack the elevator?', labelJa: 'エレベーターをハッキングしましたか？', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why is the server room on the 1st floor?', labelJa: 'なぜサーバールームは1階なのですか？', nextNodeId: 'mark_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      mark_wrong: {
        messages: [{ sender: 'partner', time: '20:20', delay: 650, en: 'No! Talk to David!', ja: '違うよ！Davidと話してみてくれ！' }],
        choices: [{ labelEn: 'Okay, asking David now.', labelJa: '了解、Davidに聞きます。', nextNodeId: 'mark_ok' }]
      },
      mark_ok: { messages: [{ sender: 'partner', time: '20:20', delay: 650, en: 'David ignored the maintenance email earlier!', ja: 'Davidはさっきの点検案内メールを読み飛ばしていたかも！' }], choices: [] },
      david_start: {
        messages: [{ sender: 'partner', time: '20:21', delay: 700, en: 'I couldn’t have stolen the files at 19:30! I was stuck inside the elevator on the 9th floor from 19:20 to 19:40!', ja: '19:30に盗めるわけないだろ！19:20から19:40まで9階のエレベーターに閉じ込められていたんだから！' }],
        choices: [
          { labelEn: '[Present Evidence] All elevators were completely powered off from 19:00 to 20:00! You never rode one!', labelJa: '【証拠突きつけ】19:00〜20:00は全エレベーターが電源オフです！閉じ込められるはずがありません！', requiresEvidence: 'ev_c23_maint', nextNodeId: 'david_cornered' },
          { labelEn: 'That sounds scary! Are you okay?', labelJa: 'それは怖かったですね！大丈夫ですか？', nextNodeId: 'david_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you press the emergency button?', labelJa: '非常ボタンを押しましたか？', nextNodeId: 'david_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      david_wrong: {
        messages: [{ sender: 'partner', time: '20:22', delay: 650, en: 'Yeah, totally scary! So I’m innocent!', ja: 'ああ、怖かったよ！だから俺は無実だ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The elevators were powered off at 19:00! You lied!', labelJa: '【証拠突きつけ】待て！エレベーターは19:00に電源オフだ！嘘をついたな！', requiresEvidence: 'ev_c23_maint', nextNodeId: 'david_cornered' }
        ]
      },
      david_cornered: {
        messages: [{ sender: 'partner', time: '20:23', delay: 850, en: 'P-Powered off?! I didn’t read the maintenance notice...!! Fine, I took the files down the stairs...!', ja: 'で、電源オフ！？点検メールを読んでなかった…！！分かったよ、階段で書類を持ち出したんだ…！' }],
        giveEvidence: 'ev_c23_elevator_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #24 ====================
  {
    id: 'case24',
    code: 'CASE #24',
    levelTag: 'high',
    title: 'The Date Format Trap (04/07)',
    difficulty: '📘 高校標準 (米英の日付表記)',
    summary: '製薬会社から新薬データが盗まれた！米国式 "04/07"（4月7日）と英国式 "04/07"（7月4日）の英語日付表記の罠にハマった犯人は誰？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 225,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking US vs UK date format...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking passport & flight logs...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Exposing April 7th vs July 4th...', transUsed: 1 }
      ]
    },
    hints: [
      '英語の日付表記の罠！アメリカ（MM/DD）では "04/07" ＝ 4月7日（April 7）、イギリス（DD/MM）では "04/07" ＝ 7月4日（July 4）です！',
      'この事件が起きたのは「7月4日（July 4）」。英国支社のファイルに "04/07" と書かれていました。',
      'アメリカ出身の Oliver は「4月7日（April 7）のフライト記録」を出してアリバイを主張しますが、事件日は7月4日です！'
    ],
    suspects: [
      { id: 'oliver', name: 'Oliver (US Branch)' },
      { id: 'sophie', name: 'Sophie (UK Branch)' },
      { id: 'liam', name: 'Liam (Security)' }
    ],
    solution: {
      culpritId: 'oliver',
      evidenceId: 'ev_c24_date_lie',
      truthJa: '真犯人は Oliver。英国式の "04/07"（7月4日）を米国式の4月7日と誤読し、4月7日のアリバイを主張して自滅した。',
      detailedSolutionJa:
        '【真犯人】Oliver（米国支社）\n【決定的証拠】US vs UK Date Trap（日付表記の罠）\n\n【英語の推理ポイント】\n・アメリカ英語：月/日（MM/DD）→ "04/07" = April 7（4月7日）\n・イギリス英語：日/月（DD/MM）→ "04/07" = July 4（7月4日）\n・英国支社の記録にある "04/07" は事件当日の「7月4日」でしたが、ログを盗み見たOliverは「4月7日のニューヨークへのフライト記録」をアリバイとして提出し、日付を勘違いしていたことがバレました！'
    },
    evidences: {
      ev_c24_uk: { id: 'ev_c24_uk', title: 'UK Log Format (英国式日付)', desc: 'The London office log reads "04/07"—meaning July 4th (DD/MM), NOT April 7th!', descJa: 'ロンドン支社のログにある "04/07" は英国式（日/月）で「7月4日」を意味する！', source: 'Det. Miller' },
      ev_c24_date_lie: { id: 'ev_c24_date_lie', title: 'April 7th Alibi Mistake (4月7日のミス)', desc: 'Oliver gave an alibi for April 7th, thinking "04/07" meant April 7th—proving he misread the stolen UK log!', descJa: 'Oliverは "04/07" を4月7日と勘違いして4月7日のアリバイを出した！', source: 'Oliver' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Interpol', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'sophie', name: 'Sophie', role: 'UK Branch', avatar: '🇬🇧', unlocked: true, startNodeId: 'sophie_start' },
      { id: 'liam', name: 'Liam', role: 'Security', avatar: '🛡️', unlocked: true, startNodeId: 'liam_start' },
      { id: 'oliver', name: 'Oliver', role: 'US Branch', avatar: '🇺🇸', unlocked: true, startNodeId: 'oliver_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '14:00', delay: 600, en: 'Formula data was stolen from our London office on July 4th!', ja: '7月4日にロンドン支社から新薬データが盗まれた！' },
          { sender: 'partner', time: '14:00', delay: 800, en: 'Remember: In UK format (DD/MM), the stolen log says "04/07", which means July 4th (NOT April 7th)!', ja: '覚えておけ：英国式（日/月）のログには "04/07" と書かれており、これは「7月4日」だ（4月7日ではない）！' }
        ],
        giveEvidence: 'ev_c24_uk',
        advanceChapter: 1,
        choices: [
          { labelEn: 'US uses MM/DD, UK uses DD/MM! Let’s see who mixes them up.', labelJa: '米国は月/日、英国は日/月ですね！誰が勘違いするか見てみます。', nextNodeId: 'miller_ok' },
          { labelEn: '"04/07" always means April 7th everywhere.', labelJa: '"04/07" は世界共通で4月7日ですよね。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Sophie because she works in London.', labelJa: 'ロンドン勤務のSophieを逮捕しましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '14:01', delay: 650, en: 'No! The UK writes Day/Month! Question Sophie, Liam, and Oliver.', ja: '違う！イギリスは日/月の順だ！Sophie、Liam、Oliverに聞いてくれ。' }],
        choices: [{ labelEn: 'Understood, questioning them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '14:01', delay: 600, en: 'Watch which suspect brings up April 7th!', ja: '4月7日の話題を出す容疑者がいないか探せ！' }], choices: [] },
      sophie_start: {
        messages: [{ sender: 'partner', time: '14:02', delay: 650, en: 'I was in Paris on July 4th (04/07 in UK format). Here is my Eurostar ticket!', ja: '7月4日（英国式で04/07）はパリにいました。ユーロスターの切符もあります！' }],
        choices: [
          { labelEn: 'Who visited the London office on July 4th?', labelJa: '7月4日にロンドン支社を訪れた人は誰ですか？', nextNodeId: 'sophie_ok' },
          { labelEn: 'Where were you on April 7th?', labelJa: '4月7日はどこにいましたか？', nextNodeId: 'sophie_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why do you write dates backwards?', labelJa: 'なぜ日付を逆に書くのですか？', nextNodeId: 'sophie_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sophie_wrong: {
        messages: [{ sender: 'partner', time: '14:03', delay: 650, en: 'The crime was on July 4th! Ask who visited London then.', ja: '事件は7月4日ですよ！その日誰がロンドンにいたか聞いてください。' }],
        choices: [{ labelEn: 'Who visited London on July 4th?', labelJa: '7月4日に誰がロンドンに来ましたか？', nextNodeId: 'sophie_ok' }]
      },
      sophie_ok: { messages: [{ sender: 'partner', time: '14:03', delay: 700, en: 'Oliver flew into London for a "surprise visit" on July 4th!', ja: 'Oliverが7月4日に「サプライズ訪問」でロンドンに来ていましたよ！' }], advanceChapter: 2, choices: [] },
      liam_start: {
        messages: [{ sender: 'partner', time: '14:04', delay: 650, en: 'I was off duty on July 4th. I heard Oliver got nervous when he saw the "04/07" log!', ja: '7月4日は非番だったよ。Oliverが "04/07" のログを見て焦っていたのを聞いたな！' }],
        choices: [
          { labelEn: 'Did Oliver think "04/07" meant April 7th?', labelJa: 'Oliverは "04/07" を4月7日だと思っていたのですか？', nextNodeId: 'liam_ok' },
          { labelEn: 'Did you steal the formula?', labelJa: '新薬データを盗みましたか？', nextNodeId: 'liam_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are you American?', labelJa: 'アメリカ出身ですか？', nextNodeId: 'liam_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      liam_wrong: {
        messages: [{ sender: 'partner', time: '14:05', delay: 650, en: 'No! Talk to Oliver right now!', ja: '違うよ！今すぐOliverと話してみてくれ！' }],
        choices: [{ labelEn: 'Checking Oliver now.', labelJa: 'Oliverに聞きます。', nextNodeId: 'liam_ok' }]
      },
      liam_ok: { messages: [{ sender: 'partner', time: '14:05', delay: 650, en: 'Probably! Test him right now!', ja: 'おそらくね！今すぐ試してみろ！' }], choices: [] },
      oliver_start: {
        messages: [{ sender: 'partner', time: '14:06', delay: 700, en: 'I saw your "04/07" security log! Ha! On April 7th, I was in New York! Here is my flight ticket for April 7th!', ja: 'お前らの "04/07" のセキュリティログを見たぞ！ハハ！4月7日、俺はニューヨークにいたんだ！4月7日の航空券を見ろ！' }],
        choices: [
          { labelEn: '[Present Evidence] In the UK, "04/07" means JULY 4TH, not April 7th! And Sophie saw you in London on July 4th!', labelJa: '【証拠突きつけ】イギリスでは "04/07" は4月7日ではなく「7月4日」です！7月4日にロンドンにいましたね！', requiresEvidence: 'ev_c24_uk', nextNodeId: 'oliver_cornered' },
          { labelEn: 'Nice New York flight!', labelJa: 'いいニューヨーク便ですね！', nextNodeId: 'oliver_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'What airline did you fly on April 7th?', labelJa: '4月7日はどの航空会社でしたか？', nextNodeId: 'oliver_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      oliver_wrong: {
        messages: [{ sender: 'partner', time: '14:07', delay: 650, en: 'Right?! My April 7th alibi is unbeatable!', ja: 'だろ！？4月7日のアリバイは無敵だ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! "04/07" in London means JULY 4TH!', labelJa: '【証拠突きつけ】待て！ロンドンの "04/07" は「7月4日」だ！', requiresEvidence: 'ev_c24_uk', nextNodeId: 'oliver_cornered' }
        ]
      },
      oliver_cornered: {
        messages: [{ sender: 'partner', time: '14:08', delay: 850, en: 'J-July 4th?! Why do British people put the day first?! No... I flew to London on July 4th...!', ja: 'し、7月4日！？なんでイギリス人は日を先に書くんだよ！？嘘だろ…7月4日にロンドンへ飛んだのがバレた…！' }],
        giveEvidence: 'ev_c24_date_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #25 ====================
  {
    id: 'case25',
    code: 'CASE #25',
    levelTag: 'high',
    title: 'Echoes of the 5 PM Chime',
    difficulty: '📘 高校標準 (音声メモの罠)',
    summary: '大学研究室から試験問題が消えた！「16:00にカフェにいた」と言って送ってきたボイスメッセージの背景に、17:00のチャイムが鳴っていた！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 205,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking campus chime schedule...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Analyzing voice memo audio...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing 17:00 chime contradiction...', transUsed: 1 }
      ]
    },
    hints: [
      '大学の時計塔は「17:00ちょうど」にしかメロディチャイムを鳴らしません。',
      '犯行時刻は「17:00」。容疑者の Takeru は「16:00にカフェで撮ったボイスメモ」をアリバイとして送ってきました。',
      'しかしそのボイスメモの背景に「時計塔の17:00のチャイム」が録音されています！＝17:00にキャンパスにいた証拠！'
    ],
    suspects: [
      { id: 'yuka', name: 'Yuka (Teaching Assistant)' },
      { id: 'takeru', name: 'Takeru (3rd Year)' },
      { id: 'anna', name: 'Anna (2nd Year)' }
    ],
    solution: {
      culpritId: 'takeru',
      evidenceId: 'ev_c25_chime',
      truthJa: '真犯人は Takeru。16:00のカフェだと偽った音声メモの背景に、キャンパス限定の17:00チャイムが入っていた。',
      detailedSolutionJa:
        '【真犯人】Takeru（3年生）\n【決定的証拠】5 PM Chime Audio（17時のチャイム音）\n\n【事件の詳しい解説】\n・17:00に大学研究室から期末試験問題が盗まれました。\n・Takeruは「16:00に駅前のカフェで録音した音声メモ」をアリバイとして提出。\n・しかし分析すると、音声の背景に「17:00にしか鳴らない大学時計塔のチャイム」がはっきりと入っていました。つまり17:00に大学にいたことが証明されました！'
    },
    evidences: {
      ev_c25_tower: { id: 'ev_c25_tower', title: 'Clock Tower Chime (時計塔チャイム)', desc: 'The campus clock tower plays a special melody ONLY at 17:00 sharp (5 PM).', descJa: '大学の時計塔のメロディは「17:00（午後5時）」にしか鳴らない。', source: 'Det. Miller' },
      ev_c25_chime: { id: 'ev_c25_chime', title: '5 PM Chime Audio (音声のチャイム)', desc: 'Takeru’s "16:00 cafe voice memo" clearly recorded the campus 17:00 clock tower chime!', descJa: 'Takeruの「16:00カフェ音声」の背景に、大学の17:00チャイムが録音されていた！', source: 'Yuka' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuka', name: 'Yuka', role: 'Teaching Assistant', avatar: '🎙️', unlocked: true, startNodeId: 'yuka_start' },
      { id: 'anna', name: 'Anna', role: '2nd Year', avatar: '📚', unlocked: true, startNodeId: 'anna_start' },
      { id: 'takeru', name: 'Takeru', role: '3rd Year', avatar: '🎧', unlocked: true, startNodeId: 'takeru_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '17:30', delay: 600, en: 'Final exam papers were stolen from Professor’s office at 17:00!', ja: '17:00に教授室から期末試験問題が盗まれた！' },
          { sender: 'partner', time: '17:30', delay: 750, en: 'Tip: The campus clock tower rings its special melody ONLY at 17:00 sharp.', ja: 'ヒント：キャンパスの時計塔は「17:00きっかり」にだけ特別なメロディを鳴らすぞ。' }
        ],
        giveEvidence: 'ev_c25_tower',
        advanceChapter: 1,
        choices: [
          { labelEn: 'I will check if anyone’s audio alibi has the 17:00 chime!', labelJa: '誰かの音声アリバイに17:00のチャイムが入っていないか調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Does the clock tower ring at 16:00 too?', labelJa: '16:00にもチャイムは鳴りますか？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Anna right now!', labelJa: '今すぐAnnaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '17:31', delay: 650, en: 'ONLY at 17:00! Talk to Yuka, Anna, and Takeru.', ja: '17:00だけだ！Yuka、Anna、Takeruに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '17:31', delay: 600, en: 'Ask Yuka to check the audio files!', ja: 'Yukaに音声ファイルの確認を頼んでみてくれ！' }], choices: [] },
      yuka_start: {
        messages: [{ sender: 'partner', time: '17:32', delay: 650, en: 'Takeru sent me a voice memo claiming he was at a downtown cafe at 16:00.', ja: 'Takeruが「16:00に街のカフェにいた」って音声メモを送ってきたんです。' }],
        choices: [
          { labelEn: 'Listen closely—what can you hear in the background?', labelJa: 'よく聞いてみてください——背景に何が聞こえますか？', nextNodeId: 'yuka_audio' },
          { labelEn: 'Did you steal the exam papers?', labelJa: '試験問題を盗みましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the downtown cafe noisy?', labelJa: '街のカフェは騒がしいですか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuka_wrong: {
        messages: [{ sender: 'partner', time: '17:33', delay: 650, en: 'No! Listen to the background sound of Takeru’s memo!', ja: '違います！Takeruの音声の背景音を聞いてください！' }],
        choices: [{ labelEn: 'What is in the background?', labelJa: '背景に何が入っていますか？', nextNodeId: 'yuka_audio' }]
      },
      yuka_audio: {
        messages: [{ sender: 'partner', time: '17:33', delay: 800, en: 'Wait... in the background of Takeru’s "16:00" memo, you can clearly hear our campus 17:00 clock tower melody!', ja: '待って…Takeruの「16:00」の音声の背景に、大学の17:00の時計塔メロディがくっきり入っています！' }],
        giveEvidence: 'ev_c25_chime',
        advanceChapter: 2,
        choices: []
      },
      anna_start: {
        messages: [{ sender: 'partner', time: '17:34', delay: 650, en: 'I was in the library until 17:15. I saw Takeru near the Professor’s office at 17:02!', ja: '17:15まで図書館にいました。17:02に教授室付近でTakeruを見ましたよ！' }],
        choices: [
          { labelEn: 'Thanks, that matches the 17:00 chime clue!', labelJa: 'ありがとう、17:00チャイムの手がかりと一致します！', nextNodeId: 'anna_ok' },
          { labelEn: 'Did you ring the clock tower?', labelJa: '時計塔を鳴らしましたか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why were you in the library?', labelJa: 'なぜ図書館にいたのですか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      anna_wrong: {
        messages: [{ sender: 'partner', time: '17:35', delay: 650, en: 'Studying! Confront Takeru with the audio!', ja: '勉強ですよ！音声をTakeruに突きつけて！' }],
        choices: [{ labelEn: 'Doing that now.', labelJa: '今やります。', nextNodeId: 'anna_ok' }]
      },
      anna_ok: { messages: [{ sender: 'partner', time: '17:35', delay: 600, en: 'Good luck!', ja: '頑張って！' }], choices: [] },
      takeru_start: {
        messages: [{ sender: 'partner', time: '17:36', delay: 700, en: 'I was at a cafe downtown at 16:00 and stayed there until 18:00! My voice memo proves it!', ja: '16:00から18:00まで街のカフェにいたんだ！俺の音声メモが証拠だ！' }],
        choices: [
          { labelEn: '[Present Evidence] Your voice memo recorded the campus 17:00 clock tower chime! You were on campus at 17:00!', labelJa: '【証拠突きつけ】音声メモに大学17:00のチャイムが入っています！17:00にキャンパスにいましたね！', requiresEvidence: 'ev_c25_chime', nextNodeId: 'takeru_cornered' },
          { labelEn: 'What coffee did you drink?', labelJa: '何のコーヒーを飲みましたか？', nextNodeId: 'takeru_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Sounds like a solid alibi!', labelJa: '完璧なアリバイですね！', nextNodeId: 'takeru_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      takeru_wrong: {
        messages: [{ sender: 'partner', time: '17:37', delay: 650, en: 'Totally solid! Now leave me alone.', ja: '完璧だろ！もう放っておいてくれ。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The 17:00 campus chime is in your audio!', labelJa: '【証拠突きつけ】待て！音声に17:00の大学チャイムが入っているぞ！', requiresEvidence: 'ev_c25_chime', nextNodeId: 'takeru_cornered' }
        ]
      },
      takeru_cornered: {
        messages: [{ sender: 'partner', time: '17:38', delay: 850, en: 'N-No way... the bell got picked up by my mic?! I just wanted to pass the exam...!', ja: 'う、嘘だろ…マイクが鐘の音を拾ってたのか！？試験に受かりたかっただけなんだ…！' }],
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #26 ====================
  {
    id: 'case26',
    code: 'CASE #26',
    levelTag: 'high',
    title: 'The Silent Museum Alarm',
    difficulty: '📘 高校標準 (センサーの罠)',
    summary: '美術館の名画がすり替えられた！「警報のサイレン音がうるさかったから切った」と言う警備員だが、その警報はサイレントアラーム（無音通知）だった！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 210,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking alarm specification...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Questioning museum staff...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing silent alarm lie...', transUsed: 1 }
      ]
    },
    hints: [
      '美術館の警報システムは「サイレントアラーム（silent alarm）」で、サイレン音は一切鳴らず警察へ無音通知する仕組みです。',
      'つまり「大きな警報音を止めるために電源を切った」という言い訳は真っ赤な嘘！',
      '警報が鳴ることを知っていて「無音通知」を止めるために電源を切った人物を見つけましょう。'
    ],
    suspects: [
      { id: 'elena', name: 'Elena (Curator)' },
      { id: 'greg', name: 'Greg (Night Guard)' },
      { id: 'noah', name: 'Noah (Cleaner)' }
    ],
    solution: {
      culpritId: 'greg',
      evidenceId: 'ev_c26_silent_lie',
      truthJa: '真犯人は警備員の Greg。無音のサイレントアラームなのに「サイレン音がうるさくて切った」と嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Greg（夜間警備員）\n【決定的証拠】Silent Alarm Lie（無音警報の嘘）\n\n【事件の詳しい解説】\n・22:00に美術館の絵画が偽物にすり替えられ、同時に警備室の警報装置がオフにされました。\n・Gregは「誤作動でサイレンが爆音で鳴ったから切った」と主張しましたが、この美術館は犯人に気づかれないよう「silent alarm（無音警報）」を採用しており、そもそも音は一切鳴りません！'
    },
    evidences: {
      ev_c26_silent: { id: 'ev_c26_silent', title: 'Silent Alarm Spec (無音警報仕様)', desc: 'The museum uses a 100% SILENT alarm—it makes zero sound and only sends a quiet signal.', descJa: '美術館の警報は100%無音（silent alarm）。サイレン音は一切鳴らない！', source: 'Det. Miller' },
      ev_c26_silent_lie: { id: 'ev_c26_silent_lie', title: 'Loud Siren Lie (爆音サイレンの嘘)', desc: 'Greg claimed he turned off the system because of a "loud siren"—impossible on a silent alarm!', descJa: 'Gregは「爆音サイレンが鳴ったから切った」と嘘をついた！', source: 'Greg' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'elena', name: 'Elena', role: 'Curator', avatar: '🖼️', unlocked: true, startNodeId: 'elena_start' },
      { id: 'noah', name: 'Noah', role: 'Cleaner', avatar: '🧹', unlocked: true, startNodeId: 'noah_start' },
      { id: 'greg', name: 'Greg', role: 'Night Guard', avatar: '🚨', unlocked: true, startNodeId: 'greg_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:30', delay: 600, en: 'A famous painting was swapped with a fake at 22:00, and someone turned off the alarm panel!', ja: '22:00に名画が偽物にすり替えられ、誰かが警報パネルの電源を切った！' },
          { sender: 'partner', time: '22:30', delay: 750, en: 'Important: The museum uses a SILENT alarm. It makes zero noise!', ja: '重要：この美術館は「サイレントアラーム（無音警報）」だ。音は一切鳴らないぞ！' }
        ],
        giveEvidence: 'ev_c26_silent',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Zero noise! So nobody could turn it off "because it was loud"!', labelJa: '無音なんですね！「うるさいから切った」という言い訳は通用しませんね！', nextNodeId: 'miller_ok' },
          { labelEn: 'It must have been a super loud siren!', labelJa: 'きっとすごく大きなサイレンが鳴ったんですね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Noah immediately!', labelJa: '今すぐNoahを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:31', delay: 650, en: 'Silent means NO SOUND! Question Elena, Noah, and Greg.', ja: 'サイレントは無音という意味だ！Elena、Noah、Gregに聞いてくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:31', delay: 600, en: 'See who lies about turning off the alarm!', ja: '警報を切ったことについて嘘をつく人物を探せ！' }], choices: [] },
      elena_start: {
        messages: [{ sender: 'partner', time: '22:32', delay: 650, en: 'I left the museum at 20:00. Only Greg had access to the security panel at 22:00.', ja: '私は20:00に美術館を出ました。22:00に警備パネルに触れたのはGregだけです。' }],
        choices: [
          { labelEn: 'Did Greg know it was a silent alarm?', labelJa: 'Gregはそれが無音警報だと知っていましたか？', nextNodeId: 'elena_ok' },
          { labelEn: 'Did you paint the fake?', labelJa: '偽物の絵を描きましたか？', nextNodeId: 'elena_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How much is the painting worth?', labelJa: 'その絵はいくらですか？', nextNodeId: 'elena_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      elena_wrong: {
        messages: [{ sender: 'partner', time: '22:33', delay: 650, en: 'No! Greg is a new guard—he might not even know how the alarm works!', ja: '違います！Gregは新人警備員なので警報の仕組みを知らないかも！' }],
        choices: [{ labelEn: 'Good point, thank you.', labelJa: 'なるほど、ありがとう。', nextNodeId: 'elena_ok' }]
      },
      elena_ok: { messages: [{ sender: 'partner', time: '22:33', delay: 650, en: 'He started last week, so he probably assumed it rings loudly!', ja: '先週入ったばかりなので、大きな音が鳴ると思い込んでいたはずです！' }], advanceChapter: 2, choices: [] },
      noah_start: {
        messages: [{ sender: 'partner', time: '22:34', delay: 650, en: 'I was mopping the 1st-floor lobby at 22:00. I didn’t hear any sound at all.', ja: '22:00は1階ロビーでモップがけをしていました。音は何も聞こえませんでしたよ。' }],
        choices: [
          { labelEn: 'Did you see Greg near the security room?', labelJa: '警備室付近でGregを見ましたか？', nextNodeId: 'noah_ok' },
          { labelEn: 'Did you hear a loud siren?', labelJa: '大きなサイレンを聞きましたか？', nextNodeId: 'noah_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you clean the painting?', labelJa: '絵画を掃除しましたか？', nextNodeId: 'noah_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      noah_wrong: {
        messages: [{ sender: 'partner', time: '22:35', delay: 650, en: 'Zero sound! Ask Greg why he turned off the panel.', ja: '無音でしたよ！なぜパネルを切ったのかGregに聞いてください。' }],
        choices: [{ labelEn: 'Asking Greg now.', labelJa: 'Gregに聞きます。', nextNodeId: 'noah_ok' }]
      },
      noah_ok: { messages: [{ sender: 'partner', time: '22:35', delay: 650, en: 'Greg ran into the security room at 22:01!', ja: '22:01にGregが警備室へ駆け込んでいました！' }], choices: [] },
      greg_start: {
        messages: [{ sender: 'partner', time: '22:36', delay: 700, en: 'I turned off the alarm at 22:01 by mistake because a super loud siren was ringing and hurting my ears!', ja: '22:01に警報を切ったのはミスだよ！耳が痛くなるほど爆音のサイレンが鳴ってたから止めただけだ！' }],
        choices: [
          { labelEn: '[Present Evidence] It’s a SILENT alarm—it makes ZERO sound! You cut it to steal the painting!', labelJa: '【証拠突きつけ】それはサイレントアラームで音は一切鳴りません！絵を盗むために切ったんですね！', requiresEvidence: 'ev_c26_silent', nextNodeId: 'greg_cornered' },
          { labelEn: 'Loud sirens are annoying indeed.', labelJa: '爆音サイレンは確かにうるさいですね。', nextNodeId: 'greg_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where are your earplugs?', labelJa: '耳栓はどこですか？', nextNodeId: 'greg_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      greg_wrong: {
        messages: [{ sender: 'partner', time: '22:37', delay: 650, en: 'Yeah! So it was just an accident!', ja: 'だろ！ただの誤作動だよ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! It’s a SILENT alarm! No siren ever rang!', labelJa: '【証拠突きつけ】待て！無音警報だ！サイレンなんて鳴っていない！', requiresEvidence: 'ev_c26_silent', nextNodeId: 'greg_cornered' }
        ]
      },
      greg_cornered: {
        messages: [{ sender: 'partner', time: '22:38', delay: 850, en: 'S-Silent?! Nobody told me it was silent!! Fine... I swapped the painting...!', ja: 'む、無音！？無音なんて聞いてないぞ！！くそっ…俺が絵をすり替えたんだ…！' }],
        giveEvidence: 'ev_c26_silent_lie',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #27 ====================
  {
    id: 'case27',
    code: 'CASE #27',
    levelTag: 'high',
    title: 'The Midnight Taxi Receipt',
    difficulty: '📘 高校標準 (領収書の矛盾)',
    summary: '深夜23:30の貴金属店強盗！容疑者が提出したタクシー領収書に「深夜割増（late-night fee）」が記載されていない矛盾を暴け。',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 210,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking taxi fare rules...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Inspecting receipt details...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing altered receipt time...', transUsed: 1 }
      ]
    },
    hints: [
      'タクシーは「22:00〜翌5:00」の間、必ず深夜割増料金（20% late-night surcharge）が加算されます。',
      '犯行時刻は「23:30」。容疑者の Victor は「23:30にタクシーに乗った領収書」を見せてきます。',
      'しかしその領収書には「Late-night surcharge: $0」と書かれています！＝22:00前の古い領収書の時刻を書き換えた偽造！'
    ],
    suspects: [
      { id: 'claire', name: 'Claire (Shop Clerk)' },
      { id: 'victor', name: 'Victor (Ex-Employee)' },
      { id: 'sam', name: 'Sam (Taxi Driver)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c27_receipt',
      truthJa: '真犯人は Victor。23:30のタクシー領収書を偽造したが、「深夜割増料金」がないことから22時前の古い領収書だとバレた。',
      detailedSolutionJa:
        '【真犯人】Victor（元従業員）\n【決定的証拠】Fake 23:30 Taxi Receipt（深夜割増なしの偽造領収書）\n\n【事件の詳しい解説】\n・23:30に宝石店からダイヤのネックレスが盗まれました。\n・元従業員の Victor は「23:30に遠くの街でタクシーに乗っていた」と領収書を提出。\n・しかし22:00以降は必ず加算される「20% late-night surcharge（深夜割増）」が0円になっており、実際は22:00前の領収書の時刻だけを書き換えた偽造だと判明しました！'
    },
    evidences: {
      ev_c27_rule: { id: 'ev_c27_rule', title: 'Taxi Surcharge Rule (深夜割増ルール)', desc: 'All city taxis automatically add a 20% late-night surcharge between 22:00 and 05:00.', descJa: '22:00〜翌5:00のタクシーには自動で20%の深夜割増料金が加算される。', source: 'Sam' },
      ev_c27_receipt: { id: 'ev_c27_receipt', title: 'Altered Taxi Receipt (偽造領収書)', desc: 'Victor’s "23:30" taxi receipt shows "Late-night surcharge: $0"—proving the time was faked from before 22:00!', descJa: 'Victorの「23:30」の領収書に深夜割増が0ドルと記載されており、22時前の領収書を改ざんした証拠！', source: 'Victor' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'claire', name: 'Claire', role: 'Shop Clerk', avatar: '💎', unlocked: true, startNodeId: 'claire_start' },
      { id: 'sam', name: 'Sam', role: 'Taxi Driver', avatar: '🚕', unlocked: true, startNodeId: 'sam_start' },
      { id: 'victor', name: 'Victor', role: 'Ex-Employee', avatar: '🧾', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '00:10', delay: 600, en: 'A diamond necklace was stolen from the jewelry shop at 23:30!', ja: '23:30に宝石店からダイヤのネックレスが盗まれた！' },
          { sender: 'partner', time: '00:10', delay: 750, en: 'Talk to Claire, Sam (a local taxi driver), and Victor!', ja: 'Claire、地元タクシードライバーのSam、そしてVictorに話を聞いてくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! I will ask Sam about taxi rules too.', labelJa: '了解！Samにもタクシーの料金ルールを聞いてみます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Sam for driving a taxi.', labelJa: 'タクシーを運転していたSamを逮捕しよう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe the necklace walked away.', labelJa: 'ネックレスが自分で歩いたのかも。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '00:11', delay: 650, en: 'Be serious! Question them now.', ja: '真面目に頼む！今すぐ聞き込んでくれ。' }],
        choices: [{ labelEn: 'Starting interviews now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '00:11', delay: 600, en: 'Check every receipt detail carefully!', ja: '領収書の細かい数字までチェックしてくれ！' }], choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '00:12', delay: 650, en: 'Only former staff like Victor knew the back door code!', ja: '裏口の暗証番号を知っていたのは元従業員のVictorくらいです！' }],
        choices: [
          { labelEn: 'Did Victor claim to have an alibi?', labelJa: 'Victorはアリバイを主張していましたか？', nextNodeId: 'claire_ok' },
          { labelEn: 'Did you steal the diamond?', labelJa: 'ダイヤを盗みましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What is the back door code?', labelJa: '裏口の番号は何番ですか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '00:13', delay: 650, en: 'No! Victor bragged about a taxi receipt!', ja: '違います！Victorがタクシーの領収書を自慢していました！' }],
        choices: [{ labelEn: 'Got it, I will check his receipt.', labelJa: '了解、領収書を確認します。', nextNodeId: 'claire_ok' }]
      },
      claire_ok: { messages: [{ sender: 'partner', time: '00:13', delay: 650, en: 'Yes, check his 23:30 taxi receipt!', ja: 'はい、彼の23:30の領収書を見てください！' }], choices: [] },
      sam_start: {
        messages: [{ sender: 'partner', time: '00:14', delay: 650, en: 'Been driving a city taxi for 20 years! Ask me anything about fares.', ja: 'この街でタクシー運転手をして20年だ！料金のことなら何でも聞いてくれ。' }],
        choices: [
          { labelEn: 'How do late-night taxi receipts work after 22:00?', labelJa: '22:00以降の深夜タクシーの領収書はどうなりますか？', nextNodeId: 'sam_rule' },
          { labelEn: 'Did you rob the jewelry shop?', labelJa: '宝石店を襲いましたか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can I get a free ride?', labelJa: 'タダで乗せてくれますか？', nextNodeId: 'sam_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sam_wrong: {
        messages: [{ sender: 'partner', time: '00:15', delay: 650, en: 'Ha! Ask me about the late-night surcharge rule!', ja: 'ハハ！深夜割増のルールについて聞いてくれ！' }],
        choices: [{ labelEn: 'Tell me about the late-night surcharge.', labelJa: '深夜割増について教えてください。', nextNodeId: 'sam_rule' }]
      },
      sam_rule: {
        messages: [{ sender: 'partner', time: '00:15', delay: 800, en: 'Every city taxi automatically prints a "20% late-night surcharge" on receipts between 22:00 and 05:00!', ja: '22:00から翌5:00の間は、全タクシーの領収書に自動で「20%の深夜割増料金」が印字されるんだ！' }],
        giveEvidence: 'ev_c27_rule',
        advanceChapter: 2,
        choices: []
      },
      victor_start: {
        messages: [{ sender: 'partner', time: '00:16', delay: 700, en: 'I wasn’t near the shop at 23:30! Look at my taxi receipt: "Time: 23:30 | Fare: $15 | Late-night surcharge: $0."', ja: '23:30に店の近くになんかいなかったぞ！俺のタクシー領収書を見ろ：「時刻 23:30｜運賃 15ドル｜深夜割増 0ドル」だ！' }],
        choices: [
          { labelEn: '[Present Evidence] Taxis ALWAYS charge a 20% late-night surcharge after 22:00! You faked the time on an older receipt!', labelJa: '【証拠突きつけ】22:00以降は必ず20%の深夜割増がつきます！古い領収書の時刻を書き換えましたね！', requiresEvidence: 'ev_c27_rule', nextNodeId: 'victor_cornered' },
          { labelEn: 'Wow, $15 is cheap!', labelJa: 'わあ、15ドルは安いですね！', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where did you go in the taxi?', labelJa: 'タクシーでどこへ行きましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '00:17', delay: 650, en: 'Yeah, great price! So I’m cleared!', ja: 'だろ、安くて最高さ！これで無実だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Why is the late-night surcharge $0 at 23:30?!', labelJa: '【証拠突きつけ】待て！23:30なのに深夜割増が0ドルなのはおかしい！', requiresEvidence: 'ev_c27_rule', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '00:18', delay: 850, en: 'S-Surcharge?! I only changed the clock number on my 18:00 receipt...!!', ja: 'し、深夜割増！？18:00の領収書の時刻だけを書き換えたのに…！！' }],
        giveEvidence: 'ev_c27_receipt',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #28 ====================
  {
    id: 'case28',
    code: 'CASE #28',
    levelTag: 'high',
    title: 'The Transparent Liquid',
    difficulty: '📘 高校標準 (化学知識トラップ)',
    summary: '化学コンテストの賞品が盗まれ、机に無色透明の液体が残された！「火をつけると危ないから触るな！」と叫んでしまった容疑者の正体とは？',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 210,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking colorless liquid...', transUsed: 0 },
        { atSec: 70, chapter: 2, status: 'Testing suspect reactions...', transUsed: 1 },
        { atSec: 145, chapter: 3, status: 'Exposing ethanol knowledge...', transUsed: 1 }
      ]
    },
    hints: [
      '現場のビーカーに残された液体は見た目も匂いも「ただの水（water）」に見せかけてありますが、実は可燃性の「アルコール（ethanol）」でした！',
      '警察はその液体がアルコールであることを誰にも教えていません。',
      '「火がつく（flammable）からライターを近づけるな！」と叫んだ人物は、なぜそれが水ではなくアルコールだと知っていたのでしょう？'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Lab Member)' },
      { id: 'jin', name: 'Jin (Lab Member)' },
      { id: 'ryota', name: 'Ryota (Contestant)' }
    ],
    solution: {
      culpritId: 'ryota',
      evidenceId: 'ev_c28_flammable',
      truthJa: '真犯人は Ryota。ただの水に見える透明液体に「火がつくから危ない！」と叫び、中身がアルコールだと知っていることがバレた。',
      detailedSolutionJa:
        '【真犯人】Ryota（コンテスト出場者）\n【決定的証拠】Flammable Liquid Slip（可燃性の失言）\n\n【事件の詳しい解説】\n・現場に「水（water）」と見分けがつかない無色透明の液体（実はエタノール）が残されていました。\n・警察は中身が可燃性であることを伏せて、目の前でライターで火を近づけるテストをしようとしました。\n・すると Ryota だけが「やめろ！それは火がつく（catch fire）ぞ！」と叫んでしまい、中身が水ではなくアルコールだと知っていた＝犯人であることが確定しました！'
    },
    evidences: {
      ev_c28_liquid: { id: 'ev_c28_liquid', title: 'Secret Ethanol Beaker (無色透明の液体)', desc: 'The beaker looks like plain water, but it is actually flammable ethanol! Keep this secret.', descJa: 'ビーカーの中身はただの水に見えるが、実は可燃性のエタノール！秘密にしてテストする。', source: 'Det. Miller' },
      ev_c28_flammable: { id: 'ev_c28_flammable', title: 'Flammable Slip (引火性の失言)', desc: 'Ryota shouted "Don’t light it, it will catch fire!" even though the liquid looked just like water!', descJa: 'ただの水にしか見えない液体を見て、Ryotaが「火がつくからやめろ！」と叫んだ！', source: 'Ryota' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Lab Member', avatar: '🧪', unlocked: true, startNodeId: 'hana_start' },
      { id: 'jin', name: 'Jin', role: 'Lab Member', avatar: '🥽', unlocked: true, startNodeId: 'jin_start' },
      { id: 'ryota', name: 'Ryota', role: 'Contestant', avatar: '🔥', unlocked: true, startNodeId: 'ryota_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:20', delay: 600, en: 'The chemistry contest trophy was stolen, and a beaker of clear liquid was left on the desk.', ja: '化学コンテストのトロフィーが盗まれ、机に無色透明の液体が入ったビーカーが残されていた。' },
          { sender: 'partner', time: '15:20', delay: 800, en: 'It looks just like water, but it is actually flammable ethanol! Don’t tell anyone—test their reaction with a lighter!', ja: '見た目はただの水だが、実は可燃性のエタノールだ！誰にも言わず、ライターで反応を試してみてくれ！' }
        ],
        giveEvidence: 'ev_c28_liquid',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Smart trap! Only the culprit knows it can catch fire.', labelJa: '賢い罠ですね！火がつくと知っているのは犯人だけです。', nextNodeId: 'miller_ok' },
          { labelEn: 'Should I tell them it is ethanol first?', labelJa: '最初にエタノールだと教えていいですか？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Let’s drink it to check!', labelJa: '飲んで確かめましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:21', delay: 650, en: 'NO! Never drink unknown lab liquids, and keep it secret! Test Hana, Jin, and Ryota.', ja: 'ダメだ！絶対に飲むな、そして秘密にしろ！Hana、Jin、Ryotaを試してくれ。' }],
        choices: [{ labelEn: 'Got it, testing them now.', labelJa: '了解、試してみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:21', delay: 600, en: 'Pretend to light the "water" in front of each suspect!', ja: 'それぞれの前で「水」に火をつけるフリをしてみてくれ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '15:22', delay: 650, en: 'I was organizing test tubes in Room B all afternoon.', ja: '午後はずっとB室で試験管を整理していました。' }],
        choices: [
          { labelEn: 'Watch—I’m going to put a lighter near this glass of water.', labelJa: '見てください——このコップの水にライターを近づけますよ。', nextNodeId: 'hana_test' },
          { labelEn: 'Did you spill ethanol here?', labelJa: 'ここにエタノールをこぼしましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Where is the trophy?', labelJa: 'トロフィーはどこですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '15:23', delay: 650, en: 'Ethanol? Isn’t that just water in the beaker?', ja: 'エタノール？そのビーカーの中身はただの水じゃないんですか？' }],
        choices: [{ labelEn: 'Just testing! Watch this lighter.', labelJa: 'ただのテストです！このライターを見て。', nextNodeId: 'hana_test' }]
      },
      hana_test: { messages: [{ sender: 'partner', time: '15:23', delay: 650, en: 'Huh? Why are you trying to burn plain water?', ja: 'えっ？どうしてただの水を燃やそうとしているんですか？' }], choices: [] },
      jin_start: {
        messages: [{ sender: 'partner', time: '15:24', delay: 650, en: 'I was outside taking photos of the campus.', ja: '外でキャンパスの写真を撮っていたよ。' }],
        choices: [
          { labelEn: 'Watch—I’m going to hold a lighter over this "water".', labelJa: '見て——この「水」にライターをかざしてみますよ。', nextNodeId: 'jin_test' },
          { labelEn: 'Why did you leave ethanol?', labelJa: 'なぜエタノールを残したのですか？', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you see Hana?', labelJa: 'Hanaを見ましたか？', nextNodeId: 'jin_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      jin_wrong: {
        messages: [{ sender: 'partner', time: '15:25', delay: 650, en: 'What ethanol? That looks like tap water.', ja: '何のエタノール？水道水にしか見えないけど。' }],
        choices: [{ labelEn: 'Let’s test it with a lighter.', labelJa: 'ライターで試してみましょう。', nextNodeId: 'jin_test' }]
      },
      jin_test: { messages: [{ sender: 'partner', time: '15:25', delay: 650, en: 'Haha, water won’t burn, detective!', ja: 'ハハ、水は燃えないよ、探偵さん！' }], advanceChapter: 2, choices: [] },
      ryota_start: {
        messages: [{ sender: 'partner', time: '15:26', delay: 700, en: 'I didn’t steal the trophy! I wasn’t even in this lab!', ja: '俺はトロフィーを盗んでない！この実験室にすら来てないぞ！' }],
        choices: [
          { labelEn: 'Alright, then you won’t mind if I hold a lighter over this glass of "water".', labelJa: 'なるほど、ではこのコップの「水」にライターを近づけても平気ですね。', nextNodeId: 'ryota_slip' },
          { labelEn: 'Did you use ethanol?', labelJa: 'エタノールを使いましたか？', nextNodeId: 'ryota_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Okay, have a good day!', labelJa: '分かりました、良い一日を！', nextNodeId: 'ryota_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      ryota_wrong: {
        messages: [{ sender: 'partner', time: '15:27', delay: 650, en: 'What are you talking about? Looks like water to me!', ja: '何の話だ？ただの水に見えるだろ！' }],
        choices: [{ labelEn: 'Then let’s hold a lighter right over it!', labelJa: 'では真上にライターをかざしてみましょう！', nextNodeId: 'ryota_slip' }]
      },
      ryota_slip: {
        messages: [
          { sender: 'partner', time: '15:27', delay: 850, en: 'STOP!! Don’t light it, it will catch fire and burn the whole desk!!', ja: 'やめろ！！火をつけるな、引火して机ごと燃えるぞ！！' },
          { sender: 'partner', time: '15:28', delay: 750, en: '...Wait. How did I know it wasn’t water...?!', ja: '……待て。なんで俺はそれが水じゃないって知ってたんだ…！？' }
        ],
        giveEvidence: 'ev_c28_flammable',
        advanceChapter: 3,
        choices: []
      }
    }
  },

  // ==================== CASE #29 ====================
  {
    id: 'case29',
    code: 'CASE #29',
    levelTag: 'high',
    title: '12:00 AM vs 12:00 PM',
    difficulty: '📘 高校標準 (AM/PMの罠)',
    summary: '高級ホテルのスイートルームで盗難発生！英語の "12:00 AM"（深夜0時）と "12:00 PM"（正午）を取り違えた犯人の致命的ミスを突け！',
    totalChapters: 3,
    aiProfile: {
      name: 'AI NOVA (Standard)',
      targetSeconds: 220,
      transCount: 1,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking hotel keycard log...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Verifying 12:00 AM meaning...', transUsed: 1 },
        { atSec: 150, chapter: 3, status: 'Exposing noon vs midnight lie...', transUsed: 1 }
      ]
    },
    hints: [
      '英語の時刻ルール：**12:00 AM = 深夜0時（midnight）**、**12:00 PM = お昼の12時・正午（noon）** です！',
      '犯行時刻は「12:00 AM（深夜0時）」。ホテルの鍵ログにも `12:00 AM` と記録されていました。',
      'Kevin は「12:00 AM は昼の12時だから、俺はランチを食べていた！」と言い張りますが、12:00 AM は「深夜0時」です！'
    ],
    suspects: [
      { id: 'claire', name: 'Claire (Hotel Manager)' },
      { id: 'kevin', name: 'Kevin (VIP Guest)' },
      { id: 'leo', name: 'Leo (Bellboy)' }
    ],
    solution: {
      culpritId: 'kevin',
      evidenceId: 'ev_c29_ampm',
      truthJa: '真犯人は Kevin。鍵ログの "12:00 AM"（深夜0時）を正午と勘違いし、昼食のアリバイを出して自滅した。',
      detailedSolutionJa:
        '【真犯人】Kevin（VIP宿泊客）\n【決定的証拠】12:00 AM Misunderstanding（午前0時の勘違い）\n\n【英語の推理ポイント】\n・英語の時刻表記：12:00 AM ＝ midnight（深夜0時）／ 12:00 PM ＝ noon（正午・昼12時）。\n・ルームキーのログは「12:00 AM（深夜0時）」に解錠されていました。\n・Kevinは自分が犯人でありながらログの "12:00 AM" を昼の12時だと勘違いし、「昼の12時にレストランでランチしていたレシート」をアリバイとして提出してしまいました！'
    },
    evidences: {
      ev_c29_keylog: { id: 'ev_c29_keylog', title: 'Room Key Log 12:00 AM (深夜0時の解錠)', desc: 'The suite door was unlocked at 12:00 AM (MIDNIGHT, not noon!).', descJa: 'スイートのドアは「12:00 AM（正午ではなく深夜0時！）」に解錠された。', source: 'Det. Miller' },
      ev_c29_ampm: { id: 'ev_c29_ampm', title: 'Lunch Receipt Mistake (昼食レシートのミス)', desc: 'Kevin showed a 12:00 PM (noon) lunch receipt to explain away a 12:00 AM (midnight) crime!', descJa: 'Kevinは深夜0時（12:00 AM）の事件に対して、正午（12:00 PM）の昼食レシートを出してきた！', source: 'Kevin' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'claire', name: 'Claire', role: 'Hotel Manager', avatar: '🛎️', unlocked: true, startNodeId: 'claire_start' },
      { id: 'leo', name: 'Leo', role: 'Bellboy', avatar: '🧳', unlocked: true, startNodeId: 'leo_start' },
      { id: 'kevin', name: 'Kevin', role: 'VIP Guest', avatar: '🕶️', unlocked: true, startNodeId: 'kevin_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '01:00', delay: 600, en: 'A gold watch was stolen from the Penthouse Suite at midnight (12:00 AM)!', ja: '深夜0時（12:00 AM）にペントハウスから金時計が盗まれた！' },
          { sender: 'partner', time: '01:00', delay: 750, en: 'Keep this clear: 12:00 AM is MIDNIGHT. 12:00 PM is NOON!', ja: 'はっきり覚えておけ：12:00 AM は「深夜0時」、12:00 PM が「昼の12時（正午）」だぞ！' }
        ],
        giveEvidence: 'ev_c29_keylog',
        advanceChapter: 1,
        choices: [
          { labelEn: '12:00 AM = Midnight! Let’s see if anyone confuses it with noon.', labelJa: '12:00 AM＝深夜0時ですね！誰が正午と勘違いするか見てみます。', nextNodeId: 'miller_ok' },
          { labelEn: '12:00 AM means lunchtime!', labelJa: '12:00 AM はランチタイムですよね！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Claire right away!', labelJa: '今すぐClaireを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '01:01', delay: 650, en: 'No! 12:00 AM is MIDNIGHT! Question Claire, Leo, and Kevin.', ja: '違う！12:00 AMは深夜0時だ！Claire、Leo、Kevinに聞いてくれ。' }],
        choices: [{ labelEn: 'Got it, questioning them now.', labelJa: '了解、聞いてみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '01:01', delay: 600, en: 'Check their alibis for midnight!', ja: '深夜0時のアリバイを確認してくれ！' }], choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '01:02', delay: 650, en: 'I was at the front desk at 12:00 AM (midnight). I saw Kevin walking toward the Penthouse elevator at 11:55 PM!', ja: '深夜0時（12:00 AM）はフロントにいました。23:55にKevinがペントハウス行きエレベーターへ向かうのを見ましたよ！' }],
        choices: [
          { labelEn: 'Did you tell Kevin the key log says 12:00 AM?', labelJa: 'Kevinに鍵ログが12:00 AMと出ていることを伝えましたか？', nextNodeId: 'claire_ok' },
          { labelEn: 'Did you steal the watch?', labelJa: '時計を盗みましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is the restaurant open at midnight?', labelJa: 'レストランは深夜0時に開いていますか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '01:03', delay: 650, en: 'No, the restaurant closes at 22:00! Ask Kevin about the log!', ja: 'いいえ、レストランは22:00に閉まります！Kevinに聞いてみてください！' }],
        choices: [{ labelEn: 'Did Kevin see the 12:00 AM log?', labelJa: 'Kevinは12:00 AMのログを見ましたか？', nextNodeId: 'claire_ok' }]
      },
      claire_ok: { messages: [{ sender: 'partner', time: '01:03', delay: 650, en: 'Yes, I mentioned "12:00 AM" and he immediately smiled!', ja: 'はい、「12:00 AM」と言ったら彼が急にニヤッと笑ったんです！' }], advanceChapter: 2, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '01:04', delay: 650, en: 'I was asleep in the staff room at midnight. All guests know the hotel restaurant is only open at noon, not midnight!', ja: '深夜0時はスタッフルームで寝ていたよ。レストランが開いているのは昼だけだ！' }],
        choices: [
          { labelEn: 'Good to know, thanks!', labelJa: '参考になります、ありがとう！', nextNodeId: 'leo_ok' },
          { labelEn: 'Did you eat lunch at midnight?', labelJa: '深夜0時にランチを食べましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is the gold watch?', labelJa: '金時計はどこですか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '01:05', delay: 650, en: 'Lunch is at 12:00 PM (noon)!', ja: 'ランチは12:00 PM（正午）だよ！' }],
        choices: [{ labelEn: 'Right, thanks!', labelJa: '確かに、ありがとう！', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '01:05', delay: 600, en: 'Go talk to Kevin!', ja: 'Kevinと話してみてくれ！' }], choices: [] },
      kevin_start: {
        messages: [{ sender: 'partner', time: '01:06', delay: 700, en: 'Ha! You said the door opened at 12:00 AM? Look at my restaurant receipt: "12:00 PM — Steak Lunch!" I was eating lunch!', ja: 'ハハ！ドアが開いたのは12:00 AMなんだろ？俺のレストランの領収書を見ろ：「12:00 PM — ステーキランチ」だ！俺はランチを食べていたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] 12:00 AM is MIDNIGHT, NOT noon (12:00 PM)! Your lunch receipt proves nothing for midnight!', labelJa: '【証拠突きつけ】12:00 AMは正午ではなく「深夜0時」です！昼食のレシートは深夜0時のアリバイになりません！', requiresEvidence: 'ev_c29_keylog', nextNodeId: 'kevin_cornered' },
          { labelEn: 'How was the steak?', labelJa: 'ステーキは美味しかったですか？', nextNodeId: 'kevin_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Oh, 12:00 AM and 12:00 PM are the same!', labelJa: 'ああ、12:00 AMと12:00 PMは同じですね！', nextNodeId: 'kevin_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      kevin_wrong: {
        messages: [{ sender: 'partner', time: '01:07', delay: 650, en: 'Delicious! So I’m totally free to go, right?', ja: '最高だったよ！これで無実だな？' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! 12:00 AM is MIDNIGHT! 12:00 PM is noon!', labelJa: '【証拠突きつけ】待て！12:00 AMは深夜0時だ！昼は12:00 PMだぞ！', requiresEvidence: 'ev_c29_keylog', nextNodeId: 'kevin_cornered' }
        ]
      },
      kevin_cornered: {
        messages: [{ sender: 'partner', time: '01:08', delay: 850, en: 'W-What?! Why isn’t 12:00 AM noon?! I hated English class...!! Fine, I unlocked the suite at midnight...!', ja: 'な、なんだと！？なんで12:00 AMが昼じゃないんだよ！？英語の授業が大嫌いだったんだ…！！分かった、深夜0時に侵入したよ…！' }],
        giveEvidence: 'ev_c29_ampm',
        advanceChapter: 3,
        choices: []
      }
    }
  }
);

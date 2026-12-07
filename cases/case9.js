// =========================================================
// CASE #09: The Phantom Opera Murder (本格長編)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case9',
  code: 'CASE #09',
  levelTag: 'hard',
  title: 'The Phantom Opera Murder',
  difficulty: '🔥 本格長編 (舞台裏ミステリー)',
  summary: 'オペラ劇場のVIP楽屋で主役の歌姫が毒殺された！ライバル歌手への疑惑が覆る二転三転の真相と、衣装部屋に隠された毒物の痕跡を暴け。',
  totalChapters: 5,

  aiProfile: {
    name: 'AI NOVA (Master)',
    targetSeconds: 290,
    transCount: 2,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Inspecting VIP dressing room...', transUsed: 0 },
      { atSec: 70, chapter: 2, status: 'Clearing Sophia’s tea alibi...', transUsed: 1 },
      { atSec: 145, chapter: 3, status: 'Checking stage left lighting...', transUsed: 1 },
      { atSec: 220, chapter: 4, status: 'Searching the Costume Room...', transUsed: 2 },
      { atSec: 265, chapter: 5, status: 'Confronting Elise...', transUsed: 2 }
    ]
  },

  hints: [
    '最初はライバル歌手の Sophia が毒入りハーブティーを淹れたように見えますが、カップから検出されたのは「喉飴の成分」だけで、毒は「口紅（lipstick）」に塗られていました！',
    '演出家の Marco から「19:15に stage left（下手・衣装部屋側）からVIP楽屋へ入る人影を見た」という証言を得ましょう。',
    '衣装担当の Elise が解放されたら、警察からの緊急報告（アイロン台から検出された毒物粉末）を突きつけましょう！'
  ],

  suspects: [
    { id: 'sophia', name: 'Sophia (Rival Singer)' },
    { id: 'marco', name: 'Marco (Stage Director)' },
    { id: 'julian', name: 'Julian (Rich Sponsor)' },
    { id: 'elise', name: 'Elise (Costume Designer)' }
  ],

  solution: {
    culpritId: 'elise',
    evidenceId: 'ev_lipstick_powder',
    truthJa: '真犯人は衣装担当の Elise。歌姫の口紅に毒を塗り、衣装部屋のアイロン台にその毒物粉末を残していた。',
    detailedSolutionJa:
      '【真犯人】Elise（衣装担当）\n【決定的証拠】Poisoned Lipstick & Powder（口紅と衣装部屋の毒物粉末）\n\n【事件タイムライン＆二転三転の真相】\n・19:00：ライバルのSophiaが楽屋にハーブティーを届ける（毒は入っていなかった）。\n・19:15：演出家Marcoが舞台下手（stage left：衣装部屋側）からVIP楽屋へ入る白い手袋の人物を目撃。\n・19:20：主役の歌姫が本番用の「口紅（lipstick）」を塗った直後に倒れて死亡。\n\n【なぜSophiaではなくEliseなのか？】\n1. ハーブティーに毒はなく、毒物は「口紅」に仕込まれていました。\n2. 衣装部屋のアイロン台から、口紅に塗られたのと同じ毒物粉末と白い手袋の繊維が検出されました。\n3. 歌姫はEliseのデザインした衣装を「安っぽい」と本番直前に破り捨て、Eliseを解雇しようとしていたため、Eliseが殺意を抱きました。'
  },

  evidences: {
    ev_lipstick_report: {
      id: 'ev_lipstick_report',
      title: 'Forensic Lipstick Check (口紅の毒物)',
      desc: 'The herbal tea was clean! The poison was actually smeared on the diva’s stage lipstick at 19:15.',
      descJa: 'ハーブティーは無毒だった！毒は19:15頃に歌姫の舞台用口紅に塗られていた。',
      source: 'Det. Miller'
    },
    ev_sophia_clear: {
      id: 'ev_sophia_clear',
      title: 'Sophia’s Microphone Log (マイク音声記録)',
      desc: 'Sophia was singing on the main stage from 19:10 to 19:25 in front of 20 crew members.',
      descJa: 'Sophiaは19:10〜19:25までスタッフ20人の前でステージ上でリハーサルをしていた。',
      source: 'Sophia'
    },
    ev_marco_stage: {
      id: 'ev_marco_stage',
      title: 'Marco’s Stage Left Sighting (下手の目撃)',
      desc: 'At 19:15, Marco saw someone wearing white sewing gloves entering the VIP room from the Costume Room (stage left).',
      descJa: '19:15にMarcoは衣装部屋側（stage left）から白い裁縫用手袋を着けた人物がVIP楽屋に入るのを目撃した。',
      source: 'Marco'
    },
    ev_lipstick_powder: {
      id: 'ev_lipstick_powder',
      title: 'Poisoned Lipstick & Powder (衣装部屋の毒物粉末)',
      desc: 'Forensics found the exact same poison powder on Elise’s ironing board in the Costume Room!',
      descJa: '鑑識が衣装部屋にあるEliseのアイロン台から、口紅と完全に一致する毒物粉末を検出した！',
      source: 'Det. Miller'
    }
  },

  evidenceTriggers: {
    ev_marco_stage: [
      { roomId: 'miller', nodeId: 'miller_search_costume' }
    ]
  },

  rooms: [
    { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
    { id: 'sophia', name: 'Sophia', role: 'Rival Singer', avatar: '🎤', unlocked: true, startNodeId: 'sophia_start' },
    { id: 'marco', name: 'Marco', role: 'Stage Director', avatar: '🎬', unlocked: true, startNodeId: 'marco_start' },
    { id: 'julian', name: 'Julian', role: 'Rich Sponsor', avatar: '🎩', unlocked: true, startNodeId: 'julian_start' },
    { id: 'elise', name: 'Elise', role: 'Costume Designer', avatar: '🪡', unlocked: false, startNodeId: 'elise_start' }
  ],

  nodes: {
    miller_start: {
      messages: [
        { sender: 'partner', time: '19:40', delay: 650, en: 'The lead soprano collapsed and died at 19:20 inside the VIP dressing room.', ja: '主役のソプラノ歌手が19:20にVIP楽屋で倒れて死亡した。' },
        { sender: 'partner', time: '19:40', delay: 850, en: 'Everyone suspected her herbal tea, but lab tests proved the tea was clean! The poison was smeared on her stage lipstick!', ja: '最初はハーブティーが疑われたが、検査で紅茶は無毒だった！毒は彼女の「舞台用口紅（lipstick）」に塗られていたんだ！' }
      ],
      giveEvidence: 'ev_lipstick_report',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Got it! I will question Sophia, Marco, and Julian.', labelJa: '了解！Sophia、Marco、Julianを尋問します。', nextNodeId: 'miller_ok' },
        { labelEn: 'Arrest Sophia right now for the herbal tea!', labelJa: 'ハーブティーの件で今すぐSophiaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
        { labelEn: 'Maybe the diva poisoned her own lipstick.', labelJa: '自分で口紅に毒を塗ったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    miller_wrong: {
      messages: [{ sender: 'partner', time: '19:41', delay: 700, en: 'Pay attention! The tea was clean, and it was definitely murder. Talk to Marco about who entered the VIP room at 19:15.', ja: 'よく聞いてくれ！紅茶は無毒で、明らかに殺人だ。19:15に誰がVIP楽屋に入ったかMarcoに聞いてみてくれ。' }],
      choices: [{ labelEn: 'Understood, questioning them now.', labelJa: '分かりました、今すぐ聞き込みます。', nextNodeId: 'miller_ok' }]
    },
    miller_ok: {
      messages: [{ sender: 'partner', time: '19:41', delay: 600, en: 'Standing by for any leads on who was near the VIP room at 19:15.', ja: '19:15にVIP楽屋付近にいた人物の手がかりを待っている。' }],
      choices: []
    },
    // ev_marco_stage 入手で自動発火
    miller_search_costume: {
      messages: [
        { sender: 'partner', time: '19:48', delay: 850, en: 'URGENT UPDATE! Based on Marco’s sighting, we searched the Costume Room (stage left)!', ja: '緊急報告！Marcoの目撃証言をもとに衣装部屋（stage left）を捜索した！' },
        { sender: 'partner', time: '19:48', delay: 900, en: 'We found traces of the exact same lipstick poison powder on Elise’s ironing board! I just unlocked Elise’s contact for you.', ja: 'Eliseのアイロン台から、口紅の毒と完全に一致する粉末が検出されたぞ！Eliseの連絡先を解放した！' }
      ],
      giveEvidence: 'ev_lipstick_powder',
      unlockRoom: 'elise',
      advanceChapter: 4,
      choices: []
    },
    sophia_start: {
      messages: [{ sender: 'partner', time: '19:42', delay: 700, en: 'I only brought her herbal tea at 19:00 because we are rivals, not murderers!', ja: '19:00にハーブティーを届けただけよ！ライバルだけど人殺しじゃないわ！' }],
      choices: [
        { labelEn: 'Where were you between 19:10 and 19:25?', labelJa: '19:10から19:25の間はどこにいましたか？', nextNodeId: 'sophia_alibi' },
        { labelEn: 'You put poison in the tea AND the lipstick!', labelJa: '紅茶にも口紅にも毒を入れたんだろ！', nextNodeId: 'sophia_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Did you sneak backstage during the mic check?', labelJa: 'マイクチェック中に舞台裏へ忍び込みましたか？', nextNodeId: 'sophia_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    sophia_wrong: {
      messages: [{ sender: 'partner', time: '19:43', delay: 700, en: 'No! Twenty crew members watched me sing on stage!', ja: '違うわ！20人のスタッフがステージで歌う私を見ていたのよ！' }],
      choices: [{ labelEn: 'Okay, confirm your 19:10–19:25 alibi.', labelJa: 'なるほど、19:10〜19:25のアリバイを確認させて。', nextNodeId: 'sophia_alibi' }]
    },
    sophia_alibi: {
      messages: [{ sender: 'partner', time: '19:43', delay: 800, en: 'I was on the main stage from 19:10 to 19:25 doing mic checks in front of 20 staff members.', ja: '19:10から19:25まで、20人のスタッフの前でメインステージのマイクチェックをしていたわ。' }],
      giveEvidence: 'ev_sophia_clear',
      advanceChapter: 2,
      choices: []
    },
    marco_start: {
      messages: [{ sender: 'partner', time: '19:44', delay: 700, en: 'What a disaster... I was checking the stage lights near the VIP corridor at 19:15.', ja: '大惨事だ…19:15にはVIP通路の近くで舞台照明を確認していたよ。' }],
      choices: [
        { labelEn: 'Did you see anyone entering the VIP dressing room at 19:15?', labelJa: '19:15にVIP楽屋へ入る人を見ましたか？', nextNodeId: 'marco_saw' },
        { labelEn: 'Did you drop a spotlight on the diva?', labelJa: 'スポットライトを落としましたか？', nextNodeId: 'marco_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Why did you cancel tonight’s opera?', labelJa: 'なぜ今夜のオペラを中止したのですか？', nextNodeId: 'marco_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    marco_wrong: {
      messages: [{ sender: 'partner', time: '19:45', delay: 700, en: 'Focus, Detective! Ask me about the person I saw from stage left!', ja: '集中してくれ、探偵！stage left（下手）で見た人物について聞いてくれ！' }],
      choices: [{ labelEn: 'Who did you see from stage left at 19:15?', labelJa: '19:15にstage left（下手）で誰を見ましたか？', nextNodeId: 'marco_saw' }]
    },
    marco_saw: {
      messages: [{ sender: 'partner', time: '19:45', delay: 850, en: 'At 19:15, I saw someone in white sewing gloves slipping into the VIP room from the Costume Room (stage left)!', ja: '19:15に、衣装部屋側（stage left）から白い裁縫用手袋を着けた人物がVIP楽屋へ忍び込むのを見たんだ！' }],
      giveEvidence: 'ev_marco_stage',
      advanceChapter: 3,
      choices: []
    },
    julian_start: {
      messages: [{ sender: 'partner', time: '19:46', delay: 700, en: 'I am the opera house sponsor. I was in the VIP balcony box all evening.', ja: '私は劇場のスポンサーだ。一晩中VIPバルコニー席にいたよ。' }],
      choices: [
        { labelEn: 'Did the diva have any trouble with the backstage staff?', labelJa: '歌姫は舞台裏のスタッフと何かトラブルを抱えていましたか？', nextNodeId: 'julian_motive' },
        { labelEn: 'You poisoned her because you lost money!', labelJa: '損をしたから毒殺したんですね！', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Did you visit her dressing room at 19:15?', labelJa: '19:15に彼女の楽屋を訪ねましたか？', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    julian_wrong: {
      messages: [{ sender: 'partner', time: '19:47', delay: 700, en: 'Preposterous! If you want a real motive, ask about her fight with the costume designer!', ja: '馬鹿馬鹿しい！本当の動機が知りたいなら、衣装担当との喧嘩について聞きたまえ！' }],
      choices: [{ labelEn: 'Tell me about her trouble with the backstage staff.', labelJa: '舞台裏のスタッフとのトラブルについて教えてください。', nextNodeId: 'julian_motive' }]
    },
    julian_motive: {
      messages: [{ sender: 'partner', time: '19:47', delay: 800, en: 'Just before rehearsal, the diva tore Elise’s new dress apart, calling it "cheap trash," and threatened to fire Elise tonight!', ja: 'リハーサル直前、歌姫がEliseの新作ドレスを「安物のゴミ」と呼んで引き裂き、今夜クビにすると脅していたんだ！' }],
      choices: []
    },
    elise_start: {
      messages: [{ sender: 'partner', time: '19:49', delay: 750, en: 'Detective... I was just repairing a torn dress in the Costume Room. I never touched her lipstick!', ja: '探偵さん…私は衣装部屋で破れたドレスを直していただけです。口紅になんて触っていません！' }],
      choices: [
        { labelEn: '[Present Evidence] The same poison powder was found on your ironing board, and Marco saw white sewing gloves!', labelJa: '【証拠突きつけ】あなたのアイロン台から同じ毒物粉末が出ました！白い裁縫手袋も目撃されています！', requiresEvidence: ['ev_marco_stage', 'ev_lipstick_powder'], nextNodeId: 'elise_cornered' },
        { labelEn: 'Did you poison Sophia’s herbal tea?', labelJa: 'Sophiaのハーブティーに毒を入れましたか？', nextNodeId: 'elise_wrong', isWrong: true, penaltySec: 12 },
        { labelEn: 'Why did you use blue gloves?', labelJa: 'なぜ青い手袋を使ったのですか？', nextNodeId: 'elise_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    elise_wrong: {
      messages: [{ sender: 'partner', time: '19:50', delay: 700, en: 'That’s not what happened! You don’t have any real proof against me.', ja: 'そんなことしていません！私に対する証拠などないはずです。' }],
      choices: [
        { labelEn: '[Present Evidence] The same poison powder was found on your ironing board, and Marco saw white sewing gloves!', labelJa: '【証拠突きつけ】あなたのアイロン台から同じ毒物粉末が出ました！白い裁縫手袋も目撃されています！', requiresEvidence: ['ev_marco_stage', 'ev_lipstick_powder'], nextNodeId: 'elise_cornered' }
      ]
    },
    elise_cornered: {
      messages: [{ sender: 'partner', time: '19:51', delay: 950, en: 'No... I wiped the ironing board clean...! She ruined my life’s work in seconds... I couldn’t forgive her...!', ja: '嘘…アイロン台は綺麗に拭いたはずなのに…！彼女は私の生涯の作品を一瞬で台無しにしたの…許せなかったのよ…！' }],
      advanceChapter: 5,
      choices: []
    }
  }
});

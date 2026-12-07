// =========================================================
// CASE #07: The Poisoned Espresso (高校標準)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case7',
  code: 'CASE #07',
  levelTag: 'high',
  title: 'The Poisoned Espresso',
  difficulty: '📘 高校標準 (CEFR B1)',
  summary: '閉店後のカフェでオーナーが毒殺された！防犯カメラの死角と「カップの種類・POSレジ記録」に隠された嘘を見抜け。',
  totalChapters: 4,

  aiProfile: {
    name: 'AI NOVA (Standard)',
    targetSeconds: 220,
    transCount: 1,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Checking cafe crime scene...', transUsed: 0 },
      { atSec: 70, chapter: 2, status: 'Inspecting POS register logs...', transUsed: 1 },
      { atSec: 145, chapter: 3, status: 'Questioning Emma & Sora...', transUsed: 1 },
      { atSec: 195, chapter: 4, status: 'Catching the cup contradiction...', transUsed: 1 }
    ]
  },

  hints: [
    'Det. Miller の報告：オーナーの机には「白い陶器マグ（ceramic mug）」だけが置かれていました。',
    'バリスタの Sora から20:05のPOSレジ監査記録を、配達員の Lucas から「20:10に裏口で誰を見たか」を聞き出しましょう。',
    'アルバイトの Emma は「20:00にオーナーが紙コップ（paper cup）で飲んでいるのを見てから帰った」と言いますが、現場には陶器マグしかありません！さらにLucasが20:10にEmmaが裏口から戻るのを目撃しています。'
  ],

  suspects: [
    { id: 'sora', name: 'Sora (Head Barista)' },
    { id: 'emma', name: 'Emma (Part-time Staff)' },
    { id: 'lucas', name: 'Lucas (Delivery Driver)' }
  ],

  solution: {
    culpritId: 'emma',
    evidenceId: 'ev_pos_log',
    truthJa: '真犯人はバイトの Emma。オーナーにレジ金の横領を問い詰められ、20:10に裏口から戻って陶器マグに毒を入れた。',
    detailedSolutionJa:
      '【真犯人】Emma（アルバイトスタッフ）\n【決定的証拠】POS Register Audit（レジ監査ログ）\n\n【事件タイムライン】\n・20:00：カフェ閉店。Soraはゴミ出しへ、Emmaは一度退勤したふりをする。\n・20:05：オーナーがPOSレジの不審なマイナス処理（横領）に気づき、記録を印刷。\n・20:10：Emmaが裏口から戻り（Lucasが目撃）、オーナーの陶器マグに毒を混入。\n\n【なぜEmmaの嘘がバレたのか？】\nEmmaは「20:00にオーナーが『紙コップ』で飲んでいるのを見て帰った」と主張しましたが、オーナーは閉店後いつも「陶器マグ（ceramic mug）」を使っており、紙コップはゴミ箱にもありませんでした。さらにレジの記録からEmmaの横領動機も完全に立証されました。'
  },

  evidences: {
    ev_mug_scene: {
      id: 'ev_mug_scene',
      title: 'Ceramic Mug Scene (現場のマグカップ)',
      desc: 'The owner drank poisoned espresso from a white ceramic mug at 20:15. No paper cups were used after closing.',
      descJa: 'オーナーは20:15に白い陶器マグで毒入りエスプレッソを飲んだ。閉店後に紙コップは使われていない。',
      source: 'Det. Miller'
    },
    ev_lucas_eye: {
      id: 'ev_lucas_eye',
      title: 'Lucas Delivery Log (目撃と配達記録)',
      desc: 'Lucas delivered milk at 20:10 and saw Emma sneaking back through the back door!',
      descJa: 'Lucasは20:10に牛乳を配達した際、Emmaが裏口からこっそり店内に戻るのを目撃した！',
      source: 'Lucas'
    },
    ev_pos_log: {
      id: 'ev_pos_log',
      title: 'POS Register Audit (レジ横領ログ)',
      desc: 'At 20:05, the owner printed a register audit showing $500 missing under Emma’s staff ID!',
      descJa: '20:05にオーナーが印刷したレジ監査記録に、EmmaのIDによる500ドルの不正引き出しが記録されていた！',
      source: 'Sora'
    }
  },

  rooms: [
    { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
    { id: 'sora', name: 'Sora', role: 'Head Barista', avatar: '☕', unlocked: true, startNodeId: 'sora_start' },
    { id: 'lucas', name: 'Lucas', role: 'Delivery Driver', avatar: '🚚', unlocked: true, startNodeId: 'lucas_start' },
    { id: 'emma', name: 'Emma', role: 'Part-time Staff', avatar: '🧁', unlocked: true, startNodeId: 'emma_start' }
  ],

  nodes: {
    miller_start: {
      messages: [
        { sender: 'partner', time: '20:40', delay: 650, en: 'The owner of Cafe Noir was poisoned at 20:15 after closing.', ja: 'カフェ・ノワールのオーナーが閉店後の20:15に毒殺された。' },
        { sender: 'partner', time: '20:40', delay: 850, en: 'On his desk, we found a single white ceramic mug containing poisoned espresso. No paper cups anywhere.', ja: '机の上には毒入りエスプレッソが入った白い陶器マグが1つだけ。紙コップはどこにもない。' }
      ],
      giveEvidence: 'ev_mug_scene',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Let’s check the staff and the delivery driver.', labelJa: 'スタッフと配達員に話を聞いてみます。', nextNodeId: 'miller_ok' },
        { labelEn: 'Maybe the espresso beans expired.', labelJa: 'コーヒー豆の賞味期限切れでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Arrest Sora because he knows how to make espresso.', labelJa: 'エスプレッソを淹れられるSoraを即逮捕しよう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    miller_wrong: {
      messages: [{ sender: 'partner', time: '20:41', delay: 700, en: 'No, lab tests confirmed synthetic poison! Ask Sora about the register too.', ja: '違う、検査で毒物が出たんだ！Soraにはレジの記録についても聞いてみてくれ。' }],
      choices: [{ labelEn: 'Understood, questioning them now.', labelJa: '了解、今すぐ聞き込みます。', nextNodeId: 'miller_ok' }]
    },
    miller_ok: {
      messages: [{ sender: 'partner', time: '20:41', delay: 600, en: 'Check Sora, Lucas, and Emma carefully!', ja: 'Sora、Lucas、Emmaの証言を慎重に照合してくれ！' }],
      choices: []
    },
    sora_start: {
      messages: [{ sender: 'partner', time: '20:42', delay: 700, en: 'I took out the trash at 20:05 and went straight home. Wait—something weird was printed at the POS register.', ja: '20:05にゴミを出してすぐ帰ったよ。あ、でもレジに奇妙なレシートが印刷されていたんだ。' }],
      choices: [
        { labelEn: 'What was printed on the POS register at 20:05?', labelJa: '20:05にレジに何が印刷されていたのですか？', nextNodeId: 'sora_pos' },
        { labelEn: 'Did you poison the sugar jar?', labelJa: '砂糖壺に毒を入れたのはあなたですか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Why did you leave the trash outside?', labelJa: 'なぜゴミを外に出したのですか？', nextNodeId: 'sora_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    sora_wrong: {
      messages: [{ sender: 'partner', time: '20:43', delay: 700, en: 'No! The owner was checking the cash register right before I left!', ja: '違うよ！俺が出る直前にオーナーがレジのお金を調べていたんだ！' }],
      choices: [{ labelEn: 'Tell me what the register audit showed.', labelJa: 'レジの監査記録に何が出ていたか教えてください。', nextNodeId: 'sora_pos' }]
    },
    sora_pos: {
      messages: [{ sender: 'partner', time: '20:43', delay: 850, en: 'The owner printed an audit at 20:05 showing $500 missing under Emma’s staff ID! He looked furious.', ja: '20:05にオーナーが印刷した記録に、EmmaのIDで500ドルが抜かれた履歴があったんだ！オーナーは激怒していたよ。' }],
      giveEvidence: 'ev_pos_log',
      advanceChapter: 2,
      choices: []
    },
    lucas_start: {
      messages: [{ sender: 'partner', time: '20:44', delay: 700, en: 'I arrived at the back alley at 20:10 to drop off milk.', ja: '20:10に牛乳を届けに裏通りに着いたんだ。' }],
      choices: [
        { labelEn: 'Did you see anyone at the back door at 20:10?', labelJa: '20:10に裏口で誰かを見ましたか？', nextNodeId: 'lucas_saw' },
        { labelEn: 'Did you put poison in the milk?', labelJa: '牛乳に毒を混ぜましたか？', nextNodeId: 'lucas_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'How much does a cup of espresso cost?', labelJa: 'エスプレッソ1杯いくらですか？', nextNodeId: 'lucas_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    lucas_wrong: {
      messages: [{ sender: 'partner', time: '20:45', delay: 700, en: 'Come on! Ask me who I saw at the back door!', ja: 'おいおい！裏口で誰を見たか聞いてくれよ！' }],
      choices: [{ labelEn: 'Sorry. Who did you see at the back door at 20:10?', labelJa: '失礼。20:10に裏口で誰を見ましたか？', nextNodeId: 'lucas_saw' }]
    },
    lucas_saw: {
      messages: [{ sender: 'partner', time: '20:45', delay: 800, en: 'I saw Emma sneaking back inside through the back door at 20:10! She looked panicked.', ja: '20:10にEmmaが裏口からこっそり店内に戻るのを見たよ！すごく焦っていたな。' }],
      giveEvidence: 'ev_lucas_eye',
      advanceChapter: 3,
      choices: []
    },
    emma_start: {
      messages: [{ sender: 'partner', time: '20:46', delay: 750, en: 'I left at 20:00 sharp! The owner was waving goodbye while holding a paper to-go cup!', ja: '私は20:00きっかりに帰りました！オーナーはテイクアウト用の紙コップを持って手を振ってくれましたよ！' }],
      choices: [
        { labelEn: '[Present Evidence] There are no paper cups, Lucas saw you at 20:10, AND $500 is missing under your ID!', labelJa: '【証拠突きつけ】紙コップはなく、20:10に目撃され、あなたのIDで500ドルが消えています！', requiresEvidence: ['ev_lucas_eye', 'ev_pos_log'], nextNodeId: 'emma_cornered' },
        { labelEn: 'Did you forget your apron?', labelJa: 'エプロンを忘れましたか？', nextNodeId: 'emma_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'You poisoned Lucas’s truck!', labelJa: 'Lucasのトラックに毒を仕掛けましたね！', nextNodeId: 'emma_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    emma_wrong: {
      messages: [{ sender: 'partner', time: '20:47', delay: 700, en: 'I have no idea what you mean. You have no proof!', ja: '何のことか分かりません。証拠なんてないはずです！' }],
      choices: [
        { labelEn: '[Present Evidence] There are no paper cups, Lucas saw you at 20:10, AND $500 is missing under your ID!', labelJa: '【証拠突きつけ】紙コップはなく、20:10に目撃され、あなたのIDで500ドルが消えています！', requiresEvidence: ['ev_lucas_eye', 'ev_pos_log'], nextNodeId: 'emma_cornered' }
      ]
    },
    emma_cornered: {
      messages: [{ sender: 'partner', time: '20:48', delay: 900, en: 'N-No...! He said he was going to call the police about the $500... I panicked and put it in his mug...!', ja: 'そ、そんな…！500ドルのことで警察を呼ぶって言うから…パニックになってマグカップに入れてしまったの…！' }],
      advanceChapter: 4,
      choices: []
    }
  }
});

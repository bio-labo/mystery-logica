// =========================================================
// CASE #00: The Poisoned Water Bottle (中学英語・入門編)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case0',
  code: 'CASE #00',
  levelTag: 'junior',
  title: 'The Poisoned Water Bottle',
  difficulty: '🌱 中学英語 (入門)',
  summary: '放課後の体育館でコーチが毒入りドリンクを飲んで倒れた！中学英語のDMから「犯人しか知らない一言」と「アリバイの真偽」を見抜け。',
  totalChapters: 3,

  aiProfile: {
    name: 'AI NOVA (Rookie)',
    targetSeconds: 165,
    transCount: 0,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Checking Police message...', transUsed: 0 },
      { atSec: 55, chapter: 2, status: 'Checking Kenji’s umbrella & Lisa...', transUsed: 0 },
      { atSec: 115, chapter: 3, status: 'Catching Mr. Sato’s slip...', transUsed: 0 }
    ]
  },

  hints: [
    'まずは Officer Bob のメモをよく読みましょう。「ボトルの色」は犯人しか知らない秘密です。',
    'Kenji には「16:00に帰った証拠」、Lisa には「16:15に体育館付近で誰を見たか」を順番に聞いてみましょう。',
    'Mr. Sato に「16:15に体育館から出るのを見られた」と問い詰めると、誰も教えていないはずの「ボトルの色」をうっかり口にします！'
  ],

  suspects: [
    { id: 'kenji', name: 'Kenji (Basketball Captain)' },
    { id: 'lisa', name: 'Lisa (Team Manager)' },
    { id: 'sato', name: 'Mr. Sato (Assistant Coach)' }
  ],

  solution: {
    culpritId: 'sato',
    evidenceId: 'ev_sato_slip',
    truthJa: '真犯人はアシスタントコーチの Mr. Sato。警察が公開していなかった「緑のボトル」をうっかり口にした。',
    detailedSolutionJa:
      '【真犯人】Mr. Sato（アシスタントコーチ）\n【決定的証拠】Mr. Sato’s Slip（失言メモ）\n\n【事件タイムライン】\n・16:00：部活終了。Kenjiはすぐ帰宅。Lisaは部室でタオル洗い開始。\n・16:15：雨が降り始める。Mr. Satoが白い紙袋を持って体育館から出てくるのをLisaが目撃。\n・16:20：Kenコーチが水筒を飲んで倒れる。\n\n【容疑者別の検証】\n・Kenji（シロ）：16:15の雨より前に帰宅していたため、傘が「totally dry（完全に乾いている）」ことでアリバイ成立。\n・Lisa（シロ）：2人の先生に部室で目撃されておりアリバイ成立。\n・Mr. Sato（クロ）：「職員室にずっといた」と嘘をつき、さらに警察が伏せていた水筒の色を自ら口走った。\n\n【英語の推理ポイント】\nPolice Memo の "kept the color a secret" と、Mr. Sato の "green bottle" を結びつけるのが鍵でした！'
  },

  evidences: {
    ev_police_memo: {
      id: 'ev_police_memo',
      title: 'Police Memo (警察メモ)',
      desc: 'Coach Ken drank from his water bottle at 16:20 and collapsed. We kept the color of the bottle a secret!',
      descJa: 'Kenコーチは16:20に水筒を飲んで倒れた。水筒の色は警察が秘密にしている！',
      source: 'Officer Bob'
    },
    ev_rain_umbrella: {
      id: 'ev_rain_umbrella',
      title: 'Wet Umbrella Check (乾いた傘)',
      desc: 'It started raining at 16:15. Kenji left school at 16:00, so his umbrella is completely dry.',
      descJa: '16:15に雨が降り始めた。Kenjiは16:00に学校を出たので傘は完全に乾いている。',
      source: 'Kenji'
    },
    ev_lisa_eye: {
      id: 'ev_lisa_eye',
      title: 'Lisa’s Witness Note (Lisaの目撃)',
      desc: 'Lisa saw Mr. Sato leaving the gym at 16:15 carrying a small white paper bag.',
      descJa: 'Lisaは16:15にMr. Satoが小さな白い紙袋を持って体育館から出てくるのを目撃した。',
      source: 'Lisa'
    },
    ev_sato_slip: {
      id: 'ev_sato_slip',
      title: 'Mr. Sato’s Slip (失言メモ)',
      desc: 'Mr. Sato said "green bottle", even though the police never told anyone the bottle color!',
      descJa: '警察が誰にも教えていないはずの「緑のボトル」という言葉をMr. Satoが口にした！',
      source: 'Mr. Sato'
    }
  },

  rooms: [
    {
      id: 'bob',
      name: 'Officer Bob',
      role: 'Police • Partner',
      avatar: '👮',
      unlocked: true,
      startNodeId: 'bob_start'
    },
    {
      id: 'kenji',
      name: 'Kenji',
      role: 'Student • Captain',
      avatar: '🏀',
      unlocked: true,
      startNodeId: 'kenji_start'
    },
    {
      id: 'lisa',
      name: 'Lisa',
      role: 'Student • Manager',
      avatar: '🧢',
      unlocked: true,
      startNodeId: 'lisa_start'
    },
    {
      id: 'sato',
      name: 'Mr. Sato',
      role: 'Assistant Coach',
      avatar: '🕶️',
      unlocked: true,
      startNodeId: 'sato_start'
    }
  ],

  nodes: {
    bob_start: {
      messages: [
        {
          sender: 'partner',
          time: '16:35',
          delay: 600,
          en: 'Hello! Coach Ken drank from his water bottle and collapsed at 16:20. Someone put sleeping pills in it!',
          ja: 'こんにちは！16:20にKenコーチが水筒を飲んで倒れた。誰かが睡眠薬を入れたんだ！'
        },
        {
          sender: 'partner',
          time: '16:35',
          delay: 800,
          en: 'Important tip: Do NOT tell anyone the color of the bottle. Only the culprit knows it!',
          ja: '重要なヒント：水筒の色は誰にも言うなよ。犯人しか知らない情報だ！'
        }
      ],
      giveEvidence: 'ev_police_memo',
      advanceChapter: 1,
      choices: [
        {
          labelEn: 'Got it! What time did practice end today?',
          labelJa: '了解！今日の部活は何時に終わりましたか？',
          nextNodeId: 'bob_time'
        },
        {
          labelEn: 'Can I tell the suspects the color of the bottle right away?',
          labelJa: '容疑者にボトルの色をすぐ伝えてもいいですか？',
          nextNodeId: 'bob_wrong_color',
          isWrong: true,
          penaltySec: 10
        },
        {
          labelEn: 'Let’s arrest Kenji right now without asking!',
          labelJa: '質問せずに今すぐKenjiを逮捕しましょう！',
          nextNodeId: 'bob_wrong_arrest',
          isWrong: true,
          penaltySec: 10
        }
      ]
    },

    bob_wrong_color: {
      messages: [
        {
          sender: 'partner',
          time: '16:36',
          delay: 750,
          en: 'NO! If you tell them the color, we lose our best trap! Keep it secret!',
          ja: 'ダメだ！色を教えたら一番の罠が台無しになる！秘密にしておけ！'
        }
      ],
      choices: [
        {
          labelEn: 'Sorry! What time did practice end today?',
          labelJa: 'すみません！今日の部活は何時に終わりましたか？',
          nextNodeId: 'bob_time'
        }
      ]
    },

    bob_wrong_arrest: {
      messages: [
        {
          sender: 'partner',
          time: '16:36',
          delay: 750,
          en: 'Wait! We need proof before arresting any student. Talk to everyone first!',
          ja: '待て！生徒を逮捕するには証拠が必要だ。まずは全員と話してくれ！'
        }
      ],
      choices: [
        {
          labelEn: 'Okay. What time did practice end today?',
          labelJa: '分かりました。今日の部活は何時に終わりましたか？',
          nextNodeId: 'bob_time'
        }
      ]
    },

    bob_time: {
      messages: [
        {
          sender: 'partner',
          time: '16:36',
          delay: 700,
          en: 'Practice ended at 16:00. Also, heavy rain started at 16:15. Talk to Kenji, Lisa, and Mr. Sato!',
          ja: '練習は16:00に終わった。あと、16:15に強い雨が降り始めたよ。Kenji、Lisa、Mr. Satoと話してみて！'
        }
      ],
      choices: []
    },

    kenji_start: {
      messages: [
        {
          sender: 'partner',
          time: '16:36',
          delay: 700,
          en: 'What?! Coach Ken collapsed? I went straight home at 16:00!',
          ja: 'えっ！？Kenコーチが倒れたの？僕は16:00にまっすぐ家に帰ったよ！'
        }
      ],
      choices: [
        {
          labelEn: 'Can you prove you left before the rain at 16:15?',
          labelJa: '16:15の雨が降る前に帰った証拠はある？',
          nextNodeId: 'kenji_prove'
        },
        {
          labelEn: 'Did you touch his water bottle?',
          labelJa: '彼の水筒に触った？',
          nextNodeId: 'kenji_wrong',
          isWrong: true,
          penaltySec: 10
        },
        {
          labelEn: 'Why did you hate Coach Ken?',
          labelJa: 'どうしてKenコーチを憎んでいたの？',
          nextNodeId: 'kenji_wrong_hate',
          isWrong: true,
          penaltySec: 8
        }
      ]
    },

    kenji_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '16:37',
          delay: 750,
          en: 'His water bottle? I don’t even know what color it is! I left at 16:00.',
          ja: '彼の水筒？何色なのかすら知らないよ！16:00に帰ったんだから。'
        }
      ],
      choices: [
        {
          labelEn: 'Okay, how can you prove you left before 16:15?',
          labelJa: 'なるほど、16:15より前に帰った証拠は？',
          nextNodeId: 'kenji_prove'
        }
      ]
    },

    kenji_wrong_hate: {
      messages: [
        {
          sender: 'partner',
          time: '16:37',
          delay: 750,
          en: 'Hate him? No way! He made me captain! Ask me something real.',
          ja: '憎んでる？まさか！僕をキャプテンにしてくれた人だよ！まともな質問をしてくれ。'
        }
      ],
      choices: [
        {
          labelEn: 'Sorry. Can you prove you left before 16:15?',
          labelJa: 'ごめん。16:15前に帰った証拠はある？',
          nextNodeId: 'kenji_prove'
        }
      ]
    },

    kenji_prove: {
      messages: [
        {
          sender: 'partner',
          time: '16:37',
          delay: 800,
          en: 'Look at my umbrella! It started raining at 16:15, right? My umbrella is totally dry because I was already home!',
          ja: '僕の傘を見てよ！16:15に雨が降り始めたよね？僕の傘は完全に乾いてる。もう家にいたからね！'
        },
        {
          sender: 'partner',
          time: '16:38',
          delay: 750,
          en: 'By the way, Coach Ken and Mr. Sato were arguing about team money earlier today.',
          ja: 'そういえば、今日さっきKenコーチとMr. Satoが部費のことで言い争ってたよ。'
        }
      ],
      giveEvidence: 'ev_rain_umbrella',
      advanceChapter: 2,
      choices: []
    },

    lisa_start: {
      messages: [
        {
          sender: 'partner',
          time: '16:37',
          delay: 700,
          en: 'I was washing towels in the club room from 16:00 to 16:30. Two teachers saw me there.',
          ja: '私は16:00から16:30まで部室でタオルを洗っていました。2人の先生も見ていましたよ。'
        }
      ],
      choices: [
        {
          labelEn: 'Did you see anyone near the gym around 16:15?',
          labelJa: '16:15頃に体育館の近くで誰か見た？',
          nextNodeId: 'lisa_saw'
        },
        {
          labelEn: 'Did you put sleeping pills in the towels?',
          labelJa: 'タオルに睡眠薬を混ぜたのはあなた？',
          nextNodeId: 'lisa_wrong',
          isWrong: true,
          penaltySec: 10
        },
        {
          labelEn: 'What color was Coach Ken’s bottle?',
          labelJa: 'Kenコーチの水筒は何色でしたか？',
          nextNodeId: 'lisa_color'
        }
      ]
    },

    lisa_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '16:38',
          delay: 750,
          en: 'What?! That makes no sense! Please ask a serious question.',
          ja: 'はあ！？意味が分かりません！真面目に質問してください。'
        }
      ],
      choices: [
        {
          labelEn: 'Sorry. Did you see anyone near the gym around 16:15?',
          labelJa: 'すみません。16:15頃に体育館近くで誰か見ましたか？',
          nextNodeId: 'lisa_saw'
        }
      ]
    },

    lisa_color: {
      messages: [
        {
          sender: 'partner',
          time: '16:38',
          delay: 700,
          en: 'Sorry, I don’t know! Coach Ken always keeps his bottle inside his bag.',
          ja: 'ごめんなさい、知りません！Kenコーチはいつも水筒をバッグの中にしまっています。'
        }
      ],
      choices: [
        {
          labelEn: 'Okay. Did you see anyone near the gym around 16:15?',
          labelJa: 'なるほど。16:15頃に体育館近くで誰か見ましたか？',
          nextNodeId: 'lisa_saw'
        }
      ]
    },

    lisa_saw: {
      messages: [
        {
          sender: 'partner',
          time: '16:38',
          delay: 800,
          en: 'Yes! I saw Mr. Sato walking out of the gym at 16:15. He was holding a small white paper bag and looked very nervous.',
          ja: 'はい！16:15にMr. Satoが体育館から出てくるのを見ました。小さな白い紙袋を持っていて、すごく焦った様子でした。'
        }
      ],
      giveEvidence: 'ev_lisa_eye',
      choices: []
    },

    sato_start: {
      messages: [
        {
          sender: 'partner',
          time: '16:38',
          delay: 700,
          en: 'I heard about Coach Ken. I was in the teachers’ room all afternoon. I never went to the gym!',
          ja: 'Kenコーチのことは聞いたよ。私は午後ずっと職員室にいた。体育館には一度も行っていない！'
        }
      ],
      choices: [
        {
          labelEn: '[Present Witness] Lisa saw you leaving the gym at 16:15!',
          labelJa: '【証言を突きつける】16:15に体育館から出るのをLisaが見ています！',
          requiresEvidence: 'ev_lisa_eye',
          nextNodeId: 'sato_excuse'
        },
        {
          labelEn: 'Were you arguing with Coach Ken about team money?',
          labelJa: 'Kenコーチと部費のことで言い争っていましたよね？',
          nextNodeId: 'sato_money'
        },
        {
          labelEn: 'Did you use sleeping pills from the nurse’s office?',
          labelJa: '保健室の睡眠薬を使いましたね？',
          nextNodeId: 'sato_wrong',
          isWrong: true,
          penaltySec: 10
        }
      ]
    },

    sato_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '16:39',
          delay: 750,
          en: 'Sleeping pills? Do you have any proof? Talk to Lisa or Kenji before blaming me!',
          ja: '睡眠薬？証拠はあるのか？私を疑う前に他の人に聞いてきたらどうだ！'
        }
      ],
      choices: [
        {
          labelEn: '[Present Witness] Lisa saw you leaving the gym at 16:15!',
          labelJa: '【証言を突きつける】16:15に体育館から出るのをLisaが見ています！',
          requiresEvidence: 'ev_lisa_eye',
          nextNodeId: 'sato_excuse'
        },
        {
          labelEn: 'Were you arguing with Coach Ken earlier?',
          labelJa: 'さっきKenコーチと言い争っていましたよね？',
          nextNodeId: 'sato_money'
        }
      ]
    },

    sato_money: {
      messages: [
        {
          sender: 'partner',
          time: '16:39',
          delay: 750,
          en: 'That was just a small talk about buying new balls. It has nothing to do with this!',
          ja: '新しいボールを買う話をしてただけだ。この件とは関係ない！'
        }
      ],
      choices: [
        {
          labelEn: '[Present Witness] Lisa saw you leaving the gym at 16:15!',
          labelJa: '【証言を突きつける】16:15に体育館から出るのをLisaが見ています！',
          requiresEvidence: 'ev_lisa_eye',
          nextNodeId: 'sato_excuse'
        }
      ]
    },

    sato_excuse: {
      messages: [
        {
          sender: 'partner',
          time: '16:39',
          delay: 850,
          en: 'Fine! I went to the gym to grab my jacket, okay? I didn’t even go near Coach Ken’s bag!',
          ja: '分かったよ！ジャケットを取りに体育館へ行っただけだ！Kenコーチのバッグの近くになんて行ってない！'
        }
      ],
      choices: [
        {
          labelEn: 'Then why were you holding a white paper bag nervously?',
          labelJa: 'ではなぜ焦った様子で白い紙袋を持っていたのですか？',
          nextNodeId: 'sato_slip'
        },
        {
          labelEn: 'What time did it start raining?',
          labelJa: '雨が降り始めたのは何時ですか？',
          nextNodeId: 'sato_rain_miss',
          isWrong: true,
          penaltySec: 8
        },
        {
          labelEn: 'Okay, thank you for your cooperation.',
          labelJa: '分かりました、ご協力ありがとうございます。',
          nextNodeId: 'sato_rain_miss',
          isWrong: true,
          penaltySec: 8
        }
      ]
    },

    sato_rain_miss: {
      messages: [
        {
          sender: 'partner',
          time: '16:40',
          delay: 700,
          en: 'Hmph. If that’s all, leave me alone.',
          ja: 'ふん。それだけなら放っておいてくれ。'
        }
      ],
      choices: [
        {
          labelEn: 'Wait! Why were you holding a white paper bag nervously?',
          labelJa: '待って！なぜ焦った様子で白い紙袋を持っていたのですか？',
          nextNodeId: 'sato_slip'
        }
      ]
    },

    sato_slip: {
      messages: [
        {
          sender: 'partner',
          time: '16:40',
          delay: 900,
          en: 'Th-That was just snacks! I didn’t touch his green bottle at all!!',
          ja: 'あ、あれはただのお菓子だ！私は彼の「緑のボトル」になんか絶対に触っていないぞ！！'
        },
        {
          sender: 'partner',
          time: '16:40',
          delay: 750,
          en: '...Oops! Wait—why did I just say "green"?!',
          ja: '……しまった！待て、なんで俺は「緑」って言ったんだ……！？'
        }
      ],
      giveEvidence: 'ev_sato_slip',
      advanceChapter: 3,
      choices: []
    }
  }
});

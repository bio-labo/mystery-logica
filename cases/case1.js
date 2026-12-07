// =========================================================
// CASE #01: Murder in the Chemistry Lab (本格長編版)
// 5ルーム・8証拠品・二転三転のトリック
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case1',
  code: 'CASE #01',
  levelTag: 'hard',
  title: 'Murder in the Chemistry Lab',
  difficulty: '🔥 本格長編 (高校〜標準)',
  summary: '化学準備室で教師が毒殺された。最初は生徒、次は教頭が浮上するが、証拠の裏に隠された「第3の人物」と二転三転の罠を暴け！',
  totalChapters: 6,

  aiProfile: {
    name: 'AI NOVA (Veteran)',
    targetSeconds: 320, // 約5分20秒の長編ペース
    transCount: 2,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Reading autopsy & lab report...', transUsed: 0 },
      { atSec: 55, chapter: 2, status: 'Checking Chloe & Marcus alibis...', transUsed: 0 },
      { atSec: 115, chapter: 3, status: 'Scanning school Wi-Fi logs...', transUsed: 1 },
      { atSec: 175, chapter: 4, status: 'Discovering Sterling’s phone twist...', transUsed: 1 },
      { atSec: 235, chapter: 5, status: 'Auditing Infirmary drug inventory...', transUsed: 2 },
      { atSec: 285, chapter: 6, status: 'Cornering the real killer...', transUsed: 2 }
    ]
  },

  hints: [
    'まずは Det. Miller から検視報告を受け取り、Chloe・Marcus に18:00頃の状況を聞きましょう。',
    'Marcus の証言を得た後、警察に「校内Wi-Fiログ」を調べてもらい、Prof. Sterling に突きつけてみてください（どんでん返しが起きます）。',
    '教頭のアリバイが証明されると保健室の Ms. Elena が浮上します。警察からの緊急調査で「医療用ラテックス手袋」と「薬品在庫の改ざん」を入手し、Ms. Elena に突きつけましょう！'
  ],

  suspects: [
    { id: 'chloe', name: 'Chloe Vance (Lab Assistant / 実験助手)' },
    { id: 'marcus', name: 'Marcus Reed (Senior Student / 男子生徒)' },
    { id: 'sterling', name: 'Prof. Sterling (Vice Principal / 教頭)' },
    { id: 'elena', name: 'Ms. Elena (School Nurse / 保健室の先生)' }
  ],

  solution: {
    culpritId: 'elena',
    evidenceId: 'ev_glove_fiber',
    truthJa:
      '真犯人は保健室の先生 Ms. Elena。教頭のタブレットを奪って罪を着せようとしたが、準備室のゴミ箱から出たバラの香水付き医療手袋が決定打となった。',
    detailedSolutionJa:
      '【真犯人】Ms. Elena（保健室の先生）\n【決定的証拠】Medical Glove & Rose Perfume（手袋片と香水）\n\n【事件タイムライン＆二転三転の真相】\n・17:52：Ms. Elenaが教頭Sterlingを保健室へ呼び出し、その隙に教頭のタブレットを盗む。\n・17:58：教頭は車で正門から帰宅（防犯カメラで確認）。Chloeもラボを出て18:09に駅改札を通過。\n・18:05：Marcusが準備室前で怒鳴った際、中で誰かの咳と、立ち去る「紺色コート・バラの香水」の人物を目撃。\n・18:10〜18:25：Dr. Vanceが医療用筋弛緩剤入りのコーヒーで死亡。保健室の廃棄ラベルが18:15に偽造される。\n・18:18：Elenaが盗んだ教頭タブレットを準備室隣の204号室Wi-Fiに接続させ、教頭に罪を着せる偽装工作を実行。\n\n【なぜ教頭ではなくMs. Elenaなのか？】\n1. 毒物が「medical-grade muscle relaxant（医療用筋弛緩剤）」で、保健室の在庫が1本消えていた。\n2. 準備室のゴミ箱から「医療用ラテックス手袋＋バラの香水」が見つかり、Marcusの目撃と一致。\n3. 被害者PCの下書きメールにより、Elenaの医療品横流しを告発しようとしていた動機も確定！'
  },

  evidences: {
    ev_autopsy: {
      id: 'ev_autopsy',
      title: 'Forensic Report (検視報告)',
      desc: 'Dr. Vance died between 18:10 and 18:25 from a medical muscle relaxant mixed into his coffee. Door was locked from outside.',
      descJa: 'Dr. Vanceは18:10〜18:25の間に医療用筋弛緩剤が混入されたコーヒーで死亡。ドアは外から施錠されていた。',
      source: 'Det. Miller (Police HQ)'
    },
    ev_chloe_receipt: {
      id: 'ev_chloe_receipt',
      title: 'Train Ticket Log (改札通過記録)',
      desc: 'Chloe tapped her IC card at Central Station at 18:09 (10 min walk from school). She left the lab at 17:58.',
      descJa: 'Chloeは18:09に中央駅の改札を通過（学校から徒歩10分）。17:58にラボを出ている。',
      source: 'Chloe Vance'
    },
    ev_marcus_note: {
      id: 'ev_marcus_note',
      title: 'Marcus Witness Account (目撃証言)',
      desc: 'At 18:05, Marcus heard coughing inside the locked lab and saw a figure in a dark navy coat smelling of roses.',
      descJa: '18:05頃、Marcusは施錠された準備室の中から咳を聞き、バラの香水の匂いがする紺色コートの人物を目撃した。',
      source: 'Marcus Reed'
    },
    ev_wifi_log: {
      id: 'ev_wifi_log',
      title: 'School Wi-Fi Access Log (Wi-Fi接続記録)',
      desc: 'Prof. Sterling’s school tablet connected to the Room 204 AP (next to the Chemistry Lab) at 18:18.',
      descJa: 'Prof. Sterlingの学校支給タブレットが、18:18に化学準備室隣の204号室ルーターに接続していた記録。',
      source: 'Det. Miller (Police HQ)'
    },
    ev_sterling_call: {
      id: 'ev_sterling_call',
      title: 'Sterling Call & Memo (教頭の通話履歴)',
      desc: 'At 17:52, Ms. Elena called Sterling to the Infirmary, where his tablet vanished. He actually left campus at 17:58.',
      descJa: '17:52にMs. Elenaが教頭を保健室へ呼び出し、そこで教頭のタブレットが紛失。教頭は17:58に車で校門を出た記録がある。',
      source: 'Prof. Sterling'
    },
    ev_nurse_log: {
      id: 'ev_nurse_log',
      title: 'Infirmary Drug Audit (薬品在庫の改ざん)',
      desc: 'One vial of medical muscle relaxant is missing from the Infirmary. The disposal label was forged with timestamp 18:15.',
      descJa: '保健室から医療用筋弛緩剤が1本紛失。廃棄ラベルの時刻が18:15に偽造されていた。',
      source: 'Det. Miller (Police HQ)'
    },
    ev_glove_fiber: {
      id: 'ev_glove_fiber',
      title: 'Medical Glove & Rose Perfume (手袋片と香水)',
      desc: 'A torn piece of medical latex glove carrying rose perfume residue was found inside the Chemistry Prep Room trash bin.',
      descJa: '化学準備室のゴミ箱から、バラの香水成分が付着した医療用ラテックス手袋の切れ端が発見された。',
      source: 'Det. Miller (Police HQ)'
    },
    ev_vance_email: {
      id: 'ev_vance_email',
      title: 'Dr. Vance’s Draft Email (下書きメール)',
      desc: 'Dr. Vance drafted a report to the School Board exposing Ms. Elena for illegally selling medical supplies.',
      descJa: 'Dr. Vanceが、Ms. Elenaによる医療品の不正横流しを教育委員会へ告発しようとしていた下書きメール。',
      source: 'Det. Miller (Police HQ)'
    }
  },

  // 証拠入手時に他ルームへ緊急連絡を自動発火させるトリガー
  evidenceTriggers: {
    ev_sterling_call: [
      { roomId: 'police', nodeId: 'police_nurse_alert' }
    ]
  },

  rooms: [
    {
      id: 'police',
      name: 'Det. Miller',
      role: 'Police HQ • Partner',
      avatar: '👮',
      unlocked: true,
      startNodeId: 'police_start'
    },
    {
      id: 'chloe',
      name: 'Chloe Vance',
      role: 'Lab Assistant',
      avatar: '👩‍🔬',
      unlocked: true,
      startNodeId: 'chloe_start'
    },
    {
      id: 'marcus',
      name: 'Marcus Reed',
      role: 'Senior Student',
      avatar: '🧑',
      unlocked: true,
      startNodeId: 'marcus_start'
    },
    {
      id: 'sterling',
      name: 'Prof. Sterling',
      role: 'Vice Principal',
      avatar: '👨‍🏫',
      unlocked: false,
      startNodeId: 'sterling_start'
    },
    {
      id: 'elena',
      name: 'Ms. Elena',
      role: 'School Nurse',
      avatar: '🩺',
      unlocked: false,
      startNodeId: 'elena_start'
    }
  ],

  nodes: {
    // ---------------- POLICE ----------------
    police_start: {
      messages: [
        {
          sender: 'partner',
          time: '18:55',
          delay: 600,
          en: 'Detective, Dr. Alan Vance was found dead inside the locked Chemistry Prep Room at Oakridge High.',
          ja: '探偵、オークリッジ高校の施錠された化学準備室でDr. Alan Vanceが死亡しているのが見つかった。'
        },
        {
          sender: 'partner',
          time: '18:55',
          delay: 950,
          en: 'Here is the forensic report. Notice the cause of death: a medical-grade muscle relaxant in his coffee.',
          ja: 'これが検視報告だ。死因に注目してくれ：コーヒーに混ぜられた「医療用の筋弛緩剤」だ。'
        }
      ],
      giveEvidence: 'ev_autopsy',
      advanceChapter: 1,
      choices: [
        {
          labelEn: 'Medical drug? Who had the spare key to the Chemistry Prep Room?',
          labelJa: '医療用の薬品？化学準備室のスペアキーを持っているのは誰？',
          nextNodeId: 'police_keys'
        },
        {
          labelEn: 'Arrest Marcus immediately. Everyone says he hated Dr. Vance.',
          labelJa: 'すぐにMarcusを逮捕しよう。みんな彼が先生を恨んでいたと言っている。',
          nextNodeId: 'police_wrong_arrest',
          isWrong: true,
          penaltySec: 12
        },
        {
          labelEn: 'Was it a suicide? Maybe Dr. Vance drank it by mistake.',
          labelJa: '自殺では？Dr. Vanceが誤って飲んだ可能性は？',
          nextNodeId: 'police_wrong_arrest',
          isWrong: true,
          penaltySec: 10
        }
      ]
    },

    police_wrong_arrest: {
      messages: [
        {
          sender: 'partner',
          time: '18:56',
          delay: 800,
          en: 'Calm down, Detective! Motive alone is not proof, and a high schooler cannot easily get medical relaxants.',
          ja: '落ち着け、探偵！動機だけでは証拠にならないし、高校生が医療用筋弛緩剤を簡単に入手できるはずがない。'
        }
      ],
      choices: [
        {
          labelEn: 'True. Who had access to the prep room keys?',
          labelJa: '確かに。準備室の鍵にアクセスできたのは誰？',
          nextNodeId: 'police_keys'
        }
      ]
    },

    police_keys: {
      messages: [
        {
          sender: 'partner',
          time: '18:57',
          delay: 850,
          en: 'Only Chloe (his assistant) and Vice Principal Sterling hold spare keys to that room.',
          ja: 'スペアキーを持っているのは、助手のChloeと教頭のSterlingだけだ。'
        },
        {
          sender: 'partner',
          time: '18:57',
          delay: 850,
          en: 'I added Prof. Sterling to your contacts. Question Chloe and Marcus first, then let me know if you need digital logs.',
          ja: '教頭（Prof. Sterling）の連絡先を追加した。まずChloeとMarcusを尋問し、デジタル記録が必要なら声をかけてくれ。'
        }
      ],
      unlockRoom: 'sterling',
      advanceChapter: 2,
      choices: [
        {
          labelEn: '[Request] Check the school Wi-Fi logs around 18:00–18:30!',
          labelJa: '【捜査依頼】18:00〜18:30の校内Wi-Fiログを調べて！',
          requiresEvidence: 'ev_marcus_note',
          nextNodeId: 'police_wifi_check'
        },
        {
          labelEn: 'Understood. I will gather testimonies first.',
          labelJa: '了解。まずは証言を集めてきます。',
          nextNodeId: 'police_standby'
        }
      ]
    },

    police_standby: {
      messages: [
        {
          sender: 'partner',
          time: '18:58',
          delay: 600,
          en: 'Standing by. Let me know once you have a lead on who was near Room 204.',
          ja: '待機している。204号室付近に誰がいたか手がかりを掴んだら連絡してくれ。'
        }
      ],
      choices: [
        {
          labelEn: '[Request] Check the school Wi-Fi logs around 18:00–18:30!',
          labelJa: '【捜査依頼】18:00〜18:30の校内Wi-Fiログを調べて！',
          requiresEvidence: 'ev_marcus_note',
          nextNodeId: 'police_wifi_check'
        }
      ]
    },

    police_wifi_check: {
      messages: [
        {
          sender: 'partner',
          time: '19:03',
          delay: 900,
          en: 'Scanning the school network logs... Got a hit!',
          ja: '校内ネットワークログをスキャン中……ヒットしたぞ！'
        },
        {
          sender: 'partner',
          time: '19:03',
          delay: 950,
          en: 'Prof. Sterling’s school tablet connected to the Room 204 AP (right next to the Chemistry Lab) at 18:18!',
          ja: 'Prof. Sterlingの学校タブレットが、18:18に化学準備室隣の204号室アクセスポイントに接続している！'
        }
      ],
      giveEvidence: 'ev_wifi_log',
      advanceChapter: 3,
      choices: [
        {
          labelEn: 'Got it! I will confront Prof. Sterling with this log.',
          labelJa: '了解！このログをProf. Sterlingに突きつけてきます。',
          nextNodeId: 'police_wait_twist'
        }
      ]
    },

    police_wait_twist: {
      messages: [
        {
          sender: 'partner',
          time: '19:04',
          delay: 650,
          en: 'Be careful. See how he reacts to that 18:18 timestamp.',
          ja: '気をつけて。18:18のタイムスタンプに彼がどう反応するか見てくれ。'
        }
      ],
      choices: []
    },

    // ev_sterling_call 入手で自動発火する緊急フェーズ
    police_nurse_alert: {
      messages: [
        {
          sender: 'partner',
          time: '19:08',
          delay: 850,
          en: 'URGENT UPDATE! Security cameras at the front gate confirm Sterling’s car actually left at 17:58!',
          ja: '緊急速報！正門の防犯カメラで、教頭の車が本当に17:58に校門を出たことが確認された！'
        },
        {
          sender: 'partner',
          time: '19:08',
          delay: 950,
          en: 'Someone framed him using his stolen tablet! And since the poison was a medical muscle relaxant, we immediately searched the Infirmary...',
          ja: '誰かが盗んだタブレットを使って彼に罪を着せたんだ！そして毒物が医療用筋弛緩剤だったことから、直ちに保健室を捜索したところ……'
        },
        {
          sender: 'partner',
          time: '19:09',
          delay: 900,
          en: 'A vial of muscle relaxant is missing, and its disposal label was forged at 18:15!',
          ja: '筋弛緩剤が1本紛失しており、廃棄ラベルが18:15に偽造されていた！'
        }
      ],
      giveEvidence: 'ev_nurse_log',
      advanceChapter: 5,
      choices: [
        {
          labelEn: 'Check the Chemistry Lab trash bin and Dr. Vance’s email!',
          labelJa: '化学準備室のゴミ箱と、Dr. Vanceのメールを調べてください！',
          nextNodeId: 'police_deep_search'
        }
      ]
    },

    police_deep_search: {
      messages: [
        {
          sender: 'partner',
          time: '19:11',
          delay: 950,
          en: 'Forensics found a torn medical latex glove inside the prep room trash bin—and it smells strongly of rose perfume!',
          ja: '鑑識が準備室のゴミ箱から破れた医療用ラテックス手袋を発見した——しかも強いバラの香水の匂いがする！'
        },
        {
          sender: 'partner',
          time: '19:11',
          delay: 900,
          en: 'Also, we recovered a draft email on Dr. Vance’s PC accusing Ms. Elena of illegally selling medical supplies.',
          ja: 'さらにDr. VanceのPCから、Ms. Elenaの医療品不正横流しを告発する下書きメールを復元した。'
        }
      ],
      giveEvidence: 'ev_glove_fiber',
      choices: [
        {
          labelEn: 'Send me that draft email as well. We have everything we need!',
          labelJa: 'その下書きメールも証拠として送ってください。これで全て揃いました！',
          nextNodeId: 'police_email_ev'
        }
      ]
    },

    police_email_ev: {
      messages: [
        {
          sender: 'partner',
          time: '19:12',
          delay: 750,
          en: 'Attached! Confront Ms. Elena or hit "Submit Deduction" to arrest the real killer!',
          ja: '添付した！Ms. Elenaを追い詰めるか、「推理提出」から真犯人を逮捕してくれ！'
        }
      ],
      giveEvidence: 'ev_vance_email',
      choices: []
    },

    // ---------------- CHLOE ----------------
    chloe_start: {
      messages: [
        {
          sender: 'partner',
          time: '18:56',
          delay: 700,
          en: 'I’m shaking... Dr. Vance was fine when I left the lab. Ask me anything.',
          ja: '手が震えています…私がラボを出た時はDr. Vanceは元気でした。何でも聞いてください。'
        }
      ],
      choices: [
        {
          labelEn: 'What time did you leave, and can you prove it?',
          labelJa: '何時にラボを出ましたか？証明できるものはありますか？',
          nextNodeId: 'chloe_alibi'
        },
        {
          labelEn: 'Did you steal medical drugs from the Infirmary?',
          labelJa: '保健室から医療用の薬品を盗んだのはあなたですか？',
          nextNodeId: 'chloe_wrong',
          isWrong: true,
          penaltySec: 10
        },
        {
          labelEn: 'Were you and Dr. Vance fighting over lab equipment?',
          labelJa: '実験器具のことでDr. Vanceと揉めていましたか？',
          nextNodeId: 'chloe_wrong',
          isWrong: true,
          penaltySec: 8
        }
      ]
    },

    chloe_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '18:57',
          delay: 800,
          en: 'What?! No! I’m just a chemistry student assistant. I don’t even have access to the Infirmary cabinet!',
          ja: 'えっ！？違います！私はただの化学の助手です。保健室の薬品庫に入れるわけありません！'
        }
      ],
      choices: [
        {
          labelEn: 'Sorry. Tell me what time you left and how you can prove it.',
          labelJa: '失礼。何時に出たか、証明できる記録を教えてください。',
          nextNodeId: 'chloe_alibi'
        }
      ]
    },

    chloe_alibi: {
      messages: [
        {
          sender: 'partner',
          time: '18:58',
          delay: 900,
          en: 'I left at 17:58 and walked straight to Central Station. My IC card log proves I entered the gate at 18:09.',
          ja: '17:58に出て、まっすぐ中央駅へ歩きました。ICカードの履歴で18:09に改札を通ったことが証明できます。'
        },
        {
          sender: 'partner',
          time: '18:58',
          delay: 850,
          en: 'When I passed the hallway, Marcus was shouting near the prep room door.',
          ja: '廊下を通った時、Marcusが準備室のドアの前で怒鳴っていました。'
        }
      ],
      giveEvidence: 'ev_chloe_receipt',
      choices: []
    },

    // ---------------- MARCUS ----------------
    marcus_start: {
      messages: [
        {
          sender: 'partner',
          time: '18:56',
          delay: 750,
          en: 'Look, I yelled at Dr. Vance’s door, okay? That doesn’t make me a murderer.',
          ja: 'いいか、俺はDr. Vanceのドアの前で怒鳴っただけだ。だからって人殺し扱いするなよ。'
        }
      ],
      choices: [
        {
          labelEn: 'Tell me exactly what you heard and saw at 18:05.',
          labelJa: '18:05に何を見聞きしたのか、正確に話してください。',
          nextNodeId: 'marcus_explain'
        },
        {
          labelEn: 'You broke into the lab and poisoned him!',
          labelJa: 'お前がラボに押し入って毒を盛ったんだろ！',
          nextNodeId: 'marcus_wrong',
          isWrong: true,
          penaltySec: 10
        },
        {
          labelEn: 'Admit you stole the spare key from Chloe’s bag!',
          labelJa: 'Chloeのバッグからスペアキーを盗んだと認めろ！',
          nextNodeId: 'marcus_wrong',
          isWrong: true,
          penaltySec: 10
        }
      ]
    },

    marcus_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '18:57',
          delay: 800,
          en: 'How?! The door was locked from the outside and I don’t have a key!',
          ja: 'どうやってだよ！？ドアは外から鍵がかかってたし、俺は鍵なんか持ってない！'
        }
      ],
      choices: [
        {
          labelEn: 'Fine. What exactly did you see outside the lab at 18:05?',
          labelJa: '分かった。18:05にラボの外で何を見た？',
          nextNodeId: 'marcus_explain'
        }
      ]
    },

    marcus_explain: {
      messages: [
        {
          sender: 'partner',
          time: '18:59',
          delay: 900,
          en: 'At 18:05, the door was locked, and I heard someone coughing inside. Then I saw a figure in a dark navy coat hurrying toward the east stairs.',
          ja: '18:05、ドアは施錠されてて、中から誰かの咳が聞こえた。そのあと紺色のコートを着た人物が東階段へ急いで行くのを見たんだ。'
        },
        {
          sender: 'partner',
          time: '18:59',
          delay: 950,
          en: 'Weird thing is... they left a strong smell of rose perfume in the hall. Also, someone’s tablet kept pinging the lab Wi-Fi around then—maybe police can check the Wi-Fi logs!',
          ja: '変だったのは…廊下に強いバラの香水の匂いが残ってたことだな。あとその頃、誰かの端末が準備室のWi-Fiに繋がってたみたいだから、警察に校内Wi-Fiのログを調べてもらうといいかもな！'
        }
      ],
      giveEvidence: 'ev_marcus_note',
      choices: []
    },

    // ---------------- PROF. STERLING ----------------
    sterling_start: {
      messages: [
        {
          sender: 'partner',
          time: '19:00',
          delay: 800,
          en: 'This is a dark day for Oakridge High. How can I help your investigation?',
          ja: 'オークリッジ高校にとって暗い一日です。捜査にどう協力しましょうか？'
        }
      ],
      choices: [
        {
          labelEn: 'Where were you between 18:00 and 18:30?',
          labelJa: '18:00から18:30の間、どこにいましたか？',
          nextNodeId: 'sterling_alibi'
        }
      ]
    },

    sterling_alibi: {
      messages: [
        {
          sender: 'partner',
          time: '19:01',
          delay: 850,
          en: 'I drove home right before 18:00. I was nowhere near the Chemistry Prep Room.',
          ja: '18:00直前に車で帰宅しました。化学準備室の近くには一切いません。'
        }
      ],
      choices: [
        {
          labelEn: '[Present Evidence] Your tablet connected to Room 204 Wi-Fi at 18:18!',
          labelJa: '【証拠突きつけ】18:18にあなたのタブレットが204号室Wi-Fiに接続しています！',
          requiresEvidence: 'ev_wifi_log',
          nextNodeId: 'sterling_cornered'
        },
        {
          labelEn: '[Bluff] We saw you wearing a dark navy coat!',
          labelJa: '【カマかけ】あなたが紺色のコートを着ていた目撃情報があります！',
          nextNodeId: 'sterling_wrong',
          isWrong: true,
          penaltySec: 12
        },
        {
          labelEn: '[Bluff] Your fingerprints were found on the coffee cup!',
          labelJa: '【カマかけ】コーヒーカップからあなたの指紋が出ましたよ！',
          nextNodeId: 'sterling_wrong',
          isWrong: true,
          penaltySec: 12
        }
      ]
    },

    sterling_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '19:02',
          delay: 800,
          en: 'I wear a grey suit, never a navy coat, and certainly not rose perfume! Stop guessing.',
          ja: '私はグレーのスーツです。紺色のコートもバラの香水も使いません！当てずっぽうはやめてください。'
        }
      ],
      choices: [
        {
          labelEn: '[Present Evidence] Your tablet connected to Room 204 Wi-Fi at 18:18!',
          labelJa: '【証拠突きつけ】18:18にあなたのタブレットが204号室Wi-Fiに接続しています！',
          requiresEvidence: 'ev_wifi_log',
          nextNodeId: 'sterling_cornered'
        }
      ]
    },

    sterling_cornered: {
      messages: [
        {
          sender: 'partner',
          time: '19:04',
          delay: 900,
          en: 'What?! 18:18?! Wait... that’s why my tablet vanished from my briefcase!!',
          ja: 'なんですって！？18:18！？待ってください…だから私のタブレットがカバンから消えたのか！！'
        }
      ],
      choices: [
        {
          labelEn: 'Vanished? Explain what happened before 18:00!',
          labelJa: '消えた？18:00前に何が起きたのか説明してください！',
          nextNodeId: 'sterling_twist'
        }
      ]
    },

    sterling_twist: {
      messages: [
        {
          sender: 'partner',
          time: '19:06',
          delay: 950,
          en: 'At 17:52, Ms. Elena (the school nurse) called me to the Infirmary claiming a student fainted. Nobody was there, and when I left, my tablet was gone!',
          ja: '17:52に保健室のMs. Elenaから「生徒が倒れた」と電話で呼ばれたんです。行ってみると誰もおらず、戻った時にはタブレットが消えていました！'
        },
        {
          sender: 'partner',
          time: '19:06',
          delay: 900,
          en: 'Check my call log and the front gate camera! I drove out at 17:58! Someone is framing me!',
          ja: '通話履歴と正門のカメラを確認してください！私は17:58に車で出ました！誰かが私に罪を着せようとしているんです！'
        }
      ],
      giveEvidence: 'ev_sterling_call',
      unlockRoom: 'elena',
      advanceChapter: 4,
      choices: []
    },

    // ---------------- MS. ELENA (真犯人) ----------------
    elena_start: {
      messages: [
        {
          sender: 'partner',
          time: '19:07',
          delay: 800,
          en: 'Hello, Detective. Prof. Sterling told you I called him? It must have been a prank call from someone using my extension.',
          ja: 'こんにちは、探偵さん。教頭が私に呼ばれたと？誰かが私の内線を使ってイタズラ電話をしたんでしょうね。'
        },
        {
          sender: 'partner',
          time: '19:07',
          delay: 850,
          en: 'I stayed in the Infirmary all evening, and all my medical supplies are accounted for.',
          ja: '私は夕方ずっと保健室にいましたし、医療品の在庫もすべて揃っていますよ。'
        }
      ],
      choices: [
        {
          labelEn: '[Present Evidence] Your drug log was forged, and we found your rose-scented medical glove in the lab!',
          labelJa: '【決定的証拠を突きつける】薬品記録が偽造され、準備室からバラの香水付き医療手袋が見つかりました！',
          requiresEvidence: ['ev_nurse_log', 'ev_glove_fiber'],
          nextNodeId: 'elena_cornered'
        },
        {
          labelEn: 'You wear rose perfume, don’t you? Confess!',
          labelJa: 'あなたはバラの香水をつけていますよね？自白してください！',
          nextNodeId: 'elena_wrong',
          isWrong: true,
          penaltySec: 12
        },
        {
          labelEn: 'Did you hate Dr. Vance because he broke your equipment?',
          labelJa: '備品を壊されたからDr. Vanceを恨んでいたんですか？',
          nextNodeId: 'elena_wrong',
          isWrong: true,
          penaltySec: 10
        }
      ]
    },

    elena_wrong: {
      messages: [
        {
          sender: 'partner',
          time: '19:08',
          delay: 800,
          en: 'Lots of women wear rose perfume, Detective. Unless you have physical proof from the Infirmary or the lab, don’t waste my time.',
          ja: 'バラの香水をつける女性なんて大勢いますよ、探偵さん。保健室やラボからの物的証拠がないなら、時間の無駄です。'
        }
      ],
      choices: [
        {
          labelEn: '[Present Evidence] Your drug log was forged, and we found your rose-scented medical glove in the lab!',
          labelJa: '【決定的証拠を突きつける】薬品記録が偽造され、準備室からバラの香水付き医療手袋が見つかりました！',
          requiresEvidence: ['ev_nurse_log', 'ev_glove_fiber'],
          nextNodeId: 'elena_cornered'
        }
      ]
    },

    elena_cornered: {
      messages: [
        {
          sender: 'partner',
          time: '19:13',
          delay: 950,
          en: 'Impossible...! I threw that glove deep under the chemical waste...! How did you connect the perfume and the forged label?!',
          ja: 'ありえない…！あの手袋は化学廃棄物の奥に捨てたはずなのに…！どうして香水と偽造ラベルを結びつけたの！？'
        },
        {
          sender: 'partner',
          time: '19:13',
          delay: 900,
          en: 'If Vance had sent that email to the Board, my life would have been ruined...!',
          ja: 'Vanceがあのメールを教育委員会に送っていたら、私の人生は終わりだったのよ……！'
        }
      ],
      advanceChapter: 6,
      choices: []
    }
  }
});

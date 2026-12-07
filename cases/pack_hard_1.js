// =========================================================
// PACK: Hard Pack 1 (CASE #30 - CASE #39)
// 本格長編・二転三転トリック 10事件パック
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push(
  // ==================== CASE #30 ====================
  {
    id: 'case30',
    code: 'CASE #30',
    levelTag: 'hard',
    title: 'The Midnight Yacht Murder',
    difficulty: '🔥 本格長編 (潮汐トリック)',
    summary: '豪華ヨットの船長室で資産家が殺害された！最初は甲板員が疑われるが、潮の満ち引きと「窓の外の岸壁の高さ」が秘書の偽装工作を暴く。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking yacht cabin lock...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Clearing deckhand’s alibi...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Analyzing low tide vs high tide...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Cornering Secretary Maya...', transUsed: 2 }
      ]
    },
    hints: [
      '最初は船員の Leo が怪しく見えますが、彼は22:00に港のカフェで目撃されています。',
      '港の潮位表に注目！22:00は「干潮（low tide）」でヨットが岸壁より2メートル低い位置に沈んでおり、23:30は「満潮（high tide）」で岸壁と同じ高さになります。',
      '秘書の Maya は「22:00に岸壁から船室を覗いたら、すぐ目の前に窓があった」と言いますが、干潮の22:00には窓は岸壁より2mも下だったはずです！'
    ],
    suspects: [
      { id: 'leo', name: 'Leo (Deckhand)' },
      { id: 'capt', name: 'Capt. Morgan (Captain)' },
      { id: 'maya', name: 'Maya (Personal Secretary)' }
    ],
    solution: {
      culpritId: 'maya',
      evidenceId: 'ev_c30_tide_lie',
      truthJa: '真犯人は秘書の Maya。満潮(23:30)にしか起きない「岸壁と窓の高さ一致」を干潮(22:00)に見たと嘘をついた。',
      detailedSolutionJa:
        '【真犯人】Maya（個人秘書）\n【決定的証拠】Low Tide Window Lie（干潮時の窓の嘘）\n\n【事件タイムライン＆二転三転】\n・22:00（干潮 low tide）：ヨットの船室窓は岸壁より2mも下にあり、岸壁から中は見えない。\n・23:30（満潮 high tide）：海水面が上がり、船室窓が岸壁と同じ高さになる。Mayaはこの時に犯行を実行。\n・Mayaは「22:00に岸壁から窓を覗いたら被害者が生きていた」と主張しましたが、干潮の22:00には物理的に覗き込めないため、満潮の23:30に犯行現場にいたことが証明されました！'
    },
    evidences: {
      ev_c30_tide: { id: 'ev_c30_tide', title: 'Harbor Tide Chart (港の潮位表)', desc: 'At 22:00 (Low Tide), the yacht cabin window is 2 meters BELOW the pier! At 23:30 (High Tide), it rises level with the pier.', descJa: '22:00（干潮）は船室の窓が岸壁より2m下！23:30（満潮）に岸壁と同じ高さになる。', source: 'Det. Miller' },
      ev_c30_leo: { id: 'ev_c30_leo', title: 'Leo’s Diner Receipt (22:00のアリバイ)', desc: 'Leo was eating at the harbor diner from 21:45 to 23:45 with the bartender.', descJa: 'Leoは21:45〜23:45まで港のダイナーにいた。', source: 'Capt. Morgan' },
      ev_c30_tide_lie: { id: 'ev_c30_tide_lie', title: 'Low Tide Window Lie (干潮時の窓の嘘)', desc: 'Maya claimed she looked straight through the cabin window from the pier at 22:00—impossible at low tide!', descJa: 'Mayaは「22:00に岸壁から窓を覗いた」と嘘をついたが、干潮時は2m下で覗けない！', source: 'Maya' }
    },
    evidenceTriggers: {
      ev_c30_leo: [{ roomId: 'miller', nodeId: 'miller_tide_tip' }]
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Harbor Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'leo', name: 'Leo', role: 'Deckhand', avatar: '⚓', unlocked: true, startNodeId: 'leo_start' },
      { id: 'capt', name: 'Capt. Morgan', role: 'Captain', avatar: '🧑‍✈️', unlocked: true, startNodeId: 'capt_start' },
      { id: 'maya', name: 'Maya', role: 'Secretary', avatar: '💼', unlocked: true, startNodeId: 'maya_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '00:20', delay: 600, en: 'A billionaire was poisoned on his yacht tonight! Death occurred between 22:00 and 23:40.', ja: '今夜ヨットの上で資産家が毒殺された！死亡時刻は22:00〜23:40の間だ。' },
          { sender: 'partner', time: '00:20', delay: 800, en: 'Check the harbor tide chart: 22:00 is LOW TIDE (yacht drops 2m below the pier), and 23:30 is HIGH TIDE!', ja: '港の潮位表を見ろ：22:00は干潮（ヨットが岸壁より2m下がる）、23:30が満潮（岸壁と同じ高さ）だ！' }
        ],
        giveEvidence: 'ev_c30_tide',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Interesting! Let’s check who was on the pier at 22:00 vs 23:30.', labelJa: '興味深い！22:00と23:30に誰が岸壁にいたか調べます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Leo immediately, he cleans the deck!', labelJa: 'デッキ掃除担当のLeoを即逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe the yacht sank!', labelJa: 'ヨットが沈没したのかも！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '00:21', delay: 650, en: 'No! Talk to Leo, Capt. Morgan, and Maya first!', ja: '違う！まずLeo、Morgan船長、Mayaに話を聞いてくれ！' }],
        choices: [{ labelEn: 'Starting interviews now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '00:21', delay: 600, en: 'Watch out for any statement about the cabin window!', ja: '船室の窓に関する証言に注意してくれ！' }], choices: [] },
      miller_tide_tip: {
        messages: [{ sender: 'partner', time: '00:25', delay: 750, en: 'UPDATE: Leo is cleared! Now test Maya’s story against the Low Tide / High Tide chart!', ja: '続報：Leoはシロだ！Mayaの証言と干潮・満潮の図を照合してくれ！' }],
        advanceChapter: 3,
        choices: []
      },
      leo_start: {
        messages: [{ sender: 'partner', time: '00:22', delay: 650, en: 'I wasn’t on the yacht! I was at the harbor diner from 21:45 to 23:45!', ja: 'ヨットになんかいなかったよ！21:45から23:45まで港のダイナーにいたんだ！' }],
        choices: [
          { labelEn: 'Who can confirm you were at the diner?', labelJa: 'ダイナーにいたことを誰が証明できますか？', nextNodeId: 'leo_ok' },
          { labelEn: 'You swam under the yacht!', labelJa: 'ヨットの下を泳ぎましたね！', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Did you drink the poison?', labelJa: '毒を飲みましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '00:23', delay: 650, en: 'No! Ask Capt. Morgan—he walked past the diner and saw me!', ja: '違うよ！Morgan船長に聞いてくれ、店の前を通って俺を見てるから！' }],
        choices: [{ labelEn: 'I will check with Capt. Morgan.', labelJa: 'Morgan船長に確認します。', nextNodeId: 'leo_ok' }]
      },
      leo_ok: { messages: [{ sender: 'partner', time: '00:23', delay: 650, en: 'Ask Capt. Morgan and the bartender!', ja: 'Morgan船長とバーテンダーに聞いてくれ！' }], choices: [] },
      capt_start: {
        messages: [{ sender: 'partner', time: '00:24', delay: 650, en: 'Yes, I saw Leo inside the diner the whole time! What a tragedy for the boss...', ja: 'ああ、Leoがずっとダイナーの中にいたのは本当だよ！ボスに何て悲劇だ…' }],
        choices: [
          { labelEn: 'Where was Maya around 22:00–23:30?', labelJa: '22:00〜23:30頃、Mayaはどこにいましたか？', nextNodeId: 'capt_maya' },
          { labelEn: 'Did you crash the yacht?', labelJa: 'ヨットを衝突させましたか？', nextNodeId: 'capt_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why does the tide change?', labelJa: 'なぜ潮が満ち引きするのですか？', nextNodeId: 'capt_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      capt_wrong: {
        messages: [{ sender: 'partner', time: '00:25', delay: 650, en: 'Focus on Maya! She was pacing along the pier.', ja: 'Mayaに注目してくれ！彼女が岸壁をうろうろしていたんだ。' }],
        choices: [{ labelEn: 'Tell me about Maya.', labelJa: 'Mayaについて教えてください。', nextNodeId: 'capt_maya' }]
      },
      capt_maya: {
        messages: [{ sender: 'partner', time: '00:25', delay: 750, en: 'Maya was near the pier all night, and the boss was about to fire her for stealing company funds.', ja: 'Mayaは一晩中岸壁の近くにいたよ。ボスは会社資金の横領で彼女をクビにする直前だったんだ。' }],
        giveEvidence: 'ev_c30_leo',
        advanceChapter: 2,
        choices: []
      },
      maya_start: {
        messages: [{ sender: 'partner', time: '00:26', delay: 700, en: 'I left the pier at 22:05! At 22:00, I stood on the pier and looked straight through the eye-level cabin window—the boss was alive and reading!', ja: '私は22:05に岸壁を離れました！22:00に岸壁に立って目の高さにある船室の窓から中を見たら、ボスは元気に読書していましたよ！' }],
        choices: [
          { labelEn: '[Present Evidence] At 22:00 (Low Tide), the window is 2m BELOW the pier! You only saw it eye-level at 23:30 (High Tide)!', labelJa: '【証拠突きつけ】22:00（干潮）は窓が岸壁より2m下です！目の高さに見えたのは満潮の23:30ですね！', requiresEvidence: 'ev_c30_tide', nextNodeId: 'maya_cornered' },
          { labelEn: 'What book was he reading?', labelJa: '何の本を読んでいましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Good alibi! Thanks.', labelJa: 'いいアリバイですね！ありがとう。', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '00:27', delay: 650, en: 'A business magazine! So I’m completely cleared!', ja: 'ビジネス誌よ！これで私の無実が証明されたわね！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! At 22:00 Low Tide, you CANNOT see inside from the pier!', labelJa: '【証拠突きつけ】待て！22:00の干潮時に岸壁から窓の中は見えません！', requiresEvidence: 'ev_c30_tide', nextNodeId: 'maya_cornered' }
        ]
      },
      maya_cornered: {
        messages: [{ sender: 'partner', time: '00:28', delay: 900, en: 'T-Two meters below?! No... I didn’t notice the tide went up by 23:30...!!', ja: 'に、2メートル下！？嘘…23:30に潮が上がっていたのに気づかなかった…！！' }],
        giveEvidence: 'ev_c30_tide_lie',
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #31 ====================
  {
    id: 'case31',
    code: 'CASE #31',
    levelTag: 'hard',
    title: 'The Poisoned Chess Match',
    difficulty: '🔥 本格長編 (薬品ラベルの罠)',
    summary: '国際チェス大会の控室で王者が急死！最初は対戦相手が疑われるが、被害者の「処方薬（prescription）」とコーチのすり替えトリックが暴かれる！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking chess champion’s pills...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Clearing opponent’s alibi...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Inspecting Coach’s pharmacy log...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing pill bottle swap...', transUsed: 2 }
      ]
    },
    hints: [
      '最初はライバル選手の Igor が怪しく見えますが、彼は14:10〜14:40まで生配信のメインステージにずっといて控室に入っていません。',
      '被害者の机の薬瓶は製造番号「Lot #992」ですが、被害者の処方箋は「Lot #401」です！誰かが薬瓶をすり替えました。',
      'Elena から Igor の生配信アリバイを確認すると、Det. Miller が薬局の処方記録を照会してくれます！Lot #992 の心臓薬を持っていた人物を追い詰めましょう。'
    ],
    suspects: [
      { id: 'igor', name: 'Igor (Rival Player)' },
      { id: 'elena', name: 'Elena (Tournament Host)' },
      { id: 'coach', name: 'Coach Victor (Victim’s Coach)' }
    ],
    solution: {
      culpritId: 'coach',
      evidenceId: 'ev_c31_lot_number',
      truthJa: '真犯人は Coach Victor。被害者の血圧薬（Lot #401）を、名前ラベルを剥がした自分の心臓薬（Lot #992）とすり替えた。',
      detailedSolutionJa:
        '【真犯人】Coach Victor（被害者のコーチ）\n【決定的証拠】Matching Pill Lot Number（薬瓶の製造番号一致）\n\n【事件タイムライン＆二転三転】\n・14:10〜14:40：ライバルのIgorはずっとメインステージ上で生配信カメラに映っておりシロ。\n・14:22：Coach Victorが真っ青な顔で控室から出るのをElenaが目撃。\n・14:25：被害者が控室で自分の薬を飲んだ直後に急死。\n・Coach Victorは「俺は被害者の薬に触っていない」と主張しましたが、現場の薬瓶の製造番号（Lot #992）が被害者の処方箋（Lot #401）と異なり、Coach自身の心臓薬の番号と一致！コーチが賞金目当てで薬をすり替えたことが確定しました。'
    },
    evidences: {
      ev_c31_rx: { id: 'ev_c31_rx', title: 'Victim’s Prescription (被害者の処方箋)', desc: 'The victim’s blood pressure pills have Lot #401. However, the bottle on his desk says Lot #992!', descJa: '被害者の血圧薬は製造番号 #401 のはずが、机の瓶には #992 と書かれていた！', source: 'Det. Miller' },
      ev_c31_igor: { id: 'ev_c31_igor', title: 'Stage Livestream (ステージ生配信)', desc: 'Igor was live on stage on camera from 14:10 to 14:40.', descJa: 'Igorは14:10〜14:40まで生配信カメラの前で待機していた。', source: 'Elena' },
      ev_c31_lot_number: { id: 'ev_c31_lot_number', title: 'Coach’s Lot #992 (製造番号一致)', desc: 'Coach Victor’s own heart medication prescription is Lot #992—matching the deadly bottle on the victim’s desk!', descJa: 'Coach Victorの心臓薬の処方箋が #992 であり、机の致死薬瓶と完全一致した！', source: 'Det. Miller' }
    },
    evidenceTriggers: {
      ev_c31_igor: [{ roomId: 'miller', nodeId: 'miller_lot_check' }]
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'igor', name: 'Igor', role: 'Rival Player', avatar: '♟️', unlocked: true, startNodeId: 'igor_start' },
      { id: 'elena', name: 'Elena', role: 'Tournament Host', avatar: '🏆', unlocked: true, startNodeId: 'elena_start' },
      { id: 'coach', name: 'Coach Victor', role: 'Victim’s Coach', avatar: '🕶️', unlocked: true, startNodeId: 'coach_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '15:00', delay: 600, en: 'The chess champion died at 14:25 right after taking pills in his waiting room!', ja: '14:25にチェス王者が控室で薬を飲んだ直後に急死した！' },
          { sender: 'partner', time: '15:00', delay: 800, en: 'Look at the pill bottle on his desk: it says Lot #992, but his doctor’s prescription is Lot #401!', ja: '机の薬瓶を見ろ：製造番号が #992 になっているが、主治医の処方箋は #401 のはずだ！' }
        ],
        giveEvidence: 'ev_c31_rx',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Someone swapped the pill bottle! Let’s check who has Lot #992.', labelJa: '誰かが薬瓶をすり替えたんですね！#992 を持っている人を探します。', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Igor immediately, he was the opponent!', labelJa: '対戦相手のIgorを即逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Maybe the chess pieces were poisoned.', labelJa: 'チェスの駒に毒が塗られていたのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '15:01', delay: 650, en: 'No! Check Igor, Elena, and Coach Victor first!', ja: '違う！まずIgor、Elena、Coach Victorに聞くんだ！' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '15:01', delay: 600, en: 'Verify Igor’s alibi and check who takes heart medicine!', ja: 'Igorのアリバイと心臓薬を飲んでいる人物を調べてくれ！' }], choices: [] },
      miller_lot_check: {
        messages: [{ sender: 'partner', time: '15:05', delay: 850, en: 'PHARMACY HIT! Igor is cleared by livestream. And Coach Victor’s heart medicine is Lot #992!!', ja: '薬局照会ヒット！Igorは生配信でシロ。そしてCoach Victorの心臓薬がまさに Lot #992 だ！！' }],
        giveEvidence: 'ev_c31_lot_number',
        advanceChapter: 3,
        choices: []
      },
      igor_start: {
        messages: [{ sender: 'partner', time: '15:02', delay: 650, en: 'Everyone blames me because I’m his rival, but I was on the main stage on livestream from 14:10 to 14:40!', ja: 'ライバルだからって俺を疑うな！14:10から14:40までずっと生配信のステージにいたんだぞ！' }],
        choices: [
          { labelEn: 'Who had access to the champion’s waiting room?', labelJa: '王者の控室に入れたのは誰ですか？', nextNodeId: 'igor_ok' },
          { labelEn: 'You swapped the pills during the match!', labelJa: '試合中に薬をすり替えましたね！', nextNodeId: 'igor_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Why did you lose the last game?', labelJa: '前回の試合でなぜ負けたのですか？', nextNodeId: 'igor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      igor_wrong: {
        messages: [{ sender: 'partner', time: '15:03', delay: 650, en: 'Impossible, check Elena’s livestream video!', ja: '無理だよ、Elenaの配信映像を見てくれ！' }],
        choices: [{ labelEn: 'Who else entered his waiting room?', labelJa: '他に誰が控室に入りましたか？', nextNodeId: 'igor_ok' }]
      },
      igor_ok: { messages: [{ sender: 'partner', time: '15:03', delay: 700, en: 'Only his Coach Victor stayed inside the waiting room—and they were fighting over prize money!', ja: '控室にずっといたのはCoach Victorだけだ——それに2人は賞金の取り分で揉めていたぞ！' }], choices: [] },
      elena_start: {
        messages: [{ sender: 'partner', time: '15:04', delay: 650, en: 'I checked our livestream footage. Igor was on camera the entire time from 14:10 to 14:40!', ja: '配信映像を確認しました。Igorは14:10〜14:40までずっとカメラに映っていました！' }],
        choices: [
          { labelEn: 'Did you see Coach Victor near the waiting room?', labelJa: '控室付近でCoach Victorを見ましたか？', nextNodeId: 'elena_ok' },
          { labelEn: 'Did you swap the pill bottle?', labelJa: '薬瓶をすり替えましたか？', nextNodeId: 'elena_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Who won the tournament?', labelJa: '誰が大会に優勝しましたか？', nextNodeId: 'elena_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      elena_wrong: {
        messages: [{ sender: 'partner', time: '15:05', delay: 650, en: 'No! Coach Victor was in the waiting room!', ja: '違います！Coach Victorが控室にいました！' }],
        choices: [{ labelEn: 'Tell me about Coach Victor.', labelJa: 'Coach Victorについて教えてください。', nextNodeId: 'elena_ok' }]
      },
      elena_ok: { messages: [{ sender: 'partner', time: '15:05', delay: 700, en: 'Victor came out of the waiting room at 14:22 looking pale!', ja: 'Victorが14:22に真っ青な顔で控室から出てきました！' }], giveEvidence: 'ev_c31_igor', advanceChapter: 2, choices: [] },
      coach_start: {
        messages: [{ sender: 'partner', time: '15:06', delay: 700, en: 'Poor boy... he must have mixed up his own medicine! I never touched his pill bottle!', ja: 'かわいそうに…自分の薬を飲み間違えたんだろう！私は彼の薬瓶に触れてもいない！' }],
        choices: [
          { labelEn: '[Present Evidence] The bottle on his desk is Lot #992—YOUR heart medicine prescription!', labelJa: '【証拠突きつけ】机の瓶は製造番号 #992——あなたの心臓薬と完全に一致しています！', requiresEvidence: 'ev_c31_lot_number', nextNodeId: 'coach_cornered' },
          { labelEn: 'Did you play chess with Igor?', labelJa: 'Igorとチェスをしましたか？', nextNodeId: 'coach_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why are you pale?', labelJa: 'なぜ顔が青いのですか？', nextNodeId: 'coach_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      coach_wrong: {
        messages: [{ sender: 'partner', time: '15:07', delay: 650, en: 'I’m just shocked! You have zero proof against me!', ja: 'ショックなだけだ！私に対する証拠などないはずだ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Lot #992 matches YOUR heart medicine!', labelJa: '【証拠突きつけ】待て！#992 はあなたの心臓薬と一致している！', requiresEvidence: 'ev_c31_lot_number', nextNodeId: 'coach_cornered' }
        ]
      },
      coach_cornered: {
        messages: [{ sender: 'partner', time: '15:08', delay: 850, en: 'L-Lot number?! I peeled off the name label, I didn’t know the lot number was printed on the cap...!!', ja: 'せ、製造番号！？名前のラベルは剥がしたのに、キャップに番号が印字されてたなんて…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #32 ====================
  {
    id: 'case32',
    code: 'CASE #32',
    levelTag: 'hard',
    title: 'Murder at the Ski Lodge',
    difficulty: '🔥 本格長編 (雪山トリック)',
    summary: '吹雪のスキーロッジで宿泊客が殺害された！「19:30に外からスキーで戻った」と言う支配人だが、玄関ラックの「乾いたスキー板」が偽装を暴く。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking blizzard timeline...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking Ken’s gondola alibi...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Inspecting dry skis in rack...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing Lodge Owner’s lie...', transUsed: 2 }
      ]
    },
    hints: [
      '19:00から猛吹雪で、外を滑っていればスキー板はびしょ濡れで雪だらけになるはずです。',
      '最初はスキー客の Ken が怪しいですが、彼は18:50の最終ゴンドラで下山しておりアリバイがあります。',
      'ロッジ支配人の Mr. Roy は「19:30に隣の村からスキーで戻った」と言いますが、Anna の証言によると玄関のスキー板は18:00から一度も動かされておらず完全に乾いて埃をかぶっています！'
    ],
    suspects: [
      { id: 'ken', name: 'Ken (Skier)' },
      { id: 'anna', name: 'Anna (Waitress)' },
      { id: 'roy', name: 'Mr. Roy (Lodge Owner)' }
    ],
    solution: {
      culpritId: 'roy',
      evidenceId: 'ev_c32_skis',
      truthJa: '真犯人は支配人の Mr. Roy。「19:30に外からスキーで戻った」と嘘をついたが、玄関のスキー板は乾いていて雪が積もっていなかった。',
      detailedSolutionJa:
        '【真犯人】Mr. Roy（ロッジ支配人）\n【決定的証拠】Dry Skis in Blizzard（吹雪なのに乾いたスキー板）\n\n【事件タイムライン】\n・19:00：猛吹雪開始。Kenはゴンドラ最終便で下山済み。\n・19:30：ロッジ内で被害者が殺害される。\n・Mr. Royは「19:30に隣の村からスキーで戻ってきた！」と主張しましたが、玄関のスキー板は18:00から一度も動かされておらず、完全に乾いて埃をかぶっていました。外に出ていたというアリバイが完全に崩壊しました！'
    },
    evidences: {
      ev_c32_blizzard: { id: 'ev_c32_blizzard', title: 'Blizzard Weather Report (猛吹雪記録)', desc: 'A heavy blizzard started at 19:00. Anyone skiing outside at 19:30 would have wet, snow-covered skis!', descJa: '19:00から猛吹雪。19:30に外を滑っていればスキー板が濡れて雪だらけになるはず！', source: 'Det. Miller' },
      ev_c32_skis: { id: 'ev_c32_skis', title: 'Dry Skis in Rack (乾いたスキー板)', desc: 'Anna checked the rack: Mr. Roy’s skis were bone dry and covered in indoor dust since 18:00!', descJa: 'Annaの証言：Mr. Royのスキー板は18:00から全く動かされておらず完全に乾いていた！', source: 'Anna' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Mountain Rescue', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'ken', name: 'Ken', role: 'Skier', avatar: '⛷️', unlocked: true, startNodeId: 'ken_start' },
      { id: 'anna', name: 'Anna', role: 'Waitress', avatar: '☕', unlocked: true, startNodeId: 'anna_start' },
      { id: 'roy', name: 'Mr. Roy', role: 'Lodge Owner', avatar: '🏔️', unlocked: true, startNodeId: 'roy_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:10', delay: 600, en: 'A guest was murdered at the Mountain Ski Lodge around 19:30 during a heavy blizzard!', ja: '19:30頃の猛吹雪の最中、山岳スキーロッジで宿泊客が殺害された！' },
          { sender: 'partner', time: '20:10', delay: 800, en: 'Note: Anyone skiing outside between 19:00 and 19:45 would return with soaked, snow-covered skis!', ja: '注目：19:00〜19:45に外でスキーをしていたなら、板が雪まみれで濡れているはずだ！' }
        ],
        giveEvidence: 'ev_c32_blizzard',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! I will check everyone’s skis and alibis.', labelJa: '了解！全員のスキー板とアリバイを確認します。', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe a snowman did it.', labelJa: '雪だるまの犯行では？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Ken immediately!', labelJa: '今すぐKenを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:11', delay: 650, en: 'Focus! Talk to Ken, Anna, and Mr. Roy.', ja: '集中してくれ！Ken、Anna、Mr. Royに話を聞くんだ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:11', delay: 600, en: 'Check the ski rack!', ja: 'スキーラックを調べてみてくれ！' }], choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '20:12', delay: 650, en: 'I took the last gondola down the mountain at 18:50 before the blizzard hit! Check the ticket gate!', ja: '吹雪が来る前の18:50の最終ゴンドラで下山したよ！改札の記録を見てくれ！' }],
        choices: [
          { labelEn: 'Did Mr. Roy have any trouble with the victim?', labelJa: 'Mr. Royは被害者と何か揉めていましたか？', nextNodeId: 'ken_ok' },
          { labelEn: 'Did you ski back up in the blizzard?', labelJa: '吹雪の中スキーで登り返しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How tall is the mountain?', labelJa: '山の標高はいくつですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '20:13', delay: 650, en: 'Nobody can ski UP a mountain! Ask about Mr. Roy!', ja: '山をスキーで登れるわけないだろ！Mr. Royについて聞いてくれ！' }],
        choices: [{ labelEn: 'Tell me about Mr. Roy.', labelJa: 'Mr. Royについて教えてください。', nextNodeId: 'ken_ok' }]
      },
      ken_ok: { messages: [{ sender: 'partner', time: '20:13', delay: 700, en: 'The victim was buying out the lodge and kicking Mr. Roy out!', ja: '被害者はロッジを買収してMr. Royを追い出そうとしていたんだ！' }], advanceChapter: 2, choices: [] },
      anna_start: {
        messages: [{ sender: 'partner', time: '20:14', delay: 650, en: 'I was in the kitchen from 19:00 to 19:45. Wait—I checked the indoor ski rack!', ja: '19:00〜19:45はキッチンにいました。待って——室内のスキーラックを確認したんです！' }],
        choices: [
          { labelEn: 'What did you see on Mr. Roy’s skis?', labelJa: 'Mr. Royのスキー板はどうなっていましたか？', nextNodeId: 'anna_saw' },
          { labelEn: 'Did you hide the murder weapon?', labelJa: '凶器を隠しましたか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Is dinner ready?', labelJa: '夕食はできましたか？', nextNodeId: 'anna_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      anna_wrong: {
        messages: [{ sender: 'partner', time: '20:15', delay: 650, en: 'No! Ask about Mr. Roy’s skis in the rack!', ja: '違います！ラックにあるMr. Royのスキー板について聞いて！' }],
        choices: [{ labelEn: 'What about Mr. Roy’s skis?', labelJa: 'Mr. Royのスキー板はどうでしたか？', nextNodeId: 'anna_saw' }]
      },
      anna_saw: {
        messages: [{ sender: 'partner', time: '20:15', delay: 800, en: 'Mr. Roy’s skis are completely DRY and dusty! They haven’t touched snow since 18:00!', ja: 'Mr. Royのスキー板は完全に乾いて埃までかぶっていました！18:00から一度も雪に触れていません！' }],
        giveEvidence: 'ev_c32_skis',
        advanceChapter: 3,
        choices: []
      },
      roy_start: {
        messages: [{ sender: 'partner', time: '20:16', delay: 700, en: 'I wasn’t in the lodge at 19:30! I skied down to the village at 19:05 and skied back at 19:40!', ja: '19:30にロッジになんかいなかった！19:05に村へスキーで降りて、19:40にスキーで戻ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] In a blizzard, your skis would be soaked! Yet yours are bone dry and dusty since 18:00!', labelJa: '【証拠突きつけ】猛吹雪なら板が濡れているはず！でもあなたの板は18:00から完全に乾いて埃をかぶっています！', requiresEvidence: 'ev_c32_skis', nextNodeId: 'roy_cornered' },
          { labelEn: 'How was the snow in the village?', labelJa: '村の雪質はどうでしたか？', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, thank you!', labelJa: 'なるほど、ありがとうございます！', nextNodeId: 'roy_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      roy_wrong: {
        messages: [{ sender: 'partner', time: '20:17', delay: 650, en: 'Deep powder! So I have a solid alibi!', ja: '最高のパウダースノーさ！これでアリバイは完璧だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your skis are DRY and dusty! You never went outside!', labelJa: '【証拠突きつけ】待て！あなたのスキー板は乾いて埃をかぶっている！一度も外に出ていないな！', requiresEvidence: 'ev_c32_skis', nextNodeId: 'roy_cornered' }
        ]
      },
      roy_cornered: {
        messages: [{ sender: 'partner', time: '20:18', delay: 850, en: 'D-Dry?! I forgot to throw snow on my skis...!! He was going to take my lodge away...!', ja: 'か、乾いてる！？板に雪をかけておくのを忘れた…！！あいつにロッジを奪われるところだったんだ…！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #33 ====================
  {
    id: 'case33',
    code: 'CASE #33',
    levelTag: 'hard',
    title: 'The Counterfeit Auction',
    difficulty: '🔥 本格長編 (UVライトの罠)',
    summary: 'オークション会場の裏で鑑定士が殺害された！最初はライバル商人が疑われるが、ブラックライトに反応する「見えない蛍光インク」が主催者の嘘を暴く。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking auction vault...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Clearing Rival Dealer...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Using UV blacklight on hands...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Catching glowing ink on Victor...', transUsed: 2 }
      ]
    },
    hints: [
      '被害者の鑑定士は殺される直前、偽物の壺に「UVライト（ブラックライト）でしか見えない防犯蛍光インク」を塗っていました！',
      '普通の状態では手についていても全く見えませんが、UVライトを当てると青く光ります！',
      '主催者の Victor は「偽物の壺には触っていない」と言いますが、UVライトを当てると右手に蛍光インクが光ります！'
    ],
    suspects: [
      { id: 'marcus', name: 'Marcus (Art Dealer)' },
      { id: 'claire', name: 'Claire (Security)' },
      { id: 'victor', name: 'Victor (Auction Host)' }
    ],
    solution: {
      culpritId: 'victor',
      evidenceId: 'ev_c33_uv_glow',
      truthJa: '真犯人は主催者の Victor。鑑定士が偽物の壺に塗った「UVライトで光る不可視インク」が手に付着していた。',
      detailedSolutionJa:
        '【真犯人】Victor（オークション主催者）\n【決定的証拠】Glowing UV Ink（UV蛍光インク反応）\n\n【事件タイムライン】\n・20:00：鑑定士が壺を偽物と見抜き、密かに「UV防犯インク」を塗布。\n・20:15：偽物を売ろうとしていた主催者 Victor が鑑定士を殺害し、壺を金庫へ戻す。\n・見た目には何もついていないため Victor は「触っていない」と嘘をつきましたが、UVライト検査で右手が青白く光り、犯行が証明されました！'
    },
    evidences: {
      ev_c33_ink: { id: 'ev_c33_ink', title: 'Invisible UV Ink (不可視蛍光インク)', desc: 'The appraiser coated the fake vase with invisible ink that glows bright blue ONLY under a UV light!', descJa: '鑑定士は偽物の壺に、UVライトの下でだけ青く光る透明インクを塗っていた！', source: 'Det. Miller' },
      ev_c33_uv_glow: { id: 'ev_c33_uv_glow', title: 'Glowing UV Ink on Hand (手の蛍光反応)', desc: 'Under UV light, Victor’s right palm glowed bright blue—proving he grabbed the fake vase!', descJa: 'UVライトを当てるとVictorの右手が青く光り、偽物の壺を掴んだことが証明された！', source: 'Claire' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Art Crime Unit', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'marcus', name: 'Marcus', role: 'Art Dealer', avatar: '🎩', unlocked: true, startNodeId: 'marcus_start' },
      { id: 'claire', name: 'Claire', role: 'Security', avatar: '🔦', unlocked: true, startNodeId: 'claire_start' },
      { id: 'victor', name: 'Victor', role: 'Auction Host', avatar: '🏛️', unlocked: true, startNodeId: 'victor_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:40', delay: 600, en: 'Our top appraiser was killed in the auction vault at 20:15!', ja: '20:15にオークション金庫室で凄腕の鑑定士が殺害された！' },
          { sender: 'partner', time: '20:40', delay: 800, en: 'Before dying, he coated the fake vase with invisible UV ink! It glows bright blue ONLY under UV light!', ja: '死ぬ直前、彼は偽物の壺に「UVライトでだけ青く光る透明インク」を塗っていたぞ！' }
        ],
        giveEvidence: 'ev_c33_ink',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Let’s test everyone’s hands with a UV light!', labelJa: '全員の手をUVライトで照らしてみましょう！', nextNodeId: 'miller_ok' },
          { labelEn: 'Let’s wash the vase with soap.', labelJa: '壺を石鹸で洗いましょう。', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Marcus immediately!', labelJa: '今すぐMarcusを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:41', delay: 650, en: 'Don’t wash away the UV clue! Ask Claire to bring the UV scanner.', ja: 'UVの手がかりを消すな！ClaireにUVスキャナーを頼んでくれ。' }],
        choices: [{ labelEn: 'Checking with Claire now.', labelJa: 'Claireに確認します。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:41', delay: 600, en: 'Find out whose hands glow under UV!', ja: '誰の手がUVで光るか突き止めてくれ！' }], choices: [] },
      marcus_start: {
        messages: [{ sender: 'partner', time: '20:42', delay: 650, en: 'I was bidding in the main hall from 20:00 to 20:30 in front of 200 guests!', ja: '20:00〜20:30は200人の客の前でメイン会場にいたよ！' }],
        choices: [
          { labelEn: 'Who ran the fake vase auction?', labelJa: '偽物の壺のオークションを仕切っていたのは誰ですか？', nextNodeId: 'marcus_ok' },
          { labelEn: 'Did you steal the vase?', labelJa: '壺を盗みましたか？', nextNodeId: 'marcus_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are your hands glowing?', labelJa: '手が光っていますか？', nextNodeId: 'marcus_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      marcus_wrong: {
        messages: [{ sender: 'partner', time: '20:43', delay: 650, en: 'Clean as a whistle! Victor was managing the vault.', ja: '真っ白だよ！金庫を管理していたのはVictorだ。' }],
        choices: [{ labelEn: 'Got it, checking Victor.', labelJa: '了解、Victorを調べます。', nextNodeId: 'marcus_ok' }]
      },
      marcus_ok: { messages: [{ sender: 'partner', time: '20:43', delay: 650, en: 'Victor owns the fake vase!', ja: '偽物の壺を持ち込んだのはVictorだよ！' }], advanceChapter: 2, choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '20:44', delay: 650, en: 'I just scanned the staff and guests with the UV blacklight!', ja: '今スタッフと関係者全員にUVブラックライトを当ててみました！' }],
        choices: [
          { labelEn: 'Whose hands glowed blue under the UV light?', labelJa: '誰の手がUVライトで青く光りましたか？', nextNodeId: 'claire_uv' },
          { labelEn: 'Did the ceiling glow?', labelJa: '天井は光りましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Did you turn off the auction lights?', labelJa: '会場の照明を消しましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '20:45', delay: 650, en: 'Ask who glowed under the UV light!', ja: '誰の手がUVで光ったか聞いてください！' }],
        choices: [{ labelEn: 'Who glowed under UV light?', labelJa: '誰の手が光りましたか？', nextNodeId: 'claire_uv' }]
      },
      claire_uv: {
        messages: [{ sender: 'partner', time: '20:45', delay: 800, en: 'Only Victor’s right palm glowed bright blue under the UV light! He had no idea invisible ink was on his hand!', ja: 'Victorの右手の手のひらだけがUVライトで真っ青に光りました！本人は透明インクがついていることに気づいていません！' }],
        giveEvidence: 'ev_c33_uv_glow',
        advanceChapter: 3,
        choices: []
      },
      victor_start: {
        messages: [{ sender: 'partner', time: '20:46', delay: 700, en: 'I never entered the vault or touched that vase! Look at my hands—completely clean!', ja: '金庫室には入っていないし壺にも触っていない！俺の手を見ろ、完全に綺麗だろ！' }],
        choices: [
          { labelEn: '[Present Evidence] Under UV light, your right palm glows bright blue from the appraiser’s invisible ink!', labelJa: '【証拠突きつけ】UVライトを当てると、鑑定士が塗った不可視インクであなたの右手が青く光っています！', requiresEvidence: 'ev_c33_uv_glow', nextNodeId: 'victor_cornered' },
          { labelEn: 'Did you wash your hands?', labelJa: '手を洗いましたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How much was the vase?', labelJa: '壺はいくらでしたか？', nextNodeId: 'victor_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      victor_wrong: {
        messages: [{ sender: 'partner', time: '20:47', delay: 650, en: 'Nothing on my hands at all!', ja: '手には何一つついていないぞ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your right palm glows bright blue under UV light!', labelJa: '【証拠突きつけ】待て！UVライトの下であなたの右手が青く光っている！', requiresEvidence: 'ev_c33_uv_glow', nextNodeId: 'victor_cornered' }
        ]
      },
      victor_cornered: {
        messages: [{ sender: 'partner', time: '20:48', delay: 850, en: 'I-Invisible ink?! Wait—that’s why it didn’t wash off?! No... he was going to expose my fake vase...!', ja: 'と、透明インク！？それで水で洗っても落ちなかったのか…！？あいつが俺の偽物を暴こうとしたから…！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #34 ====================
  {
    id: 'case34',
    code: 'CASE #34',
    levelTag: 'hard',
    title: 'The Last Train Alibi',
    difficulty: '🔥 本格長編 (終電方向トリック)',
    summary: '深夜の地下鉄駅で男性が突き落とされた！「23:50発の東行き終電（Eastbound）に乗った」と言う容疑者だが、東行きの終電は23:30だった！',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 255,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking subway timetable...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Comparing Eastbound vs Westbound...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking Kenji’s station pass...', transUsed: 1 },
        { atSec: 215, chapter: 4, status: 'Exposing wrong direction lie...', transUsed: 2 }
      ]
    },
    hints: [
      '英語の方向表記：Eastbound（東行き）の終電は「23:30」、Westbound（西行き）の終電は「23:50」です！',
      '事件が起きたのは「23:45」。容疑者の Ryan は「23:50発の東行き（Eastbound）に乗って帰ったから駅にいなかった」と言います。',
      'しかし東行きの終電は23:30に出発済み！23:50に東行きに乗ることは不可能です！'
    ],
    suspects: [
      { id: 'yuka', name: 'Yuka (Station Staff)' },
      { id: 'kenji', name: 'Kenji (Colleague)' },
      { id: 'ryan', name: 'Ryan (Ex-Partner)' }
    ],
    solution: {
      culpritId: 'ryan',
      evidenceId: 'ev_c34_timetable',
      truthJa: '真犯人は Ryan。「23:50の東行き終電に乗った」と主張したが、東行きの終電は23:30だった。',
      detailedSolutionJa:
        '【真犯人】Ryan（元共同経営者）\n【決定的証拠】Eastbound Last Train 23:30（東行き終電時刻）\n\n【事件の詳しい解説】\n・23:45に地下鉄ホームで被害者が突き落とされました。\n・Ryanは「23:50の東行き終電に乗って反対方向へ帰った」とアリバイを主張。\n・しかし駅員 Yuka の時刻表によると、東行き（Eastbound）の終電は23:30であり、23:50発の電車は西行きしかありません。乗っていない電車の嘘をついた Ryan の犯行が確定しました！'
    },
    evidences: {
      ev_c34_timetable: { id: 'ev_c34_timetable', title: 'Subway Timetable (終電時刻表)', desc: 'Eastbound last train leaves at 23:30. Only Westbound runs at 23:50!', descJa: '東行き（Eastbound）の終電は23:30！23:50に走っているのは西行き（Westbound）だけ！', source: 'Yuka' },
      ev_c34_kenji: { id: 'ev_c34_kenji', title: 'Kenji’s Taxi Log (Kenjiのアリバイ)', desc: 'Kenji left by taxi at 23:10, verified by GPS.', descJa: 'Kenjiは23:10にタクシーで帰宅済み（GPS確認）。', source: 'Det. Miller' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Transit Police', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yuka', name: 'Yuka', role: 'Station Staff', avatar: '🚇', unlocked: true, startNodeId: 'yuka_start' },
      { id: 'kenji', name: 'Kenji', role: 'Colleague', avatar: '🚕', unlocked: true, startNodeId: 'kenji_start' },
      { id: 'ryan', name: 'Ryan', role: 'Ex-Partner', avatar: '🕶️', unlocked: true, startNodeId: 'ryan_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '00:15', delay: 600, en: 'A man was pushed onto the subway tracks at 23:45!', ja: '23:45に地下鉄の線路へ男性が突き落とされた！' },
          { sender: 'partner', time: '00:15', delay: 750, en: 'Ask station staff Yuka for the exact Eastbound vs Westbound last train schedule!', ja: '駅員のYukaに、東行き（Eastbound）と西行き（Westbound）の正確な終電時刻を確認してくれ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'Got it! Checking the train schedule with Yuka.', labelJa: '了解！Yukaに時刻表を確認します。', nextNodeId: 'miller_ok' },
          { labelEn: 'Arrest Kenji right now!', labelJa: '今すぐKenjiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 },
          { labelEn: 'Stop all trains forever!', labelJa: '全列車を永久に止めましょう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '00:16', delay: 650, en: 'Kenji left by taxi at 23:10! Talk to Yuka and Ryan.', ja: 'Kenjiは23:10にタクシーで帰っている！YukaとRyanと話してくれ。' }],
        choices: [{ labelEn: 'Checking Yuka and Ryan now.', labelJa: 'YukaとRyanに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '00:16', delay: 600, en: 'Pay attention to Eastbound vs Westbound!', ja: 'Eastbound（東行き）と Westbound（西行き）の違いに注意だ！' }], choices: [] },
      yuka_start: {
        messages: [{ sender: 'partner', time: '00:17', delay: 650, en: 'I operate the station control board.', ja: '駅務室で運行管理をしています。' }],
        choices: [
          { labelEn: 'What time are the Eastbound and Westbound last trains?', labelJa: '東行きと西行きの終電は何時ですか？', nextNodeId: 'yuka_time' },
          { labelEn: 'Did you push the man?', labelJa: 'あなたが突き落としましたか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How much is a subway ticket?', labelJa: '地下鉄の切符はいくらですか？', nextNodeId: 'yuka_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yuka_wrong: {
        messages: [{ sender: 'partner', time: '00:18', delay: 650, en: 'No! Ask about our Eastbound and Westbound last trains!', ja: '違います！東行きと西行きの終電時刻を聞いてください！' }],
        choices: [{ labelEn: 'Tell me the last train times.', labelJa: '終電の時刻を教えてください。', nextNodeId: 'yuka_time' }]
      },
      yuka_time: {
        messages: [{ sender: 'partner', time: '00:18', delay: 800, en: 'The EASTBOUND last train leaves at 23:30. Only the WESTBOUND last train runs at 23:50!', ja: '東行き（EASTBOUND）の終電は 23:30 です。23:50に走っているのは西行き（WESTBOUND）だけですよ！' }],
        giveEvidence: 'ev_c34_timetable',
        advanceChapter: 2,
        choices: []
      },
      kenji_start: {
        messages: [{ sender: 'partner', time: '00:19', delay: 650, en: 'I left by taxi at 23:10! Before I left, Ryan and the victim were arguing about debt.', ja: '俺は23:10にタクシーで帰ったぞ！出る前にRyanと被害者が借金のことで揉めていたな。' }],
        choices: [
          { labelEn: 'Did Ryan say which train he was taking?', labelJa: 'Ryanはどの電車に乗ると言っていましたか？', nextNodeId: 'kenji_ok' },
          { labelEn: 'Did you take the subway at 23:50?', labelJa: '23:50に地下鉄に乗りましたか？', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why did you take a taxi?', labelJa: 'なぜタクシーに乗ったのですか？', nextNodeId: 'kenji_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      kenji_wrong: {
        messages: [{ sender: 'partner', time: '00:20', delay: 650, en: 'No! I was in a taxi!', ja: '違う、タクシーだよ！' }],
        choices: [{ labelEn: 'Okay, thanks for the info.', labelJa: '了解、情報ありがとう。', nextNodeId: 'kenji_ok' }]
      },
      kenji_ok: { messages: [{ sender: 'partner', time: '00:20', delay: 650, en: 'Ryan lives east of here!', ja: 'Ryanの家は駅の東側だぞ！' }], giveEvidence: 'ev_c34_kenji', advanceChapter: 3, choices: [] },
      ryan_start: {
        messages: [{ sender: 'partner', time: '00:21', delay: 700, en: 'I wasn’t on the platform at 23:45! I rode the 23:50 EASTBOUND last train home!', ja: '23:45にホームにはいなかったぞ！俺は「23:50発の東行き（EASTBOUND）終電」に乗って帰ったんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] The Eastbound last train left at 23:30! Only Westbound runs at 23:50!', labelJa: '【証拠突きつけ】東行き（Eastbound）の終電は23:30です！23:50発は西行きしかありません！', requiresEvidence: 'ev_c34_timetable', nextNodeId: 'ryan_cornered' },
          { labelEn: 'Did you get a seat on the train?', labelJa: '電車で座れましたか？', nextNodeId: 'ryan_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Nice alibi!', labelJa: 'いいアリバイですね！', nextNodeId: 'ryan_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      ryan_wrong: {
        messages: [{ sender: 'partner', time: '00:22', delay: 650, en: 'Plenty of seats! So I’m cleared!', ja: 'ガラガラだったよ！これで無実だな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Eastbound last train is 23:30, NOT 23:50!', labelJa: '【証拠突きつけ】待て！東行き終電は23:30だ、23:50ではない！', requiresEvidence: 'ev_c34_timetable', nextNodeId: 'ryan_cornered' }
        ]
      },
      ryan_cornered: {
        messages: [{ sender: 'partner', time: '00:23', delay: 850, en: '23:30?! Wait—I only heard "last train at 23:50" on the Westbound side...!!', ja: '23:30！？待て、俺は西行き側の「終電23:50」のアナウンスだけ聞いて適当に言ったのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #35 ====================
  {
    id: 'case35',
    code: 'CASE #35',
    levelTag: 'hard',
    title: 'The Phantom Bell Ringer',
    difficulty: '🔥 本格長編 (氷の時限トリック)',
    summary: '古い教会の鐘楼で、18:00に鐘が鳴った瞬間に密室殺人が起きた！誰も鐘楼にいないのに鳴った「氷の重りトリック」を暴け。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Inspecting locked bell tower...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking water puddle under rope...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Tracing freezer ice block...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing Julian’s ice timer...', transUsed: 2 }
      ]
    },
    hints: [
      '18:00に教会の鐘が自動で鳴り、全員が鐘楼を見上げた隙に犯行が行われました。',
      '鐘のロープの下に「大きな水たまり（puddle of water）」が残っていました。なぜ雨も降っていないのに水たまりがあるのでしょうか？',
      '冷凍庫の大きな「氷の塊（ice block）」でロープを引いておき、溶けて落ちた時に鐘が鳴る時限装置を作ったのです！キッチン冷凍庫の鍵を持っていたのは Julian です！'
    ],
    suspects: [
      { id: 'peter', name: 'Father Peter (Priest)' },
      { id: 'claire', name: 'Claire (Choir Organist)' },
      { id: 'julian', name: 'Julian (Church Helper)' }
    ],
    solution: {
      culpritId: 'julian',
      evidenceId: 'ev_c35_ice_puddle',
      truthJa: '真犯人は助手の Julian。鐘のロープに重い氷を吊るして18:00に溶けて鳴るよう細工し、全員の目を逸らして犯行に及んだ。',
      detailedSolutionJa:
        '【真犯人】Julian（教会助手）\n【決定的証拠】Water Puddle & Missing Ice（水たまりと消えた氷塊）\n\n【事件の詳しい解説】\n・18:00に誰もいないはずの鐘楼で鐘が鳴り、その音でアリバイを作ろうとしたトリック。\n・鐘のロープの真下にあった「水たまり（puddle）」は、ロープを引っ張る重りとして使われた「巨大な氷（ice block）」が溶けた跡でした。\n・17:20にキッチンの冷凍庫から氷を持ち出していたのは Julian でした！'
    },
    evidences: {
      ev_c35_puddle: { id: 'ev_c35_puddle', title: 'Puddle Under Bell Rope (ロープ下の水たまり)', desc: 'A large puddle of water was found directly under the locked bell rope—with zero rain today!', descJa: '雨も降っていないのに、施錠された鐘のロープの真下に大きな水たまりがあった！', source: 'Det. Miller' },
      ev_c35_ice_puddle: { id: 'ev_c35_ice_puddle', title: 'Missing Freezer Ice (消えた巨大氷塊)', desc: 'Claire saw Julian carrying a 20kg ice block out of the church kitchen freezer at 17:20!', descJa: 'Claireは17:20にJulianがキッチンの冷凍庫から20kgの氷塊を運び出すのを目撃した！', source: 'Claire' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'peter', name: 'Father Peter', role: 'Priest', avatar: '⛪', unlocked: true, startNodeId: 'peter_start' },
      { id: 'claire', name: 'Claire', role: 'Organist', avatar: '🎹', unlocked: true, startNodeId: 'claire_start' },
      { id: 'julian', name: 'Julian', role: 'Church Helper', avatar: '🧊', unlocked: true, startNodeId: 'julian_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '18:30', delay: 600, en: 'A donor was killed in the church garden at 18:00 while everyone stared at the bell tower!', ja: '18:00に全員が鐘楼を見上げていた隙に、教会の庭で寄付者が殺害された！' },
          { sender: 'partner', time: '18:30', delay: 800, en: 'Weird clue: The bell rang at 18:00 even though the tower was locked empty—and there is a big puddle of water under the rope!', ja: '奇妙な手がかり：鐘楼は無人施錠だったのに18:00に鐘が鳴り、ロープの真下に大きな水たまりがあるぞ！' }
        ],
        giveEvidence: 'ev_c35_puddle',
        advanceChapter: 1,
        choices: [
          { labelEn: 'A melting block of ice pulled the rope as a timer!', labelJa: '溶ける氷の塊を重りにして時限装置を作ったのですね！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe a ghost rang the bell.', labelJa: '幽霊が鐘を鳴らしたのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Father Peter immediately!', labelJa: '今すぐPeter神父を逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '18:31', delay: 650, en: 'No ghosts! Think about what turns into a puddle of water! Question everyone.', ja: '幽霊じゃない！何が溶けて水たまりになるか考えて全員に聞いてくれ。' }],
        choices: [{ labelEn: 'Checking who had access to ice!', labelJa: '氷にアクセスできた人を調べます！', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '18:31', delay: 600, en: 'Find out who took a giant ice block!', ja: '巨大な氷を持ち出した人物を探してくれ！' }], choices: [] },
      peter_start: {
        messages: [{ sender: 'partner', time: '18:32', delay: 650, en: 'I was standing in the main hall with 30 people at 18:00 when the bell rang by itself!', ja: '18:00に鐘が勝手に鳴った時、私は30人の信徒と大聖堂にいました！' }],
        choices: [
          { labelEn: 'Who has the keys to the bell tower and kitchen freezer?', labelJa: '鐘楼とキッチン冷凍庫の鍵を持っているのは誰ですか？', nextNodeId: 'peter_ok' },
          { labelEn: 'Did you climb the bell rope?', labelJa: '鐘のロープに登りましたか？', nextNodeId: 'peter_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why is the bell so loud?', labelJa: 'なぜ鐘はそんなに大きいのですか？', nextNodeId: 'peter_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      peter_wrong: {
        messages: [{ sender: 'partner', time: '18:33', delay: 650, en: 'Of course not! Julian holds the kitchen and tower keys.', ja: 'まさか！キッチンと鐘楼の鍵はJulianが持っています。' }],
        choices: [{ labelEn: 'Got it, thank you.', labelJa: '了解、ありがとうございます。', nextNodeId: 'peter_ok' }]
      },
      peter_ok: { messages: [{ sender: 'partner', time: '18:33', delay: 650, en: 'Only Julian and Claire were near the kitchen earlier.', ja: 'さっきキッチン付近にいたのはJulianとClaireだけです。' }], advanceChapter: 2, choices: [] },
      claire_start: {
        messages: [{ sender: 'partner', time: '18:34', delay: 650, en: 'I was practicing the pipe organ in the hall. Wait—I saw something strange at 17:20!', ja: '聖堂でパイプオルガンを練習していました。待って——17:20に奇妙なものを見たんです！' }],
        choices: [
          { labelEn: 'What did you see at 17:20?', labelJa: '17:20に何を見ましたか？', nextNodeId: 'claire_saw' },
          { labelEn: 'Did you freeze the bell?', labelJa: '鐘を凍らせましたか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can you play organ with ice?', labelJa: '氷でオルガンを弾けますか？', nextNodeId: 'claire_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      claire_wrong: {
        messages: [{ sender: 'partner', time: '18:35', delay: 650, en: 'What?! Ask me what Julian was carrying!', ja: 'えっ！？Julianが何を運んでいたか聞いてください！' }],
        choices: [{ labelEn: 'What was Julian carrying?', labelJa: 'Julianは何を運んでいましたか？', nextNodeId: 'claire_saw' }]
      },
      claire_saw: {
        messages: [{ sender: 'partner', time: '18:35', delay: 800, en: 'I saw Julian carrying a huge 20kg block of ice from the kitchen freezer toward the bell tower!', ja: 'Julianがキッチンの冷凍庫から20kgの巨大な氷の塊を鐘楼へ運んでいるのを見ました！' }],
        giveEvidence: 'ev_c35_ice_puddle',
        advanceChapter: 3,
        choices: []
      },
      julian_start: {
        messages: [{ sender: 'partner', time: '18:36', delay: 700, en: 'I was outside by the gate at 18:00 when the bell rang! How could I ring a bell inside a locked tower?!', ja: '18:00に鐘が鳴った時、俺は外の門にいたんだ！鍵のかかった鐘楼の鐘をどうやって鳴らせるっていうんだ！？' }],
        choices: [
          { labelEn: '[Present Evidence] You used a 20kg ice block on the rope as a melting timer—leaving a puddle under it!', labelJa: '【証拠突きつけ】20kgの氷塊をロープに吊るして溶ける時限装置にしましたね！真下に水たまりが残っています！', requiresEvidence: 'ev_c35_ice_puddle', nextNodeId: 'julian_cornered' },
          { labelEn: 'You have very long arms!', labelJa: '腕がすごく長いんですね！', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'True, that’s impossible!', labelJa: '確かに不可能ですね！', nextNodeId: 'julian_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      julian_wrong: {
        messages: [{ sender: 'partner', time: '18:37', delay: 650, en: 'Exactly! Impossible!', ja: 'だろ！不可能さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Claire saw you with a 20kg ice block, and there’s a puddle under the rope!', labelJa: '【証拠突きつけ】待て！20kgの氷を運ぶのを見られ、ロープの下に水たまりがある！', requiresEvidence: 'ev_c35_ice_puddle', nextNodeId: 'julian_cornered' }
        ]
      },
      julian_cornered: {
        messages: [{ sender: 'partner', time: '18:38', delay: 850, en: 'I-Ice melts into water... I forgot to mop up the puddle!!', ja: 'こ、氷は溶けて水になる…水たまりを拭くのを忘れたのか…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #36 ====================
  {
    id: 'case36',
    code: 'CASE #36',
    levelTag: 'hard',
    title: 'Death in the Wine Cellar',
    difficulty: '🔥 本格長編 (ドライアイス密室)',
    summary: '地下ワインセラーでソムリエが窒息死！毒も外傷もない密室で、犯人が使った「目に見えない凶器（CO2）」の正体を暴け。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking oxygen levels in cellar...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Inspecting dry ice delivery...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking taped air vents...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing nephew’s CO2 trap...', transUsed: 2 }
      ]
    },
    hints: [
      '被害者は窒息（suffocation）しましたが、首を絞められた跡はなく、通気口がテープで塞がれていました。',
      '地下室で空気より重い「二酸化炭素（CO2）」を大量発生させるものといえば…「ドライアイス（dry ice）」です！',
      'パーティー用のドライアイス50kgを地下室へ運ばせたのは誰でしょうか？'
    ],
    suspects: [
      { id: 'chef', name: 'Chef Marco' },
      { id: 'nephew', name: 'Lucas (Owner’s Nephew)' },
      { id: 'sofia', name: 'Sofia (Staff)' }
    ],
    solution: {
      culpritId: 'nephew',
      evidenceId: 'ev_c36_dryice',
      truthJa: '真犯人は甥の Lucas。大量のドライアイスを地下ワインセラーに落とし、CO2で充満させて窒息死させた。',
      detailedSolutionJa:
        '【真犯人】Lucas（オーナーの甥）\n【決定的証拠】50kg Dry Ice Order（50kgドライアイス注文）\n\n【事件の詳しい解説】\n・地下ワインセラーは密閉空間で、外傷なくソムリエが窒息死しました。\n・通気口が塞がれ、床付近に空気より重い二酸化炭素（CO2）が溜まっていました。\n・Chef Marcoは料理に数kgしか使わないのに、Lucasが裏で50kgものドライアイスを注文してセラーへ運び込んでいたことが決定打となりました！'
    },
    evidences: {
      ev_c36_co2: { id: 'ev_c36_co2', title: 'High CO2 Level (高濃度二酸化炭素)', desc: 'The cellar had deadly carbon dioxide (CO2) near the floor and taped vents—no poison, no strangulation!', descJa: 'セラー床付近に致死レベルのCO2が充満し通気口が塞がれていた（毒物や絞殺痕なし）。', source: 'Det. Miller' },
      ev_c36_dryice: { id: 'ev_c36_dryice', title: '50kg Dry Ice Order (50kgドライアイス)', desc: 'Sofia saw Lucas secretly moving 50kg of dry ice into the cellar vents at 19:00!', descJa: 'Sofiaは19:00にLucasが50kgのドライアイスをこっそりセラーへ運ぶのを目撃した！', source: 'Sofia' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'chef', name: 'Chef Marco', role: 'Head Chef', avatar: '👨‍🍳', unlocked: true, startNodeId: 'chef_start' },
      { id: 'sofia', name: 'Sofia', role: 'Staff', avatar: '🍷', unlocked: true, startNodeId: 'sofia_start' },
      { id: 'nephew', name: 'Lucas', role: 'Owner’s Nephew', avatar: '🕶️', unlocked: true, startNodeId: 'nephew_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '20:30', delay: 600, en: 'Our sommelier suffocated inside the locked underground wine cellar!', ja: '地下ワインセラーの密室でソムリエが窒息死した！' },
          { sender: 'partner', time: '20:30', delay: 800, en: 'Zero poison, zero strangulation—just deadly CO2 gas near the floor and taped air vents!', ja: '毒物も絞殺痕もない——ただ通気口がテープで塞がれ、床付近に致死レベルの二酸化炭素（CO2）が溜まっていた！' }
        ],
        giveEvidence: 'ev_c36_co2',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Dry ice turns into heavy CO2 gas! Let’s check who ordered dry ice.', labelJa: 'ドライアイスは重いCO2になりますね！誰が注文したか調べます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the wine bottles breathed out CO2.', labelJa: 'ワインの瓶がCO2を出したのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Chef Marco right now!', labelJa: '今すぐMarcoシェフを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '20:31', delay: 650, en: 'No! Check who ordered massive amounts of dry ice!', ja: '違う！大量のドライアイスを注文した人物を調べてくれ！' }],
        choices: [{ labelEn: 'Checking staff now.', labelJa: 'スタッフに確認します。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '20:31', delay: 600, en: 'Ask Chef Marco and Sofia!', ja: 'MarcoシェフとSofiaに聞いてみてくれ！' }], choices: [] },
      chef_start: {
        messages: [{ sender: 'partner', time: '20:32', delay: 650, en: 'I only use 1kg of dry ice for dessert smoke! Never 50kg!', ja: '俺がデザートの演出に使うドライアイスは1kgだけだ！50kgなんて使わない！' }],
        choices: [
          { labelEn: 'Who ordered 50kg of dry ice today?', labelJa: '今日50kgものドライアイスを注文したのは誰ですか？', nextNodeId: 'chef_ok' },
          { labelEn: 'Did you lock the cellar?', labelJa: 'セラーに鍵をかけましたか？', nextNodeId: 'chef_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Are the desserts good?', labelJa: 'デザートは美味しいですか？', nextNodeId: 'chef_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      chef_wrong: {
        messages: [{ sender: 'partner', time: '20:33', delay: 650, en: 'No! Ask Sofia—she saw Lucas unloading huge boxes!', ja: '違う！Sofiaに聞いてみろ、Lucasが巨大な箱を運ぶのを見ている！' }],
        choices: [{ labelEn: 'I will ask Sofia.', labelJa: 'Sofiaに聞いてみます。', nextNodeId: 'chef_ok' }]
      },
      chef_ok: { messages: [{ sender: 'partner', time: '20:33', delay: 650, en: 'Lucas signed for a huge dry ice delivery earlier!', ja: 'さっきLucasが大量のドライアイス配達のサインをしていたぞ！' }], advanceChapter: 2, choices: [] },
      sofia_start: {
        messages: [{ sender: 'partner', time: '20:34', delay: 650, en: 'I saw Lucas carrying boxes labeled "DRY ICE 50kg" toward the cellar at 19:00!', ja: '19:00にLucasが「DRY ICE 50kg」と書かれた箱をセラーの方へ運ぶのを見ました！' }],
        choices: [
          { labelEn: 'Did Lucas also have duct tape?', labelJa: 'Lucasはガムテープも持っていましたか？', nextNodeId: 'sofia_tape' },
          { labelEn: 'Did you open the wine?', labelJa: 'ワインを開けましたか？', nextNodeId: 'sofia_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Why is dry ice cold?', labelJa: 'なぜドライアイスは冷たいのですか？', nextNodeId: 'sofia_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      sofia_wrong: {
        messages: [{ sender: 'partner', time: '20:35', delay: 650, en: 'Ask if he had duct tape for the vents!', ja: '通気口を塞ぐテープを持っていたか聞いてください！' }],
        choices: [{ labelEn: 'Did he have duct tape?', labelJa: 'テープを持っていましたか？', nextNodeId: 'sofia_tape' }]
      },
      sofia_tape: {
        messages: [{ sender: 'partner', time: '20:35', delay: 750, en: 'Yes! He carried grey duct tape and 50kg of dry ice straight to the cellar!', ja: 'はい！灰色のガムテープと50kgのドライアイスを持ってセラーへ向かいました！' }],
        giveEvidence: 'ev_c36_dryice',
        advanceChapter: 3,
        choices: []
      },
      nephew_start: {
        messages: [{ sender: 'partner', time: '20:36', delay: 700, en: 'There wasn’t even a drop of poison or a knife! How could anyone murder him inside a locked cellar?!', ja: '毒もナイフもないんだぞ！密室のセラーの中でどうやって殺せるっていうんだ！？' }],
        choices: [
          { labelEn: '[Present Evidence] You taped the vents and dumped 50kg of dry ice to fill the room with deadly CO2!', labelJa: '【証拠突きつけ】通気口をテープで塞ぎ、50kgのドライアイスを投入してCO2で窒息させたのですね！', requiresEvidence: 'ev_c36_dryice', nextNodeId: 'nephew_cornered' },
          { labelEn: 'Did you use a pillow?', labelJa: '枕を使いましたか？', nextNodeId: 'nephew_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Maybe it was a natural heart attack!', labelJa: 'ただの心臓発作ですね！', nextNodeId: 'nephew_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      nephew_wrong: {
        messages: [{ sender: 'partner', time: '20:37', delay: 650, en: 'Yeah, totally natural!', ja: 'そう、ただの事故さ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! You dumped 50kg of dry ice to create deadly CO2!', labelJa: '【証拠突きつけ】待て！50kgのドライアイスでCO2を充満させたんだな！', requiresEvidence: 'ev_c36_dryice', nextNodeId: 'nephew_cornered' }
        ]
      },
      nephew_cornered: {
        messages: [{ sender: 'partner', time: '20:38', delay: 850, en: 'C-CO2?! Dry ice evaporates completely without leaving a trace—I thought it was the perfect crime...!!', ja: 'し、CO2！？ドライアイスは気化して証拠が残らないから完全犯罪だと思ったのに…！！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #37 ====================
  {
    id: 'case37',
    code: 'CASE #37',
    levelTag: 'hard',
    title: 'The Toxic Painting Studio',
    difficulty: '🔥 本格長編 (換気扇タイマー)',
    summary: '絵画修復室で修復師がヒ素中毒で倒れた！「21:00に帰宅した」と言う館長だが、21:30のカードキー記録と21:31の換気扇オフの謎を暴け。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking arsenic pigment dust...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking ventilation fan log...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking 21:30 keycard log...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Exposing Director’s lie...', transUsed: 2 }
      ]
    },
    hints: [
      '修復していた古い絵画には猛毒の「ヒ素顔料（arsenic green pigment）」が使われており、換気扇が止まると致死性の粉塵が充満します。',
      'Hana に動機を、Leo に修復室の電子ドア・カードキー入室記録を確認しましょう！',
      '館長は「21:00に帰宅した」と主張していますが、21:30に館長のカードキーで入室され、その1分後の21:31に換気扇がオフにされています！'
    ],
    suspects: [
      { id: 'hana', name: 'Hana (Assistant)' },
      { id: 'leo', name: 'Leo (Cleaner)' },
      { id: 'director', name: 'Mr. Kurosawa (Director)' }
    ],
    solution: {
      culpritId: 'director',
      evidenceId: 'ev_c37_card',
      truthJa: '真犯人は館長の Mr. Kurosawa。21:30にカードキーで入室して換気扇を切り、被害者に猛毒のヒ素粉塵を吸わせた。',
      detailedSolutionJa:
        '【真犯人】Mr. Kurosawa（館長）\n【決定的証拠】21:30 Card Key & Fan Off（カードキーと換気扇停止記録）\n\n【事件の詳しい解説】\n・修復師は古い緑色顔料（ヒ素入り）を削る作業中、換気扇を止めた密室で中毒死しました。\n・館長は「21:00に帰った」と主張しましたが、セキュリティ記録で21:30に館長のカードキーが修復室に入り、その1分後に換気扇が手動オフにされていたことが判明しました！'
    },
    evidences: {
      ev_c37_arsenic: { id: 'ev_c37_arsenic', title: 'Arsenic Pigment Dust (ヒ素顔料粉塵)', desc: 'Sanding the 19th-century green paint releases deadly arsenic dust unless the exhaust fan is ON.', descJa: '19世紀の緑色絵具を削ると、換気扇がオンでない限り致死性のヒ素粉塵が充満する。', source: 'Det. Miller' },
      ev_c37_card: { id: 'ev_c37_card', title: '21:30 Keycard Log (21:30の入室記録)', desc: 'Director Kurosawa’s keycard entered the studio at 21:30—and the exhaust fan was switched OFF at 21:31!', descJa: '21:30に館長のカードキーで修復室に入室し、21:31に換気扇がオフにされていた！', source: 'Leo' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'hana', name: 'Hana', role: 'Assistant', avatar: '🎨', unlocked: true, startNodeId: 'hana_start' },
      { id: 'leo', name: 'Leo', role: 'Security / Cleaner', avatar: '🔑', unlocked: true, startNodeId: 'leo_start' },
      { id: 'director', name: 'Mr. Kurosawa', role: 'Museum Director', avatar: '🏛️', unlocked: true, startNodeId: 'director_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:15', delay: 600, en: 'Our painting restorer died from toxic arsenic dust inside the studio!', ja: '修復室で修復師が猛毒のヒ素粉塵を吸って死亡した！' },
          { sender: 'partner', time: '22:15', delay: 800, en: 'Normally the exhaust fan keeps the air safe, but someone switched it OFF at 21:31!', ja: '通常は換気扇が安全を保っているが、誰かが21:31に換気扇をオフにしたぞ！' }
        ],
        giveEvidence: 'ev_c37_arsenic',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Check who entered the studio right before 21:31!', labelJa: '21:31の直前に誰が修復室に入ったか調べます！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the painting was cursed.', labelJa: '呪われた絵画だったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Hana immediately!', labelJa: '今すぐHanaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:16', delay: 650, en: 'No curses! Check the door keycard logs with Leo!', ja: '呪いじゃない！Leoにドアのカードキー記録を確認してくれ！' }],
        choices: [{ labelEn: 'Asking Leo now.', labelJa: 'Leoに聞きます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:16', delay: 600, en: 'Question Hana, Leo, and Mr. Kurosawa!', ja: 'Hana、Leo、館長に話を聞いてくれ！' }], choices: [] },
      hana_start: {
        messages: [{ sender: 'partner', time: '22:17', delay: 650, en: 'I left at 20:30 when the fan was still running! The restorer had found out Mr. Kurosawa was selling fake paintings!', ja: '私が20:30に出た時は換気扇は回っていました！修復師は館長が贋作を売っていることに気づいていたんです！' }],
        choices: [
          { labelEn: 'Who else has a keycard to the studio?', labelJa: '他に修復室のカードキーを持っているのは誰ですか？', nextNodeId: 'hana_ok' },
          { labelEn: 'Did you turn off the fan?', labelJa: 'あなたが換気扇を止めましたか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What color is arsenic?', labelJa: 'ヒ素は何色ですか？', nextNodeId: 'hana_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      hana_wrong: {
        messages: [{ sender: 'partner', time: '22:18', delay: 650, en: 'No! Check the keycard logs with Leo!', ja: '違います！Leoにカードキー記録を確認してください！' }],
        choices: [{ labelEn: 'Checking Leo now.', labelJa: 'Leoに確認します。', nextNodeId: 'hana_ok' }]
      },
      hana_ok: { messages: [{ sender: 'partner', time: '22:18', delay: 650, en: 'Only Leo and Director Kurosawa have keycards!', ja: 'カードキーを持っているのはLeoと館長だけです！' }], advanceChapter: 2, choices: [] },
      leo_start: {
        messages: [{ sender: 'partner', time: '22:19', delay: 650, en: 'I just pulled the electronic door log for the studio!', ja: '今ちょうど修復室の電子ドアログを引き出したところです！' }],
        choices: [
          { labelEn: 'Who used their keycard around 21:30?', labelJa: '21:30頃に誰がカードキーを使いましたか？', nextNodeId: 'leo_log' },
          { labelEn: 'Did you clean the studio?', labelJa: '修復室を掃除しましたか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is your broom?', labelJa: 'ホウキはどこですか？', nextNodeId: 'leo_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      leo_wrong: {
        messages: [{ sender: 'partner', time: '22:20', delay: 650, en: 'Ask who entered at 21:30!', ja: '21:30に誰が入ったか聞いてください！' }],
        choices: [{ labelEn: 'Who entered at 21:30?', labelJa: '21:30に誰が入りましたか？', nextNodeId: 'leo_log' }]
      },
      leo_log: {
        messages: [{ sender: 'partner', time: '22:20', delay: 800, en: 'Director Kurosawa’s keycard unlocked the studio at 21:30—one minute before the fan shut off!', ja: '21:30にKurosawa館長のカードキーが修復室を解錠しています——換気扇が止まる1分前です！' }],
        giveEvidence: 'ev_c37_card',
        advanceChapter: 3,
        choices: []
      },
      director_start: {
        messages: [{ sender: 'partner', time: '22:21', delay: 700, en: 'I went home at 21:00! I never went near the restoration studio after 21:00!', ja: '私は21:00に帰宅しました！21:00以降、修復室の近くには行っていません！' }],
        choices: [
          { labelEn: '[Present Evidence] Your keycard unlocked the studio at 21:30—right before the fan was turned off at 21:31!', labelJa: '【証拠突きつけ】21:30にあなたのカードキーで解錠され、21:31に換気扇が止められています！', requiresEvidence: 'ev_c37_card', nextNodeId: 'director_cornered' },
          { labelEn: 'Did you like the painting?', labelJa: 'その絵は気に入っていましたか？', nextNodeId: 'director_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, good night!', labelJa: '分かりました、おやすみなさい！', nextNodeId: 'director_wrong', isWrong: true, penaltySec: 10 }
        ]
      },
      director_wrong: {
        messages: [{ sender: 'partner', time: '22:22', delay: 650, en: 'Good night!', ja: 'おやすみ！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! Your keycard entered at 21:30!', labelJa: '【証拠突きつけ】待て！21:30にあなたのカードキーが入室しています！', requiresEvidence: 'ev_c37_card', nextNodeId: 'director_cornered' }
        ]
      },
      director_cornered: {
        messages: [{ sender: 'partner', time: '22:23', delay: 850, en: 'T-The electronic keycard recorded the time?! He was going to ruin my career...!', ja: 'で、電子カードキーが時刻を記録してたのか！？あいつが俺の経歴を潰そうとしたんだ…！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #38 ====================
  {
    id: 'case38',
    code: 'CASE #38',
    levelTag: 'hard',
    title: 'The Casino VIP Chip',
    difficulty: '🔥 本格長編 (RFIDチップ追跡)',
    summary: 'カジノのVIPルームでディーラーが襲われた！犯人が盗んだ1万ドルチップは内蔵RFIDで追跡されており、「23:15に外にいた」という嘘を暴く。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 260,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking VIP chip RFID...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Tracing chip exit scanner...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Checking Vincent’s jacket...', transUsed: 1 },
        { atSec: 220, chapter: 4, status: 'Cornering Vincent...', transUsed: 2 }
      ]
    },
    hints: [
      '盗まれたVIPチップには最新鋭の「RFIDマイクロチップ」が埋め込まれており、カジノ内のゲートを通過すると時刻と場所が記録されます！',
      '容疑者の Vincent は「23:00にカジノを出て駐車場にいた」と言いますが、チップのRFID反応が「23:20にVincentが立ち寄ったバーの入口」で検出されています！',
      'バーテンダーの証言とRFIDスキャン記録を突きつけて、Vincentを追い詰めましょう！'
    ],
    suspects: [
      { id: 'maya', name: 'Maya (VIP Hostess)' },
      { id: 'bartender', name: 'Sam (Bar Tender)' },
      { id: 'vincent', name: 'Vincent (High Roller)' }
    ],
    solution: {
      culpritId: 'vincent',
      evidenceId: 'ev_c38_rfid',
      truthJa: '真犯人は常連客の Vincent。RFID内蔵のVIPチップを盗み、23:20にバーを通過した反応でアリバイの嘘がバレた。',
      detailedSolutionJa:
        '【真犯人】Vincent（VIP客）\n【決定的証拠】VIP Chip RFID Scan（RFIDチップ検出記録）\n\n【事件の詳しい解説】\n・23:15にVIPルームで強盗事件が発生し、1万ドルチップが奪われました。\n・Vincentは「23:00にカジノを出て一度も戻っていない」と主張しましたが、チップ内蔵のRFIDが23:20にカジノ内バーのゲートで反応し、その時バーにいたのはVincentだけでした！'
    },
    evidences: {
      ev_c38_chip_tech: { id: 'ev_c38_chip_tech', title: 'RFID Casino Chip (RFID内蔵チップ)', desc: 'Every $10,000 VIP chip has a hidden RFID tag scanned by every casino doorway!', descJa: '1万ドルVIPチップにはすべてRFIDタグが内蔵され、カジノ内の扉を通るたび記録される！', source: 'Det. Miller' },
      ev_c38_rfid: { id: 'ev_c38_rfid', title: '23:20 Bar RFID Hit (23:20のバー通過記録)', desc: 'The stolen VIP chip pinged the Bar Door scanner at 23:20—right when Sam saw ONLY Vincent walk in!', descJa: '23:20にバーの扉スキャナーが盗難チップを検出し、その時Samが目撃したのはVincentだけだった！', source: 'Sam' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Casino Security', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'maya', name: 'Maya', role: 'VIP Hostess', avatar: '🃏', unlocked: true, startNodeId: 'maya_start' },
      { id: 'bartender', name: 'Sam', role: 'Bartender', avatar: '🍸', unlocked: true, startNodeId: 'bartender_start' },
      { id: 'vincent', name: 'Vincent', role: 'High Roller', avatar: '💎', unlocked: true, startNodeId: 'vincent_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '23:40', delay: 600, en: 'A dealer was knocked out in the VIP room at 23:15, and a $10,000 chip was stolen!', ja: '23:15にVIPルームでディーラーが襲われ、1万ドルチップが盗まれた！' },
          { sender: 'partner', time: '23:40', delay: 800, en: 'Secret tech: Every $10,000 chip contains a hidden RFID tag tracked by doorway scanners!', ja: '秘密技術：1万ドルチップにはすべて隠しRFIDタグが入っており、ドアのスキャナーで追跡されているぞ！' }
        ],
        giveEvidence: 'ev_c38_chip_tech',
        advanceChapter: 1,
        choices: [
          { labelEn: 'Awesome! Let’s check which doorway the stolen chip pinged.', labelJa: 'すごい！盗まれたチップがどのドアで反応したか調べます。', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe the chip melted.', labelJa: 'チップが溶けたのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Maya right away!', labelJa: '今すぐMayaを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '23:41', delay: 650, en: 'Check the doorway scanner logs with Maya and Sam!', ja: 'MayaとSamにドアスキャナーの記録を確認してくれ！' }],
        choices: [{ labelEn: 'Asking them now.', labelJa: '聞いてみます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '23:41', delay: 600, en: 'Follow the RFID ping!', ja: 'RFIDの反応を追ってくれ！' }], choices: [] },
      maya_start: {
        messages: [{ sender: 'partner', time: '23:42', delay: 650, en: 'The security system just showed a ping! The stolen chip passed through the Bar Doorway at 23:20!', ja: '今システムに反応が出ました！盗まれたチップが23:20にバーのドアを通過しています！' }],
        choices: [
          { labelEn: 'Ask Sam who walked into the bar at 23:20.', labelJa: 'Samに23:20に誰がバーに入ったか聞いてみます。', nextNodeId: 'maya_ok' },
          { labelEn: 'Did you steal the chip?', labelJa: 'あなたがチップを盗みましたか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Can I play blackjack?', labelJa: 'ブラックジャックで遊べますか？', nextNodeId: 'maya_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      maya_wrong: {
        messages: [{ sender: 'partner', time: '23:43', delay: 650, en: 'No! Talk to Sam at the bar!', ja: '違います！バーのSamと話してください！' }],
        choices: [{ labelEn: 'Asking Sam now.', labelJa: 'Samに聞きます。', nextNodeId: 'maya_ok' }]
      },
      maya_ok: { messages: [{ sender: 'partner', time: '23:43', delay: 650, en: 'Sam keeps an eye on everyone entering the bar!', ja: 'Samはバーに入る客を全員見ていますよ！' }], advanceChapter: 2, choices: [] },
      bartender_start: {
        messages: [{ sender: 'partner', time: '23:44', delay: 650, en: 'I was polishing glasses at the bar at 23:20.', ja: '23:20はバーでグラスを磨いていたよ。' }],
        choices: [
          { labelEn: 'Who walked through the bar doorway at 23:20?', labelJa: '23:20にバーのドアから誰が入ってきましたか？', nextNodeId: 'bartender_saw' },
          { labelEn: 'Did you hide the chip in a cocktail?', labelJa: 'カクテルにチップを隠しましたか？', nextNodeId: 'bartender_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'What is your best drink?', labelJa: 'おすすめのドリンクは何ですか？', nextNodeId: 'bartender_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      bartender_wrong: {
        messages: [{ sender: 'partner', time: '23:45', delay: 650, en: 'Ask who walked in at 23:20!', ja: '23:20に誰が入ってきたか聞いてくれ！' }],
        choices: [{ labelEn: 'Who walked in at 23:20?', labelJa: '23:20に誰が入りましたか？', nextNodeId: 'bartender_saw' }]
      },
      bartender_saw: {
        messages: [{ sender: 'partner', time: '23:45', delay: 800, en: 'ONLY Vincent walked through that doorway at 23:20! He ordered a quick whiskey and left!', ja: '23:20にあのドアを通ったのは「Vincentだけ」だ！ウイスキーを一杯飲んで出ていったよ！' }],
        giveEvidence: 'ev_c38_rfid',
        advanceChapter: 3,
        choices: []
      },
      vincent_start: {
        messages: [{ sender: 'partner', time: '23:46', delay: 700, en: 'I left the casino at 23:00 sharp! I never stepped into the bar or near the VIP room at 23:20!', ja: '俺は23:00きっかりにカジノを出たんだ！23:20にバーにもVIPルームにも入っていない！' }],
        choices: [
          { labelEn: '[Present Evidence] The stolen RFID chip pinged the Bar Door at 23:20—when ONLY you walked in!', labelJa: '【証拠突きつけ】盗難チップのRFIDが23:20にバーの扉で反応し、その時入ったのはあなただけです！', requiresEvidence: 'ev_c38_rfid', nextNodeId: 'vincent_cornered' },
          { labelEn: 'Did you win at poker?', labelJa: 'ポーカーで勝ちましたか？', nextNodeId: 'vincent_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Okay, have a safe drive home!', labelJa: '分かりました、気をつけてお帰りください！', nextNodeId: 'vincent_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      vincent_wrong: {
        messages: [{ sender: 'partner', time: '23:47', delay: 650, en: 'See ya!', ja: 'じゃあな！' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! The stolen chip pinged the Bar Door at 23:20 when you walked in!', labelJa: '【証拠突きつけ】待て！23:20にあなたがバーに入った瞬間、盗難チップが反応している！', requiresEvidence: 'ev_c38_rfid', nextNodeId: 'vincent_cornered' }
        ]
      },
      vincent_cornered: {
        messages: [{ sender: 'partner', time: '23:48', delay: 850, en: 'R-RFID inside the chip?! No way... I lost all my money and needed that $10,000...!', ja: 'チ、チップにRFIDが入ってたのか！？嘘だろ…全財産すって1万ドルが必要だったんだ…！' }],
        advanceChapter: 4,
        choices: []
      }
    }
  },

  // ==================== CASE #39 ====================
  {
    id: 'case39',
    code: 'CASE #39',
    levelTag: 'hard',
    title: 'The Observatory Dome',
    difficulty: '🔥 本格長編 (天体トリック)',
    summary: '天文台のドーム内で博士が殺害された！「南の窓から北極星（Polaris）を見ていた」という助教授の致命的な天文学ミスを見抜け。',
    totalChapters: 4,
    aiProfile: {
      name: 'AI NOVA (Master)',
      targetSeconds: 265,
      transCount: 2,
      timeline: [
        { atSec: 5, chapter: 1, status: 'Checking observatory dome log...', transUsed: 0 },
        { atSec: 75, chapter: 2, status: 'Checking telescope direction...', transUsed: 1 },
        { atSec: 155, chapter: 3, status: 'Verifying North Star position...', transUsed: 1 },
        { atSec: 225, chapter: 4, status: 'Exposing Polaris lie...', transUsed: 2 }
      ]
    },
    hints: [
      '北極星（Polaris / North Star）は名前の通り「真北（North）」にしか見えません！',
      '天文台の東棟（East Wing）の窓はすべて「真南（South）」を向いています！',
      '助教授の Dr. Alan は「22:00に東棟の窓から北極星（Polaris）を観察していた！」と主張しますが、南向きの窓から北極星は絶対に見えません！'
    ],
    suspects: [
      { id: 'yui', name: 'Yui (Grad Student)' },
      { id: 'ken', name: 'Ken (Technician)' },
      { id: 'alan', name: 'Dr. Alan (Associate Prof)' }
    ],
    solution: {
      culpritId: 'alan',
      evidenceId: 'ev_c39_polaris_lie',
      truthJa: '真犯人は助教授の Dr. Alan。南向きしかない窓から「北極星（Polaris）を見ていた」と嘘をつき、アリバイ工作が崩壊した。',
      detailedSolutionJa:
        '【真犯人】Dr. Alan（助教授）\n【決定的証拠】South Window vs Polaris（南向きの窓と北極星の矛盾）\n\n【事件の詳しい解説】\n・22:00に天文台メインドームで博士が殺害されました。\n・Dr. Alanは「22:00に東棟の観測室で窓から北極星（Polaris）を見ていた」と主張。\n・しかし東棟の窓はすべて真南（South）を向いており、真北にある北極星（North Star）が見えるはずがありません。研究データを横取りしようとした Dr. Alan の嘘が完全に暴かれました！'
    },
    evidences: {
      ev_c39_windows: { id: 'ev_c39_windows', title: 'East Wing Blueprint (東棟の窓向き)', desc: 'Every window in the East Wing faces DUE SOUTH! Polaris (the North Star) is only visible in the NORTH!', descJa: '東棟の窓はすべて「真南（South）」向き！北極星（Polaris）は真北にしか見えない！', source: 'Ken' },
      ev_c39_polaris_lie: { id: 'ev_c39_polaris_lie', title: 'Polaris Observation Lie (北極星の嘘)', desc: 'Dr. Alan claimed he was watching Polaris (North Star) out the East Wing’s south-facing window at 22:00!', descJa: 'Dr. Alanは南向きの窓から「北極星を見ていた」とありえない嘘をついた！', source: 'Dr. Alan' }
    },
    rooms: [
      { id: 'miller', name: 'Det. Miller', role: 'Police HQ', avatar: '👮', unlocked: true, startNodeId: 'miller_start' },
      { id: 'yui', name: 'Yui', role: 'Grad Student', avatar: '🔭', unlocked: true, startNodeId: 'yui_start' },
      { id: 'ken', name: 'Ken', role: 'Technician', avatar: '🛠️', unlocked: true, startNodeId: 'ken_start' },
      { id: 'alan', name: 'Dr. Alan', role: 'Associate Prof', avatar: '🌠', unlocked: true, startNodeId: 'alan_start' }
    ],
    nodes: {
      miller_start: {
        messages: [
          { sender: 'partner', time: '22:40', delay: 600, en: 'The head astronomer was murdered inside the Main Dome at 22:00!', ja: '22:00に天文台メインドームで主任天文学者が殺害された！' },
          { sender: 'partner', time: '22:40', delay: 750, en: 'Check everyone’s 22:00 alibi carefully—especially anyone claiming to watch specific stars!', ja: '全員の22:00のアリバイを慎重に確認してくれ——特に「特定の星を見ていた」という証言に注意だ！' }
        ],
        advanceChapter: 1,
        choices: [
          { labelEn: 'I will check the building directions with Ken!', labelJa: 'Kenに建物の窓の方角を確認します！', nextNodeId: 'miller_ok' },
          { labelEn: 'Maybe a meteor hit the astronomer.', labelJa: '隕石が当たったのでは？', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 10 },
          { labelEn: 'Arrest Yui immediately!', labelJa: '今すぐYuiを逮捕しよう！', nextNodeId: 'miller_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      miller_wrong: {
        messages: [{ sender: 'partner', time: '22:41', delay: 650, en: 'No meteors! Talk to Yui, Ken, and Dr. Alan.', ja: '隕石じゃない！Yui、Ken、Dr. Alanと話してくれ。' }],
        choices: [{ labelEn: 'Questioning them now.', labelJa: '聞き込みます。', nextNodeId: 'miller_ok' }]
      },
      miller_ok: { messages: [{ sender: 'partner', time: '22:41', delay: 600, en: 'Remember: Polaris is the NORTH Star!', ja: '覚えておけ：Polaris（北極星）は真北（North）の星だ！' }], choices: [] },
      yui_start: {
        messages: [{ sender: 'partner', time: '22:42', delay: 650, en: 'I was downstairs archiving star charts with two guards at 22:00. Dr. Alan was furious because the professor rejected his paper!', ja: '22:00は下で警備員2人と星図を整理していました。Dr. Alanは論文を却下されて激怒していましたよ！' }],
        choices: [
          { labelEn: 'Did Dr. Alan say where he was at 22:00?', labelJa: 'Dr. Alanは22:00にどこにいたと言っていましたか？', nextNodeId: 'yui_ok' },
          { labelEn: 'Did you rotate the dome?', labelJa: 'ドームを回転させましたか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Where is Polaris?', labelJa: '北極星はどこにありますか？', nextNodeId: 'yui_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      yui_wrong: {
        messages: [{ sender: 'partner', time: '22:43', delay: 650, en: 'North! Ask Dr. Alan where he was!', ja: '北ですよ！Dr. Alanにどこにいたか聞いてみてください！' }],
        choices: [{ labelEn: 'Got it, asking him.', labelJa: '了解、聞いてみます。', nextNodeId: 'yui_ok' }]
      },
      yui_ok: { messages: [{ sender: 'partner', time: '22:43', delay: 650, en: 'He claimed he was in the East Wing!', ja: '彼は東棟（East Wing）にいたと言っていました！' }], advanceChapter: 2, choices: [] },
      ken_start: {
        messages: [{ sender: 'partner', time: '22:44', delay: 650, en: 'I maintain the observatory building and all its windows.', ja: '天文台の建物と窓のメンテナンスを担当しています。' }],
        choices: [
          { labelEn: 'Which direction do the East Wing windows face?', labelJa: '東棟の窓はどちらの方角を向いていますか？', nextNodeId: 'ken_dir' },
          { labelEn: 'Did you break the telescope?', labelJa: '望遠鏡を壊しましたか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'How big is the dome?', labelJa: 'ドームの大きさはどれくらいですか？', nextNodeId: 'ken_wrong', isWrong: true, penaltySec: 8 }
        ]
      },
      ken_wrong: {
        messages: [{ sender: 'partner', time: '22:45', delay: 650, en: 'Ask which direction the East Wing windows face!', ja: '東棟の窓がどの方角を向いているか聞いてください！' }],
        choices: [{ labelEn: 'Which way do the East Wing windows face?', labelJa: '東棟の窓はどちら向きですか？', nextNodeId: 'ken_dir' }]
      },
      ken_dir: {
        messages: [{ sender: 'partner', time: '22:45', delay: 800, en: 'Every single window in the East Wing faces DUE SOUTH! There is a solid brick wall on the north side!', ja: '東棟の窓はすべて「真南（DUE SOUTH）」向きです！北側は分厚いレンガの壁ですよ！' }],
        giveEvidence: 'ev_c39_windows',
        advanceChapter: 3,
        choices: []
      },
      alan_start: {
        messages: [{ sender: 'partner', time: '22:46', delay: 700, en: 'I wasn’t in the Main Dome at 22:00! I was in the East Wing looking out the window at Polaris (the North Star)!', ja: '22:00にメインドームにはいなかった！東棟にいて、窓から「北極星（Polaris）」を眺めていたんだ！' }],
        choices: [
          { labelEn: '[Present Evidence] All East Wing windows face SOUTH! You cannot see Polaris (North Star) through a south-facing window!', labelJa: '【証拠突きつけ】東棟の窓はすべて南向きです！南向きの窓から北極星（North Star）が見えるはずがありません！', requiresEvidence: 'ev_c39_windows', nextNodeId: 'alan_cornered' },
          { labelEn: 'Was Polaris bright tonight?', labelJa: '今夜の北極星は明るかったですか？', nextNodeId: 'alan_wrong', isWrong: true, penaltySec: 8 },
          { labelEn: 'Sounds relaxing! Alibi cleared.', labelJa: '優雅ですね！アリバイ成立です。', nextNodeId: 'alan_wrong', isWrong: true, penaltySec: 12 }
        ]
      },
      alan_wrong: {
        messages: [{ sender: 'partner', time: '22:47', delay: 650, en: 'Crystal clear! Now leave me alone.', ja: 'くっきり見えたよ！もう放っておいてくれ。' }],
        choices: [
          { labelEn: '[Present Evidence] Wait! East Wing windows face SOUTH! You cannot see Polaris from there!', labelJa: '【証拠突きつけ】待て！東棟の窓は南向きだ！そこから北極星は絶対に見えない！', requiresEvidence: 'ev_c39_windows', nextNodeId: 'alan_cornered' }
        ]
      },
      alan_cornered: {
        messages: [{ sender: 'partner', time: '22:48', delay: 850, en: 'S-South?! I forgot Polaris is in the north...!! He was stealing my research data...!', ja: 'み、南向き！？北極星が北にあるのをうっかり…！！あいつが俺の研究データを横取りしようとしたんだ…！' }],
        giveEvidence: 'ev_c39_polaris_lie',
        advanceChapter: 4,
        choices: []
      }
    }
  }
);

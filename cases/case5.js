// =========================================================
// CASE #05: The Missing Diamond Ring (中学英語)
// =========================================================

window.MYSTERY_CASES = window.MYSTERY_CASES || [];

window.MYSTERY_CASES.push({
  id: 'case5',
  code: 'CASE #05',
  levelTag: 'junior',
  title: 'The Missing Diamond Ring',
  difficulty: '🌱 中学英語 (基礎)',
  summary: '屋敷の2階から高価なダイヤの指輪が消え、執事が突き飛ばされた！塗りたての「白いペンキ」と「左右の手」の矛盾を見抜け。',
  totalChapters: 3,

  aiProfile: {
    name: 'AI NOVA (Rookie)',
    targetSeconds: 175,
    transCount: 0,
    timeline: [
      { atSec: 5, chapter: 1, status: 'Checking paint clue...', transUsed: 0 },
      { atSec: 60, chapter: 2, status: 'Asking Amy & Ben...', transUsed: 0 },
      { atSec: 120, chapter: 3, status: 'Checking Tom’s left hand...', transUsed: 0 }
    ]
  },

  hints: [
    'Officer Bob のメモ：「2階の壁は白いペンキ（wet white paint）が塗りたてで、犯人は左手（left hand）で壁に触れている」ことが分かっています。',
    'Amy と Ben のアリバイと怪我の場所（left / right）を確認しましょう。',
    'Ben が「料理人の Tom の左手の包帯に白いペンキがついていた」と教えてくれます！Tom の「2階には行っていない」という嘘を突き止めましょう。'
  ],

  suspects: [
    { id: 'amy', name: 'Amy (Granddaughter)' },
    { id: 'ben', name: 'Ben (Gardener)' },
    { id: 'tom', name: 'Tom (Chef)' }
  ],

  solution: {
    culpritId: 'tom',
    evidenceId: 'ev_white_paint_bandage',
    truthJa: '真犯人は料理人の Tom。2階には行っていないと嘘をついていたが、左手の包帯に2階の塗りたての白いペンキがついていた。',
    detailedSolutionJa:
      '【真犯人】Tom（料理人）\n【決定的証拠】White Paint on Bandage（包帯の白いペンキ）\n\n【事件タイムライン】\n・14:00：2階の廊下の壁が白いペンキで塗り直される（まだ乾いていない）。\n・15:00：何者かが2階から指輪を盗み、止めた執事を突き飛ばして逃走。壁に左手をぶつけて白いペンキがついた。\n\n【容疑者別の検証】\n・Amy（シロ）：14:30〜15:30まで駅前のスーパーにいたレシートがあり、怪我もなし。\n・Ben（シロ）：右手に小さな傷はあるが、ずっと庭で作業しており2階には上がっていない。逆にTomの左手の包帯に白いペンキがついているのを目撃。\n・Tom（クロ）：「一日中1階のキッチンにいて、2階には絶対に行っていない」と主張したが、2階にしかない「白いペンキ」が左手の包帯についていたため嘘がバレました！'
  },

  evidences: {
    ev_paint_wall: {
      id: 'ev_paint_wall',
      title: 'Wet White Paint (塗りたてのペンキ)',
      desc: 'The 2nd-floor hallway wall had wet white paint. The culprit hit it with their left hand while running away!',
      descJa: '2階廊下の壁は白いペンキが塗りたてだった。犯人は逃げる際に左手で壁に触れた！',
      source: 'Officer Bob'
    },
    ev_amy_receipt: {
      id: 'ev_amy_receipt',
      title: 'Supermarket Receipt (買い物レシート)',
      desc: 'Amy was shopping at a supermarket 20 minutes away at 15:00.',
      descJa: 'Amyは15:00に車で20分のスーパーで買い物をしていた。',
      source: 'Amy'
    },
    ev_ben_witness: {
      id: 'ev_ben_witness',
      title: 'Ben’s Observation (Benの目撃)',
      desc: 'Ben has a cut on his RIGHT hand. He noticed white paint on Tom’s LEFT-hand bandage!',
      descJa: 'Benの傷は右手。BenはTomの「左手の包帯」に白いペンキがついているのに気づいた！',
      source: 'Ben'
    },
    ev_white_paint_bandage: {
      id: 'ev_white_paint_bandage',
      title: 'White Paint on Bandage (包帯の白いペンキ)',
      desc: 'Tom claimed he never went to the 2nd floor, yet his left-hand bandage has fresh white paint from the 2nd floor!',
      descJa: 'Tomは「2階に行っていない」と嘘をついたが、左手の包帯に2階の白いペンキがついていた！',
      source: 'Tom'
    }
  },

  rooms: [
    { id: 'bob', name: 'Officer Bob', role: 'Police • Partner', avatar: '👮', unlocked: true, startNodeId: 'bob_start' },
    { id: 'amy', name: 'Amy', role: 'Granddaughter', avatar: '👧', unlocked: true, startNodeId: 'amy_start' },
    { id: 'ben', name: 'Ben', role: 'Gardener', avatar: '🌿', unlocked: true, startNodeId: 'ben_start' },
    { id: 'tom', name: 'Tom', role: 'Chef', avatar: '👨‍🍳', unlocked: true, startNodeId: 'tom_start' }
  ],

  nodes: {
    bob_start: {
      messages: [
        { sender: 'partner', time: '15:25', delay: 600, en: 'A diamond ring was stolen from the 2nd floor at 15:00! The butler saw the thief run away.', ja: '15:00に2階からダイヤの指輪が盗まれた！執事が犯人の逃走を目撃している。' },
        { sender: 'partner', time: '15:25', delay: 800, en: 'Clue: The 2nd-floor wall has wet WHITE paint. The thief touched it with their LEFT hand!', ja: '手がかり：2階の壁は「白いペンキ」が塗りたてで、犯人は「左手」で触れている！' }
      ],
      giveEvidence: 'ev_paint_wall',
      advanceChapter: 1,
      choices: [
        { labelEn: 'Got it! I will check everyone’s hands and alibis.', labelJa: '了解！全員の手とアリバイを調べます。', nextNodeId: 'bob_ok' },
        { labelEn: 'Did the butler steal the ring himself?', labelJa: '執事が自分で指輪を盗んだのでは？', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Let’s repaint the wall blue.', labelJa: '壁を青色に塗り直しましょう。', nextNodeId: 'bob_wrong', isWrong: true, penaltySec: 10 }
      ]
    },
    bob_wrong: {
      messages: [{ sender: 'partner', time: '15:26', delay: 700, en: 'No! Talk to Amy, Ben, and Tom right away!', ja: '違うよ！今すぐAmy、Ben、Tomに話を聞いてくれ！' }],
      choices: [{ labelEn: 'Okay, questioning the three suspects now.', labelJa: '分かりました、3人に聞き込みます。', nextNodeId: 'bob_ok' }]
    },
    bob_ok: {
      messages: [{ sender: 'partner', time: '15:26', delay: 600, en: 'Pay attention to "left hand" vs "right hand"!', ja: '「左手（left hand）」と「右手（right hand）」の違いに注意してね！' }],
      choices: []
    },
    amy_start: {
      messages: [{ sender: 'partner', time: '15:27', delay: 700, en: 'I wasn’t even home at 15:00! Look at my hands—no paint, no bandages!', ja: '15:00には家にいなかったわ！私の手を見て、ペンキも包帯もないでしょ！' }],
      choices: [
        { labelEn: 'Where were you at 15:00? Do you have proof?', labelJa: '15:00はどこにいましたか？証拠は？', nextNodeId: 'amy_alibi' },
        { labelEn: 'You hid the ring in your hair!', labelJa: '髪の中に指輪を隠してるだろ！', nextNodeId: 'amy_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Why did you paint the 2nd-floor wall?', labelJa: 'なぜ2階の壁を塗ったの？', nextNodeId: 'amy_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    amy_wrong: {
      messages: [{ sender: 'partner', time: '15:28', delay: 700, en: 'What?! Don’t joke around. Let me show you my receipt!', ja: 'はあ！？冗談はやめてよ。レシートを見せるわ！' }],
      choices: [{ labelEn: 'Okay, show me your receipt.', labelJa: '分かった、レシートを見せて。', nextNodeId: 'amy_alibi' }]
    },
    amy_alibi: {
      messages: [{ sender: 'partner', time: '15:28', delay: 800, en: 'Here is my supermarket receipt from 15:00! I was 20 minutes away by car.', ja: 'これが15:00のスーパーのレシートよ！車で20分の場所にいたの。' }],
      giveEvidence: 'ev_amy_receipt',
      choices: []
    },
    ben_start: {
      messages: [{ sender: 'partner', time: '15:29', delay: 700, en: 'I was cutting roses in the garden all afternoon. Oh, don’t worry about this bandage on my right hand—I cut it on a rose thorn.', ja: '午後はずっと庭でバラを切っていたよ。あ、右手の包帯はバラのトゲで切っただけだから気にしないで。' }],
      choices: [
        { labelEn: 'Did you see anyone else with a bandage or paint?', labelJa: '他に包帯やペンキがついている人を見ましたか？', nextNodeId: 'ben_saw' },
        { labelEn: 'You touched the wet paint with your right hand!', labelJa: '右手で塗りたてのペンキに触りましたね！', nextNodeId: 'ben_wrong', isWrong: true, penaltySec: 10 },
        { labelEn: 'Did you steal the ring to buy new flowers?', labelJa: '新しい花を買うために指輪を盗んだ？', nextNodeId: 'ben_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    ben_wrong: {
      messages: [{ sender: 'partner', time: '15:30', delay: 700, en: 'Wait, Officer Bob said the thief used their LEFT hand! My cut is on my RIGHT hand!', ja: '待ってよ、犯人が触ったのは「左手」でしょ？僕の傷は「右手」だよ！' }],
      choices: [{ labelEn: 'True! Did you notice anyone else with a left-hand bandage?', labelJa: '確かに！他に左手に包帯をしている人は見ましたか？', nextNodeId: 'ben_saw' }]
    },
    ben_saw: {
      messages: [{ sender: 'partner', time: '15:30', delay: 800, en: 'Yes! Tom has a bandage on his LEFT hand, and I saw white paint on it when he walked past the kitchen!', ja: 'はい！Tomの「左手」に包帯が巻いてあって、さっき白いペンキがついているのを見ましたよ！' }],
      giveEvidence: 'ev_ben_witness',
      advanceChapter: 2,
      choices: []
    },
    tom_start: {
      messages: [{ sender: 'partner', time: '15:31', delay: 700, en: 'I’m busy cooking dinner! I stayed in the kitchen on the 1st floor all day. I never went to the 2nd floor!', ja: '夕食の準備で忙しいんだ！一日中1階のキッチンにいた。2階になんて一度も行ってない！' }],
      choices: [
        { labelEn: '[Present Evidence] Why is there white paint from the 2nd floor on your LEFT-hand bandage?', labelJa: '【証拠突きつけ】なぜあなたの左手の包帯に、2階の白いペンキがついているんですか？', requiresEvidence: 'ev_ben_witness', nextNodeId: 'tom_cornered' },
        { labelEn: 'What are you cooking for dinner?', labelJa: '夕食は何を作っているんですか？', nextNodeId: 'tom_wrong', isWrong: true, penaltySec: 8 },
        { labelEn: 'Your right hand looks very clean!', labelJa: '右手はとても綺麗ですね！', nextNodeId: 'tom_wrong', isWrong: true, penaltySec: 8 }
      ]
    },
    tom_wrong: {
      messages: [{ sender: 'partner', time: '15:32', delay: 700, en: 'Stop wasting my time! If you have no proof, get out of my kitchen!', ja: '時間の無駄だ！証拠がないならキッチンから出て行ってくれ！' }],
      choices: [
        { labelEn: '[Present Evidence] Why is there white paint from the 2nd floor on your LEFT-hand bandage?', labelJa: '【証拠突きつけ】なぜあなたの左手の包帯に、2階の白いペンキがついているんですか？', requiresEvidence: 'ev_ben_witness', nextNodeId: 'tom_cornered' }
      ]
    },
    tom_cornered: {
      messages: [
        { sender: 'partner', time: '15:33', delay: 900, en: 'W-White paint?! Oh no... I thought it was flour!! I needed money to pay my debts...!', ja: 'し、白いペンキ！？しまった…小麦粉だと思ってたのに！！借金を返すために金が必要だったんだ…！' }
      ],
      giveEvidence: 'ev_white_paint_bandage',
      advanceChapter: 3,
      choices: []
    }
  }
});

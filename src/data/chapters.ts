export interface Chapter {
  id: number;
  title: string;
  titleEn?: string;
  path: string;
  description?: string;
  descriptionEn?: string;
}

export const chapters: Chapter[] = [
  {
    id: 1,
    title: '第一章：確率と割合の境界線',
    titleEn: 'Chapter 1: The Borderline of Chance and Share',
    path: '/chapter1',
    description: '漫画家になれる確率と漫画家の割合——この二つの違いを理解する',
    descriptionEn:
      'The probability of becoming a manga artist vs. the proportion of manga artists — understanding the difference',
  },
  {
    id: 2,
    title: '第二章：祈りは確率を変えない',
    titleEn: 'Chapter 2: Prayer Does Not Change Probability',
    path: '/chapter2',
    description: '宝くじシミュレーターで、祈りが確率に影響しないことを証明',
    descriptionEn:
      'A lottery simulator proving that prayer has no effect on probability',
  },
  {
    id: 3,
    title: '第三章：進化のトーナメント',
    titleEn: 'Chapter 3: The Evolution Tournament',
    path: '/chapter3',
    description: 'トーナメント型と自然淘汰の違い。全滅もあり得る自然の厳しさ',
    descriptionEn:
      "Tournament-style selection vs. natural selection — and nature's harshness, where total extinction is possible",
  },
  {
    id: 4,
    title: '第四章：ガチャの天井と煽り文句',
    titleEn: 'Chapter 4: Gacha Ceilings and Hype',
    path: '/chapter4',
    description: '「今なら当たりやすい」の真実。天井の有無で何が変わるか',
    descriptionEn:
      "The truth behind 'higher chances right now' — what a pity ceiling changes, and what it doesn't",
  },
  {
    id: 5,
    title: '第五章：確率の森で迷う',
    titleEn: 'Chapter 5: Lost in the Forest of Probability',
    path: '/chapter5',
    description: '麻雀とじゃんけん。偏りは予測できるのか？流れは存在するのか？',
    descriptionEn:
      'Mahjong and rock-paper-scissors. Can bias be predicted? Do streaks really exist?',
  },
  {
    id: 6,
    title: '特別編：チンチロリン',
    titleEn: 'Special: Chinchirorin',
    path: '/chinchirorin',
    description:
      '3D物理シミュレーションで偏りを検証。カイ二乗検定による統計分析',
    descriptionEn:
      'Testing bias with a 3D physics simulation and chi-square statistical analysis',
  },
  {
    id: 7,
    title: '特別編：クレーンゲームの期待値操作',
    titleEn: "Special: The Claw Machine's Rigged Expected Value",
    path: '/claw-machine',
    description:
      '500円で取れる設定でも1回目では取れない。失敗するたびに握力が上がる仕組みを暴く',
    descriptionEn:
      'Set to be winnable for ¥500, yet never on the first try — exposing how grip strength rises with each failure',
  },
  {
    id: 8,
    title: '特別編：スロットの演出詐欺',
    titleEn: 'Special: Slot Machine Illusions',
    path: '/slot-machine',
    description:
      'リーチ演出で期待が高まる。だが結果はレバーを引いた瞬間に決まっている',
    descriptionEn:
      'Near-miss effects raise your hopes, but the result is decided the moment you pull the lever',
  },
  {
    id: 9,
    title: '特別編：じゃんけんの後出し必勝法',
    titleEn: 'Special: The Unbeatable Late Move in Rock-Paper-Scissors',
    path: '/janken',
    description:
      '人間が認識できない速度での後出し。じゃんけんの確率は本当に1/3なのか？',
    descriptionEn:
      'A late move faster than humans can perceive. Is rock-paper-scissors really a 1-in-3 chance?',
  },
  {
    id: 10,
    title: '特別編：雨の中は走るべきか、歩くべきか',
    titleEn: 'Special: Run or Walk in the Rain?',
    path: '/rain-walk',
    description:
      '受ける雨粒の数で決まる？嘘だ。雨がいつ止むかで決まる。グラフで比較',
    descriptionEn:
      'Decided by the number of raindrops? No — by when the rain stops. Compared with graphs',
  },
  {
    id: 11,
    title: '特別編：生存者バイアスと地球の突然死',
    titleEn: "Special: Survivorship Bias and Earth's Sudden Death",
    path: '/survivor-bias',
    description:
      '太陽の寿命50億年？観測できるのは生き残った恒星だけ。突然死のリスクを暴く',
    descriptionEn:
      'The Sun will live 5 billion more years? We can only observe stars that survived. Exposing the sudden-death risk',
  },
  {
    id: 12,
    title: '特別編：前世と先祖の確率詐欺',
    titleEn: 'Special: Past Lives and Ancestor Probability Scams',
    path: '/ancestor-probability',
    description: '前世が有名人？先祖が桓武天皇？確率で計算すれば詐欺だとわかる',
    descriptionEn:
      'A famous past life? An emperor as an ancestor? Do the math and the scam falls apart',
  },
];

/**
 * サイドバー用に短いタイトルを返す。
 * 旧 React 版 `src/components/Layout.tsx`（移行前 commit e32f0d4）で
 * 使われていた短縮タイトルに合わせている。
 */
const sidebarTitles: Record<string, string> = {
  '/chapter1': '第一章：確率と割合の境界線',
  '/chapter2': '第二章：祈りは確率を変えない',
  '/chapter3': '第三章：進化のトーナメント',
  '/chapter4': '第四章：ガチャの天井と煽り文句',
  '/chapter5': '第五章：確率の森で迷う',
  '/chinchirorin': '特別編：チンチロリン',
  '/claw-machine': '特別編：クレーンゲーム',
  '/slot-machine': '特別編：スロットマシン',
  '/janken': '特別編：じゃんけん',
  '/rain-walk': '特別編：雨の中の歩行',
  '/survivor-bias': '特別編：生存者バイアス',
  '/ancestor-probability': '特別編：先祖の確率',
};

export const sidebarChapters = chapters.map(c => ({
  id: c.id,
  title: sidebarTitles[c.path] ?? c.title,
  path: c.path,
}));

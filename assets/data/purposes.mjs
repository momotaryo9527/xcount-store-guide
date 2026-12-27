// 「目的から探す」の選択肢。groups の順にそのまま画面へ出る。
// id は stores.mjs の purposeFit のキーと対応する。

export const purposeGroups = [
  {
    id: 'body',
    label: 'からだを変えたい',
    labelEn: 'BODY',
    items: [
      { id: 'hard_diet', label: 'ハードダイエット', note: '短期間で集中して落としたい' },
      { id: 'personal_diet', label: '自分に合った専門的なダイエット', note: '体質や生活に合わせて進めたい' },
      { id: 'bodymake', label: 'ボディメイク', note: '体型そのものを整えたい' },
      { id: 'strength', label: '筋力・筋肉量を上げたい', note: '重さを扱えるようになりたい' },
    ],
  },
  {
    id: 'condition',
    label: 'からだを整えたい',
    labelEn: 'CONDITION',
    items: [
      { id: 'posture', label: '姿勢を改善したい' },
      { id: 'alignment', label: '身体の左右差やバランスが気になる' },
      { id: 'body_issues', label: '肩や腰まわりが気になる', note: '重さや動かしにくさを感じるところがある' },
      { id: 'flexibility', label: '柔軟性・可動域を上げたい' },
      { id: 'conditioning', label: 'コンディショニングをしたい' },
      { id: 'movement', label: '身体機能・動作を改善したい' },
      { id: 'beauty_conditioning', label: '姿勢や見た目の印象を整えたい' },
    ],
  },
  {
    id: 'life',
    label: '健康と習慣を整えたい',
    labelEn: 'LIFE',
    items: [
      { id: 'health', label: '健康を維持したい' },
      { id: 'beginner', label: '運動不足を解消したい', note: '運動ははじめて、または久しぶり' },
      { id: 'stamina', label: '体力をつけたい' },
      { id: 'nutrition', label: '食事・栄養を改善したい' },
      { id: 'habit', label: '運動を習慣にしたい' },
      { id: 'lifestyle', label: '生活習慣を整えたい' },
    ],
  },
  {
    id: 'perform',
    label: '専門的に取り組みたい',
    labelEn: 'PERFORM',
    items: [
      { id: 'running', label: 'ランニング能力を上げたい' },
      { id: 'pilates', label: 'ピラティスをしたい' },
      { id: 'yoga', label: 'ヨガをしたい' },
      { id: 'mental', label: 'メンタル面もサポートしてほしい', note: '目標設定や行動の習慣づけを含む' },
      { id: 'sports', label: 'スポーツのパフォーマンスを上げたい' },
    ],
  },
];

export const purposes = purposeGroups.flatMap((g) =>
  g.items.map((it) => ({ ...it, groupId: g.id, groupLabel: g.label })),
);

export const purposeById = Object.fromEntries(purposes.map((p) => [p.id, p]));

// 補助質問。回答は任意。答えなくても推薦は成立する。
export const refiners = [
  {
    id: 'experience',
    question: '運動の経験はどのくらいですか',
    options: [
      { id: 'beginner', label: 'はじめて／久しぶり' },
      { id: 'some', label: '少し経験がある' },
      { id: 'experienced', label: '続けてきた' },
    ],
  },
  {
    id: 'style',
    question: 'どんな進め方がよいですか',
    options: [
      { id: 'simple', label: 'シンプルな運動がいい' },
      { id: 'equipment', label: '器具を使った運動がしたい' },
      { id: 'specialist', label: '専門性の高い指導を受けたい' },
    ],
  },
  {
    id: 'focus',
    question: 'とくに重視したいことはありますか',
    options: [
      { id: 'care', label: '身体のケア' },
      { id: 'daily', label: '日常生活の改善' },
      { id: 'none', label: 'とくになし' },
    ],
  },
];

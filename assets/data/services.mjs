// 「サービスから探す」の選択肢。
// stores.mjs の services（配列）に id が入っている店舗が対応店舗になる。
export const serviceGroups = [
  {
    id: 'training',
    label: 'トレーニング',
    labelEn: 'TRAINING',
    items: [
      { id: 'bench_press', label: 'ベンチプレス' },
      { id: 'weight', label: 'ウェイトトレーニング' },
      { id: 'trx', label: 'TRX' },
      { id: 'rowing', label: 'ローイング' },
      { id: 'bungee', label: 'バンジーフィットネス' },
    ],
  },
  {
    id: 'bodywork',
    label: 'ボディワーク・ケア',
    labelEn: 'BODYWORK',
    items: [
      { id: 'machine_pilates', label: 'マシンピラティス' },
      // 玉川店で提供（RYOさん確認 2026-12-29）。何のレッスンか分かるよう
      // 「グループレッスン」ではなく種目を頭に付けている。
      // 内容の詳細と料金の扱いは未確認（docs/OPEN_QUESTIONS.md J1）
      { id: 'group_lesson', label: 'ピラティスのグループレッスン' },
      { id: 'hammock_yoga', label: 'ハンモックヨガ' },
      { id: 'conditioning', label: 'コンディショニング' },
      { id: 'stretch_care', label: 'ストレッチ・ボディケア' },
      { id: 'beauty_conditioning', label: '美容コンディショニング' },
    ],
  },
  {
    id: 'support',
    label: '指導・サポート',
    labelEn: 'SUPPORT',
    items: [
      { id: 'coaching_exercise', label: '運動指導' },
      { id: 'habit_support', label: '運動習慣化サポート' },
      { id: 'nutrition', label: '食事・栄養指導' },
      // 「メンタル」を外した。心の治療やカウンセリングと読まれる余地があり、
      // ほかの項目が「何をするか」を書いているのとも揃わなかった
      // （RYOさん指示 2026-12-27）。idは参照元が多いので 'mental' のまま。
      { id: 'mental', label: 'コーチング' },
      { id: 'running', label: 'ランニング指導' },
    ],
  },
];

export const services = serviceGroups.flatMap((g) =>
  g.items.map((it) => ({ ...it, groupId: g.id, groupLabel: g.label })),
);

export const serviceById = Object.fromEntries(services.map((s) => [s.id, s]));

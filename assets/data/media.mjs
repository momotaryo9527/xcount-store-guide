// ============================================================
//  仮素材の管理台帳
//  - すべて Unsplash（Unsplash License / 商用利用可・許諾不要）
//  - 2026-12-27に全22枠を実物へ差し替え済み。仮素材は残っていない
//    （kind が 'official' 以外なら自動で「イメージ写真」の印が付く）
//  - 正式素材が届いたら、同じ key のファイルを差し替えるか、
//    ここの kind を 'official' にして file を指定する
//
//  画像サイズ：横1600px（@800 は 800px）／ 4:5・3:2・16:9 はCSS側で切り抜く
//  保存場所  ：src/assets/img/<key>.jpg, <key>@800.jpg
//  取得      ：node tools/fetch-media.mjs
// ============================================================

const U = (key, photoId, slug, alt, credit) => ({
  kind: 'unsplash',
  key,
  photoId,
  alt,
  credit,
  source: `https://unsplash.com/photos/${slug}`,
  license: 'Unsplash License',
  checkedOn: '2026-12-26',
});

export const media = [
  // --- トップページ ---
      { kind: 'official', key: 'top-hero', alt: "施術台で横になった女性の脚を、トレーナーが支えてストレッチしている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'top-intro', alt: "施術台に横になった人の脚を、トレーナーが支えながら動かしている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'top-wide', alt: "トレーニングフロアで、床に座った人と立っている人が笑いながら話している",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },

  // --- 店舗検索 ---
    { kind: 'official', key: 'finder-hero', alt: "ボルダリングウォールの手前に、プライオボックスとフォームローラーが積まれている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },

  // --- 久米田店 ---
    { kind: 'official', key: 'kumeda-hero', alt: "久米田店の店内。観葉植物の奥に受付カウンターがあり、右手にマシンが並ぶ",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'kumeda-01', alt: "久米田店の受付。石積みの壁に「Xcount Fitness」の文字があり、手前に木のカウンターと観葉植物が置かれている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'kumeda-02', alt: "久米田店のトレーニングエリア。ラックとケーブルマシン、バーベルプレートが並んでいる",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'kumeda-03', alt: "久米田店。トレーナーがケーブルマシンの横で話しかけている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },

  // --- 玉川店 ---
    { kind: 'official', key: 'tamagawa-hero', alt: "玉川店のスタジオ。天井の梁から黄色いサスペンショントレーナーが並んで吊り下がり、窓から日が差している",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'tamagawa-01', alt: "玉川店のピラティススタジオ。深緑の壁の前に木製のリフォーマーが置かれ、右手にダンベルが並ぶ",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'tamagawa-02', alt: "玉川店の受付。丸いテーブルと椅子が2脚、奥のカウンターに小物と植物が置かれている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'tamagawa-03', alt: "玉川店のスタジオ。天井から赤いハーネスが3つ吊り下がり、鏡に部屋全体が映っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },

  // --- 伏見店 ---
    { kind: 'official', key: 'fushimi-hero', alt: "伏見店の店内。三角に切り出した壁の奥に入口があり、右手にボルダリングウォールとフォームローラーが並ぶ",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'fushimi-01', alt: "伏見店の入口にある「Xcount Fitness」のサイン。石積みの壁に立体の文字が取り付けられている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'fushimi-02', alt: "伏見店の器具。ボルダリングウォールの手前にスラムボールとフォームローラーが並び、壁にはバンドが掛けられている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'fushimi-03', alt: "伏見店の壁。メッシュのラックにピラティスリングとトレーニングバンドが掛けられている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },

  // --- 沼津店 ＆ 8CAFE ---
    { kind: 'official', key: 'numazu-hero', alt: "沼津店のスタジオ。手前にダンベルラック、中央に木製のラダーバレル。奥の大きな窓から夕方の光が入っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'numazu-01', alt: "沼津店のスタジオ全景。窓に沿って広がる床にヨガマットが敷かれ、奥にケーブルマシンとスラムボールが置かれている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'numazu-02', alt: "8CAFEの一皿。雑穀ごはんとサラダ、主菜、副菜、ドレッシングが盛り合わせてある",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'numazu-03', alt: "沼津店が入る建物の外観。夕暮れの空を背に、ガラス張りの角にXcountのロゴが光っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'numazu-04', alt: "沼津店のスタジオ。手前に10kgのスラムボールが置かれ、奥の窓際にダンベルラックとラダーバレルが並ぶ",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
  { kind: 'official', key: 'tamagawa-trainer', alt: "玉川店のトレーナー、大谷誠夫。木立に囲まれた石畳の参道に立っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
  { kind: 'official', key: 'numazu-trainer', alt: "沼津店のトレーナー、赤石稜。トレーニングマシンの前で腕を組んでいる",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
  { kind: 'official', key: 'fushimi-trainer', alt: "伏見店のトレーナー、清水大智。Xcountのネオンサインが光るジムで、ラックの前に腕を組んで立っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
  { kind: 'official', key: 'kumeda-trainer', alt: "久米田店の代表トレーナー、山田健太。木立に囲まれた石畳の参道に立っている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
];

export const mediaByKey = Object.fromEntries(media.map((m) => [m.key, m]));

/** 画像の参照に必要な情報を返す。見つからないときは null（レイアウトは崩さない） */
export function img(key) {
  return mediaByKey[key] ?? null;
}

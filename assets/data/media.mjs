// ============================================================
//  仮素材の管理台帳
//  - すべて Unsplash（Unsplash License / 商用利用可・許諾不要）
//  - 実際の店舗・トレーナーの写真ではない。サイト上では「イメージ写真」と明記する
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
  U('top-hero', 'photo-1797398202301-fb751c230512', 'ts-CfKtGKHA',
    '木を基調としたトレーニング空間。大きな窓の向こうに緑が広がっている', 'Unsplash'),
  U('top-intro', 'photo-1747238415033-b74eec07eb59', 'cZ0WYsBFHhs',
    'リフォーマーでピラティスのエクササイズをする女性', 'Unsplash'),
  U('top-wide', 'photo-1764726331208-71cb385ab08c', 'XriehBZJ7Zk',
    'れんがの壁の空間に、窓からの日差しが木の床へ差し込んでいる', 'Unsplash'),

  // --- 店舗検索 ---
  U('finder-hero', 'photo-1787539386490-85a97302af03', 'Q9ttGXgFYFk',
    '大きな窓のある静かな部屋。明るい木の床に日差しが長い影を落としている', 'Unsplash'),

  // --- 久米田店 ---
    { kind: 'official', key: 'kumeda-hero', alt: "久米田店の店内。観葉植物の奥に受付カウンターがあり、右手にマシンが並ぶ",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'kumeda-01', alt: "久米田店の受付。石積みの壁に「Xcount Fitness」の文字があり、手前に木のカウンターと観葉植物が置かれている",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
    { kind: 'official', key: 'kumeda-02', alt: "久米田店のトレーニングエリア。ラックとケーブルマシン、バーベルプレートが並んでいる",
    source: '店舗提供', license: '許諾済み', checkedOn: '2026-12-27' },
  U('kumeda-03', 'photo-1784461617521-cb0bb15b9959', 'CFm9eG3stZY',
    '自然光が差し込む、曲線的な木製の壁と木の梁の空間', 'Unsplash'),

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
  U('numazu-02', 'photo-1762631383378-115f2d4cbe07', '6XDDOrCMs64',
    '穀物と野菜、たんぱく質を一皿に盛り合わせたボウル', 'Unsplash'),
  U('numazu-03', 'photo-1581889470536-467bdbe30cd0', '7DCZgKyp8vw',
    '朝の道を走る人の後ろ姿', 'Unsplash'),
  U('numazu-04', 'photo-1797675741199-bafe2e7fff90', '9OFh8c4oOq8',
    '日差しの入る木の床に置かれたヨガマットとクッション', 'Unsplash'),
];

export const mediaByKey = Object.fromEntries(media.map((m) => [m.key, m]));

/** 画像の参照に必要な情報を返す。見つからないときは null（レイアウトは崩さない） */
export function img(key) {
  return mediaByKey[key] ?? null;
}

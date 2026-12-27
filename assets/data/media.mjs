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
  U('kumeda-hero', 'photo-1786204413545-cc7f6d87a112', 't65cRTlG9kk',
    '木の床とベンチ、大きな窓から緑が見えるトレーニングスペース', 'Unsplash'),
  U('kumeda-01', 'photo-1793393444608-3886cf95b354', 'drmdDkStg5Q',
    'ベンチプレスでバーベルを持ち上げる人と、補助につくトレーナー', 'Unsplash'),
  U('kumeda-02', 'photo-1793393448086-002623ad08be', 'nitbVhKEQqU',
    'バーベルを使ってベンチプレスを行う様子', 'Unsplash'),
  U('kumeda-03', 'photo-1784461617521-cb0bb15b9959', 'CFm9eG3stZY',
    '自然光が差し込む、曲線的な木製の壁と木の梁の空間', 'Unsplash'),

  // --- 玉川店 ---
  U('tamagawa-hero', 'photo-1747239685045-fcbcf98985db', '5JQxj-zc5ng',
    '明るいスタジオで、マシンを使ってピラティスを行う様子', 'Unsplash'),
  U('tamagawa-01', 'photo-1747239202356-764770773c9a', 'lKe5jm-Sypw',
    'リフォーマーマシンでピラティスを行う女性', 'Unsplash'),
  U('tamagawa-02', 'photo-1724164013554-52eaf0953268', '83pe6Mj4Sj0',
    '天井から下がる布を使って、複数人でエアリアル系のヨガを行うスタジオ', 'Unsplash'),
  U('tamagawa-03', 'photo-1771270786606-f5a0e57db762', 'm56-PAdMhM0',
    '木の壁に整然と並べられたトレーニング器具', 'Unsplash'),

  // --- 伏見店 ---
  U('fushimi-hero', 'photo-1797398202565-8787d74d3802', 'siwwTtTvf-Q',
    '木の梁と大きな窓のあるトレーニング空間に並ぶマシン', 'Unsplash'),
  U('fushimi-01', 'photo-1611758493104-32e4ae0cba43', '29XohzkscAM',
    'サスペンショントレーニング用のストラップ', 'Unsplash'),
  U('fushimi-02', 'photo-1780398585038-d77d3817c3c6', 'ggIv3nJXx78',
    'ローイングマシンでトレーニングを行う様子', 'Unsplash'),
  U('fushimi-03', 'photo-1761971975962-9cc397e2ba2a', 'oaJaBFVMUQ4',
    '大きな窓から自然光が入るスタジオに、マットが並んでいる様子', 'Unsplash'),

  // --- 沼津店 ＆ 8CAFE ---
  U('numazu-hero', 'photo-1728761390316-935ffeb3fbcc', 'j6ERcKXdlXw',
    '大きな窓から光が入る、木を基調としたカフェの客席', 'Unsplash'),
  U('numazu-01', 'photo-1540206276207-3af25c08abc4', 'oQfSHQ2Uaic',
    'マットに横になった人の脚を支え、ストレッチを補助している様子', 'Unsplash'),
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

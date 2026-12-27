// サイト全体の設定。ここを書き換えれば全ページに反映される。
export const site = {
  name: 'Xcount Fitness 店舗ガイド',
  nameEn: 'XCOUNT FITNESS',
  shortName: 'Xcount Fitness',
  company: '株式会社8count',
  tagline: 'あなたに合う場所。あなたに合う人。',
  description:
    '静岡県東部の4店舗から、あなたの目的・からだの気になるところ・通いやすさに合うXcount Fitnessの店舗とトレーナーを探せる店舗ガイドです。',

  // 公開URL。デプロイ先が決まったら書き換える（canonical / OGP / sitemap に使われる）
  baseUrl: 'https://momotaryo9527.github.io/xcount-store-guide',

  // false のあいだは全ページ noindex ＋ robots.txt で全面 Disallow（仮素材・未確認情報の保護）
  indexable: false,

  official: {
    site: 'https://xcountfit.com/',
    instagram: 'https://www.instagram.com/xcount.personal/',
    // 既存サイトの Contact リンク。LINE公式かは未確認（docs/OPEN_QUESTIONS.md F1）
    links: 'https://linkbio.co/60412054IqDcz',
  },

  // 体験予約の接続先。null のあいだはボタンが「準備中」モーダルを開く。
  // URL を入れた時点で、その店舗のボタンが実際のリンクに変わる。
  booking: {
    // 全店共通のフォールバック（店舗別URLが無い店舗はこちらを使う）
    fallbackUrl: null,
    // 店舗IDごとの予約URL
    urls: {
      kumeda: null,
      tamagawa: null,
      fushimi: null,
      numazu: null,
    },
    // 予約URLに店舗を伝えるクエリ名。例: 'store' → ?store=kumeda
    // 予約システム側の仕様が分かったら設定する（docs/OPEN_QUESTIONS.md F3）
    storeParam: null,
    // 未接続時にモーダルで案内する連絡先
    fallbackNote:
      'ただいま公式LINEの予約システムを準備しています。お急ぎの場合は、お電話またはInstagramのDMからご連絡ください。',
  },

  // アクセス解析。Cloudflare Web Analytics（Cookieなし・無料）を想定。
  // token を入れると計測スクリプトが挿入される。null のあいだは何も読み込まない。
  analytics: {
    cloudflareToken: null,
  },

  // 地図。国土地理院タイル（無料・出典表示が必要）
  map: {
    tileUrl: 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
    attribution:
      '<a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院</a>',
    maxZoom: 18,
  },

  // 住所検索。国土地理院 住所検索API（キー不要・無料）
  geocoder: {
    endpoint: 'https://msearch.gsi.go.jp/address-search/AddressSearch',
    credit: '国土地理院 地名検索API',
  },
};

// 移動時間の推定に使う平均速度（km/h）。直線距離ではなく「直線距離 × 迂回係数」に適用する。
// 実測値ではなく推定値であることを必ず画面に明記すること。
export const travel = {
  detourFactor: 1.35, // 直線距離から実際の道のりを見込むための係数
  modes: {
    car: { id: 'car', label: '自動車', kmh: 26, note: '市街地の一般道を想定' },
    bicycle: { id: 'bicycle', label: '自転車', kmh: 14, note: '平坦な道を想定' },
    walk: { id: 'walk', label: '徒歩', kmh: 4.5, note: '信号待ちを含まない' },
    transit: {
      id: 'transit',
      label: '公共交通機関',
      kmh: null,
      note: '乗り継ぎは経路検索サービスでご確認ください',
    },
  },
};

/**
 * トップの見出しの出し方。
 *  'chars'      … 一文字ずつ、ふわっと浮かび上がる（おすすめ）
 *  'typewriter' … 一文字ずつ、カーソル付きで打たれる
 *  'none'       … 一行まるごとフェード（以前の形）
 */
export const heroReveal = 'chars';

export const legal = {
  updated: '2026-12-26',
  // 仮素材・未確認情報があることを明示するバナー。正式公開時に false にする。
  previewBanner: true,
  previewNote:
    'これは制作中のプレビューです。写真はすべてイメージ写真で、実際の店舗・トレーナーではありません。料金・営業時間などは確認中の情報を含みます。',
};

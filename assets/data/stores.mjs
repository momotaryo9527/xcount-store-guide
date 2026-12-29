// ============================================================
//  店舗マスター（このファイルが唯一の正）
//  各ページはここから生成される。店舗を増やすときは配列に足すだけ。
//
//  verified: true  = 出典のある確認済み情報（docs/RESEARCH.md 参照）
//  verified: false = 未確認。サイト上では「確認中」として表示され、
//                    確定情報としては出さない。
// ============================================================

/** 目的との適合度
 *  'primary'  … 依頼書で優先推薦店舗として指定された（確定）
 *  'derived'  … 店舗の設備・サービスからの妥当な推定（確定ではない）
 *  'support'  … 対応はできるが、ほかに専門店舗がある
 *  未記載      … 未確認。推薦の加点はしない（対応不可という意味ではない）
 */

import { greetings } from './greetings.mjs';

export const stores = [
  // ----------------------------------------------------------
  {
    id: 'kumeda',
    proseName: '久米田店', // 文章中で使う短い呼び方
    order: 1,
    name: 'Xcount Fitness 久米田店',
    shortName: '久米田店',
    nameEn: 'KUMEDA',
    conceptEn: 'SPECIALIZED PERSONAL TRAINING',
    positioning: '専門性・本格的な身体づくり',
    // 店舗の主目的（山田さん指示 2026-12-29）
    mainPurpose: 'ダイエット',
    catchphrase: '重さと向き合う時間が、\n身体をいちばん速く変える。',
    // 見出しのなかで際立たせる語（帯が付く）
    catchphraseEm: 'いちばん速く',
    concept:
      '扱える重さが増えると、身体つきも、立ち姿も変わっていきます。久米田店は、ベンチプレスをはじめとしたウェイトトレーニングの設備を備え、専門性の高い指導で本格的な身体づくりに取り組む店舗です。目的と現在地をはっきりさせ、やるべきことを絞って積み上げていきます。',
    forWhom: [
      '本格的に身体を変えたい方',
      '専門的な指導を求める方',
      '筋力・筋肉量の向上を目指す方',
      '明確な身体の課題を持っている方',
    ],
    strengths: [
      { title: '高度な専門指導', body: '目的から逆算して種目・重量・頻度を組み立てます。' },
      { title: 'ベンチプレス系設備', body: '高重量を安全に扱える環境を整えています。' },
      { title: 'ウェイトトレーニング', body: 'フリーウェイトを軸に、筋力と筋肉量を上げていきます。' },
      { title: '気になる部位に配慮した種目選び', body: '動かしにくさや、負担のかかりやすい部分をふまえて種目を選びます。' },
    ],
    equipment: {
      verified: false,
      items: ['ベンチプレス台', 'フリーウェイト', 'ウェイトマシン'],
      note: '詳細な設備リストは確認中です。',
    },
    differentiator:
      '4店舗のなかで、高重量のウェイトトレーニングにもっとも踏み込める店舗です。器具の種類の多さではなく、ひとつの種目を深く詰めることを得意としています。',
    services: ['bench_press', 'weight', 'coaching_exercise', 'conditioning'],
    purposeFit: {
      hard_diet: 'primary',
      strength: 'primary',
      body_issues: 'primary',
      bodymake: 'derived',
      sports: 'derived',
      conditioning: 'support',
      stamina: 'support',
    },
    refinerFit: { experience: ['experienced', 'some'], style: ['specialist', 'equipment'], focus: [] },
    trainer: {
      name: '山田',
      fullName: { value: '山田 健太', verified: true, source: 'https://xcountfit.com/trainer/staff1/' },
      nameEn: 'KENTA YAMADA',
      role: '代表トレーナー',
      photo: 'kumeda-trainer',
      video: null,
      profile: {
        // 以下はすべて未提供。値を入れるとページに表示される。
        career: ['日本体育大学 体育学部 体育学科 卒業', 'ダイエットスタジオ 店長を経て独立'],
        licenses: ['NSCA-CPT（全米認定パーソナルトレーナー）'],
        specialties: ['ウェイトトレーニング', '筋力・筋肉量向上', '専門的トレーニング'],
        greeting: greetings.yamada,
        why: '',
        philosophy: '',
        message: '',
      },
      profileSource: 'https://xcountfit.com/trainer/staff1/',
      // 久米田店の担当代表トレーナーは山田。ただし新規のご予約は受け付けていないため、
      // 初回体験とセッションは在籍するほかのトレーナーが担当する（2026-12-26 RYOさん確認）。
      acceptingNew: false,
      acceptingNote: '久米田店の担当代表トレーナーは山田です。ただいま山田は新規のご予約を受け付けていないため、初回体験は在籍するほかのトレーナーが担当します。',
      note: '',
    },
    access: {
      postalCode: { value: '411-0911', verified: true },
      address: { value: '静岡県駿東郡清水町久米田59-1 ヨーロピアンいづみ 101号室', verified: true },
      // 国土地理院 地名検索APIで住所から取得した参考座標（2026-12-26）。番地単位の概算。
      coords: { lat: 35.09853, lng: 138.91069, precision: 'approx' },
      // 2026-12-29に 080-6762-7829 へ変更（山田さん指示）。
      // 以前は 070-8514-8008。公式サイトに載っているのは080の番号だけで、
      // 070の番号はサイトのどこにも無い。
      tel: { value: '080-6762-7829', verified: true },
      hours: { value: '7:00 – 23:00', verified: true, note: '時間外もご相談に応じます。' },
      closed: { value: '年中無休', verified: true, note: '年末年始は営業時間が変わる場合があります。' },
      parking: { value: '店舗前に2台', verified: true, note: '' },
      transit: { value: '', verified: false },
    },
    photos: { hero: 'kumeda-hero', gallery: ['kumeda-01', 'kumeda-02', 'kumeda-03'] },
    testimonials: [],
    bookingUrlKey: 'kumeda',
  },

  // ----------------------------------------------------------
  {
    id: 'tamagawa',
    proseName: '玉川店', // 文章中で使う短い呼び方
    order: 2,
    name: 'Xcount Fitness 玉川店',
    shortName: '玉川店',
    nameEn: 'TAMAGAWA',
    conceptEn: 'MOVEMENT & VARIETY',
    positioning: '多様性・運動の楽しさ',
    // 店舗の主目的（山田さん指示 2026-12-29）。
    // グループレッスンの提供はRYOさんに確認済み（2026-12-29）
    mainPurpose: 'ピラティス・グループレッスン',
    catchphrase: '選べる運動が多いほど、\n続く理由も増えていく。',
    // 見出しのなかで際立たせる語（帯が付く）
    catchphraseEm: '続く理由',
    concept:
      'ハンモックヨガ、マシンピラティス、バンジーフィットネス、TRX。玉川店には、身体の動かし方そのものが違う運動が揃っています。きょうの体調や気分に合わせて選べるから、飽きずに続けられる。整えることと鍛えることを、同じ場所で行き来できる店舗です。',
    forWhom: [
      'さまざまな器具を使いたい方',
      '運動そのものを楽しみたい方',
      'ピラティスやヨガに興味がある方',
      '多彩な運動を通じて身体を整えたい方',
    ],
    strengths: [
      { title: 'マシンピラティス', body: '専用マシンで、体幹と姿勢を内側から整えます。' },
      { title: 'ハンモックヨガ', body: '布に身体をあずけ、重力から逃がした状態で伸ばします。' },
      { title: 'バンジーフィットネス', body: '関節への負担を抑えながら、楽しく動ける運動です。' },
      { title: '多種多様なトレーニング器具', body: 'TRXをはじめ、組み合わせの幅が広いのが特長です。' },
    ],
    equipment: {
      verified: false,
      items: ['ピラティスマシン', 'ヨガハンモック', 'バンジー設備', 'TRX', '各種トレーニング器具'],
      note: '台数・型番は確認中です。',
    },
    differentiator:
      'マシンピラティス・ハンモックヨガ・バンジーフィットネスは4店舗のなかで玉川店のみ。運動の種類の多さが、そのまま続けやすさになっている店舗です。',
    services: [
      'machine_pilates',
      'group_lesson',
      'hammock_yoga',
      'bungee',
      'trx',
      'weight',
      'conditioning',
      'nutrition',
      'coaching_exercise',
    ],
    purposeFit: {
      hard_diet: 'primary',
      strength: 'primary',
      posture: 'primary',
      alignment: 'primary',
      conditioning: 'primary',
      stamina: 'primary',
      nutrition: 'primary',
      pilates: 'primary',
      yoga: 'primary',
      bodymake: 'derived',
      flexibility: 'derived',
      health: 'support',
      beginner: 'support',
    },
    refinerFit: { experience: ['some', 'beginner'], style: ['equipment'], focus: ['care'] },
    trainer: {
      name: '大谷',
      fullName: { value: '大谷 誠夫', verified: true, source: 'https://xcountfit.com/trainer/staff3/' },
      nameEn: 'MASAO OHTANI',
      role: 'メイントレーナー',
      photo: 'tamagawa-trainer',
      video: null,
      profile: {
        career: ['日本体育大学 体育学部 体育学科 卒業', 'T-balance 秋葉原店 店長', '2023年12月 清水町へ'],
        licenses: ['スポーツフードスペシャリスト'],
        specialties: ['マシンピラティス', 'ハンモックヨガ', '姿勢改善', '食事・栄養指導'],
        greeting: greetings.otani,
        why: '',
        philosophy: '',
        message: '',
      },
      profileSource: 'https://xcountfit.com/trainer/staff3/',
      // 在籍店舗（山田さん指示 2026-12-29）。公式サイトの記載と実態が違っていた
      note: '久米田店・伏見店・玉川店に在籍しています。',
    },
    access: {
      postalCode: { value: '411-0902', verified: true },
      address: { value: '静岡県駿東郡清水町玉川113-7', verified: true },
      coords: { lat: 35.108089, lng: 138.902756, precision: 'approx' },
      tel: { value: '080-6762-7829', verified: true },
      hours: { value: '7:00 – 23:00', verified: true, note: '時間外もご相談に応じます。' },
      closed: { value: '年中無休', verified: true, note: '年末年始は営業時間が変わる場合があります。' },
      parking: { value: '店舗前に5台', verified: true, note: '' },
      transit: { value: '', verified: false },
    },
    photos: { hero: 'tamagawa-hero', gallery: ['tamagawa-01', 'tamagawa-02', 'tamagawa-03'] },
    testimonials: [],
    bookingUrlKey: 'tamagawa',
  },

  // ----------------------------------------------------------
  {
    id: 'fushimi',
    proseName: '伏見店', // 文章中で使う短い呼び方
    order: 3,
    name: 'Xcount Fitness 伏見店',
    shortName: '伏見店',
    nameEn: 'FUSHIMI',
    conceptEn: 'FUNCTIONAL TRAINING & CONDITIONING',
    positioning: '身体を整える・鍛える',
    // 店舗の主目的（山田さん指示 2026-12-29）
    mainPurpose: '姿勢改善',
    catchphrase: '整えてから鍛える。\n順番を間違えないために。',
    // 見出しのなかで際立たせる語（帯が付く）
    catchphraseEm: '整えてから',
    concept:
      '痛みや動きにくさを抱えたまま負荷をかけても、思うようには変わりません。伏見店は、TRXやローイングを使った機能的なトレーニングと、コンディショニングを組み合わせる店舗です。姿勢を整え、動ける身体をつくってから、鍛える段階へ進みます。',
    forWhom: [
      '器具を活用した運動を希望する方',
      '身体を整えながら鍛えたい方',
      '筋力・体力・姿勢の改善を目指す方',
      '健康を長く維持したい方',
    ],
    strengths: [
      { title: 'TRX', body: '自分の体重を使って、体幹から全身を連動させて鍛えます。' },
      { title: 'ローイング', body: '関節への負担を抑えながら、全身と心肺を同時に使えます。' },
      { title: 'コンディショニング', body: '動きの質を整えてからトレーニングへ進みます。' },
      { title: '多種多様なトレーニング器具', body: '目的に合わせて器具を使い分けられます。' },
    ],
    equipment: {
      verified: false,
      items: ['TRX', 'ローイングマシン', '各種トレーニング器具'],
      note: '詳細な設備リストは確認中です。',
    },
    differentiator:
      '整えることと鍛えることのバランスを重視する店舗です。器具を使いながら、動作の質を落とさずに負荷を上げていきます。',
    services: ['trx', 'rowing', 'weight', 'conditioning', 'coaching_exercise'],
    purposeFit: {
      hard_diet: 'primary',
      strength: 'primary',
      posture: 'primary',
      conditioning: 'primary',
      health: 'primary',
      stamina: 'primary',
      bodymake: 'derived',
      flexibility: 'derived',
      movement: 'support',
      body_issues: 'support',
    },
    refinerFit: { experience: ['some', 'experienced'], style: ['equipment'], focus: ['care'] },
    trainer: {
      name: '清水',
      fullName: { value: '清水 大智', verified: true, source: 'https://xcountfit.com/trainer/staff4/' },
      nameEn: 'DAICHI SHIMIZU',
      role: 'メイントレーナー',
      photo: 'fushimi-trainer',
      video: null,
      profile: {
        career: ['青山学院大学 国際政治経済学部 卒業', '都内の施術系店舗を経てトレーナーへ'],
        licenses: [], // 既存公式サイトに資格の記載なし
        specialties: ['機能的トレーニング', 'コンディショニング', '姿勢改善'],
        greeting: greetings.shimizu,
        why: '',
        philosophy: '',
        message: '',
      },
      profileSource: 'https://xcountfit.com/trainer/staff4/',
      // 在籍店舗（山田さん指示 2026-12-29）。公式サイトの記載と実態が違っていた
      note: '久米田店・伏見店・玉川店に在籍しています。',
    },
    access: {
      postalCode: { value: '411-0907', verified: true },
      address: { value: '静岡県駿東郡清水町伏見803-4 テナント3共', verified: true },
      coords: { lat: 35.115433, lng: 138.902054, precision: 'approx' },
      tel: { value: '080-6762-7829', verified: true },
      hours: { value: '7:00 – 23:00', verified: true, note: '時間外もご相談に応じます。' },
      closed: { value: '年中無休', verified: true, note: '年末年始は営業時間が変わる場合があります。' },
      parking: { value: '店舗前に2台', verified: true, note: '' },
      transit: { value: '', verified: false },
    },
    photos: { hero: 'fushimi-hero', gallery: ['fushimi-01', 'fushimi-02', 'fushimi-03'] },
    testimonials: [],
    bookingUrlKey: 'fushimi',
  },

  // ----------------------------------------------------------
  {
    id: 'numazu',
    proseName: '沼津店', // 文章中で使う短い呼び方
    order: 4,
    name: 'Xcount Fitness 沼津店 ＆ 8CAFE',
    shortName: '沼津店 ＆ 8CAFE',
    nameEn: 'NUMAZU',
    conceptEn: 'HOLISTIC HEALTH & LIFESTYLE',
    positioning: '運動・食事・心・生活習慣',
    // 店舗の主目的（山田さん指示 2026-12-29）
    mainPurpose: '初心者向け',
    catchphrase: 'ジムの中だけで\n終わらない健康を。',
    // 見出しのなかで際立たせる語（帯が付く）
    catchphraseEm: '終わらない',
    concept:
      '週に一度の運動より、毎日の暮らしのほうが身体をつくります。沼津店は、大きな器具に頼らず、家でも続けられる運動からはじめる店舗です。身体のケア、食事、心の整え方までを一緒に見ていきます。併設の8CAFEがあるから、栄養の話をその場の一食につなげられます。',
    forWhom: [
      '運動がはじめての方、久しぶりの方',
      '身体の気になるところがある方',
      '食事や栄養を改善したい方',
      '運動を習慣にしたい方',
      '気持ちの面も含めて生活を整えたい方',
    ],
    strengths: [
      { title: '運動初心者への指導', body: 'できることから始めて、無理なく積み上げていきます。' },
      { title: '身体のケア', body: 'ストレッチとコンディショニングで、動かす前と後の身体を整えます。' },
      { title: '食事・栄養指導と8CAFE', body: '学んだ食事を、その場で一食として体験できます。' },
      { title: 'コーチング', body: '目標設定と行動の習慣づけを、対話を通じて進めます。' },
      { title: 'ランニング指導', body: '走り方と距離の伸ばし方を、個別に組み立てます。' },
    ],
    equipment: {
      verified: false,
      items: [],
      note: '沼津店は大掛かりなトレーニング器具に依存しない設計です。設備の詳細は確認中です。',
    },
    differentiator:
      '4店舗のなかで、運動の外側まで一緒に見る店舗です。器具を使い込むのではなく、日常生活のなかで続く形に落とし込むことを重視しています。カフェが併設されているのは沼津店だけです。',
    services: [
      'coaching_exercise',
      'habit_support',
      'conditioning',
      'stretch_care',
      'beauty_conditioning',
      'nutrition',
      'mental',
      'running',
    ],
    purposeFit: {
      personal_diet: 'primary',
      posture: 'primary',
      body_issues: 'primary',
      conditioning: 'primary',
      movement: 'primary',
      health: 'primary',
      stamina: 'primary',
      nutrition: 'primary',
      beginner: 'primary',
      habit: 'primary',
      running: 'primary',
      beauty_conditioning: 'primary',
      mental: 'primary',
      lifestyle: 'primary',
      flexibility: 'derived',
      sports: 'derived',
      bodymake: 'support',
      alignment: 'support',
    },
    refinerFit: { experience: ['beginner'], style: ['simple'], focus: ['care', 'daily'] },
    cafe: {
      name: '8CAFE',
      photo: 'numazu-02',
      lead: '併設のウェルネスカフェ',
      body: '主食・主菜・副菜・ドレッシングを自分で組み合わせる「選べる糀デリボウル」を提供しています。我慢する食事ではなく、しっかり食べながら続けられる一食を。',
      tagline: '運動と食を、ひとつの習慣に。',
      // 構成は Uber Eats の商品説明より（2026-12-26 確認）
      bowl: {
        verified: true,
        base: ['もち麦入り22種雑穀ごはん', 'サラダ', 'ハーフ＆ハーフ'],
        main: [
          '塩糀豆腐の鶏つくねハンバーグ',
          '醤油糀のやわらかハニーチキン',
          '甘糀仕立ての豚ひき肉ガパオ',
          '白身魚のトマト糀アクアパッツァ風',
        ],
        always: '副菜2品・自家製糀ドレッシング1種',
      },
      menu: { value: '選べる糀デリボウル 1,200円（穀物大盛り +100円）', verified: true },
      // ジム会員の特典。割引ではなくトッピング（RYOさん確認 2026-12-27）
      memberPerk: { value: 'Xcount Fitness会員は、トッピング1品無料', verified: true },
      hours: { value: '10:00 – 18:00', verified: true },
      // 2026-12-29に 080-6762-7829 へ変更（山田さん指示）。以前は 090-6875-0453。
      tel: { value: '080-6762-7829', verified: true },
      instagram: 'https://www.instagram.com/8cafe_numazu/',
      concept: '今日の自分に、ちょうどいい一杯を。',
      note: 'ジムは同じ建物の3階、8CAFEは1階です。ラストオーダーの時間は確認中です。',
    },
    trainer: {
      name: '赤石',
      fullName: { value: '赤石 稜', verified: true, source: 'ご本人確認 2026-12-27' },
      nameEn: 'RYO AKAISHI',
      role: 'メイントレーナー ＆ シェフ',
      photo: 'numazu-trainer',
      video: null,
      profile: {
        career: [
          // 山田さんと同期。学歴はここで裏が取れた（ご本人確認 2026-12-27）
          '日本体育大学 体育学部 体育学科 卒業（代表トレーナー・山田と同期）',
          'イタリアンシェフ',
          '競技歴：野球9年／ブレイクダンス6年',
          'アクロバット・パルクール・トリッキング・ムーブメントの指導',
          '狩猟免許を取得',
        ],
        licenses: [],
        specialties: ['食事・栄養指導', 'コーチング', '習慣化'],
        why: '代表トレーナーの山田とは、日本体育大学の同期です。卒業後、山田はフィットネス、私は東京で飲食の道に進みました。\n運動だけでなく、安心して食べられるものを自分たちで出したい。そう声をかけてもらい、この事業に加わりました。\n東京で培った料理の知識と、競技と指導で積んだ経験。その両方を活かせるトレーナーでありたいと思っています。',
        philosophy: 'まず見るのは、その人がストレスとどう向き合っているかです。ストレスに強い人もいれば、弱い人もいる。どれくらいの負荷がその人にとっての幸せなのかは、人によって違います。\nその人にとっての幸せとは何かを細かく分けて考え、その人に合った習慣を追求していきます。結果だけを追い求めるのではなく、過程にこだわります。\nどう続けて、どんな未来を歩んでいくか。それを想像し、一緒に組み立てていく。運動も食事も仕事も、日常のあらゆる面からその人を支えることを、いちばんに置いています。',
        message: 'みなさん、それぞれの目的や悩み、不安を抱えて、ここに興味を持ってくださっているのだと思います。\nその悩みも、不安も、期待も、やってみたいことも、まずは一緒に言葉にするところから始めます。そのうえで、本当に自分に必要なものをひとつずつ一緒に探し、その人に合ったペースで進めていきます。\n思っていることは、遠慮なくさらけ出してください。ひとりではありません。生涯のパートナーとして、安心して頼っていただけたらと思っています。',
      },
      // 在籍店舗（山田さん指示 2026-12-29）。指示にあった「米山」は
      // 沼津店のこと（住所が沼津市米山町11-10）
      note: '玉川店・沼津店に在籍しています。',
    },
    access: {
      postalCode: { value: '410-0046', verified: true },
      address: { value: '静岡県沼津市米山町11-10 8count building 3階', verified: true },
      // Googleビジネスプロフィールの座標（建物単位）
      coords: { lat: 35.1088121, lng: 138.86272, precision: 'approx' },
      tel: { value: '080-6762-7829', verified: true },
      hours: { value: '8:00 – 23:00', verified: true },
      closed: { value: '年中無休', verified: true, note: '年末年始は営業時間が変わる場合があります。' },
      parking: { value: '店舗横に8台', verified: true, note: '' },
      transit: { value: '', verified: false },
      note: '8CAFEは同じ建物の1階です。',
    },
    photos: { hero: 'numazu-hero', gallery: ['numazu-01', 'numazu-04', 'numazu-03'] },
    testimonials: [],
    bookingUrlKey: 'numazu',
    isNew: true,
  },
];

export const storeById = Object.fromEntries(stores.map((s) => [s.id, s]));
export const storesInOrder = [...stores].sort((a, b) => a.order - b.order);

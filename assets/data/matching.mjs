// ============================================================
//  店舗マッチング
//  ブラウザとビルドの両方からそのまま読み込まれる（ESモジュール）。
//
//  設計方針
//  - 一致した項目数の単純比較はしない。確定情報と推定情報を区別して重みを変える。
//  - 合致率・適合度などの「診断結果に見える数値」は返さない。順位と理由だけを返す。
//  - 根拠は必ず「どの選択が、店舗のどの事実と一致したか」にひもづける。
// ============================================================

import { stores } from './stores.mjs';
import { purposeById, refiners } from './purposes.mjs';
import { serviceById } from './services.mjs';
import { travel } from './site.mjs';

/** 目的の適合度ごとの重み */
export const FIT_WEIGHT = {
  primary: 3, // 依頼書で優先推薦店舗として指定された（確定）
  derived: 1.6, // 設備・サービスからの妥当な推定
  support: 0.8, // 対応可能だが、ほかに専門店舗がある
};

/** サービスの重み。「その店舗にしかない」ものは強く効かせる */
export const SERVICE_WEIGHT = { exclusive: 4, shared: 2.2 };

/** 補助質問の重み。目的より弱く、同点のときに効く程度にする */
export const REFINER_WEIGHT = 1.1;

/** 距離の重み。遠さは減点ではなく「近さの加点」として小さく効かせる */
export const DISTANCE_WEIGHT = 2.4;

const R_EARTH_KM = 6371;
const toRad = (d) => (d * Math.PI) / 180;

/** 2点間の直線距離（km）。実際の道のりではない。 */
export function haversineKm(a, b) {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);
  const h =
    Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * R_EARTH_KM * Math.asin(Math.min(1, Math.sqrt(h)));
}

/** 直線距離から道のりと所要時間を推定する。すべて推定値。 */
export function estimateTravel(straightKm, modeId) {
  const mode = travel.modes[modeId] ?? travel.modes.car;
  const routeKm = straightKm * travel.detourFactor;
  if (!mode.kmh) {
    return { mode, straightKm, routeKm, minutes: null, note: mode.note };
  }
  const minutes = Math.round((routeKm / mode.kmh) * 60);
  return { mode, straightKm, routeKm, minutes, note: mode.note };
}

/** その店舗だけが提供しているサービスか */
export function isExclusiveService(serviceId) {
  return stores.filter((s) => s.services.includes(serviceId)).length === 1;
}

/**
 * 推薦を計算する。
 * @param {{purposes?:string[], services?:string[], refiners?:Object, origin?:{lat:number,lng:number}, mode?:string}} input
 * @returns {{store:Object, score:number, reasons:Array, distance:Object|null}[]} スコア降順
 */
export function recommend(input = {}) {
  const selPurposes = input.purposes ?? [];
  const selServices = input.services ?? [];
  const selRefiners = input.refiners ?? {};
  const origin = input.origin ?? null;
  const modeId = input.mode ?? 'car';

  // 距離の正規化に使う最短距離
  let distances = null;
  if (origin) {
    distances = {};
    for (const s of stores) {
      distances[s.id] = estimateTravel(haversineKm(origin, s.access.coords), modeId);
    }
  }
  const nearestKm = distances
    ? Math.min(...Object.values(distances).map((d) => d.straightKm))
    : null;

  const results = stores.map((store) => {
    const reasons = [];
    let score = 0;

    // --- 1. 目的との一致 -------------------------------------
    for (const pid of selPurposes) {
      const fit = store.purposeFit[pid];
      if (!fit) continue;
      const w = FIT_WEIGHT[fit] ?? 0;
      score += w;
      const p = purposeById[pid];
      if (!p) continue;
      reasons.push({ kind: 'purpose', level: fit, label: p.label });
    }

    // --- 2. サービスとの一致 ---------------------------------
    for (const sid of selServices) {
      if (!store.services.includes(sid)) continue;
      const exclusive = isExclusiveService(sid);
      score += exclusive ? SERVICE_WEIGHT.exclusive : SERVICE_WEIGHT.shared;
      const sv = serviceById[sid];
      if (!sv) continue;
      reasons.push({ kind: 'service', level: exclusive ? 'exclusive' : 'shared', label: sv.label });
    }

    // --- 3. 補助質問 -----------------------------------------
    for (const r of refiners) {
      const answer = selRefiners[r.id];
      if (!answer || answer === 'none') continue;
      const fits = store.refinerFit?.[r.id] ?? [];
      if (!fits.includes(answer)) continue;
      score += REFINER_WEIGHT;
      const opt = r.options.find((o) => o.id === answer);
      if (!opt) continue;
      reasons.push({ kind: 'refiner', level: 'match', label: opt.label });
    }

    // --- 4. 通いやすさ ---------------------------------------
    const distance = distances ? distances[store.id] : null;
    if (distance && nearestKm !== null) {
      // 最寄り店舗を1.0とし、距離が増えるほどなだらかに下がる
      const closeness = nearestKm / Math.max(distance.straightKm, 0.1);
      score += DISTANCE_WEIGHT * Math.min(1, closeness);
      reasons.push({
        kind: 'distance',
        level: distance.straightKm <= nearestKm + 0.001 ? 'nearest' : 'other',
        label: distance.straightKm < 0.3 ? 'すぐ近く' : `${distance.straightKm.toFixed(1)}km`,
      });
    }

    return { store, score: Math.round(score * 100) / 100, reasons, distance };
  });

  // --- 同点処理 -------------------------------------------
  // 1) スコア降順
  // 2) 確定(primary)一致の数が多い順
  // 3) 距離が近い順（距離情報があるとき）
  // 4) 店舗の並び順（恒久的に安定させるため）
  results.sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    const pa = a.reasons.filter((r) => r.level === 'primary' || r.level === 'exclusive').length;
    const pb = b.reasons.filter((r) => r.level === 'primary' || r.level === 'exclusive').length;
    if (pb !== pa) return pb - pa;
    if (a.distance && b.distance) return a.distance.straightKm - b.distance.straightKm;
    return a.store.order - b.store.order;
  });

  return results;
}

/**
 * 結果を「おすすめ／次の候補／そのほか」に分ける。
 * 条件が弱すぎて差がつかないときは、順位をつけずに全店舗を返す。
 */
export function groupResults(results, { hasCriteria = true } = {}) {
  const scored = results.filter((r) => r.reasons.length > 0);
  if (!hasCriteria || scored.length === 0) {
    return { inconclusive: true, top: null, others: results };
  }
  const [top, ...rest] = results;
  // 1位と2位が僅差なら「どちらも合う」と伝える
  const close = rest.filter((r) => top.score - r.score <= 0.9 && r.reasons.length > 0);
  return {
    inconclusive: false,
    top,
    alsoFits: close,
    others: rest.filter((r) => !close.includes(r)),
  };
}

/** 直接アクセス時に出す、一般的な推薦対象 */
export function generalReasons(store) {
  return store.forWhom.map((t) => ({ kind: 'general', level: 'general', text: t }));
}


/**
 * 理由を種類ごとにまとめて、読める文にする。
 * 同じ言い回しを何度も繰り返さないよう、一致した項目は1文にまとめる。
 * @returns {{tag:string, text:string}[]}
 */
export function summariseReasons(reasons, store) {
  const name = store.proseName || store.shortName;
  const join = (arr) => arr.map((r) => `「${r.label}」`).join('');
  const out = [];

  const pick = (kind, level) => reasons.filter((r) => r.kind === kind && r.level === level);

  const primary = pick('purpose', 'primary');
  if (primary.length) {
    out.push({
      tag: 'PURPOSE',
      text: `${join(primary)}は、${name}がとくに力を入れている領域です。`,
    });
  }
  const derived = pick('purpose', 'derived');
  if (derived.length) {
    out.push({
      tag: 'PURPOSE',
      text: `${join(derived)}には、${name}の設備と指導内容が活かせます。`,
    });
  }
  const support = pick('purpose', 'support');
  if (support.length) {
    out.push({ tag: 'PURPOSE', text: `${join(support)}にも対応しています。` });
  }

  const exclusive = pick('service', 'exclusive');
  if (exclusive.length) {
    // 複数ある場合も1文にまとめる（同じ言い回しが並ばないように）
    const names = exclusive.map((r) => r.label).join('・');
    out.push({
      tag: 'SERVICE',
      text:
        exclusive.length === 1
          ? `${names}を受けられるのは、4店舗のなかで${name}だけです。`
          : `${names}を受けられるのは、いずれも4店舗のなかで${name}だけです。`,
    });
  }
  const shared = pick('service', 'shared');
  if (shared.length) {
    out.push({ tag: 'SERVICE', text: `${join(shared)}に対応しています。` });
  }

  const nearest = pick('distance', 'nearest');
  if (nearest.length) {
    const l = nearest[0].label;
    out.push({
      tag: 'ACCESS',
      text:
        l === 'すぐ近く'
          ? '入力した場所のすぐ近くです。4店舗のなかでいちばん近い店舗です。'
          : `入力した場所から直線で約${l}。4店舗のなかでいちばん近い店舗です。`,
    });
  }
  const far = pick('distance', 'other');
  if (far.length) {
    const l = far[0].label;
    out.push({
      tag: 'ACCESS',
      text: l === 'すぐ近く' ? '入力した場所のすぐ近くです。' : `入力した場所から直線で約${l}です。`,
    });
  }

  const style = pick('refiner', 'match');
  if (style.length) {
    out.push({
      tag: 'STYLE',
      text: `${join(style)}というご希望に、${name}の進め方が合っています。`,
    });
  }
  return out;
}

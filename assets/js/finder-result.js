import { recommend, groupResults, summariseReasons } from '/xcount-store-guide/assets/data/matching.mjs?v=my813opx';
import { purposeById } from '/xcount-store-guide/assets/data/purposes.mjs?v=my813opx';
import { serviceById } from '/xcount-store-guide/assets/data/services.mjs?v=my813opx';
import { travel } from '/xcount-store-guide/assets/data/site.mjs?v=my813opx';
import { parseCriteria, hasCriteria, save } from '/xcount-store-guide/assets/js/criteria.js?v=my813opx';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my813opx';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const c = parseCriteria();
save(c); // 店舗詳細ページで「あなたにおすすめする理由」を出すために引き継ぐ

const titleEl = document.getElementById('result-title');
const leadEl = document.getElementById('result-lead');
const criteriaEl = document.getElementById('result-criteria');
const bodyEl = document.getElementById('result-body');

/* --- 選んだ条件のおさらい --- */
function renderCriteria() {
  const rows = [];
  if (c.purposes.length) {
    rows.push([
      '選んだ目的',
      c.purposes.map((id) => purposeById[id]?.label).filter(Boolean).join('／'),
    ]);
  }
  if (c.services.length) {
    rows.push([
      '選んだサービス',
      c.services.map((id) => serviceById[id]?.label).filter(Boolean).join('／'),
    ]);
  }
  if (c.origin) {
    const mode = travel.modes[c.mode] ?? travel.modes.car;
    rows.push(['出発地', `${c.originLabel || '指定した場所'}（${mode.label}）`]);
  }
  if (!rows.length) return;
  criteriaEl.innerHTML = `<dl class="c-dl">${rows
    .map(
      ([k, v]) =>
        `<div class="c-dl__row"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`,
    )
    .join('')}</dl>`;
}

/* --- 距離の表示（推定値であることを必ず書く） --- */
function distanceBlock(d) {
  if (!d) return '';
  // 出発地が店舗とほぼ同じ地点のとき、「約 0.0 km／約 0 分」と出てしまうのを避ける
  const veryClose = d.straightKm < 0.3;
  const items = veryClose
    ? [['直線距離', 'すぐ近くです（0.3km未満）']]
    : [
        ['直線距離', `約 ${d.straightKm.toFixed(1)} km`],
        ['道のり（推定）', `約 ${d.routeKm.toFixed(1)} km`],
      ];
  if (veryClose) {
    items.push([d.mode.label, '徒歩でも通える距離です']);
  } else if (d.minutes !== null) {
    items.push([`${d.mode.label}（推定）`, `約 ${d.minutes} 分`]);
  } else {
    items.push([d.mode.label, '経路検索でご確認ください']);
  }
  return `<dl class="c-distance">${items
    .map(([k, v]) => `<div><dt>${esc(k)}</dt><dd class="u-num">${esc(v)}</dd></div>`)
    .join('')}</dl>
    <p class="u-note" style="margin-top:12px">※ 直線距離をもとにした推定です。実測値でも、リアルタイムの交通情報でもありません。</p>`;
}

function reasonList(reasons, store) {
  const lines = summariseReasons(reasons, store);
  if (!lines.length) return '';
  return `<ul class="c-reasons">${lines
    .map(
      (r) =>
        `<li><span class="c-reasons__tag">${esc(r.tag)}</span><span>${esc(r.text)}</span></li>`,
    )
    .join('')}</ul>`;
}

function mapsLink(store) {
  const q = store.access.address.value || store.name;
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`;
}

/* --- 1位 --- */
function renderTop(r) {
  const s = r.store;
  return `
<section class="l-section l-section--tight">
  <div class="l-wrap">
    <div class="c-result">
      <p class="c-result__rank">BEST MATCH</p>
      <div class="c-grid c-grid--2">
        <div>
          <a href="/xcount-store-guide/stores/${s.id}/">
            <figure class="c-figure c-figure--ratio-4x5">
              <picture>
                <source type="image/webp" srcset="/xcount-store-guide/assets/img/${s.photos.hero}@800.webp 800w, /xcount-store-guide/assets/img/${s.photos.hero}.webp 1600w" sizes="(min-width:760px) 44vw, 100vw">
                <img src="/xcount-store-guide/assets/img/${s.photos.hero}.jpg" alt="" loading="eager" decoding="async" width="1600" height="1067">
              </picture>
              <span class="c-stamp">イメージ写真</span>
            </figure>
          </a>
        </div>
        <div class="l-stack-s">
          <p class="u-label">${esc(s.nameEn)} — ${esc(s.conceptEn)}</p>
          <h2 class="u-h2" style="margin-top:10px">${esc(s.name)}</h2>
          <p class="u-small">${esc(s.mainPurpose)}｜${esc(s.positioning)}／トレーナー：${esc(s.trainer.name)}</p>
          <p class="u-lead" style="margin-top:20px">${esc(s.concept)}</p>
          ${distanceBlock(r.distance)}
        </div>
      </div>

      <div style="margin-top:var(--gap-block)">
        <p class="u-label">WHY THIS STUDIO</p>
        <h3 class="u-h3" style="margin-top:12px">この店舗をおすすめする理由</h3>
        ${reasonList(r.reasons, s)}
      </div>

      <div class="l-stack-s" style="margin-top:36px">
        <a class="c-btn c-btn--block" href="/xcount-store-guide/stores/${s.id}/">${esc(s.shortName)}の詳細を見る</a>
        ${r.distance ? `<a class="c-btn c-btn--ghost c-btn--block" href="${mapsLink(s)}" target="_blank" rel="noopener">経路を調べる</a>` : ''}
      </div>
    </div>
  </div>
</section>`;
}

/* --- 2位以降 --- */
function renderOther(r, i, { heading }) {
  const s = r.store;
  return `
    <div class="c-result" style="margin-top:${i === 0 ? '0' : 'var(--gap-block)'}">
      <p class="c-result__rank">${esc(heading)}</p>
      <div class="c-grid c-grid--2">
        <div>
          <a href="/xcount-store-guide/stores/${s.id}/">
            <figure class="c-figure c-figure--ratio-3x2">
              <picture>
                <source type="image/webp" srcset="/xcount-store-guide/assets/img/${s.photos.hero}@800.webp 800w" sizes="(min-width:760px) 44vw, 100vw">
                <img src="/xcount-store-guide/assets/img/${s.photos.hero}.jpg" alt="" loading="lazy" decoding="async" width="1600" height="1067">
              </picture>
              <span class="c-stamp">イメージ写真</span>
            </figure>
          </a>
        </div>
        <div class="l-stack-s">
          <p class="u-label">${esc(s.conceptEn)}</p>
          <h3 class="u-h3" style="margin-top:8px;font-size:var(--fs-h2)">${esc(s.name)}</h3>
          <p class="u-small">${esc(s.mainPurpose)}｜${esc(s.positioning)}／${esc(s.trainer.name)}</p>
          <p class="u-small" style="margin-top:14px">${esc(s.differentiator)}</p>
          ${distanceBlock(r.distance)}
          ${reasonList(r.reasons, s)}
          <p style="margin-top:20px"><a class="c-link" href="/xcount-store-guide/stores/${s.id}/">${esc(s.shortName)}の詳細を見る</a></p>
        </div>
      </div>
    </div>`;
}

/* --- 条件なし／差がつかないとき --- */
function renderAll(results) {
  return `
<section class="l-section l-section--tight">
  <div class="l-wrap">
    <div class="c-empty" style="margin-bottom:var(--gap-block)">
      選んだ条件では、店舗の向き不向きがはっきり分かれませんでした。<br>
      4店舗それぞれの特徴をご覧になって、お選びください。
    </div>
    ${results.map((r, i) => renderOther(r, i, { heading: `STUDIO ${String(i + 1).padStart(2, '0')}` })).join('')}
  </div>
</section>`;
}

/* --- 描画 --- */
renderCriteria();

if (!hasCriteria(c)) {
  titleEl.textContent = '条件が見つかりませんでした。';
  leadEl.textContent = 'もう一度、探し方をお選びください。';
  bodyEl.innerHTML = renderAll(recommend({}));
} else {
  const results = recommend(c);
  const grouped = groupResults(results, { hasCriteria: true });

  if (grouped.inconclusive) {
    titleEl.textContent = '4店舗をご覧ください。';
    leadEl.textContent = '';
    bodyEl.innerHTML = renderAll(results);
  } else {
    const top = grouped.top;
    const distanceOnly = Boolean(c.origin) && !c.purposes.length && !c.services.length;
    titleEl.innerHTML = distanceOnly
      ? `${esc(top.store.proseName || top.store.shortName)}が<br>いちばん近い店舗です。`
      : `${esc(top.store.proseName || top.store.shortName)}が<br>いちばん合いそうです。`;
    leadEl.textContent = distanceOnly
      ? '入力していただいた場所から近い順に並べています。目的やサービスから探すと、店舗の違いがさらにはっきりします。'
      : c.origin
        ? '選んだ条件と、出発地からの通いやすさをあわせて並べています。4店舗の優劣ではなく、相性の順です。'
        : '選んだ条件に照らして並べています。4店舗の優劣ではなく、相性の順です。';

    const also = grouped.alsoFits ?? [];
    const rest = grouped.others ?? [];

    // いちばん合う店と、いちばん近い店が違うとき。
    // 予約ごとに会場を選べるため、どちらかを諦める必要はないことを伝える。
    const withDistance = results.filter((r) => r.distance && typeof r.distance.straightKm === 'number');
    const nearest = withDistance.length
      ? withDistance.reduce((a, b) => (b.distance.straightKm < a.distance.straightKm ? b : a))
      : null;
    const bothNote =
      nearest && nearest.store.id !== top.store.id && !distanceOnly
        ? `<section class="l-section l-section--tight"><div class="l-narrow">
             <p class="u-lead">いちばん近いのは${esc(nearest.store.proseName || nearest.store.shortName)}です。ご予約のたびに会場をお選びいただけるので、どちらか一方に決めていただく必要はありません。</p>
           </div></section>`
        : '';

    bodyEl.innerHTML =
      renderTop(top) +
      bothNote +
      (also.length
        ? `<section class="l-section l-section--tight l-section--warm"><div class="l-wrap">
             <p class="u-label">ALSO FITS</p>
             <h2 class="u-h2" style="margin-top:12px;margin-bottom:var(--gap-block)">こちらも近いかもしれません。</h2>
             ${also.map((r, i) => renderOther(r, i, { heading: 'ALSO FITS' })).join('')}
           </div></section>`
        : '') +
      (rest.length
        ? `<section class="l-section l-section--tight"><div class="l-wrap">
             <p class="u-label">OTHER STUDIOS</p>
             <h2 class="u-h2" style="margin-top:12px;margin-bottom:var(--gap-block)">ほかの店舗との違い。</h2>
             ${rest.map((r, i) => renderOther(r, i, { heading: `STUDIO ${String(i + 2 + also.length).padStart(2, '0')}` })).join('')}
           </div></section>`
        : '') +
      `<section class="l-section l-section--tight"><div class="l-narrow">
         <p class="u-note">※ この結果は、選んだ条件と各店舗の公開情報・提供サービスを照らし合わせたものです。合致率などの数値は出していません。身体の状態を判定するものでも、医療的な診断でもありません。</p>
         <p class="u-note">※ ここに挙がらなかった店舗が、そのサービスに対応できないという意味ではありません。</p>
         <p class="u-note">※ ご予約のたびに会場をお選びいただけます。4店舗のいずれもご利用いただけます。</p>
       </div></section>`;

    track('result_view', {
      via: c.via || 'unknown',
      top: top.store.id,
      withDistance: Boolean(c.origin),
    });
  }
}

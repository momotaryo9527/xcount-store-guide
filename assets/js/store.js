import { site, travel } from '/xcount-store-guide/assets/data/site.mjs?v=my5yrj1p';
import { storeById } from '/xcount-store-guide/assets/data/stores.mjs?v=my5yrj1p';
import { recommend, haversineKm, estimateTravel, summariseReasons } from '/xcount-store-guide/assets/data/matching.mjs?v=my5yrj1p';
import { load, hasCriteria } from '/xcount-store-guide/assets/js/criteria.js?v=my5yrj1p';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my5yrj1p';

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/* --- SECTION 02：店舗検索から来た場合の、個別の推薦理由 --- */
const slot = document.getElementById('personalised-reasons');
if (slot) {
  const storeId = slot.dataset.store;
  const c = load();
  if (hasCriteria(c)) {
    const found = recommend(c).find((r) => r.store.id === storeId);
    const hit = found && { ...found, reasons: found.reasons.filter((r) => r.kind !== 'distance') };
    if (hit && hit.reasons.length) {
      const general = document.getElementById('general-reasons');
      slot.innerHTML = `
        <div class="l-stack-s" style="margin-bottom:var(--gap-block)">
          <p class="u-label">YOUR SELECTION</p>
          <h3 class="u-h3">選んでいただいた内容との一致</h3>
          <ul class="c-reasons">
            ${summariseReasons(hit.reasons, hit.store)
              .map(
                (r) =>
                  `<li><span class="c-reasons__tag">${esc(r.tag)}</span><span>${esc(r.text)}</span></li>`,
              )
              .join('')}
          </ul>
          <p class="u-small" style="margin-top:20px">一般的におすすめしている方は、こちらです。</p>
        </div>`;
      if (general) general.style.marginTop = '0';
    }
  }
}

/* --- SECTION 09：入力した出発地からの距離（取得できている場合のみ） --- */
const accessSlot = document.getElementById('access-from-origin');
if (accessSlot) {
  const store = storeById[accessSlot.dataset.store];
  const c = load();
  if (store && c?.origin) {
    const d = estimateTravel(haversineKm(c.origin, store.access.coords), c.mode || 'car');
    const mode = travel.modes[c.mode] ?? travel.modes.car;
    accessSlot.innerHTML = `
      <div class="l-stack-xs">
        <p class="u-label">FROM YOUR LOCATION</p>
        <p class="u-small">${esc(c.originLabel || '指定した場所')}から</p>
        <dl class="c-distance">
          <div><dt>直線距離</dt><dd class="u-num">約 ${d.straightKm.toFixed(1)} km</dd></div>
          <div><dt>道のり（推定）</dt><dd class="u-num">約 ${d.routeKm.toFixed(1)} km</dd></div>
          <div><dt>${esc(mode.label)}（推定）</dt><dd class="u-num">${
            d.minutes !== null ? `約 ${d.minutes} 分` : '経路検索でご確認ください'
          }</dd></div>
        </dl>
        <p class="u-note">※ 直線距離をもとにした推定です。実測値ではありません。</p>
      </div>`;
  }
}

/* --- 地図（押されたときだけ読み込む） --- */
const mapEl = document.getElementById('map');
const mapBtn = document.getElementById('map-load');
if (mapEl && mapBtn) {
  mapBtn.addEventListener('click', async () => {
    mapBtn.disabled = true;
    mapBtn.textContent = '読み込んでいます…';
    try {
      await loadCss('https://unpkg.com/leaflet@1.9.4/dist/leaflet.css');
      const L = await loadLeaflet();
      const lat = parseFloat(mapEl.dataset.lat);
      const lng = parseFloat(mapEl.dataset.lng);
      mapEl.innerHTML = '';
      const map = L.map(mapEl, { scrollWheelZoom: false }).setView([lat, lng], 16);
      L.tileLayer(site.map.tileUrl, {
        attribution: site.map.attribution,
        maxZoom: site.map.maxZoom,
      }).addTo(map);
      L.marker([lat, lng]).addTo(map).bindPopup(mapEl.dataset.label).openPopup();
      track('map_open', { store: mapEl.dataset.label.length });
    } catch {
      mapEl.innerHTML =
        '<div class="c-map__placeholder"><p>地図を読み込めませんでした。下の経路リンクをご利用ください。</p></div>';
    }
  });
}

function loadCss(href) {
  return new Promise((resolve, reject) => {
    if (document.querySelector(`link[href="${href}"]`)) return resolve();
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    l.onload = resolve;
    l.onerror = reject;
    document.head.appendChild(l);
  });
}

function loadLeaflet() {
  return new Promise((resolve, reject) => {
    if (window.L) return resolve(window.L);
    const s = document.createElement('script');
    s.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    s.onload = () => resolve(window.L);
    s.onerror = reject;
    document.head.appendChild(s);
  });
}

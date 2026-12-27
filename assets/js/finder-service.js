import { stores } from '/xcount-store-guide/assets/data/stores.mjs?v=my5xuzdh';
import { goToResult } from '/xcount-store-guide/assets/js/criteria.js?v=my5xuzdh';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my5xuzdh';

const form = document.getElementById('service-form');
const go = document.getElementById('btn-service-go');

// どの店舗が対応しているかを、選ぶ前に見せる
for (const el of document.querySelectorAll('[data-service-stores]')) {
  const id = el.dataset.serviceStores;
  const hit = stores.filter((s) => s.services.includes(id));
  el.textContent =
    hit.length === 0
      ? '対応店舗は確認中です'
      : hit.length === 1
        ? `${hit[0].shortName}のみ`
        : `${hit.length}店舗が対応`;
}

function selected() {
  return [...form.querySelectorAll('input[name="service"]:checked')].map((i) => i.value);
}

function update() {
  const n = selected().length;
  go.disabled = n === 0;
  go.setAttribute('aria-disabled', String(n === 0));
  go.textContent = n === 0 ? 'サービスを1つ以上お選びください' : `対応している店舗を見る（${n}件選択中）`;
}

form.addEventListener('change', update);
update();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const services = selected();
  if (!services.length) return;
  track('finder_submit', { via: 'service', count: services.length });
  goToResult({ services, via: 'service' });
});

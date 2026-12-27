import { goToResult } from '/xcount-store-guide/assets/js/criteria.js?v=my5vasku';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my5vasku';

const form = document.getElementById('purpose-form');
const go = document.getElementById('btn-purpose-go');

function selected() {
  return [...form.querySelectorAll('input[name="purpose"]:checked')].map((i) => i.value);
}

function update() {
  const n = selected().length;
  go.disabled = n === 0;
  go.setAttribute('aria-disabled', String(n === 0));
  go.textContent = n === 0 ? '目的を1つ以上お選びください' : `合いそうな店舗を見る（${n}件選択中）`;
}

form.addEventListener('change', update);
update();

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const purposes = selected();
  if (!purposes.length) return;
  const refiners = {};
  for (const name of ['experience', 'style', 'focus']) {
    const v = form.querySelector(`input[name="${name}"]:checked`)?.value;
    if (v && v !== 'none') refiners[name] = v;
  }
  // 個々の選択内容ではなく、件数だけを計測する
  track('finder_submit', { via: 'purpose', count: purposes.length });
  goToResult({ purposes, refiners, via: 'purpose' });
});

import { site } from '/xcount-store-guide/assets/data/site.mjs?v=my5vlot7';
import { goToResult } from '/xcount-store-guide/assets/js/criteria.js?v=my5vlot7';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my5vlot7';

const form = document.getElementById('location-form');
const input = document.getElementById('origin-q');
const statusEl = document.getElementById('origin-status');
const candidatesEl = document.getElementById('origin-candidates');
const goBtn = document.getElementById('btn-location-go');

let origin = null;
let originLabel = '';

function setStatus(msg) {
  statusEl.textContent = msg;
}

function setOrigin(coords, label) {
  origin = coords;
  originLabel = label;
  goBtn.disabled = false;
  goBtn.setAttribute('aria-disabled', 'false');
  setStatus(`出発地：${label}`);
  candidatesEl.innerHTML = '';
}

function clearOrigin() {
  origin = null;
  originLabel = '';
  goBtn.disabled = true;
  goBtn.setAttribute('aria-disabled', 'true');
}

/* --- 住所・地名の検索（国土地理院 地名検索API） --- */
async function search() {
  const q = input.value.trim();
  if (!q) {
    setStatus('住所・地名・駅名を入力してください。');
    return;
  }
  if (/^\d{3}-?\d{4}$/.test(q)) {
    setStatus('郵便番号からの検索には対応していません。市町名や町名でお探しください。');
    candidatesEl.innerHTML = '';
    return;
  }
  clearOrigin();
  setStatus('検索しています…');
  candidatesEl.innerHTML = '';
  try {
    const res = await fetch(`${site.geocoder.endpoint}?q=${encodeURIComponent(q)}`);
    if (!res.ok) throw new Error(String(res.status));
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) {
      setStatus('見つかりませんでした。市町名や町名を含めて入力してみてください。');
      return;
    }
    const items = data.slice(0, 6);
    setStatus(`${items.length}件見つかりました。あてはまるものをお選びください。`);
    candidatesEl.innerHTML = `<ul class="c-list">${items
      .map(
        (it, i) =>
          `<li><button type="button" class="c-list__link" data-i="${i}" style="width:100%;text-align:left">
             <span class="c-list__title" style="font-size:var(--fs-body)">${it.properties.title}</span>
           </button></li>`,
      )
      .join('')}</ul>`;
    candidatesEl.querySelectorAll('button[data-i]').forEach((b) => {
      b.addEventListener('click', () => {
        const it = items[Number(b.dataset.i)];
        const [lng, lat] = it.geometry.coordinates;
        setOrigin({ lat, lng }, it.properties.title);
        track('origin_set', { via: 'address' });
      });
    });
  } catch {
    setStatus(
      '住所の検索に失敗しました。通信環境をご確認のうえ、もう一度お試しください。うまくいかない場合は「現在地を使う」もお試しください。',
    );
  }
}

document.getElementById('btn-search').addEventListener('click', search);
input.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    search();
  }
});
input.addEventListener('input', clearOrigin);

/* --- 現在地（許可が得られたときだけ） --- */
document.getElementById('btn-geo').addEventListener('click', () => {
  if (!navigator.geolocation) {
    setStatus('このブラウザでは現在地を取得できません。住所を入力してください。');
    return;
  }
  setStatus('現在地を確認しています…（ブラウザの許可が必要です）');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      setOrigin({ lat: pos.coords.latitude, lng: pos.coords.longitude }, '現在地');
      track('origin_set', { via: 'geolocation' });
    },
    (err) => {
      setStatus(
        err.code === err.PERMISSION_DENIED
          ? '現在地の利用が許可されませんでした。住所を入力してお探しください。'
          : '現在地を取得できませんでした。住所を入力してお探しください。',
      );
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
  );
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!origin) return;
  const mode = form.querySelector('input[name="mode"]:checked')?.value || 'car';
  track('finder_submit', { via: 'location', mode });
  goToResult({ origin, originLabel, mode, via: 'location' });
});

// 検索条件の受け渡し。URLのクエリと sessionStorage の両方に持つ。
// 個人を特定できる情報は入れない。住所の文字列も保存しない（座標と表示名のみ）。
const KEY = 'xcount.criteria';

export function parseCriteria(search = location.search) {
  const q = new URLSearchParams(search);
  const list = (k) => (q.get(k) ? q.get(k).split(',').filter(Boolean) : []);
  const refiners = {};
  for (const pair of (q.get('r') || '').split('|').filter(Boolean)) {
    const [k, v] = pair.split(':');
    if (k && v) refiners[k] = v;
  }
  const lat = parseFloat(q.get('lat'));
  const lng = parseFloat(q.get('lng'));
  const origin = Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : null;
  return {
    purposes: list('p'),
    services: list('s'),
    refiners,
    origin,
    originLabel: q.get('from') || '',
    mode: q.get('mode') || 'car',
    via: q.get('via') || '',
  };
}

export function toQuery(c) {
  const q = new URLSearchParams();
  if (c.purposes?.length) q.set('p', c.purposes.join(','));
  if (c.services?.length) q.set('s', c.services.join(','));
  const r = Object.entries(c.refiners || {})
    .filter(([, v]) => v && v !== 'none')
    .map(([k, v]) => `${k}:${v}`)
    .join('|');
  if (r) q.set('r', r);
  if (c.origin) {
    q.set('lat', c.origin.lat.toFixed(5));
    q.set('lng', c.origin.lng.toFixed(5));
    if (c.mode) q.set('mode', c.mode);
    if (c.originLabel) q.set('from', c.originLabel);
  }
  if (c.via) q.set('via', c.via);
  return q.toString();
}

export function save(c) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(c));
  } catch {}
}

export function load() {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function hasCriteria(c) {
  return Boolean(c && (c.purposes?.length || c.services?.length || c.origin));
}

export function goToResult(c) {
  save(c);
  location.href = `/xcount-store-guide/finder/result/?${toQuery(c)}`;
}

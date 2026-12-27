// 匿名・集計前提の計測レイヤー。
// 個人を特定する情報や、身体の悩みなどの回答そのものは送らない。
// 解析ツールを入れるまでは何もしない（window.__xcountEvents に残すだけ）。
export function track(name, props = {}) {
  const safe = {};
  for (const [k, v] of Object.entries(props)) {
    // 件数・IDなど、個人に結びつかない値だけを通す
    if (typeof v === 'number' || typeof v === 'boolean') safe[k] = v;
    else if (typeof v === 'string' && v.length <= 32) safe[k] = v;
  }
  (window.__xcountEvents ||= []).push({ name, ...safe, t: Date.now() });
  // Cloudflare Web Analytics などを入れたら、ここから送信する
  if (typeof window.xcountSendEvent === 'function') {
    try {
      window.xcountSendEvent(name, safe);
    } catch {}
  }
}

// 画面に入った要素をふわっと出す。参照デザイン（docs/DESIGN_SOURCE.md）の動き。
//
// CSS は .has-motion が付いているあいだだけ要素を隠す。
// このスクリプトが動かなかった場合は何も隠れないので、内容は必ず読める。

const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)');

function start() {
  if (REDUCED.matches) return;
  if (!('IntersectionObserver' in window)) return;

  document.documentElement.classList.add('has-motion');

  // 冒頭。読み込み直後に動かす。
  // 参照サイトを実際に読み込んで観察したところ、写真は最初から出ていて
  // 動いていない。動くのは文字と、背景のグラフィックだけ。
  const intro = document.querySelector('.c-hero__intro');
  if (intro) intro.classList.add('hero-text');
  const art = document.querySelector('.c-rosette');
  if (art) art.classList.add('hero-drift');

  // ロゴ。読み込み時に一度だけ。
  const logo = document.querySelector('.c-header .c-logo');
  if (logo) logo.classList.add('logo-in');

  // 各セクション。画面に入ったら中身を出す。
  const targets = [...document.querySelectorAll('.l-section')];
  for (const el of targets) el.classList.add('reveal');

  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('in');
        io.unobserve(e.target); // 一度出したら戻さない
      }
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0 },
  );
  for (const el of targets) io.observe(el);

  // 画面より上にある（すでに通り過ぎた）セクションは、待たずに出す。
  requestAnimationFrame(() => {
    for (const el of targets) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
    }
  });

  // あとからJSで中身が作られるページ（検索結果）に備える。
  // 隠れたまま残る事故を防ぐため、新しく増えたセクションも拾う。
  const mo = new MutationObserver(() => {
    for (const el of document.querySelectorAll('.l-section:not(.reveal)')) {
      el.classList.add('reveal');
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      else io.observe(el);
    }
  });
  mo.observe(document.body, { childList: true, subtree: true });

  // 最後の保険。5秒たっても隠れたままの要素があれば、見えるようにする。
  setTimeout(() => {
    for (const el of document.querySelectorAll('.l-section.reveal:not(.in)')) {
      if (el.getBoundingClientRect().top < window.innerHeight * 1.5) el.classList.add('in');
    }
  }, 5000);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', start, { once: true });
} else {
  start();
}

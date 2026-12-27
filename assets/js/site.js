import { site } from '/xcount-store-guide/assets/data/site.mjs?v=my5xltd5';
import { track } from '/xcount-store-guide/assets/js/track.js?v=my5xltd5';

/* --- ドロワー --- */
const toggle = document.querySelector('[data-drawer-toggle]');
const drawer = document.getElementById('drawer');
if (toggle && drawer) {
  toggle.addEventListener('click', () => {
    const open = drawer.dataset.open === 'true';
    drawer.dataset.open = String(!open);
    toggle.setAttribute('aria-expanded', String(!open));
  });
}

/* --- 体験予約ボタン --- */
function bookingUrlFor(storeId) {
  const perStore = site.booking.urls?.[storeId] ?? null;
  const url = perStore || site.booking.fallbackUrl;
  if (!url) return null;
  if (!perStore && site.booking.storeParam) {
    try {
      const u = new URL(url);
      u.searchParams.set(site.booking.storeParam, storeId);
      return u.toString();
    } catch {
      return url;
    }
  }
  return url;
}

const modal = document.getElementById('booking-modal');
const modalNote = document.getElementById('booking-modal-note');
const modalTel = document.getElementById('booking-modal-tel');

for (const btn of document.querySelectorAll('[data-booking]')) {
  const storeId = btn.dataset.booking;
  const url = bookingUrlFor(storeId);
  const status = document.querySelector(`[data-booking-status="${storeId}"]`);

  if (url) {
    btn.addEventListener('click', () => {
      track('booking_click', { store: storeId, connected: true });
      window.open(url, '_blank', 'noopener');
    });
  } else {
    // 未接続。予約できると誤認させない表示にする。
    btn.setAttribute('aria-describedby', 'booking-modal-note');
    if (status) status.textContent = '※ オンライン予約は準備中です。ボタンを押すと、現在のご連絡方法をご案内します。';
    btn.addEventListener('click', async () => {
      track('booking_click', { store: storeId, connected: false });
      // 店舗データは、押されたときだけ読み込む（トップページでは読み込まない）
      const { storeById } = await import('/xcount-store-guide/assets/data/stores.mjs?v=my5xltd5');
      const store = storeById[storeId];
      if (modalNote) modalNote.textContent = site.booking.fallbackNote;
      if (modalTel) {
        const tel = store?.access?.tel;
        modalTel.innerHTML =
          tel && tel.value
            ? `<a class="c-btn c-btn--ghost c-btn--block" href="tel:${tel.value.replace(/-/g, '')}">電話する（${tel.value}）</a><span class="u-note" style="display:block;margin-top:14px">${tel.verified ? '※ 受付時間内におかけください。つながらない場合はInstagramからご連絡ください。' : '※ 電話番号は確認中です。つながらない場合はInstagramからご連絡ください。'}</span>`
            : '<span class="u-note" style="display:block">※ この店舗の電話番号は確認中です。</span>';
      }
      if (modal?.showModal) modal.showModal();
      else alert(site.booking.fallbackNote);
    });
  }
}

/* --- スマートフォンの固定CTA --- */
const sticky = document.getElementById('sticky-cta');
const booking = document.getElementById('booking');
if (sticky && booking && 'IntersectionObserver' in window) {
  const hero = document.querySelector('.c-hero');
  let pastHero = false;
  let atBooking = false;
  const update = () => {
    sticky.dataset.visible = String(pastHero && !atBooking);
  };
  if (hero) {
    new IntersectionObserver(
      ([e]) => {
        pastHero = !e.isIntersecting;
        update();
      },
      { threshold: 0 },
    ).observe(hero);
  }
  new IntersectionObserver(
    ([e]) => {
      atBooking = e.isIntersecting;
      update();
    },
    { threshold: 0 },
  ).observe(booking);
}

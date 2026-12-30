/* ============================================================
   Second House Kitchen — pages.js
   Behaviours for sub-pages: menu deep-links, combo dish chips,
   gallery filters, visit share/hours, reviews rating widget.
   Every block is guarded by element presence.
   ============================================================ */
(function(){
'use strict';
const SHK = window.SHK;
if (!SHK) return;
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

/* ---------- menu.html deep links: ?cat=chinese&q=momos&veg=1&sort=low ---------- */
if ($('#menuGrid') && /menu\.html$/.test(location.pathname)) {
  const q = new URLSearchParams(location.search);
  const patch = {};
  const cat = q.get('cat');
  if (cat && SHK.CATEGORIES.some(c => c.id === cat)) patch.cat = cat;
  if (q.has('q')) patch.q = q.get('q') || '';
  if (q.get('veg') === '1') patch.vegOnly = true;
  const sort = q.get('sort');
  if (sort && ['popular', 'low', 'high', 'az'].includes(sort)) patch.sort = sort;
  if (Object.keys(patch).length) SHK.setMenuState(patch);
}

/* ---------- combos.html: turn each combo's includes into dish links ---------- */
if (document.querySelector('[data-combos-page]')) {
  $$('#comboGrid .combo-card').forEach((card, i) => {
    const combo = SHK.COMBOS[i];
    if (!combo || !combo.items) return;
    const ul = card.querySelector('.combo-includes');
    if (!ul) return;
    ul.innerHTML = combo.items.map(id => {
      const item = SHK.itemOf(id);
      return item ? `<li><a class="dish-link" href="dish.html?id=${item.id}">${SHK.esc(item.name)} · ${SHK.fmt(item.price)}</a></li>` : '';
    }).join('');
  });
}

/* ---------- gallery.html: category filters + keyboard open ---------- */
const filterBtns = $$('.g-filter-btn');
if (filterBtns.length) {
  filterBtns.forEach(btn => btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.toggle('active', b === btn));
    const f = btn.dataset.filter;
    $$('.g-item[data-filter]').forEach(item => {
      item.classList.toggle('hidden', f !== 'all' && item.dataset.filter !== f);
    });
  }));
  $$('div.gallery-item').forEach(item => {
    item.addEventListener('keydown', e => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        item.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      }
    });
  });
}

/* ---------- visit.html: share button + highlight today's hours ---------- */
const shareBtn = $('#shareVisitBtn');
if (shareBtn) shareBtn.addEventListener('click', async () => {
  const data = {
    title: 'Second House Kitchen',
    text: 'Second House Kitchen — C-4, Plot 7, Guru Nanak Pura, Opposite V3S Mall, Laxmi Nagar, New Delhi 110092',
    url: location.href,
  };
  if (navigator.share) { try { await navigator.share(data); } catch(e){} }
  else if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(data.text + ' ' + data.url)
      .then(() => SHK.showToast('Link copied — share it anywhere!'))
      .catch(() => SHK.showToast('Copy failed — share the link from your address bar.'));
  } else {
    SHK.showToast('Copy this page link from your address bar to share.');
  }
});
const hourRows = $$('.hours-table tr[data-day]');
if (hourRows.length) {
  const istDay = Number(new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })).getDay());
  hourRows.forEach(r => r.classList.toggle('today', Number(r.dataset.day) === istDay));
}

/* ---------- reviews.html: "rate your meal" widget ---------- */
if ($('#rateStars')) {
  const msg = $('#rateMsg');
  const paint = n => $$('.rate-star').forEach((b, i) => b.classList.toggle('active', i < n));
  let saved = 0;
  try { saved = Number(localStorage.getItem('shk-my-rating') || 0); } catch(e){}
  if (saved) {
    paint(saved);
    if (msg) msg.textContent = `You rated us ${saved}★ — thank you! Tap “Write a review” above to post it on Google.`;
  }
  $$('.rate-star').forEach(btn => btn.addEventListener('click', () => {
    const n = Number(btn.dataset.star);
    paint(n);
    try { localStorage.setItem('shk-my-rating', String(n)); } catch(e){}
    if (msg) msg.textContent = n >= 4
      ? `You rated us ${n}★ — thank you! Tap “Write a review” above to post it on Google.`
      : `You rated us ${n}★ — call us on 96679 79713 and tell us how we can do better.`;
    SHK.showToast(`You rated Second House Kitchen ${n}★`);
  }));
}
})();

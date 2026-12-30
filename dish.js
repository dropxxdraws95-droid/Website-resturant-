/* ============================================================
   Second House Kitchen — dish.js
   Dish detail page (dish.html?id=…). Variant + quantity picker,
   add-to-cart, order-now, WhatsApp order, related dishes.
   ============================================================ */
(function(){
'use strict';
const SHK = window.SHK;
if (!SHK) return;
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const id = new URLSearchParams(location.search).get('id') || '';
const item = SHK.itemOf(id);
const wrap = $('#dishDetail'), notFound = $('#dishNotFound');

if (!item) {
  if (wrap) wrap.classList.add('hidden');
  if (notFound) notFound.classList.remove('hidden');
  return;
}

document.title = `${item.name} — Second House Kitchen`;
let variant = 'Full';
let qty = 1;

const combo = SHK.COMBOS.find(c => c.id === item.id);
const media = item.img
  ? `<img src="${item.img}" alt="${SHK.esc(item.name)}">`
  : `<div class="dish-media-noimg" aria-hidden="true">${item.icon || '🍽️'}</div>`;
const variantBtns = item.half
  ? `<div class="btn-row" id="dishVariants" role="group" aria-label="Choose size">
       <button type="button" class="variant-pill active" data-dvariant="Full">Full · ${SHK.fmt(item.price)}</button>
       <button type="button" class="variant-pill" data-dvariant="Half">Half · ${SHK.fmt(item.half)}</button>
     </div>` : '';
const comboChips = combo && combo.items
  ? `<h3 style="margin-top:20px;font-size:1.15rem">What's inside this combo</h3>
     <div class="include-chips">${combo.items.map(did => {
       const d = SHK.itemOf(did);
       return d ? `<a class="include-chip" href="dish.html?id=${d.id}">${SHK.esc(d.name)} · ${SHK.fmt(d.price)}</a>` : '';
     }).join('')}</div>`
  : '';

wrap.innerHTML = `
<div class="dish-detail-grid">
  <div class="dish-media">
    ${media}
    <span class="dish-price-chip" id="dishPriceChip">${SHK.fmt(item.price)}</span>
  </div>
  <div class="dish-panel">
    <div class="dish-meta-row">
      <span class="veg-badge${item.veg ? '' : ' nonveg'}" title="${item.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>
      <strong>${item.veg ? 'Pure Veg' : 'Non-Veg'}</strong>
      ${item.pop ? '<span class="popular-tag" style="margin-top:0">★ POPULAR</span>' : ''}
      ${item.cat ? `<a class="cat-chip" href="menu.html?cat=${item.cat}">${SHK.esc(SHK.catLabel(item.cat))} →</a>` : ''}
    </div>
    <h1>${SHK.esc(item.name)}</h1>
    <p class="menu-desc">${SHK.esc(item.desc || '')}</p>
    ${comboChips}
    <div style="margin-top:20px">${variantBtns}</div>
    <div class="dish-meta-row" style="margin-top:16px">
      <span class="qty-stepper" role="group" aria-label="Quantity">
        <button type="button" id="dishQtyMinus" aria-label="Decrease quantity">−</button>
        <span class="qty-val" id="dishQtyVal">1</span>
        <button type="button" id="dishQtyPlus" aria-label="Increase quantity">+</button>
      </span>
      <a class="include-chip" href="menu.html">← Full menu</a>
    </div>
    <p class="dish-total">Total <span id="dishTotal">${SHK.fmt(item.price)}</span>
      <small style="color:var(--muted);font-weight:600">(GST &amp; free delivery at checkout)</small></p>
    <div class="btn-row" style="margin-top:16px">
      <button type="button" class="btn btn-red btn-lg" id="dishAddBtn">Add to Cart</button>
      <button type="button" class="btn btn-gold btn-lg" id="dishOrderBtn">Order Now →</button>
      <a class="btn btn-green btn-lg" id="dishWhatsBtn" target="_blank" rel="noopener" href="#">WhatsApp Order</a>
      <a class="btn btn-outline-dark btn-lg" href="tel:+919667979713">Call to Order</a>
    </div>
    <ul class="dish-perks">
      <li>🚚 Free home delivery in Laxmi Nagar (approx. 35–45 mins)</li>
      <li>🕗 Made fresh to order — open daily 8:00 AM – 12:30 AM</li>
      <li>💳 UPI · Card · Net Banking · Wallet · Cash on Delivery</li>
    </ul>
  </div>
</div>`;

const crumbCat = $('#crumbCat');
if (crumbCat && item.cat) crumbCat.innerHTML = `<a href="menu.html?cat=${item.cat}">${SHK.esc(SHK.catLabel(item.cat))}</a>`;
const crumbName = $('#crumbName');
if (crumbName) crumbName.textContent = item.name;

function refresh(){
  const unit = SHK.priceFor(item, variant);
  const total = unit * qty;
  const qv = $('#dishQtyVal'); if (qv) qv.textContent = qty;
  const dt = $('#dishTotal'); if (dt) dt.textContent = SHK.fmt(total);
  const chip = $('#dishPriceChip'); if (chip) chip.textContent = SHK.fmt(unit) + (item.half ? ` · ${variant}` : '');
  const add = $('#dishAddBtn'); if (add) add.textContent = `Add ${qty} to Cart · ${SHK.fmt(total)}`;
  const wa = $('#dishWhatsBtn');
  if (wa) wa.href = 'https://wa.me/919667979713?text=' + encodeURIComponent(
    `Hi Second House Kitchen! I want to order ${qty} x ${item.name}${item.half ? ' (' + variant + ')' : ''} — ${SHK.fmt(total)}.`);
  $$('#dishVariants .variant-pill').forEach(b => b.classList.toggle('active', b.dataset.dvariant === variant));
}
function addQty(){
  for (let i = 0; i < qty; i++) SHK.addToCart(item.id, variant);
}
$$('#dishVariants .variant-pill').forEach(b => b.addEventListener('click', () => { variant = b.dataset.dvariant; refresh(); }));
const qm = $('#dishQtyMinus'), qp = $('#dishQtyPlus');
if (qm) qm.addEventListener('click', () => { qty = Math.max(1, qty - 1); refresh(); });
if (qp) qp.addEventListener('click', () => { qty = Math.min(20, qty + 1); refresh(); });
const addBtn = $('#dishAddBtn');
if (addBtn) addBtn.addEventListener('click', addQty);
const orderBtn = $('#dishOrderBtn');
if (orderBtn) orderBtn.addEventListener('click', () => { addQty(); SHK.openCart(); });
refresh();

/* Related dishes (same category, else populars) */
let related = item.cat
  ? SHK.MENU.filter(i => i.cat === item.cat && i.id !== item.id)
  : [];
if (related.length < 3) related = related.concat(SHK.MENU.filter(i => i.pop && i.id !== item.id && !related.includes(i)));
related = related.slice(0, 6);
const rg = $('#relatedGrid');
if (rg) rg.innerHTML = related.map(i => SHK.menuCardHTML(i)).join('');
})();

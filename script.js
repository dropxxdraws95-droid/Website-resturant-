/* ============================================================
   Second House Kitchen — script.js
   Menu, cart, checkout (demo payments), slideshow & utilities
   ============================================================ */
'use strict';

/* ---------------- data ---------------- */
const CATEGORIES = [
  { id: 'all',       label: 'All Dishes' },
  { id: 'breakfast', label: 'Breakfast, Juices & Soups' },
  { id: 'starters',  label: 'Starters & Tandoor' },
  { id: 'pizza',     label: 'Pizza' },
  { id: 'pasta',     label: 'Pasta · Rolls · Momos · Burgers' },
  { id: 'chinese',   label: 'Chinese' },
  { id: 'main',      label: 'Main Course' },
  { id: 'breads',    label: 'Breads & Rice' },
  { id: 'shakes',    label: 'Shakes & Cold Coffee' },
];
const catLabel = id => (CATEGORIES.find(c => c.id === id) || {}).label || id;

/* price = Full plate · half = Half plate price (when available) */
const MENU = [
  /* Breakfast, juices & soups */
  { id:'puri-sabji', name:'Puri Sabji', cat:'breakfast', veg:true, price:80, icon:'🫓', desc:'Fluffy puris with aloo sabji & achaar. Served 8:30–11:00 AM.' },
  { id:'railway-cutlet', name:'Railway Veg Cutlet (3 pc)', cat:'breakfast', veg:true, price:60, icon:'🥔', pop:9, desc:'The railway-style veg cutlet Laxmi Nagar comes back for, with mint chutney.' },
  { id:'aloo-paratha', name:'Aloo Paratha (2 pc)', cat:'breakfast', veg:true, price:110, icon:'🫓', desc:'Ghee-roasted aloo parathas with curd, butter & pickle.' },
  { id:'sweet-corn-soup', name:'Sweet Corn Veg Soup', cat:'breakfast', veg:true, price:120, half:80, icon:'🍲', desc:'Hot & sour-style comfort in a bowl, spring onion on top.' },
  { id:'orange-juice', name:'Fresh Orange Juice', cat:'breakfast', veg:true, price:99, icon:'🍊', desc:'Sweet oranges, pressed fresh — pairs with every breakfast plate.' },
  { id:'sweet-lassi', name:'Sweet Punjabi Lassi', cat:'breakfast', veg:true, price:99, icon:'🥛', desc:'Thick, creamy lassi with a malai topping.' },

  /* Starters & tandoor */
  { id:'paneer-tikka', name:'Paneer Tikka', cat:'starters', veg:true, price:210, img:'assets/google/tikka-skewer.jpg', pop:10, desc:'Char-grilled paneer skewers with mint chutney & onions.' },
  { id:'chicken-tikka', name:'Chicken Tikka', cat:'starters', veg:false, price:190, half:120, img:'assets/google/chicken-starter.jpg', pop:8, desc:'Tandoor-kissed chicken tikka, smoky & juicy.' },
  { id:'house-chicken-starter', name:'House Chicken Starter', cat:'starters', veg:false, price:170, img:'assets/google/chicken-starter.jpg', desc:'Crispy, spiced chicken starter — straight off the wok.' },
  { id:'tandoori-chicken', name:'Tandoori Chicken', cat:'starters', veg:false, price:340, half:180, icon:'🍗', desc:'Classic tandoori chicken with lemon & onion rings.' },
  { id:'chilli-paneer', name:'Chilli Paneer', cat:'starters', veg:true, price:190, icon:'🌶️', pop:7, desc:'Wok-tossed paneer in a chilli-garlic glaze — a bestseller.' },
  { id:'crispy-corn', name:'Crispy Corn', cat:'starters', veg:true, price:170, icon:'🌽', desc:'Golden-fried corn kernels tossed with spices.' },
  { id:'spring-rolls', name:'Veg Spring Rolls (4 pc)', cat:'starters', veg:true, price:150, icon:'🥢', desc:'Crisp rolls stuffed with glass noodles & veggies.' },

  /* Pizza */
  { id:'veg-pizza', name:'Veg Pizza', cat:'pizza', veg:true, price:160, img:'assets/google/pizza.jpg', pop:9, desc:'Cheese, capsicum, onion & our house tomato sauce on a fresh base.' },
  { id:'margherita', name:'Classic Margherita', cat:'pizza', veg:true, price:180, icon:'🍕', desc:'Simple, cheesy, perfect — mozzarella & fresh tomato sauce.' },
  { id:'paneer-pizza', name:'Paneer Tikka Pizza', cat:'pizza', veg:true, price:240, icon:'🍕', pop:8, desc:'Tikka-spiced paneer over a cheesy, saucy base.' },
  { id:'corn-pizza', name:'Corn & Cheese Pizza', cat:'pizza', veg:true, price:200, icon:'🌽', desc:'Sweet corn crumble with double cheese.' },
  { id:'chicken-pizza', name:'Chicken Pizza', cat:'pizza', veg:false, price:260, icon:'🍕', desc:'Seasoned chicken, onion & cheese on our hand-tossed base.' },

  /* Pasta, rolls, momos & burgers */
  { id:'white-pasta', name:'White Sauce Pasta', cat:'pasta', veg:true, price:170, img:'assets/google/pasta.jpg', pop:9, desc:'Creamy penne in white sauce with herbs & cheese.' },
  { id:'red-pasta', name:'Red Sauce Pasta', cat:'pasta', veg:true, price:170, icon:'🍝', desc:'Tangy tomato-arrabbiata penne.' },
  { id:'mix-pasta', name:'Mix Sauce Pasta', cat:'pasta', veg:true, price:190, icon:'🍝', desc:'Half red, half white — the best of both bowls.' },
  { id:'veg-momos', name:'Veg Momos — Steamed (8 pc)', cat:'pasta', veg:true, price:120, img:'assets/google/momos.jpg', pop:8, desc:'Steamed veg momos with fiery red chutney.' },
  { id:'veg-momos-fried', name:'Veg Momos — Fried (8 pc)', cat:'pasta', veg:true, price:140, icon:'🥟', desc:'Crisp-fried momos, same juicy veg filling.' },
  { id:'chicken-momos', name:'Chicken Momos (8 pc)', cat:'pasta', veg:false, price:150, icon:'🥟', desc:'Steamed chicken momos with red chutney.' },
  { id:'veg-roll', name:'Veg Roll', cat:'pasta', veg:true, price:90, icon:'🌯', desc:'Flaky paratha roll stuffed with spiced veg filling.' },
  { id:'egg-roll', name:'Egg Roll', cat:'pasta', veg:false, price:110, icon:'🌯', desc:'Paratha rolled around a masala omelette.' },
  { id:'chicken-roll', name:'Chicken Roll', cat:'pasta', veg:false, price:140, icon:'🌯', pop:6, desc:'Paratha roll with tandoori-style chicken strips.' },
  { id:'veg-burger', name:'Veg Burger', cat:'pasta', veg:true, price:90, icon:'🍔', desc:'Crunchy veg patty, tangy sauce, toasted bun.' },
  { id:'cheese-burger', name:'Cheese Burger', cat:'pasta', veg:true, price:130, icon:'🍔', desc:'Veg patty with a molten cheese slice.' },

  /* Chinese */
  { id:'hakka-veg', name:'Veg Hakka Chowmein', cat:'chinese', veg:true, price:110, img:'assets/google/hakka-noodles.jpg', pop:9, desc:'Wok-tossed hakka noodles with crunchy veggies.' },
  { id:'hakka-egg', name:'Egg Hakka Chowmein', cat:'chinese', veg:false, price:130, icon:'🍜', desc:'Hakka noodles tossed with seasoned egg.' },
  { id:'hakka-chicken', name:'Chicken Hakka Chowmein', cat:'chinese', veg:false, price:160, icon:'🍜', pop:7, desc:'Hakka noodles with chicken strips & spring onion.' },
  { id:'manchurian-veg', name:'Veg Manchurian', cat:'chinese', veg:true, price:170, half:110, img:'assets/google/manchurian.jpg', pop:10, desc:'Crisp veg manchurian balls in soy-garlic sauce, spring onion on top.' },
  { id:'manchurian-chicken', name:'Chicken Manchurian', cat:'chinese', veg:false, price:190, icon:'🍗', desc:'Chicken manchurian tossed in the signature sauce.' },
  { id:'chilli-potato', name:'Chilli Potato', cat:'chinese', veg:true, price:160, icon:'🥔', desc:'Crispy potato fingers in a spicy chilli glaze.' },
  { id:'chilli-chicken', name:'Chilli Chicken', cat:'chinese', veg:false, price:210, icon:'🌶️', desc:'Batter-fried chicken in chilli-soy wok sauce.' },
  { id:'schezwan-rice', name:'Veg Schezwan Fried Rice', cat:'chinese', veg:true, price:160, icon:'🍚', desc:'Spicy schezwan fried rice with veggies.' },

  /* Main course */
  { id:'dal-makhani', name:'Dal Makhani', cat:'main', veg:true, price:260, half:170, img:'assets/google/dal-makhani.jpg', pop:10, desc:'Slow-cooked black dal finished with cream & butter.' },
  { id:'butter-chicken', name:'Butter Chicken', cat:'main', veg:false, price:280, half:180, img:'assets/google/butter-chicken.jpg', pop:10, desc:'Our signature — chicken simmered in tomato makhani.' },
  { id:'shahi-paneer', name:'Shahi Paneer', cat:'main', veg:true, price:210, icon:'🧀', desc:'Rich, royal tomato-cashew gravy with soft paneer.' },
  { id:'paneer-butter-masala', name:'Paneer Butter Masala', cat:'main', veg:true, price:220, icon:'🍛', desc:'The everyday favourite — buttery, tangy, comforting.' },
  { id:'kadhai-paneer', name:'Kadhai Paneer', cat:'main', veg:true, price:220, icon:'🫑', desc:'Paneer with charred capsicum & kadhai masala.' },
  { id:'chicken-curry', name:'Chicken Curry (Home Style)', cat:'main', veg:false, price:250, icon:'🍗', desc:'Ghar-style chicken curry, just like home.' },
  { id:'mix-veg', name:'Mix Veg', cat:'main', veg:true, price:180, icon:'🥦', desc:'Seasonal sabzi cooked the home way.' },
  { id:'dal-tadka', name:'Dal Tadka', cat:'main', veg:true, price:160, icon:'🍲', desc:'Yellow dal with a ghee-garlic tadka.' },
  { id:'sarso-saag', name:'Sarso ka Saag + 3 Makki Roti', cat:'main', veg:true, price:320, half:250, icon:'🥬', desc:'Winter special — sarso ka saag with makki roti & white butter.' },

  /* Breads & rice */
  { id:'butter-roti', name:'Butter Roti (2 pc)', cat:'breads', veg:true, price:60, icon:'🫓', desc:'Tandoor-hot rotis brushed with butter.' },
  { id:'butter-naan', name:'Butter Naan', cat:'breads', veg:true, price:50, icon:'🫓', desc:'Pillowy naan from the clay oven.' },
  { id:'garlic-naan', name:'Garlic Naan', cat:'breads', veg:true, price:70, icon:'🧄', desc:'Garlic & coriander naan, buttered.' },
  { id:'jeera-rice', name:'Jeera Rice', cat:'breads', veg:true, price:140, icon:'🍚', desc:'Basmati rice tempered with cumin.' },
  { id:'veg-biryani', name:'Veg Biryani', cat:'breads', veg:true, price:180, icon:'🍛', desc:'Layered spiced biryani with raita.' },
  { id:'chicken-biryani', name:'Chicken Biryani', cat:'breads', veg:false, price:220, icon:'🍛', pop:7, desc:'Fragrant chicken biryani with mirchi ka salan.' },
  { id:'special-thali', name:'Special Thali', cat:'breads', veg:true, price:299, img:'assets/google/thali.jpg', pop:9, desc:'Dal, sabzi, roti, rice, salad, papad & sweet — a full meal on one plate.' },

  /* Shakes & cold coffee */
  { id:'cold-coffee', name:'Cold Coffee', cat:'shakes', veg:true, price:120, icon:'🧋', desc:'Blended cold coffee with ice cream.' },
  { id:'kitkat-shake', name:'KitKat Shake', cat:'shakes', veg:true, price:160, icon:'🍫', desc:'Chocolate wafer shake, extra thick.' },
  { id:'oreo-shake', name:'Oreo Shake', cat:'shakes', veg:true, price:160, icon:'🍪', desc:'Cookies-and-cream shake.' },
  { id:'mango-shake', name:'Mango Shake (Seasonal)', cat:'shakes', veg:true, price:140, icon:'🥭', desc:'Alphonso-style mango shake while the season lasts.' },
];

const COMBOS = [
  { id:'combo-family', name:'Special Family Combo', price:649, serves:'Serves 3–4',
    includes:['Butter Chicken or Shahi Paneer','Dal Makhani','Jeera Rice','4 Butter Naan','Veg Manchurian','Hakka Chowmein'],
    items:['butter-chicken','shahi-paneer','dal-makhani','jeera-rice','butter-naan','manchurian-veg','hakka-veg'] },
  { id:'combo-chinese', name:'Chinese Combo', price:225, serves:'Serves 1–2',
    includes:['Veg Hakka Chowmein','Veg Manchurian','Spring onion topping'],
    items:['hakka-veg','manchurian-veg'] },
  { id:'combo-dal', name:'Dal Combo', price:199, serves:'Serves 2',
    includes:['Dal Makhani','4 Butter Roti','Onion & lemon wedge'],
    items:['dal-makhani','butter-roti'] },
];

const ALL_ITEMS = {};
[...MENU, ...COMBOS.map(c => ({ id:c.id, name:c.name, price:c.price, veg:true, desc:c.includes.join(', ') }))].forEach(i => { ALL_ITEMS[i.id] = i; });

const PROMOS = {
  WELCOME10: { pct: 10, label: 'WELCOME10' },
  STUDENT15: { pct: 15, label: 'STUDENT15' },
};
const SIGNATURE_IDS = ['butter-chicken', 'paneer-tikka', 'manchurian-veg', 'veg-pizza'];
const PHONE = '919667979713';
const CART_KEY = 'second-house-kitchen-cart-v1';

/* ---------------- helpers ---------------- */
const $  = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const fmt = n => '₹' + Math.round(n).toLocaleString('en-IN');
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const itemOf = id => ALL_ITEMS[id];
const priceFor = (item, variant) => (variant === 'Half' && item.half) ? item.half : item.price;

let toastTimer = null;
function showToast(msg){
  const t = $('#toast'); if(!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2400);
}

function copyTextFallback(text, done){
  try {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    document.execCommand('copy');
    ta.remove();
  } catch(e){ /* clipboard unavailable — still confirm to the user */ }
  if (done) done();
}

/* ---------------- cart state ---------------- */
let cart = {};            /* key `${id}__${variant}` -> {id, variant, qty} */
let appliedPromo = null;  /* promo code or null */
try {
  const saved = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
  if (saved && typeof saved === 'object') cart = saved;
} catch(e){ /* storage unavailable — cart still works in-memory */ }

const cartKey = (id, variant) => id + '__' + variant;
const qtyInCart = (id, variant) => (cart[cartKey(id, variant)] || {}).qty || 0;
const cartEntries = () => Object.values(cart).filter(e => e.qty > 0 && itemOf(e.id));
const cartItemCount = () => cartEntries().reduce((s,e) => s + e.qty, 0);

function persistCart(){
  try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch(e){}
}
function totals(){
  const subtotal = cartEntries().reduce((s,e) => s + priceFor(itemOf(e.id), e.variant) * e.qty, 0);
  const discount = appliedPromo ? Math.round(subtotal * PROMOS[appliedPromo].pct / 100) : 0;
  const gst = Math.round((subtotal - discount) * 0.05);
  return { subtotal, discount, gst, total: subtotal - discount + gst };
}

function controlHTML(item, variant){
  const qty = qtyInCart(item.id, variant);
  if (qty === 0) return `<button type="button" class="add-btn" data-add="${item.id}" data-variant="${variant}" aria-label="Add ${esc(item.name)} to cart">+ ADD</button>`;
  const k = cartKey(item.id, variant);
  return `<span class="qty-ctrl" role="group" aria-label="Quantity for ${esc(item.name)}">
    <button type="button" class="qty-btn" data-dec="${k}" aria-label="Decrease quantity">−</button>
    <span class="qty-num">${qty}</span>
    <button type="button" class="qty-btn" data-inc="${k}" aria-label="Increase quantity">+</button></span>`;
}
function refreshControlsFor(id){
  const item = itemOf(id); if(!item) return;
  $$(`[data-action-for="${id}"]`).forEach(wrap => {
    const variant = wrap.dataset.variant || 'Full';
    wrap.innerHTML = controlHTML(item, variant);
  });
}
/* Every card that shows this item (menu, signature, popular, combos, gallery) */
function refreshItem(id){ refreshControlsFor(id); }

function setQty(id, variant, qty){
  const k = cartKey(id, variant);
  if (qty <= 0) delete cart[k];
  else cart[k] = { id, variant, qty };
  persistCart();
  renderCart();
  refreshItem(id);
}
function addToCart(id, variant){
  variant = variant || 'Full';
  setQty(id, variant, qtyInCart(id, variant) + 1);
  const item = itemOf(id);
  showToast(`Added ${item.name}${item.half ? ' (' + variant + ')' : ''} · ${fmt(priceFor(item, variant))}`);
}

function renderCart(){
  const entries = cartEntries();
  const count = cartItemCount();
  const t = totals();
  const setText = (sel, v) => { const e = $(sel); if (e) e.textContent = v; };
  const toggle = (sel, cls, force) => { const e = $(sel); if (e) e.classList.toggle(cls, force); };

  setText('#cartCount', count);
  setText('#drawerCount', count ? `(${count} item${count > 1 ? 's' : ''})` : '');

  const box = $('#cartItems');
  if (box) box.innerHTML = entries.map(e => {
    const item = itemOf(e.id), k = cartKey(e.id, e.variant), unit = priceFor(item, e.variant);
    return `<div class="cart-line">
      <div class="cart-line-info">
        <div class="cart-line-name">${esc(item.name)}</div>
        <div class="cart-line-variant">${item.half ? e.variant + ' plate · ' : ''}${fmt(unit)} each</div>
      </div>
      <span class="qty-ctrl">
        <button type="button" class="qty-btn" data-dec="${k}" aria-label="Decrease">−</button>
        <span class="qty-num">${e.qty}</span>
        <button type="button" class="qty-btn" data-inc="${k}" aria-label="Increase">+</button>
      </span>
      <span class="line-price">${fmt(unit * e.qty)}</span>
    </div>`;
  }).join('');

  toggle('#cartEmpty', 'hidden', count > 0);
  toggle('#clearCartBtn', 'hidden', count === 0);
  setText('#billSub', fmt(t.subtotal));
  setText('#billGst', fmt(t.gst));
  toggle('#billDiscRow', 'hidden', !appliedPromo || t.discount === 0);
  if (appliedPromo) { setText('#promoName', '(' + PROMOS[appliedPromo].label + ')'); setText('#billDisc', '−' + fmt(t.discount)); }
  setText('#billTotal', fmt(t.total));

  const checkoutBtn = $('#checkoutBtn');
  if (checkoutBtn) {
    checkoutBtn.disabled = count === 0;
    checkoutBtn.style.opacity = count ? '1' : '.5';
    checkoutBtn.style.pointerEvents = count ? 'auto' : 'none';
  }

  const fc = $('#floatCart');
  if (fc) {
    const drawer = $('#cartDrawer');
    fc.classList.toggle('hidden', count === 0 || (drawer && drawer.classList.contains('open')));
  }
  setText('#floatCartTotal', fmt(t.total));
}

/* ---------------- drawer open/close ---------------- */
function openCart(){
  const d = $('#cartDrawer'); if (!d) return;
  d.classList.add('open');
  d.setAttribute('aria-hidden', 'false');
  const o = $('#overlay'); if (o) o.classList.remove('hidden');
  const fc = $('#floatCart'); if (fc) fc.classList.add('hidden');
  document.body.classList.add('no-scroll');
}
function closeCart(){
  const d = $('#cartDrawer');
  if (d) { d.classList.remove('open'); d.setAttribute('aria-hidden', 'true'); }
  const o = $('#overlay'); if (o) o.classList.add('hidden');
  document.body.classList.remove('no-scroll');
  renderCart();
}
window.closeCart = closeCart;

/* ---------------- menu rendering ---------------- */
const state = { q: '', vegOnly: false, sort: 'popular', cat: 'all' };

function cardActionHTML(item, variant){
  return `<div data-action-for="${item.id}" data-variant="${variant || 'Full'}">${controlHTML(item, variant || 'Full')}</div>`;
}
function variantRowHTML(item){
  if (!item.half) return '';
  return `<div class="variant-row" role="group" aria-label="Choose size">
    <button type="button" class="variant-btn active" data-variant-btn="Full">Full · ${fmt(item.price)}</button>
    <button type="button" class="variant-btn" data-variant-btn="Half">Half · ${fmt(item.half)}</button></div>`;
}
function menuCardHTML(item){
  const dishUrl = 'dish.html?id=' + encodeURIComponent(item.id);
  const media = item.img
    ? `<a class="card-media" href="${dishUrl}" aria-label="View ${esc(item.name)}"><img class="menu-card-img" src="${item.img}" alt="${esc(item.name)}" loading="lazy"></a>`
    : `<a class="card-media" href="${dishUrl}" aria-label="View ${esc(item.name)}"><div class="menu-card-noimg" aria-hidden="true">${item.icon || '🍽️'}</div></a>`;
  return `<article class="menu-card" data-item-root="${item.id}" data-variant="Full">
    ${media}
    <div class="menu-card-body">
      <div class="menu-name-row">
        <h3 class="menu-card-name"><a class="dish-link" href="${dishUrl}">${esc(item.name)}</a></h3>
        <span class="veg-badge${item.veg ? '' : ' nonveg'}" title="${item.veg ? 'Vegetarian' : 'Non-vegetarian'}" aria-label="${item.veg ? 'Vegetarian' : 'Non-vegetarian'}"></span>
      </div>
      ${item.pop ? '<span class="popular-tag">★ POPULAR</span>' : ''}
      <p class="menu-desc">${esc(item.desc || '')}</p>
      ${variantRowHTML(item)}
      <div class="menu-card-foot">
        <span class="price" data-price>${fmt(item.price)}</span>
        ${cardActionHTML(item, 'Full')}
      </div>
    </div></article>`;
}

function filteredMenu(){
  const q = state.q.trim().toLowerCase();
  let list = MENU.filter(item => {
    if (state.cat !== 'all' && item.cat !== state.cat) return false;
    if (state.vegOnly && !item.veg) return false;
    if (q) {
      const hay = `${item.name} ${item.desc || ''} ${item.cat}`.toLowerCase();
      if (!q.split(/\s+/).every(w => hay.includes(w))) return false;
    }
    return true;
  });
  switch (state.sort) {
    case 'low':  list.sort((a,b) => a.price - b.price); break;
    case 'high': list.sort((a,b) => b.price - a.price); break;
    case 'az':   list.sort((a,b) => a.name.localeCompare(b.name)); break;
    default:     list.sort((a,b) => (b.pop || 0) - (a.pop || 0) || a.name.localeCompare(b.name));
  }
  return list;
}

function renderMenu(){
  const grid = $('#menuGrid'); if (!grid) return;
  const list = filteredMenu();
  grid.innerHTML = list.map(menuCardHTML).join('');
  const empty = $('#emptyState'); if (empty) empty.classList.toggle('hidden', list.length > 0);
  const rc = $('#resultCount');
  if (rc) rc.textContent = list.length
    ? `Showing ${list.length} dish${list.length > 1 ? 'es' : ''}${state.cat !== 'all' ? ' in ' + catLabel(state.cat) : ''}${state.vegOnly ? ' · veg only' : ''}${state.q ? ` · “${state.q}”` : ''}`
    : '';
}

function clearFilters(){
  state.q = ''; state.vegOnly = false; state.sort = 'popular'; state.cat = 'all';
  const si = $('#searchInput'); if (si) si.value = '';
  const sc = $('#searchClear'); if (sc) sc.classList.add('hidden');
  const vt = $('#vegToggle'); if (vt) { vt.classList.remove('on'); vt.setAttribute('aria-pressed', 'false'); }
  const ss = $('#sortSelect'); if (ss) ss.value = 'popular';
  renderCatTabs(); renderMenu();
}
window.clearFilters = clearFilters;

function renderCatTabs(){
  const tabs = $('#catTabs'); if (!tabs) return;
  tabs.innerHTML = CATEGORIES.map(c => {
    const n = c.id === 'all' ? MENU.length : MENU.filter(i => i.cat === c.id).length;
    return `<button type="button" role="tab" class="cat-tab${state.cat === c.id ? ' active' : ''}" data-cat="${c.id}" aria-selected="${state.cat === c.id}">${esc(c.label)} · ${n}</button>`;
  }).join('');
}

/* ---------------- signature / popular / combos / dish gallery ---------------- */
function renderSignature(){
  const grid = $('#signatureGrid'); if (!grid) return;
  grid.innerHTML = SIGNATURE_IDS.map(id => {
    const item = itemOf(id);
    return `<article class="sig-card" data-item-root="${id}" data-variant="Full">
      <a class="card-media" href="dish.html?id=${item.id}" aria-label="View ${esc(item.name)}"><img src="${item.img}" alt="${esc(item.name)}" loading="lazy"></a>
      <div class="sig-body">
        <h3><a class="dish-link" href="dish.html?id=${item.id}">${esc(item.name)}</a></h3><p>${esc(item.desc || '')}</p>
        <div class="sig-foot"><span class="price">${fmt(item.price)}${item.half ? ' +' : ''}</span>${cardActionHTML(item, 'Full')}</div>
      </div></article>`;
  }).join('');
}

function renderPopular(){
  const row = $('#popularRow'); if (!row) return;
  const items = [...MENU].filter(i => i.pop).sort((a,b) => b.pop - a.pop).slice(0, 8);
  row.innerHTML = items.map(item => {
    const dishUrl = 'dish.html?id=' + encodeURIComponent(item.id);
    const media = item.img
      ? `<a class="card-media" href="${dishUrl}" aria-label="View ${esc(item.name)}"><img src="${item.img}" alt="${esc(item.name)}" loading="lazy"></a>`
      : `<a class="card-media" href="${dishUrl}" aria-label="View ${esc(item.name)}"><div class="menu-card-noimg" style="height:110px" aria-hidden="true">${item.icon || '🍽️'}</div></a>`;
    return `<article class="pop-card" data-item-root="${item.id}" data-variant="Full">
      ${media}
      <div class="pop-body"><h4><a class="dish-link" href="${dishUrl}">${esc(item.name)}</a></h4>
        <div class="pop-foot"><span class="price">${fmt(item.price)}${item.half ? ' +' : ''}</span>${cardActionHTML(item, 'Full')}</div>
      </div></article>`;
  }).join('');
}

function renderCombos(){
  const grid = $('#comboGrid'); if (!grid) return;
  grid.innerHTML = COMBOS.map(c => `
    <article class="combo-card" data-item-root="${c.id}" data-variant="Full">
      <h3><a class="dish-link" href="dish.html?id=${c.id}">${esc(c.name)}</a></h3>
      <div class="combo-price">${fmt(c.price)} <small>· ${esc(c.serves)}</small></div>
      <ul class="combo-includes">${c.includes.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
      ${cardActionHTML(ALL_ITEMS[c.id], 'Full')}
    </article>`).join('');
}

function renderDishGallery(){
  const grid = $('#dishGalleryGrid'); if (!grid) return;
  const items = MENU.filter(i => i.img);
  grid.innerHTML = items.map(item => {
    const dishUrl = 'dish.html?id=' + encodeURIComponent(item.id);
    return `<article class="dish-card" data-item-root="${item.id}" data-variant="Full">
      <a class="card-media" href="${dishUrl}" aria-label="View ${esc(item.name)}"><img src="${item.img}" alt="${esc(item.name)}" loading="lazy"></a>
      <div class="dish-body"><h4><a class="dish-link" href="${dishUrl}">${esc(item.name)}</a></h4>
        <div class="dish-foot"><span class="price">${fmt(item.price)}${item.half ? ' +' : ''}</span>${cardActionHTML(item, 'Full')}</div>
      </div></article>`;
  }).join('');
}

/* ---------------- slideshow & marquee ---------------- */
function initSlideshow(){
  const slides = $$('.hero-slide'), dotsBox = $('#slideDots');
  if (!slides.length) return;
  let idx = 0, timer = null;
  if (dotsBox) slides.forEach((_, i) => {
    const d = document.createElement('button');
    d.className = 'slide-dot' + (i === 0 ? ' active' : '');
    d.setAttribute('aria-label', 'Show dish photo ' + (i + 1));
    d.addEventListener('click', () => { go(i); restart(); });
    dotsBox.appendChild(d);
  });
  const dots = $$('.slide-dot');
  function go(i){
    idx = (i + slides.length) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('active', j === idx));
    dots.forEach((d, j) => d.classList.toggle('active', j === idx));
  }
  function restart(){
    clearInterval(timer);
    if (typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(() => go(idx + 1), 4000);
  }
  const show = $('#slideshow');
  if (show) {
    show.addEventListener('mouseenter', () => clearInterval(timer));
    show.addEventListener('mouseleave', restart);
    show.addEventListener('focusin', () => clearInterval(timer));
    show.addEventListener('focusout', restart);
  }
  restart();
}
function initMarquee(){
  const words = ['Butter Chicken','Paneer Tikka','Dal Makhani','Hakka Chowmein','Manchurian','Fresh Pizza','Steamed Momos','White Sauce Pasta','Sarso ka Saag','Cold Coffee','Special Thali','Free Home Delivery'];
  const group = `<span>${words.join(' ✦ ')}</span>`;
  const track = $('#marqueeTrack');
  if (track) track.innerHTML = group + group.replace('<span>', '<span aria-hidden="true">');
}

/* ---------------- open-now (IST: 8:00 AM – 12:30 AM) ---------------- */
function updateOpenStatus(){
  const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
  const mins = now.getHours() * 60 + now.getMinutes();
  const open = mins >= 8 * 60 || mins < 30;
  const label = open ? 'Open now · till 12:30 AM' : 'Closed · opens 8:00 AM';
  ['Hero', 'Visit'].forEach(sfx => {
    const dot = $('#openDot' + sfx), txt = $('#openStatus' + sfx);
    if (dot) dot.classList.toggle('closed', !open);
    if (txt) txt.textContent = label;
  });
}

/* ---------------- checkout ---------------- */
const checkout = { type: 'delivery', pay: 'upi' };
const PAY_LABELS = { upi:'UPI', card:'Card', netbanking:'Net Banking', wallet:'Wallet', cod:'Cash on Delivery', counter:'Pay at Restaurant' };

function billHTML(t){
  return `<div><span>Subtotal</span><strong>${fmt(t.subtotal)}</strong></div>
    ${t.discount ? `<div class="bill-discount"><span>Discount (${esc(PROMOS[appliedPromo].label)})</span><strong>−${fmt(t.discount)}</strong></div>` : ''}
    <div><span>GST (5%)</span><strong>${fmt(t.gst)}</strong></div>
    <div><span>${checkout.type === 'pickup' ? 'Pickup' : 'Delivery'}</span><strong class="free">FREE</strong></div>
    <div class="bill-total"><span>To Pay</span><strong>${fmt(t.total)}</strong></div>`;
}
function renderSummary(){
  if (!$('#summaryItems')) return;
  const t = totals();
  $('#summaryItems').innerHTML = cartEntries().map(e => {
    const item = itemOf(e.id);
    return `<div class="summary-line"><span>${esc(item.name)}${item.half ? ' (' + e.variant + ')' : ''} × ${e.qty}</span><span>${fmt(priceFor(item, e.variant) * e.qty)}</span></div>`;
  }).join('');
  const sb = $('#summaryBill'); if (sb) sb.innerHTML = billHTML(t);
  const qa = $('#qrAmount'); if (qa) qa.textContent = fmt(t.total);
  const ca = $('#codAmount'); if (ca) ca.textContent = fmt(t.total);
  const pb = $('#payBtnAmount'); if (pb) pb.textContent = fmt(t.total);
  drawDemoQR(t.total);
}

function drawDemoQR(amount){
  const cv = $('#upiQr'); if (!cv) return;
  const ctx = cv.getContext('2d'); if (!ctx) return;
  const S = cv.width, N = 25, cell = S / N;
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, S, S);
  let seed = 2166136261;
  const str = `upi://pay?pa=secondhousekitchen@upi&pn=Second%20House%20Kitchen&am=${(amount).toFixed(2)}&cu=INR`;
  for (const ch of str) { seed ^= ch.charCodeAt(0); seed = Math.imul(seed, 16777619); }
  const rnd = () => { seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5; seed >>>= 0; return seed / 4294967295; };
  ctx.fillStyle = '#111';
  const finder = (x, y) => { ctx.fillRect(x*cell, y*cell, 7*cell, 7*cell); ctx.fillStyle = '#fff'; ctx.fillRect((x+1)*cell, (y+1)*cell, 5*cell, 5*cell); ctx.fillStyle = '#111'; ctx.fillRect((x+2)*cell, (y+2)*cell, 3*cell, 3*cell); };
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const inFinder = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
    if (!inFinder && rnd() > 0.52) ctx.fillRect(x * cell, y * cell, cell, cell);
  }
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
}
function setPayMethod(method){
  checkout.pay = method;
  $$('#payMethods .pay-method').forEach(el => {
    const active = el.dataset.method === method;
    el.classList.toggle('active', active);
    const r = el.querySelector('input[type=radio]'); if (r) r.checked = active;
  });
  ['upi','card','netbanking','wallet','cod','counter'].forEach(m => {
    const f = $('#fields-' + m); if (f) f.classList.toggle('hidden', m !== method);
  });
  if (method === 'upi') drawDemoQR(totals().total);
}
function setOrderType(type){
  checkout.type = type;
  $$('#orderTypeSeg .seg-btn').forEach(b => b.classList.toggle('active', b.dataset.type === type));
  const af = $('#addressField'); if (af) af.classList.toggle('hidden', type === 'pickup');
  renderSummary();
}

function openCheckoutModal(){
  if (!cartItemCount()) { showToast('Your cart is empty — add something tasty first.'); return; }
  if (!$('#checkoutModal')) {
    /* Sub-pages don't carry the checkout modal — hand off to the home page checkout. */
    try { sessionStorage.setItem('shk-open-checkout', '1'); } catch(e){}
    location.href = 'index.html';
    return;
  }
  closeCart();
  setPayMethod(checkout.pay);
  renderSummary();
  $('#checkoutModal').classList.remove('hidden');
  document.body.classList.add('no-scroll');
}

function closeCheckoutModal(){
  const m = $('#checkoutModal'); if (m) m.classList.add('hidden');
  document.body.classList.remove('no-scroll');
}

function showFormError(msg){
  const el = $('#formError');
  el.textContent = msg; el.classList.remove('hidden');
  el.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
function normalizePhone(raw){
  let d = String(raw || '').replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return d;
}
function cardBrand(num){
  const d = num.replace(/\D/g, '');
  if (/^4/.test(d)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard';
  if (/^(60|65|81|82|508)/.test(d)) return 'RuPay';
  if (/^3[47]/.test(d)) return 'Amex';
  return '';
}
function placeOrder(ev){
  ev.preventDefault();
  if (!$('#checkoutForm')) return;
  const t = totals();
  if (!cartItemCount()) return showFormError('Your cart is empty.');

  const name = $('#fName').value.trim();
  const phone = normalizePhone($('#fPhone').value);
  const address = $('#fAddress').value.trim();
  const note = $('#fNote').value.trim();
  const err = $('#formError'); err.classList.add('hidden');

  if (name.length < 3) return showFormError('Please enter your name.');
  if (!/^[6-9]\d{9}$/.test(phone)) return showFormError('Please enter a valid 10-digit mobile number.');
  if (checkout.type === 'delivery' && address.length < 12) return showFormError('Please enter your full delivery address with a landmark.');

  let payDetail = '';
  if (checkout.pay === 'upi') {
    const upiId = $('#upiId').value.trim();
    if (!/^[a-zA-Z0-9._-]{2,}@[a-zA-Z]{2,}$/.test(upiId)) return showFormError('Enter a valid UPI ID (e.g. yourname@okaxis) — or choose Cash on Delivery.');
    payDetail = 'UPI ID: ' + upiId;
  } else if (checkout.pay === 'card') {
    const num = $('#cardNum').value.replace(/\D/g, '');
    const exp = $('#cardExp').value.trim(), cvv = $('#cardCvv').value.replace(/\D/g, '');
    if (num.length < 15 || num.length > 16) return showFormError('Please enter a valid 16-digit card number.');
    const m = exp.match(/^(\d{2})\/(\d{2})$/);
    if (!m || +m[1] < 1 || +m[1] > 12) return showFormError('Enter card expiry as MM/YY.');
    const now = new Date(); const expDate = new Date(2000 + +m[2], +m[1]);
    if (expDate <= now) return showFormError('This card has expired.');
    if (cvv.length !== 3) return showFormError('Enter the 3-digit CVV on the back of your card.');
    payDetail = `${cardBrand(num) || 'Card'} ending ${num.slice(-4)}`;
  } else if (checkout.pay === 'netbanking') {
    const bank = $('#bankSelect').value;
    if (!bank) return showFormError('Please choose your bank.');
    payDetail = 'Net Banking · ' + bank;
  } else if (checkout.pay === 'wallet') {
    const wallet = $('#walletSelect').value;
    const mob = normalizePhone($('#walletMobile').value);
    if (!wallet) return showFormError('Please choose a wallet.');
    if (!/^[6-9]\d{9}$/.test(mob)) return showFormError('Enter the 10-digit mobile number linked to your wallet.');
    payDetail = `${wallet} · ${mob}`;
  }

  /* --- success path (demo payment simulation) --- */
  const proc = $('#processingModal');
  $('#processingText').textContent =
    checkout.pay === 'cod' || checkout.pay === 'counter'
      ? 'Placing your order…'
      : `Processing ${PAY_LABELS[checkout.pay]} payment…`;
  proc.classList.remove('hidden');

  const itemsCopy = cartEntries().map(e => ({ ...e }));
  const orderId = 'SHK' + Math.floor(1000 + Math.random() * 9000);
  const lines = itemsCopy.map(e => {
    const item = itemOf(e.id);
    return `${item.name}${item.half ? ' (' + e.variant + ')' : ''} x${e.qty} — ${fmt(priceFor(item, e.variant) * e.qty)}`;
  });

  setTimeout(() => {
    proc.classList.add('hidden');
    closeCheckoutModal();
    $('#orderIdText').textContent = orderId;
    const successPayText =
      checkout.pay === 'cod' ? `Please keep ${fmt(t.total)} ready — cash or UPI on delivery.` :
      checkout.pay === 'counter' ? `Please pay ${fmt(t.total)} at the counter when you pick up.` :
      `Payment of ${fmt(t.total)} via ${PAY_LABELS[checkout.pay]} received (demo).`;
    $('#successMsg').textContent =
      checkout.type === 'delivery'
        ? `${successPayText} Your food will reach you in approx. 35–45 mins.`
        : `${successPayText} Your order will be ready for pickup in approx. 20 mins.`;

    $('#successSummary').innerHTML =
      itemsCopy.map(e => {
        const item = itemOf(e.id);
        return `<div class="summary-line"><span>${esc(item.name)}${item.half ? ' (' + e.variant + ')' : ''} × ${e.qty}</span><span>${fmt(priceFor(item, e.variant) * e.qty)}</span></div>`;
      }).join('') +
      billHTML(t) +
      `<div class="summary-line"><span>Payment</span><span>${esc(PAY_LABELS[checkout.pay])}${payDetail ? ' · ' + esc(payDetail) : ''}</span></div>` +
      (checkout.type === 'delivery' ? `<div class="summary-line"><span>Deliver to</span><span>${esc(name)} · ${esc(phone)}</span></div>` : `<div class="summary-line"><span>Pickup by</span><span>${esc(name)} · ${esc(phone)}</span></div>`);

    /* WhatsApp hand-off with the full order text */
    const waText =
      `Hi Second House Kitchen! New order ${orderId}\n` +
      lines.map(l => '• ' + l).join('\n') +
      `\nSubtotal ${fmt(t.subtotal)}${t.discount ? ` · Discount −${fmt(t.discount)}` : ''} · GST ${fmt(t.gst)} · FREE delivery\nTotal: ${fmt(t.total)}\n` +
      `Payment: ${PAY_LABELS[checkout.pay]}${payDetail ? ' (' + payDetail + ')' : ''}\n` +
      `${checkout.type === 'delivery' ? 'Delivery address: ' + address : 'Pickup order'}\nName: ${name} · Mobile: ${phone}` +
      (note ? `\nNote: ${note}` : '');
    const waBtn = $('#whatsOrderBtn');
    waBtn.href = `https://wa.me/${PHONE}?text=${encodeURIComponent(waText)}`;
    waBtn.classList.remove('hidden');

    /* tracker animation */
    const s2 = $('#trackStep2'), s3 = $('#trackStep3'), l1 = $('#trackLine1'), l2 = $('#trackLine2');
    [s2, s3].forEach(s => s && s.classList.remove('active'));
    if (l1) l1.style.width = '0%'; if (l2) l2.style.width = '0%';
    setTimeout(() => { s2 && s2.classList.add('active'); if (l1) l1.style.width = '100%'; }, 1300);
    setTimeout(() => { s3 && s3.classList.add('active'); if (l2) l2.style.width = '100%'; }, 2900);

    $('#successModal').classList.remove('hidden');
    document.body.classList.add('no-scroll');

    /* clear cart after capturing the order */
    cart = {}; appliedPromo = null;
    $('#promoInput').value = ''; $('#promoMsg').textContent = '';
    persistCart(); renderCart();
    MENU.concat(COMBOS).forEach(i => refreshItem(i.id));
    $('#checkoutForm').reset();
    setPayMethod('upi'); setOrderType('delivery');
  }, 1800);
}

/* ---------------- lightbox ---------------- */
function openLightbox(imgEl){
  const item = imgEl.closest('.gallery-item');
  if (!item) return;
  $('#lightboxImg').src = item.dataset.full || imgEl.src;
  $('#lightboxTitle').textContent = item.dataset.title || imgEl.alt || '';
  $('#lightbox').classList.remove('hidden');
  document.body.classList.add('no-scroll');
}
function closeLightbox(){
  const lb = $('#lightbox'); if (lb) lb.classList.add('hidden');
  const d = $('#cartDrawer');
  if (!d || !d.classList.contains('open')) document.body.classList.remove('no-scroll');
}

/* ---------------- events ---------------- */
document.addEventListener('click', ev => {
  const add = ev.target.closest('[data-add]');
  if (add) { addToCart(add.dataset.add, add.dataset.variant || 'Full'); return; }

  const inc = ev.target.closest('[data-inc]');
  if (inc) { const e = cart[inc.dataset.inc]; if (e) setQty(e.id, e.variant, e.qty + 1); return; }

  const dec = ev.target.closest('[data-dec]');
  if (dec) { const e = cart[dec.dataset.dec]; if (e) setQty(e.id, e.variant, e.qty - 1); return; }

  const cp = ev.target.closest('.copy-address-btn');
  if (cp) {
    const addrEl = $('#addressText');
    const txt = (cp.dataset.copy || (addrEl && addrEl.textContent) || 'C-4, Plot 7, Ground Floor, Guru Nanak Pura, Opposite V3S Mall, Laxmi Nagar, New Delhi — 110092').trim();
    const done = () => showToast('Address copied — see you soon!');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done).catch(() => copyTextFallback(txt, done));
    else copyTextFallback(txt, done);
    return;
  }

  const vb = ev.target.closest('[data-variant-btn]');
  if (vb) {
    const root = vb.closest('[data-item-root]');
    if (root) {
      const item = itemOf(root.dataset.itemRoot), variant = vb.dataset.variantBtn;
      root.dataset.variant = variant;
      root.querySelectorAll('[data-variant-btn]').forEach(b => b.classList.toggle('active', b === vb));
      const priceEl = root.querySelector('[data-price]');
      if (priceEl) priceEl.textContent = fmt(priceFor(item, variant));
      const wrap = root.querySelector('[data-action-for]');
      if (wrap) { wrap.dataset.variant = variant; wrap.innerHTML = controlHTML(item, variant); }
    }
    return;
  }

  const tab = ev.target.closest('[data-cat]');
  if (tab) { state.cat = tab.dataset.cat; renderCatTabs(); renderMenu(); return; }

  const tile = ev.target.closest('[data-goto-cat]');
  if (tile) {
    state.cat = tile.dataset.gotoCat;
    renderCatTabs(); renderMenu();
    $('#menu').scrollIntoView({ behavior: 'smooth' });
    return;
  }

  const seg = ev.target.closest('#orderTypeSeg .seg-btn');
  if (seg) { setOrderType(seg.dataset.type); return; }

  const pm = ev.target.closest('.pay-method');
  if (pm) { setPayMethod(pm.dataset.method); return; }

  if (ev.target.closest('[data-close-checkout]')) { closeCheckoutModal(); return; }
  if (ev.target.closest('[data-close-success]')) {
    $('#successModal').classList.add('hidden');
    document.body.classList.remove('no-scroll');
    return;
  }

  const g = ev.target.closest('.gallery-item');
  if (g) { openLightbox(g.querySelector('img') || g); return; }
});

document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape') {
    closeLightbox();
    const sm = $('#successModal'), cm = $('#checkoutModal');
    if (sm && !sm.classList.contains('hidden')) { sm.classList.add('hidden'); document.body.classList.remove('no-scroll'); }
    else if (cm && !cm.classList.contains('hidden')) closeCheckoutModal();
    else closeCart();
  }
  const typing = /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName);
  if (ev.key === '/' && !typing) {
    ev.preventDefault();
    const si = $('#searchInput');
    if (si) { si.focus(); const m = $('#menu'); if (m) m.scrollIntoView({ behavior: 'smooth' }); }
  }
});

function bindEvents(){
  const on = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };

  on($('#hamburger'), 'click', e => {
    const nav = $('#mainNav'); if (!nav) return;
    const open = nav.classList.toggle('open');
    e.currentTarget.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  $$('#mainNav a').forEach(a => a.addEventListener('click', () => {
    const nav = $('#mainNav'); if (nav) nav.classList.remove('open');
    const h = $('#hamburger'); if (h) h.setAttribute('aria-expanded', 'false');
  }));

  on($('#cartOpenBtn'), 'click', openCart);
  on($('#floatCart'), 'click', openCart);
  on($('#cartClose'), 'click', closeCart);
  on($('#overlay'), 'click', closeCart);
  on($('#clearCartBtn'), 'click', () => {
    cart = {}; appliedPromo = null;
    const pi = $('#promoInput'); if (pi) pi.value = '';
    const pm = $('#promoMsg'); if (pm) pm.textContent = '';
    persistCart(); renderCart();
    MENU.concat(COMBOS).forEach(i => refreshItem(i.id));
    showToast('Cart cleared.');
  });
  const applyPromo = () => {
    const input = $('#promoInput'), msg = $('#promoMsg');
    if (!input || !msg) return;
    const code = input.value.trim().toUpperCase();
    if (!code) { msg.textContent = ''; return; }
    if (PROMOS[code]) {
      appliedPromo = code;
      msg.className = 'promo-msg ok';
      msg.textContent = `✓ ${PROMOS[code].label} applied — ${PROMOS[code].pct}% off your subtotal.`;
    } else {
      appliedPromo = null;
      msg.className = 'promo-msg err';
      msg.textContent = 'That code is not valid. Try WELCOME10.';
    }
    renderCart();
  };
  on($('#promoApply'), 'click', applyPromo);
  on($('#promoInput'), 'keydown', e => { if (e.key === 'Enter') { e.preventDefault(); applyPromo(); } });

  on($('#checkoutBtn'), 'click', openCheckoutModal);
  on($('#checkoutForm'), 'submit', placeOrder);

  let searchTimer = null;
  on($('#searchInput'), 'input', e => {
    const sc = $('#searchClear'); if (sc) sc.classList.toggle('hidden', !e.target.value);
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => { state.q = e.target.value; renderMenu(); }, 150);
  });
  on($('#searchClear'), 'click', () => {
    const si = $('#searchInput'); if (si) { si.value = ''; si.focus(); }
    state.q = '';
    const sc = $('#searchClear'); if (sc) sc.classList.add('hidden');
    renderMenu();
  });
  on($('#vegToggle'), 'click', e => {
    state.vegOnly = !state.vegOnly;
    e.currentTarget.classList.toggle('on', state.vegOnly);
    e.currentTarget.setAttribute('aria-pressed', state.vegOnly ? 'true' : 'false');
    renderMenu();
  });
  on($('#sortSelect'), 'change', e => { state.sort = e.target.value; renderMenu(); });

  on($('#cardNum'), 'input', e => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = d.replace(/(.{4})/g, '$1 ').trim();
    const b = $('#cardBrand'); if (b) b.textContent = cardBrand(d);
  });
  on($('#cardExp'), 'input', e => {
    const d = e.target.value.replace(/\D/g, '').slice(0, 4);
    e.target.value = d.length > 2 ? d.slice(0,2) + '/' + d.slice(2) : d;
  });
  on($('#cardCvv'), 'input', e => { e.target.value = e.target.value.replace(/\D/g, '').slice(0,3); });

  on($('#lightboxClose'), 'click', closeLightbox);
  const lb = $('#lightbox');
  on(lb, 'click', e => { if (e.target === e.currentTarget) closeLightbox(); });

  window.addEventListener('scroll', () => {
    const bt = $('#backTop'); if (bt) bt.classList.toggle('show', window.scrollY > 600);
  }, { passive: true });
  on($('#backTop'), 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------- reveal on scroll ---------------- */
function initReveal(){
  const els = $$('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.08 });
  els.forEach(el => io.observe(el));
}

/* ---------------- shared API for sub-pages ---------------- */
function setMenuState(patch){
  Object.assign(state, patch || {});
  const si = $('#searchInput'); if (si) si.value = state.q || '';
  const sc = $('#searchClear'); if (sc) sc.classList.toggle('hidden', !state.q);
  const vt = $('#vegToggle'); if (vt) { vt.classList.toggle('on', !!state.vegOnly); vt.setAttribute('aria-pressed', state.vegOnly ? 'true' : 'false'); }
  const ss = $('#sortSelect'); if (ss) ss.value = state.sort;
  renderCatTabs(); renderMenu();
}
window.SHK = {
  MENU, CATEGORIES, COMBOS, ALL_ITEMS,
  itemOf, priceFor, fmt, esc, catLabel,
  addToCart, setQty, qtyInCart, cartItemCount, totals,
  controlHTML, menuCardHTML, openCart, closeCart, showToast, setMenuState,
};

/* ---------------- init ---------------- */
renderCatTabs();
renderMenu();
renderSignature();
renderPopular();
renderCombos();
renderDishGallery();
renderCart();
initMarquee();
initSlideshow();
updateOpenStatus();
setInterval(updateOpenStatus, 60000);
bindEvents();
initReveal();
try {
  if (sessionStorage.getItem('shk-open-checkout')) {
    sessionStorage.removeItem('shk-open-checkout');
    if ($('#checkoutModal') && cartItemCount()) openCheckoutModal();
  }
} catch(e){}

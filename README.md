# Second House Kitchen — Website

Restaurant website for **Second House Kitchen** (Indian · Continental · Chinese),
C-4, Plot 7, Guru Nanak Pura, Opposite V3S Mall, Laxmi Nagar, New Delhi — 110092.
Open daily 8:00 AM – 12:30 AM · Free home delivery · Call **96679 79713**.

Static site (plain HTML/CSS/JS) — no build step, deploy-ready for **Vercel**.

## Features

- Hero slideshow of signature dishes, offers marquee, live **Open / Closed** status (IST)
- Full interactive menu (~50 dishes): search, category tabs, veg-only filter, sort by price/name
- Half / Full plate variants where available, with per-card quantity controls
- Signature dishes, "most loved" strip, dish photo gallery with ADD, combos section
- Cart drawer with promo codes (**WELCOME10** = 10% off, **STUDENT15** = 15% off),
  GST 5% bill, free delivery, cart saved in the browser (`localStorage`)
- Checkout with Delivery / Pickup, and payment methods: UPI (demo QR), Card,
  Net Banking, Wallet, Cash on Delivery, Pay at Restaurant
- Order-success tracker animation + **"Send Order on WhatsApp"** hand-off with the
  full order text pre-filled to the restaurant's number
- Google reviews (4.9 ★), payments info, address, embedded Google Map, photo lightbox
- Fully responsive + keyboard accessible (`/` focuses menu search, `Esc` closes dialogs)
- **Multi-page site** — every card, badge, tile and footer link goes somewhere useful:
  - `menu.html` — full menu page with shareable deep links (`?cat=chinese`, `?q=momos`, `?veg=1`, `?sort=low`)
  - `dish.html?id=…` — a page per dish/combo: Half/Full + quantity picker, live price, Add/Order/WhatsApp, related dishes
  - `combos.html` — combos with every included dish linked to its page
  - `gallery.html` — photo gallery with Food / Thali / Dining Hall filters and +ADD on each dish photo
  - `visit.html` — address with Copy/Share buttons, live Open-now status, opening-hours table (today highlighted), embedded map + Google Maps directions to the listing
  - `reviews.html` — 4.9★ Google reviews (click any card to open the listing) + a "rate your meal" star widget

> **Payments note:** online payment in checkout is a *simulation* (no real money moves).
> Orders still work end-to-end — the kitchen confirms on call/WhatsApp. To accept live
> online payments, plug in Razorpay / PayU / PhonePe PG or the restaurant's UPI QR
> where marked "Demo QR" in `script.js` (`drawDemoQR`).

> **Photos note:** the site ships with food photography in `assets/google/`.
> To use the restaurant's real Google-listing photos, drop them over the same
> filenames (`pizza.jpg`, `butter-chicken.jpg`, `dining-hall.jpg`, …) — no code change needed.

## Run locally

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Project structure

```
index.html      home page (offer strip, hero, menu, combos, reviews, checkout…)
menu.html       full menu page (deep-linkable filters)
dish.html       dish detail page (?id=…), rendered by dish.js
combos.html     combos page (includes link to dish pages)
gallery.html    photo gallery with filters + quick ADD
visit.html      visit page — map, hours, copy/share address
reviews.html    reviews page + rate-your-meal widget
styles.css      all styling (single file — formerly styles.css + styles-v2.css)
script.js       shared data + cart/checkout/slideshow/lightbox (runs on every page)
pages.js        sub-page behaviours (deep links, gallery filters, share, rating)
dish.js         dish-page behaviour (variants, quantity, related dishes)
assets/google/  dish & dining-hall photos
vercel.json     Vercel build (none) + caching/security headers
```

## Deploy on Vercel

This repo is Vercel-ready (`vercel.json` sets no build step and serves the root folder):

1. Go to [vercel.com/new](https://vercel.com/new) → **Import** `dropxxdraws95-droid/Website-resturant-`.
2. Framework preset: **Other** · Root Directory: `./` · Build/Install commands: leave empty (auto-detected from `vercel.json`).
3. Click **Deploy** — you get a `*.vercel.app` URL in ~30 seconds.
4. Set the **Production Branch to `main`** (default): every push to `main` auto-deploys.
5. Optional: add a custom domain under Project → Settings → Domains.

Merging to `main` is all it takes once the GitHub repo is connected to Vercel.

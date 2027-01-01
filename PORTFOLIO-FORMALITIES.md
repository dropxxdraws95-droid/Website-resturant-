# How to make a portfolio like `aarav-exe.vercel.app` — Formalities Checklist

Goal: build your own personal developer portfolio using [Aarav's site](https://aarav-exe.vercel.app/) as a blueprint, and publish it on **Vercel**.

---

## 0. What the blueprint actually is (so you know what you're signing up for)

The live site is a **multi-page, "backbencher / classroom notebook"-themed developer portfolio** with a built-in CMS. Its public source (`aaravgyt782013-netizen/My-portfolio`) is a Node.js + Express app with:

- **Stack:** Express 5, `compression`, `dotenv`, `multer` (image uploads), `pg` (optional Postgres), plain HTML/CSS/vanilla JS — no React build step.
- **Front-end pages:** Home, About, Services, Skills, Projects, Store ("canteen"), Journey, Gallery, Photos ("memory box"), Playground (doodle / paper toss / excuse generator), Contact, Reviews, 404 ("detention slip"). The live site also has custom pages like `/aaravune` and `/friends`.
- **Signature features:** chalkboard dark mode + notebook light mode, sticky-note page index, tape-strip tech marquee, polaroid photo, flippable student ID card, report-card skills with auto-grades, "class computer" interactive terminal (`help`, `whoami`, `cd projects`, `excuse`, `teacher`), `Ctrl/Cmd + K` command menu, "teacher mode" boss key (`T`), and a `/admin` panel to edit every word, link, colour, font and photo in the browser.
- **Storage:** JSON files on disk (`data/content.json`, `data/messages.json`, `uploads/`) by default, or Postgres when `DATABASE_URL` is set.

> **Note:** `aarav.exe` is the *visual/concept* blueprint. Don't copy its text, photos, stats, social links or personal jokes — write your own version with the same layout language.

---

## 1. Identity & content formalities (the stuff only you can supply)

Make one folder on your computer with all of this before writing any code:

| # | Item | What to prepare |
|---|------|-----------------|
| 1 | **Name & handle** | Display name, short form for the hero ("hey, i'm ___"), and a domain/URL slug like `yourname.vercel.app` |
| 2 | **Theme & tagline** | Pick your own concept (the blueprint's is "last bench / classroom"). A theme makes the site memorable, but it must fit *your* story — e.g. "night shift", "lab notebook", "coder's desk". One 3–5 word motto |
| 3 | **Intro bio** | 2–3 sentences: who you are, what you build, what makes you different |
| 4 | **Profile photo** | One square-ish photo, ideally WebP/JPG under ~200 KB (used in the polaroid + ID card + favicon) |
| 5 | **Location & availability** | City/country, and whether you're open for freelance / jobs / internships |
| 6 | **Skills list** | 10–16 technologies you can genuinely talk about; group into primary vs learning |
| 7 | **Projects** | 3–6 real projects. For each: title, 1–2 line description, tech tags, live URL, GitHub URL, screenshot (1200×700 WebP), year, optional "grade"/badge |
| 8 | **Services / what you offer** | 3–6 offerings with a one-line description each |
| 9 | **Stats** | Real numbers only (years coding, projects shipped, clients). The blueprint uses deliberately absurd joke numbers — if you do that, make it obviously a joke |
| 10 | **Links (all real, all yours)** | GitHub, LinkedIn, Instagram, Discord/X/YouTube, email address, resume/CV PDF (optional) |
| 11 | **Contact route** | A real email you check, plus a spam-safe alternative (DM link or form). Never publish someone else's email or social handles |
| 12 | **Extras (optional)** | Photos with captions/dates/places for the "memory box", friends/credits list, timeline of your journey, terminal commands, custom font choices |

---

## 2. Accounts & access formalities

1. **GitHub account** — create one if needed; your portfolio repo should be public (or private if you only deploy via Vercel CLI) and have a clean `README.md`.
2. **Vercel account** — sign up with GitHub so importing repos is one click. Free Hobby plan is enough for a personal portfolio.
3. **Custom domain (optional, ~₹800–1,500/yr)** — buy from Namecheap/GoDaddy/Cloudflare Registrar, or get a free `*.vercel.app` subdomain first and upgrade later. DNS: add `A` record to `76.76.21.21` or `CNAME` to `cname.vercel-dns.com`, then add the domain in Vercel → Project → Settings → Domains (Vercel issues free SSL automatically).
4. **Email** — a professional address (`you@yourdomain.com` if you own a domain, otherwise Gmail with a clean username). Set up an auto-reply or spam filter if you add a contact form.
5. **Database (only if you want the `/admin` CMS to work on Vercel)** — create a free Postgres database on **Neon**, **Supabase**, or Vercel's Postgres Marketplace integration, and copy the `DATABASE_URL` connection string. **This is important:** Vercel's filesystem is ephemeral/read-only-ish across deployments, so the blueprint's default JSON-file storage (`data/content.json`, `uploads/`) will lose admin edits and photo uploads on redeploy. Setting `DATABASE_URL` switches saves, contact messages and uploads to Postgres automatically, and the tables (`pf_kv`, `pf_files`) are created on first start.
6. **Admin credentials** — choose an admin email, a strong password, and generate a session secret:
   ```bash
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Never commit `.env` to GitHub. If `ADMIN_EMAIL`/`ADMIN_PASSWORD` are unset, the blueprint falls back to `admin@example.com` / `changeme123` — change them before going live.

---

## 3. Code & local setup formalities

You have **two routes**:

### Route A — Use the blueprint repo as a starting point (fastest)
The public source is `github.com/aaravgyt782013-netizen/My-portfolio`. Either fork it on GitHub or download a copy and rebuild the content as your own.

> **Licence/formality check:** `package.json` says `"license": "MIT"`, but the repo has no separate `LICENSE` file and no copyright notice in the source. Treat it as reference/blueprint rather than a resource to strip-and-rebrand; write your own implementation or ask the author for permission and give credit if you fork directly. Also replace all bundled images (`public/assets/*`) — they depict the original author.

```bash
git clone https://github.com/aaravgyt782013-netizen/My-portfolio.git my-portfolio
cd my-portfolio
npm install
cp .env.example .env        # fill in ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET
npm start                   # http://localhost:3000  |  admin: http://localhost:3000/admin
```

Then replace: `data/default-content.json` (all copy, links, projects, stats), `public/assets/*` (your photos/screenshots), `public/favicon.*`, and the theme colours/fonts in the admin panel.

### Route B — Build your own from scratch (cleanest, ~1–2 weekends)
Static HTML/CSS/JS (no server, no CMS) is enough if you're fine editing a `content.js`/JSON file to update your site. You can still reproduce every visual idea from the blueprint: dark chalkboard theme, sticky-note grid, polaroid, marquee, terminal, report-card skills, playful 404. This deploys to Vercel with zero server config and no database needed.

### `.env` template (Route A)
```env
ADMIN_EMAIL=you@example.com
ADMIN_PASSWORD=use-a-long-unique-password
SESSION_SECRET=<64-hex-chars-from-the-command-above>
SESSION_HOURS=12
PORT=3000
HOST=0.0.0.0
MAX_UPLOAD_MB=8
DATABASE_URL=postgres://user:password@host:5432/dbname?sslmode=require
```
Add `.env` to `.gitignore`. Also keep `data/content.json`, `data/messages.json` and `uploads/*` ignored so you never commit admin uploads or private messages.

---

## 4. Deploying to Vercel (formal steps)

1. Push your portfolio repo to GitHub.
2. Vercel Dashboard → **Add New → Project** → import that repo.
3. **Root Directory:** set to the portfolio folder if it lives inside a bigger repo (e.g. `portfolio`), otherwise leave as `./`.
4. **Framework Preset:** Express/Node. Vercel added zero-config Express detection in Aug 2026 — a root `server.js` that exports the Express app is detected automatically [1]. If your version needs the classic setup, add `api/index.js` exporting the app plus:
   ```json
   { "rewrites": [{ "source": "/(.*)", "destination": "/api" }] }
   ```
   in `vercel.json` [3]. Test locally with `vercel dev` before pushing.
5. **Environment Variables:** paste every key from `.env`, especially `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `SESSION_SECRET`, `DATABASE_URL`.
6. **Build & Output:** no build needed for the Express blueprint; set build command to `npm install --omit=dev` or leave Vercel's default, no output directory. (A pure static site just needs the folder containing `index.html`.)
7. Click **Deploy** → you get `https://<project>.vercel.app`.
8. Open `/admin`, log in, and confirm the dashboard says saves are going to your database. Change the password immediately if you used a temporary one.
9. **Custom domain:** Settings → Domains → add your domain → follow the DNS records shown.
10. **Redeploy** after any env var change (Settings/Deployments → Redeploy).

---

## 5. Legal, safety & professionalism formalities

- **Copyright:** use only your own photos, screenshots and artwork. Don't reuse Aarav's images, logo, or written bio. If you use Google Fonts, they're open-source; if you use icon sets, follow their licence (Simple Icons / Lucide are fine).
- **Attribution:** if you fork or borrow code from the blueprint repo, keep a credit line in your README (`Blueprint inspiration: aarav.exe / My-portfolio by Aarav`).
- **No impersonation:** remove all of the original author's social links, email, Discord invite, Instagram handle, name and location. Double-check `default-content.json` for leftovers.
- **Privacy:** if you add a contact form that stores messages, add a short privacy note ("messages are only used to reply to you") and don't publish visitors' data. Avoid putting your house address or phone number on the site.
- **Honesty:** fake stats/job titles can hurt you in interviews or client work. Joke numbers are fine only when clearly comedic.
- **SEO basics:** unique `<title>` and `<description>` on every page, `sitemap.xml`, `robots.txt`, `favicon.svg`/`favicon.png`, Open Graph image (`og-image.png`, 1200×630) for link previews, and a `canonical` URL once your domain is live.
- **Accessibility/mobile:** check 320px phone width, readable contrast, keyboard navigation, and tap targets ≥ 44px; test in Chrome, Safari and Firefox.
- **Security:** strong unique admin password, secret in Vercel env vars (never in code), HTTPS enforced (Vercel does this), and no API keys in client-side JS.

---

## 6. Final launch checklist

- [ ] Every page loads without console errors on desktop + mobile
- [ ] All project "Live demo" and "Source" links point to your own work and actually work
- [ ] All social links and email are yours; no "Aarav" / `aaravgyt782013` left anywhere (search the repo with `grep -ri aarav`)
- [ ] Contact form delivers to your inbox and inbox shows in `/admin`
- [ ] Uploading a photo in `/admin` survives a Vercel redeploy (confirms Postgres is wired)
- [ ] Terminal commands, teacher mode (`T`), `Ctrl/Cmd + K` menu and theme switch all work
- [ ] Favicon, OG preview image, sitemap and robots.txt are set
- [ ] Custom domain + SSL live, README explains how to run and update the site
- [ ] Repo committed and pushed to your branch

---

## Quick cost & time estimate

| Item | Cost | Time |
|---|---|---|
| Domain (optional) | ~₹800–1,500/yr | 10 min |
| Vercel Hobby + Neon free Postgres | ₹0 | 20 min |
| Gathering content, photos, screenshots | — | 2–4 hours |
| Adapting/building the site | — | 1 day (Route A) / 1–2 weekends (Route B) |
| Testing + launch | — | 1–2 hours |

**Sources for Vercel Express deployment:** [1](https://syntackle.com/blog/how-to-create-and-deploy-an-express-js-app-to-vercel-ljgvGrsCH7ioHsAxuw3G/), [3](https://examples.vercel.com/kb/guide/using-express-with-vercel). Blueprint details from the [live site](https://aarav-exe.vercel.app/) and its [public README](https://github.com/aaravgyt782013-netizen/My-portfolio).

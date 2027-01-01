# Your Name — Portfolio

A playful, multi-page developer portfolio inspired by [aarav.exe](https://aarav-exe.vercel.app/), rebuilt from scratch as a **static site** (no server, no database, no build step).

## Quick start

Open `index.html` in a browser, or serve the folder locally:

```bash
cd portfolio
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Make it yours (edit ONE file)

Everything editable lives in **`js/content.js`**. Replace:

1. `meta` — your name, role, location, availability, page title & description
2. `hero` — intro text, stats, and `photo.src` (drop your photo into `assets/`)
3. `socials` — all your real links (GitHub, LinkedIn, Instagram, X, email)
4. `pages`, `about`, `services`, `skills`, `projects`, `photos`, `playground`, `contact` — your own content
5. `texts` — small labels across the site

Then update `index.html` `<title>`, `<meta name="description">`, and `assets/favicon.svg` to match your identity. Colours and fonts are CSS variables at the top of `css/style.css`.

> Search for `Your Name`, `your.handle`, `example.com`, and `you@example.com` to find every placeholder.

## Features

- **9 pages + 404:** Home, About, Services, Skills, Projects, Photos, Playground, Contact, and a "detention slip" 404
- **Blue theme:** Deep Navy (dark) / Blueprint Paper (light), saved in `localStorage`
- **Sticky-note page index**, tape-strip tech marquee, polaroid, flippable ID card
- **Report-card skills** with automatic grades and teacher's remarks
- **Projects** with tag filters, search and detail pop-ups
- **Class computer terminal** — try `help`, `whoami`, `cd projects`, `open github`, `excuse`, `theme`, `teacher`
- **Playground:** doodle canvas (save PNG), paper-toss game with wind, homework excuse generator
- **Command palette** (`Ctrl/Cmd + K`) and **teacher mode** (press `T` — the boss key)
- **Responsive** from 320px phones to desktop, with touch support and reduced-motion handling

## Deploy to Vercel

1. Push your repo to GitHub.
2. Vercel → **Add New → Project** → import it.
3. **Root Directory:** `portfolio` (important if the repo also contains your restaurant site).
4. Framework Preset: **Other** / static — no build command, no output directory override needed.
5. `portfolio/vercel.json` already includes the SPA rewrite so `/about`, `/projects`, etc. work on direct load and refresh.
6. **Deploy.** You'll get `https://<project>.vercel.app`. Add a custom domain under Project → Settings → Domains.

## Contact form note

The form opens the visitor's email app with their message pre-filled (`mailto:`), so there's no backend or spam problem. When you want an in-page form that delivers to your inbox, connect [Formspree](https://formspree.io/) or [Resend](https://resend.com/) and update the `#contact-form` submit handler in `js/app.js`.

## Files

```
index.html          page shell
vercel.json         clean-URL rewrites + headers
css/style.css       theme tokens and all styles
js/content.js       <-- ALL YOUR CONTENT GOES HERE
js/app.js           router, pages, terminal, games, interactions
assets/             placeholder SVG artwork (replace with your own)
```

/* ==========================================================================
   Portfolio app — router, pages and interactions.
   You normally don't need to edit this file; edit js/content.js instead.
   ========================================================================== */
(function () {
  "use strict";

  const c = window.SITE;
  const t = c.texts;
  const app = document.getElementById("app");
  const overlay = document.getElementById("overlay");
  const modal = document.getElementById("modal");
  const lightbox = document.getElementById("lightbox");
  const palette = document.getElementById("palette");
  const paletteInput = document.getElementById("palette-input");
  const paletteList = document.getElementById("palette-list");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuBtn = document.getElementById("menu-btn");

  const HASH_MODE = location.protocol === "file:";
  let currentPage = "home";
  let cleanups = [];

  /* ------------------------------- helpers ------------------------------ */
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
  const rich = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  const hrefFor = (id) => HASH_MODE ? "#/" + (id === "home" ? "" : id) : (id === "home" ? "/" : "/" + id);
  const routeFromLocation = () => {
    let raw = HASH_MODE ? location.hash.replace(/^#\/?/, "") : location.pathname.replace(/^\/+/, "");
    raw = decodeURIComponent(raw.split("?")[0]).replace(/\/+$/, "").toLowerCase();
    return raw || "home";
  };
  const gradeFor = (marks) => marks >= 90 ? "A+" : marks >= 80 ? "A" : marks >= 70 ? "B+" : marks >= 60 ? "B" : "C";
  const external = (url) => /^https?:\/\//i.test(url) || /^mailto:/i.test(url);
  const onForever = (el, ev, fn) => { if (el) el.addEventListener(ev, fn); };
  const on = (el, ev, fn) => { if (el) { el.addEventListener(ev, fn); cleanups.push(() => el.removeEventListener(ev, fn)); } };

  function buttonLink(url, label, cls = "btn btn-sm btn-ghost") {
    if (!url) return "";
    return `<a class="${cls}" href="${esc(url)}" ${external(url) ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(label)}</a>`;
  }
  function pageLink(id, label, cls = "") {
    return `<a class="${cls}" href="${hrefFor(id)}" data-link>${esc(label)}</a>`;
  }
  function icon(name, url, title) {
    if (!url) return "";
    return `<a href="${esc(url)}" title="${esc(title || name)}" ${external(url) ? 'target="_blank" rel="noopener noreferrer"' : ""}>${esc(name)}</a>`;
  }
  function socialRow() {
    return `<div class="social-row">${c.socials.map((s) => icon(s.name, s.url, s.name)).join("")}</div>`;
  }
  function pageHead(kicker, title, sub) {
    return `<header class="page-head wrap">
      <span class="page-kicker">${esc(kicker)}</span>
      <h1>${esc(title)}</h1>
      ${sub ? `<p class="lead" style="margin-top:14px">${esc(sub)}</p>` : ""}
    </header>`;
  }
  function nextPageLink() {
    const idx = c.pages.findIndex((p) => p.id === currentPage);
    const next = c.pages[(idx + 1) % c.pages.length];
    return `<div class="wrap" style="margin-top:38px">
      ${pageLink(next.id, `${t.nextPage} ${next.emoji} ${next.title} — ${next.blurb}`, "btn btn-ghost")}
    </div>`;
  }
  function ctaBand() {
    return `<section class="wrap"><div class="cta-band">
      <h2>${esc(t.ctaHeading)}</h2>
      <p class="lead" style="margin-inline:auto">${esc(t.ctaSub)}</p>
      ${pageLink("contact", t.ctaButton + " ✉️", "btn btn-primary")}
    </div></section>`;
  }

  /* ------------------------------ chrome -------------------------------- */
  function renderChrome() {
    document.getElementById("brand-name").textContent = c.meta.name;
    document.title = c.meta.title;
    document.querySelector('meta[name="description"]').content = c.meta.description;
    document.querySelector('meta[name="theme-color"]').content = c.meta.themeColor;

    const fav = document.getElementById("footer-copy");
    fav.textContent = `© ${new Date().getFullYear()} ${c.meta.name} · ${t.footerMade}`;
    document.getElementById("footer-nav").innerHTML =
      pageLink("home", t.navHome) + c.pages.map((p) => pageLink(p.id, p.title)).join("");
    document.getElementById("teacher-title").textContent = t.teacherTitle;
    document.getElementById("teacher-body").textContent = t.teacherBody;

    const navItems = [pageLink("home", "🏠 " + t.navHome, currentPage === "home" ? "active" : "")]
      .concat(c.pages.map((p) => pageLink(p.id, `${p.emoji} ${p.title}`, currentPage === p.id ? "active" : "")));
    document.getElementById("desktop-nav").innerHTML = navItems.join("");

    const drawerItems = navItems.map((a) => a.replace("<a ", '<a style="font-weight:600" ')).join("");
    mobileDrawer.innerHTML = drawerItems +
      `<button type="button" data-action="palette">⌘K · Command menu</button>
       <button type="button" data-action="teacher">📖 · ${esc(t.teacherMode)}</button>
       <button type="button" data-action="theme">🌗 · Switch theme</button>`;
  }

  function setTheme(mode) {
    document.documentElement.dataset.theme = mode;
    document.getElementById("theme-btn").textContent = mode === "dark" ? "🌙" : "☀️";
    document.getElementById("theme-btn").title = mode === "dark" ? t.themeDark : t.themeLight;
    try { localStorage.setItem("portfolio-theme", mode); } catch (_) {}
  }
  function toggleTheme() { setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark"); }
  function setTeacherMode(on) {
    document.body.classList.toggle("teacher-mode", on);
    if (on) closeAllOverlays();
  }
  function closeDrawer() { mobileDrawer.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  function closeAllOverlays() {
    const active = document.activeElement;
    if (active && (palette.contains(active) || overlay.contains(active) || lightbox.contains(active))) active.blur();
    overlay.hidden = true; lightbox.hidden = true; palette.hidden = true; closeDrawer();
  }
  function openModal(html) {
    modal.innerHTML = `<button class="modal-close" type="button" aria-label="${esc(t.close)}" id="modal-x">✕</button>` + html;
    overlay.hidden = false;
    document.getElementById("modal-x").addEventListener("click", () => { overlay.hidden = true; });
  }

  /* -------------------------------- PAGES ------------------------------- */
  const pages = {};

  pages.home = () => {
    const h = c.hero;
    const feat = c.projects.items.find((p) => p.id === c.projects.featuredId) || c.projects.items[0];
    const marqueeItems = [...c.marquee, ...c.marquee];
    return `<section class="hero wrap">
      <div>
        <span class="pill"><i class="dot-live"></i>${esc(h.eyebrow)} · ${esc(c.meta.availability)}</span>
        <p class="hero-hello" style="margin-top:26px">${esc(h.hello)}</p>
        <h1 class="hero-name">${esc(h.name)}</h1>
        <p class="hero-role">${esc(h.role)}</p>
        <p class="hero-bio">${esc(h.bio)}</p>
        <div class="hero-actions">
          ${pageLink(h.primaryCta.page, h.primaryCta.label + " →", "btn btn-primary")}
          ${pageLink(h.secondaryCta.page, h.secondaryCta.label, "btn btn-ghost")}
        </div>
        <div class="hero-stats">${h.stats.map((s) => `
          <div class="hero-stat"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("")}</div>
      </div>
      <div>
        <figure class="polaroid" style="margin:0 auto">
          <span class="tape"></span>
          <img src="${esc(h.photo.src)}" alt="${esc(h.photo.alt)}" width="600" height="720">
          <figcaption class="polaroid-caption">${esc(h.photo.caption)}</figcaption>
          <span class="polaroid-stamp">${esc(h.photo.stamp)}</span>
        </figure>
        ${socialRow()}
      </div>
    </section>

    <div class="marquee" aria-hidden="true"><div class="marquee-track">
      ${marqueeItems.map((m) => `<span class="marquee-item">${esc(m)}</span>`).join("")}
    </div></div>

    <section class="wrap section">
      <h2>${esc(t.notebookHeading)}</h2>
      <p class="lead">${esc(t.notebookSub)}</p>
      <div class="sticky-grid">
        ${c.pages.map((p) => pageLink(p.id, `
          <span class="sticky-num">p.${p.num} ${esc(p.emoji)}</span>
          <span><span class="sticky-title">${esc(p.title)}</span>
          <span class="sticky-blurb">${esc(p.blurb)}</span></span>`, `sticky${p.color ? `" data-color="${esc(p.color)}"` : ""}`)).join("")}
      </div>
    </section>

    <section class="wrap section">
      <h2>The class computer</h2>
      <p class="lead">Go on — type something. Nobody's watching. (try <code>help</code>)</p>
      <div class="terminal">
        <div class="terminal-bar"><span class="terminal-dots"><i></i><i></i><i></i></span> ${esc(t.promptUser)}@desk:~$</div>
        <div class="terminal-body" id="term-out"></div>
        <div class="terminal-input-row">
          <span class="terminal-prompt">${esc(t.promptUser)}@desk:~$</span>
          <input class="terminal-input" id="term-input" type="text" aria-label="Terminal command" autocomplete="off" spellcheck="false">
        </div>
      </div>
      <p class="terminal-hint">${esc(t.commandHint)}</p>
    </section>

    ${feat ? `<section class="wrap section">
      <h2>${esc(t.featuredHeading)}</h2>
      <p class="lead" style="margin-bottom:22px">${esc(t.featuredSub)}</p>
      <div class="featured">
        <div class="featured-img"><img src="${esc(feat.image)}" alt="${esc(feat.title)}"></div>
        <div class="featured-body">
          <div><span class="stamp">${esc(t.featuredLabel)}</span> <span class="mono muted" style="font-size:.75rem">${esc(feat.year)} · grade ${esc(feat.grade)}</span></div>
          <h3 style="font-size:1.7rem">${esc(feat.title)}</h3>
          <p class="muted" style="margin:0">${esc(feat.desc)}</p>
          <div class="tag-row">${feat.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
          <div class="btn-row">
            ${buttonLink(feat.demo, t.viewDemo, "btn btn-sm btn-primary")}
            ${buttonLink(feat.source, t.viewSource)}
            ${pageLink("projects", "See all assignments")}
          </div>
        </div>
      </div>
    </section>` : ""}

    ${ctaBand()}`;
  };

  pages.about = () => {
    const a = c.about, id = a.idCard;
    return `${pageHead("page 01 🪪 About", a.headline, a.sub)}
    <div class="about-grid wrap">
      <div>
        <div class="id-card-wrap">
          <div class="id-card" id="id-card" role="button" tabindex="0" aria-label="Flip student ID card">
            <div class="id-face front">
              <div class="id-head"><span>${esc(id.school)}</span><span>${esc(id.label)}</span></div>
              <div class="id-main">
                <img src="${esc(c.hero.photo.src)}" alt="${esc(c.hero.photo.alt)}">
                <div class="id-fields">
                  <div><b>Name</b><span>${esc(c.meta.name)}</span></div>
                  <div><b>Roll no.</b><span>${esc(id.roll)}</span></div>
                  <div><b>Class</b><span>${esc(id.class)}</span></div>
                  <div><b>Hobbies</b><span>${esc(id.hobbies)}</span></div>
                  <div><b>Valid till</b><span>${esc(id.validTill)}</span></div>
                </div>
              </div>
            </div>
            <div class="id-face back">
              <div class="id-back-content">
                <h3>${esc(id.backTitle)}</h3>
                <p>${esc(id.backText)}</p>
                <p class="hand" style="font-size:1.4rem;margin:0">“${esc(c.meta.motto)}”</p>
                <p class="mono" style="font-size:.75rem;opacity:.7">${esc(c.meta.location)}</p>
              </div>
            </div>
          </div>
        </div>
        <p class="flip-hint">${esc(id.flipHint)}</p>
      </div>
      <div class="bio">
        <span class="pill">${esc(a.badge)}</span>
        <h2 style="margin:18px 0 14px">About me</h2>
        ${a.bio.map((p) => `<p>${esc(p)}</p>`).join("")}
        ${pageLink("contact", "Get in touch →", "btn btn-primary btn-sm")}
        <div class="card" style="margin-top:28px">
          <h3 style="margin-bottom:6px">Currently</h3>
          <ul class="currently">${a.currently.map((x) => `<li>${rich(x)}</li>`).join("")}</ul>
          <p class="hand" style="font-size:1.35rem;margin:20px 0 0;color:var(--accent-2)">Motto: “${esc(c.meta.motto)}”</p>
        </div>
      </div>
    </div>
    <section class="wrap section">
      <h2>What drives me</h2>
      <p class="lead">psst — you can drag these around</p>
      <div class="drives" id="drives">
        ${a.drives.map((d) => `<div class="drive-note" data-color="${esc(d.color)}">
          <div class="emoji">${esc(d.emoji)}</div>
          <h3>${esc(d.title)}</h3>
          <p>${esc(d.text)}</p>
        </div>`).join("")}
      </div>
      <div class="stats-strip">${a.stats.map((s) => `<div class="card"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join("")}</div>
    </section>
    ${nextPageLink()}`;
  };

  pages.services = () => `${pageHead("page 02 🛠️ Services", c.services.headline, c.services.sub)}
    <section class="wrap" style="padding-bottom:20px">
      <div class="services-grid">${c.services.items.map((s) => `<article class="card index-card">
        <span class="tape"></span>
        <span class="num">CARD ${esc(s.num)}</span>
        <div class="emoji">${esc(s.emoji)}</div>
        <h3>${esc(s.title)}</h3>
        <p>${esc(s.desc)}</p>
        <div class="tag-row">${s.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
        <div class="note">✎ ${esc(s.note)}</div>
      </article>`).join("")}</div>
    </section>${ctaBand()}${nextPageLink()}`;

  pages.skills = () => {
    const s = c.skills;
    return `${pageHead("page 03 📝 Skills", s.headline, s.sub)}
    <section class="wrap" style="padding-bottom:20px">
      <div class="report-card">
        <div class="report-head">
          <div><h3>${esc(c.meta.name)} · Report Card</h3><p>${esc(c.meta.location)} · Self-assessed · ${new Date().getFullYear()}</p></div>
          <span class="promoted-stamp">${esc(s.promotedLabel)}</span>
        </div>
        <div style="overflow-x:auto">
          <table class="grade-table">
            <thead><tr><th>Subject</th><th>Topics</th><th>Marks</th><th>Grade</th></tr></thead>
            <tbody>${s.subjects.map((sub) => `<tr title="${esc(sub.remark)}">
              <td>${esc(sub.name)}</td>
              <td><div class="tag-row">${sub.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div></td>
              <td class="mono">${sub.marks} / 100</td>
              <td><span class="grade-pill">${gradeFor(sub.marks)}</span></td>
            </tr>`).join("")}</tbody>
          </table>
        </div>
        <div class="remark-box"><b>Teacher's remark</b><p>${esc(s.teacherRemark)}</p></div>
      </div>
    </section>${nextPageLink()}`;
  };

  pages.projects = () => {
    const p = c.projects;
    const allTags = [...new Set(p.items.flatMap((x) => x.tags))];
    return `${pageHead("page 04 📂 Projects", p.headline, p.sub)}
    <section class="wrap" style="padding-bottom:20px">
      <div class="filters">
        <button class="filter-btn active" type="button" data-tag="">${esc(t.allTags)}</button>
        ${allTags.map((tag) => `<button class="filter-btn" type="button" data-tag="${esc(tag)}">${esc(tag)}</button>`).join("")}
        <input class="search-input" id="project-search" type="search" placeholder="${esc(t.searchPlaceholder)}" aria-label="${esc(t.searchPlaceholder)}">
      </div>
      <div class="projects-grid" id="projects-grid"></div>
      <div class="empty-state" id="projects-empty" hidden>${esc(t.noProjects)}</div>
    </section>${nextPageLink()}`;
  };

  pages.photos = () => {
    const p = c.photos;
    const years = [...new Set(p.items.map((x) => x.year))];
    return `${pageHead("page 05 📸 Photos", p.headline, p.sub)}
    <section class="wrap" style="padding-bottom:20px">
      <div class="year-filters">
        <button class="filter-btn active" type="button" data-year="">${esc(t.allTags)}</button>
        ${years.map((y) => `<button class="filter-btn" type="button" data-year="${esc(y)}">${esc(y)}</button>`).join("")}
      </div>
      <div class="photo-wall" id="photo-wall"></div>
    </section>${nextPageLink()}`;
  };

  pages.playground = () => `${pageHead("page 06 🎮 Playground", "Doodle, toss & procrastinate", "The fun drawer of my desk. Everything runs right in your browser.")}
    <section class="wrap play-grid">
      <div class="card play-card">
        <h3>✏️ Doodle on my desk</h3>
        <p class="muted" style="margin:0;font-size:.88rem">Draw with mouse or finger, then save as PNG.</p>
        <div class="toolbar">
          <div class="color-swatches" id="swatches"></div>
          <button class="btn btn-sm btn-ghost" id="doodle-clear" type="button">Clear</button>
          <button class="btn btn-sm btn-primary" id="doodle-save" type="button">Save PNG</button>
        </div>
        <canvas class="doodle-canvas" id="doodle"></canvas>
      </div>
      <div class="card play-card">
        <h3>🗑️ Paper toss</h3>
        <p class="muted" style="margin:0;font-size:.88rem">Click or tap to throw a paper ball into the bin. Wind changes every round.</p>
        <div class="toss-hud"><span id="toss-score">Score: 0</span><span id="toss-best">Best: 0</span><span id="toss-wind">Wind: → 0</span></div>
        <div class="toss-stage" id="toss-stage">
          <div class="toss-bin">BIN</div>
        </div>
        <button class="btn btn-sm btn-ghost" id="toss-reset" type="button">New round</button>
      </div>
      <div class="card play-card" style="grid-column:1/-1">
        <h3>📄 Homework excuse generator</h3>
        <p class="muted" style="margin:0;font-size:.88rem">For legal procrastination purposes only.</p>
        <div class="excuse-box" id="excuse-box">Click the button. Accept your fate.</div>
        <div><button class="btn btn-sm btn-primary" id="excuse-btn" type="button">Generate excuse 🎲</button></div>
      </div>
    </section>${nextPageLink()}`;

  pages.contact = () => {
    const c0 = c.contact;
    return `${pageHead("page 07 ✉️ Contact", c0.headline, c0.sub)}
    <section class="wrap contact-grid">
      <div class="card email-card">
        <span class="tape"></span>
        <span class="pill">the teacher won't see it</span>
        <h3 style="margin-top:8px">Email</h3>
        <a class="email-address" href="mailto:${esc(c0.email)}">${esc(c0.email)}</a>
        <p class="muted" style="margin:0">${esc(c0.note)}</p>
        <div class="btn-row">
          <button class="btn btn-sm btn-primary" id="copy-email" type="button">${esc(t.copyEmail)}</button>
          <a class="btn btn-sm btn-ghost" href="mailto:${esc(c0.email)}">Open mail app</a>
        </div>
        <p style="margin:8px 0 0;font-size:.82rem" class="mono muted">${esc(c0.locationLabel)} <b>${esc(c.meta.location)}</b></p>
        <h3 style="margin-top:14px">Find me on</h3>
        <div class="social-list">${c.socials.map((s) => `
          <a href="${esc(s.url)}" ${external(s.url) ? 'target="_blank" rel="noopener noreferrer"' : ""}>
            <span><b>${esc(s.name)}</b><small>${esc(s.note)}</small></span>
            <span class="mono" style="font-size:.78rem">${esc(s.short)} ↗</span>
          </a>`).join("")}</div>
      </div>
      <div class="card">
        <h3 style="margin-bottom:8px">Pass a note ✉️</h3>
        <form class="note-form" id="contact-form">
          <div><label for="cf-name">Your name</label><input id="cf-name" name="name" required placeholder="Ada Lovelace"></div>
          <div><label for="cf-email">Your email</label><input id="cf-email" name="email" type="email" required placeholder="ada@example.com"></div>
          <div><label for="cf-msg">Message</label><textarea id="cf-msg" name="message" required placeholder="Hey, I have an idea..."></textarea></div>
          <button class="btn btn-primary" type="submit">Send note 🚀</button>
          <p class="form-note">${esc(c0.formNote)}</p>
        </form>
      </div>
    </section>${nextPageLink()}`;
  };

  pages["404"] = () => `<div class="wrap"><div class="detention">
    <span class="stamp" style="color:var(--stamp);border-color:var(--stamp)">DETENTION SLIP</span>
    <h1>Page not found.</h1>
    <p>You wandered off campus. The teacher is looking for you.</p>
    <div class="lines"><span></span><span></span><span></span></div>
    ${pageLink("home", t.backHome, "btn")}
  </div></div>`;

  /* --------------------------- page interactions ------------------------ */
  function initTerminal() {
    const out = document.getElementById("term-out");
    const input = document.getElementById("term-input");
    if (!out || !input) return;
    const line = (text, cls = "out") => {
      const d = document.createElement("div");
      d.className = "terminal-line " + cls;
      d.textContent = text;
      out.appendChild(d);
      out.scrollTop = out.scrollHeight;
    };
    line(`${t.promptUser}@desk:~$ welcome to the class computer. type 'help'.`, "out");

    const cmds = {
      help: () => [
        "help              show this list",
        "whoami            about me",
        "cd <page>         open a page (" + ["home", ...c.pages.map((p) => p.id)].join(", ") + ")",
        "open <social>     open a social link (" + c.socials.map((s) => s.name.toLowerCase().split(" ")[0]).join(", ") + ")",
        "excuse            generate a homework excuse",
        "theme             switch chalkboard / notebook",
        "Teacher           enter teacher mode",
        "motto             print my motto",
        "clear             clear the screen"
      ],
      whoami: () => [`${c.meta.name} — ${c.meta.role} from ${c.meta.location}. ${c.meta.motto}`],
      motto: () => [c.meta.motto],
      excuse: () => [c.playground.excuseLines[Math.floor(Math.random() * c.playground.excuseLines.length)]],
      theme: () => { toggleTheme(); return ["Theme switched."]; },
      Teacher: () => { setTeacherMode(true); return ["Boring notes engaged."]; },
      clear: () => { out.innerHTML = ""; return []; }
    };
    cmds.teacher = cmds.Teacher;

    function run(raw) {
      const val = raw.trim();
      line(`${t.promptUser}:~$ ${val}`, "cmd");
      if (!val) return;
      const [cmd, ...rest] = val.split(/\s+/);
      const key = cmd.toLowerCase();
      if (cmds[key]) { cmds[key]().forEach((l) => line(l)); return; }
      if (key === "cd" || key === "open") {
        const target = rest.join(" ").toLowerCase();
        if (key === "cd") {
          const page = target === "home" || target === "" ? "home" : c.pages.find((p) => p.id === target || p.title.toLowerCase() === target)?.id;
          if (page) { line(`Opening /${page}...`); setTimeout(() => navigate(page), 350); return; }
          line(`cd: no such page: ${target}`, "err"); return;
        }
        const soc = c.socials.find((s) => s.name.toLowerCase().includes(target));
        if (soc) { line(`Opening ${soc.name}...`); window.open(soc.url, "_blank", "noopener,noreferrer"); return; }
        line(`open: unknown link: ${target}`, "err"); return;
      }
      line(`zsh: command not found: ${cmd}. Try 'help'.`, "err");
    }

    on(input, "keydown", (e) => {
      if (e.key === "Enter") { run(input.value); input.value = ""; }
    });
    on(out, "click", () => input.focus());
  }

  function initFlipCard() {
    const card = document.getElementById("id-card");
    if (!card) return;
    const flip = () => card.classList.toggle("flipped");
    on(card, "click", flip);
    on(card, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
  }

  function initDraggableNotes() {
    const container = document.getElementById("drives");
    if (!container) return;
    container.querySelectorAll(".drive-note").forEach((el) => {
      let startX = 0, startY = 0, origX = 0, origY = 0, dragging = false;
      on(el, "pointerdown", (e) => {
        if (e.button !== 0 && e.pointerType === "mouse") return;
        dragging = true;
        startX = e.clientX; startY = e.clientY;
        const m = /translate\(([-\d.]+)px,\s*([-\d.]+)px\)/.exec(el.style.transform || "");
        origX = m ? +m[1] : 0; origY = m ? +m[2] : 0;
        el.setPointerCapture(e.pointerId);
        el.style.zIndex = 10;
      });
      on(el, "pointermove", (e) => {
        if (!dragging) return;
        const dx = origX + e.clientX - startX, dy = origY + e.clientY - startY;
        el.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      const stop = () => { dragging = false; el.style.zIndex = ""; };
      on(el, "pointerup", stop);
      on(el, "pointercancel", stop);
    });
  }

  function initProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const search = document.getElementById("project-search");
    const empty = document.getElementById("projects-empty");
    let activeTag = "";

    const draw = () => {
      const q = (search?.value || "").trim().toLowerCase();
      const items = c.projects.items.filter((p) =>
        (!activeTag || p.tags.includes(activeTag)) &&
        (!q || (p.title + " " + p.desc + " " + p.tags.join(" ")).toLowerCase().includes(q)));
      empty.hidden = items.length > 0;
      grid.innerHTML = items.map((p) => `<article class="card project-card">
        <div class="project-cover">
          <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">
          <span class="project-grade">${esc(p.grade)}</span>
          ${p.badge ? `<span class="stamp" style="position:absolute;top:12px;right:12px;background:var(--surface);color:var(--accent)">${esc(p.badge)}</span>` : ""}
        </div>
        <div class="project-meta"><span>#${esc(p.num)} · ${esc(p.year)}</span><span>${esc(p.tags[0])}</span></div>
        <div class="project-body">
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.desc)}</p>
          <div class="tag-row">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
          <div class="btn-row">
            <button class="btn btn-sm btn-ghost" type="button" data-detail="${esc(p.id)}">${esc(t.readMore)}</button>
            ${buttonLink(p.demo, t.viewDemo)}
            ${buttonLink(p.source, t.viewSource)}
          </div>
        </div>
      </article>`).join("");

      grid.querySelectorAll("[data-detail]").forEach((b) => on(b, "click", () => {
        const p = c.projects.items.find((x) => x.id === b.dataset.detail);
        if (!p) return;
        openModal(`<span class="pill">grade ${esc(p.grade)} · ${esc(p.year)}</span>
          <h2 style="margin:12px 0 6px">${esc(p.title)}</h2>
          <img src="${esc(p.image)}" alt="${esc(p.title)}">
          <p class="muted">${esc(p.desc)}</p>
          <h3 style="margin:16px 0 8px">What I did</h3>
          <ul>${(p.details || []).map((d) => `<li>${esc(d)}</li>`).join("")}</ul>
          <div class="tag-row" style="margin:16px 0">${p.tags.map((x) => `<span class="tag">${esc(x)}</span>`).join("")}</div>
          <div class="btn-row">${buttonLink(p.demo, t.viewDemo, "btn btn-sm btn-primary")}${buttonLink(p.source, t.viewSource)}</div>`);
      }));
    };

    document.querySelectorAll("[data-tag]").forEach((b) => on(b, "click", () => {
      activeTag = b.dataset.tag;
      document.querySelectorAll("[data-tag]").forEach((x) => x.classList.toggle("active", x === b));
      draw();
    }));
    on(search, "input", draw);
    draw();
  }

  function initPhotos() {
    const wall = document.getElementById("photo-wall");
    if (!wall) return;
    let activeYear = "";
    const draw = () => {
      const items = c.photos.items.filter((x) => !activeYear || x.year === activeYear);
      wall.innerHTML = items.map((p, i) => `<div class="memory">
        <figure class="memory-frame" data-photo="${i}" role="button" tabindex="0">
          <span class="tape"></span>
          <img src="${esc(p.src)}" alt="${esc(p.title)}" loading="lazy">
          <figcaption>${esc(p.title)}</figcaption>
        </figure>
        <div class="memory-note" data-color="${esc(p.color)}">
          <div class="meta">${esc(p.date)} · ${esc(p.place)}</div>
          <p>“${esc(p.note)}”</p>
        </div>
      </div>`).join("");
      wall.querySelectorAll("[data-photo]").forEach((el) => {
        const open = () => {
          const p = items[+el.dataset.photo];
          document.getElementById("lightbox-img").src = p.src;
          document.getElementById("lightbox-img").alt = p.title;
          document.getElementById("lightbox-cap").textContent = `${p.title} — ${p.note}`;
          lightbox.hidden = false;
        };
        on(el, "click", open);
        on(el, "keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
      });
    };
    document.querySelectorAll("[data-year]").forEach((b) => on(b, "click", () => {
      activeYear = b.dataset.year;
      document.querySelectorAll("[data-year]").forEach((x) => x.classList.toggle("active", x === b));
      draw();
    }));
    draw();
  }

  function initPlayground() {
    /* Doodle */
    const canvas = document.getElementById("doodle");
    if (canvas) {
      const ctx = canvas.getContext("2d");
      const resize = () => {
        const r = canvas.getBoundingClientRect();
        const dpr = window.devicePixelRatio || 1;
        const prev = document.createElement("canvas");
        prev.width = canvas.width; prev.height = canvas.height;
        if (prev.width) prev.getContext("2d").drawImage(canvas, 0, 0);
        canvas.width = r.width * dpr; canvas.height = r.height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.lineCap = "round"; ctx.lineJoin = "round";
        if (prev.width) ctx.drawImage(prev, 0, 0, r.width, r.height);
      };
      resize();
      on(window, "resize", resize);
      let color = "#10243f", drawing = false;
      const swatches = document.getElementById("swatches");
      const paletteColors = ["#10243f", "#2563eb", "#0284c7", "#06b6d4", "#4f46e5", "#38bdf8"];
      swatches.innerHTML = paletteColors.map((col, i) =>
        `<button class="swatch ${i === 0 ? "active" : ""}" type="button" data-color="${col}" style="background:${col}" aria-label="Colour ${i + 1}"></button>`).join("");
      swatches.querySelectorAll(".swatch").forEach((b) => on(b, "click", () => {
        color = b.dataset.color;
        swatches.querySelectorAll(".swatch").forEach((x) => x.classList.toggle("active", x === b));
      }));
      const pos = (e) => { const r = canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
      on(canvas, "pointerdown", (e) => {
        drawing = true; canvas.setPointerCapture(e.pointerId);
        const p = pos(e); ctx.beginPath(); ctx.moveTo(p.x, p.y);
        ctx.fillStyle = color; ctx.arc(p.x, p.y, 2, 0, Math.PI * 2); ctx.fill();
      });
      on(canvas, "pointermove", (e) => {
        if (!drawing) return;
        const p = pos(e); ctx.strokeStyle = color; ctx.lineWidth = 3;
        ctx.lineTo(p.x, p.y); ctx.stroke();
      });
      on(canvas, "pointerup", () => { drawing = false; });
      on(canvas, "pointercancel", () => { drawing = false; });
      on(document.getElementById("doodle-clear"), "click", () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      });
      on(document.getElementById("doodle-save"), "click", () => {
        const a = document.createElement("a");
        a.download = "my-doodle.png"; a.href = canvas.toDataURL("image/png"); a.click();
      });
    }

    /* Paper toss */
    const stage = document.getElementById("toss-stage");
    if (stage) {
      const scoreEl = document.getElementById("toss-score");
      const bestEl = document.getElementById("toss-best");
      const windEl = document.getElementById("toss-wind");
      let score = 0, best = +(localStorage.getItem("portfolio-toss-best") || 0), wind = 0;
      bestEl.textContent = `Best: ${best}`;
      const newWind = () => { wind = Math.round((Math.random() - .5) * 7); windEl.textContent = `Wind: ${wind >= 0 ? "→" : "←"} ${Math.abs(wind)}`; };
      const reset = () => { score = 0; scoreEl.textContent = "Score: 0"; newWind(); stage.querySelectorAll(".paper-ball").forEach((b) => b.remove()); };
      on(document.getElementById("toss-reset"), "click", reset);
      newWind();
      on(stage, "pointerdown", (e) => {
        if (e.target.closest(".toss-bin")) return;
        const r = stage.getBoundingClientRect();
        const ball = document.createElement("div");
        ball.className = "paper-ball";
        let x = e.clientX - r.left - 13, y = e.clientY - r.top - 13;
        let vx = ((r.right - 56 - e.clientX) / 26) + wind * .32;
        let vy = -9.5 - Math.random() * 2.5;
        ball.style.left = x + "px"; ball.style.top = y + "px";
        stage.appendChild(ball);
        const bin = stage.querySelector(".toss-bin");
        const bx = bin.offsetLeft, by = bin.offsetTop, bw = bin.offsetWidth, bh = bin.offsetHeight;
        let frames = 0;
        const tick = () => {
          vy += .35; vx *= .995; x += vx; y += vy;
          ball.style.left = x + "px"; ball.style.top = y + "px";
          const hit = x > bx + 6 && x < bx + bw - 30 && y > by + 4 && y < by + bh - 10 && vy > 0;
          if (hit) {
            score += 1; scoreEl.textContent = `Score: ${score}`;
            if (score > best) { best = score; bestEl.textContent = `Best: ${best}`; try { localStorage.setItem("portfolio-toss-best", String(best)); } catch (_) {} }
            newWind(); ball.remove(); return;
          }
          if (y > r.height + 40 || x < -40 || x > r.width + 40 || ++frames > 180) { ball.remove(); return; }
          requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }

    /* Excuse generator */
    const excuseBtn = document.getElementById("excuse-btn");
    if (excuseBtn) {
      const box = document.getElementById("excuse-box");
      on(excuseBtn, "click", () => {
        const lines = c.playground.excuseLines;
        box.textContent = lines[Math.floor(Math.random() * lines.length)];
      });
    }
  }

  function initContact() {
    const copy = document.getElementById("copy-email");
    if (copy) on(copy, "click", async () => {
      try {
        await navigator.clipboard.writeText(c.contact.email);
      } catch (_) {
        const ta = document.createElement("textarea");
        ta.value = c.contact.email; document.body.appendChild(ta); ta.select();
        document.execCommand("copy"); ta.remove();
      }
      copy.textContent = t.copied;
      setTimeout(() => { copy.textContent = t.copyEmail; }, 1800);
    });
    const form = document.getElementById("contact-form");
    if (form) on(form, "submit", (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const subject = encodeURIComponent(`Portfolio note from ${d.get("name")}`);
      const body = encodeURIComponent(`${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`);
      location.href = `mailto:${c.contact.email}?subject=${subject}&body=${body}`;
    });
  }

  function initPage() {
    cleanups.forEach((fn) => fn()); cleanups = [];
    initTerminal(); initFlipCard(); initDraggableNotes();
    initProjects(); initPhotos(); initPlayground(); initContact();
  }

  /* ----------------------------- router --------------------------------- */
  function navigate(id, replace = false) {
    const target = pages[id] ? id : "404";
    const url = hrefFor(target);
    if (HASH_MODE) {
      if (location.hash !== url) { if (replace) location.replace(url); else location.hash = url; return; }
    } else if (location.pathname !== url) {
      history.pushState({}, "", url);
    }
    render(target);
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  function render(id) {
    currentPage = id;
    app.innerHTML = (pages[id] || pages["404"])();
    const found = c.pages.find((p) => p.id === id);
    const title = id === "home" ? c.meta.title : `${found ? found.title : "Detention"} — ${c.meta.name}`;
    document.title = title;
    renderChrome();
    initPage();
    closeAllOverlays();
  }

  /* ------------------------- command palette ---------------------------- */
  function buildPalette(q = "") {
    const term = q.trim().toLowerCase();
    const actions = [
      ...c.pages.map((p) => ({ label: `${p.emoji} ${p.title}`, hint: "page " + p.num, run: () => navigate(p.id) })),
      { label: "🏠 Home", hint: "page 00", run: () => navigate("home") },
      { label: "🌗 Toggle theme", hint: "deep navy / blueprint", run: toggleTheme },
      { label: "📖 Toggle teacher mode", hint: "boss key · T", run: () => setTeacherMode(!document.body.classList.contains("teacher-mode")) },
      { label: "✉️ Copy email", hint: c.contact.email, run: () => {
          navigator.clipboard?.writeText(c.contact.email);
          document.getElementById("theme-btn").title = t.copied;
        } }
    ].filter((a) => !term || (a.label + " " + a.hint).toLowerCase().includes(term));
    paletteList.innerHTML = actions.map((a, i) =>
      `<button class="palette-item" type="button" data-i="${i}"><span>${esc(a.label)}</span><small>${esc(a.hint)}</small></button>`).join("") ||
      `<div class="empty-state">Nothing found.</div>`;
    paletteList.querySelectorAll(".palette-item").forEach((b) => b.addEventListener("click", () => {
      actions[+b.dataset.i].run(); palette.hidden = true;
    }));
  }
  function openPalette() { palette.hidden = false; paletteInput.value = ""; buildPalette(); paletteInput.focus(); }

  /* --------------------------- global events ---------------------------- */
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-link]");
    if (link && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      const id = new URL(link.href, location.href).pathname.replace(/^\/+/, "").replace(/\/+$/, "") || "home";
      navigate(link.getAttribute("href").startsWith("#/") ? (link.getAttribute("href").slice(2) || "home") : id);
      return;
    }
    const act = e.target.closest("[data-action]");
    if (act) {
      const a = act.dataset.action;
      if (a === "theme") toggleTheme();
      if (a === "teacher") setTeacherMode(true);
      if (a === "palette") { closeDrawer(); openPalette(); }
      return;
    }
    if (e.target === overlay || e.target === lightbox || e.target === palette) closeAllOverlays();
  });

  onForever(menuBtn, "click", () => {
    const open = mobileDrawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  onForever(document.getElementById("theme-btn"), "click", toggleTheme);
  onForever(document.getElementById("teacher-btn"), "click", () => setTeacherMode(true));
  onForever(document.getElementById("teacher-exit"), "click", () => setTeacherMode(false));
  onForever(document.getElementById("palette-btn"), "click", openPalette);
  onForever(paletteInput, "input", () => buildPalette(paletteInput.value));
  onForever(paletteInput, "keydown", (e) => {
    if (e.key === "Enter") paletteList.querySelector(".palette-item")?.click();
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openPalette(); return; }
    if (e.key === "Escape") {
      if (!palette.hidden || !overlay.hidden || !lightbox.hidden || mobileDrawer.classList.contains("open")) closeAllOverlays();
      else if (document.body.classList.contains("teacher-mode")) setTeacherMode(false);
      return;
    }
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "") || document.activeElement?.isContentEditable;
    if (!typing && !e.ctrlKey && !e.metaKey && !e.altKey && e.key.toLowerCase() === "t") {
      setTeacherMode(!document.body.classList.contains("teacher-mode"));
    }
  });

  window.addEventListener(HASH_MODE ? "hashchange" : "popstate", () => render(routeFromLocation()));

  /* Subtle chalk-dust click trail (desktop only) */
  if (!window.matchMedia("(pointer: coarse)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("click", (e) => {
      if (document.body.classList.contains("teacher-mode")) return;
      const d = document.createElement("span");
      d.className = "chalk-dot";
      d.style.left = (e.clientX - 3) + "px";
      d.style.top = (e.clientY - 3) + "px";
      document.body.appendChild(d);
      setTimeout(() => d.remove(), 620);
    });
  }

  /* ------------------------------- boot --------------------------------- */
  let saved = "dark";
  try { saved = localStorage.getItem("portfolio-theme") || "dark"; } catch (_) {}
  setTheme(saved);
  render(routeFromLocation());
})();

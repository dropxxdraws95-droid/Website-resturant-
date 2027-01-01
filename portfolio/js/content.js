/* ==========================================================================
   YOUR PORTFOLIO — EDIT THIS ONE FILE TO MAKE THE SITE YOURS
   ==========================================================================
   Everything on the site (words, links, photos, projects, colours of sticky
   notes) lives here. Search for "Your Name", "your.handle", "example.com" and
   "you@example.com" and replace them with your real details.

   Tips:
   - Put your own images in portfolio/assets/ and update the "src" paths.
   - Leave a link as "" to hide its button.
   - Pages listed in `pages` automatically appear in the nav, sticky-note
     index, command menu and terminal `cd` command.
   ========================================================================== */

window.SITE = {
  meta: {
    name: "Your Name",
    shortName: "you",
    handle: "your.handle",
    role: "full-stack developer",
    motto: "Ideas in the margins. Built for real.",
    location: "Your City, India",
    availability: "Open for freelance work",
    title: "Your Name — Developer Portfolio",
    description: "Projects, notes and things I'm building. Hey, I'm Your Name — a full-stack developer from Your City.",
    themeColor: "#081426"
  },

  /* ----------------------------------------------------------------------
     HOME / HERO
     ---------------------------------------------------------------------- */
  hero: {
    eyebrow: "📍 your desk · Your City",
    hello: "hey, i'm",
    name: "Your Name.",
    role: "full-stack developer",
    bio: "I sketch app ideas in the margins and then go home and actually build them. Websites, tools and small games — fast, thoughtful, with attention to the details most people skip.",
    primaryCta: { label: "See my work", page: "/projects" },
    secondaryCta: { label: "Pass me a note", page: "/contact" },
    stats: [
      { value: "4+", label: "years coding" },
      { value: "12+", label: "projects shipped" },
      { value: "∞", label: "cups of chai" }
    ],
    photo: {
      src: "assets/profile.svg",
      alt: "Portrait of Your Name",
      caption: "caught in 4K 📸",
      stamp: "that's me!"
    }
  },

  /* Tape-strip marquee of technologies */
  marquee: [
    "JavaScript", "TypeScript", "React", "Next.js", "Node.js", "Python",
    "Tailwind", "CSS", "MongoDB", "PostgreSQL", "Firebase", "Git",
    "Figma", "Vercel", "Linux"
  ],

  /* Social links — replace every URL and handle with your own */
  socials: [
    { name: "GitHub", url: "https://github.com/your.handle", short: "@your.handle", note: "Code, experiments and commits" },
    { name: "LinkedIn", url: "https://linkedin.com/in/your.handle", short: "in/your.handle", note: "Work history and connections" },
    { name: "Instagram", url: "https://instagram.com/your.handle", short: "@your.handle", note: "Photos and random snapshots" },
    { name: "X / Twitter", url: "https://x.com/your.handle", short: "@your.handle", note: "Builds in public" },
    { name: "Email", url: "mailto:you@example.com", short: "you@example.com", note: "The fastest way to reach me" }
  ],

  /* ----------------------------------------------------------------------
     PAGE INDEX (sticky notes on the home page + nav menu)
     color: yellow | pink | blue | mint
     ---------------------------------------------------------------------- */
  pages: [
    { id: "about",      num: "01", emoji: "🪪", title: "About",      blurb: "My story, my ID card and what keeps me up at night.", color: "yellow" },
    { id: "services",   num: "02", emoji: "🛠️", title: "Services",   blurb: "Things I can build for you.", color: "pink" },
    { id: "skills",     num: "03", emoji: "📝", title: "Skills",     blurb: "My report card. Actual marks, no tuition.", color: "blue" },
    { id: "projects",   num: "04", emoji: "📂", title: "Projects",   blurb: "Assignments I actually submitted.", color: "mint" },
    { id: "photos",     num: "05", emoji: "📸", title: "Photos",     blurb: "My memory box — every photo comes with a note.", color: "yellow" },
    { id: "playground", num: "06", emoji: "🎮", title: "Playground", blurb: "Doodle, toss paper balls, get homework excuses.", color: "pink" },
    { id: "contact",    num: "07", emoji: "✉️", title: "Contact",    blurb: "Pass me a note — or slide into my DMs.", color: "blue" }
  ],

  /* ----------------------------------------------------------------------
     ABOUT PAGE
     ---------------------------------------------------------------------- */
  about: {
    badge: "a different kind of ordinary ✦",
    headline: "Not a topper. A builder.",
    sub: "Somewhere between dreams & reality — that's where I build.",
    idCard: {
      school: "THE BACK BENCH ACADEMY",
      label: "STUDENT ID",
      roll: "07",
      class: "Section · Dev",
      hobbies: "Code · Music · Games",
      validTill: "Forever",
      backTitle: "If found, please return to the desk.",
      backText: "Holder of this card is allowed to sketch wild ideas, build cool stuff and reply to messages at 2 AM.",
      flipHint: "tap the card to flip it ↻"
    },
    bio: [
      "I'm Your Name, a self-taught developer from Your City. While everyone else was copying notes from the board, I was sketching app ideas in the margins — and then going home to actually build them.",
      "I design and build websites, web apps and small tools, with a soft spot for speed, clean interfaces and the tiny details most people never notice. I don't talk much about what I'm building. I just ship it."
    ],
    currently: [
      "Building **this portfolio & my next side project**",
      "Learning **TypeScript, system design & better UI**",
      "Playing **ranked matches after commits 🎮**",
      "Avoiding **unread emails (since forever)**"
    ],
    drives: [
      { emoji: "⚡", title: "Fast by default", text: "Nobody likes a slow page. I care about milliseconds.", color: "yellow" },
      { emoji: "🎨", title: "Details matter", text: "Good design is how a thing feels, not just how it looks.", color: "pink" },
      { emoji: "🧩", title: "Curious mind", text: "I take things apart to understand how they tick.", color: "blue" },
      { emoji: "🌱", title: "Always learning", text: "Today's experiment is tomorrow's shipped feature.", color: "mint" }
    ],
    stats: [
      { value: "4+", label: "years coding" },
      { value: "12+", label: "projects built" },
      { value: "8+", label: "people helped" },
      { value: "300+", label: "coffee runs" }
    ]
  },

  /* ----------------------------------------------------------------------
     SERVICES PAGE
     ---------------------------------------------------------------------- */
  services: {
    headline: "Things I build (instead of homework)",
    sub: "From a rough sketch to a live URL. Pick one and let's talk.",
    items: [
      { num: "01", emoji: "🌐", title: "Websites & Landing Pages", desc: "Fast, responsive, search-friendly sites that make a great first impression.", tags: ["HTML/CSS", "React", "Next.js"], note: "from idea to live in days" },
      { num: "02", emoji: "⚙️", title: "Web Apps & Dashboards", desc: "Full-stack apps with clean data flows, authentication and interfaces people enjoy using.", tags: ["Node.js", "Databases", "APIs"], note: "built to scale" },
      { num: "03", emoji: "📱", title: "UI Design & Prototypes", desc: "Wireframes and polished component systems, from Figma to working code.", tags: ["Figma", "Design Systems"], note: "pixel-honest" },
      { num: "04", emoji: "🤖", title: "Bots & Automation", desc: "Discord bots, scripts and small tools that quietly save you hours every week.", tags: ["Python", "Discord.js"], note: "set it and forget it" },
      { num: "05", emoji: "🐛", title: "Fixes & Performance", desc: "Slow site, broken layout, mysterious bug? I'll track it down and clean it up.", tags: ["Debugging", "Audits"], note: "quick turnaround" }
    ]
  },

  /* ----------------------------------------------------------------------
     SKILLS PAGE (report card)
     ---------------------------------------------------------------------- */
  skills: {
    headline: "My report card",
    sub: "Self-assessed marks, honestly rounded up. Hover or tap a row for the teacher's remark.",
    subjects: [
      { name: "HTML & CSS", marks: 94, tags: ["Semantic HTML", "Flex/Grid", "Animations"], remark: "Consistently neat handwriting. Exceptional layout sense." },
      { name: "JavaScript", marks: 91, tags: ["ES2024", "Async", "DOM"], remark: "Strong fundamentals, occasionally tries too clever a one-liner." },
      { name: "React / Next.js", marks: 88, tags: ["Hooks", "App Router", "State"], remark: "Very good at component discipline. Keeps learning." },
      { name: "Node.js & APIs", marks: 85, tags: ["Express", "REST", "Auth"], remark: "Reliable server work. Needs to write more tests." },
      { name: "Python", marks: 84, tags: ["Scripts", "Automation", "Data"], remark: "Quietly gets the job done every single time." },
      { name: "Databases", marks: 80, tags: ["PostgreSQL", "MongoDB", "Firebase"], remark: "Knows the schemas. Always double-checks the indexes." },
      { name: "Design & Figma", marks: 82, tags: ["Typography", "Spacing", "Prototypes"], remark: "Good eye for balance. Colour choices are bold." },
      { name: "Git & Deployment", marks: 89, tags: ["Git", "Vercel", "Linux"], remark: "Commits often, deploys fearlessly." }
    ],
    teacherRemark: "Shows real promise. Participates in class when building something he cares about. Keep shipping.",
    promotedLabel: "PROMOTED"
  },

  /* ----------------------------------------------------------------------
     PROJECTS PAGE
     grade: any short badge like "A+", "A", "WIP"
     demo / source: "" hides that button
     ---------------------------------------------------------------------- */
  projects: {
    headline: "Assignments I actually submitted",
    sub: "A few things I've designed, built and shipped. On time. Mostly.",
    featuredId: "nebula",
    items: [
      {
        id: "nebula", num: "01", year: "2026", grade: "A+", badge: "teacher's fav",
        title: "Nebula Dashboard",
        desc: "A real-time analytics dashboard with live charts, dark mode, role-based access and quick filtering.",
        tags: ["Next.js", "Node.js", "PostgreSQL"],
        image: "assets/project-1.svg",
        demo: "https://example.com/",
        source: "https://github.com/your.handle",
        details: [
          "Built a responsive analytics layout with live-updating charts and saved views.",
          "Added JWT auth with role-based permissions and server-side validation.",
          "Tuned queries and caching so the heaviest dashboard loads in under a second."
        ]
      },
      {
        id: "neon", num: "02", year: "2026", grade: "A", badge: "",
        title: "Neon Runner",
        desc: "A fast-paced browser platformer with combos, coins, sound effects and a local high-score board.",
        tags: ["JavaScript", "Canvas", "Game"],
        image: "assets/project-2.svg",
        demo: "https://example.com/",
        source: "https://github.com/your.handle",
        details: [
          "Custom canvas game loop with fixed-timestep physics and sprite animation.",
          "Procedural level chunks with increasing difficulty and combo multipliers.",
          "Keyboard and touch controls with saved high scores in localStorage."
        ]
      },
      {
        id: "matchday", num: "03", year: "2025", grade: "A+", badge: "",
        title: "Matchday Stats",
        desc: "A football stats tracker with player comparisons, match timelines and clean visual hotspots.",
        tags: ["React", "API", "Charts"],
        image: "assets/project-3.svg",
        demo: "",
        source: "https://github.com/your.handle",
        details: [
          "Fetches and caches match data from a public API with graceful empty states.",
          "Interactive comparison charts with filters by season, position and team.",
          "Mobile-first layout tested down to 320px screens."
        ]
      },
      {
        id: "studybuddy", num: "04", year: "2025", grade: "A", badge: "",
        title: "Study Buddy",
        desc: "A study companion that turns notes into flashcards, quizzes and short summaries.",
        tags: ["Python", "AI", "Web"],
        image: "assets/project-4.svg",
        demo: "",
        source: "https://github.com/your.handle",
        details: [
          "Paste notes or upload text, get structured quizzes and spaced-repetition decks.",
          "Tracks weak topics and suggests what to revise next.",
          "Exported as a small self-hostable web app."
        ]
      }
    ]
  },

  /* ----------------------------------------------------------------------
     PHOTOS / MEMORY BOX
     ---------------------------------------------------------------------- */
  photos: {
    headline: "My memory box",
    sub: "Little snapshots with handwritten notes pinned beside them.",
    items: [
      { src: "assets/memory-1.svg", title: "The desk setup", date: "12 Aug 2026", place: "Your City", year: "2026", note: "Where most of the late-night ideas happened. ChaiFuel™.", color: "yellow" },
      { src: "assets/memory-2.svg", title: "Evening walk", date: "03 Jun 2026", place: "Somewhere sunny", year: "2026", note: "Good ideas arrive when the laptop is closed.", color: "pink" },
      { src: "assets/memory-3.svg", title: "Idea #47", date: "19 Feb 2026", place: "Notebook page 42", year: "2026", note: "Still want to build this one someday.", color: "blue" }
    ]
  },

  /* ----------------------------------------------------------------------
     PLAYGROUND
     ---------------------------------------------------------------------- */
  playground: {
    excuseLines: [
      "My Wi-Fi saw the commit and fainted.",
      "I was debugging a feature I haven't written yet.",
      "The semicolon escaped and I had to chase it.",
      "I thought 'async' meant I could do this later.",
      "My keyboard is in a different time zone.",
      "It works on my machine, which is a server in the clouds.",
      "I was busy making the loading spinner feel emotions.",
      "The rubber duck called in sick today.",
      "I ran out of vertical margins.",
      "I'm not procrastinating, I'm doing pre-commit reflection."
    ]
  },

  /* ----------------------------------------------------------------------
     CONTACT — replace the email and social links
     ---------------------------------------------------------------------- */
  contact: {
    headline: "Got an idea? Pass me a note.",
    sub: "Websites, apps, tools or just a good conversation — my inbox is always open.",
    email: "you@example.com",
    note: "Usually reply within 24 hours",
    locationLabel: "Based in",
    formNote: "This template doesn't have a backend yet — submitting opens your email app with the message filled in. Wire up Formspree or Resend when you're ready."
  },

  /* ----------------------------------------------------------------------
     INTERACTIVE / SMALL TEXT LABELS
     ---------------------------------------------------------------------- */
  texts: {
    navHome: "home",
    navMenu: "menu",
    themeDark: "Deep Navy",
    themeLight: "Blueprint",
    teacherMode: "Teacher mode",
    commandHint: "type help and press enter ↵",
    promptUser: "you",
    featuredLabel: "TEACHER'S FAV",
    featuredHeading: "The assignment I'm most proud of.",
    featuredSub: "The one I'd happily show in an interview.",
    notebookHeading: "Pick a page from my notebook",
    notebookSub: "Every page is a different chapter. Some are even interesting.",
    ctaHeading: "Got an idea? Pass me a note.",
    ctaSub: "Tell me what you're building — I reply fast.",
    ctaButton: "Write a note",
    footerMade: "Built with too much chai and a plain text editor.",
    nextPage: "Next page →",
    backHome: "← Back to home",
    copyEmail: "Copy email",
    copied: "Copied!",
    searchPlaceholder: "Search assignments...",
    allTags: "All",
    noProjects: "No assignments found. Probably bunked.",
    viewDemo: "Live demo",
    viewSource: "Source",
    readMore: "Details",
    close: "Close",
    teacherTitle: "Physics Notes — Chapter 4: Kinematics",
    teacherBody: "A body continues in its state of rest or uniform motion unless acted upon by an external force. Please turn off the terminal and open your textbook."
  }
};

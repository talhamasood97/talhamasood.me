/**
 * SITE CONTENT — talhamasood.me
 *
 * This is the single file you edit for most content updates.
 * See CONTENT_GUIDE.md for full instructions on what to change and when.
 *
 * For writings / case studies: drop an MDX file in content/writings/ instead.
 */

export const siteContent = {

  // ─── NAV ───────────────────────────────────────────────────
  nav: {
    status: "Open to PM roles · Summer '26",
  },

  // ─── HERO ──────────────────────────────────────────────────
  hero: {
    meta: "Currently @ IIT Kanpur",
    headlineLine1: "Product-minded",
    headlineLine2: "operator, turning",
    headlineLine3: "messy journeys",
    headlineLine4: "into",
    headlineEmphasis: "shipped fixes.",
    sub: "Ex-PhonePe. Two years tracing user journeys across <strong>18+ insurance partners</strong>, finding where revenue quietly leaked, and partnering with product & engineering to plug the holes. Now at IIT Kanpur — and writing about it in public.",
    stats: [
      { num: "18", suffix: "+", label: "Insurance partners at PhonePe" },
      { num: "40", suffix: "+", label: "Channel clients at ICICI Lombard" },
      { num: "5", suffix: "+", label: "Cross-functional teams coordinated" },
      { num: "4", suffix: "+", label: "Scalable processes built & shipped" },
    ],
  },

  // ─── WORK ─────────────────────────────────────────────────
  // PhonePe + ICICI Lombard only.
  // IIT Kanpur and VIT live in the Education section below.
  work: [
    {
      logo: "M",
      logoSrc: "/logos/mastercard.jpg",
      logoStyle: { background: "#252525", color: "#fff" },
      role: "Strategy Intern",
      company: "Mastercard",
      location: "India",
      dates: "SUMMER '26",
      isUpcoming: true,
      bullets: [
        "Upcoming role — joining Mastercard's Strategy team as an intern this summer.",
      ],
    },
    {
      logo: "P",
      logoSrc: "/logos/phonepe.jpg",
      logoStyle: { background: "#5f259f", color: "#fff", fontStyle: "italic" },
      role: "Senior Process Analyst, Insurance",
      company: "PhonePe",
      location: "Bengaluru",
      dates: "AUG '23 — JUL '25",
      bullets: [
        "Led org-wide initiatives to identify and plug revenue leakages across 15+ insurance partners using journey tracking and data analysis — the kind of work that lives between product and ops.",
        "Collaborated with Product & Engineering to design real-time CX visibility systems; reduced drop-offs by 20% in high-churn journeys by surfacing the exact moment users abandoned.",
        "Overhauled the motor insurance product catalogue — cut 2W errors from 10% to <2% and 4W errors from 7% to <2% by cleaning data taxonomy and rebuilding intake processes.",
        "Streamlined recurring BAU processes by building AI-assisted scripts, reducing manual effort by 33% and cutting reporting turnaround time significantly.",
        "Improved ticket resolution time by 35% by coordinating vendor SLAs, CX feedback loops, and targeted debugging with the engineering team.",
      ],
    },
    {
      logo: "i",
      logoSrc: "/logos/icici-lombard.jpg",
      logoStyle: { background: "#ad1e23", color: "#fff" },
      role: "Operations Manager, Consulting & Analytics",
      company: "ICICI Lombard GIC",
      location: "Bengaluru",
      dates: "JUL '20 — NOV '21",
      bullets: [
        "Drove business operations and devised strategies for 40+ channel partners using a dedicated SaaS CRM — primary point of contact between partners, the product team, and senior leadership.",
        "Built automated dashboards and tracking models that cut manual reporting hours by 30% and gave leadership real-time visibility into partner performance.",
        "Increased YoY client retention from 8% to 35% in a single year by analysing churn drivers and implementing targeted re-engagement strategies.",
        "Worked directly with the product team to beta-test new features, gather structured user feedback, and establish acceptance criteria — my first exposure to the product process from the inside.",
      ],
    },
  ],

  // ─── EDUCATION ─────────────────────────────────────────────
  education: [
    {
      logo: "IK",
      logoSrc: "/logos/iit-kanpur.jpg",
      logoStyle: { background: "#0b3d2e", color: "#a8d5ba", fontFamily: "var(--font-fraunces)" },
      institution: "Indian Institute of Technology, Kanpur",
      degree: "MBA",
      dates: "2025 — 2027",
      note: "Sharpening product, strategy, and analytics instincts at one of India's top engineering institutes. Exploring product management, fintech, and consumer internet — and writing case studies in public.",
      tags: ["Product Management", "Strategy", "Fintech"],
    },
    {
      logo: "VIT",
      logoSrc: "/logos/vit.jpg",
      logoStyle: { background: "#162040", color: "#e8c97a", fontFamily: "var(--font-jetbrains)" },
      institution: "VIT Vellore",
      degree: "B.Tech, Electrical & Electronics Engineering",
      dates: "2016 — 2020",
      note: "Where the systems thinking and problem-solving foundation was built. The engineering instinct that makes the product work more rigorous — and the habit of tracing problems to root causes, not symptoms.",
      tags: ["Electrical Engineering", "Systems Thinking"],
    },
  ],

  // ─── OPERATING PRINCIPLES ──────────────────────────────────
  principles: [
    {
      num: "/01",
      title: "Find the leak before pitching the feature.",
      body: "Most \"growth ideas\" are distractions from a broken funnel. I always trace the journey first — drop-off points are usually screaming louder than any roadmap doc.",
    },
    {
      num: "/02",
      title: "Ship the smallest fix that proves the thesis.",
      body: "If a hypothesis can be tested with a script, a Sheet, and a Slack message — do that before scoping a sprint. Speed of learning > size of solution.",
    },
    {
      num: "/03",
      title: "Dashboards are products too.",
      body: "If nobody opens your dashboard daily, it doesn't exist. Treat internal tooling with the same UX rigour as customer-facing surfaces.",
    },
    {
      num: "/04",
      title: "Operators see what analysts miss.",
      body: "The best product insights come from sitting in the support queue, not the strategy deck. I owe my best ideas to angry users and tired ops teammates.",
    },
    {
      num: "/05",
      title: "Quantify the obvious. Question the certain.",
      body: "\"Everyone knows X\" is where most product debt hides. I write numbers next to the obvious and ask why next to the certain.",
    },
    {
      num: "/06",
      title: "Build in public, even when it's ugly.",
      body: "The best feedback I've ever gotten came from shipping rough things early. Polish is a tax you pay later, not a prerequisite.",
    },
  ],

  // ─── UPCOMING WRITINGS ─────────────────────────────────────
  // Live pieces are auto-loaded from content/writings/*.mdx
  // Add non-live pieces here (In progress / Drafting / Planned)
  upcomingWritings: [
    {
      tag: "Teardown",
      title: "Why PhonePe Insurance's funnel leaks where it does",
      description: "A walkthrough of the three highest-impact drop-off points in insurance purchase flows — and the fixes I'd ship first if I were PM.",
      readTime: "8 min read",
      status: "In progress",
    },
    {
      tag: "Strategy memo",
      title: "If I were PM at Zepto: the next 90 days",
      description: "A zero-to-one PM plan for the dark-store category. Inputs, hypotheses, and the metrics that would actually matter on day 91.",
      readTime: "12 min read",
      status: "Drafting",
    },
    {
      tag: "Deep dive",
      title: "How operations work becomes product instinct",
      description: "The frames I carry from 4 years in ops that no PM bootcamp taught me — and how I'd have been a worse PM without them.",
      readTime: "~7 min read",
      status: "Drafting",
    },
  ],

  // ─── PROJECTS ──────────────────────────────────────────────
  projects: {
    featured: {
      name: "Stock",
      nameEmphasis: "Health",
      tag: "The hero project",
      status: "live" as const,
      description: "An institutional-grade NSE portfolio intelligence bot that delivers 3 scheduled Telegram briefs per trading day. Synthesises 7 contextual layers — fundamentals, sector benchmarks, stateful memory, news, earnings, technicals, and portfolio impact — into decision-ready briefs sorted by ₹ impact, not % move. Stateful conviction scoring (1–10) per holding.",
      why: "Every existing stock tracking app optimised for noise. I wanted signal. The PM lesson: trust is the actual feature — especially in financial products.",
      metrics: ["7 context layers", "3 briefs / day", "₹0 monthly cost"],
      tech: ["Python", "SQLite", "Gemini API", "Groq API", "Telegram Bot", "pandas-ta", "yfinance"],
      github: "https://github.com/talhamasood97/StockHealth",
    },
    others: [
      {
        name: "Dua",
        nameEmphasis: "Vault",
        status: "live" as const,
        description: "A clean, searchable archive of authentic Islamic duas with verified sources. Built because every existing app buried sourcing behind ads and dark patterns.",
        why: "Trust as the actual feature — especially in religious content. Stripped everything down to the dua and its source.",
        tech: ["TypeScript", "React", "Next.js"],
        github: "https://github.com/talhamasood97/DuaVault",
      },
      {
        name: "vibe",
        nameEmphasis: "path",
        status: "wip" as const,
        description: "An experiment in mood-driven discovery. Exploring how taste and emotion can replace search bars as the primary interface for finding things you'll love.",
        why: "Search assumes you know what you want. Vibes assume you know how you feel. These are different entry points into the same need.",
        tech: ["TypeScript", "React"],
        github: "https://github.com/talhamasood97/vibepath",
      },
    ],
  },

  // ─── TOOLKIT ───────────────────────────────────────────────
  toolkit: {
    product: [
      "Product Strategy", "Roadmapping", "User Research", "Journey Mapping",
      "PRD Writing", "A/B Testing", "Stakeholder Management", "OKRs",
      "Revenue Leakage Analysis", "CRM (Salesforce · Zoho)",
    ],
    data: [
      "SQL", "Python (scripting)", "pandas", "Google Sheets",
      "Excel", "Looker / Metabase", "Data Analysis", "Dashboard Design",
    ],
    build: [
      "HTML · CSS", "TypeScript", "React", "Next.js",
      "Git", "Telegram Bot API", "Gemini API", "Groq API", "SQLite",
    ],
    communication: {
      credential: "Toastmasters — Competent Communicator",
      detail: "Completed the 10-speech Competent Communication manual through Toastmasters International. Competition-level public speaking in English, Hindi, and Urdu.",
      languages: ["English", "Hindi", "Urdu"],
      note: "PMs who can tell stories ship better products.",
    },
  },

  // ─── NOW ───────────────────────────────────────────────────
  // Update this monthly. Just edit the items array.
  now: {
    month: "April 2026",
    items: [
      "Completing Year 1 of MBA at IIT Kanpur — product strategy, analytics, and a lot of case competitions.",
      "Writing the PhonePe Insurance funnel teardown — the piece closest to my actual edge.",
      "Shipping StockHealth v2 with expanded technical analysis and sector rotation signals.",
      "Actively exploring PM internship opportunities for Summer '26. Open to fintech, consumer internet, and B2B SaaS.",
    ],
  },

  // ─── SHELF ─────────────────────────────────────────────────
  shelf: {
    books: [
      {
        title: "Inspired",
        author: "Marty Cagan",
        note: "The book that made my ops work click as product work. Non-negotiable for anyone pivoting to PM. Second read hits differently.",
      },
      {
        title: "Continuous Discovery Habits",
        author: "Teresa Torres",
        note: "Changed how I think about research cadence. Discovery isn't a phase — it's a habit. The weekly customer interview rhythm is now locked in.",
      },
      {
        title: "Escape Velocity",
        author: "Geoffrey Moore",
        note: "Strategy for navigating product maturity cycles. Required reading for anyone working in fintech or insurance.",
      },
    ],
    watching: [
      {
        title: "Drive to Survive",
        sub: "Netflix · Formula 1",
        note: "A masterclass in turning a legacy sport into a product story. Every season is a case study in audience expansion and how narrative beats performance for mainstream adoption.",
      },
      {
        title: "Severance",
        sub: "Apple TV+",
        note: "The best show about work-life separation ever made. Also deeply unsettling in the best way. Lumon Industries has the worst product culture I've ever seen.",
      },
    ],
    reading: [
      {
        title: "Selected Ghazals",
        author: "Mirza Ghalib",
        note: "Every good PM needs a language for the things numbers can't say. Urdu poetry is my counterweight to dashboards. Ghalib wrote about longing in a way that somehow explains user retention.",
      },
    ],
  },

  // ─── FOOTER ────────────────────────────────────────────────
  footer: {
    headline: "Let's",
    headlineEmphasis: "build",
    headlineSuffix: "something.",
    sub: "Open to PM internships for Summer '26 and conversations about products, strategy, fintech, or anything worth talking about.",
    links: [
      { label: "mtmasood25@iitk.ac.in", href: "mailto:mtmasood25@iitk.ac.in" },
      { label: "LinkedIn", href: "https://linkedin.com/in/mohd-talha-masood-84b488138" },
      { label: "GitHub", href: "https://github.com/talhamasood97" },
      { label: "Resume PDF", href: "/resume.pdf" },
    ],
  },

} as const;

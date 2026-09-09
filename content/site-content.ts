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
    status: "MBA '27, IIT Kanpur",
  },

  // ─── HERO ──────────────────────────────────────────────────
  hero: {
    headline: "I find where products break, then I fix them.",
    body: "Before business school, I spent two years at PhonePe working on insurance operations. I wasn't a PM, but I sat close enough to the product to see how things actually broke: funnels that leaked revenue, catalogues full of bad data, support queues that told you more than any dashboard could. Last summer I interned at Mastercard, where I built an AI tool that turned a 2.5-hour analyst workflow into a 15-minute one. Now I'm finishing my MBA at IIT Kanpur and looking for a product role.",
    ctas: [
      { label: "Read my writing →", href: "#writing" },
      { label: "Resume ↓", href: "/resume.pdf" },
    ],
  },

  // ─── WORK ─────────────────────────────────────────────────
  work: [
    {
      logo: "M",
      logoSrc: "/logos/mastercard.jpg",
      logoStyle: { background: "#ff5f00", color: "#fff" },
      role: "Intern, Finance Strategy",
      company: "Mastercard",
      location: "Gurugram",
      dates: "SUMMER '26",
      bullets: [
        "I built SHARP, an LLM-based tool on Microsoft Copilot that automates benchmark retrieval for the Value Quantification team. The old process took an analyst about 2.5 hours per request. SHARP does it in 15 to 20 minutes. I also designed a confidence-scoring rubric so stakeholders could see how much to trust each output, because fast answers aren't useful if nobody knows when they're wrong.",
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
        "This is where I learned to think in user journeys. I worked across 15+ insurer partnerships, tracing where people dropped off during insurance purchases and where revenue quietly leaked out. I worked with five analysts and the engineering team to build a real-time journey tracker, and we managed to cut drop-offs by 20% on the worst funnels. I also overhauled the motor insurance catalogue, getting 2W/4W data errors down from 10%/7% to under 2%. Most of what I know about how products actually work in practice comes from this job.",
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
        "My first job out of college. I ran consulting engagements for 40+ auto dealership partners, mostly translating CRM and MIS data into something the leadership team could act on. One account had 8% year-on-year retention, which everyone had accepted as normal. I spent a year figuring out why and brought it up to 35%. I also worked with the product team on new SaaS feature launches, writing user stories and managing timelines through Jira. That was when I first noticed the gap between a feature being shipped and a feature being used.",
      ],
    },
  ],

  // ─── BELIEFS ────────────────────────────────────────────────
  beliefs: [
    {
      num: "/01",
      title: "The support queue knows more than the strategy deck.",
      body: "At PhonePe I spent months running SQL queries to understand why users dropped off. Then one day I sat with the CX team and listened to actual support calls. I learned more in that afternoon than I had in weeks of data analysis. The data tells you what happened. The person on the phone tells you why.",
    },
    {
      num: "/02",
      title: "Most growth ideas are broken funnels in disguise.",
      body: "The motor catalogue at PhonePe had a 10% error rate on 2W listings. Nobody was asking for a new feature to fix it. But once we cleaned the data, conversion improved without changing a single screen. Sometimes the highest-impact work is the least interesting to talk about in a meeting.",
    },
    {
      num: "/03",
      title: "An AI output without a confidence signal is just a guess.",
      body: "When I built SHARP at Mastercard, the speed was the obvious win: 2.5 hours down to 15 minutes. But the thing stakeholders actually cared about was the scoring rubric. They wanted to know which answers to trust and which ones to verify. I think about that a lot when I see AI products that present every output with equal confidence.",
    },
    {
      num: "/04",
      title: "If you're the user, you can't fake the problem.",
      body: "I built StockHealth because I was frustrated with my own stock alerts. I built VibePath because planning a weekend trip from Kanpur was genuinely annoying. Working on something where you feel the problem yourself is different from working on something where you have to imagine the problem. The questions you ask are sharper.",
    },
  ],

  // ─── UPCOMING WRITINGS ─────────────────────────────────────
  // Live pieces are auto-loaded from content/writings/*.mdx
  // Add non-live pieces here (In progress / Drafting / Planned)
  upcomingWritings: [
    {
      tag: "Teardown",
      title: "Where PhonePe Insurance loses people",
      description: "I spent two years watching the insurance purchase funnel from the inside. Here are the three drop-off points that hurt the most, and what I would change first.",
      readTime: "8 min",
      date: "Nov '26",
      status: "In progress",
    },
    {
      tag: "Reflection",
      title: "Ops people make underrated PMs",
      description: "Two years in insurance operations, then a summer building AI tools. Some thoughts on why people who've worked close to the mess tend to build differently.",
      readTime: "7 min",
      date: "Jan '27",
      status: "Drafting",
    },
  ],

  // ─── PROJECTS ──────────────────────────────────────────────
  projects: {
    featured: {
      name: "vibe",
      nameEmphasis: "path",
      tag: "",
      status: "live" as const,
      description: "Planning a weekend trip from a Tier 2 city in India means juggling Google Maps, MakeMyTrip, blog posts, and WhatsApp groups at the same time. VibePath takes your budget, where you're starting from, and what kind of trip you want, and gives you three fully costed itineraries across 62 destinations. Budget is a slider, not a filter. A second LLM fact-checks the first one's suggestions before you see them.",
      why: "",
      metrics: [] as string[],
      tech: ["TypeScript"],
      github: "https://github.com/talhamasood97/vibepath",
      live: "https://vibepath.pages.dev",
    },
    others: [
      {
        name: "Stock",
        nameEmphasis: "Health",
        status: "live" as const,
        description: "I got tired of stock alerts that told me a stock moved 3% without telling me whether that mattered for my actual portfolio. StockHealth sends me Telegram briefs three times a day, sorted by rupee impact instead of percentage. It has a conviction score per holding (1 to 10) that only updates when there's evidence across seven data layers: fundamentals, sector benchmarks, news, earnings, technicals, memory, and portfolio impact. Runs entirely on free-tier APIs.",
        tech: ["Python"],
        github: "https://github.com/talhamasood97/StockHealth",
      },
      {
        name: "Dua",
        nameEmphasis: "Vault",
        status: "live" as const,
        description: "Every dua app I tried either had no source verification or buried it behind ads. DuaVault is a simple archive where every dua links to its authentic source. I built it mostly for myself, but it clarified something I keep thinking about: in religious content, people won't use your product if they can't verify what it's telling them.",
        tech: ["TypeScript"],
        github: "https://github.com/talhamasood97/DuaVault",
      },
    ],
  },

  // ─── NOW ───────────────────────────────────────────────────
  // Update this monthly. Just edit the items array.
  now: {
    month: "Sep 2026",
    items: [
      "Second year at IIT Kanpur, after a summer at Mastercard.",
      "Currently at e-Stone Technology as a Founder's Office intern, working on AI-led business efficiency and automation for their IT solutions practice (Navi Mumbai and New York).",
      "Still maintaining VibePath and learning from how people actually use it.",
      "Re-reading Marty Cagan's Inspired.",
      "Following what's left of the F1 season.",
      "Reading Urdu poetry when I can.",
    ],
  },

  // ─── SHELF ─────────────────────────────────────────────────
  shelf: {
    books: [
      {
        title: "Inspired",
        author: "Marty Cagan",
        note: "Read it once before PhonePe and thought it was good advice. Read it again after, and realized half the things I'd figured out at work already had names in this book.",
      },
    ],
    watching: [
      {
        title: "Drive to Survive",
        sub: "Netflix, Formula 1",
        note: "Formula 1 was a niche European sport for decades, and then Netflix turned it into a global thing without losing the existing audience. That's a hard thing to pull off.",
      },
    ],
    reading: [
      {
        title: "Ghalib's Ghazals",
        author: "Mirza Ghalib",
        note: "I read Ghalib because I like Urdu poetry, not because it makes me a better PM. Though it does remind me that most things worth saying resist being said clearly on the first try.",
      },
    ],
  },

  // ─── FOOTER ────────────────────────────────────────────────
  footer: {
    headline: "Get in touch.",
    sub: "Looking for roles in product, growth, or strategy starting 2027. Happy to talk about anything on this site, or anything not on it. Email works best.",
    links: [
      { label: "talhamasood95@gmail.com", href: "mailto:talhamasood95@gmail.com" },
      { label: "LinkedIn", href: "https://linkedin.com/in/mtmasood25" },
      { label: "GitHub", href: "https://github.com/talhamasood97" },
      { label: "Resume", href: "/resume.pdf" },
    ],
    copyright: "© 2026 Talha Masood",
  },

} as const;

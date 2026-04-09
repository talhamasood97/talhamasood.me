# Content Guide — talhamasood.me

> How to update the site without touching the layout or code.
> Everything you need to edit lives in two places: `content/site-content.ts` and `content/writings/`.

---

## 1. Update the "Now" section (do this monthly)

Open `content/site-content.ts` and find the `now` block:

```ts
now: {
  month: "April 2026",       ← Change this to the current month
  items: [
    "Line 1.",               ← Edit, add, or remove lines here
    "Line 2.",
  ],
},
```

Each item in `items` becomes one bullet on the site. Keep it to 3–5 items, present tense.

---

## 2. Publish a new writing / case study

**Step 1:** Create a new file in `content/writings/`. Name it with hyphens, no spaces:
```
content/writings/zepto-pm-plan.mdx
```

**Step 2:** Add frontmatter at the top of the file:
```yaml
---
title: "If I were PM at Zepto: the next 90 days"
tag: Strategy memo
description: "A zero-to-one PM plan for the dark-store category."
date: "2026-06-01"
readTime: "12 min read"
status: live
---
```

Field reference:
| Field | What it does |
|-------|-------------|
| `title` | The headline shown on the card and the writing page |
| `tag` | Small label — e.g. "Teardown", "Build Log", "Strategy memo", "Deep dive" |
| `description` | One-sentence summary shown on the card |
| `date` | ISO date `YYYY-MM-DD` — used for sorting |
| `readTime` | Shown in the card footer — e.g. "10 min read" |
| `status` | `live` = published. `draft` = hidden from the site |

**Step 3:** Write the content below the frontmatter using standard Markdown.

**Step 4:** Remove the piece from `upcomingWritings` in `site-content.ts` if it was listed there.

**Step 5:** Deploy (see Section 6).

The card will automatically appear on the site, sorted by date, with a green "Live" badge.

---

## 3. Add a new project

Open `content/site-content.ts` and find the `projects.others` array. Add a new object:

```ts
{
  name: "Project",          ← First part of the name (plain)
  nameEmphasis: "Name",     ← Second part shown in italic accent green
  status: "live",           ← "live" or "wip"
  description: "What it does in 1–2 sentences.",
  why: "One sentence on why you built it.",
  tech: ["TypeScript", "React"],
  github: "https://github.com/talhamasood97/repo-name",
},
```

To make something the **featured project** (full-bleed top card), edit the `projects.featured` block instead.

---

## 4. Update the Shelf

Open `content/site-content.ts` and find the `shelf` block. Three sub-arrays:

- `shelf.books` — add/edit book objects: `{ title, author, note }`
- `shelf.watching` — add/edit: `{ title, sub, note }` (sub = platform/year)
- `shelf.reading` — for poetry, essays, etc.: `{ title, author, note }`

---

## 5. Update hero stats

All four stats are in `siteContent.hero.stats`. Only change these if you have a new real number:

```ts
{ num: "15", suffix: "+", label: "Insurance partners at PhonePe" },
```

**Rule: never invent metrics.** Every number must be sourced from real work.

---

## 6. Deploy changes

After editing content, deploy with:

```bash
git add .
git commit -m "content: update [what you changed]"
git push
```

Vercel auto-deploys on every push to `main`. The site will update in ~30 seconds.

---

## 7. What NOT to edit (unless you know what you're doing)

| File/folder | What it controls |
|-------------|-----------------|
| `app/globals.css` | Design tokens, colors, fonts |
| `components/` | All layout and UI |
| `app/layout.tsx` | HTML head, metadata, font loading |
| `app/page.tsx` | Page structure and section order |
| `lib/writings.ts` | MDX file reading logic |

---

## Frontmatter cheatsheet for writings

```yaml
---
title: "Title Goes Here"
tag: Teardown | Strategy memo | Build Log | Deep dive | Reflection
description: "One sentence shown on the card."
date: "YYYY-MM-DD"
readTime: "X min read"
status: live | draft
---
```

Valid `tag` values (pick one, or invent your own):
- `Teardown` — product breakdown with critique
- `Strategy memo` — "If I were PM at X" format
- `Build Log` — how you built a project
- `Deep dive` — long-form research or analysis
- `Reflection` — personal / career perspective

---

*Last updated: April 2026*

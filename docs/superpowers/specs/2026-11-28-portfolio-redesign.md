# Portfolio redesign + SEO/AEO — design record (2026-11-28)

**Intent.** Refresh the portfolio with current work (Eddy, Fire TV Debloat, Cue, Lumen, LifeOS, Mac write-up), a
modern design the owner approved through several rounds of local prototypes, and make the site findable by search and
AI answer engines.

## Decided by the owner
- **Hero:** black-and-white tile mosaic of his portrait with sparse accent-cyan tiles, keyed-out backdrop; italic serif
  name as the single h1; meta row ("Currently", "Based in: India" — no live time); availability pill. The portrait
  scatters on scroll down and reassembles on scroll up. Light mode keeps a light hero (darkened print of the portrait).
- **Selected work:** four production projects as a rack of "case files" (one open, the others' index tabs peeking).
- **Independent work:** six-row rail of matching icons + a detail stage; honest stage labels; Lumen and LifeOS marked
  as concept sketches; Fire TV credits its MIT forks.
- **Separate Education section**; **light/dark toggle**, remembered, following the system by default.
- **Contact:** email button plus WhatsApp, LinkedIn, GitHub, Instagram as matching pills.
- Rejected along the way: bento-only layouts (one item in focus), horizontal accordion (tall empty collapsed
  columns), the 3D scroll fly-through, the "Fig. 01" caption, an always-dark hero.

## Approaches for the port
- **Picked:** keep the verified prototype as server-rendered HTML (`home.html`) + its vanilla script (`public/home.js`)
  + `globals.css`, fonts via `next/font`. Identical to what was approved; all copy in the initial HTML for crawlers.
- Rejected: rewriting into React components — large, risky re-implementation of an approved, verified design with no
  data-driven need. Revisit if the page starts needing data.

## SEO / AEO
- Canonical `https://www.indraneeldutta.com`; metadata, Open Graph (profile) and Twitter card with a hero preview image.
- JSON-LD `@graph`: Person (job, employer, education, knowsAbout, sameAs), WebSite, ProfilePage, ItemList of projects.
- `sitemap.xml`, `robots.txt` (all crawlers allowed, AI included), `llms.txt` served as Markdown.
- Lighthouse (mobile, 2026-11-28): Accessibility 100, Best Practices 100, SEO 100, Agentic Browsing 100; CLS 0.044.

## Known limits
- Not tested in Safari, on real phones, or with a screen reader. Performance score not measured (the audit tool used
  excludes it).

## Freelance positioning (decided 2026-11-28)
- Audience: freelance clients first, still open to the right remote role. Label: "Freelance AI engineer" (not an agency).
- Engagements offered: fixed-scope projects, monthly retainers, hourly/contract, full product builds.
- Added: "What I build for you" services section, "Hiring questions" Q&A (FAQPage JSON-LD must match its visible text
  word for word), Service offers on the Person, "Hire me" in llms.txt, pill "Available for freelance".
- Live check after deploy: portrait renders (canvas lit pixels), schema.org validator 0 errors / 0 warnings,
  Lighthouse mobile 100/100/100/100.
- Lesson: a scroll-scatter change shipped a blank portrait on production (0/0 before the canvas was sized under slow
  image loads); local checks missed it because local images load instantly. Test asset-dependent code with delayed
  images, and check the live hero first after every deploy.

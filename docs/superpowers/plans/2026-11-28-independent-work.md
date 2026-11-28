# Independent Work Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans. Steps use checkbox (`- [ ]`) syntax.

**Goal:** Add a card-grid "Independent work" section with six honestly-labelled projects.

**Architecture:** One `sideProjects` data array and one `<section>` in `src/app/page.tsx`, styled with the
page's existing CSS variables and inline-style pattern; a `.side-card` hover rule in `globals.css`.

**Tech Stack:** Next.js 16 (App Router), React 19, inline styles + `globals.css`.

**Spec:** `docs/superpowers/specs/2026-11-28-independent-work-design.md` (card copy approved in conversation 2026-11-28).

## Global Constraints
- Section label `02 — Independent work`, `id="independent"`; following sections renumber to 03 Experience, 04 Education, 05 Toolkit, 06 Contact.
- Only Fire TV Debloat links out: `https://github.com/meneel/firetvdebloate`.
- Fire TV card credits CleanYourTV (Gathin) and dumbtv, MIT.
- Grid: 2 columns desktop, 1 column below ~720px, no horizontal scroll at 375px.

## Review Focus
- 375px phone width: cards stack, long tags wrap, no overflow → checked by screenshot in Task 1.
- Nav: "Independent" link highlights via scroll-spy when the section is in view → checked in browser.
- Light theme: status labels and borders stay legible → screenshot in both themes.
- External link opens in a new tab with `rel="noopener"` and a visible ↗.
- Reduced motion: cards still appear (they use the existing `data-reveal`, which the CSS already handles).

---

### Task 1: Independent work section

**Files:** Modify `src/app/page.tsx` (data near `projects`; section after `#projects`; nav list; scroll-spy ids; section numbers), `src/app/globals.css` (`.side-card` hover).

- [ ] Add `sideProjects: { status: string; title: string; hook: string; body: string; credit?: string; tags: string[]; href?: string }[]` with the approved copy.
- [ ] Render the section; add nav link and `"independent"` to the scroll-spy list; renumber labels.
- [ ] Verify: `npm run lint && npm run build` pass.
- [ ] Verify in browser (dev server): desktop and 375px screenshots, dark and light, nav highlight.
- [ ] Commit.

@AGENTS.md

# Portfolio: working rules

Architecture (homepage as static `home.html` + `/home.js`, subpages from `content.ts` via `DocPage.tsx`, the `#lg` glass filter) is documented in `README.md`. Read it first.

- **Deploy only when the owner says "deploy it".** Pushing `main` is the deploy (Vercel, ~45s). Show changes locally first when asked. After a deploy, fast-forward `redesign-portfolio` to `main`.
- **Links between pages stay plain `<a>`** (full page loads); `/home.js` runs once per document.
- **Copy rules:** British spelling, curly apostrophes (’). The `faq` array in `src/app/page.tsx` must match the homepage Q&A word for word. Keep `public/llms.txt` in step with visible copy. The Greychain claim is "100+ analysts’ work automated" (the CV says the platform replaced manual teams of 100+ analysts); never "roles automated/replaced". Don't add claims the CV doesn't support.
- **Settled facts:** Anervea.AI Jul 2025 – Dec 2025; Karbon Card Jul 2023 – Jun 2025; Leakfinder stays off the site; email/phone on the site are intentional.
- **Before every deploy:** `npx tsc --noEmit`, `npx eslint src`, `npm run build`; after editing `home.html`, compare tag counts against `git show HEAD:src/app/home.html`; check pages at 390/768/1440 in both themes; test page-to-page navigation, not only direct loads.
- **After every deploy:** check the live hero portrait renders first (canvas lit-pixel count settles in ~2.5s), then all 11 sitemap URLs.
- Never touch the owner's GitHub profile without a yes. Agent-reach is read-only: never post for the owner.

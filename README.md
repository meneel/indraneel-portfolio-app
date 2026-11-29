# indraneel-portfolio-app

Portfolio site for Indraneel Dutta, live at <https://www.indraneeldutta.com> (Vercel; the bare domain redirects to `www`).

## How the page is built

The home page is a server-rendered HTML document with a small vanilla script on top, so crawlers and AI answer engines read all the content without running JavaScript.

| File | What it holds |
|---|---|
| `src/app/home.html` | All page markup and copy: hero, case files (Selected work), Independent work, Experience, Education, Contact |
| `src/app/globals.css` | All styles, both themes (dark and light tokens on `:root[data-theme]`) |
| `public/home.js` | Interactions: case-file tabs, Independent rail, Experience rows, theme toggle, header fold, portrait mosaic and scroll scatter |
| `public/images/` | Portrait and project images |
| `src/app/page.tsx` | Renders `home.html`, adds the JSON-LD structured data, loads `home.js` |
| `src/app/layout.tsx` | Metadata (title, description, canonical, Open Graph/Twitter), fonts, theme-before-paint script |
| `src/app/site.ts` | Site URL, name, description and profile links used by metadata and JSON-LD |
| `src/app/sitemap.ts`, `src/app/robots.ts`, `public/llms.txt` | Search and AI-crawler files |
| `src/app/opengraph-image.jpg` | Link-preview image (also `twitter-image.jpg`) |
| `src/app/content.ts` | Copy for the subpages: hire page, 4 services, 4 case studies, the Mac write-up |
| `src/app/DocPage.tsx` | Template for those subpages (header, sections, JSON-LD, contact block reused from `home.html`) |
| `src/app/services/[slug]`, `work/[slug]`, `hire-freelance-ai-engineer`, `writing/…` | Subpage routes; `not-found.tsx` is the 404 |
| `src/app/layout.tsx` (SVG `#lg`) | Liquid-glass header filter, Chromium only (`html.lg`); other browsers get plain blur |

To change copy, edit `home.html` and, where the same facts appear, `content.ts`, `page.tsx` (JSON-LD), `public/llms.txt` and `site.ts`.

Links between pages are plain `<a>` (full page loads) on purpose: `home.js` runs once per document, so client-side navigation back to the homepage would leave it inert. After changes, test moving between pages with the site's own links, not only direct loads.

## Develop

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

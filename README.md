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

To change copy, edit `home.html` and, where the same facts appear, `page.tsx` (JSON-LD), `public/llms.txt` and `site.ts`.

## Develop

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
```

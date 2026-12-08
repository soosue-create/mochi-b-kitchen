# Mochi B. Kitchen

Food blog by Mochi B. — recipes and kitchen hacks using Hagen's, KoBens, Jishins and Nagaawa products from Golaa.

Live site: https://mochi-b.vercel.app

- `site.js` — all the content and the page logic. Recipes are in the `POSTS` list, kitchen hacks in `TIPS`, longer Kitchen Hacks guides in `GUIDES`, product links in `PRODUCTS`.
- `template.html` — the page design (header, sections, footer, styles).
- `build.mjs` — makes one real page per recipe, hack and guide (with its own title, description, Google recipe/article data), plus `sitemap.xml` and `robots.txt`, into `dist/`.
- Images sit next to `template.html`.

Page addresses: `/recipes/<id>/`, `/kitchen-hacks/<id>/`, `/about/`, `/contact/`. Old `#id` links redirect to these.

Every push to `main` is built and published by Vercel automatically (`vercel.json` runs `node build.mjs`). To check locally: `node build.mjs`, then open `dist/`.

// Builds one real HTML page per post so Google can find and show each one.
// Vercel runs this on every push (see vercel.json). Run locally with: node build.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const root = path.dirname(new URL(import.meta.url).pathname);
const out = path.join(root, "dist");
const ctx = { globalThis: null };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, "site.js"), "utf8"), ctx);
const MB = ctx.MB;
const { SITE, POSTS, TIPS, GUIDES, PRODUCTS, esc, A, postUrl, hackUrl, guideUrl, route, fills } = MB;
const template = fs.readFileSync(path.join(root, "template.html"), "utf8");
const year = new Date().getFullYear();
// Brand keywords on every page (also written into visible text, titles and descriptions, which is what Google actually reads)
const KEYWORDS = ["Golaa", "Golaa Store", "Hagen's", "KoBens", "Jishins", "BlueSky", "Nagaawa", "Mochi Monster", "Golaa Mochi", "Mochi B. Kitchen"];

const MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };
const iso = d => { const [day, mon, yr] = d.split(" "); return `${yr}-${String(MONTHS[mon]).padStart(2, "0")}-${String(day).padStart(2, "0")}`; };
const clip = (s, n = 155) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)) + "…");
const mins = (facts, words) => { for (const f of facts) { const m = f.match(new RegExp(`^(${words}) (?:\\d+ to )?(\\d+) min`, "i")); if (m) return `PT${m[2]}M`; } };
const author = { "@type": "Person", name: "Mochi B.", alternateName: ["Golaa Mochi", "Mochi Monster"], url: SITE + "/about/" };
const publisher = { "@type": "Organization", name: "Mochi B. Kitchen", logo: { "@type": "ImageObject", url: SITE + "/mons-bee-face.webp" } };

const pages = [];
const add = (urlPath, meta) => pages.push({ urlPath, ...meta });

add("/", {
  title: "Mochi B. Kitchen by Golaa Mochi: easy recipes and kitchen hacks",
  desc: "Golaa Mochi's food blog from Malaysia: easy recipes, baking and kitchen hacks by the Mochi Monster, using Hagen's, KoBens, Jishins, BlueSky and Nagaawa from Golaa Store.",
  image: "/mochi-banner.webp",
  ld: { "@context": "https://schema.org", "@type": "WebSite", name: "Mochi B. Kitchen", alternateName: ["Golaa Mochi", "Mochi Monster"], url: SITE + "/", keywords: KEYWORDS.join(", ") },
});
add("/recipes/", { title: "All recipes | Mochi B. Kitchen", desc: "Easy home recipes from Mochi B.'s Malaysian kitchen: Japanese, easy meals, food prep and baking, with the tools I use.", image: "/mons-bee.webp" });
add("/kitchen-hacks/", { title: "Kitchen Hacks | Mochi B. Kitchen", desc: "Clever kitchen hacks with Hagen's, KoBens, Jishins, BlueSky and Nagaawa from Golaa Store: parchment, foil, cling film, freezer paper and more, tested by the Mochi Monster.", image: "/mons-bee.webp" });
add("/about/", { title: "About Mochi B. | Mochi B. Kitchen", desc: "Hi, I'm Mochi B., the Mochi Monster: one of the Friends of Golaa, sharing easy recipes, food prep and kitchen hacks from Malaysia with Hagen's, KoBens, Jishins, BlueSky and Nagaawa.", image: "/mons-bee.webp" });
add("/contact/", { title: "Contact Mochi B. | Mochi B. Kitchen", desc: "Recipe questions, collaboration ideas or a bake you want Mochi B. to try? Say hello.", image: "/mons-bee.webp" });

for (const p of POSTS) {
  const img = p.img ? A(p.img) : "/mons-bee.webp";
  const yieldFact = p.facts.find(f => /^(Serves|Makes)/i.test(f));
  add(postUrl(p), {
    title: `${p.title} | Mochi B.`, desc: clip(p.intro), image: img, type: "article", date: iso(p.date), kw: [p.title, p.cat, ...p.tools.map(([k]) => `${PRODUCTS[k].brand} ${PRODUCTS[k].name}`)],
    ld: {
      "@context": "https://schema.org", "@type": "Recipe", name: p.title, description: p.intro, image: [SITE + img],
      author, datePublished: iso(p.date), recipeCategory: p.cat, keywords: p.tags.join(", "),
      ...(yieldFact ? { recipeYield: yieldFact } : {}),
      ...(mins(p.facts, "Prep") ? { prepTime: mins(p.facts, "Prep") } : {}),
      ...(mins(p.facts, "Cook|Bake") ? { cookTime: mins(p.facts, "Cook|Bake") } : {}),
      recipeIngredient: p.ingredients,
      ...(p.video ? { video: { "@type": "VideoObject", name: p.video.title, description: p.intro, thumbnailUrl: [SITE + A(p.video.poster || p.img), `https://i.ytimg.com/vi/${p.video.id}/maxresdefault.jpg`], uploadDate: p.video.uploaded, duration: p.video.duration, embedUrl: `https://www.youtube.com/embed/${p.video.id}`, url: `https://www.youtube.com/shorts/${p.video.id}` } } : {}),
      recipeInstructions: p.steps.map(([name, text]) => ({ "@type": "HowToStep", name, text })),
    },
  });
}
for (const t of TIPS) {
  const x = PRODUCTS[t.product];
  add(hackUrl(t), {
    title: `${t.title} | Mochi B. Kitchen Hacks`, desc: clip(`${t.clever} A kitchen hack with ${x.brand} ${x.name}, tried and tested by Mochi B.`),
    image: t.pic ? A(t.pic.split("?")[0]) : "/mons-bee.webp", type: "article", kw: [t.title, "kitchen hack", `${x.brand} ${x.name}`],
    ld: {
      "@context": "https://schema.org", "@type": "HowTo", name: t.title, description: t.clever,
      ...(t.pic ? { image: SITE + A(t.pic.split("?")[0]) } : {}),
      tool: [{ "@type": "HowToTool", name: `${x.brand} ${x.name}` }],
      step: t.steps.map(text => ({ "@type": "HowToStep", text })),
    },
  });
}
for (const g of GUIDES) {
  add(guideUrl(g), {
    title: `${g.title} | Mochi B.`, desc: clip(g.intro), image: A(g.img), type: "article", date: iso(g.date), kw: [g.title, ...new Set([...g.items.flatMap(it => (it.products || []).map(k => `${PRODUCTS[k].brand} ${PRODUCTS[k].name}`)), ...(g.tools || []).map(([k]) => `${PRODUCTS[k].brand} ${PRODUCTS[k].name}`)])],
    ld: {
      "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.intro,
      image: g.items.map(it => SITE + A(it.img)), author, publisher, datePublished: iso(g.date),
      mainEntityOfPage: SITE + guideUrl(g),
      ...(g.video ? { video: { "@type": "VideoObject", name: g.video.title, description: g.intro, thumbnailUrl: [SITE + A(g.video.poster || g.img), `https://i.ytimg.com/vi/${g.video.id}/maxresdefault.jpg`], uploadDate: g.video.uploaded, duration: g.video.duration, embedUrl: `https://www.youtube.com/embed/${g.video.id}`, url: `https://www.youtube.com/shorts/${g.video.id}` } } : {}),
    },
  });
}

const render = (pg, { noindex = false } = {}) => {
  const r = route(pg.urlPath);
  const view = r.view || "home";
  let html = template
    .replaceAll("{{TITLE}}", esc(pg.title))
    .replaceAll("{{DESC}}", esc(pg.desc))
    .replaceAll("{{URL}}", SITE + pg.urlPath)
    .replaceAll("{{IMAGE}}", SITE + pg.image)
    .replaceAll("{{OGTYPE}}", pg.type || "website")
    .replace("{{KEYWORDS}}", esc([...new Set([...(pg.kw || []), ...KEYWORDS])].join(", ")))
    .replace("{{ROBOTS}}", noindex ? '<meta name="robots" content="noindex">\n' : "")
    .replace("{{JSONLD}}", pg.ld ? `<script type="application/ld+json">${JSON.stringify(pg.ld).replace(/</g, "\\u003c")}</script>` : "")
    .replace("{{YEAR}}", String(year))
    .replace(`<section class="view" id="v-${view}">`, `<section class="view on" id="v-${view}">`)
    .replace(r.nav ? `data-k="${r.nav}">` : "\u0000", `data-k="${r.nav}" aria-current="page">`)
    .replace('<article id="article">', '<article id="article" data-mode="pro">');
  for (const [id, inner] of fills(r)) {
    const tag = id === "article" ? `<article id="article" data-mode="pro"></article>` : null;
    if (tag) html = html.replace(tag, `<article id="article" data-mode="pro">${inner}</article>`);
    else {
      const re = new RegExp(`(id="${id}"[^>]*>)(</div>)`);
      if (!re.test(html)) throw new Error(`No container #${id} in template.html`);
      html = html.replace(re, `$1${inner}$2`);
    }
  }
  if (html.includes("{{")) throw new Error(`Unfilled placeholder on ${pg.urlPath}`);
  return html;
};

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
for (const pg of pages) {
  const dir = path.join(out, pg.urlPath);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), render(pg));
}
fs.writeFileSync(path.join(out, "404.html"), render({ urlPath: "/", title: "Page not found | Mochi B. Kitchen", desc: "This page doesn't exist. Find easy recipes and kitchen hacks on Mochi B. Kitchen.", image: "/mons-bee.webp" }, { noindex: true }));

for (const f of fs.readdirSync(root)) {
  if (/\.(webp|png|jpe?g|svg|ico)$/i.test(f) || f === "site.js" || /^google[0-9a-f]+\.html$/.test(f)) fs.copyFileSync(path.join(root, f), path.join(out, f));
}
// Games are standalone pages: copy them as they are
if (fs.existsSync(path.join(root, "games"))) fs.cpSync(path.join(root, "games"), path.join(out, "games"), { recursive: true });
const GAMES = ["/games/catch-the-cutlery/"];
const today = new Date().toISOString().slice(0, 10);
const urls = [...pages.map(pg => `  <url><loc>${SITE}${pg.urlPath}</loc><lastmod>${pg.date || today}</lastmod></url>`), ...GAMES.map(g => `  <url><loc>${SITE}${g}</loc><lastmod>${today}</lastmod></url>`)].join("\n");
fs.writeFileSync(path.join(out, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
fs.writeFileSync(path.join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Built ${pages.length} pages + 404, sitemap.xml and robots.txt in dist/`);

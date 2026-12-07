/**
 * Server-side page assembly. Mirrors the Laravel layout (resources/views/master.blade.php):
 *
 *   <head>  [stray output] GTM  [robots/canonical]  common/header  [seotags/schema]  common css  [page css]
 *   <body>  GTM noscript  navbar  <main class="py-4">[content]</main>  footer  CDN scripts  [page js]
 *
 * Shared pieces live in content/partials, per-page sections in content/pages/<slug>.html.
 * Only import this from getStaticProps / getServerSideProps (it uses fs).
 */
import fs from "node:fs";
import path from "node:path";

export const SITE_URL = (process.env.SITE_URL || "https://makerspacemasters.com").replace(/\/$/, "");

/** URL path -> content slug. Mirrors routes/web.php. */
export const ROUTES = {
  "/": "index",
  "/about-us": "about-us",
  "/contact": "contact",
  "/blog": "blog",
  "/makerspace-masters-x": "makerspace-masters-x",
  "/makerspace-masters": "makerspace-masters",
  "/makerspace-masters-arena": "makerspace-masters-arena",
  "/makerspace-masters-franchise": "makerspace-masters-franchise",
  "/makerspace-masters-community": "makerspace-masters-community",
  "/makerspace-Kaushal": "makerspace-Kaushal",
  "/privacy-policy": "privacy-policy",
  "/thankyou": "thankyou",
  "/blogs/beyond-atal-tinkering": "blogs/beyond-atal-tinkering",
  "/blogs/third-digital-revolution": "blogs/third-digital-revolution",
  "/blogs/startup-school-revolution": "blogs/startup-school-revolution",
  "/blogs/the-innovation-advantage": "blogs/the-innovation-advantage",
};

const CONTENT = path.join(process.cwd(), "content");
const read = (...p) => fs.readFileSync(path.join(CONTENT, ...p), "utf8");

let cache;
function load() {
  if (cache && process.env.NODE_ENV === "production") return cache;
  const partial = (name) => read("partials", `${name}.html`);
  cache = {
    meta: JSON.parse(read("pages.json")),
    assets: JSON.parse(read("asset-manifest.json")),
    partials: Object.fromEntries(
      ["gtm-head", "header", "common-css", "gtm-noscript", "navbar", "footer", "scripts"].map((n) => [n, partial(n)])
    ),
  };
  return cache;
}

function readSections(slug) {
  const parts = read("pages", `${slug}.html`).split(/<!--@@(\w+)@@-->/);
  const sections = {};
  for (let i = 1; i < parts.length; i += 2) sections[parts[i]] = parts[i + 1];
  return sections;
}

/** Same listing as the Laravel "/" route: glob(public/images/client/*) filtered by extension, sorted. */
function clientLogos() {
  const dir = path.join(process.cwd(), "public/images/client");
  return fs
    .readdirSync(dir)
    .filter((f) => ["jpg", "jpeg", "png", "webp", "svg"].includes(path.extname(f).slice(1).toLowerCase()))
    .sort()
    .map(
      (image) => `<div class="swiper-slide">
                <div class="client-card">
                    <img src="/images/client/${encodeURIComponent(image)}" alt="Client Logo" style="height: 70px; width: auto; object-fit: contain;" />
                </div>
            </div>
            `
    )
    .join("")
    .repeat(3);
}

function fill(html, vars, assets) {
  return html
    .replace(/\{\{vite:([^}]+)\}\}/g, (_, src) => {
      const file = assets[src];
      if (!file) throw new Error(`asset not built: ${src} (run "npm run assets")`);
      return file;
    })
    .replace(/\{\{(\w+)\}\}/g, (m, key) => (key in vars ? vars[key] : m));
}

/**
 * @param {string} urlPath  e.g. "/about-us"
 * @returns {{ head: string, body: string }}
 */
export function renderPage(urlPath) {
  const slug = ROUTES[urlPath];
  if (!slug) throw new Error(`unknown route ${urlPath}`);
  const { meta, assets, partials: p } = load();
  const s = readSections(slug);
  const m = meta[slug];

  const header = fill(p.header, {
    title: m.title,
    description: m.description,
    twitterDescription: m.twitterDescription,
    ogType: m.ogType,
    ogImage: m.ogImage.replaceAll("{{site}}", SITE_URL),
    url: SITE_URL + (urlPath === "/" ? "" : urlPath),
    site: "",
  }, assets);

  const vars = { site: "", clientLogos: slug === "index" ? clientLogos() : "" };
  const head = [
    s.pre,
    p["gtm-head"],
    s.head,
    header,
    s.seo,
    p["common-css"],
    s.css,
  ].map((x) => fill(x, vars, assets)).join("");

  const body = [
    p["gtm-noscript"],
    p.navbar,
    '<main class="py-4">',
    s.main,
    "</main>",
    p.footer,
    p.scripts,
    s.js,
  ].map((x) => fill(x, vars, assets)).join("");

  return { head, body };
}

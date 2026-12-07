#!/usr/bin/env node
/**
 * One-off migration tool: splits HTML rendered by the Laravel app
 * (makerspace-site) into the content files used by this Next.js project.
 *
 * Usage:
 *   1. In makerspace-site run:
 *        SESSION_DRIVER=array CACHE_STORE=array php artisan serve --port=8765
 *   2. node scripts/migrate-from-laravel.mjs <snapshot-dir> <laravel-root>
 *      where <snapshot-dir> holds one curl'd HTML file per route
 *      (index.html, about-us.html, blogs__beyond-atal-tinkering.html, ...)
 *
 * Output:
 *   content/partials/*.html   shared layout pieces (navbar, footer, ...)
 *   content/pages/<slug>.html per-page sections separated by <!--@@name@@--> markers
 *   content/pages.json        per-page <head> meta values
 */
import fs from "node:fs";
import path from "node:path";

const [snapDir, laravelRoot] = process.argv.slice(2);
if (!snapDir || !laravelRoot) {
  console.error("usage: migrate-from-laravel.mjs <snapshot-dir> <laravel-root>");
  process.exit(1);
}

const ORIGIN = "http://127.0.0.1:8765";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const OUT = path.join(ROOT, "content");
fs.mkdirSync(path.join(OUT, "partials"), { recursive: true });
fs.mkdirSync(path.join(OUT, "pages"), { recursive: true });

const manifest = JSON.parse(
  fs.readFileSync(path.join(laravelRoot, "public/build/manifest.json"), "utf8")
);
// Vite emits one file for sources with identical output (e.g. franchise.css and
// kaushal.css); prefer the source whose name matches the emitted file.
const builtToSrc = {};
for (const [src, e] of Object.entries(manifest)) {
  const key = `/build/${e.file}`;
  const matches = path.basename(e.file).startsWith(path.basename(src, path.extname(src)) + "-");
  if (!builtToSrc[key] || matches) builtToSrc[key] = src;
}

/** Cut `s` at the first occurrence of `marker` (marker goes to the right half). */
function cut(s, marker, label) {
  const i = s.indexOf(marker);
  if (i < 0) throw new Error(`marker not found (${label}): ${marker.slice(0, 60)}`);
  return [s.slice(0, i), s.slice(i)];
}

function normalizeUrls(html) {
  // Vite build assets -> placeholders resolved at render time
  html = html.replace(
    new RegExp(`${ORIGIN.replace(/[.]/g, "\\.")}(/build/assets/[^"' )]+)`, "g"),
    (_, p) => {
      const src = builtToSrc[p];
      if (!src) throw new Error(`unknown vite asset ${p}`);
      return `{{vite:${src}}}`;
    }
  );
  // asset()/url() output -> root-relative (or {{site}} for absolute URLs)
  return html.replaceAll(ORIGIN, "{{site}}");
}

const HEADER_START = "<!-- common/header.blade.php -->";
const HEADER_END = '})(window, document, "clarity", "script", "vcltdunyhp");\n</script>';
const COMMON_CSS_START = '<link rel="preload" as="style" href="{{vite:resources/css/common/common.css}}"';
const FOOTER_START_RE = /<\/main>\s*\n/;
const SCRIPTS_START = "<!-- JavaScript Libraries";
const SCRIPTS_END = '<script src="https://unpkg.com/aos@2.3.1/dist/aos.js"></script>';

const pages = {};
const partials = {};
function setPartial(name, value, slug) {
  if (partials[name] === undefined) partials[name] = { value, from: slug };
  else if (partials[name].value !== value)
    console.warn(`! partial "${name}" differs between ${partials[name].from} and ${slug}`);
}

for (const file of fs.readdirSync(snapDir).filter((f) => f.endsWith(".html")).sort()) {
  const slug = file.replace(/\.html$/, "").replaceAll("__", "/");
  let html = normalizeUrls(fs.readFileSync(path.join(snapDir, file), "utf8"));

  let [pre, rest] = cut(html, "<!DOCTYPE html>", "doctype");
  rest = rest.slice("<!DOCTYPE html>".length);
  let [, afterHeadOpen] = cut(rest, "<head>", "head");
  afterHeadOpen = afterHeadOpen.slice("<head>".length);
  let [headInner, afterHead] = cut(afterHeadOpen, "</head>", "/head");

  // --- head ---
  const GTM_END = "<!-- End Google Tag Manager -->";
  let [gtm, h1] = cut(headInner, GTM_END, "gtm");
  gtm += GTM_END;
  h1 = h1.slice(GTM_END.length);
  let [headTop, h2] = cut(h1, HEADER_START, "header");
  let [header, h3] = cut(h2, HEADER_END, "header end");
  header += HEADER_END;
  h3 = h3.slice(HEADER_END.length);
  let [seo, h4] = cut(h3, COMMON_CSS_START, "common css");
  // the three common css tags (6 <link> tags) end at the 6th '/>'
  let idx = 0;
  for (let n = 0; n < 6; n++) idx = h4.indexOf("/>", idx) + 2;
  const commonCss = h4.slice(0, idx);
  const css = h4.slice(idx);

  // --- body ---
  let [, b1] = cut(afterHead, "<body>", "body");
  b1 = b1.slice("<body>".length);
  const lastBody = b1.lastIndexOf("</body>");
  const bodyInner = b1.slice(0, lastBody);
  const NOSCRIPT_END = "</noscript>";
  let [noscript, b2] = cut(bodyInner, NOSCRIPT_END, "noscript");
  noscript += NOSCRIPT_END;
  b2 = b2.slice(NOSCRIPT_END.length);
  const MAIN_OPEN = '<main class="py-4">';
  let [navbar, b3] = cut(b2, MAIN_OPEN, "main");
  b3 = b3.slice(MAIN_OPEN.length);
  // content ends at the </main> right before the footer include
  const scriptsAt = b3.lastIndexOf(SCRIPTS_START);
  const beforeScripts = b3.slice(0, scriptsAt);
  const mainCloseMatches = [...beforeScripts.matchAll(/<\/main>/g)];
  // footer.blade.php has no </main>; the last one before the scripts closes <main>
  const mainClose = mainCloseMatches.at(-1).index;
  const main = beforeScripts.slice(0, mainClose);
  const footer = beforeScripts.slice(mainClose + "</main>".length);
  let scriptsAndJs = b3.slice(scriptsAt);
  let [scripts, js] = cut(scriptsAndJs, SCRIPTS_END, "scripts end");
  scripts += SCRIPTS_END;
  js = js.slice(SCRIPTS_END.length);

  // --- header meta values ---
  const m = (re) => {
    const r = header.match(re);
    if (!r) throw new Error(`${slug}: header meta not found ${re}`);
    return r[1];
  };
  const meta = {
    title: m(/<title>([\s\S]*?)<\/title>/),
    description: m(/<meta name="description" content="([\s\S]*?)">/),
    ogType: m(/<meta property="og:type" content="([\s\S]*?)">/),
    ogImage: m(/<meta property="og:image" content="([\s\S]*?)">/),
    twitterDescription: m(/<meta name="twitter:description" content="([\s\S]*?)">/),
  };
  const headerTemplate = header
    .replace(/<meta name="csrf-token" content="[^"]*">/, '<meta name="csrf-token" content="">')
    .replaceAll(meta.title, "{{title}}")
    .replace(`<meta name="description" content="${meta.description}">`, '<meta name="description" content="{{description}}">')
    .replace(`<meta property="og:description" content="${meta.description}">`, '<meta property="og:description" content="{{description}}">')
    .replace(`<meta name="twitter:description" content="${meta.twitterDescription}">`, '<meta name="twitter:description" content="{{twitterDescription}}">')
    .replace(`<meta property="og:type" content="${meta.ogType}">`, '<meta property="og:type" content="{{ogType}}">')
    .replaceAll(`content="${meta.ogImage}">`, 'content="{{ogImage}}">')
    .replace(/(og:url" content=")[^"]*"/, '$1{{url}}"')
    .replace(/(twitter:url" content=")[^"]*"/, '$1{{url}}"');

  const stripCsrf = (s) => s.replace(/(<input type="hidden" name="_token" value=")[^"]*"/g, '$1"');
  setPartial("gtm-head", gtm, slug);
  setPartial("header", headerTemplate, slug);
  setPartial("common-css", commonCss, slug);
  setPartial("gtm-noscript", noscript, slug);
  setPartial("navbar", navbar, slug);
  setPartial("footer", stripCsrf(footer), slug);
  setPartial("scripts", scripts, slug);

  // index: the client logo slides are generated from public/images/client at build time
  let mainOut = stripCsrf(main);
  const first = mainOut.indexOf("/images/client/");
  if (first >= 0) {
    const SLIDE = '<div class="swiper-slide">';
    const start = mainOut.lastIndexOf(SLIDE, first);
    const last = mainOut.lastIndexOf("/images/client/");
    const SLIDE_END = "</div>\n            </div>";
    const end = mainOut.indexOf(SLIDE_END, last) + SLIDE_END.length;
    mainOut = mainOut.slice(0, start) + "{{clientLogos}}" + mainOut.slice(end);
  }

  const sections = { pre, head: headTop, seo, css, main: mainOut, js };
  pages[slug] = { meta, sections };
}

for (const [name, { value }] of Object.entries(partials)) {
  fs.writeFileSync(path.join(OUT, "partials", `${name}.html`), value);
}
const pagesJson = {};
for (const [slug, { meta, sections }] of Object.entries(pages)) {
  const file = path.join(OUT, "pages", `${slug}.html`);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(
    file,
    Object.entries(sections)
      .map(([name, v]) => `<!--@@${name}@@-->${v}`)
      .join("")
  );
  pagesJson[slug] = meta;
}
fs.writeFileSync(path.join(OUT, "pages.json"), JSON.stringify(pagesJson, null, 2) + "\n");
console.log(`wrote ${Object.keys(pages).length} pages, ${Object.keys(partials).length} partials`);

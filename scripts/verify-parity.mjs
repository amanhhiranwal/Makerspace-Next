#!/usr/bin/env node
/**
 * Compares the DOM the browser builds for every page on the Laravel site with
 * the one built from this Next.js app (both parsed with the HTML5 algorithm).
 *
 *   node scripts/verify-parity.mjs [laravelOrigin] [nextOrigin]
 *   default: http://127.0.0.1:8765  http://localhost:3000
 *
 * Expected/ignored differences: Next's #__next/.page-root wrappers and its own
 * head tags, origin of absolute URLs, Vite vs. our asset hashes, CSRF tokens,
 * whitespace-only text nodes and comments.
 */
import { parse } from "parse5";

const [LARAVEL = "http://127.0.0.1:8765", NEXT = "http://localhost:3000"] = process.argv.slice(2);
const PATHS = [
  "/", "/about-us", "/contact", "/blog", "/makerspace-masters-x", "/makerspace-masters",
  "/makerspace-masters-arena", "/makerspace-masters-franchise", "/makerspace-masters-community",
  "/makerspace-Kaushal", "/privacy-policy", "/blogs/beyond-atal-tinkering",
  "/blogs/third-digital-revolution", "/blogs/startup-school-revolution", "/blogs/the-innovation-advantage",
];

const safeDecode = (v) => { try { return decodeURI(v).replaceAll("%40", "@"); } catch { return v; } };

function normValue(v, origin) {
  return safeDecode(v)
    // intentional: unitless lengths that only applied because Laravel served the page in quirks mode
    .replace(/(-?\d+)px( !important)?; \/\* was unitless[^*]*\*\//g, "$1$2;")
    .replace(/ \/\* Laravel served this page in quirks mode[^*]*\*\/ \.arena-swiper \.swiper-wrapper \{ height: 100vh; \}/, "")
    .replaceAll(origin, "")
    .replaceAll("https://makerspacemasters.com", "")
    .replace(/\/build\/assets\/([\w.-]+?)-[\w-]{8}\.(css|js)/g, "/build/assets/$1.$2")
    .replace(/(\.(?:css|js))\?v=\d+/g, "$1"); // Laravel's per-request ?v={{ time() }}
}

function serialize(node, origin, out = [], depth = 0) {
  for (const c of node.childNodes || []) {
    if (c.nodeName === "#comment" || c.nodeName === "#documentType") continue;
    if (c.nodeName === "#text") {
      const t = c.value.replace(/\s+/g, " ").trim();
      if (t) out.push(`${"  ".repeat(depth)}"${normValue(t, origin)}"`);
      continue;
    }
    if (c.tagName === "div" && c.attrs.some((a) => (a.name === "id" && a.value === "__next") || (a.name === "class" && a.value === "page-root"))) {
      serialize(c, origin, out, depth);
      continue;
    }
    // Next.js-only head/body tags
    if (c.attrs?.some((a) => a.name === "data-next-hide-fouc" || a.name === "data-n-css" || a.name === "data-nscript" || a.name === "data-next-head" || (a.name === "id" && a.value === "__NEXT_DATA__") || (a.name === "name" && a.value === "next-head-count"))) continue;
    if (c.tagName === "style" && c.childNodes?.[0]?.value?.includes("#__next,.page-root")) continue;
    const attrs = c.attrs
      .filter((a) => !(a.name === "content" && c.attrs.some((b) => b.name === "name" && b.value === "csrf-token")))
      .filter((a) => !(a.name === "value" && c.attrs.some((b) => b.name === "name" && b.value === "_token")))
      .map((a) => `${a.name}=${JSON.stringify(normValue(a.value, origin))}`)
      .sort()
      .join(" ");
    out.push(`${"  ".repeat(depth)}<${c.tagName}${attrs ? " " + attrs : ""}>`);
    serialize(c.tagName === "template" ? c.content : c, origin, out, depth + 1);
  }
  return out;
}

function firstDiff(a, b) {
  const n = Math.max(a.length, b.length);
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) return i;
  return -1;
}

let failures = 0;
for (const p of PATHS) {
  const [l, n] = await Promise.all([LARAVEL, NEXT].map((o) => fetch(o + p).then((r) => r.text())));
  const ld = parse(l), nd = parse(n);
  const ls = serialize(ld, LARAVEL), ns = serialize(nd, NEXT);
  const i = firstDiff(ls, ns);
  const mode = ld.mode === nd.mode ? "" : ` (doctype mode: laravel=${ld.mode} next=${nd.mode})`;
  if (i < 0) {
    console.log(`OK    ${p}  ${ls.length} nodes${mode}`);
  } else {
    failures++;
    console.log(`DIFF  ${p}  at node ${i}${mode}`);
    console.log("   laravel:", ls.slice(Math.max(0, i - 2), i + 3).join("\n            ").slice(0, 600));
    console.log("   next:   ", ns.slice(Math.max(0, i - 2), i + 3).join("\n            ").slice(0, 600));
  }
}
process.exit(failures ? 1 : 0);

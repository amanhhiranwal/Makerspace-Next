#!/usr/bin/env node
/**
 * Saves the server-rendered HTML of every page so refactors can be checked for
 * markup changes: `node scripts/snapshot-html.mjs save <dir>` then, after a change,
 * `node scripts/snapshot-html.mjs check <dir>`. Needs `next start` on BASE_URL
 * (default http://localhost:3100). Build ids and asset hashes are normalised.
 */
import fs from "node:fs";
import path from "node:path";

const [mode, dir] = process.argv.slice(2);
const BASE = process.env.BASE_URL || "http://localhost:3100";
const PATHS = [
  "/",
  "/about-us",
  "/contact",
  "/blog",
  "/makerspace-masters-x",
  "/makerspace-masters",
  "/makerspace-masters-arena",
  "/makerspace-masters-franchise",
  "/makerspace-masters-community",
  "/makerspace-Kaushal",
  "/privacy-policy",
  "/blogs/beyond-atal-tinkering",
  "/blogs/startup-school-revolution",
  "/blogs/the-innovation-advantage",
  "/blogs/third-digital-revolution",
  "/thankyou",
];
if (!["save", "check"].includes(mode) || !dir) {
  console.error("usage: snapshot-html.mjs save|check <dir>");
  process.exit(2);
}

const normalise = (html) =>
  html
    .replace(/<script id="__NEXT_DATA__"[\s\S]*?<\/script>/, "")
    .replace(/\/_next\/static\/[^"']+/g, "/_next/static/X")
    .replace(/static\/chunks\/[^"']+/g, "static/chunks/X")
    .replace(/(\/build\/assets\/[\w.-]+?)-[\w-]{8}\.(css|js)/g, "$1.$2")
    // one element per line, so diffs are readable
    .replace(/></g, ">\n<");

fs.mkdirSync(dir, { recursive: true });
let changed = 0;
for (const p of PATHS) {
  const res = await fetch(BASE + p, { headers: { cookie: "contactSubmitted=1" } });
  const html = normalise(await res.text());
  const file = path.join(dir, (p === "/" ? "index" : p.slice(1).replaceAll("/", "__")) + ".html");
  if (mode === "save") fs.writeFileSync(file, html);
  else if (normalise(fs.readFileSync(file, "utf8")) !== html) {
    changed++;
    fs.writeFileSync(file + ".new", html);
    console.log(`changed: ${p}   (diff ${file} ${file}.new)`);
  } else if (fs.existsSync(file + ".new")) fs.rmSync(file + ".new");
}
console.log(
  mode === "save"
    ? `saved ${PATHS.length} pages to ${dir}`
    : changed
      ? `${changed} page(s) changed`
      : "all pages identical",
);
process.exit(changed ? 1 : 0);

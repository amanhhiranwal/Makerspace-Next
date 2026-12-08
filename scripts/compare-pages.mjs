#!/usr/bin/env node
/**
 * Compares the Next.js site with the Laravel site in a real browser, page by page:
 * document height, the height of each top-level section in <main>, initialised
 * Swiper sliders, and console/page errors that appear on only one side.
 *
 * Use it after migrating a page (e.g. to Tailwind) to check nothing moved.
 *
 *   node scripts/compare-pages.mjs [laravelUrl] [nextUrl] [--paths=/,/about-us] [--widths=1440,390]
 *
 * Defaults: http://127.0.0.1:8765 and http://localhost:3000, all pages, 1440 and 390 px.
 * Run the Laravel site with:
 *   SESSION_DRIVER=array CACHE_STORE=array DB_CONNECTION=sqlite DB_DATABASE=:memory: \
 *     php artisan serve --port=8765 --no-reload
 * Needs a Playwright Chromium: npx playwright install chromium
 */
import { chromium } from "playwright";

const ALL_PATHS = [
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
];
// Laravel renders these in quirks mode (output before <!DOCTYPE>); a few px of
// line-height difference is expected there. See README.
const QUIRKS = new Set([
  "/contact",
  "/blog",
  "/makerspace-masters-x",
  "/makerspace-masters",
  "/makerspace-masters-arena",
  "/makerspace-masters-franchise",
  "/makerspace-masters-community",
  "/makerspace-Kaushal",
]);
const TOLERANCE = 4;

const args = process.argv.slice(2);
const flag = (name) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const [laravel = "http://127.0.0.1:8765", next = "http://localhost:3000"] = args.filter(
  (a) => !a.startsWith("--"),
);
const paths = flag("paths")?.split(",") ?? ALL_PATHS;
const widths = (flag("widths") ?? "1440,390").split(",").map(Number);

const browser = await chromium.launch();
const normErr = (e) => e.replace(/https?:\/\/[^/\s]+\S*/g, "URL").slice(0, 80);

async function probe(url, width) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  const errors = [];
  page.on("console", (m) => m.type() === "error" && errors.push(normErr(m.text())));
  page.on("pageerror", (e) => errors.push(normErr(String(e.message))));
  page.on("dialog", (d) => d.dismiss().catch(() => {}));
  await page.goto(url, { waitUntil: "load", timeout: 60_000 });
  await page.waitForTimeout(2500); // let sliders, AOS and GSAP settle
  const data = await page.evaluate(() => {
    const main = document.querySelector("main");
    const sections = main
      ? [...main.children]
          .filter((e) => !["SCRIPT", "STYLE", "LINK"].includes(e.tagName))
          .map((e) => Math.round(e.getBoundingClientRect().height))
      : [];
    return {
      height: document.documentElement.scrollHeight,
      sections,
      swipers: document.querySelectorAll(".swiper-initialized").length,
    };
  });
  await page.close();
  return { ...data, errors };
}

let failures = 0;
for (const width of widths) {
  for (const path of paths) {
    const [a, b] = [await probe(laravel + path, width), await probe(next + path, width)];
    const problems = [];
    if (a.sections.length !== b.sections.length) {
      problems.push(`section count ${a.sections.length} vs ${b.sections.length}`);
    } else {
      a.sections.forEach((h, i) => {
        if (Math.abs(h - b.sections[i]) > TOLERANCE)
          problems.push(`section #${i} ${h}px vs ${b.sections[i]}px`);
      });
    }
    if (a.swipers !== b.swipers) problems.push(`swipers ${a.swipers} vs ${b.swipers}`);
    const onlyNext = b.errors.filter((e) => !a.errors.includes(e));
    const onlyLaravel = a.errors.filter((e) => !b.errors.includes(e));
    if (onlyNext.length) problems.push(`errors only in Next: ${onlyNext.join(" | ")}`);
    if (onlyLaravel.length) problems.push(`errors only in Laravel: ${onlyLaravel.join(" | ")}`);
    const dh = b.height - a.height;
    const heightOk = Math.abs(dh) <= (QUIRKS.has(path) ? 20 : TOLERANCE);
    if (!heightOk) problems.push(`page height ${a.height}px vs ${b.height}px`);
    const ok = problems.length === 0;
    if (!ok) failures++;
    console.log(
      `${ok ? "ok  " : "FAIL"} ${width}px ${path}${dh ? ` (Δ${dh}px)` : ""}${ok ? "" : "\n     " + problems.join("\n     ")}`,
    );
  }
}
await browser.close();
console.log(failures ? `\n${failures} page/width combinations differ.` : "\nAll pages match.");
process.exit(failures ? 1 : 0);

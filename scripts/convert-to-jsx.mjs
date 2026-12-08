#!/usr/bin/env node
/**
 * One-off converter: turns the Laravel markup in content/ (extracted by
 * migrate-from-laravel.mjs) into JSX components.
 *
 * Every page is parsed with the HTML5 algorithm (parse5), so the JSX reproduces
 * the exact DOM a browser built for the Laravel page. Then:
 *   - each top-level element inside <main> becomes a section component
 *     (components/<page>/<Name>.jsx); identical sections used on several
 *     pages become components/shared/<Name>.jsx
 *   - the navbar/footer partials become components/layout/SiteHeader|SiteFooter.jsx
 *   - executable <script>s are removed from the markup and written to
 *     assets/legacy/** (inline) or listed by URL; LegacyScripts runs them in the
 *     original order after hydration
 *   - <style> blocks stay in place as <style> elements
 *   - JSON-LD becomes JS objects
 *
 * Usage: node scripts/convert-to-jsx.mjs   (then prettier runs on the output)
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { parse } from "parse5";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CONTENT = path.join(ROOT, "content");
const meta = JSON.parse(fs.readFileSync(path.join(CONTENT, "pages.json"), "utf8"));
const partial = (n) => fs.readFileSync(path.join(CONTENT, "partials", `${n}.html`), "utf8");

const PAGES = {
  index: { route: "/", dir: "home", fn: "HomePage", file: "pages/index.js" },
  "about-us": { route: "/about-us", dir: "about", fn: "AboutPage", file: "pages/about-us.js" },
  contact: { route: "/contact", dir: "contact", fn: "ContactPage", file: "pages/contact.js" },
  blog: { route: "/blog", dir: "blog", fn: "BlogPage", file: "pages/blog.js" },
  "makerspace-masters-x": { route: "/makerspace-masters-x", dir: "masters-x", fn: "MastersXPage", file: "pages/makerspace-masters-x.js" },
  "makerspace-masters": { route: "/makerspace-masters", dir: "masters", fn: "MastersPage", file: "pages/makerspace-masters.js" },
  "makerspace-masters-arena": { route: "/makerspace-masters-arena", dir: "arena", fn: "ArenaPage", file: "pages/makerspace-masters-arena.js" },
  "makerspace-masters-franchise": { route: "/makerspace-masters-franchise", dir: "franchise", fn: "FranchisePage", file: "pages/makerspace-masters-franchise.js" },
  "makerspace-masters-community": { route: "/makerspace-masters-community", dir: "community", fn: "CommunityPage", file: "pages/makerspace-masters-community.js" },
  "makerspace-Kaushal": { route: "/makerspace-Kaushal", dir: "kaushal", fn: "KaushalPage", file: "pages/makerspace-Kaushal.js" },
  "privacy-policy": { route: "/privacy-policy", dir: "privacy-policy", fn: "PrivacyPolicyPage", file: "pages/privacy-policy.js" },
  thankyou: { route: "/thankyou", dir: "thank-you", fn: "ThankYouPage", file: "pages/thankyou.js", gated: true },
  "blogs/beyond-atal-tinkering": { route: "/blogs/beyond-atal-tinkering", dir: "blog-posts/beyond-atal-tinkering", fn: "BeyondAtalTinkeringPage", file: "pages/blogs/beyond-atal-tinkering.js" },
  "blogs/third-digital-revolution": { route: "/blogs/third-digital-revolution", dir: "blog-posts/third-digital-revolution", fn: "ThirdDigitalRevolutionPage", file: "pages/blogs/third-digital-revolution.js" },
  "blogs/startup-school-revolution": { route: "/blogs/startup-school-revolution", dir: "blog-posts/startup-school-revolution", fn: "StartupSchoolRevolutionPage", file: "pages/blogs/startup-school-revolution.js" },
  "blogs/the-innovation-advantage": { route: "/blogs/the-innovation-advantage", dir: "blog-posts/the-innovation-advantage", fn: "InnovationAdvantagePage", file: "pages/blogs/the-innovation-advantage.js" },
};

// ---------------------------------------------------------------- helpers
const out = new Map(); // relative path -> content
const write = (rel, text) => out.set(rel, text);
const tl = (s) => "`" + s.replaceAll("\\", "\\\\").replaceAll("`", "\\`").replaceAll("${", "\\${") + "`";
const decodeEntities = (s) =>
  s.replaceAll("&amp;", "&").replaceAll("&#039;", "'").replaceAll("&quot;", '"').replaceAll("&lt;", "<").replaceAll("&gt;", ">");
const prep = (html) => html.replaceAll("{{site}}", "");
const VITE_RE = /^\{\{vite:resources\/(.+)\}\}$/;

function parseHead(html) {
  const doc = parse(`<!DOCTYPE html><html><head>${html}</head><body></body></html>`);
  const [head, body] = doc.childNodes.find((n) => n.nodeName === "html").childNodes;
  if (body.childNodes.some((c) => c.tagName)) throw new Error("head section produced body content");
  return head.childNodes;
}

const INLINE = new Set("a abbr b bdi bdo br button cite code data dfn em i img input kbd label mark q s samp select small span strong sub sup svg textarea time u var video iframe picture wbr canvas audio".split(" "));
const NO_TEXT_CHILDREN = new Set(["table", "thead", "tbody", "tfoot", "tr", "colgroup", "select", "head", "html", "ul", "ol"]);
const VOID = new Set("area base br col embed hr img input link meta param source track wbr".split(" "));
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength",
  minlength: "minLength", colspan: "colSpan", rowspan: "rowSpan", contenteditable: "contentEditable",
  crossorigin: "crossOrigin", autocomplete: "autoComplete", autofocus: "autoFocus", autoplay: "autoPlay",
  playsinline: "playsInline", frameborder: "frameBorder", allowfullscreen: "allowFullScreen", srcset: "srcSet",
  srcdoc: "srcDoc", fetchpriority: "fetchPriority", referrerpolicy: "referrerPolicy", novalidate: "noValidate",
  enctype: "encType", "accept-charset": "acceptCharset", "http-equiv": "httpEquiv", charset: "charSet",
  datetime: "dateTime", usemap: "useMap", spellcheck: "spellCheck", inputmode: "inputMode",
  enterkeyhint: "enterKeyHint", formaction: "formAction", itemprop: "itemProp", itemscope: "itemScope",
  itemtype: "itemType", cellpadding: "cellPadding", cellspacing: "cellSpacing", marginwidth: "marginWidth",
  marginheight: "marginHeight", bgcolor: "bgColor", "xlink:href": "xlinkHref", "xmlns:xlink": "xmlnsXlink",
  "xml:space": "xmlSpace", "xlink:title": "xlinkTitle",
};
const BOOL = new Set(["autoPlay", "muted", "loop", "playsInline", "disabled", "required", "hidden", "readOnly", "multiple", "noValidate", "allowFullScreen", "defer", "async", "defaultChecked", "controls", "autoFocus", "itemScope", "open", "reversed", "selected"]);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObject(css) {
  const decls = [];
  let cur = "", depth = 0, quote = null;
  for (const ch of css) {
    if (quote) { if (ch === quote) quote = null; cur += ch; continue; }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === ";" && depth === 0) { decls.push(cur); cur = ""; continue; }
    cur += ch;
  }
  decls.push(cur);
  const props = [];
  for (const d of decls) {
    const i = d.indexOf(":");
    if (i < 0) continue;
    const prop = d.slice(0, i).trim();
    const value = d.slice(i + 1).trim();
    if (!prop || !value) continue;
    let key;
    if (prop.startsWith("--")) key = JSON.stringify(prop);
    else if (prop.startsWith("-ms-")) key = camel(prop.slice(1));
    else if (prop.startsWith("-")) key = camel(prop.slice(1)).replace(/^./, (c) => c.toUpperCase());
    else key = camel(prop.toLowerCase());
    props.push(`${key}: ${JSON.stringify(value)}`);
  }
  return `{{ ${props.join(", ")} }}`;
}

function onClickHandler(code) {
  const c = code.trim();
  let m;
  if ((m = c.match(/^(\w+)\(this\);?$/))) return `{(event) => window.${m[1]}(event.currentTarget)}`;
  if ((m = c.match(/^window\.location\.href\s*=\s*'([^']*)';?$/))) return `{() => { window.location.href = ${JSON.stringify(m[1])}; }}`;
  // general case: same code as an arrow function (`this` was the element)
  return `{(event) => { ${c.replace(/\bthis\b/g, "event.currentTarget")}${c.endsWith(";") ? "" : ";"} }}`;
}

function attrValue(v) {
  const vm = v.match(VITE_RE);
  if (vm) return { expr: `asset(${JSON.stringify(vm[1])})`, usesAsset: true };
  if (/["\\&\n]/.test(v) || v.includes("{{")) return { expr: JSON.stringify(v) };
  return { str: v };
}

// ---------------------------------------------------------------- converter
class Ctx {
  constructor(scope) {
    this.scope = scope;
    this.consts = []; // [name, value-code]
    this.imports = new Set();
    this.usesAsset = false;
    this.usesClientLogos = false;
    this.cssCount = 0;
    this.schemaCount = 0;
  }
  addConst(prefix, code) {
    const name = `${prefix}${prefix === "css" ? ++this.cssCount : ++this.schemaCount}`;
    this.consts.push([name, code]);
    return name;
  }
}

const legacyFiles = new Map(); // hash -> rel path
const legacyCounters = {};
function legacyInline(scopeDir, where, code, type) {
  const hash = crypto.createHash("sha1").update(code).digest("hex");
  let rel = legacyFiles.get(hash);
  if (!rel) {
    legacyCounters[scopeDir] = (legacyCounters[scopeDir] || 0) + 1;
    rel = `legacy/${scopeDir}/${String(legacyCounters[scopeDir]).padStart(2, "0")}-${where}.js`;
    legacyFiles.set(hash, rel);
    write(`assets/${rel}`, code.replace(/^\n+/, "").replace(/\s+$/, "") + "\n");
  }
  return `{ src: asset(${JSON.stringify(rel)})${type === "module" ? ', type: "module"' : ""} }`;
}

/** Returns a script-list entry for an executable script, or null for non-executable ones. */
function scriptEntry(el, scopeDir, where) {
  const get = (n) => el.attrs.find((a) => a.name === n)?.value;
  const type = (get("type") || "").toLowerCase();
  if (type && !["text/javascript", "module", "application/javascript"].includes(type)) return null;
  const src = get("src");
  if (src) {
    const vm = src.match(VITE_RE);
    const srcExpr = vm ? `asset(${JSON.stringify(vm[1])})` : JSON.stringify(src);
    return `{ src: ${srcExpr}${type === "module" ? ', type: "module"' : ""}${el.attrs.some((a) => a.name === "async") ? ", async: true" : ""} }`;
  }
  const code = el.childNodes.map((c) => c.value).join("");
  if (!code.trim()) return undefined;
  return legacyInline(scopeDir, where, code, type);
}

// HTML whitespace only: String#trim would also strip U+00A0 (&nbsp;), which is visible text.
const htrim = (s) => s.replace(/^[ \t\n\r\f]+|[ \t\n\r\f]+$/g, "");

function isInlineNode(n) {
  if (!n) return false;
  if (n.nodeName === "#text") return htrim(n.value) !== "";
  return n.tagName && INLINE.has(n.tagName);
}

/**
 * @param node parse5 node
 * @param ctx Ctx
 * @param scripts array that receives script-list entries (document order)
 */
function convert(node, ctx, scripts, opts) {
  const { scopeDir, where, inSvg = false } = opts;
  if (node.nodeName === "#comment") {
    const t = node.data.trim().replaceAll("*/", "* /");
    return t ? `{/* ${t} */}` : "";
  }
  if (node.nodeName === "#text") throw new Error("text handled by parent");
  const tag = node.tagName;

  if (tag === "script") {
    const entry = scriptEntry(node, scopeDir, where);
    if (entry === null) {
      const type = node.attrs.find((a) => a.name === "type")?.value;
      const text = node.childNodes.map((c) => c.value).join("");
      if (type === "application/ld+json") {
        let code;
        try { code = JSON.stringify(JSON.parse(text), null, 2); } catch { code = null; }
        if (code) {
          const name = ctx.addConst("schema", code);
          return `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(${name}) }} />`;
        }
      }
      const name = ctx.addConst("css", tl(text));
      return `<script type=${JSON.stringify(type)} dangerouslySetInnerHTML={{ __html: ${name} }} />`;
    }
    if (entry) scripts.push(entry);
    return "";
  }
  if (tag === "style") {
    const text = node.childNodes.map((c) => c.value).join("");
    const name = ctx.addConst("css", tl(text));
    const media = node.attrs.find((a) => a.name === "media");
    return `<style${media ? ` media=${JSON.stringify(media.value)}` : ""} dangerouslySetInnerHTML={{ __html: ${name} }} />`;
  }
  if (tag === "link" && node.attrs.some((a) => a.name === "rel" && a.value === "modulepreload")) return "";
  if (tag === "svg" && node.attrs.some((a) => a.name === "class" && a.value.split(/\s+/).includes("map-world"))) {
    ctx.imports.add(`import WorldMap from "@/components/shared/WorldMap";`);
    return "<WorldMap />";
  }

  // attributes
  const parts = [];
  const svg = inSvg || tag === "svg";
  for (const { name, value } of node.attrs) {
    if (name === "onclick") { parts.push(`onClick=${onClickHandler(value)}`); continue; }
    if (/^on[a-z]+$/.test(name)) throw new Error(`unhandled ${name} handler`);
    let jsxName = ATTR[name] || name;
    if (svg && !ATTR[name] && name.includes("-") && !name.startsWith("data-") && !name.startsWith("aria-")) jsxName = camel(name);
    if ((tag === "input" || tag === "textarea") && name === "value") jsxName = "defaultValue";
    if (tag === "input" && name === "checked") jsxName = "defaultChecked";
    if (name === "style") { parts.push(`style=${styleObject(value)}`); continue; }
    if (BOOL.has(jsxName) && (value === "" || value.toLowerCase() === name)) { parts.push(jsxName); continue; }
    const v = attrValue(value);
    if (v.usesAsset) ctx.usesAsset = true;
    parts.push(v.expr !== undefined ? `${jsxName}={${v.expr}}` : `${jsxName}=${JSON.stringify(v.str)}`);
  }

  if (tag === "noscript") {
    const raw = node.childNodes.map((c) => (c.nodeName === "#text" ? c.value : "")).join("");
    return `<noscript${parts.length ? " " + parts.join(" ") : ""} dangerouslySetInnerHTML={{ __html: ${JSON.stringify(raw)} }} />`;
  }
  if (tag === "textarea") {
    const raw = node.childNodes.map((c) => c.value || "").join("");
    if (raw) parts.push(`defaultValue={${JSON.stringify(raw)}}`);
    return `<textarea${parts.length ? " " + parts.join(" ") : ""} />`;
  }

  const open = `<${tag}${parts.length ? " " + parts.join(" ") : ""}`;
  const kids = node.nodeName === "template" ? node.content.childNodes : node.childNodes;
  if (VOID.has(tag) || !kids.length) return `${open} />`;
  const children = convertChildren(kids, node, ctx, scripts, { ...opts, inSvg: svg && tag !== "foreignObject" });
  if (!children.trim()) return `${open} />`;
  return `${open}>\n${children}\n</${tag}>`;
}

function convertChildren(kids, parent, ctx, scripts, opts) {
  const parentInline = parent && INLINE.has(parent.tagName);
  const noText = parent && NO_TEXT_CHILDREN.has(parent.tagName);
  // siblings that render (comments/scripts don't affect whitespace)
  const visible = kids.filter((k) => k.nodeName !== "#comment" && !(k.tagName === "script"));
  const lines = [];
  for (const k of kids) {
    if (k.nodeName !== "#text") {
      const s = convert(k, ctx, scripts, opts);
      if (s) lines.push(s);
      continue;
    }
    const raw = k.value;
    if (raw.includes("{{clientLogos}}")) {
      ctx.usesClientLogos = true;
      ctx.imports.add(`import ClientLogos from "@/components/shared/ClientLogos";`);
      lines.push("<ClientLogos logos={clientLogos} />");
      continue;
    }
    const vi = visible.indexOf(k);
    const prev = visible[vi - 1], next = visible[vi + 1];
    const text = raw.replace(/[ \t\n\r\f]+/g, " ");
    if (htrim(text) === "") {
      if (noText) continue;
      const keep = (isInlineNode(prev) || (!prev && parentInline)) && (isInlineNode(next) || (!next && parentInline));
      if (keep && prev && next) lines.push(`{" "}`);
      continue;
    }
    const lead = text.startsWith(" ") && (isInlineNode(prev) || (!prev && parentInline));
    const trail = text.endsWith(" ") && (isInlineNode(next) || (!next && parentInline));
    const body = htrim(text);
    if (lead) lines.push(`{" "}`);
    lines.push(/[{}<>&]/.test(body) ? `{${JSON.stringify(body)}}` : body.replaceAll("\u00a0", "&nbsp;"));
    if (trail) lines.push(`{" "}`);
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------- components
const UTIL = /^(container(-fluid)?|row|col(-\w+)*|d-\S+|[mp][trblxyse]?-\S+|text-\S+|bg-\S+|w-\d+|h-\d+|position-\S+|justify-\S+|align-\S+|flex-\S+|g[xy]?-\d|order-\S+|overflow-\S+|rounded\S*|shadow\S*|border\S*|fw-\S+|fs-\d|lh-\S+|gap-\d|vh-100|min-vh-100|top-\d+|start-\d+|end-\d+|bottom-\d+|translate-middle\S*|z-\S+|img-fluid|visually-hidden|animate__\S+|section-wrapper|content-section|montserrat|worksans|grid-wrapper|wow|fade\S*|show|active|collapse|mt|mb|pt|pb|ms|me|-\d+)$/;
const RESERVED = new Set(["Head", "Link", "Image", "Script", "Layout", "Fragment", "Map", "Set", "Document", "Section", "Main", "Footer", "Nav", "Div", "Form"]);
const pascal = (s) => s.split(/[^a-zA-Z0-9]+/).filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join("");

function componentName(el) {
  const cls = (el.attrs.find((a) => a.name === "class")?.value || "").split(/\s+/).filter((c) => c && !UTIL.test(c));
  const id = el.attrs.find((a) => a.name === "id")?.value;
  let base = el.tagName === "h1" ? "PageTitle" : pascal(cls[0] || id || el.tagName);
  if (/^\d/.test(base)) base = "S" + base;
  if (el.tagName === "section" && !/Section$/.test(base)) base += "Section";
  if (RESERVED.has(base)) base += "Block";
  return base;
}

function componentFile(name, jsx, ctx, props) {
  const imports = [...ctx.imports];
  if (ctx.usesAsset) imports.unshift(`import { asset } from "@/lib/assets";`);
  const consts = ctx.consts.map(([n, c]) => `const ${n} = ${c};`).join("\n\n");
  return `${imports.join("\n")}${imports.length ? "\n\n" : ""}${consts}${consts ? "\n\n" : ""}export default function ${name}(${props ? `{ ${props} }` : ""}) {\n  return (\n${jsx}\n  );\n}\n`;
}

// ---------------------------------------------------------------- pages
function buildDoc(slug, sections) {
  const body = [partial("gtm-noscript"), partial("navbar"), '<main class="py-4">', sections.main, "</main>", partial("footer"), partial("scripts"), sections.js].join("");
  const doc = parse(`<!DOCTYPE html><html><head></head><body>${prep(body)}</body></html>`);
  const bodyEl = doc.childNodes.find((n) => n.nodeName === "html").childNodes.find((n) => n.nodeName === "body");
  const nodes = bodyEl.childNodes;
  const mainIdx = nodes.findIndex((n) => n.tagName === "main");
  const firstNoscript = nodes.findIndex((n) => n.tagName === "noscript");
  const cdnIdx = nodes.findIndex((n) => n.tagName === "script" && n.attrs.some((a) => a.name === "src" && a.value.includes("jquery.min.js")));
  // the CDN block is the 9 scripts starting at cdnIdx
  let cdnEnd = cdnIdx;
  let count = 0;
  while (count < 9) { if (nodes[cdnEnd].tagName === "script") count++; cdnEnd++; }
  return {
    navbar: nodes.slice(firstNoscript + 1, mainIdx),
    main: nodes[mainIdx],
    footer: nodes.slice(mainIdx + 1, cdnIdx),
    cdn: nodes.slice(cdnIdx, cdnEnd),
    end: nodes.slice(cdnEnd),
  };
}

function readSections(slug) {
  const parts = fs.readFileSync(path.join(CONTENT, "pages", `${slug}.html`), "utf8").split(/<!--@@(\w+)@@-->/);
  const s = {};
  for (let i = 1; i < parts.length; i += 2) s[parts[i]] = parts[i + 1];
  return s;
}

const layoutResult = {};
function setLayout(key, value, slug) {
  if (layoutResult[key] === undefined) layoutResult[key] = { value, slug };
  else if (layoutResult[key].value !== value) throw new Error(`layout "${key}" differs between ${layoutResult[key].slug} and ${slug}`);
}

const sectionDefs = []; // { pageSlug, name, source, key }
const pageDefs = {};

for (const [slug, cfg] of Object.entries(PAGES)) {
  const s = readSections(slug);
  const doc = buildDoc(slug, s);

  // ---- layout pieces
  {
    const ctx = new Ctx("layout");
    const scripts = [];
    const jsx = `<>\n${convertChildren(doc.navbar, null, ctx, scripts, { scopeDir: "layout", where: "header" })}\n</>`;
    setLayout("header", componentFile("SiteHeader", jsx, ctx), slug);
    setLayout("headerScripts", scripts.join(",\n"), slug);
  }
  {
    const ctx = new Ctx("layout");
    const scripts = [];
    const jsx = `<>\n${convertChildren(doc.footer, null, ctx, scripts, { scopeDir: "layout", where: "footer" })}\n</>`;
    setLayout("footer", componentFile("SiteFooter", jsx, ctx), slug);
    setLayout("footerScripts", scripts.join(",\n"), slug);
  }
  {
    const scripts = doc.cdn.filter((n) => n.tagName === "script").map((n) => scriptEntry(n, "layout", "cdn"));
    setLayout("cdnScripts", scripts.join(",\n"), slug);
  }

  // ---- head
  const headCtx = new Ctx(cfg.dir);
  const headScripts = [];
  const headStartNodes = [...parseHead(prep(s.pre)), ...parseHead(prep(s.head)), ...parseHead(prep(s.seo))];
  const headStart = convertChildren(headStartNodes, { tagName: "head" }, headCtx, headScripts, { scopeDir: cfg.dir, where: "head" });
  const headEnd = convertChildren(parseHead(prep(s.css)), { tagName: "head" }, headCtx, headScripts, { scopeDir: cfg.dir, where: "head" });

  // ---- end of body (after the CDN scripts)
  const endScripts = [];
  const after = convertChildren(doc.end, { tagName: "body" }, headCtx, endScripts, { scopeDir: cfg.dir, where: "end" });

  // ---- main sections
  const mainScripts = [];
  const pageItems = []; // JSX lines for the page body
  const usedNames = new Set();
  const pageCtx = new Ctx(cfg.dir);
  for (const n of doc.main.childNodes) {
    if (n.nodeName === "#text") {
      if (n.value.trim()) throw new Error(`${slug}: text directly in <main>`);
      continue;
    }
    if (n.nodeName === "#comment" || n.tagName === "style" || n.tagName === "script" || n.tagName === "link") {
      const line = convert(n, pageCtx, mainScripts, { scopeDir: cfg.dir, where: "main" });
      if (line) pageItems.push({ line });
      continue;
    }
    const ctx = new Ctx(cfg.dir);
    const jsx = convert(n, ctx, mainScripts, { scopeDir: cfg.dir, where: "main" });
    let name = componentName(n);
    let i = 2;
    const base = name;
    while (usedNames.has(name)) name = `${base}${i++}`;
    usedNames.add(name);
    const props = ctx.usesClientLogos ? "clientLogos" : "";
    const source = componentFile("__NAME__", jsx, ctx, props);
    const def = { pageSlug: slug, name, source, props };
    sectionDefs.push(def);
    pageItems.push({ def });
  }
  pageDefs[slug] = { cfg, headCtx, pageCtx, headStart, headEnd, after, headScripts, mainScripts, endScripts, pageItems };
}

// ---- shared sections: identical source on 2+ pages
const bySource = new Map();
for (const d of sectionDefs) {
  if (!bySource.has(d.source)) bySource.set(d.source, []);
  bySource.get(d.source).push(d);
}
const sharedNames = new Set();
for (const [source, defs] of bySource) {
  const pagesUsing = new Set(defs.map((d) => d.pageSlug));
  if (pagesUsing.size < 2) {
    for (const d of defs) d.importPath = `@/components/${PAGES[d.pageSlug].dir}/${d.name}`;
    continue;
  }
  let name = defs[0].name;
  let i = 2;
  while (sharedNames.has(name)) name = `${defs[0].name}${i++}`;
  sharedNames.add(name);
  for (const d of defs) { d.importPath = `@/components/shared/${name}`; d.importName = name; }
  write(`components/shared/${name}.jsx`, source.replace("__NAME__", name));
}
for (const d of sectionDefs) {
  if (!d.importName) {
    d.importName = d.name;
    write(`components/${PAGES[d.pageSlug].dir}/${d.name}.jsx`, d.source.replace("__NAME__", d.name));
  }
}

// ---- page files
for (const [slug, p] of Object.entries(pageDefs)) {
  const { cfg, headCtx, pageCtx } = p;
  const m = meta[slug];
  const imports = new Map();
  imports.set("Layout", `import Layout from "@/components/layout/Layout";`);
  for (const it of p.pageItems) if (it.def) imports.set(it.def.importName, `import ${it.def.importName} from "${it.def.importPath}";`);

  // head/after/scripts live next to the sections: components/<dir>/page.jsx
  const headImports = new Set([...headCtx.imports, ...pageCtx.imports]);
  const usesAsset = headCtx.usesAsset || pageCtx.usesAsset || [...p.headScripts, ...p.mainScripts, ...p.endScripts].some((e) => e.includes("asset("));
  const consts = [...headCtx.consts, ...pageCtx.consts.map(([n, c]) => [n.replace(/^(css|schema)/, "$1Main"), c])];
  // rename page-level consts used in main lines
  const mainLines = p.pageItems.map((it) => (it.line ? it.line.replace(/\b(css|schema)(\d+)\b/g, "$1Main$2") : null));
  const pageModule = [
    usesAsset ? `import { asset } from "@/lib/assets";` : "",
    ...headImports,
    "",
    consts.map(([n, c]) => `const ${n} = ${c};`).join("\n\n"),
    "",
    `/** Rendered in <head> before the shared stylesheets (robots, canonical, SEO tags, JSON-LD, early styles). */`,
    `export const headStart = (\n<>\n${p.headStart}\n</>\n);`,
    "",
    `/** Rendered in <head> after the shared stylesheets (page stylesheets and styles). */`,
    `export const head = (\n<>\n${p.headEnd}\n</>\n);`,
    "",
    `/** Rendered at the end of <body>, after the footer. */`,
    `export const after = (\n<>\n${p.after}\n</>\n);`,
    "",
    `/** Top-level <style> blocks inside <main>, by position. */`,
    `export const mainStyles = [\n${mainLines.filter((l) => l && !l.startsWith("{/*")).map((l, i) => `(${l.replace(/^<(\w+)/, `<$1 key="main-style-${i + 1}"`)})`).join(",\n")}\n];`,
    "",
    `/** Scripts carried over from the Laravel page, run in their original order by LegacyScripts. */`,
    `export const scripts = {\n  head: [\n${p.headScripts.join(",\n")}\n],\n  main: [\n${p.mainScripts.join(",\n")}\n],\n  end: [\n${p.endScripts.join(",\n")}\n],\n};`,
    "",
  ].join("\n");
  write(`components/${cfg.dir}/page.jsx`, pageModule);

  let styleIdx = 0;
  const bodyLines = p.pageItems.map((it) => {
    if (it.line) return it.line.startsWith("{/*") ? it.line : `{mainStyles[${styleIdx++}]}`;
    return `<${it.def.importName}${it.def.props ? " clientLogos={clientLogos}" : ""} />`;
  });
  const needsLogos = p.pageItems.some((it) => it.def?.props);
  const propsLine = [
    `path=${JSON.stringify(cfg.route)}`,
    `title=${JSON.stringify(decodeEntities(m.title))}`,
    `description=${JSON.stringify(decodeEntities(m.description))}`,
    m.twitterDescription !== m.description ? `twitterDescription=${JSON.stringify(decodeEntities(m.twitterDescription))}` : "",
    m.ogType !== "website" ? `ogType=${JSON.stringify(m.ogType)}` : "",
    m.ogImage !== "{{site}}/images/common/mainLogo.svg" ? `ogImage=${JSON.stringify(m.ogImage.replace("{{site}}", ""))}` : "",
    "headStart={headStart}",
    "head={head}",
    "after={after}",
    "scripts={scripts}",
  ].filter(Boolean).join("\n");
  const extra = cfg.gated
    ? `\n// Laravel only showed this page when the session had \`contactSubmitted\`; otherwise redirect home.\nexport function getServerSideProps({ req, res }) {\n  if (!req.cookies?.[THANKYOU_COOKIE]) {\n    return { redirect: { destination: "/", statusCode: 302 } };\n  }\n  res.setHeader("Cache-Control", "private, no-store");\n  return { props: {} };\n}\n`
    : needsLogos
      ? `\nexport function getStaticProps() {\n  return { props: { clientLogos: getClientLogos() } };\n}\n`
      : "";
  if (cfg.gated) imports.set("__cookie", `import { THANKYOU_COOKIE } from "@/lib/enquiries";`);
  if (needsLogos) imports.set("__logos", `import { getClientLogos } from "@/lib/client-logos";`);
  imports.set("__page", `import { headStart, head, after, mainStyles, scripts } from "@/components/${cfg.dir}/page";`);
  const file = `${[...imports.values()].join("\n")}\n\nexport default function ${cfg.fn}(${needsLogos ? "{ clientLogos }" : ""}) {\n  return (\n<Layout\n${propsLine}\n>\n${bodyLines.join("\n")}\n</Layout>\n  );\n}\n${extra}`;
  write(cfg.file, file);
}

// ---- layout files
write("components/layout/SiteHeader.jsx", layoutResult.header.value.replace("__NAME__", "SiteHeader"));
write("components/layout/SiteFooter.jsx", layoutResult.footer.value.replace("__NAME__", "SiteFooter"));
write(
  "components/layout/layoutScripts.js",
  `import { asset } from "@/lib/assets";\n\n/** Scripts from the shared navbar partial (common/navbar.blade.php). */\nexport const headerScripts = [\n${layoutResult.headerScripts.value}\n];\n\n/** Scripts from the shared footer partial (common/footer.blade.php). */\nexport const footerScripts = [\n${layoutResult.footerScripts.value}\n];\n\n/** CDN libraries (common/scripts.blade.php). */\nexport const cdnScripts = [\n${layoutResult.cdnScripts.value}\n];\n`
);

// ---- write everything
for (const [rel, text] of out) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, text);
}
console.log(`convert-to-jsx: wrote ${out.size} files (${sharedNames.size} shared sections, ${legacyFiles.size} legacy scripts)`);

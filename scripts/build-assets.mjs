#!/usr/bin/env node
/**
 * Builds the stylesheets/scripts in assets/ into public/build/assets/<name>-<hash>.<ext>
 * and writes lib/asset-manifest.json mapping "css/index.css" -> "/build/assets/index-abc123.css".
 *
 *   assets/css, assets/js  the former Laravel resources/css + resources/js (previously Vite)
 *   assets/legacy          inline <script> blocks carried over from the Blade views; these
 *                          are classic scripts (their top-level names are globals)
 *
 * Runs automatically before `next dev` and `next build`.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { transform as transformCss, browserslistToTargets } from "lightningcss";
import { minify as minifyJs } from "terser";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "assets");
const OUT = path.join(ROOT, "public/build/assets");
const MANIFEST = path.join(ROOT, "lib/asset-manifest.json");

// Same browser baseline Vite 7 targets by default.
const targets = browserslistToTargets(["chrome >= 107", "edge >= 107", "firefox >= 104", "safari >= 16"]);

function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) =>
    d.isDirectory() ? walk(path.join(dir, d.name)) : [path.join(dir, d.name)]
  );
}

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

const manifest = {};
for (const file of walk(SRC).sort()) {
  const ext = path.extname(file);
  if (ext !== ".css" && ext !== ".js") continue;
  const source = fs.readFileSync(file, "utf8");
  let code;
  if (ext === ".css") {
    code = transformCss({ filename: file, code: Buffer.from(source), minify: true, targets }).code.toString();
  } else {
    const legacy = path.relative(SRC, file).startsWith("legacy");
    try {
      // vite entries were ES modules; legacy files are classic scripts sharing the global scope
      const result = await minifyJs(source, { module: !legacy, ecma: 2020, format: { comments: false } });
      code = result.code;
    } catch (err) {
      console.warn(`build-assets: could not minify ${path.relative(ROOT, file)} (${err.message}); copied as-is`);
      code = source;
    }
  }
  const hash = crypto.createHash("sha256").update(code).digest("base64url").slice(0, 8);
  const prefix = path.relative(SRC, path.dirname(file)).split(path.sep).filter((p) => p !== "css" && p !== "js").join("-");
  const name = `${prefix ? prefix + "-" : ""}${path.basename(file, ext)}-${hash}${ext}`;
  fs.writeFileSync(path.join(OUT, name), code);
  const rel = path.relative(SRC, file).split(path.sep).join("/");
  manifest[rel] = `/build/assets/${name}`;
}

fs.writeFileSync(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`build-assets: ${Object.keys(manifest).length} files -> public/build/assets`);

import fs from "node:fs";
import path from "node:path";

const EXTENSIONS = ["jpg", "jpeg", "png", "webp", "svg"];

/** Same listing as the Laravel "/" route: glob(public/images/client/*), filtered by extension, sorted. Server-only. */
export function getClientLogos() {
  const dir = path.join(process.cwd(), "public/images/client");
  return fs
    .readdirSync(dir)
    .filter((f) => EXTENSIONS.includes(path.extname(f).slice(1).toLowerCase()))
    .sort();
}

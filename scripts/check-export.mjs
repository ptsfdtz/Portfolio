import { readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import assert from "node:assert/strict";

const prefix = (process.env.NEXT_PUBLIC_BASE_PATH || "").trim().replace(/\/+$/, "") + "/";

for (const page of ["index.html", "resume.html", "404.html"]) {
  const html = readFileSync(join("out", page), "utf8");
  const assets = Array.from(html.matchAll(/(?:href|src)="(\/[^"]+)"/g), (match) => match[1]).filter(
    (url) => /\.(js|css|woff2|svg|png|jpg)(\?|$)/.test(url),
  );
  assert.ok(
    assets.some((url) => url.includes("/_next/")),
    `No Next assets in ${page}`,
  );
  for (const asset of assets) {
    const path = new URL(asset, "https://static.example").pathname;
    assert.ok(path.startsWith(prefix), `${page}: expected ${prefix} for ${path}`);
    assert.ok(statSync(join("out", path.slice(prefix.length))).isFile(), path);
  }
}

console.log(`Static export assets resolve under ${prefix}`);

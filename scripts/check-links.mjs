// Checks every internal href/src in dist/*.html resolves to a built file.
// Usage: npm run build && node scripts/check-links.mjs [--external]
import { readdir, readFile, stat } from "node:fs/promises";
import { join, extname } from "node:path";

const dist = new URL("../dist/", import.meta.url).pathname;
const checkExternal = process.argv.includes("--external");

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else if (extname(p) === ".html") out.push(p);
  }
  return out;
}

const exists = async (p) => stat(p).then(() => true, () => false);
const pages = await walk(dist);
const broken = [];
const external = new Set();

for (const page of pages) {
  const html = await readFile(page, "utf8");
  for (const [, url] of html.matchAll(/(?:href|src|srcset)="([^"]+)"/g)) {
    for (const raw of url.split(",").map((s) => s.trim().split(" ")[0])) {
      if (!raw || raw.startsWith("#") || raw.startsWith("mailto:") || raw.startsWith("data:")) continue;
      if (/^https?:\/\//.test(raw)) {
        if (!raw.includes("communication-space.vercel.app")) external.add(raw);
        continue;
      }
      if (!raw.startsWith("/")) continue; // relative query links like ?tag=
      const path = decodeURIComponent(raw.split(/[?#]/)[0]);
      const target = join(dist, path);
      const ok = (await exists(target)) && (extname(path) || (await exists(join(target, "index.html"))));
      if (!ok) broken.push(`${page.replace(dist, "/")} -> ${raw}`);
    }
  }
}

console.log(`${pages.length} pages scanned, ${broken.length} broken internal links.`);
broken.forEach((b) => console.log("  ✗", b));

if (checkExternal) {
  let bad = 0;
  for (const url of external) {
    try {
      const res = await fetch(url, { method: "GET", redirect: "follow", headers: { "user-agent": "link-check" } });
      if (res.status >= 400) {
        bad++;
        console.log(`  ✗ ${res.status} ${url}`);
      }
    } catch (e) {
      bad++;
      console.log(`  ✗ ${e.message} ${url}`);
    }
  }
  console.log(`${external.size} external links checked, ${bad} failing.`);
}
process.exit(broken.length ? 1 : 0);

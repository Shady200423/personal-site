// Builds public/uploads/nicola-paonessa-cv.pdf from src/data/cv.json and src/data/site.json.
// Run after editing the CV: npm run cv:pdf  (needs Google Chrome; set CHROME_PATH elsewhere than macOS)
//
// Privacy: only what the site already publishes goes in — the public email, the site URL and
// LinkedIn. Never add phone number, home address or birth date here.
import { readFileSync, writeFileSync, mkdtempSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const cv = JSON.parse(readFileSync(`${root}src/data/cv.json`, "utf8"));
const site = JSON.parse(readFileSync(`${root}src/data/site.json`, "utf8"));
const chrome = process.env.CHROME_PATH ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const out = `${root}public/uploads/nicola-paonessa-cv.pdf`;

const e = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const font = (pkg, file) => `file://${root}node_modules/@fontsource-variable/${pkg}/files/${file}`;
const linkedin = site.profiles.find((p) => p.label === "LinkedIn");
const host = (u) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
const month = new Date().toLocaleDateString("en-GB", { month: "long", year: "numeric" });

const entry = (x, details = true) => `
  <div class="entry">
    <div class="when">${e(x.period)}</div>
    <div>
      <h3>${e(x.title)}</h3>
      <p class="org">${e(x.organisation)}</p>
      ${details && x.details?.length ? `<ul>${x.details.map((d) => `<li>${e(d)}</li>`).join("")}</ul>` : ""}
    </div>
  </div>`;

const compact = (list) => `<div class="compact">${list
  .map((x) => `<div class="entry"><div class="when">${e(x.period)}</div><div><h3>${e(x.title)}</h3><p class="org">${e(x.organisation)}</p></div></div>`)
  .join("")}</div>`;

const core = cv.experience.filter((x) => x.group !== "other");
const other = cv.experience.filter((x) => x.group === "other");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8">
<title>${e(site.name)} — Curriculum vitae</title><meta name="author" content="${e(site.name)}">
<style>
@font-face{font-family:Serif;src:url("${font("newsreader", "newsreader-latin-opsz-normal.woff2")}") format("woff2");font-weight:200 800}
@font-face{font-family:Sans;src:url("${font("instrument-sans", "instrument-sans-latin-wght-normal.woff2")}") format("woff2");font-weight:400 700}
@page{size:A4;margin:13mm 15mm 13mm;@bottom-right{content:"${e(site.name)} · " counter(page) "/" counter(pages);font:7.5pt Sans;color:#777}}
html{font:8.3pt/1.38 Sans,sans-serif;color:#141414}
body{margin:0}
header{display:grid;grid-template-columns:1fr auto;align-items:end;gap:6mm;border-bottom:.8pt solid #141414;padding-bottom:3mm;margin-bottom:3.5mm}
h1{font:400 27pt/1 Serif;letter-spacing:-.015em;margin:0;font-variation-settings:"opsz" 72}
.tag{font:400 11pt Serif;margin:1.5mm 0 0;color:#333}
.contact{list-style:none;margin:0;padding:0;text-align:right;font-size:8pt;color:#333}
.contact a{color:inherit;text-decoration:none}
.summary{font:400 10pt/1.42 Serif;margin:0 0 2mm;max-width:150mm}
h2{font:600 7.6pt Sans;letter-spacing:.06em;text-transform:uppercase;color:#4b4fb8;margin:3.5mm 0 1mm;padding-top:1.5mm;border-top:.4pt solid #bbb;break-after:avoid}
.entry{display:grid;grid-template-columns:27mm 1fr;gap:4mm;padding:1mm 0;break-inside:avoid}
.when{color:#666;font-size:7.8pt;padding-top:.6mm;font-variant-numeric:tabular-nums}
h3{font:600 9pt/1.3 Sans;margin:0}
.org{margin:0;color:#555;font-size:8pt}
ul{margin:.8mm 0 0;padding-left:3.6mm}
li{margin:0 0 .3mm}
.compact{display:grid;grid-template-columns:1fr 1fr;column-gap:6mm}
.compact .entry{grid-template-columns:22mm 1fr;gap:3mm;padding:1mm 0}
.grid2{display:grid;grid-template-columns:1fr 1fr;column-gap:6mm;row-gap:2mm}
.skills h3{font-size:8pt;margin-bottom:.6mm}
.skills p,.plain{margin:0;color:#333}
.lvl{color:#777}
.courses{margin:0;padding-left:3.6mm;columns:2;column-gap:8mm}
footer{margin-top:5mm;font-size:7.4pt;color:#777}
</style></head><body>
<header>
  <div><h1>${e(site.name)}</h1><p class="tag">${e(site.tagline)}</p></div>
  <ul class="contact">
    <li>${e(site.location)}</li>
    <li><a href="mailto:${e(site.email)}">${e(site.email)}</a></li>
    <li><a href="${e(site.url)}">${e(host(site.url))}</a></li>
    ${linkedin ? `<li><a href="${e(linkedin.url)}">LinkedIn</a></li>` : ""}
  </ul>
</header>
<p class="summary">${e(cv.summary)}</p>
<h2>Education</h2>
${cv.education.map((x) => entry(x)).join("")}
${cv.courses?.length ? `<div class="entry"><div class="when">Courses at USI</div><ul class="courses">${cv.courses.map((c) => `<li>${e(c)}</li>`).join("")}</ul></div>` : ""}
<h2>Experience</h2>
${core.map((x) => entry(x)).join("")}
${other.length ? `<h2>Other work</h2>${compact(other)}` : ""}
${cv.activities?.length ? `<h2>Additional activities</h2>${compact(cv.activities)}` : ""}
<h2>Skills</h2>
<div class="grid2 skills">${cv.skills
  .map((g) => `<div><h3>${e(g.group)}</h3><p>${g.items.map((i) => `${e(i.name)} <span class="lvl">(${e(i.level.toLowerCase())})</span>`).join(" · ")}</p></div>`)
  .join("")}</div>
<div class="grid2">
  <div><h2>Languages</h2><p class="plain">${cv.languages.map((l) => `${e(l.name)} <span class="lvl">(${e(l.level.toLowerCase())})</span>`).join(" · ")}</p></div>
  <div><h2>Interests</h2><p class="plain">${cv.interests.map(e).join(" · ")}</p></div>
</div>
<footer>Updated ${month}. Projects, research and writing: ${e(host(site.url))}</footer>
</body></html>`;

const dir = mkdtempSync(join(tmpdir(), "cv-"));
writeFileSync(join(dir, "cv.html"), html);
execFileSync(chrome, ["--headless", "--disable-gpu", "--no-pdf-header-footer", "--allow-file-access-from-files", `--print-to-pdf=${out}`, `file://${join(dir, "cv.html")}`], { stdio: "ignore" });
console.log(`${out.replace(root, "")} written`);

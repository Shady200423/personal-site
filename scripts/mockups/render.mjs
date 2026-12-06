// Renders the portfolio mockups for the ICA Communication History Division project.
//
//   node scripts/mockups/render.mjs            capture icahistory.org, then render every scene
//   node scripts/mockups/render.mjs --cached   reuse the last screenshots in .cache/
//   node scripts/mockups/render.mjs hero       render only the named scene(s)
//
// Every screen in the mockups is a real screenshot of the live site, captured here through the
// Chrome DevTools Protocol. The surroundings (desk, books, light) are drawn in HTML/CSS in scenes/.
import { mkdirSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { capture } from "./capture.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("../..", import.meta.url));
const cache = `${here}.cache/`;
const media = `${root}src/assets/media/`;
const site = "https://www.icahistory.org/";

const shots = [
  { name: "home-1440", url: site, width: 1440, height: 900, dpr: 2 },
  // Viewport under a 52px browser toolbar, for the laptop screen
  { name: "home-laptop", url: site, width: 1440, height: 848, dpr: 2 },
  { name: "about-1440", url: `${site}aboutus.html`, width: 1440, height: 900, dpr: 2 },
  { name: "conference-1440", url: `${site}conference.html`, width: 1440, height: 900, dpr: 2 },
  { name: "awards-1440", url: `${site}awards.html`, width: 1440, height: 900, dpr: 2 },
  { name: "reports-1440", url: `${site}annual-reports.html`, width: 1440, height: 900, dpr: 2 },
  // Viewport between the phone status bar (54pt) and the browser bar (82pt)
  { name: "home-430", url: site, width: 430, height: 796, dpr: 3, mobile: true }
];

// Each scene is drawn at its final size and rendered at 2x, then downsampled for clean edges.
const scenes = [
  { name: "hero", width: 2560, height: 1440, out: "ica-history-hero.jpg", quality: 80 },
  { name: "portrait", width: 1600, height: 2000, out: "ica-history-portrait.jpg", quality: 80 },
  { name: "pages", width: 1600, height: 1200, out: "ica-history-pages.jpg", quality: 80 },
  { name: "detail", width: 1600, height: 1200, out: "ica-history-detail.jpg", quality: 80 }
];

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith("--"));
mkdirSync(cache, { recursive: true });

if (!args.includes("--cached") || !existsSync(`${cache}home-1440.png`)) {
  await capture(shots.map((s) => ({ ...s, out: `${cache}${s.name}.png` })));
}

const todo = scenes.filter((s) => !only.length || only.includes(s.name));
await capture(todo.map((s) => ({ url: `file://${here}scenes/${s.name}.html`, width: s.width, height: s.height, dpr: 2, out: `${cache}scene-${s.name}.png` })));
for (const s of todo) {
  const out = args.includes("--preview") ? `${cache}${s.out}` : `${media}${s.out}`;
  await sharp(`${cache}scene-${s.name}.png`)
    .resize(s.width, s.height, { kernel: "lanczos3" })
    .jpeg({ quality: s.quality, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(out);
  console.log(`${out.replace(root, "")}  ${s.width}x${s.height}  ${Math.round(statSync(out).size / 1024)} KB`);
}

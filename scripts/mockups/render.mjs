// Renders the portfolio images in src/assets/media/ from the scenes in scenes/.
//
//   node scripts/mockups/render.mjs              capture the live sites, then render every scene
//   node scripts/mockups/render.mjs --cached     reuse the last screenshots in .cache/
//   node scripts/mockups/render.mjs mike-hero    render only the named scene(s)
//   node scripts/mockups/render.mjs --preview    write the images to .cache/ instead of src/assets/media/
//
// Two kinds of scene live here:
// - mockups of a web project: every screen is a real screenshot of the live site, captured here
//   through the Chrome DevTools Protocol; the surroundings (desk, books, light) are HTML/CSS;
// - still lifes for projects with no photos: data images that quote an official report, slides
//   from the module itself, and illustrative objects. Their captions say which is which.
import { mkdirSync, existsSync, statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { capture } from "./capture.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const root = fileURLToPath(new URL("../..", import.meta.url));
const cache = `${here}.cache/`;
const media = `${root}src/assets/media/`;
const ica = "https://www.icahistory.org/";
const own = "https://nicola-paonessa.vercel.app/";

const groups = [
  {
    // ICA Communication History Division website
    shots: [
      { name: "home-1440", url: ica, width: 1440, height: 900, dpr: 2 },
      // Viewport under a 52px browser toolbar, for the laptop screen
      { name: "home-laptop", url: ica, width: 1440, height: 848, dpr: 2 },
      { name: "about-1440", url: `${ica}aboutus.html`, width: 1440, height: 900, dpr: 2 },
      { name: "conference-1440", url: `${ica}conference.html`, width: 1440, height: 900, dpr: 2 },
      { name: "awards-1440", url: `${ica}awards.html`, width: 1440, height: 900, dpr: 2 },
      // Viewport between the phone status bar (54pt) and the browser bar (82pt)
      { name: "home-430", url: ica, width: 430, height: 796, dpr: 3, mobile: true }
    ],
    scenes: [
      { name: "hero", width: 2560, height: 1440, out: "ica-history-hero.jpg" },
      { name: "portrait", width: 1600, height: 2000, out: "ica-history-portrait.jpg" },
      { name: "pages", width: 1600, height: 1200, out: "ica-history-pages.jpg" },
      { name: "detail", width: 1600, height: 1200, out: "ica-history-detail.jpg" }
    ]
  },
  {
    // Communication Space (this site)
    shots: [
      { name: "cs-home-1440", url: own, width: 1440, height: 900, dpr: 2 },
      { name: "cs-work-1440", url: `${own}work/`, width: 1440, height: 900, dpr: 2 },
      { name: "cs-home-430", url: own, width: 430, height: 796, dpr: 3, mobile: true },
      { name: "cs-journal-430", url: `${own}journal/`, width: 430, height: 796, dpr: 3, mobile: true },
      { name: "cs-explore-430", url: `${own}explore/`, width: 430, height: 796, dpr: 3, mobile: true }
    ],
    scenes: [
      { name: "cs-hero", width: 2560, height: 1440, out: "communication-space-hero.jpg" },
      { name: "cs-phones", width: 1600, height: 1200, out: "communication-space-phones.jpg" }
    ]
  },
  {
    // Still lifes: no screenshots needed
    shots: [],
    scenes: [
      { name: "mike-hero", width: 2560, height: 1440, out: "mike-study-hero.jpg" },
      { name: "mike-portrait", width: 1600, height: 2000, out: "mike-study-portrait.jpg" },
      { name: "james-hero", width: 2560, height: 1440, out: "james-project-hero.jpg" },
      { name: "digicamp-hero", width: 2560, height: 1440, out: "digicamp-hero.jpg" },
      { name: "digicamp-portrait", width: 1600, height: 2000, out: "digicamp-portrait.jpg" },
      { name: "podcast-hero", width: 2560, height: 1440, out: "documentary-podcast-hero.jpg" },
      { name: "podcast-portrait", width: 1600, height: 2000, out: "documentary-podcast-portrait.jpg" },
      { name: "nutella-hero", width: 2560, height: 1440, out: "nutella-peanut-hero.jpg" },
      { name: "alice-hero", width: 2560, height: 1440, out: "alice-project-hero.jpg" },
      { name: "uems-hero", width: 2560, height: 1440, out: "uems-hero.jpg" }
    ]
  }
];

const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith("--"));
mkdirSync(cache, { recursive: true });

const wanted = groups.map((g) => ({ ...g, scenes: g.scenes.filter((s) => !only.length || only.includes(s.name)) })).filter((g) => g.scenes.length);
const shots = wanted.flatMap((g) => g.shots).filter((s) => !args.includes("--cached") || !existsSync(`${cache}${s.name}.png`));
if (shots.length) await capture(shots.map((s) => ({ ...s, out: `${cache}${s.name}.png` })));

// Each scene is drawn at its final size and rendered at 2x, then downsampled for clean edges.
const todo = wanted.flatMap((g) => g.scenes);
await capture(todo.map((s) => ({ url: `file://${here}scenes/${s.name}.html`, width: s.width, height: s.height, dpr: 2, out: `${cache}scene-${s.name}.png` })));
for (const s of todo) {
  const out = args.includes("--preview") ? `${cache}${s.out}` : `${media}${s.out}`;
  await sharp(`${cache}scene-${s.name}.png`)
    .resize(s.width, s.height, { kernel: "lanczos3" })
    .jpeg({ quality: s.quality ?? 80, mozjpeg: true, chromaSubsampling: "4:4:4" })
    .toFile(out);
  console.log(`${out.replace(root, "")}  ${s.width}x${s.height}  ${Math.round(statSync(out).size / 1024)} KB`);
}

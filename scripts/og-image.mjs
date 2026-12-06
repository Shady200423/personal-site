// Generates public/og-image.jpg (1200×630), the default social-sharing image.
// Run: node scripts/og-image.mjs
//
// Text is drawn as vector paths (sharp's text renderer ignores custom font files),
// from static instances of the site fonts in scripts/fonts/ (both SIL Open Font License):
//   newsreader-display.woff2  — Newsreader, wght 380, opsz 72 (display setting)
//   instrument-sans-450.woff2 — Instrument Sans, wght 450
// Both are subset to basic Latin. To rebuild them, instance the @fontsource variable
// files with fontTools (varLib.instancer) and subset them.
import sharp from "sharp";
import { create } from "fontkitten";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const serif = create(readFileSync(`${root}scripts/fonts/newsreader-display.woff2`));
const sans = create(readFileSync(`${root}scripts/fonts/instrument-sans-450.woff2`));
const W = 1200, H = 630, PW = 430;

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");

/** Lays out one line (no kerning) and returns an SVG <path> with its baseline at (x, y). */
function line(font, str, size, x, y, fill, tracking = 0) {
  const scale = size / font.unitsPerEm;
  let pen = 0;
  const d = font.glyphsForString(str).map((g) => {
    const path = g.path.toSVG();
    const out = path ? `<path transform="translate(${(x + pen * scale).toFixed(2)} ${y}) scale(${scale} ${-scale})" d="${path}"/>` : "";
    pen += g.advanceWidth + tracking * font.unitsPerEm;
    return out;
  });
  return `<g fill="${fill}" aria-label="${esc(str)}">${d.join("")}</g>`;
}

const portrait = await sharp(`${root}src/assets/media/nicola-paonessa-portrait.jpg`)
  .resize(PW, H, { fit: "cover", position: "north" })
  .grayscale()
  .linear(1.06, -6)
  .toBuffer();

const overlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  ${line(serif, "Nicola", 132, 56, 196, "#000", -0.03)}
  ${line(serif, "Paonessa", 132, 56, 316, "#000", -0.03)}
  ${line(sans, "Communication, Technology & Research", 30, 62, 408, "#262523")}
  ${line(sans, "Communication Space — journal, research, work", 20, 108, H - 51, "#5f5b54")}
  <path d="M640 600 C 700 380, 1180 420, 1190 560 S 860 690, 780 600 S 1210 380, 1170 70" fill="none" stroke="#000" stroke-width="1.6"/>
  <circle cx="1170" cy="70" r="6" fill="#000"/>
  <rect x="64" y="${H - 72}" width="28" height="28" fill="#8b8fe3"/>
</svg>`);

await sharp({ create: { width: W, height: H, channels: 3, background: "#eeebe4" } })
  .composite([
    { input: portrait, left: W - PW, top: 0 },
    { input: overlay, left: 0, top: 0 }
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${root}public/og-image.jpg`);
console.log("public/og-image.jpg written");

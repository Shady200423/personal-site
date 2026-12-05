// Generates public/og-image.jpg (1200×630), the default social-sharing image.
// Run: OG_SERIF=/path/Newsreader.ttf OG_SANS=/path/InstrumentSans.ttf node scripts/og-image.mjs
// Pango needs TTF/OTF files: convert the @fontsource WOFF2 files first (e.g. with fontTools).
import sharp from "sharp";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const font = process.env.OG_SERIF ?? `${root}node_modules/@fontsource-variable/newsreader/files/newsreader-latin-standard-normal.woff2`;
const sans = process.env.OG_SANS ?? `${root}node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-wght-normal.woff2`;
const W = 1200, H = 630, PW = 430;

const text = (t, file, family, size, color = "#000000") =>
  sharp({ text: { text: `<span foreground="${color}">${t}</span>`, font: `${family} ${size}`, fontfile: file, rgba: true, dpi: 72 } })
    .png()
    .toBuffer();

const portrait = await sharp(`${root}src/assets/media/nicola-paonessa-portrait.jpg`)
  .resize(PW, H, { fit: "cover", position: "north" })
  .grayscale()
  .linear(1.06, -6)
  .toBuffer();

const orbit = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <path d="M640 600 C 700 380, 1180 420, 1190 560 S 860 690, 780 600 S 1210 380, 1170 70" fill="none" stroke="#000" stroke-width="1.6"/>
  <circle cx="1170" cy="70" r="6" fill="#000"/>
  <rect x="64" y="${H - 72}" width="28" height="28" fill="#8b8fe3"/>
</svg>`);

const [name1, name2, tag, site] = await Promise.all([
  text("Nicola", font, "Newsreader 16pt", 120),
  text("Paonessa", font, "Newsreader 16pt", 120),
  text("Communication, Technology &amp; Research", sans, "Instrument Sans", 30, "#262523"),
  text("Communication Space — journal, research, work", sans, "Instrument Sans", 20, "#5f5b54")
]);

await sharp({ create: { width: W, height: H, channels: 3, background: "#eeebe4" } })
  .composite([
    { input: portrait, left: W - PW, top: 0 },
    { input: name1, left: 60, top: 90 },
    { input: name2, left: 60, top: 210 },
    { input: tag, left: 64, top: 380 },
    { input: site, left: 108, top: H - 68 },
    { input: orbit, left: 0, top: 0 }
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(`${root}public/og-image.jpg`);
console.log("public/og-image.jpg written");

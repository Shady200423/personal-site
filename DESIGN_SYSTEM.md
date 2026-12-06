# Design system

Tokens live in `src/styles/global.css` (`:root`). This file explains how to use them.

## Idea
A personal publication that is also a portfolio. Editorial typography and academic restraint carry the identity; one graphic motif — the **orbit**, a thin hand-drawn line circling a point — ties sections together (hero line, `Plate` artwork, favicon, OG image).

Each section has its own register inside one system:
- **Home** — experimental: oversized name, arched B&W portrait, orbit line that draws itself once.
- **Work** — visual: dark tiles in an alternating wide/narrow mosaic, then a precise index with status filters.
- **Research** — formal: graph-paper ground (`body.t-research`), catalogue rows, metadata tables, abstract box, citation.
- **Journal** — magazine: header wordmark switches to "Communication / Space.", lead story, stream, index, drop caps, italic standfirst.

## Colour
| Token | Hex | Use |
|---|---|---|
| `--paper` | `#eeebe4` | page background |
| `--paper-deep` | `#e4e0d6` | wells, image placeholders, active pills |
| `--paper-light` | `#f6f4ef` | raised panels (filters, abstract) |
| `--ink` | `#000` | headlines, key text, rules that open a list |
| `--charcoal` | `#262523` | body text |
| `--muted` | `#5f5b54` | metadata (≥5:1 on paper) |
| `--rule` / `--rule-strong` | `#c9c3b6` / `#8f897d` | hairlines / input borders |
| `--night` / `--night-ink` / `--night-muted` | `#161514` / `#ebe8e1` / `#a8a397` | dark bands, tiles, footer |
| `--accent` | `#8b8fe3` | periwinkle — graphic fills only (plates, status dot, underline in prose) |
| `--accent-ink` | `#3a3d9c` | accent for text, hover and focus (AA on paper) |
| `--accent-wash` | `#dcdcf3` | search highlights, selection |

Rules: accent appears at most once or twice per screen; never as large text colour on dark; no gradients except the legibility scrim on project tiles.

## Typography
- **Newsreader Variable** (serif, optical sizes) — display, headings, long-form prose, list titles.
- **Instrument Sans Variable** — interface, metadata, body on non-prose pages, the wordmark (650 weight, tight tracking, stacked).
- Scale (`--step--2` … `--step-5`, `--step-display`), fluid with `clamp()`. Display: weight 380, line-height 0.9, tracking −0.035em.
- Prose: 1.125–1.25rem serif, line-height 1.7, measure 38rem. Sentence case everywhere; no all-caps labels; no single-word accent colouring in headlines.

## Space & layout
- 4px base: `--s-1` (0.25rem) … `--s-10` (8rem); sections use `--section` (4–8rem).
- Container `.wrap`: max 84rem, gutter `clamp(1.25rem, …, 3rem)`.
- 12-column grid, `--s-5` gap. Compositions are asymmetric (7/5, 4/8, 6/6 offset); text left-aligned except journal article headers (centred on desktop).
- Lists open with a 1px `--ink` rule and separate items with `--rule` hairlines.

## Components
- **Links**: underlined with offset; `.link-arrow` for navigational CTAs (arrow icon nudges on hover). External links get an up-right arrow and a visually hidden "(opens in a new tab)".
- **Buttons**: `.button` (solid ink, 2px radius) and `.button.is-ghost` — only for real actions (email, download, load comments, print).
- **Pills**: 999px radius outline; `aria-pressed="true"`/`aria-current="page"` fill with `--paper-deep`; used for interests, tags and filters.
- **Status**: `.status[data-status]` — filled dot = completed, periwinkle = ongoing, hollow = planned.
- **Cover / Plate**: `Cover` renders an optimised `<picture>` (AVIF/WebP) for images in `src/assets/media`, a plain `<img>` for other paths, or a deterministic `Plate` (orbit, grid, halftone, lines) seeded by slug when no image exists.
- **Cards**: `ArticleCard` (lead / default / compact), `ProjectTile` (dark, whole tile clickable via the title link).
- **Navigation**: sticky header with blur, underline indicator for the current section, Explore separated by a rule with a search icon; full-screen menu under 56rem (Esc closes, focus returns).

## Images
Photographs are shown in black and white (`.photo`: grayscale, +6% contrast). Portrait uses an arch mask on the homepage; About shows two prints of the same photo — a close head-and-shoulders crop and a small eye-level strip — so the pages don't repeat the same image. Always give `alt`; decorative plates are `aria-hidden`. Upload covers ≥1600px wide; Astro generates sizes.

Where a project's cover appears, and the shape it is cut to: the project hero (21:9 desktop, 4:3 mobile), Work tiles (about 1.15:1, dark overlay) and the next-project tile — all cropped from the centre of `cover`, so a 16:9 cover keeps its subject in the middle 70%. The homepage preview of featured projects is 4:5 and uses `coverPortrait` when present. A project can opt out of black and white for its page hero with `coverColour` (used for the mockups, charts and illustrations, where colour carries the work); `coverCaption` adds a caption under it. Gallery images keep their own ratio, sit two per row (give a pair the same ratio) and stay in colour. Project pages also use the cover, cropped to 1200 × 630 in colour, as their link preview.

**Website mockups** (`npm run mockups`, `scripts/mockups/`): for web projects, device mockups are drawn in HTML/CSS around real screenshots of the live site, captured fresh on each run; nothing on a screen is invented. The ICA set shares one motif, the light of an arched window (echoing the library window in the ICA site's hero) on a light-oak desk and plaster wall: hero 2560 × 1440 (laptop), portrait 1600 × 2000 (phone flat lay with typed index cards), and two 1600 × 1200 gallery images (three pages; close-up with shallow depth of field). Captions say they are mockups built from screenshots. Communication Space uses a different light (sun through venetian blinds on a paper wall) so the two web projects don't look alike.

**Still lifes for projects without photos** (same pipeline, `scenes/*-hero.html`, `*-portrait.html`): straight-down flat lays or one-point interiors, lit from one side, with the shared grade (vignette and grain). Three kinds, and `coverCaption` always says which: a **chart of official figures**, set in Newsreader and Instrument Sans on a printed sheet, with the source line on the sheet (MIKE, JAMES); **real material in an illustrated setting** (DigiCamp's title slide on a projection screen); **illustrations** of generic objects (podcast kit, storyboard sketches, blank answer sheets, layout sketches). Never invent people, events, logos, real posts or data. Props are shared in `stills.css` (birch desk, paper, clipboard, pencils) and `common.css`/`common.js` (browser chrome, phone). The periwinkle accent appears only as a short rule under chart titles.

**Research and Journal images** (same pipeline):
- Research uses one family: the paper's real first two pages, printed (rendered from its published PDF), on a dark green leather blotter, plus one object that belongs to that paper. Props live in `research.css`. Work in progress with no paper gets an illustration in the same setting.
- Journal uses lighter warm linen (`journal.css`) and either an illustration of the article's idea or a mockup from a real screenshot.
- Both stay black and white on the site. Research shows its cover at 16:9 under the title and as a 16:10 archive thumbnail. Journal keeps 21:9 on the article page, and 4:3 or 16:10 on cards.

## Motion
- One entrance per page: `.rise` with `--i` stagger (90ms). Home adds the orbit line draw (2.4s) and arch unveil.
- Hover: underline growth, image scale 1.03–1.04 over 1.2s, arrow nudge 3–4px.
- Cross-document view transitions (`@view-transition`) for a soft page change.
- `prefers-reduced-motion: reduce` disables all animation and smooth scrolling.

## Responsive
Breakpoints: 36rem (phones), 48rem, 56rem (menu), 60rem (most two-column layouts collapse), 64rem (Explore sidebar). Grids collapse to one column; the hero portrait moves above the name; work previews are hidden on touch layouts.

## Accessibility
Skip link, landmarks, one `h1` per page, visible 2px focus ring (`--accent-ink`, or `--accent` on dark), labelled form controls, live region for search results, filter state via `aria-pressed`, contrast ≥ 4.5:1 for text, no information conveyed by colour alone (status has text).

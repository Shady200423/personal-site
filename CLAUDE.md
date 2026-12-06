# CLAUDE.md — Nicola Paonessa, personal website & Communication Space

Permanent instructions for working on this repo. Status and history live in `PROJECT_STATUS.md`; visual rules in `DESIGN_SYSTEM.md`. Read those before larger changes; don't duplicate them here.

## Objective
Personal site of Nicola Paonessa (communication student, USI Lugano): professional profile + visual portfolio + academic archive + editorial journal ("Communication Space"). English only. Ambitious but never exaggerated: content must be traceable to the CV or materials Nicola supplied.

## Stack
- Astro 7 (static output), TypeScript strict, plain modern CSS (no Tailwind, no UI framework).
- Content: Astro content collections (`src/content.config.ts`, `glob` loader) + validated JSON in `src/data/*.json` (`src/lib/data.ts`).
- CMS: Pages CMS, configured in `.pages.yml` (Git-based: every save is a commit on `main`).
- Hosting: Vercel (`vercel.json`: build, redirects from the old `/en/` and `/it/` URLs, headers). Repo: `Shady200423/personal-site`.
- Fonts self-hosted via `@fontsource-variable` (Newsreader, Instrument Sans). Analytics: `@vercel/analytics`. Comments: Giscus, loaded only on click.

## Architecture
- `src/pages/` — routes: `/`, `/about/`, `/work/[slug]/`, `/research/[slug]/`, `/journal/[slug]/`, `/journal/category/[slug]/`, `/journal/tag/[tag]/`, `/explore/`, `/cv/`, `/contact/`, `/rss.xml`, `404`.
- `src/content/{projects,research,journal,categories,pages}` — Markdown/YAML entries (CMS-managed).
- `src/data/{site,home,cv,research}.json` — single-file settings (CMS-managed).
- `src/lib/` — `content.ts` (queries, formatting), `data.ts` (JSON schemas), `taxonomy.ts` (fixed vocabularies), `images.ts` (resolves CMS image paths), `search-index.ts` (Explore index).
- `src/components/` — `Cover` (optimised image or generated `Plate` artwork), `Plate`, `ArticleCard`, `ProjectTile`, `PageIntro`, `Header`, `Footer`, `Comments`, `Icon`, `ArrowLink`, `JournalNav`.
- `src/scripts/explore.ts` — client search (no deps), state in URL params.
- `scripts/` — `cv-pdf.mjs` (CV PDF), `og-image.mjs`, `check-links.mjs`, `mockups/` (cover images for projects, research and journal: `render.mjs` captures live sites through the Chrome DevTools Protocol, rasterises paper pages with `pdftoppm`, and renders `scenes/*.html` — device mockups, data charts, printed papers, still lifes — to `src/assets/media`).
- Images: covers in `src/assets/media` (front matter `/src/assets/media/x.jpg`, optimised by Astro); inline images/PDFs in `public/uploads` (`/uploads/...`, served as is).

## Conventions
- When a schema changes, update **three places**: `src/content.config.ts` or `src/lib/data.ts`, `.pages.yml`, and the docs.
- References from Pages CMS may arrive as a path or filename: schemas normalise them to slugs (`slugRef`). Dates may be strings: use `z.coerce.date()`.
- Scoped Astro styles do not reach child components: style a child's root via `:global(.class)` from the parent.
- Keep JS minimal: small inline `<script>` modules per page; no frameworks without a concrete need.
- Copy: plain, first-person, sentence case, no invented facts/metrics; distinguish completed/ongoing/planned.
- `vercel.json` redirects: with `trailingSlash: true` Vercel matches sources *with* the trailing slash (`/en/about/`), so write sources that way and use `:path(.*)` for catch-alls.
- Never publish phone numbers, home address, birth date, or third-party contact details (the MIKE certificate lives in git-ignored `private/` for this reason). Redact third parties' personal data (e.g. interviewees) by rebuilding a document from clean text, never by drawing boxes over a PDF.
- The CV PDF (`public/uploads/nicola-paonessa-cv.pdf`) is generated from `src/data/cv.json`: after changing the CV, run `npm run cv:pdf` and commit it.
- Mockups of a web project show only real screenshots of the live site. To refresh them after that site changes: `npm run mockups` (needs Chrome on macOS and network; `--cached` reuses screenshots, scene names render only those), check the images, commit the changed `src/assets/media/*.jpg`. A new image needs its own scene and an entry in `render.mjs`.
- Covers that are not photos (projects, research, journal) say so in `coverCaption`: mockup, illustration, or chart with its source. Charts quote official figures exactly; never draw invented data, people, events, logos or posts. A real photo always beats a generated scene.

## Design principles (details in DESIGN_SYSTEM.md)
Editorial + academic minimalism: warm paper, black serif display (Newsreader), sans UI (Instrument Sans), periwinkle accent used sparingly, B&W photography, hairline rules, asymmetric 12-col grid. One orchestrated motion moment per page; respect `prefers-reduced-motion`.

## Testing (run before every commit)
```
npm run build          # must pass; content schemas validate here
npm run check          # astro check: 0 errors, 0 warnings
npm run check:links    # internal links/assets in dist/ (add --external to probe outside links)
```
Plus a visual pass in the browser at desktop and mobile widths, and axe (served from node_modules in dev) on changed pages.

## Git workflow
Work on `main` unless a change is risky; small meaningful commits; never force-push; never commit `.env*`, `.vercel/`, `private/`. Vercel deploys `main` automatically once the project is connected to this repo.

## Skills & token efficiency
- Use `frontend-design` / `design-taste-frontend` for new visual work, `seo` / `seo-audit` for metadata, `web-design-reviewer` for visual QA.
- Read `PROJECT_STATUS.md` first; grep instead of reading whole files; don't re-read files just edited; keep command output short (`| tail`, `| grep`); delegate broad searches to an Explore subagent and ask for concise reports.

# Project status

_Last updated: 6 December 2026_

## Current state
Complete redesign and rebuild delivered on `main` of `Shady200423/personal-site`. English-only Astro 7 site with Home, About, Work (+9 case studies), Research (+4 entries), Journal (+2 articles, categories, tags), Explore (global search), CV, Contact, 404, RSS, sitemap. Pages CMS configured in `.pages.yml`.

## Completed (Dec 2026 redesign)
- Audit: old site was Astro 4 + Tailwind with a bilingual `[lang]` structure, ~600 lines of hard-coded copy in `src/data/content.ts`, an unused custom sitemap, a 9 MB PNG served as `headshot.jpg`.
- Pre-redesign work-in-progress preserved in commit "Snapshot of in-progress content before redesign".
- Migrated to Astro 7, content layer collections, zod validation, plain CSS design system; removed Tailwind, PostCSS, i18n routes, 11 legacy components.
- Content rewritten in English from the CV (Nov 2026). Where older site copy conflicted with the CV (Project Omnia: team size 20 vs 15, "€100,000" vs €30–45k, 2021–23 vs 2022–24), the CV was followed.
- Explore: build-time index of projects, research, articles and pages; client search with field weights, prefix + one-typo matching, AI/"artificial intelligence"/GenAI/LLM aliases, type/category/tag/year filters, sorting, URL state, highlighting, suggestions, empty state.
- SEO: unique titles/descriptions, canonical, Open Graph + Twitter, JSON-LD (Person, CreativeWork, ScholarlyArticle, BlogPosting), `@astrojs/sitemap`, robots.txt, RSS, 301 redirects from every old `/en/` and `/it/` URL (`vercel.json`).
- Accessibility: axe-core 4 run on 14 pages at 1280px and 5 pages at 390px → 0 violations after fixes (wordmark label, heading order).

## 6 Dec 2026 — follow-up
- Research: removed the "language" field everywhere (site is English only: schema, CMS, research page, entries, journal mention).
- Research: added two course papers from Nicola's .docx files — "Misinformation and disinformation in the age of surveillance capitalism" and "Artificial intelligence, media and democracy: a case study of Pol.is in Taiwan". Pages carry the abstract and a summary of each section, no full text or PDF yet (see Outstanding). **Date set to 6 Dec 2026 (the day the files were shared) and context to "Course paper, USI": Nicola should set the real submission date and course name.**
- About: new two-print composition of the existing portrait (no new photo exists; none was generated).
- Explore: the "No results" block showed under every result list (`display: grid` overrode `hidden`); added a global `[hidden] { display: none !important }`. This also caused a 0.31 layout shift on desktop; the status line now reserves its height.
- Lighthouse 12 on production (PageSpeed API quota was exhausted): Home, About, a research page and Explore score 100 for accessibility, best practices and SEO; performance 96–100 except Home on mobile (81–100 between runs, from the intro animation) and Explore on desktop (84, the layout shift fixed above). LCP 1.8–2.6 s on mobile, 0.4 s on desktop.
- OG image: name now in Newsreader and tagline in Instrument Sans, drawn as vector paths from static font instances in `scripts/fonts/` (fontkitten).

## Architectural decisions
- **Repo**: stay on `personal-site` (the repo this folder tracks). `Shady200423/communication-space` is an older, unrelated Supabase project — not touched.
- **Static output**, no adapter: Vercel serves `dist/`.
- **Two media libraries**: covers in `src/assets/media` (optimised by Astro via `src/lib/images.ts`), inline images/PDFs in `public/uploads`.
- **Generated plates** (`Plate.astro`) instead of stock photos: no real photographs exist for most items, and invented imagery would misrepresent the work.
- **Giscus** kept, but loads only after "Load comments" (privacy, performance).
- **References** from the CMS normalised to slugs whatever form Pages CMS writes them in.
- **Private documents**: the MIKE work certificate contains a third party's phone/email and was removed from `public/` (now in git-ignored `private/`).

## Testing results (5 Dec 2026)
| Check | Result |
|---|---|
| `astro check` | 0 errors, 0 warnings, 0 hints |
| `astro build` | 29 pages |
| Internal links (`check:links`) | 0 broken |
| External links | all OK except LinkedIn (HTTP 999, bot blocking — opens normally in a browser) |
| axe-core | 0 violations (desktop + mobile) |
| CMS simulation | Entries written in Pages CMS format (quoted string dates, empty optionals, references as `name.yml` / full paths, uploaded cover) built and appeared in lists, category pages, RSS, Explore; drafts hidden; uploaded cover optimised to AVIF/WebP |
| Responsive | Checked at 1280, 1024, 375px; mobile menu, Esc to close, focus return; no horizontal overflow |
| JS shipped | Explore 5.6 KB, shared 2.5 KB; CSS 28 KB |

## Deployment
See the latest entry below; update it after each deploy.
- 6 Dec 2026: Nicola connected the Vercel project to the repo. Production deployment `dpl_GumjNvVGoDwPKikfHNHn3RRer3CU` (commit `af9eebb`) built from GitHub and is live. Verified on production: all 14 page types 200, RSS/sitemap/robots/OG/favicon/PDF 200, custom 404, security and immutable cache headers, fonts and AVIF images load, Explore with URL filters works, no console errors, `/papers/mike-certificate.pdf` no longer served. Found and fixed: legacy `/en/` and `/it/` redirects returned 404 (sources lacked the trailing slash); hero orbit line crossed the face and intro text. Fix deployed as `dpl_HdsU7gNbYCvwU3GrLTPbVmnYf2Kv` (commit `7c3efbf`); all 17 legacy URLs tested now 308 to their new pages in one hop.
- **Auto-deploy not working yet**: pushing `7c3efbf` triggered no build within 5 minutes; both production deploys above were started through the Vercel API from the GitHub source. Check Vercel → Settings → Git that `Shady200423/personal-site` / `main` is connected, and that the Vercel GitHub app has access to this repo (GitHub → Settings → Applications → Vercel → Repository access).
- 5 Dec 2026: pushed `0eff241` to `main`. **Not deployed**: no Vercel deployment was triggered (GitHub shows no deployments or checks for this repo, and `/explore/` on communication-space.vercel.app still returns 404 three minutes after the push). The current production site is the old version, previously deployed from the CLI. Local production build verified.

## Outstanding / next
- **Pages CMS**: needs a one-time sign-in by Nicola at app.pagescms.org (GitHub OAuth) to install the app on the repo; then test an edit end-to-end in the UI.
- **Content to review** (written from the CV; Nicola should check tone and details): About story, project case studies, "Why Communication Space" note, research interest notes.
- **Not included** (not in the CV): "Swiss Fan Worlds and Social Exclusion", "ITA Network", "The Cost of Making It", Vibe Coding project, older coursework titles. Add via CMS if wanted.
- **Public CV PDF**: none yet — the existing CV contains phone, address and birth date. Upload a redacted PDF to `cvPdf` in Site settings to show a download button.
- **Papers' full text**: both .docx papers end with an AI-use declaration that mentions a specific learning disability. Publish the full text or a PDF only if Nicola decides to; the summary pages work without it.
- **Photography**: only the portrait and the Project Omnia artwork are real images. Add project photos through the CMS covers/gallery.
- Vercel Analytics requires Web Analytics to be enabled in the Vercel dashboard.

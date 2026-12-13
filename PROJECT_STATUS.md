# Project status

_Last updated: 13 December 2026_

## Current state
Complete redesign and rebuild delivered on `main` of `Shady200423/personal-site`. English-only Astro 7 site with Home, About, Work (+10 case studies), Research (+5 entries), Journal (+2 articles, categories, tags), Explore (global search), CV, Contact, 404, RSS, sitemap. Pages CMS configured in `.pages.yml`.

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
- Research: added two course papers from Nicola's .docx files — "Misinformation and disinformation in the age of surveillance capitalism" and "Artificial intelligence, media and democracy: a case study of Pol.is in Taiwan". Pages carry the original abstract and full text with references, plus a typeset PDF (Newsreader, A4, printed with headless Chrome). At Nicola's request the "Declaration on the Use of AI Assistance" is left out of both the web text and the PDFs. Both written for Media and Global Challenges (Bachelor in Communication), dated 8 June 2026 (confirmed by Nicola); the PDFs carry the course and date under the byline.
- About: new two-print composition of the existing portrait (no new photo exists; none was generated).
- Explore: the "No results" block showed under every result list (`display: grid` overrode `hidden`); added a global `[hidden] { display: none !important }`. This also caused a 0.31 layout shift on desktop; the status line now reserves its height.
- Lighthouse 12 on production (PageSpeed API quota was exhausted): Home, About, a research page and Explore score 100 for accessibility, best practices and SEO; performance 96–100 except Home on mobile (81–100 between runs, from the intro animation) and Explore on desktop (84, the layout shift fixed above). LCP 1.8–2.6 s on mobile, 0.4 s on desktop.
- Research: added "Black holes in sound and image" (Feb 2026, date confirmed by Nicola), Nicola's analysis of a podcast and a documentary, part 1 of the documentary and podcast project. English summary on the page, plus the full Italian text as a PDF rebuilt from clean text (not black boxes over the original, which can leave text recoverable): interviewees' names replaced with "A" and "B", their ages, residence and job removed, AI declaration omitted, a bilingual note explains this. The documentary and podcast themselves cannot be published (contractual reasons); the project page says so and links the essay.
- Work: added "Nutella Peanut — a launch campaign for the Italian market" (course Pubblicità, group of five, Sep–Dec 2026, completed), written from the group's slide deck. Classmates' names, the deck and the brand imagery are not published; the page states it is a student exercise not commissioned by Ferrero.
- CV: public PDF at `/uploads/nicola-paonessa-cv.pdf` (2 pages A4), generated from `src/data/cv.json` + `site.json` by `npm run cv:pdf` (headless Chrome). Contains only the public email, site URL and LinkedIn. **Not rebuilt automatically**: after editing the CV in Pages CMS, run `npm run cv:pdf` locally and commit, or the PDF falls behind the web page.
- Now: kept as the existing "Now" list on About/Home (Pages CMS → About → Now) rather than a separate page, to keep the site small.
- Tooling: installed poppler (Homebrew) to read and render PDFs.
- Address: the site moved from communication-space.vercel.app to **nicola-paonessa.vercel.app** (name in the URL, consistent with the brand). Old host 308-redirects every path to the new one (host rule at the top of `vercel.json` redirects). `site.json` `url`, `astro.config` `site`, `robots.txt`, link checker and CV PDF updated.
- ICA project images: hero 2560 × 1440 (laptop on an oak desk), 4:5 portrait for the homepage preview (phone flat lay with typed media-history index cards), and two gallery images (three inner pages; screen close-up), all under 200 KB. Every screen is a real screenshot of icahistory.org taken by `npm run mockups`; the scenes are HTML/CSS rendered in headless Chrome (no AI-generated or stock imagery, nothing paid). New optional project field `coverPortrait` (schema, Pages CMS, homepage preview). Project pages now use their cover, cropped to 1200 × 630, as the link preview and JSON-LD image.
- Found while capturing: on icahistory.org at 393px (iPhone 15/16) the page is 414px wide — the letter-spaced "International Communication Association" label and the hero subtitle run off the right edge. Not fixed here (different repo).
- Renamed "UEMS" to **EU Made Simple** (confirmed by Nicola): project page now `/work/eu-made-simple/` (old URL 308-redirects), CV and CV PDF updated, link to @eu_made_simple added.
- Images for Research and Journal (Dec 2026), black and white like the rest of the site, with a caption under each:
  - **Research**: new optional fields `cover`, `coverAlt`, `coverCaption` (schema, Pages CMS). The image shows under the title (16:9), as the archive thumbnail, and as the link preview. Four papers show their real first two pages, printed on a dark green desk blotter, each with one object: coffee (Pol.is), highlighter and phone (surveillance capitalism), fountain pen (Wiener), headphones (podcast and documentary). The pages are rendered from the PDFs in `public/uploads/papers/` by `npm run mockups` (needs poppler's `pdftoppm`). The thesis, which has no paper yet, gets an illustration of a newspaper and an AI chat; the masthead is blurred past reading and nothing in it is real.
  - **Journal**: new optional field `coverCaption`; articles now use their cover as the link preview. "Entropy and disinformation" shows an illustration: a pencil signal turning into noise on graph paper. "Why Communication Space" shows a mockup: the Journal page on a phone, taken from a real screenshot.
- DOIs (11 Dec 2026): Nicola deposited the two English course papers on Zenodo as working papers (CC BY 4.0, "not peer-reviewed" in the description): Pol.is 10.5281/zenodo.25096936, surveillance capitalism 10.5281/zenodo.25096938. New optional research field `doi` (schema, Pages CMS): shown as a link in the details table, appended to "How to cite", and added to the page's structured data. The Italian essays stay on the site only.
- ICA Communication History Division website: completed (Nicola confirmed, 13 Dec 2026). Project status `completed`, end December 2026; CV period 05/2026 – 12/2026 and CV PDF regenerated; removed from the About/Home "Now" list; About text says "built" instead of "began building"; the homepage intro now frames ICA, DigiCamp and the school data collection as what 2026 meant (all three are finished).
- Thesis page (11 Dec 2026): rewritten from Nicola's thesis draft in Google Docs ("Nicola_Paonessa_File_Tesi", in Italian, unfinished), with Nicola's go-ahead. Now shows the working title in English, why the question matters, the four research questions, the planned between-groups design (AI chatbot vs traditional sources; pre-test, exposure, post-test; variables), the theory chapters, where the work stands and the references cited so far. Deliberately left out until the thesis settles: the draft hypotheses, the Reuters/fög percentages (not checked against the reports), and any result. Update the page when the experiment runs.
- Covers for every project (Dec 2026), made with `npm run mockups` (HTML/CSS scenes in headless Chrome; nothing AI-generated, stock or paid), each under 210 KB. Three kinds, and each cover's caption says which:
  - **Mockups from real material**: Communication Space (hero: homepage, Work page and mobile Journal under blind-striped light; gallery: three phones) from screenshots of this site; DigiCamp (hero and 4:5) projects the module's real title slide, exported from Nicola's slides (`scripts/mockups/assets/`), in an empty illustrated lecture room.
  - **Charts of official data**, redrawn and sourced on the sheet: MIKE (hero and 4:5) — children who own a mobile phone by age, 20/34/60/79 % at 6–7/8–9/10–11/12–13, MIKE report 2021, Fig. 17, N = 1047; the caption says these are not data from Nicola's own fieldwork. JAMES — AI apps used at least several times a week, to look things up 22 % (2024) → 66 % (2026), for entertainment 5 % → 21 %, JAMES 2026, n = 1088.
  - **Illustrations**: podcast kit (hero and 4:5; generic gear, not the equipment WeTube lent the group), Nutella Peanut storyboard sketches redrawn from the concept (plain jar, no brand marks), ALICE blank answer sheets, EU Made Simple post-layout sketches in the page's navy and yellow (no real posts, words or logos).
  - Not made: a composite photo of Nicola teaching DigiCamp in a USI room. It would show an event that was not photographed; a real photo can replace the mockup later.
  - New optional project field `coverCaption` (schema, Pages CMS, shown under the hero). All new covers use `coverColour: true`; homepage and Work previews stay black and white. Journal articles kept their generated plates at first; they got images in the next step (above).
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
- 6 Dec 2026 (later): **auto-deploy now works** — pushing `d57f296` started production build `dpl_WVQ4UAdb3z9YieXrQgT4KVLgotpF` from GitHub on its own; verified live.
- Earlier — auto-deploy not working: pushing `7c3efbf` triggered no build within 5 minutes; both production deploys above were started through the Vercel API from the GitHub source. Check Vercel → Settings → Git that `Shady200423/personal-site` / `main` is connected, and that the Vercel GitHub app has access to this repo (GitHub → Settings → Applications → Vercel → Repository access).
- 5 Dec 2026: pushed `0eff241` to `main`. **Not deployed**: no Vercel deployment was triggered (GitHub shows no deployments or checks for this repo, and `/explore/` on communication-space.vercel.app still returns 404 three minutes after the push). The current production site is the old version, previously deployed from the CLI. Local production build verified.

## Outstanding / next
- **Pages CMS**: needs a one-time sign-in by Nicola at app.pagescms.org (GitHub OAuth) to install the app on the repo; then test an edit end-to-end in the UI.
- **Content to review** (written from the CV; Nicola should check tone and details): About story, project case studies, "Why Communication Space" note, research interest notes.
- **Not included** (not in the CV): "Swiss Fan Worlds and Social Exclusion", "ITA Network", "The Cost of Making It", Vibe Coding project, older coursework titles. Add via CMS if wanted.
- **Domain**: nicolapaonessa.com is available (Vercel price 6 Dec 2026: $11.90/year; nicolapaonessa.ch $17.99/year). Not bought — Nicola's decision. After purchase: add it in Vercel → Domains, redirect nicola-paonessa.vercel.app to it, update `url` in `site.json`, `astro.config` `site`, `robots.txt`, `scripts/check-links.mjs`, the host rule in `vercel.json`, and run `npm run cv:pdf`.
- **Photography**: the only real photos are the portrait and the Project Omnia artwork. Every other project cover is a mockup, a chart or an illustration, and its caption says which. Real photos are better when they exist, such as DigiCamp in class or the podcast kit lent by WeTube. Add them as covers or gallery images in the CMS, and turn off or rewrite `coverCaption`.
- Vercel Analytics requires Web Analytics to be enabled in the Vercel dashboard.

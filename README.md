# Nicola Paonessa — personal website & Communication Space

Personal site, portfolio, research archive and journal of Nicola Paonessa. Built with Astro, edited with Pages CMS, deployed on Vercel.

## Develop
```bash
npm install
npm run dev          # http://localhost:4321
npm test             # astro check + build + internal link check
```
Node ≥ 22.23 (Astro 7).

## Edit content
Use [Pages CMS](https://app.pagescms.org): sign in with GitHub, open `Shady200423/personal-site`, branch `main`. Collections: Journal articles, Research, Work / Projects, Journal categories, and single pages (About, Homepage, Research interests, CV, Site settings). Every save commits to GitHub and Vercel redeploys.

Files can also be edited directly: Markdown in `src/content/`, JSON in `src/data/`. Cover images go in `src/assets/media/`, inline images and PDFs in `public/uploads/`.

## Docs
- `CLAUDE.md` — project rules and architecture
- `DESIGN_SYSTEM.md` — visual identity
- `PROJECT_STATUS.md` — progress, decisions, open issues

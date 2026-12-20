# QA in Progress — Astro website prototype

A free-to-read, static quality engineering publication for qainprogress.com. Built with Astro 5, TypeScript, Tailwind CSS 4, Markdown content collections, and Playwright. No API key, backend, database, email service, analytics script, or paid hosting is required.

## Start on your Mac with Codex

1. Extract the ZIP and open the `qainprogress` folder in VS Code or Codex. On a Mac, install Node.js 22 LTS (22.12 or later) if needed.
2. Run these commands from the folder:

```sh
npm ci
npm run dev
```

Open http://localhost:4321. To stop the server press Ctrl+C.

```sh
npm run check
npm run build
npm run preview
```

The built static website lives in `dist/`. Run browser checks after building (stop the development server first):

```sh
npx playwright install chromium
npm test
```

## Project structure

- `src/content/articles/`: Markdown articles; the filename becomes the article URL.
- `src/content.config.ts`: validates article metadata at build time.
- `src/lib/site.ts`: categories, route helper, metadata and article queries.
- `src/layouts/Base.astro`: header, footer, theme persistence and common SEO.
- `src/components/ArticleCard.astro`: reusable cards with category-specific visual treatments.
- `src/styles/global.css`: Tailwind and custom design tokens, responsive and theme styles.
- `src/pages/`: page routes, articles, categories, JSON comparison and RSS.
- `src/lib/diff.ts`: pure TypeScript JSON structural comparison.
- `tests/`: browser smoke tests.
- `.github/workflows/ci.yml`: validation on main and pull requests.
- `.github/workflows/deploy.yml`: manual deployment only.

## Publish a Markdown article

Create `src/content/articles/my-new-article.md`:

```markdown
---
title: "My new article"
description: "A short, useful description."
category: Automate
date: 2026-12-20
tags: [Playwright, Automation]
featured: false
draft: true
author: "Your reviewed author name"
---

Start writing here.

## First section

Add your content.
```

Allowed categories: Automate, Engineer, Intelligence, Lead, Labs. Keep dates in YYYY-MM-DD format. Set draft to false once reviewed; production builds omit drafts entirely (including RSS and sitemap). Article pages automatically include reading time, table of contents for level-two and level-three headings, code highlighting, code-copy buttons and related articles. These initial sample articles are written for demonstration and require your editorial review before publishing.

## GitHub Pages — only after your approval

**Nothing is deployed by this package.** The deployment workflow is intentionally triggered only by workflow_dispatch, never on push. CI only runs checks.

1. Create a public GitHub repository (free GitHub Pages hosting for public repos), then initialize and push the project. Only do this when you're ready for the source to become publicly visible; drafts are still visible in the public repository. Never commit confidential material.

```sh
git init -b main
git add .
git commit -m "Initial QA in Progress prototype"
git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
git push -u origin main
```

2. In repository Settings > Pages, choose GitHub Actions as the source. Before deployment, confirm the custom-domain plan below with your DNS provider. Verify the custom domain through GitHub account settings first to reduce domain-takeover risk.
3. The default Astro configuration targets https://www.qainprogress.com at the root. For a temporary GitHub project URL such as https://YOUR-USERNAME.github.io/YOUR-REPOSITORY/, set SITE_URL=https://YOUR-USERNAME.github.io and SITE_BASE=/YOUR-REPOSITORY/ on the build step. For that preview build, adjust the smoke-test base and paths accordingly; the supplied deployment workflow assumes the root custom domain. For a GitHub user site at the root of github.io, use SITE_BASE=/ and SITE_URL=https://YOUR-USERNAME.github.io.
4. When ready, set qainprogress.com as the custom domain in Pages settings and configure DNS with values from the current official GitHub docs. Do not replace existing DNS records blindly (particularly email records or an existing website). Wait for verification, enable HTTPS, and test the final domain.
5. In Actions > Deploy to GitHub Pages (manual), choose Run workflow on main. The workflow runs type checks, build, browser tests, and deploys the static artifact only if checks pass.
6. Inspect the final sitemap, robots.txt, RSS, canonical URLs, mobile layout, and theme persistence. Re-run the manual workflow for future deployments, or explicitly opt into continuous deployment later.

Official references:
- https://docs.astro.build/en/guides/deploy/github/
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site
- https://docs.astro.build/en/guides/content-collections/

## Continue development in Codex

Open this folder as your project and ask Codex to read AGENTS.md. Recommended next steps:
- Review author attribution, article accuracy, branding and any public contact/social links.
- Add more reviewed Markdown articles.
- Add automated accessibility tests and visual regression baselines.
- Add privacy policy and optional consent-aware analytics only if needed.
- Add additional browser-based Labs utilities (regex playground, test data generator, selector playground).
- Add editorial social preview images when ready.

Prototype choices: a neutral charcoal and syntax-editor-inspired editorial design with an AI-highlighted wordmark, category illustrations made with lightweight HTML/CSS, client-side keyword filtering of the small collection, and a JSON comparator as the first lab. No placeholders link to nonexistent social accounts.

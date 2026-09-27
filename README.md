# voix.md

The website of voix, a documentation studio in Chișinău, Moldova:
docs-as-code migrations and AI-ready documentation for software teams. Built with
[Docusaurus](https://docusaurus.io/) 3 and served from GitHub Pages at
<https://voix.md>.

## Commands

```bash
npm ci            # install exact dependencies
npm start         # local dev server with live reload
npm run build     # docusaurus build + scripts/postbuild.mjs
npm run verify    # SEO and integrity checks on build/ (exit 1 on failure)
npm run serve     # serve build/ locally
```

`npm run build && npm run serve` previews the real pages exactly as GitHub
Pages serves them: slashless URLs such as `/about` resolve to `about.html`.

Node 20 or newer. CI uses Node 22.

## Structure

| Path | What it holds |
| --- | --- |
| `src/site.mjs` | Single source of truth: origin, email, positioning, prices, service catalog. |
| `src/pages/` | Hand-written pages (home, services, pricing, legal...). |
| `src/pages/services/` | One page per service, slugs from `SERVICES` in `src/site.mjs`. |
| `blog/` | Guides (`/blog`), authors in `blog/authors.yml`, tags in `blog/tags.yml`. |
| `docs/`, `sidebars.js` | The handbook (`/docs`). |
| `src/theme/` | Small theme overrides: handbook TechArticle and blog BlogPosting schema credited to the voix Organization, blog index heading, and a 404 page that redirects old trailing-slash URLs and retired routes. |
| `scripts/routes.mjs` | Route map: sitemap allowlist and priorities, retired routes. |
| `scripts/postbuild.mjs` | Writes redirect stubs for retired routes only, and `build/llms.txt`. |
| `scripts/verify.mjs` | Post-build checks: forbidden strings, sitemap, titles, descriptions, canonicals, JSON-LD, redirects. |
| `scripts/og-template.html` | Source of `static/img/og-default.png`; the render command is in the file. |
| `static/` | Copied as-is: `CNAME`, `robots.txt`, fonts, images, manifest. |

Import the shared facts instead of hard-coding them:

```js
import {SITE_URL, EMAIL, SERVICES} from '@site/src/site.mjs'; // React pages
import {SITE_URL} from './src/site.mjs';                      // docusaurus.config.js
import {SITE_URL} from '../src/site.mjs';                     // scripts/*.mjs
```

## URLs and redirects

The site is slashless (`trailingSlash: false`). Old URLs ended in `/`:

- A live page's old `/x/` URL has no file of its own, so GitHub Pages serves
  `404.html`. Its inline script (`src/theme/NotFound`) immediately replaces the
  URL with `/x`, keeping the query string and hash.
- Retired routes (`REMOVED_ROUTES` in `scripts/routes.mjs`) get static
  meta-refresh stubs at both `/x.html` and `/x/index.html`, pointing at their
  replacement. The 404 script knows the same map as a fallback.

To retire a page, delete its source and add its path to `REMOVED_ROUTES`.

## Switching the domain

1. `SITE_URL` in `src/site.mjs`.
2. `static/CNAME` (bare host, no scheme).
3. Absolute URLs in `blog/authors.yml`.
4. The `Sitemap:` line in `static/robots.txt`.

Then `npm run build && npm run verify`.

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`: `npm ci`, `npm run build`,
`npm run verify`, then publishes `build/` with the official GitHub Pages
actions. A failing check blocks the deploy. It can also be started by hand from
the Actions tab.

One-time repository settings after the first deploy:

- Settings > Pages > Source: **GitHub Actions**.
- Settings > Pages > Custom domain: `voix.md`, then tick **Enforce HTTPS** once
  the certificate is issued.
- DNS: apex `A`/`AAAA` records to GitHub Pages, and `www` as a `CNAME` to
  `<owner>.github.io` (the account that owns the repository) so `www.voix.md`
  redirects to the apex.
- Search Console: add the `voix.md` domain property and submit
  `https://voix.md/sitemap.xml`.

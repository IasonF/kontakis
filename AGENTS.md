# AGENTS.md — Kontakis Auto Service website

Static marketing site for **Kontakis Auto Service**, a car repair shop (συνεργείο αυτοκινήτων) in Moschato, Greece.
Live: https://www.kontakis-service.com (apex `kontakis-service.com` 301-redirects to `www`).

## Stack

- **Eleventy (11ty) 3.x** static site generator; Nunjucks layouts, Markdown pages. Config: `eleventy.config.js` (CommonJS).
- **Bootstrap 5** CSS only (grid, navbar, utilities), installed from npm and copied to `_site/assets/vendor/` at build time. No Bootstrap JS, no jQuery.
- Fonts: **Fira Sans** (body) and **Fira Sans Extra Condensed** (headings), self-hosted from `@fontsource/*` npm packages. Only Greek and Latin subsets are copied. Do not add Google Fonts or other font CDNs.
- Custom styles: `assets/css/style.css` (design tokens in `:root`). Custom JS: `assets/js/script.js` (vanilla; mobile menu toggle and header border on scroll).
- Contact form posts directly to **Web3Forms** (`https://api.web3forms.com/submit`). The `access_key` in `contact.njk` is Web3Forms' public form key, intended to be in client HTML. `botcheck` is the Web3Forms honeypot.
- Node 22+ (`.nvmrc`). No tests, linter, or CI in the repo.

## Commands

```bash
npm ci            # install
npm run dev       # local server with live reload, http://localhost:8080
npm run build     # output to _site/
```

Validate every change with `npm run build` (must finish without errors). For visual changes, check the affected pages at desktop (1440px) and mobile (390px) widths, including the mobile menu and the fixed mobile call bar.

## Deployment

- Deployed by **Cloudflare** from `main` of `IasonF/kontakis` (Git integration; settings live in the Cloudflare dashboard). DNS and email routing (`info@`) are on Cloudflare. Pushing to `main` publishes the site.
- Build command `npm run build`, output directory `_site`.
- `src/_redirects` is copied to `_site/_redirects` (Cloudflare redirect rules). Keep a redirect when removing or renaming a URL.
- `src/_headers` is copied to `_site/_headers`: security headers (HSTS, CSP, frame/permissions policies), `noindex` on `kontakis.pages.dev`, and long cache for fonts/images/vendor CSS. Any new external origin (scripts, iframes, form targets, images) must be added to the CSP or it will be blocked. Images are cached for 30 days, so give replaced photos a new filename.
- `_site/404.html` makes Cloudflare return real 404s instead of serving the homepage for unknown paths.
- Cloudflare rewrites `mailto:` links with Email Address Obfuscation, so live HTML differs slightly from `_site/`.

## Layout

```
eleventy.config.js        Passthrough copies (assets, vendor CSS, fonts, _redirects, _headers), "portfolios" collection sorted by `order`, global `year`
src/
  _data/site.json         Business facts: name, URL, address, geo, phones, email, Maps link/embed. Single source of truth.
  _data/nav.json          Main navigation links
  _data/achieve.json      Homepage hero lead + three points
  _data/expertise.json    "Εξειδίκευση" list on the about page
  _data/workTogether.json Call-to-action band above the footer
  _includes/base.njk      <head> (title, description, canonical, Open Graph, AutoRepair JSON-LD on home), header, CTA, footer + map, mobile call bar
  _includes/layouts/      homepage, about, portfolio (services list), projectSingle (service page), contact
  index.md about.md contact.md portfolio.md   Pages (copy and SEO fields in front matter)
  portfolio/N-slug.md     One file per service; portfolio.json sets layout + "portfolios" tag
  404.njk sitemap.njk robots.njk _redirects _headers
assets/                   Copied as-is (css, js, images)
_site/                    Build output (gitignored)
```

## Content conventions

- All user-facing copy is **Greek** with correct accents (e.g. `όχημά σας`). Keep the tone formal (πληθυντικός ευγενείας). Do not translate to English unless asked.
- Every page needs `title` and `description` front matter; `base.njk` builds `<title>`, meta description, canonical, and Open Graph tags from them. The homepage uses `metaTitle` instead.
- "Portfolio" in code means **Services** (Υπηρεσίες) on the site. URLs stay `/portfolio/...`.
- Add a service: create `src/portfolio/<N>-<slug>.md` with front matter `title`, `description`, `img` (600×452), `featureImg1`, `order: <N>`, and a `tasks:` list. The homepage shows the first three tasks; service pages show all.
- Change address, phones, or email only in `src/_data/site.json`; it feeds the header, footer, contact page, mobile bar, and JSON-LD. Confirmed address: Αγ. Σαράντα 4, 183 46 Μοσχάτο.
- Images: web-optimized JPG/WebP with `width`/`height` attributes and `loading="lazy"` below the fold. Decorative thumbnails next to a heading use `alt=""`; meaningful photos need Greek `alt`.

## Design

- Palette: red `#e12722` and graphite `#231f20` from the logo, steel `#5d6468` for secondary text, concrete `#eceeef` for panels. Tokens live in `:root` in `style.css`.
- One bold element: the red block offset behind the hero photo. Keep everything else quiet; avoid adding shadows, rounded cards, or scroll animations.
- Primary action everywhere is calling the shop (`tel:` links). Keep visible focus outlines and the `prefers-reduced-motion` rule.

## Known gaps

- Services 3, 5 and 6 share `brake-suspension.jpg`, and all services use `spyros.jpg` as feature image, until new photos are available.
- Opening hours are not published (not in schema.org data either); add them to `site.json` and the JSON-LD once known.

## Agent skills

Project skills in `.agents/skills/` (installed with `npx skills add`, pinned in `skills-lock.json`; restore with `npx skills experimental_install`):

- `frontend-design`: visual/UI redesign work.
- `web-design-guidelines`: UI/UX review; fetches its rule list from GitHub at runtime.
- `accessibility`: WCAG audit and fixes.
- `seo-audit`: technical and local SEO (titles, structured data, sitemap).
- `cloudflare`: Cloudflare Pages/DNS/deploy questions.

## Agent rules

- Keep the site dependency-light: no frameworks, bundlers, client-side libraries, or new CDNs without approval.
- Do not change Web3Forms field names or the form action without testing a real submission.
- Upgrade Bootstrap and fonts through `npm`, not by committing vendor files.
- Do not commit `_site/`, `node_modules/`, or `.idea/`.
- The owner commits and pushes; leave changes uncommitted unless asked.

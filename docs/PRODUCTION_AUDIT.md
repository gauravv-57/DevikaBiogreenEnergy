# Production Audit Report — Devika Biogreen Energy

**Date:** 2026-12-21  
**Auditor:** Senior DevOps / Cloud / Astro / Security / Technical SEO Review  
**Source of Truth:** Local repository at `c:\Users\91950\Desktop\DBE`  
**Framework Stack:** Astro 4.16.19 · TypeScript 5.9.3 (lockfile; `^5.7.3` in `package.json`) · Tailwind CSS 3.4.19 · Static Site Generation (SSG)  
**Target Hosting:** Cloudflare Pages (Static SSG, Git-connected)

> **Scope note:** No private credentials or secrets were printed in this report. External account dashboards (Cloudflare, GitHub, Web3Forms, domain registrar, Google Search Console, Bing Webmaster Tools) were not accessible during this audit and are flagged accordingly.

---

## Executive Summary

The repository has a solid, lightweight, zero-backend Astro SSG architecture with 20 static routes, centralized company data (`src/data/site.ts`), self-hosted `@fontsource` fonts, minimal client-side JavaScript (~3 KB total across 4 hoisted bundles), and Web3Forms integration.

However, **multiple Critical and High issues** prevented it from being production-ready prior to remediation: no Git repository initialized, missing HTTP security headers, disabled XML sitemap, missing `public/og-image.jpg`, two broken PDF download links, broken CI tooling (`check`, `lint`, `format`), unconfigured `.env`, inconsistent WhatsApp numbers, unwanted binary/raw files in the project root, and 22 vulnerabilities reported by an earlier `npm audit` metadata snapshot (full advisory details blocked offline).

---

## Findings Classification

### Critical

| ID | Area | Finding | Impact |
|---|---|---|---|
| **C-1** | Source Control / CI/CD | **No Git repository initialized** (`.git` missing in workspace root). | Blocks GitHub hosting, GitHub Actions CI, branch protection, PR previews, Cloudflare Pages Git integration, and rollback history. |
| **C-2** | Contact Form / Config | **Missing `.env` / `PUBLIC_WEB3FORMS_KEY`.** `EnquiryForm.astro` embeds `value=""` for `access_key` and still POSTs to Web3Forms, failing silently with a generic error. | Lead generation form does not work without the key configured in Cloudflare Pages environment variables (and `.env` locally). |
| **C-3** | Dependency Security | **`npm audit` metadata snapshot reported 22 vulnerabilities** (3 critical, 5 high, 14 moderate) across 579 locked packages. | Subsequent retry failed with `ENOTFOUND registry.npmjs.org` (offline environment). Exact advisory IDs and non-breaking patch paths must be inspected once online before launch. |
| **C-4** | Security Headers | **No `public/_headers` or Cloudflare response headers configured.** Missing `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`, `Cross-Origin-Opener-Policy`, frame protection, and `Cache-Control` rules. | Production responses would ship without baseline HTTP security hardening or immutable asset caching. |

### High

| ID | Area | Finding | Impact |
|---|---|---|---|
| **H-1** | Technical SEO | **`@astrojs/sitemap` is commented out** in `astro.config.mjs` while `public/robots.txt` already declares `Sitemap: https://devikabiogreenenergy.in/sitemap-index.xml`. | Search engines receive a 404 when fetching the sitemap. **Verified root cause:** `@astrojs/sitemap@3.0.4` passes `fileURLToPath(dir)` (an absolute path) to `sitemap@7.1.3`'s `simpleSitemapAndIndex()`, which explicitly throws `destinationDir must be a relative path (absolute paths are not allowed)` on **both Windows and Linux**. Resolved via cross-platform `src/config/sitemap-integration.mjs` using Astro's native `astro:build:done` hook. |
| **H-2** | Broken Links | **2 broken internal PDF links** in production build: `/downloads/pellets-spec-sheet.pdf` and `/downloads/briquettes-spec-sheet.pdf` (`public/downloads/` is empty). | Dead links damage UX, SEO crawl quality, and user trust on core product pages. |
| **H-3** | Social / SEO | **Missing `public/og-image.jpg`.** Every page's `og:image` and `twitter:image` resolves to a 404 (`https://devikabiogreenenergy.in/og-image.jpg`). | Broken link previews on WhatsApp, LinkedIn, X/Twitter, and other social platforms. |
| **H-4** | Technical SEO | **Homepage `<title>` double-appended:** `Devika Biogreen Energy \| Engineered Biomass Fuel & Thermal Efficiency Solutions \| Devika Biogreen Energy` (108 chars). | Poor SERP appearance and duplicated brand suffix. |
| **H-5** | Business Data Consistency | **Conflicting WhatsApp numbers:** `SITE.whatsapp` is `919860280110` (used in `WhatsAppButton.astro`, `contact.astro`, `additives.astro`), while `CTABand.astro` and 9 pages hardcode `https://wa.me/919022563849`. | Leads may go to different contacts unexpectedly; hardcoding bypasses `src/data/site.ts`. |
| **H-6** | CI/CD Tooling | **Existing npm scripts fail:** `npm run check` prompts to install missing `@astrojs/check`; `npm run lint` fails (no ESLint config file); `npx prettier --check` fails on all 33 `.astro` files (no Prettier config registering `prettier-plugin-astro`). | Automated CI validation cannot pass without proper config files and scripts. |
| **H-7** | Repo Hygiene / Secrets | **Unwanted root files not ignored by `.gitignore`:** `cloudflared.exe` (52.43 MB executable) and `product_image/` (duplicate 570 KB raw WhatsApp images). `.gitignore` also misses `.env.local` and `.env.*.local`. | Risk of committing large binaries, duplicate raw media, or local environment secrets to GitHub. |
| **H-8** | Config Security | **Development tunnel setting left in `astro.config.mjs`:** `vite.server.allowedHosts: true` and wildcard `image.remotePatterns: [{ protocol: 'https' }]`. | Unnecessary permissive configuration carried into the main Astro config. |

### Medium

| ID | Area | Finding | Impact |
|---|---|---|---|
| **M-1** | Accessibility | No "Skip to main content" link; desktop dropdowns open only on `:hover` (not keyboard focus, `aria-expanded` never updates); mobile menu button `aria-label` does not toggle and lacks Escape/outside-click close; active links lack `aria-current="page"`. | Poor keyboard and screen-reader navigation. |
| **M-2** | Accessibility / HTML | Lightbox in `src/pages/products/additives.astro` renders `<img src="">` (invalid empty `src`), lacks focus return to trigger button on close, and lacks basic modal focus trapping. | HTML validation issue and keyboard trap/disorientation when closing preview modal. |
| **M-3** | Performance | `src/styles/global.css` imports full multi-script `@fontsource` weights, emitting **66 font files** (Cyrillic, Greek, Vietnamese, Latin-ext) in `dist/_astro/` even though the site uses only Latin/English text. | Unnecessary build bloat and extra font-face CSS declarations. |
| **M-4** | Performance | `src/pages/products/additives.astro` passes raw `p.image.src` (~200 KB JPEGs each) into lightbox data attributes, causing Astro to emit both WebP variants and 570 KB of unoptimized JPEGs in `dist/_astro/`. First product image lacks `loading="eager" fetchpriority="high"`. | Extra asset payload and suboptimal LCP handling on the additives page. |
| **M-5** | Contact Form UX / Security | `EnquiryForm.astro` does not check for missing `access_key` before POSTing, loses the button SVG icon after submission, lacks an explicit duplicate-submit guard flag and request timeout, hardcodes `devikabiogreenenergy@gmail.com` instead of `SITE.email`, and ignores `?product=...` query params linked from product pages. | Degraded error handling, broken pre-selection UX, and potential hung requests. |
| **M-6** | Contrast / Accessibility | Multiple muted labels use `text-cream/40`, `text-cream/30`, and `text-dark/40`, falling below WCAG AA 4.5:1 contrast for small text. | Reduced readability for small captions, disclaimers, copyright text, and table footnotes. |
| **M-7** | Progressive Enhancement | `.reveal` elements default to `opacity: 0` in CSS; if JavaScript is disabled or fails, major page sections remain invisible. | Content visibility risk for no-JS crawlers/users and slow connections. |
| **M-8** | Technical SEO / Schema | Missing `WebSite` schema, `BreadcrumbList` + visible breadcrumbs, `Product` schema on product pages, `Service` schema on service pages, and `BlogPosting` upgrades on blog posts. Missing preview-branch `noindex` guard and `404.astro` `noindex` directive. Several `<title>` tags > 65 chars and meta descriptions > 165 chars. | Suboptimal rich-result eligibility and risk of indexing preview deployments. |
| **M-9** | Domain Portability | Production domain `https://devikabiogreenenergy.in` is hardcoded separately in `astro.config.mjs`, `src/data/site.ts`, and `public/robots.txt`. | Changing the domain after purchase requires manual multi-file edits, risking mismatches. |

### Low

| ID | Area | Finding | Impact |
|---|---|---|---|
| **L-1** | Data Verification | `src/data/site.ts` contains `boe: '9860280110'` marked `// TODO: Confirm BOE certificate number` — identical to the phone number `+91 98602 80110`. | Unverified credential displayed publicly on `/about` until confirmed. |
| **L-2** | Data / Placeholders | `src/data/site.ts` has `linkedin: '#'` and `indiamart: '#'` placeholders; `pellets.astro` has `TODO` for packaging confirmation. | Placeholder metadata needs business verification. |
| **L-3** | Documentation | `README.md` contains stale references (Google Maps embed, establishment year `2004` vs `2025` in `site.ts`, bash `grep` commands). | Confusing onboarding documentation. |
| **L-4** | Legal Pages | `privacy-policy.astro` references Plausible analytics (not currently loaded) and both legal pages show `Last updated: September 2025`. | Minor accuracy alignment recommended. |
| **L-5** | Code Quality | Stray UTF-8 BOM (`U+FEFF`) detected in source file(s); unused empty folders `src/components/ui/` and `src/content/{blog,products,services}/`. | Minor cleanliness issue. |
| **L-6** | Workflow Coverage | `.github/workflows/lighthouse.yml` and `.lighthouserc.json` cover only 4 routes (`/`, `/products`, `/contact`, `/about`) and do not audit `/products/pellets`, `/products/briquettes`, `/products/additives`, `/services`, or `/blog`. | Key commercial pages lack automated Lighthouse tracking. |

### Informational

| ID | Area | Note |
|---|---|---|
| **I-1** | Architecture Compliance | Confirmed: **zero database, zero VPS, zero SSR, zero custom backend, zero React/Vue/heavy JS frameworks.** Pure Astro SSG outputting 20 static HTML pages. |
| **I-2** | Secrets Scan | No private API keys, passwords, database credentials, or `.env` files exist in the repository. `PUBLIC_WEB3FORMS_KEY` is intentionally a client-visible Web3Forms access key (domain-restricted via Web3Forms dashboard). |
| **I-3** | Mixed Content | Zero insecure `http://` external resource URLs found in `src/` or `public/`. (Only SVG XML namespace `http://www.w3.org/2000/svg` in `Hero.astro` / `favicon.svg`, which is standard.) |
| **I-4** | Node Version | Local runtime is Node `v20.17.0` with npm `11.1.0`. GitHub Actions and Cloudflare Pages should pin Node `20` (LTS) consistently (e.g., via `.nvmrc` and `NODE_VERSION=20`). |
| **I-5** | Product Specifications | Existing GCV values (`3800 kcal/kg` pellets, `4000 kcal/kg` briquettes), additive dosing (`500 g / MT`), and `≤12%` moisture targets are preserved verbatim with clear "indicative / verify with batch lab report" disclaimers. None were altered or fabricated. |

---

## Prioritized Remediation Plan

1. **Centralize domain & build config:** Single `src/config/domain.mjs` imported by `astro.config.mjs`, `src/data/site.ts`, and dynamic `src/pages/robots.txt.ts`.
2. **Enable `@astrojs/sitemap`** and generate preview-safe `robots.txt` + `noindex` guards.
3. **Security hardening:** Add `public/_headers`, `public/_redirects`, `.github/dependabot.yml`, hardened `.gitignore`, hardened `EnquiryForm.astro`, remove `allowedHosts: true` and wildcard `image.remotePatterns`.
4. **Technical SEO & Structured Data:** Fix homepage title bug, trim overly long titles/descriptions, add `public/og-image.jpg` (branded 1200×630 card via `sharp`), add `Breadcrumbs` + `BreadcrumbList`, `WebSite`, `Product`, `Service`, and upgraded `BlogPosting` JSON-LD, replace broken PDF download links with working enquiry actions, and unify WhatsApp links to `SITE.whatsapp`.
5. **Performance & Accessibility:** Switch `@fontsource` imports to Latin-only subsets, optimize lightbox to WebP and fix empty `<img src="">`, add skip link, keyboard-accessible dropdowns & mobile menu, focus restoration/trap on lightbox, `<noscript>` fallback for `.reveal`, and boost low-contrast muted text utilities.
6. **CI/CD & Verification:** Add `.eslintrc.cjs`, `.prettierrc.json`, `.prettierignore`, `.nvmrc`, `scripts/verify-dist.mjs`, `.github/workflows/ci.yml`, update `.github/workflows/lighthouse.yml` and `.lighthouserc.json` for all 9 key routes.
7. **Documentation:** Create `docs/SECURITY.md`, `docs/SEO_STRATEGY.md`, `docs/DEPLOYMENT.md`, `docs/PRODUCTION_LAUNCH_CHECKLIST.md`, and refresh `README.md`.
8. **Full Local Validation:** Build, verify sitemap, verify all routes/links/JSON-LD/metadata, run TypeScript check, ESLint, Prettier check, and confirm exact remaining manual steps.

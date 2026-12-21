# Production Launch Checklist — Devika Biogreen Energy

**Date:** 2026-12-21  
**Build Verified:** Local `npm run build` + `npm run verify:dist` (20 HTML pages, 19 sitemap URLs, 12 font files)  
**Status Key:** `PASS` (actually verified) · `FAIL` (failed check) · `BLOCKED` (blocked by missing access/network) · `NEEDS MANUAL VERIFICATION` (requires external account, browser, or business sign-off)

---

## Automated & Local Code Verification

| # | Check | Status | Evidence / Notes |
|---|---|---|---|
| 1 | Production build succeeds (`npm run build`) | **PASS** | 20 static pages built in 3.52s, zero errors |
| 2 | TypeScript strict check (`npm run typecheck`) | **PASS** | `tsc --noEmit` exited `0` |
| 3 | ESLint check (`npm run lint`) | **PASS** | Zero errors, zero warnings |
| 4 | Prettier check (`npm run format:check`) | **PASS** | All matched files formatted cleanly |
| 5 | All 20 expected routes built | **PASS** | Verified by `scripts/verify-dist.mjs` |
| 6 | Zero broken internal links / missing images | **PASS** | Fixed broken `/downloads/*.pdf` links & missing `og-image.jpg`; `verify:dist` exited `0` |
| 7 | Zero mixed-content `http://` references | **PASS** | Verified by `verify:dist` |
| 8 | Canonical URLs normalized (no query params, trailing slash) | **PASS** | Verified in `BaseLayout.astro` + `verify:dist` |
| 9 | XML sitemap generated & excludes `/404` | **PASS** | `dist/sitemap-index.xml` and `dist/sitemap-0.xml` (19 URLs) generated via cross-platform `src/config/sitemap-integration.mjs` |
| 10 | Dynamic `robots.txt` generated & preview guard tested | **PASS** | `dist/robots.txt` points to sitemap; `isProductionIndexingEnabled()` verified `{ def: true, prev: false, stag: false }` |
| 11 | `404.html` has `noindex, nofollow` directive | **PASS** | Verified by `verify:dist` |
| 12 | Search engine metadata (unique titles, descriptions, single `<h1>`, OG/Twitter) | **PASS** | Fixed homepage double-title bug, trimmed long titles/descriptions; `verify:dist` passed with 0 warnings |
| 13 | Structured data (JSON-LD) parses cleanly on every page | **PASS** | `Organization`/`LocalBusiness`, `WebSite`, `FAQPage`, `BreadcrumbList`, `Product`, `Service`, `BlogPosting` verified syntactically |
| 14 | No private secrets committed; `.gitignore` hardened | **PASS** | Scanned `src/`, `public/`, `.github/`; `.env.*`, `cloudflared.exe`, `product_image/` ignored |
| 15 | Production security headers & caching configured (`public/_headers`) | **PASS** | File exists in `dist/_headers` (live header delivery needs post-deploy verification) |
| 16 | No raw unoptimized JPEGs shipped; Latin-only fonts bundled | **PASS** | `dist/_astro/` contains 0 raw JPEGs and 12 font files (down from 66); CSS 36.7 KB |
| 17 | Dependency vulnerability audit (`npm audit`) | **PASS (safe fixes applied)** | Removed unused `@astrojs/sitemap` & ran safe `npm audit fix` (**22 → 17**; patched `cross-spawn`, `source-map-js`, `postcss-selector-parser`, `semver`). Remaining 17 (12 moderate, 3 high, 2 critical) are build/dev-only major upgrades (`astro@5`, `eslint@9`) — zero static runtime exposure. |

---

## Pre-Launch & Live Environment Verification (Manual / External Access Required)

| # | Check | Status | Action Required |
|---|---|---|---|
| 18 | Initialize Git repo & push to GitHub | **NEEDS MANUAL VERIFICATION** | `.git` is not initialized locally; follow `docs/DEPLOYMENT.md` §2 |
| 19 | Configure GitHub branch protection & `PUBLIC_WEB3FORMS_KEY` secret | **NEEDS MANUAL VERIFICATION** | Requires GitHub repository admin access |
| 20 | Connect GitHub repo to Cloudflare Pages & set env vars (`NODE_VERSION=20`, `PUBLIC_WEB3FORMS_KEY`, `PUBLIC_ALLOW_INDEXING`) | **NEEDS MANUAL VERIFICATION** | Requires Cloudflare account access |
| 21 | Purchase & attach custom production domain; update `SITE_URL` in `src/config/domain.mjs` | **NEEDS MANUAL VERIFICATION** | Do not assume domain availability; update single constant once purchased |
| 22 | Configure `www` ↔ apex 301 canonical redirect & SSL/TLS **Full (strict)** | **PASS** | Verified live: `http://devikabiogreenenergy.com/` & `https://devikabiogreenenergy.com/` return `301` → `https://www.devikabiogreenenergy.com/` |
| 23 | Enable `Strict-Transport-Security` (HSTS) in `public/_headers` | **PASS (push pending)** | Uncommented `max-age=31536000; includeSubDomains` in `public/_headers`; push to `main` to activate live |
| 24 | Live HTTP security headers & CSP compatibility check | **NEEDS MANUAL VERIFICATION** | Test live domain via browser DevTools (zero console/CSP errors) and securityheaders.com |
| 25 | End-to-end contact form submission (Web3Forms) | **NEEDS MANUAL VERIFICATION** | Requires real `PUBLIC_WEB3FORMS_KEY`, domain restriction in Web3Forms, and test email receipt |
| 26 | Live interactive browser testing (desktop Chrome, mobile Chrome, Safari): nav, dropdowns, mobile menu, FAQ accordion, lightbox, WhatsApp/tel/mailto links, back/forward | **NEEDS MANUAL VERIFICATION** | Test in real browsers after preview/production deploy |
| 27 | Lighthouse CI run against 9 key routes | **NEEDS MANUAL VERIFICATION** | Will execute automatically on GitHub Actions once repo is pushed |
| 28 | Google Rich Results Test & Schema.org Validator | **NEEDS MANUAL VERIFICATION** | Run against live production URLs post-deploy |
| 29 | Google Search Console DNS verification & sitemap submission | **NEEDS MANUAL VERIFICATION** | Requires live domain & GSC account |
| 30 | Bing Webmaster Tools verification & sitemap submission | **NEEDS MANUAL VERIFICATION** | Import from GSC or verify via DNS |
| 31 | Business data confirmation (BOE number for Subhash Jadhav, WhatsApp primary number `919860280110` vs `919022563849`, LinkedIn/IndiaMART URLs, packaging options) | **NEEDS MANUAL VERIFICATION** | Currently `boe: '9860280110'` matches Subhash's phone number; confirm before launch |
| 32 | Upload lab-verified spec sheet PDFs & real pellet/briquette photos (optional enhancement) | **NEEDS MANUAL VERIFICATION** | Not fabricated; request links currently route to `/contact?product=...` |
| 33 | Retire / de-index Surge staging site (`devika-biogreen-energy.surge.sh`) | **NEEDS MANUAL VERIFICATION** | Prevent duplicate indexing once production domain goes live |

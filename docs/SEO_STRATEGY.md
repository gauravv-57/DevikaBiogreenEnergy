# SEO Strategy & Implementation — Devika Biogreen Energy

**Last Updated:** 2026-12-21  
**Primary Location:** Jalgaon, Maharashtra, India  
**Service Footprint:** Maharashtra, Gujarat, Madhya Pradesh

> Note: Technical SEO, structured data, and local readiness improve discoverability and crawlability. They do **not** guarantee specific Google or Bing ranking positions.

---

## 1. Technical SEO Implemented in Code

| Capability | Implementation | File(s) |
|---|---|---|
| Single-source domain URL | `SITE_URL` exported from one file for config, canonicals, OG, JSON-LD, sitemap, and `robots.txt` | `src/config/domain.mjs` |
| XML Sitemap | Cross-platform `astro:build:done` integration (`src/config/sitemap-integration.mjs`) generating `sitemap-index.xml` and `sitemap-0.xml`, excluding `/404`, with priorities (`1.0` home, `0.9` products/services, `0.85` contact, `0.7` other) — replaces crashing `@astrojs/sitemap@3.0.4` + `sitemap@7.1.3` combo | `astro.config.mjs`, `src/config/sitemap-integration.mjs` |
| Dynamic `robots.txt` | Serves `Allow: /` + `Sitemap:` on production; `Disallow: /` on preview/staging builds | `src/pages/robots.txt.ts` |
| Preview/404 `noindex` guard | Auto-injects `<meta name="robots" content="noindex, nofollow" />` on non-`main` Cloudflare branches and `404.astro` | `src/layouts/BaseLayout.astro`, `src/pages/404.astro` |
| Normalized Canonical URLs | Strips query parameters (e.g. `?product=pellets`) and enforces consistent trailing slashes | `src/layouts/BaseLayout.astro` |
| Open Graph & Twitter Cards | `og:type`, `og:locale` (`en_IN`), `og:image` (1200×630), `og:image:alt`, `twitter:card` (`summary_large_image`) | `src/layouts/BaseLayout.astro`, `public/og-image.jpg` |
| Unique Titles & Descriptions | Fixed homepage double-brand suffix bug; trimmed overly long titles/descriptions | All pages + verified by `scripts/verify-dist.mjs` |
| Visible Breadcrumbs | Accessible `<nav aria-label="Breadcrumb">` on inner pages matching JSON-LD | `src/components/ui/Breadcrumbs.astro` |
| Semantic HTML & Hierarchy | Single `<h1>` per page, semantic `<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<table>` | Verified by `scripts/verify-dist.mjs` |
| Image Optimization & Alt Text | Responsive WebP via `astro:assets`, eager/high-priority first image on `/products/additives`, lazy-loaded below-the-fold | `src/pages/products/additives.astro` |

---

## 2. Structured Data (JSON-LD)

All structured data matches **visible page content** and uses **verified business data only** (no fabricated ratings, reviews, pricing, street addresses, or certifications):

- **Global (`BaseLayout.astro`):** `Organization` + `LocalBusiness` (name, URL, logo, image, email, phone, GSTIN, city/state/country, `areaServed`, `contactPoint`, `openingHoursSpecification`, verified `sameAs` only).
- **Homepage (`index.astro`):** `WebSite` linked to `@id: #organization`.
- **Homepage FAQ (`FAQAccordion.astro`):** `FAQPage` matching visible accordion Q&A.
- **Inner Pages (`Breadcrumbs.astro`):** `BreadcrumbList`.
- **Product Pages (`/products/pellets`, `/products/briquettes`, `/products/additives`):** `Product` schema with brand, manufacturer/seller, category, and indicative technical properties (`additionalProperty`).
- **Service Pages (`/services/om-contracts`, `/services/spares`, `/services/energy-audit`, `/services/carbon-credits`):** `Service` schema with provider, `areaServed`, and `serviceType`.
- **Blog Articles (`/blog/*`):** `BlogPosting` with `headline`, `description`, `author`, `publisher.logo`, `image`, `datePublished`, `dateModified`, and `mainEntityOfPage`.

**Post-launch validation:** Run every key template through [Google Rich Results Test](https://search.google.com/test/rich-results) and [Schema.org Validator](https://validator.schema.org/) once live on the custom domain.

---

## 3. Keyword & Search-Intent Mapping

| URL | Primary Intent | Target Keyword Themes |
|---|---|---|
| `/` | Commercial / Brand | Devika Biogreen Energy, biomass fuel supplier Jalgaon, industrial biomass fuel Maharashtra |
| `/products/` | Commercial Hub | industrial biomass fuel products, biomass fuel supplier |
| `/products/pellets/` | Commercial / Transactional | biomass pellets supplier Maharashtra, 6mm 8mm biomass pellets, stoker boiler pellets |
| `/products/briquettes/` | Commercial / Transactional | biomass briquettes manufacturer supplier, 90mm biomass briquettes, chain grate boiler fuel |
| `/products/additives/` | Commercial / Transactional | industrial fuel additives, biomass boiler slagging additive, ThermoViq BiomassAdd CoalAdd BrickAdd |
| `/services/om-contracts/` | Commercial | boiler O&M services Maharashtra, thermic fluid heater maintenance |
| `/services/spares/` | Commercial | genuine boiler spares OEM, grate bars refractory valves supply |
| `/services/energy-audit/` | Commercial | industrial boiler energy audit, BEE certified energy auditor Jalgaon |
| `/services/carbon-credits/` | Informational / Commercial | biomass switching carbon credits India, Verra Gold Standard ICCM |
| `/industries/` | Commercial | biomass fuel for textile chemical pharma dairy paper brick kiln |
| `/blog/*` | Informational | chain grate clinker prevention, pellets vs briquettes, carbon credits biomass |

*Note: Perform localized search-volume validation in Google Keyword Planner / Search Console post-launch to refine content priorities.*

---

## 4. Product Page Enhancement Opportunities (Post-Launch)

Current product pages include clear descriptions, indicative specification tables with disclaimers, suitable boiler/grate types, industrial applications, internal links, and enquiry CTAs. To strengthen conversion and SEO further **using real business assets only**:

1. Upload **lab-verified specification PDFs** to `public/downloads/` and add download buttons back onto `/products/pellets/` and `/products/briquettes/`.
2. Add **real photographs** of biomass pellets, briquettes, stockyard/dispatch, and lab testing (compressed to WebP via `astro:assets`).
3. Confirm and publish verified **packaging options** and **MOQ** for pellets and briquettes.
4. Add **product-specific FAQs** based on actual customer sales calls.
5. Publish real anonymized **case studies** (before/after combustion measurements) only when verified customer permission is granted.

---

## 5. Local SEO Readiness (Jalgaon, Maharashtra)

- **NAP Consistency:** Keep Business Name (`Devika Biogreen Energy`), City/State (`Jalgaon, Maharashtra, India`), primary phone, GSTIN, and website URL identical across:
  - Website footer & contact page
  - Google Business Profile (do **not** expose a private residential address — use a service-area profile covering Jalgaon, Maharashtra, Gujarat, and Madhya Pradesh if operating without a public storefront)
  - Bing Places for Business
  - IndiaMART / TradeIndia / Justdial (once official profile URLs are created, add them to `SITE.socialLinks` in `src/data/site.ts`)
- **Reviews:** Request genuine reviews from verified industrial customers on Google Business Profile after completed deliveries or audits.
- **Photos:** Upload real facility, team, and product photos (including ThermoViq packaging and biomass fuel batches).

---

## 6. Google Search Console & Bing Webmaster Tools Setup

1. Purchase and connect the final custom domain on Cloudflare Pages.
2. Confirm `SITE_URL` in `src/config/domain.mjs` matches the exact canonical domain (e.g. `https://devikabiogreenenergy.com`), rebuild, and deploy.
3. **Google Search Console:**
   - Add a **Domain property** (e.g. `devikabiogreenenergy.com`).
   - Add the Google DNS `TXT` verification record in Cloudflare DNS.
   - Submit `https://<canonical-domain>/sitemap-index.xml`.
   - Use **URL Inspection** on `/`, `/products/pellets/`, `/products/briquettes/`, `/products/additives/`, `/services/`, and `/contact/`.
4. **Bing Webmaster Tools:**
   - Import directly from verified Google Search Console (recommended fastest method) or verify via DNS `CNAME`/`TXT`.
   - Confirm `sitemap-index.xml` is accepted and monitor crawl errors.

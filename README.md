# Devika Biogreen Energy — Website

Production-grade static website for **Devika Biogreen Energy**, built with Astro 4, Tailwind CSS 3, and TypeScript. Designed for zero-maintenance hosting on **Cloudflare Pages** with **GitHub Actions CI**.

---

## Stack & Architecture

| Layer | Tool |
|---|---|
| Framework | Astro 4 (Static Site Generation — zero SSR, zero server, zero DB) |
| Styling | Tailwind CSS 3 |
| Language | TypeScript (strict) |
| Fonts | Inter + Playfair Display (self-hosted Latin subsets via `@fontsource`) |
| Forms | Web3Forms (managed static form service) |
| SEO | `@astrojs/sitemap`, dynamic `robots.txt`, JSON-LD (`Organization`, `LocalBusiness`, `WebSite`, `Product`, `Service`, `FAQPage`, `BreadcrumbList`, `BlogPosting`), Open Graph |
| Security | Cloudflare Pages `public/_headers` (CSP, nosniff, frame protection, caching), Dependabot |
| CI | GitHub Actions (`ci.yml`, `lighthouse.yml`), `scripts/verify-dist.mjs` |
| Hosting | Cloudflare Pages (native Git integration) |

---

## Local Setup

```powershell
# 1. Install dependencies (Node 20 LTS — see .nvmrc)
npm ci

# 2. Create local env file
Copy-Item .env.example .env
# Edit .env and add your PUBLIC_WEB3FORMS_KEY

# 3. Start development server
npm run dev
# Opens at http://localhost:4321
```

---

## Changing the Production Domain (One Place)

Edit [`src/config/domain.mjs`](./src/config/domain.mjs) and update `SITE_URL`.  
That single constant updates `astro.config.mjs`, canonical URLs, `sitemap-index.xml`, `robots.txt`, Open Graph URLs, Twitter Cards, and all JSON-LD structured data.

---

## Development & Verification Commands

```powershell
npm run dev           # Start dev server
npm run typecheck     # Run TypeScript check (tsc --noEmit)
npm run lint          # Lint TS, Astro, MJS, CJS files
npm run format        # Format code with Prettier
npm run format:check  # Check formatting without modifying files
npm run build         # Build production static site -> dist/
npm run verify:dist   # Verify routes, sitemap, links, SEO, JSON-LD, headers
npm run preview       # Preview dist/ locally
```

---

## Editing Content

- **Company facts (addresses, phones, WhatsApp, GSTIN):** [`src/data/site.ts`](./src/data/site.ts)
- **Navigation:** [`src/data/navigation.ts`](./src/data/navigation.ts)
- **FAQs:** [`src/data/faqs.ts`](./src/data/faqs.ts)
- **Product pages:** `src/pages/products/` (`pellets.astro`, `briquettes.astro`, `additives.astro`)
- **Service pages:** `src/pages/services/` (`om-contracts.astro`, `spares.astro`, `energy-audit.astro`, `carbon-credits.astro`)
- **Blog articles:** `src/pages/blog/`

---

## Documentation

- [`docs/PRODUCTION_AUDIT.md`](./docs/PRODUCTION_AUDIT.md) — Complete codebase audit & severity matrix
- [`docs/SECURITY.md`](./docs/SECURITY.md) — Security architecture, CSP, headers, form & dependency security
- [`docs/SEO_STRATEGY.md`](./docs/SEO_STRATEGY.md) — Technical SEO, schema, keyword map, local SEO & GSC/Bing setup
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — GitHub, Cloudflare Pages, DNS, canonical redirects, CI/CD & rollback
- [`docs/PRODUCTION_LAUNCH_CHECKLIST.md`](./docs/PRODUCTION_LAUNCH_CHECKLIST.md) — Verified PASS/FAIL/BLOCKED/MANUAL launch checklist

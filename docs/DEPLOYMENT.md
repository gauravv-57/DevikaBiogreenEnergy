# Deployment, CI/CD & Rollback Guide — Devika Biogreen Energy

**Hosting:** Cloudflare Pages (Static SSG, Git-connected)  
**Source Control:** GitHub  
**CI Validation:** GitHub Actions (`.github/workflows/ci.yml` + `.github/workflows/lighthouse.yml`)  
**Node.js LTS:** `20` (pinned in `.nvmrc`)

---

## 1. Architecture Overview

- **Zero self-managed servers, zero VPS, zero database, zero SSR/Functions.**
- **Single deployment mechanism:** Cloudflare Pages builds and deploys automatically via its native GitHub integration. GitHub Actions performs validation only (no duplicate deploy job).
- **Branches:**
  - `main` → Production (live custom domain, indexed by search engines)
  - `feature/*` → Feature development (PR preview URL, `noindex` enforced automatically)
  - `fix/*` → Bug fixes (PR preview URL, `noindex` enforced automatically)

---

## 2. One-Time GitHub Repository Setup

Because the local workspace did not have `.git` initialized during the audit, initialize and push it safely:

```powershell
# Verify .gitignore excludes .env, cloudflared.exe, product_image/, node_modules/, dist/
git init -b main
git status
git add .
git commit -m "chore: production-ready Astro SSG setup, security headers, SEO and CI/CD"
git remote add origin https://github.com/<YOUR_ORG_OR_USER>/<YOUR_REPO>.git
git push -u origin main
```

> Double-check `git status` before committing to ensure `.env`, `cloudflared.exe`, and `product_image/` are **not** staged.

### Branch Protection (GitHub → Settings → Branches → Add rule for `main`)
1. Require a pull request before merging.
2. Require status checks to pass before merging:
   - `Typecheck, Lint, Format, Audit & Build` (from `ci.yml`)
   - `Lighthouse Audit (9 key routes)` (from `lighthouse.yml`, optional initially until baseline verified)
3. Require branches to be up to date before merging.
4. Block force pushes and deletions on `main`.

### GitHub Actions Secret (GitHub → Settings → Secrets and variables → Actions)
- Add `PUBLIC_WEB3FORMS_KEY` with your Web3Forms access key (used during CI builds).

---

## 3. One-Time Cloudflare Pages Setup

1. Sign in to **Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git**.
2. Authorize GitHub and select your repository.
3. Configure build settings:

| Setting | Value |
|---|---|
| **Production branch** | `main` |
| **Framework preset** | Astro (or None) |
| **Build command** | `npm run build` |
| **Build output directory** | `dist` |
| **Root directory** | `/` |

4. Add **Environment Variables** (Settings → Environment variables):

| Variable | Production (`main`) | Preview (PR / branches) |
|---|---|---|
| `NODE_VERSION` | `20` | `20` |
| `PUBLIC_WEB3FORMS_KEY` | `<your real key>` | `<your real key or empty>` |
| `PUBLIC_ALLOW_INDEXING` | `true` | `false` |

5. Note: `src/config/domain.mjs` automatically disables indexing whenever `CF_PAGES_BRANCH !== 'main'` as an extra safeguard.
6. Click **Save and Deploy**.

---

## 4. Production Domain, DNS & Canonical Redirect

**Target canonical domain:** `https://www.devikabiogreenenergy.com` (already set in `src/config/domain.mjs`).  
Verify availability before purchase — **do not assume availability**.

After purchasing `devikabiogreenenergy.com` (at Cloudflare Registrar, GoDaddy, or Namecheap):

1. Add `devikabiogreenenergy.com` as a **Zone** in Cloudflare and update nameservers at your registrar (if bought at GoDaddy/Namecheap).
2. Confirm `src/config/domain.mjs` has:
   ```js
   export const SITE_URL = 'https://www.devikabiogreenenergy.com';
   ```
   This automatically updates `astro.config.mjs`, canonical URLs, `sitemap-index.xml`, `robots.txt`, Open Graph URLs, Twitter Cards, and all JSON-LD `@id`/URL fields.
3. In **Cloudflare Pages → Custom domains**, attach **`www.devikabiogreenenergy.com`** (primary) and **`devikabiogreenenergy.com`** (for redirect).
4. Configure **Canonical Redirect** (Dashboard → **Rules → Redirect Rules**):
   - Redirect `https://devikabiogreenenergy.com/*` → `https://www.devikabiogreenenergy.com/${1}` with **301 Permanent Redirect** (preserve query string if desired).
5. In **SSL/TLS → Overview**, set encryption mode to **Full (strict)**.
6. In **SSL/TLS → Edge Certificates**, enable **Always Use HTTPS** and **Automatic HTTPS Rewrites**.
7. Test HTTPS, apex → `www` redirect, `/robots.txt`, `/sitemap-index.xml`, and contact form.
8. **Only after verifying step 7**, uncomment `Strict-Transport-Security: max-age=31536000; includeSubDomains` in `public/_headers`, merge via PR, and verify with [securityheaders.com](https://securityheaders.com/).

---

## 5. Standard Change Workflow

1. Create branch: `git checkout -b feature/my-change` (or `fix/...`).
2. Make changes and run local checks:
   ```powershell
   npm run typecheck
   npm run lint
   npm run format:check
   npm run build
   npm run verify:dist
   ```
3. Push branch and open a Pull Request to `main`.
4. Confirm GitHub Actions CI passes AND review the **Cloudflare Pages Preview Deployment** URL.
5. Merge PR into `main`.
6. Cloudflare Pages automatically builds and publishes to production.
7. Smoke-test live URLs (homepage, product pages, contact form, `/sitemap-index.xml`, `/robots.txt`).

---

## 6. Rollback Procedure

Cloudflare Pages keeps immutable deployment history — **never delete prior production deployments**.

1. Go to **Cloudflare Dashboard → Workers & Pages → `<project>` → Deployments**.
2. Filter to **Production** deployments.
3. Locate the last known-good deployment.
4. Click the `⋮` menu → **Rollback to this deployment**.
5. Confirm rollback takes effect immediately (typically seconds).
6. For permanent code rollback, create a revert PR on GitHub (`git revert <commit-sha>`) and merge to `main` so future deploys stay consistent.
7. If you previously used Surge for staging (`https://devika-biogreen-energy.surge.sh`), remember to retire or add `noindex`/redirect once production goes live so staging does not compete with your canonical domain in search results.

# Security Architecture & Hardening — Devika Biogreen Energy

**Last Updated:** 2026-12-21  
**Architecture:** Zero-backend static website (Astro SSG on Cloudflare Pages)

---

## 1. Security Model & Attack Surface

Because the website is **100% static HTML/CSS/minimal JS** with **zero server, zero database, zero user authentication, and zero server-side code**, the classic server attack surface (SQL injection, RCE, session hijacking, server misconfiguration) does not exist.

Remaining security surfaces:
1. Supply chain / npm build dependencies
2. HTTP response headers & browser protections
3. Client-side enquiry form (Web3Forms)
4. Secrets hygiene in Git, CI/CD, and Cloudflare Pages
5. DNS / TLS / domain takeover protection

---

## 2. Secrets Management

- **Never commit `.env` files.** `.gitignore` blocks `.env`, `.env.*`, `*.log`, `cloudflared.exe`, and `product_image/`. Only `.env.example` (placeholder values) is tracked.
- **`PUBLIC_WEB3FORMS_KEY`:** Web3Forms access keys are intentionally client-visible (Astro `PUBLIC_` prefix). To mitigate abuse:
  - Enable **Allowed Domains** restriction in the Web3Forms dashboard so only your production domain can submit using the key.
  - Enable Web3Forms spam protection / reCAPTCHA or hCaptcha (optional managed upgrade) if spam increases.
  - Store the key in **Cloudflare Pages → Settings → Environment variables** and **GitHub → Settings → Secrets and variables → Actions** (`PUBLIC_WEB3FORMS_KEY`).
- **Scan results:** Full repository scan confirmed zero private API keys, database credentials, passwords, or `.env` files exist in source control.
- **Note on rotation:** If a private credential is ever committed accidentally, rotate it immediately at the provider and purge Git history before re-pushing.

---

## 3. HTTP Security Headers (`public/_headers`)

Configured natively for Cloudflare Pages (zero Workers/Functions required):

| Header | Value | Purpose |
|---|---|---|
| `X-Content-Type-Options` | `nosniff` | Prevents MIME-type sniffing |
| `X-Frame-Options` | `DENY` | Legacy clickjacking protection |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Limits referrer leakage to third parties |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()` | Disables unused browser hardware APIs |
| `Cross-Origin-Opener-Policy` | `same-origin` | Isolates browsing context |
| `X-Permitted-Cross-Domain-Policies` | `none` | Blocks Adobe Flash/PDF cross-domain policies |
| `Content-Security-Policy` | Restrictive policy (details below) | Controls allowed script, style, font, image, and connection origins |
| `Strict-Transport-Security` | *Commented out until HTTPS + redirects verified* | Enforce `max-age=31536000; includeSubDomains` **after** verifying live custom domain HTTPS and `www`/non-`www` redirects |

### Content-Security-Policy (CSP) Trade-offs

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
font-src 'self' data:;
img-src 'self' data: https:;
connect-src 'self' https://api.web3forms.com;
form-action 'self' https://api.web3forms.com;
frame-ancestors 'none';
base-uri 'self';
object-src 'none';
upgrade-insecure-requests
```

**Why `'unsafe-inline'` is currently used:**  
Astro emits small inline `<script type="application/ld+json">` structured data blocks and Tailwind/component inline `animation-delay` styles. Dynamic per-request CSP nonces require server/edge execution (Cloudflare Functions/Workers), which is intentionally excluded to keep the site 100% static. To compensate, **zero untrusted user-input HTML sinks** exist in the codebase (form errors use `textContent`, never `innerHTML`).

**Verified compatible with:**
- Web3Forms submissions (`connect-src` / `form-action` allow `https://api.web3forms.com`)
- WhatsApp (`wa.me`) and Instagram outbound links (navigation links are unaffected by CSP)
- Self-hosted Inter & Playfair Display fonts (`font-src 'self' data:`)
- Optimized Astro WebP images (`img-src 'self' data: https:`)
- Mobile/desktop navigation, FAQ accordion, scroll reveal, and lightbox

---

## 4. Contact Form Security (`EnquiryForm.astro`)

Implemented safeguards:
- HTML5 validation (`required`, `minlength`, `maxlength`, `type="tel"` pattern, `type="email"`).
- Hidden `botcheck` honeypot checkbox (`sr-only`, `tabindex="-1"`, `autocomplete="off"`) with client-side short-circuit + Web3Forms server-side filtering.
- Duplicate-submission prevention (`isSubmitting` guard + disabled submit button).
- 15-second `AbortController` request timeout to prevent hung requests.
- Safe missing-key fallback: never POSTs an empty/placeholder `access_key`; displays direct email/phone contact details safely via `textContent`.
- Minimal data collection: no passwords, financial data, Aadhaar/PAN, or payment fields collected.
- Zero backend storage of submissions on the site itself (Web3Forms delivers directly to company email).

**Known limitation:** Client-side validation and honeypot checks can be bypassed by automated bots hitting `api.web3forms.com` directly. Rely on **Web3Forms dashboard settings** (domain restriction, rate limiting, and optional hCaptcha/Turnstile on the Web3Forms Pro/Free tier) for server-side enforcement.

---

## 5. Dependency & Supply Chain Security

- **Lockfile integrity:** CI runs `npm ci` (never `npm install`) to enforce reproducible builds from `package-lock.json`.
- **Automated updates:** `.github/dependabot.yml` checks npm packages weekly (minor/patch grouped; major framework jumps held for manual review) and GitHub Actions monthly.
- **CI audit:** `.github/workflows/ci.yml` runs `npm audit --audit-level=high` on every push and PR.
- **Current offline audit note:** A cached metadata check reported 22 vulnerabilities (3 critical, 5 high, 14 moderate) across 579 packages. Full advisory inspection requires network access to `registry.npmjs.org` (`npm audit` failed offline with `ENOTFOUND`). **Action required before launch:** Run `npm audit` on an online machine, review whether issues affect **build-time dev/Astro dependencies only**, apply non-breaking patches (`npm audit fix` — do **not** run `--force` blindly), and re-verify `npm run build && npm run verify:dist`.

---

## 6. Additional Checks Verified

- No directory listing (Cloudflare Pages serves static routes only; unmatched paths render `404.html`).
- Production source maps disabled (`vite.build.sourcemap: false`).
- `vite.server.allowedHosts: true` and wildcard `image.remotePatterns` removed.
- Zero `http://` mixed-content references (verified automatically by `npm run verify:dist`).
- Preview deployments (`CF_PAGES_BRANCH !== 'main'`) automatically serve `Disallow: /` in `robots.txt` and `<meta name="robots" content="noindex, nofollow" />`.

---

## 7. Ongoing Maintenance Cadence

| Frequency | Task |
|---|---|
| Weekly | Review Dependabot PRs (merge patch/minor only after CI + preview pass) |
| Monthly | Run `npm audit` and review Cloudflare Pages analytics / firewall events |
| Quarterly | Verify Web3Forms delivery, allowed-domain list, and security headers via [securityheaders.com](https://securityheaders.com/) |
| After Domain Go-Live | Verify HTTPS + canonical redirect, then uncomment `Strict-Transport-Security` in `public/_headers` |

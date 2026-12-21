// src/config/domain.mjs — SINGLE SOURCE OF TRUTH for production domain & indexing control.
// Update SITE_URL here (one place) once the final production domain is purchased.
// Candidates:
//   - https://devikabiogreenenergy.com
//   - https://devikabiogreen.com
//   - https://devikabioenergy.com
//   - https://devikabiogreenenergy.in

export const SITE_URL = 'https://www.devikabiogreenenergy.com';

/**
 * Prevents search engine indexing on non-production preview deployments
 * (e.g. Cloudflare Pages branch previews where CF_PAGES_BRANCH !== 'main').
 * Local builds default to indexing-enabled unless PUBLIC_ALLOW_INDEXING="false".
 */
export function isProductionIndexingEnabled() {
  if (process.env.PUBLIC_ALLOW_INDEXING === 'false') return false;
  if (process.env.CF_PAGES_BRANCH && process.env.CF_PAGES_BRANCH !== 'main') return false;
  return true;
}

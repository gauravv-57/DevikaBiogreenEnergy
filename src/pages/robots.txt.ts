import type { APIRoute } from 'astro';
import { SITE_URL, isProductionIndexingEnabled } from '../config/domain.mjs';

export const GET: APIRoute = () => {
  const allowIndexing = isProductionIndexingEnabled();
  const body = allowIndexing
    ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

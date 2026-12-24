import type { APIRoute } from 'astro';
import { SITE_URL, isProductionIndexingEnabled } from '../config/domain.mjs';

const AI_AND_SEARCH_BOTS = [
  'Googlebot',
  'Bingbot',
  'Applebot',
  'DuckDuckBot',
  'OAI-SearchBot',
  'GPTBot',
  'ChatGPT-User',
  'PerplexityBot',
  'ClaudeBot',
  'anthropic-ai',
  'Google-Extended',
  'Applebot-Extended',
];

export const GET: APIRoute = () => {
  const allowIndexing = isProductionIndexingEnabled();
  const botRules = AI_AND_SEARCH_BOTS.map((bot) => `User-agent: ${bot}\nAllow: /`).join('\n\n');

  const body = allowIndexing
    ? `${botRules}\n\nUser-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap-index.xml\n`
    : `User-agent: *\nDisallow: /\n`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

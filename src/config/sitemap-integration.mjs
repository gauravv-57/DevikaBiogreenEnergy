// src/config/sitemap-integration.mjs
// Generates valid W3C sitemap-index.xml and sitemap-0.xml on ALL platforms (Windows, macOS, Linux CI, Cloudflare Pages).
// Why: @astrojs/sitemap@3.0.4 passes an absolute path from fileURLToPath(dir) to `sitemap`'s simpleSitemapAndIndex(),
// which throws "destinationDir must be a relative path (absolute paths are not allowed)" in the locked version of `sitemap`
// on BOTH Windows AND Linux. Using Astro's native `astro:build:done` hook avoids patching node_modules and needs zero extra deps.
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function getPriorityAndFreq(url, siteUrl) {
  if (url === `${siteUrl}/`) {
    return { changefreq: 'weekly', priority: '1.0' };
  }
  if (url.includes('/products/') || url.includes('/services/')) {
    return { changefreq: 'monthly', priority: '0.9' };
  }
  if (url.endsWith('/contact/')) {
    return { changefreq: 'monthly', priority: '0.85' };
  }
  return { changefreq: 'monthly', priority: '0.7' };
}

export function createSitemapIntegration({ siteUrl, excludePaths = ['/404'] }) {
  const normalizedSiteUrl = siteUrl.replace(/\/+$/, '');

  return {
    name: 'dbe-sitemap-generator',
    hooks: {
      'astro:build:done': async ({ dir, pages, logger }) => {
        const destDir = fileURLToPath(dir);
        const lastmod = new Date().toISOString().split('T')[0];

        const urls = Array.from(
          new Set(
            pages
              .map((p) => p.pathname)
              .filter(
                (pathname) => !excludePaths.some((ex) => pathname.includes(ex.replace(/^\//, '')))
              )
              .map((pathname) => {
                const clean = pathname.replace(/^\/+/, '');
                if (!clean) return `${normalizedSiteUrl}/`;
                return `${normalizedSiteUrl}/${clean.endsWith('/') ? clean : `${clean}/`}`;
              })
          )
        ).sort();

        if (urls.length === 0) {
          logger.warn('No indexable pages found; sitemap not created.');
          return;
        }

        const urlEntries = urls
          .map((url) => {
            const { changefreq, priority } = getPriorityAndFreq(url, normalizedSiteUrl);
            return [
              '  <url>',
              `    <loc>${escapeXml(url)}</loc>`,
              `    <lastmod>${lastmod}</lastmod>`,
              `    <changefreq>${changefreq}</changefreq>`,
              `    <priority>${priority}</priority>`,
              '  </url>',
            ].join('\n');
          })
          .join('\n');

        const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`;

        const sitemapIndexXml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          '  <sitemap>',
          `    <loc>${escapeXml(`${normalizedSiteUrl}/sitemap-0.xml`)}</loc>`,
          `    <lastmod>${lastmod}</lastmod>`,
          '  </sitemap>',
          '</sitemapindex>',
          '',
        ].join('\n');

        await fs.mkdir(destDir, { recursive: true });
        await fs.writeFile(path.join(destDir, 'sitemap-0.xml'), sitemapXml, 'utf8');
        await fs.writeFile(path.join(destDir, 'sitemap-index.xml'), sitemapIndexXml, 'utf8');

        logger.info(`sitemap-index.xml and sitemap-0.xml generated (${urls.length} URLs).`);
      },
    },
  };
}

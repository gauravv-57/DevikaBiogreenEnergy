// scripts/verify-dist.mjs — Zero-dependency production build verifier for local & CI runs.
import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve('dist');
const errors = [];
const warnings = [];

if (!fs.existsSync(distDir)) {
  console.error('FAIL: dist/ directory does not exist. Run `npm run build` first.');
  process.exit(1);
}

const requiredRootFiles = [
  'index.html',
  '404.html',
  'robots.txt',
  'llms.txt',
  'llms-full.txt',
  'sitemap-index.xml',
  'sitemap-0.xml',
  'og-image.jpg',
  'favicon.svg',
  'favicon.ico',
  '_headers',
  '_redirects',
];

for (const file of requiredRootFiles) {
  if (!fs.existsSync(path.join(distDir, file))) {
    errors.push(`Missing required output file: dist/${file}`);
  }
}

const expectedRoutes = [
  '/',
  '/about/',
  '/contact/',
  '/industries/',
  '/privacy-policy/',
  '/terms/',
  '/products/',
  '/products/pellets/',
  '/products/briquettes/',
  '/products/additives/',
  '/products/thermoviq-biomassadd/',
  '/products/thermoviq-coaladd/',
  '/products/thermoviq-brickadd/',
  '/services/',
  '/services/om-contracts/',
  '/services/spares/',
  '/services/energy-audit/',
  '/services/carbon-credits/',
  '/blog/',
  '/blog/why-clinkers-form-on-chain-grates/',
  '/blog/pellets-vs-briquettes/',
  '/blog/how-biomass-switching-earns-carbon-credits/',
];

for (const route of expectedRoutes) {
  const htmlPath = path.join(distDir, route === '/' ? 'index.html' : `${route}/index.html`);
  if (!fs.existsSync(htmlPath)) {
    errors.push(`Missing expected route HTML: ${route} (${htmlPath})`);
  }
}

// Validate sitemap content
const sitemapPath = path.join(distDir, 'sitemap-0.xml');
if (fs.existsSync(sitemapPath)) {
  const sitemapXml = fs.readFileSync(sitemapPath, 'utf8');
  if (sitemapXml.includes('/404')) {
    errors.push('sitemap-0.xml must NOT contain /404');
  }
  const urlCount = (sitemapXml.match(/<loc>/g) || []).length;
  if (urlCount < expectedRoutes.length) {
    errors.push(`sitemap-0.xml has ${urlCount} URLs; expected at least ${expectedRoutes.length}`);
  }
}

// Walk all HTML files
function walkHtml(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir)) {
    const full = path.join(dir, entry);
    if (fs.statSync(full).isDirectory()) results.push(...walkHtml(full));
    else if (entry.endsWith('.html')) results.push(full);
  }
  return results;
}

const htmlFiles = walkHtml(distDir);
const titles = new Map();
const descriptions = new Map();

for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const rel = path.relative(distDir, file).replace(/\\/g, '/');
  const is404 = rel === '404.html';

  // Broken internal href / src links
  const refRegex = /(?:href|src)="([^"]*)"/g;
  let match;
  while ((match = refRegex.exec(html)) !== null) {
    const raw = match[1];
    if (raw === '') {
      errors.push(`${rel}: Empty href/src attribute detected`);
      continue;
    }
    if (/^(mailto:|tel:|#|https?:\/\/|data:)/.test(raw)) continue;
    const clean = raw.split('#')[0].split('?')[0];
    if (!clean) continue;
    const target = clean.startsWith('/')
      ? path.join(distDir, clean)
      : path.join(path.dirname(file), clean);
    const exists =
      fs.existsSync(target) ||
      fs.existsSync(path.join(target, 'index.html')) ||
      fs.existsSync(`${target}.html`);
    if (!exists) {
      errors.push(`${rel}: Broken internal reference -> ${raw}`);
    }
  }

  // Insecure http:// references (ignore XML namespaces and localhost)
  const httpMatches = html.match(/http:\/\/(?!www\.w3\.org|schema\.org|localhost)[a-zA-Z0-9.-]+/g);
  if (httpMatches) {
    errors.push(`${rel}: Insecure HTTP reference(s): ${[...new Set(httpMatches)].join(', ')}`);
  }

  // Title, description, canonical, H1
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim() ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim() ?? '';
  const canonical = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1]?.trim() ?? '';
  const robots = html.match(/<meta name="robots" content="([^"]*)"/)?.[1]?.trim() ?? '';
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;

  if (!title) errors.push(`${rel}: Missing <title>`);
  if (!desc) errors.push(`${rel}: Missing meta description`);
  if (title.length > 68) warnings.push(`${rel}: Long <title> (${title.length} chars): ${title}`);
  if (desc.length > 165) warnings.push(`${rel}: Long description (${desc.length} chars)`);
  if (h1Count !== 1) errors.push(`${rel}: Expected exactly 1 <h1>, found ${h1Count}`);

  if (is404) {
    if (!robots.includes('noindex')) errors.push('404.html must include noindex robots directive');
  } else {
    if (!canonical && robots.includes('index')) {
      errors.push(`${rel}: Missing canonical URL on indexable page`);
    }
    titles.set(title, [...(titles.get(title) ?? []), rel]);
    descriptions.set(desc, [...(descriptions.get(desc) ?? []), rel]);
  }

  // Validate JSON-LD syntax
  const ldRegex = /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g;
  let ldMatch;
  while ((ldMatch = ldRegex.exec(html)) !== null) {
    try {
      JSON.parse(ldMatch[1]);
    } catch (e) {
      errors.push(`${rel}: Invalid JSON-LD syntax (${e.message})`);
    }
  }

  // Images alt attribute check
  const imgMatches = html.match(/<img\b[^>]*>/g) || [];
  for (const img of imgMatches) {
    if (!/\balt=/.test(img)) {
      errors.push(`${rel}: <img> missing alt attribute: ${img.slice(0, 80)}`);
    }
  }

  // Leak check for TODO markers in visible HTML text (excluding comments)
  const stripped = html.replace(/<!--[\s\S]*?-->/g, '').replace(/<script[\s\S]*?<\/script>/g, '');
  if (/\bTODO\b/.test(stripped)) {
    warnings.push(`${rel}: Possible TODO text in rendered HTML`);
  }
}

for (const [t, pages] of titles) {
  if (pages.length > 1) errors.push(`Duplicate <title> "${t}" on: ${pages.join(', ')}`);
}
for (const [d, pages] of descriptions) {
  if (pages.length > 1)
    errors.push(`Duplicate meta description "${d.slice(0, 40)}..." on: ${pages.join(', ')}`);
}

// Report summary
const fontFiles = fs
  .readdirSync(path.join(distDir, '_astro'))
  .filter((f) => /\.(woff2?|ttf|otf)$/.test(f));

console.log(
  `Checked ${htmlFiles.length} HTML files, ${fontFiles.length} font files in dist/_astro/.`
);

if (warnings.length > 0) {
  console.warn('\nWarnings:');
  for (const w of warnings) console.warn(`  ⚠ ${w}`);
}

if (errors.length > 0) {
  console.error('\nVerification FAILED:');
  for (const e of errors) console.error(`  ✗ ${e}`);
  process.exit(1);
}

console.log('\nPASS: All production build checks passed.');

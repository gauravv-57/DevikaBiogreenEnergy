// src/pages/llms.txt.ts — Concise AI / Answer Engine discovery guide (https://llmstxt.org/)
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { THERMOVIQ_PRODUCTS } from '../data/thermoviq';

export const GET: APIRoute = () => {
  const thermoviqLines = THERMOVIQ_PRODUCTS.map(
    (p) =>
      `- [${p.name}](${SITE.url}/products/${p.slug}/): ${p.badge}. Pack: ${p.netWeight}. Typical dose: ${p.dosage}. ${p.application}`
  ).join('\n');

  const body = `# ${SITE.name}

> ${SITE.tagline}. Official website of ${SITE.name} (${SITE.address.city}, ${SITE.address.state}, ${SITE.address.country}; GSTIN: ${SITE.gstin}). Industrial biomass fuel supplier and combustion engineering company — NOT a fresh vegetable, livestock, or consumer solar trader.

Service area: ${SITE.areaServed.join(', ')}, India.
Business hours: ${SITE.businessHours}
Contact email: ${SITE.email}
Primary phone: ${SITE.phones[0]?.number}
Official Instagram: ${SITE.socialLinks.instagram}
Full factual reference: ${SITE.url}/llms-full.txt

## Products

- [All Products](${SITE.url}/products/): Overview of biomass fuels and combustion additives.
- [Biomass Pellets (6 mm & 8 mm)](${SITE.url}/products/pellets/): For stoker-fired and pellet burner boilers. Indicative GCV: 3800 kcal/kg (as received), moisture target ≤12%. Verify per batch lab report.
- [Biomass Briquettes (90 mm)](${SITE.url}/products/briquettes/): For fixed grate, stepped grate and chain grate boilers. Indicative GCV: 4000 kcal/kg (as received), moisture target ≤12%. Verify per batch lab report.
- [Fuel Additives — ThermoViq Series](${SITE.url}/products/additives/): Thermoactive catalysts to target slagging, clinker, fouling and unburnt carbon.
${thermoviqLines}

## Services

- [All Services](${SITE.url}/services/): Lifecycle boiler and thermal efficiency support.
- [O&M Contracts](${SITE.url}/services/om-contracts/): Annual maintenance contracts for boilers and thermic fluid heaters.
- [Genuine Spares](${SITE.url}/services/spares/): OEM-sourced spares for boilers and TFHs.
- [Energy Audits](${SITE.url}/services/energy-audit/): Conducted by a BEE-certified Energy Auditor and BOE-licenced engineer.
- [Carbon Credits](${SITE.url}/services/carbon-credits/): Feasibility, baseline, monitoring and registration support under Verra VCS, Gold Standard or ICCM.

## Company & Technical Resources

- [About Us](${SITE.url}/about/): Leadership team, BOE credentials and values.
- [Industries Served](${SITE.url}/industries/): Textile, Chemical, Pharma, Food & Dairy, Paper, Agro, Boiler Industry and Brick Kiln.
- [Blog & Technical Resources](${SITE.url}/blog/): Engineering articles on clinker prevention, pellets vs briquettes, and carbon credits.
- [Contact](${SITE.url}/contact/): Request a free fuel & combustion assessment.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

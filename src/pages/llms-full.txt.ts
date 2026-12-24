// src/pages/llms-full.txt.ts — Extended factual reference for AI search & generative answer engines.
// Contains ONLY verified facts already published on the website.
import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { FAQS } from '../data/faqs';
import { THERMOVIQ_PRODUCTS } from '../data/thermoviq';

export const GET: APIRoute = () => {
  const phones = SITE.phones.map((p) => `- ${p.label}: ${p.number}`).join('\n');
  const founders = SITE.founders
    .map(
      (f) =>
        `- **${f.name}** — ${f.role}${f.credentials ? ` (${f.credentials})` : ''} · Phone: ${f.phone}`
    )
    .join('\n');

  const thermoviqSection = THERMOVIQ_PRODUCTS.map(
    (p) => `### ${p.name}
- URL: ${SITE.url}/products/${p.slug}/
- Subtitle: ${p.subtitle}
- Pack Size: ${p.netWeight}
- Typical Dosage: ${p.dosage} (indicative; confirmed via site assessment)
- Target Fuel: ${p.targetFuel}
- Suitable Equipment: ${p.equipment}
- Summary: ${p.quickAnswer}`
  ).join('\n\n');

  const faqSection = FAQS.map((f) => `### ${f.question}\n${f.answer}`).join('\n\n');

  const body = `# ${SITE.name} — Official Factual Reference

Website: ${SITE.url}/
Tagline: ${SITE.tagline}
Established: ${SITE.established} (built on 20+ years of boiler-room experience)
GSTIN: ${SITE.gstin}
Location: ${SITE.address.city}, ${SITE.address.state}, ${SITE.address.country}
Service Area: ${SITE.areaServed.join(', ')}, India
Business Hours: ${SITE.businessHours}
Email: ${SITE.email}
Official Instagram: ${SITE.socialLinks.instagram}

## Entity Clarification

${SITE.name} is an **industrial biomass fuel supplier and combustion engineering company** based in Jalgaon, Maharashtra, India. It supplies engineered biomass pellets, biomass briquettes, ThermoViq thermoactive combustion fuel additives, boiler O&M contracts, genuine OEM spares, BEE-certified energy audits, and biomass carbon credit advisory. It is **not** a fresh vegetable, produce, livestock, or consumer retail trader.

## Leadership Team

${founders}

## Direct Contact Numbers

${phones}

## Core Biomass Fuel Products

### Biomass Pellets (6 mm & 8 mm)
- URL: ${SITE.url}/products/pellets/
- Diameter: 6 mm ±0.5 mm or 8 mm ±0.5 mm
- Length: 10–30 mm typical
- GCV (as received, indicative): 3800 kcal/kg
- Moisture target: ≤12% (verify per batch lab report)
- Ash content: Feedstock dependent (lab test certificate provided per consignment)
- Suitable systems: Stoker-fired boilers, pellet burner systems, automatic auger feeding, chain grate boilers
- Packaging: 25 kg PP woven bags, 500 kg jumbo bags, or loose bulk (confirm availability / MOQ)

### Biomass Briquettes (90 mm)
- URL: ${SITE.url}/products/briquettes/
- Diameter: 90 mm ±2 mm
- Length: Variable (natural break)
- GCV (as received, indicative): 4000 kcal/kg
- Moisture target: ≤12% (verify per batch lab report)
- Ash content: Feedstock dependent (lab test certificate provided per consignment)
- Suitable systems: Fixed grate, stepped grate, chain / travelling grate boilers, hand-fed / gravity-fed systems, thermic fluid heaters

## ThermoViq Fuel Additive Series

Overview URL: ${SITE.url}/products/additives/

Note: Additive performance varies significantly with fuel type, ash chemistry, boiler design and operating conditions. Results are not guaranteed without a site assessment and controlled pilot trial.

${thermoviqSection}

## Industrial Services

- **O&M Contracts** (${SITE.url}/services/om-contracts/): Scheduled inspections, tube/grate cleaning, refractory inspection, combustion optimisation, safety valve testing and performance reports for boilers and thermic fluid heaters.
- **Genuine Spares** (${SITE.url}/services/spares/): OEM-sourced spares verified for compatibility (grate bars, refractory, gaskets/seals, safety valves, gauges, economiser coils, steam trap internals, valves).
- **Energy Audits** (${SITE.url}/services/energy-audit/): Led by Subhash Jadhav (BEE-certified Energy Auditor and BOE-licenced engineer). Covers flue gas analysis, direct/indirect boiler thermal efficiency, steam distribution survey, water treatment review, fuel sampling and payback recommendations.
- **Carbon Credits** (${SITE.url}/services/carbon-credits/): Feasibility study, baseline establishment, monitoring, third-party verification and registration support under Verra VCS, Gold Standard or Indian Carbon Credit Mechanism (ICCM). No guaranteed prices or approval timelines.

## Industries Served

Textile, Chemical, Pharma, Food & Dairy, Paper, Agro Processing, Boiler Industry, and Brick Kiln (${SITE.url}/industries/).

## Technical Articles

- [Why Clinkers Form on Chain Grates — and How to Prevent Them](${SITE.url}/blog/why-clinkers-form-on-chain-grates/)
- [Pellets vs Briquettes: Which Suits Your Boiler?](${SITE.url}/blog/pellets-vs-briquettes/)
- [How Switching to Biomass Can Earn Carbon Credits](${SITE.url}/blog/how-biomass-switching-earns-carbon-credits/)

## Frequently Asked Questions

${faqSection}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};

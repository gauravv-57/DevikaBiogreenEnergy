// src/data/thermoviq.ts — Single source of truth for the ThermoViq fuel additive series.
// Contains ONLY verified business facts already published on the website.
import type { ImageMetadata } from 'astro';
import biomassImg from '../assets/images/products/thermoviq-biomassadd.jpeg';
import coalImg from '../assets/images/products/thermoviq-coaladd.jpeg';
import brickImg from '../assets/images/products/thermoviq-brickadd.jpeg';

export interface ProductFAQ {
  question: string;
  answer: string;
}

export interface ThermoViqProduct {
  id: string;
  slug: string;
  shortLabel: string;
  badge: string;
  badgeClass: string;
  name: string;
  subtitle: string;
  seoTitle: string;
  seoDescription: string;
  quickAnswer: string;
  targetFuel: string;
  equipment: string;
  targetIssues: string[];
  image: ImageMetadata;
  alt: string;
  netWeight: string;
  dosage: string;
  application: string;
  details: string[];
  waMessage: string;
  faqs: ProductFAQ[];
}

export const THERMOVIQ_PRODUCTS: ThermoViqProduct[] = [
  {
    id: 'thermoviq-biomassadd',
    slug: 'thermoviq-biomassadd',
    shortLabel: 'BiomassAdd',
    badge: 'For Biomass Fuel',
    badgeClass: 'bg-primary text-cream',
    name: 'ThermoViq BiomassAdd',
    subtitle: 'PREMIUM — Thermoactive Catalyst for Biomass Fuel',
    seoTitle: 'ThermoViq BiomassAdd — Biomass Catalyst',
    seoDescription:
      'ThermoViq BiomassAdd is a thermoactive catalyst (500 g pouch, 500 g/MT dose) for biomass pellet, briquette and agro-residue boilers by Devika Biogreen Energy.',
    quickAnswer:
      'ThermoViq BiomassAdd is a thermoactive combustion catalyst supplied by Devika Biogreen Energy in Jalgaon, Maharashtra. Formulated specifically for biomass pellets, briquettes and agro-residue boilers, it is typically dosed at 500 g per metric tonne (MT) of biomass fuel and comes in a 500 g pouch to help target slagging, clinker formation, fouling and unburnt carbon following a site assessment.',
    targetFuel: 'Biomass pellets, biomass briquettes and agro-residue fuels',
    equipment: 'Biomass steam boilers, thermic fluid heaters (TFH) and stoker/grate furnaces',
    targetIssues: ['Slagging', 'Clinker formation', 'Heat-transfer fouling', 'Unburnt carbon'],
    image: biomassImg,
    alt: 'ThermoViq BiomassAdd 500 g pouch — thermoactive catalyst for biomass fuel boilers',
    netWeight: '500 g',
    dosage: '500 g / MT of biomass fuel',
    application:
      'Cleaner burn and higher combustion efficiency for biomass pellets, briquettes and agro-residue boilers.',
    details: [
      'Formulated for boilers firing biomass pellets (6 mm / 8 mm), briquettes (90 mm) and agricultural residues.',
      'Uses mineral-based and catalytic compounds designed to modify ash melting behaviour and support more complete carbon oxidation.',
      'Supplied only after reviewing your boiler design, fuel sample and operating conditions — followed by a controlled pilot trial.',
    ],
    waMessage: 'Hello, I would like to enquire about ThermoViq BiomassAdd.',
    faqs: [
      {
        question: 'What is ThermoViq BiomassAdd used for?',
        answer:
          'ThermoViq BiomassAdd is a thermoactive catalyst for biomass pellets, briquettes and agro-residue boilers. It is formulated to target slagging, clinker formation, fouling and unburnt carbon to support cleaner, more efficient combustion.',
      },
      {
        question: 'What is the typical dosage and pack size of ThermoViq BiomassAdd?',
        answer:
          'The typical indicative dosage is 500 g per metric tonne (MT) of biomass fuel, supplied in a 500 g pack. Exact dosing method and rate are confirmed after inspecting your boiler and fuel.',
      },
      {
        question: 'Does Devika Biogreen Energy require a site assessment before supply?',
        answer:
          'Yes. Because additive performance varies with fuel type, ash chemistry and boiler design, we assess your boiler, review a fuel sample and recommend a controlled pilot trial before volume supply.',
      },
    ],
  },
  {
    id: 'thermoviq-coaladd',
    slug: 'thermoviq-coaladd',
    shortLabel: 'CoalAdd',
    badge: 'For Coal',
    badgeClass: 'bg-slate-800 text-cream',
    name: 'ThermoViq CoalAdd',
    subtitle: 'PREMIUM — Thermoactive Catalyst for Coal',
    seoTitle: 'ThermoViq CoalAdd | Coal Fuel Additive',
    seoDescription:
      'ThermoViq CoalAdd is a thermoactive catalyst (500 g pouch, 500 g/MT dose) for coal-fired boilers and TFHs to target clinker, slagging and unburnt carbon.',
    quickAnswer:
      'ThermoViq CoalAdd is a thermoactive catalyst for coal-fired industrial boilers and thermic fluid heaters (TFHs), supplied by Devika Biogreen Energy in Jalgaon, Maharashtra. Typically dosed at 500 g per metric tonne (MT) of coal and packed in a 500 g pouch, it is engineered to address clinker formation, slagging, fouling and unburnt carbon subject to a site assessment and pilot trial.',
    targetFuel: 'Industrial coal',
    equipment: 'Coal-fired steam boilers and thermic fluid heaters (TFH)',
    targetIssues: ['Clinker formation', 'Slagging', 'Convective fouling', 'Unburnt carbon'],
    image: coalImg,
    alt: 'ThermoViq CoalAdd 500 g pouch — thermoactive catalyst for coal-fired boilers and TFHs',
    netWeight: '500 g',
    dosage: '500 g / MT of coal',
    application:
      'Engineered for coal-fired boilers and thermic fluid heaters to control clinker, slagging and unburnt carbon.',
    details: [
      'Designed for industrial coal-fired boilers and thermic fluid heaters operating across textile, chemical, pharma, paper and food plants.',
      'Targets sticky ash deposits, grate clinkers and carbon-in-ash heat loss through mineral-based and catalytic action.',
      'Recommended dosing method (fuel feed or grate application) is finalised only after boiler inspection and a baseline trial.',
    ],
    waMessage: 'Hello, I would like to enquire about ThermoViq CoalAdd.',
    faqs: [
      {
        question: 'What is ThermoViq CoalAdd used for?',
        answer:
          'ThermoViq CoalAdd is a thermoactive fuel catalyst engineered for coal-fired boilers and thermic fluid heaters to help control clinker, slagging, fouling and unburnt carbon.',
      },
      {
        question: 'How is ThermoViq CoalAdd dosed and packaged?',
        answer:
          'It comes in a 500 g pouch with a typical indicative dosage of 500 g per metric tonne (MT) of coal. Actual dosing method and rate are confirmed during a boiler assessment.',
      },
      {
        question: 'Are performance percentages guaranteed before a trial?',
        answer:
          'No. Results vary with coal ash chemistry, boiler design and operating conditions. We conduct a controlled pilot trial with before-and-after checks before recommending bulk supply.',
      },
    ],
  },
  {
    id: 'thermoviq-brickadd',
    slug: 'thermoviq-brickadd',
    shortLabel: 'BrickAdd',
    badge: 'For Brick Kilns',
    badgeClass: 'bg-rust text-cream',
    name: 'ThermoViq BrickAdd',
    subtitle: 'PREMIUM — Thermoactive Catalyst for Brick Kilns',
    seoTitle: 'ThermoViq BrickAdd — Brick Kiln Catalyst',
    seoDescription:
      'ThermoViq BrickAdd is a thermoactive catalyst (25 kg pack, 500 g/MT dose) formulated for brick kiln firing systems by Devika Biogreen Energy.',
    quickAnswer:
      'ThermoViq BrickAdd is a thermoactive combustion catalyst formulated for brick kilns and supplied by Devika Biogreen Energy in Jalgaon, Maharashtra. Packed in a 25 kg bag with a typical dosage of 500 g per metric tonne (MT) of fuel, it is designed to help brick manufacturers achieve steadier firing profiles, better brick colour and higher kiln yield following a site assessment.',
    targetFuel: 'Brick kiln firing fuels',
    equipment: 'Industrial brick kilns',
    targetIssues: ['Uneven firing', 'Unburnt fuel loss', 'Slagging / fusion wastage', 'Yield loss'],
    image: brickImg,
    alt: 'ThermoViq BrickAdd 25 kg pack — thermoactive catalyst for brick kiln firing systems',
    netWeight: '25 kg',
    dosage: '500 g / MT of fuel',
    application:
      'Formulated specifically for brick manufacturers seeking steadier firing, better colour and higher kiln yield.',
    details: [
      'Packaged in a 25 kg bulk bag suited to continuous brick kiln fuel consumption.',
      'Developed to support more complete fuel oxidation and steadier kiln firing temperatures.',
      'Supplied after reviewing your kiln fuel type, firing practice and conducting a controlled trial.',
    ],
    waMessage: 'Hello, I would like to enquire about ThermoViq BrickAdd.',
    faqs: [
      {
        question: 'What is ThermoViq BrickAdd designed for?',
        answer:
          'ThermoViq BrickAdd is a thermoactive catalyst formulated specifically for brick kilns to help support steadier firing, improved brick colour and higher kiln yield.',
      },
      {
        question: 'What is the pack size and typical dosage of ThermoViq BrickAdd?',
        answer:
          'ThermoViq BrickAdd is supplied in a 25 kg pack with a typical indicative dosage of 500 g per metric tonne (MT) of fuel. Exact dosing is assessed per kiln setup.',
      },
      {
        question: 'Where can brick kilns order ThermoViq BrickAdd?',
        answer:
          'Brick kilns across Maharashtra, Gujarat and Madhya Pradesh can request a site review and trial directly through Devika Biogreen Energy via our contact page or WhatsApp.',
      },
    ],
  },
];

export function getThermoViqBySlug(slug: string): ThermoViqProduct {
  const found = THERMOVIQ_PRODUCTS.find((p) => p.slug === slug);
  if (!found) {
    throw new Error(`Unknown ThermoViq product slug: ${slug}`);
  }
  return found;
}

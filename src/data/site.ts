// src/data/site.ts — single source of truth for all company facts
import { SITE_URL } from '../config/domain.mjs';

export const SITE = {
  name: 'Devika Biogreen Energy',
  tagline: 'Engineered Biomass Fuel & Thermal Efficiency Solutions',
  description:
    'Biomass pellets, briquettes, fuel additives, carbon credits and boiler O&M services — built on 20+ years of boiler-room expertise in Jalgaon, Maharashtra.',
  url: SITE_URL,
  gstin: '27AKFPJ4993G1ZU',
  email: 'devikabiogreenenergy@gmail.com',
  // Primary WhatsApp contact number used across ALL site buttons & CTAs.
  // Note: Previously CTABand & inner pages hardcoded 919022563849 (Khushal Jadhav).
  // Update this single value to switch the site-wide WhatsApp number.
  whatsapp: '919860280110',
  whatsappDefaultText:
    'Hello, I would like to enquire about your biomass fuel and thermal efficiency solutions.',
  phones: [
    { label: 'Subhash Jadhav, Chairman', number: '+91 98602 80110' },
    { label: 'Mahesh Chopada, Technical Director', number: '+91 98251 34738' },
    { label: 'Khushal Jadhav, Director', number: '+91 90225 63849' },
  ],
  address: {
    city: 'Jalgaon',
    state: 'Maharashtra',
    country: 'India',
    countryCode: 'IN',
  },
  areaServed: ['Maharashtra', 'Gujarat', 'Madhya Pradesh'],
  founders: [
    {
      name: 'Subhash Jadhav',
      role: 'Chairman & Certified Energy Auditor',
      credentials: 'Certified Energy Auditor, BOE',
      boe: '9860280110', // TODO: Confirm BOE certificate number (currently matches phone number)
      phone: '+91 98602 80110',
    },
    {
      name: 'Mahesh Chopada',
      role: 'Technical Director',
      credentials: 'BOE',
      phone: '+91 98251 34738',
    },
    {
      name: 'Khushal Jadhav',
      role: 'Director & Business Development',
      phone: '+91 90225 63849',
    },
  ],
  socialLinks: {
    instagram: 'https://www.instagram.com/devikabiogreen_/',
    linkedin: '', // TODO: Add verified LinkedIn company URL
    indiamart: '', // TODO: Add verified IndiaMART profile URL
  },
  businessHours: 'Mon–Sat, 9:00 AM – 6:00 PM IST',
  established: 2025,
};

export function getWhatsAppUrl(message = SITE.whatsappDefaultText): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const COLORS = {
  primary: '#14261C',
  accent: '#C9973F',
  cream: '#FAF3E8',
  rust: '#A8442A',
  dark: '#1A1A1A',
};

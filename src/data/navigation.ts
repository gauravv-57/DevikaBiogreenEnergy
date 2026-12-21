// src/data/navigation.ts
export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Products',
    href: '/products',
    children: [
      { label: 'Biomass Pellets', href: '/products/pellets' },
      { label: 'Biomass Briquettes', href: '/products/briquettes' },
      { label: 'Fuel Additives', href: '/products/additives' },
    ],
  },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'O&M Contracts', href: '/services/om-contracts' },
      { label: 'Genuine Spares', href: '/services/spares' },
      { label: 'Energy Audits', href: '/services/energy-audit' },
      { label: 'Carbon Credits', href: '/services/carbon-credits' },
    ],
  },
  { label: 'Industries', href: '/industries' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

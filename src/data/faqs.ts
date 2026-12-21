// src/data/faqs.ts
export interface FAQ {
  question: string;
  answer: string;
}

export const FAQS: FAQ[] = [
  {
    question: 'What is the difference between biomass pellets and briquettes?',
    answer:
      'Pellets (6–8 mm diameter, 10–30 mm length) suit stoker-fed and pellet burner systems with automated feeding. Briquettes (70–90 mm diameter) fit hand-fed or gravity-fed chain grate and fixed grate boilers. Both deliver consistent calorific value; the right choice depends on your burner/grate design.',
  },
  {
    question: 'Will switching to biomass void my boiler warranty or insurance?',
    answer:
      'Generally no, provided the boiler is rated for solid fuels and the changeover is done within design parameters. We assess grate loading, furnace temperature and draft before recommending a switch, and we document the assessment for your records.',
  },
  {
    question: 'What savings can I realistically expect?',
    answer:
      'Savings depend on your current fuel price, boiler efficiency and steam demand. We do not quote a fixed percentage without first completing a fuel and combustion assessment. Contact us for a no-obligation site review.',
  },
  {
    question: 'What is a carbon credit and how does my plant qualify?',
    answer:
      'A carbon credit represents one tonne of CO₂ avoided or removed. Switching from fossil fuel to certified biomass reduces your baseline emissions. Eligibility depends on your baseline fuel, boiler capacity and the registry standard (Verra, Gold Standard, or Indian Carbon Credit Mechanism). We run a feasibility study to confirm before any commitment.',
  },
  {
    question: 'How quickly can you supply fuel during an emergency shortage?',
    answer:
      'We maintain stock in Jalgaon for fast local dispatch. For large orders or customers outside Maharashtra, lead times vary — discuss your buffer stock requirements with us during the initial assessment.',
  },
  {
    question: 'Does Devika Biogreen Energy supply genuine OEM spares?',
    answer:
      'Yes. We source spares from approved OEM channels and carry common wear parts (grate bars, refractory, seals, valves, economiser coils). Our engineers verify compatibility before supply to avoid costly mismatches.',
  },
  {
    question: 'What is a Boiler Operation Engineer (BOE)?',
    answer:
      'A BOE is a government-certified engineer licenced under the Indian Boilers Act to supervise boiler operation and inspections. Both Subhash Jadhav and Mahesh Chopada on our team hold BOE certification, adding regulatory credibility to our boiler services and audits.',
  },
];

/** /literature — weekly literature screening (Vyom Radar), the product we lead with. */

import { siteConfig } from '~/site.config';

const { weeks, molecules, priceFromUsd, priceFromInr } = siteConfig.pilot;

/**
 * "$X per molecule per month", plus " (₹Y for teams in India)" when an INR
 * price is set; null while no price is set. Used here and on /pricing.
 */
export const literaturePrice = priceFromUsd
  ? `$${priceFromUsd} per molecule per month${priceFromInr ? ` (₹${priceFromInr} for teams in India)` : ''}`
  : null;

export const literatureMeta = {
  title: 'Weekly literature screening',
  description: `Send your molecule list. Every Monday, get a screening log and every article that may contain a reportable case, with the reason and the source. Free ${weeks}-week pilot.`,
} as const;

export const literaturePage = {
  hero: {
    eyebrow: 'VYOM RADAR · LITERATURE SCREENING',
    heading: 'Your weekly literature screening, ready every Monday.',
    lead: 'Send your molecule list. Every week you get a screening log and every article that may contain a reportable case, with the reason and the source. Your team reviews and decides.',
    primary: { label: `Start a free ${weeks}-week pilot`, href: '#start' },
    secondary: { label: 'See what you get', href: '#deliverables' },
    note: 'No patient data from you · No integration · Your process stays in charge',
  },

  deliverables: {
    eyebrow: 'DELIVERABLES',
    heading: 'What you get every Monday.',
    lead: 'Files arrive every Monday morning, your time.',
    items: [
      {
        title: 'Screening log (Excel)',
        body: 'Every article found that week for each molecule, with our decision, the reason and a link to the source.',
      },
      {
        title: 'Flagged articles',
        body: 'Each possible case with the passage that triggered it and draft fields (patient, reporter, suspect drug, event) for your reviewer to confirm.',
      },
      {
        title: 'Special situations',
        body: 'Pregnancy and breastfeeding, overdose, misuse and abuse, off-label use, medication errors and lack of efficacy, flagged for review.',
      },
      {
        title: 'Search strategy per molecule',
        body: 'The exact queries we ran, versioned, so you can show an inspector what was searched and when.',
      },
      {
        title: 'Time stamps',
        body: 'When each article was found and when it was sent to you, for your awareness records.',
      },
    ],
  },

  steps: {
    eyebrow: 'THREE STEPS',
    heading: 'How it works.',
    items: [
      {
        title: 'Send your molecules.',
        body: 'Product names and active substances, plus your current search terms if you have them. No search terms? We draft them and you approve.',
      },
      { title: 'We screen every week.', body: 'PubMed and Europe PMC, for every molecule on your list.' },
      {
        title: 'You review and decide.',
        body: 'Every flag shows its evidence, so your reviewer can confirm or reject it quickly. Nothing is reported without your team.',
      },
    ],
  },

  pilot: {
    eyebrow: 'THE PILOT',
    heading: `${weeks} weeks, up to ${molecules} molecules, free.`,
    points: [
      'Runs alongside your current process. Nothing in your systems changes.',
      'At the end, a short report compares our flags with your team’s decisions for the same weeks: what both found, what only one found, and the time your reviewer spent. You decide whether to continue.',
      literaturePrice
        ? `After the pilot: from ${literaturePrice}.`
        : 'After the pilot: priced per molecule per month, quoted for your list.',
    ],
  },

  builtFor: {
    eyebrow: 'BUILT FOR',
    items: [
      'In-house PV teams at pharma, generics and biotech companies in India, the EU, the UK and the US.',
      'PV service providers and CROs screening literature for many clients. Use Vyom as your first pass; your clients stay yours.',
    ],
  },

  faq: {
    eyebrow: 'QUESTIONS',
    heading: 'What people ask first.',
    items: [
      {
        question: 'Do you need access to our systems?',
        answer: 'No. We need your molecule list and, if you have them, your search terms. We keep your list confidential.',
      },
      {
        question: 'Does this replace our current process?',
        answer:
          'Not during the pilot. If you continue, we’ll support your vendor qualification with our screening procedure, our quality-check method and our measured recall.',
      },
      {
        question: 'What if you flag a case we missed?',
        answer: 'The pilot screens new articles, so your team can still assess and report it within your usual timelines.',
      },
      {
        question: 'Which sources do you cover?',
        answer: 'PubMed and Europe PMC. If you also screen Embase or local journals, tell us and we’ll agree how to cover them.',
      },
      {
        question: 'We sell in the EU. Doesn’t EMA already screen the literature?',
        answer:
          'For some substances and journals, yes. We cover the rest: other journals, local literature, and the weekly log your inspectors will ask for. Tell us your markets and we’ll set the searches to match.',
      },
      { question: 'What about patient data?', answer: 'You send us none. We only read published literature.' },
    ],
  },

  start: { heading: 'Start your free pilot' },
} as const;

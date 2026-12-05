/** /pricing — pricing shapes; the only figure is the literature price from site.config.ts. */

import { siteConfig } from '~/site.config';
import { literaturePrice } from './literature';

export const pricingPage = {
  eyebrow: 'PRICING',
  heading: 'Pay per case, not per head.',
  shapesHeading: 'How we charge',
  shapes: [
    {
      title: 'Literature screening',
      body: literaturePrice ? `From ${literaturePrice}.` : 'Quoted per molecule per month after the pilot.',
      detail: `First ${siteConfig.pilot.weeks} weeks free for up to ${siteConfig.pilot.molecules} molecules.`,
    },
    {
      title: 'Per case',
      body: 'End-to-end case processing, priced per case completed.',
    },
    {
      title: 'Per case checked',
      body: 'Audit of an external vendor or internal team, per case reviewed.',
    },
    {
      title: 'Per report',
      body: 'Aggregate and periodic safety reports, priced per report.',
    },
  ],
  note: 'Production pricing is written into the contract with quality targets and service credits.',
  cta: {
    primary: { label: 'Book a demo', href: '/book-demo' },
    secondary: { label: 'How we start', href: '/how-we-start' },
  },
} as const;

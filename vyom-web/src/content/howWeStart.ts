/** /how-we-start — the three steps, plus the questions we are always asked. */

import { siteConfig } from '~/site.config';

const { weeks, molecules } = siteConfig.pilot;

export const howWeStartPage = {
  eyebrow: 'HOW WE START',
  heading: 'Proof before price.',
  lead: 'See Vyom’s quality on your own data before you commit, and keep the evidence either way.',

  stagesHeading: 'Three steps.',

  stages: [
    {
      number: '01',
      title: 'Free pilot',
      summary: `${weeks} weeks, up to ${molecules} molecules, on new articles, alongside your current process.`,
      tone: 'accent',
    },
    {
      number: '02',
      title: 'Paid screening',
      summary: 'Per molecule per month. Your reviewer stays in charge.',
      tone: 'default',
    },
    {
      number: '03',
      title: 'Add modules',
      summary: 'Case processing, audit and reports, as design-partner programmes open.',
      tone: 'default',
    },
  ],

  lookBack:
    'Want a look back at a past quarter as well? We can run one. Before we start, we’ll agree how anything it finds will be handled.',

  cta: { label: 'Start a free literature pilot', href: '/literature' },

  faq: {
    eyebrow: 'QUESTIONS',
    heading: 'What people ask first.',
    items: [
      {
        question: 'How does pricing work?',
        answer:
          'Per unit of work, not per person: per case processed, per case checked, per molecule per month for literature, or per report.',
      },
      {
        question: 'How does validation work?',
        answer:
          'Accuracy is measured on your own data, not on a public benchmark. Every model, prompt and rule change runs against gold sets before it reaches you. No decision type runs unattended until its measured accuracy clears a threshold your qualified person has approved in writing, and if accuracy drops below that threshold the decision returns to people automatically. Every decision is recorded with the versions that produced it, so any case can be replayed.',
      },
      {
        question: 'What happens to our data?',
        answer:
          'We do not process any customer data yet; these are our commitments for when we do. Customer data will be stored in India. Any processing outside India will be named in your agreement before your data is used. Each customer’s data will sit in its own isolated tenant, encrypted in transit and at rest. We will use hosted models only under zero-retention terms agreed in writing with the provider. We will not train models on your data without your written consent. You will be able to ask for your data to be deleted at any point.',
      },
      {
        question: 'Do we have to replace our safety database?',
        answer:
          'No. The quality checks in Vyom Verify work against whatever system you already run. For case processing we produce E2B(R3) output, and connection to existing safety databases is on the roadmap.',
      },
    ],
  },
} as const;

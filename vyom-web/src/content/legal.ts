import { siteConfig } from '~/site.config';

const contactLine = `${siteConfig.founder.name}, at ${siteConfig.email}`;

/**
 * /privacy and /terms.
 *
 * Both are drafts and say so at the top. They describe what the site does
 * today — no analytics, trackers or third-party forms, and one first-party
 * cookie only inside the sample workspace — and nothing more. No customer
 * data is processed yet, so anything about customer data is a commitment.
 */

export const draftNotice = {
  label: 'DRAFT',
  text: 'Draft — pending legal review. This page describes how the site works today and is not yet a binding legal document.',
} as const;

export const privacyPage = {
  eyebrow: 'PRIVACY',
  heading: 'Privacy',
  updated: 'Last updated 10 October 2026',
  sections: [
    {
      title: 'Who runs this site',
      body: `This site is operated by ${siteConfig.operator}, which is the data fiduciary for any personal data the site receives.`,
    },
    {
      title: 'The short version',
      body: 'This website collects nothing about you. There is no analytics, no tracking pixels and no third-party form service. The contact form never sends data to us — it opens a pre-filled email in your own mail app, and you decide whether to send it.',
    },
    {
      title: 'What this site stores',
      body: 'The public pages set no cookies and use no browser storage. If you open the sample workspace, the site sets one first-party session cookie so that the fictional workspace remembers which role you are viewing as; it holds no personal data and expires on its own. Our hosting provider may keep standard server logs, including IP addresses, for a short period for security and abuse prevention.',
    },
    {
      title: 'What happens when you email us',
      body: 'If you send us an email, we hold it to reply to you and to keep a record of the conversation. We do not add you to a mailing list, and we do not share your details with anyone else.',
    },
    {
      title: 'Customer data in our products',
      body: 'This policy covers the website only. Vyom does not yet process any customer data. When it does, the agreement with that customer will govern it, and these are our commitments. Customer data will be stored in India. Any processing outside India will be named in your agreement before your data is used. Each customer’s data will sit in its own isolated tenant, encrypted in transit and at rest. We will use hosted models only under zero-retention terms agreed in writing with the provider. We will not train models on your data without your written consent.',
    },
    {
      title: 'Your rights',
      body: 'Under India’s Digital Personal Data Protection Act you may ask what personal data we hold about you, ask us to correct it, and ask us to erase it.',
    },
    {
      title: 'Privacy questions and grievances',
      body: `Write to ${contactLine}. We will acknowledge your message and respond.`,
    },
  ],
} as const;

export const termsPage = {
  eyebrow: 'TERMS',
  heading: 'Terms',
  updated: 'Last updated 10 October 2026',
  sections: [
    {
      title: 'About this site',
      body: `This is the marketing website of Vyom, operated by ${siteConfig.operator}. It describes products that are in development. Screens shown on this site are concept previews built with sample data and fictional drug codes, and do not show any real customer’s data.`,
    },
    {
      title: 'Figures on this site',
      body: 'Every figure here is one of three things, and is labelled as such: a sourced market fact with its source shown, a target we intend to measure in pilots, or sample data in a concept screen. Targets are goals, not results, and nothing on this site is a guarantee of performance.',
    },
    {
      title: 'Not medical or regulatory advice',
      body: 'Nothing on this site is medical, clinical or regulatory advice. Pharmacovigilance obligations remain with the marketing authorisation holder. Any Vyom service is provided under a separate written agreement that sets out responsibilities on both sides.',
    },
    {
      title: 'Availability and changes',
      body: 'The site is provided as it is, without warranty. Products, pricing shapes and roadmap items described here may change. We may update this site at any time.',
    },
    {
      title: 'Intellectual property',
      body: 'The content, wordmark and design of this site belong to Vyom unless stated otherwise.',
    },
    {
      title: 'Governing law',
      body: 'These terms are governed by the laws of India. The courts at Gurugram, Haryana have exclusive jurisdiction over any dispute arising from this site.',
    },
    {
      title: 'Contact',
      body: `Questions about these terms can go to ${contactLine}.`,
    },
  ],
} as const;

export const notFoundPage = {
  code: '404',
  eyebrow: 'PAGE NOT FOUND',
  heading: 'This page has gone missing.',
  lead: 'The link may be out of date, or the page may not exist yet. Here is where most people are heading.',
  links: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'Platform', href: '/platform' },
    { label: 'How we start', href: '/how-we-start' },
    { label: 'Company', href: '/company' },
    { label: 'Contact', href: '/contact' },
  ],
} as const;

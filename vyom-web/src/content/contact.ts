/** /contact — the design-partner ask and the form that sends it. */

export const contactPage = {
  eyebrow: 'DESIGN PARTNERS',
  heading: 'Become a design partner.',
  lead: 'We are onboarding a small group of drug-safety teams at generics exporters and mid-sized pharma.',

  benefitsHeading: 'What partners get',
  benefits: [
    {
      title: 'A free retrospective benchmark',
      body: 'We re-run one quarter of your past cases or literature and show, item by item, what your current process caught and missed. The report is yours to keep either way.',
    },
    {
      title: 'Early pricing',
      body: 'Design-partner rates, held for the term of the first production agreement.',
    },
    {
      title: 'Input on the roadmap',
      body: 'A direct line to what we build next, and first use of it.',
    },
  ],

  form: {
    heading: 'Tell us about your portfolio',
    /** Nothing is stored. The page says so, plainly, next to the button. */
    privacyNote:
      'Nothing is stored. This form opens a pre-filled email in your own mail app — the details never reach a server of ours, and there is no analytics, cookie or third-party form service on this site.',
    fields: {
      name: { label: 'Name', placeholder: 'Your name' },
      email: { label: 'Work email', placeholder: 'you@company.com' },
      company: { label: 'Company', placeholder: 'Company name' },
      role: { label: 'Role', placeholder: 'Head of Pharmacovigilance' },
      interest: { label: 'I’m interested in' },
      molecules: {
        label: 'Molecules',
        hint: 'One per line: product name and active substance',
      },
      markets: { label: 'Markets' },
      screeningToday: { label: 'How do you screen today?' },
      message: {
        label: 'Anything else',
        placeholder: 'Volumes, current setup, timelines — whatever is useful.',
      },
    },
    /** Order is the order shown. `literature` is the default. */
    interestOptions: [
      { value: 'literature', label: 'Literature screening' },
      { value: 'verify', label: 'Case processing and audit (design partner)' },
      { value: 'dossier', label: 'Periodic reports (design partner)' },
      { value: 'other', label: 'Something else' },
    ],
    marketOptions: ['India', 'EU', 'UK', 'US', 'Other'],
    screeningOptions: [
      { value: 'in-house-manual', label: 'In-house, by hand' },
      { value: 'in-house-tool', label: 'In-house, with a tool' },
      { value: 'vendor', label: 'Through a vendor or CRO' },
      { value: 'provider', label: 'We’re a CRO or PV provider screening for clients' },
    ],
    submit: 'Open a pre-filled email',
    submitting: 'Preparing…',
    optional: 'Optional',
    errors: {
      name: 'Please tell us your name.',
      email: 'Please enter a work email so we can reply.',
      emailFormat: 'That does not look like an email address.',
      company: 'Please tell us which company you are with.',
      molecules: 'Please list the molecules you would like screened.',
    },
    successHeading: 'Your email is ready',
    successBody:
      'We have opened a pre-filled message in your mail app. If nothing happened, your browser may have blocked it — use the address below instead.',
    fallbackLabel: 'OR WRITE TO US DIRECTLY',
  },

  /** Shown under the form on /book-demo and /contact, for when no mail app opens. */
  emailFallback: {
    before: 'If no email app opens, write to ',
    after: '.',
    copy: 'Copy address',
    copied: 'Copied',
    copyFailed: 'Copy failed — select the address instead',
  },
} as const;

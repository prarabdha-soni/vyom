/** Shared chrome for the product template. Per-product copy lives in products.ts. */

export const productPage = {
  pricingLabel: 'PRICING',

  problemEyebrow: 'THE PROBLEM',

  capabilitiesEyebrow: 'CAPABILITIES',
  capabilitiesHeading: 'What it does.',

  stepsEyebrow: 'HOW IT WORKS',
  stepsHeading: 'Five steps, every time.',

  sampleEyebrow: 'SAMPLE SCREEN',
  sampleHeading: 'What you would be looking at.',
  sampleLead:
    'A concept screen built with sample data and fictional drug codes, to show the shape of the work rather than any real customer’s.',

  targetsEyebrow: 'TARGETS',
  targetsHeading: 'What a pilot has to prove.',
  targetsLead:
    'These are goals we commit to measuring on your own data, not results we are claiming.',

  audienceEyebrow: 'WHO IT IS FOR',
  audienceHeading: 'Built for these teams.',
} as const;

/** The /products index page. */
export const productsIndex = {
  eyebrow: 'MODULES',
  heading: 'One safety system. Three modules.',
  lead: 'Radar takes in and screens, Verify processes and approves cases, Dossier writes the periodic reports. Start with one and add the rest as trust grows; all three share the same rules and evidence trail.',

  matrixEyebrow: 'CAPABILITY MATRIX',
  matrixHeading: 'What each module covers.',
  matrixLead:
    'A tick marks what each module covers. Radar is open for pilots; Verify and Dossier are being built with design partners.',
  matrixColumnLabel: 'CAPABILITY',
  plannedLabel: 'Planned',
} as const;

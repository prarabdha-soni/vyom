/**
 * Single source of flags and owner-supplied values (contact, operator, site
 * address). `npm run check` fails if a bracketed placeholder ships.
 */

/** The public site's address. Change this one line when the Vyom domain is live. */
const SITE_URL = 'https://www.gloww.in';

/**
 * Resolves the canonical origin for this build. See `siteConfig.url`.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, '');

  return SITE_URL;
}

export const siteConfig = {
  name: 'Vyom',
  /**
   * Canonical origin, used for metadataBase, canonical URLs, sitemap.xml,
   * robots.txt and Open Graph. `SITE_URL` above, unless NEXT_PUBLIC_SITE_URL
   * overrides it for one build (a client console host, for example).
   */
  url: resolveSiteUrl(),
  locale: 'en-IN',

  /** Shows the "Concept preview" bar sitewide. One flag, as agreed. */
  showNotice: true,

  /**
   * While false, every page emits <meta name="robots" content="noindex"> and
   * robots.txt disallows everything. Flip to true only when the site is ready
   * to be found.
   */
  indexable: true,

  /**
   * Offers the sample workspace on /login: the fictional tenant demo-pharma,
   * browsable without a backend. Its data is SAMPLE DATA and changes made
   * there are not saved. A client deployment turns it off at runtime with
   * VYOM_SAMPLE_WORKSPACE=off (read on the server only).
   */
  sampleWorkspace: process.env.VYOM_SAMPLE_WORKSPACE !== 'off',

  /** Where demo requests, privacy questions and job applications go. */
  email: 'prarabdha21@gmail.com',
  /** The legal operator of the site, named on Privacy and Terms. */
  operator: 'Vyom AI',
  founder: { name: 'Prarabdha Soni', bio: 'IITian (Senior software engineer)' },
  /**
   * The literature pilot. These are the only numbers literature copy may use.
   * Prices are per molecule per month, as plain figures without a symbol.
   * Empty `priceFromUsd`: pages say the price is quoted after the pilot.
   * Empty `priceFromInr`: only the USD price is shown.
   */
  pilot: { weeks: 4, molecules: 5, priceFromUsd: '10' as string, priceFromInr: '' as string },
  location: 'Gurugram, India',
  locationMono: 'GURUGRAM, INDIA',
} as const;

export type SiteConfig = typeof siteConfig;

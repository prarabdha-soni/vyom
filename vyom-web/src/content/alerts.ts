/**
 * /intelligence/alerts: official drug-quality alerts, listed at the alert
 * level only. Each title is the issuing authority's own; the counts are the
 * number of entries the original document lists. No product, batch or
 * manufacturer rows are reproduced here: the official document is the record.
 */

export type AlertIssuer = 'CDSCO' | 'WHO';

export type OfficialAlert = {
  readonly id: string;
  readonly issuer: AlertIssuer;
  /** Exactly as the issuing authority titles it. */
  readonly title: string;
  /** The period the alert covers, in the document's own terms. */
  readonly covers: string;
  /** ISO date (YYYY-MM-DD) shown on the authority's listing or news page. */
  readonly releasedOn: string;
  /** How many entries the original document lists. */
  readonly entries: number;
  readonly documentUrl: string;
};

export const alertsMeta = {
  title: 'Official alerts',
  description:
    'Official drug-quality alerts from CDSCO and WHO, listed by alert with a link to each original document.',
} as const;

export const alertsPage = {
  eyebrow: 'OFFICIAL ALERTS · CDSCO · WHO',
  heading: 'Official drug-quality alerts.',
  lead: 'Alerts published by India’s drug regulator and the World Health Organization. Each row links to the original document, which is the authoritative record.',
  chip: 'PUBLIC SOURCE',
  note: 'Read by hand from the issuers’ own pages. This list does not update automatically, and newer alerts may exist.',
  tableLabel: 'Official alerts',
  headers: ['Issuer', 'Alert title', 'Covers', 'Released', 'Entries', 'Document'],
  open: 'Open document',
  opensInNewTab: '(opens in a new tab)',
} as const;

export const issuerName: Record<AlertIssuer, string> = {
  CDSCO: 'CDSCO',
  WHO: 'WHO',
};

export const alerts: readonly OfficialAlert[] = [
  {
    id: 'cdsco-spurious-2025-06',
    issuer: 'CDSCO',
    title: 'List of spurious Drugs for the month of June-2025',
    covers: 'June 2025',
    releasedOn: '2025-07-18',
    entries: 4,
    documentUrl:
      'https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/List%20of%20spurious%20Drugs%20June-2025.pdf',
  },
  {
    id: 'cdsco-nsq-2025-06',
    issuer: 'CDSCO',
    title: 'CDSCO NSQ ALERT FOR THE MONTH OF June 2025',
    covers: 'June 2025',
    releasedOn: '2025-07-18',
    entries: 55,
    documentUrl:
      'https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/CDSCO%20NSQ%20june25.pdf',
  },
  {
    id: 'cdsco-spurious-2025-05',
    issuer: 'CDSCO',
    title: 'List of Drugs, Medical Devices, Vaccine and Cosmetics declared as Spurious for the Month of May-2025',
    covers: 'May 2025',
    releasedOn: '2025-06-20',
    entries: 2,
    documentUrl:
      'https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2018/UploadAlertsFiles/md%20Vaccine%20and%20Cosmetics%20declared%20as%20Spurious%20for%20the%20Month%20of%20May-2025.pdf',
  },
  {
    id: 'who-n5-2025',
    issuer: 'WHO',
    title: 'Medical Product Alert N°5/2025: Substandard (contaminated) oral liquid medicines',
    covers: 'October 2025 (single alert)',
    releasedOn: '2025-10-13',
    entries: 3,
    documentUrl:
      'https://www.who.int/news/item/13-10-2025-medical-product-alert-n-5-2025--substandard-%28contaminated%29-oral-liquid-medicines',
  },
];

const dateFormat = new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

export function formatAlertDate(iso: string): string {
  return dateFormat.format(new Date(`${iso}T00:00:00Z`));
}

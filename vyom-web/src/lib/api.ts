/**
 * Typed boundary to the future backend.
 *
 * Today every call resolves locally — submitDemoRequest() builds a
 * pre-filled mailto: link. When the backend lands it will POST to
 * NEXT_PUBLIC_API_URL instead. **This should be the only file that changes.**
 */

import { siteConfig } from '~/site.config';
import { contactPage } from '@/content/contact';

const { form } = contactPage;

export type Interest = (typeof form.interestOptions)[number]['value'];
export type Market = (typeof form.marketOptions)[number];
export type ScreeningToday = (typeof form.screeningOptions)[number]['value'];

/** Labels used in the email, so the person reading it sees what was chosen. */
const interestLabel = Object.fromEntries(form.interestOptions.map((o) => [o.value, o.label])) as Record<Interest, string>;
const screeningLabel = Object.fromEntries(form.screeningOptions.map((o) => [o.value, o.label])) as Record<ScreeningToday, string>;

/** Reads `?interest=` (literature | verify | dossier). Anything else is ignored. */
export function parseInterest(value: string | null | undefined): Interest | null {
  return value === 'literature' || value === 'verify' || value === 'dossier' ? value : null;
}

export type DemoRequest = {
  readonly name: string;
  readonly email: string;
  readonly company: string;
  readonly role?: string;
  readonly interest: Interest;
  /** One per line: product name and active substance. */
  readonly molecules?: string;
  readonly markets?: readonly Market[];
  readonly screeningToday?: ScreeningToday;
  readonly message?: string;
};

export type SubmitResult =
  | { readonly ok: true; readonly via: 'mailto' | 'api'; readonly mailto?: string; readonly truncated?: boolean }
  | { readonly ok: false; readonly error: string };

const apiUrl = process.env.NEXT_PUBLIC_API_URL;

/** Encoded body length kept under this so the mailto: link opens in every mail app. */
export const MAX_BODY = 1800;
const FOLLOWS = '(full list to follow by email)';
const MORE_FOLLOWS = '(more to follow by email)';

function bodyLines(request: DemoRequest, molecules: string, message: string): string {
  return [
    `Name: ${request.name}`,
    `Work email: ${request.email}`,
    `Company: ${request.company}`,
    `Role: ${request.role || '—'}`,
    `I'm interested in: ${interestLabel[request.interest]}`,
    `Markets: ${request.markets?.length ? request.markets.join(', ') : '—'}`,
    `How we screen today: ${request.screeningToday ? screeningLabel[request.screeningToday] : '—'}`,
    '',
    'Molecules:',
    molecules || '—',
    '',
    'Anything else:',
    message || '—',
  ].join('\n');
}

const encodedLength = (text: string) => encodeURIComponent(text).length;

/**
 * The email body with every field. If it would pass MAX_BODY (encoded), the
 * molecule list is cut line by line and marked as following by email; a very
 * long note is cut last.
 */
export function buildBody(request: DemoRequest): { readonly body: string; readonly truncated: boolean } {
  const lines = (request.molecules ?? '').split('\n').map((line) => line.trim()).filter(Boolean);
  const message = (request.message ?? '').trim();
  const full = bodyLines(request, lines.join('\n'), message);
  if (encodedLength(full) <= MAX_BODY) return { body: full, truncated: false };

  for (let keep = lines.length - 1; keep >= 0; keep -= 1) {
    const body = bodyLines(request, [...lines.slice(0, keep), FOLLOWS].join('\n'), message);
    if (encodedLength(body) <= MAX_BODY) return { body, truncated: true };
  }
  // Still too long: the note itself is the problem. Cut it too.
  let note = message;
  while (note.length > 0) {
    note = note.slice(0, Math.max(0, note.length - 40));
    const body = bodyLines(request, lines.length ? FOLLOWS : '', note ? `${note}… ${MORE_FOLLOWS}` : MORE_FOLLOWS);
    if (encodedLength(body) <= MAX_BODY) return { body, truncated: true };
  }
  return { body: bodyLines(request, FOLLOWS, MORE_FOLLOWS).slice(0, MAX_BODY), truncated: true };
}

export function buildMailto(request: DemoRequest): { readonly href: string; readonly truncated: boolean } {
  const subject = `Vyom — ${interestLabel[request.interest]} — ${request.company}`;
  const { body, truncated } = buildBody(request);
  return {
    href: `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`,
    truncated,
  };
}

/**
 * Submits a demo or pilot request.
 *
 * Without NEXT_PUBLIC_API_URL this returns a mailto: link for the caller to
 * open — no third-party form service, no network call, no tracking.
 */
export async function submitDemoRequest(request: DemoRequest): Promise<SubmitResult> {
  if (!apiUrl) {
    const { href, truncated } = buildMailto(request);
    return { ok: true, via: 'mailto', mailto: href, truncated };
  }

  try {
    const response = await fetch(`${apiUrl}/demo-requests`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      return { ok: false, error: `Request failed with status ${response.status}` };
    }

    return { ok: true, via: 'api' };
  } catch {
    return { ok: false, error: 'Could not reach the server. Please email us instead.' };
  }
}

/** A plain mailto: link for the places that just need one. */
export function contactMailto(subject?: string): string {
  const base = `mailto:${siteConfig.email}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}

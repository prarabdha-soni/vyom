import { ImageResponse } from 'next/og';
import { siteConfig } from '~/site.config';

export const shareImageSize = { width: 1200, height: 630 };

// Light palette from DESIGN.md (globals.css tokens).
const page = '#fcfcfd';
const primary = '#0c0d12';
const muted = '#535968';
const meta = '#646a79';
const accent = '#2563eb';
const cta = '#f7c948';
const line = '#e3e6ed';

/**
 * The site's share image: logo, a headline with an optional underlined
 * highlight, a subline and the site host. Rendered at build time.
 */
export function renderShareImage({
  before,
  highlight = '',
  after = '',
  subline,
}: {
  readonly before: string;
  readonly highlight?: string;
  readonly after?: string;
  readonly subline: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: page,
          borderTop: `8px solid ${cta}`,
          color: primary,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <svg width="48" height="48" viewBox="0 0 30 30" fill="none">
            <ellipse cx="15" cy="15" rx="13" ry="5.2" transform="rotate(-28 15 15)" stroke={accent} strokeWidth="1.6" />
            <circle cx="15" cy="15" r="5.4" fill={primary} />
            <circle cx="26.4" cy="8.9" r="2" fill={accent} />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 600, letterSpacing: '-0.03em' }}>vyom</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', fontSize: 72, fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.035em' }}>
            <span style={{ whiteSpace: highlight ? 'pre' : 'normal' }}>{before}</span>
            {highlight ? <span style={{ borderBottom: `8px solid ${cta}` }}>{highlight}</span> : null}
            <span>{after}</span>
          </div>
          <div style={{ display: 'flex', fontSize: 28, lineHeight: 1.45, color: muted, maxWidth: 980 }}>{subline}</div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: `1px solid ${line}`,
            paddingTop: 22,
            fontSize: 20,
            letterSpacing: '0.08em',
            color: meta,
          }}
        >
          <span>{new URL(siteConfig.url).host.toUpperCase()}</span>
          <span>{siteConfig.locationMono}</span>
        </div>
      </div>
    ),
    shareImageSize,
  );
}

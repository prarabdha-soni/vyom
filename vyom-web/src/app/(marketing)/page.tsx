import type { Metadata } from 'next';
import { homeMeta } from '@/content/home';
import { siteConfig } from '~/site.config';
import {
  CallToAction,
  Hero,
  HowItWorks,
  Platform,
  Problem,
  Standards,
  Trust,
  WhyAiNative,
} from '@/components/home';

export const metadata: Metadata = {
  title: { absolute: homeMeta.title },
  description: homeMeta.description,
};

/** Structured data for search engines; it says no more than the page does. */
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteConfig.name,
  url: siteConfig.url,
  description: homeMeta.description,
  publisher: { '@type': 'Organization', name: siteConfig.operator, url: siteConfig.url },
};

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Hero />
      <Standards />
      <Problem />
      <Platform />
      <HowItWorks />
      <WhyAiNative />
      <Trust />
      <CallToAction />
    </>
  );
}

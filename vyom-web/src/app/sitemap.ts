import type { MetadataRoute } from 'next';
import { benchmarkPublished } from '@/content/benchmark';
import { products } from '@/content/products';
import { siteConfig } from '~/site.config';

export const dynamic = 'force-static';

/** Routes live here as they are built. */
const routes = [
  '/',
  '/literature',
  '/products',
  ...products.map((product) => `/products/${product.slug}`),
  '/platform',
  ...(benchmarkPublished ? ['/benchmark'] : []),
  '/intelligence/alerts',
  '/pricing',
  '/book-demo',
  '/how-we-start',
  '/company',
  '/contact',
  '/privacy',
  '/terms',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return routes.map((route) => ({
    url: new URL(route, siteConfig.url).toString(),
    lastModified,
  }));
}

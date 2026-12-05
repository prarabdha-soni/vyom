import type { NextConfig } from 'next';

/** The six product pages became three modules on 2026-11-27. Old links keep working. */
const retiredProducts: Record<string, string> = {
  cases: '/products/verify/',
  audit: '/products/verify/',
  literature: '/products/radar/',
  reports: '/products/dossier/',
  signal: '/products/',
  os: '/platform/',
};

const nextConfig: NextConfig = {
  // Container images (deploy/) build a self-contained server; Vercel builds are unchanged.
  output: process.env.NEXT_OUTPUT === 'standalone' ? 'standalone' : undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  async redirects() {
    const products = Object.entries(retiredProducts).map(([slug, destination]) => ({
      source: `/products/${slug}`,
      destination,
      permanent: true,
    }));
    // Safety Intelligence is now the official-alerts list only (2026-12-05).
    const intelligence = ['/intelligence', '/intelligence/cases', '/intelligence/cases/:path*'].map((source) => ({
      source,
      destination: '/intelligence/alerts/',
      permanent: true,
    }));
    return [...products, ...intelligence];
  },
};

export default nextConfig;

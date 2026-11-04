import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cloudflare and edge compatible build configuration
  serverExternalPackages: ['better-sqlite3', '@cloudflare/puppeteer'],
};

export default nextConfig;

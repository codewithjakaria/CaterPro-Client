import type { NextConfig } from 'next';

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || 'https://caterpro-server-b5mo.onrender.com'
).replace(/\/+$/, '');

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  agentRules: false,
  async rewrites() {
    return [
      {
        source: '/api/auth/:path*',
        destination: `${apiBaseUrl}/api/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;

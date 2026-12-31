import type { NextConfig } from 'next';

const apiBaseUrl = (
  process.env.NEXT_PUBLIC_API_URL || 'https://caterpro-server-b5mo.onrender.com'
)
  .replace(/\/+$/, '')
  .replace(/\/api$/, '');

const nextConfig: NextConfig = {
  devIndicators: false,
  turbopack: {
    root: process.cwd(),
  },
  agentRules: false,
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: `${apiBaseUrl}/api/:path*`,
      },
    ];
  },
};

export default nextConfig;

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  output: 'standalone',
  rewrites: () => {
    return [
      {
        source: '/api/gitea/:path*',
        destination: 'https://git.gamatecha.com/api/v1/:path*',
      },
    ];
  },
};

export default nextConfig;

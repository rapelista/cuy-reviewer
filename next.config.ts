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
      {
        source: '/api/gitea/attachments/:path*',
        destination: 'https://git.gamatecha.com/:path*',
      },
    ];
  },
};

export default nextConfig;

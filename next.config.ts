import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  distDir: 'dist',
  trailingSlash: true,
  basePath: process.env.NODE_ENV === 'development' ? undefined : process.env.NEXT_PUBLIC_APP_BASE_PATH,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;

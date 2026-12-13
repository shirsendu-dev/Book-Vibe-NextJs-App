import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
  // Dev only: without this, opening the dev server via 127.0.0.1 leaves
  // pages unhydrated (dev assets blocked cross-origin; localhost is the
  // only default-allowed hostname). Note localhost and 127.0.0.1 are
  // different origins with separate localStorage — stick to one of them.
  allowedDevOrigins: ['127.0.0.1'],
  // https://i.ibb.co.com/khHN7Pk/9780143454212.jpg
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ibb.co.com',
        port: '',
        pathname: '/**',
        search: '',
      },
    ],
  },
};

export default nextConfig;

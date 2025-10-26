import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.scdn.co', /* Allows external images, specifically from spotify, to be displayed */
      },
    ],
  },
  serverExternalPackages: ['@tanstack/react-query'],
};

export default nextConfig;

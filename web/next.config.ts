import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_DIST_DIR ? { distDir: process.env.NEXT_DIST_DIR } : {}),
  async redirects() {
    return [
      { source: "/games/sheeping-in", destination: "/games/one-more-baa", permanent: true },
      { source: "/games/sheeping-in/index.html", destination: "/games/one-more-baa/index.html", permanent: true },
    ];
  },
  turbopack: {
    root: __dirname,
  },
};

export default nextConfig;

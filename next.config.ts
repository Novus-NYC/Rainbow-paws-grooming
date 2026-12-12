import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Keep resized images for 31 days instead of re-making them every few
    // hours. Give a replaced photo a new filename so the old one isn't served.
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
};

export default nextConfig;

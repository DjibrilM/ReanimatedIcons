import path from "node:path";
import type { NextConfig } from "next";

const libraryRoot = path.resolve(__dirname, "..");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    externalDir: true,
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "reanimated-icons$": path.join(libraryRoot, "src/motions/index.ts"),
      "reanimated-icons/motions": path.join(libraryRoot, "src/motions/index.ts"),
      "reanimated-icons/pairs": path.join(libraryRoot, "src/pairs/index.ts"),
      "reanimated-icons/styles.css": path.join(libraryRoot, "src/styles/global.css"),
      "@library": path.join(libraryRoot, "src"),
    };
    return config;
  },
};

export default nextConfig;

import path from "node:path";
import type { NextConfig } from "next";

const libraryRoot = path.resolve(__dirname, "..");

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["reanimated-icons"],
  eslint: {
    ignoreDuringBuilds: true,
  },
  experimental: {
    externalDir: true,
  },
  webpack(config) {
    config.resolve.alias = {
      ...config.resolve.alias,
      "@library": path.join(libraryRoot, "src"),
    };
    return config;
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: deploys to Vercel (or any static host) with zero config.
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

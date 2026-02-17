import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next.js 16 uses Turbopack by default for `next dev`.
  // Alias optional peer deps from @standard-community/standard-json to a no-op module.
  turbopack: {
    resolveAlias: {
      effect: "./src/lib/empty-module.ts",
      sury: "./src/lib/empty-module.ts",
      "@valibot/to-json-schema": "./src/lib/empty-module.ts",
    },
  },
  // Stub optional peer deps from @standard-community/standard-json
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      effect: "./src/lib/empty-module.ts",
      sury: "./src/lib/empty-module.ts",
      "@valibot/to-json-schema": "./src/lib/empty-module.ts",
    };
    return config;
  },
};

export default nextConfig;

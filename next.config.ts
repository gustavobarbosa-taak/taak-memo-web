import type { NextConfig } from "next";

const designSystem = "./node_modules/labs-web-components/src";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  compiler: {
    styledComponents: true,
  },
  transpilePackages: ["labs-web-components"],
  turbopack: {
    // Aliases internos do labs-web-components (os mesmos do vite.config.ts de lá).
    resolveAlias: {
      "@global/*": `${designSystem}/global/*`,
      "@components/*": `${designSystem}/components/*`,
      "@icons/*": `${designSystem}/assets/icons/*`,
      "@assets/*": `${designSystem}/assets/*`,
    },
    rules: {
      "*.svg": {
        loaders: ["@svgr/webpack"],
        as: "*.js",
      },
    },
  },
};

export default nextConfig;

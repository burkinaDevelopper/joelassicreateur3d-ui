import type { NextConfig } from "next";
import path from "path";

// L'hébergement cPanel mutualisé limite fortement le nombre de threads/process
// (ulimit -u). Sans ça, libvips (utilisé par sharp pour générer les blur
// placeholders au build) plante avec "glib: Error creating thread: Resource
// temporarily unavailable". On le force ici pour que ça s'applique à chaque
// build/restart sans dépendre d'un export manuel dans le shell.
process.env.VIPS_CONCURRENCY = process.env.VIPS_CONCURRENCY || "1";

const nextConfig: NextConfig = {
  // Evite l'avertissement "multiple lockfiles" sur l'hébergement cPanel,
  // où public_html/ contient un package-lock.json en plus de celui du frontend.
  outputFileTracingRoot: path.join(__dirname),

  // Configuration TypeScript
  typescript: {
    ignoreBuildErrors: false,
  },

  // Silence Turbopack warning when webpack config is present
  turbopack: {},

  // Configuration des images
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    // Désactive l'optimisation via sharp : l'hébergement mutualisé limite
    // la création de threads natifs et fait planter sharp au build/runtime.
    unoptimized: true,
  },

  // Activer le mode React strict
  reactStrictMode: true,

  // Configuration pour supporter les imports SVG
  webpack(config) {
    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find((rule: any) =>
      rule.test?.test?.('.svg'),
    );

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...(fileLoaderRule.resourceQuery?.not || []), /url/] }, // exclude if *.svg?url
        use: ['@svgr/webpack'],
      },
    );

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
};

export default nextConfig;

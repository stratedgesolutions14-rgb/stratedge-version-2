import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // Always build from scratch: Cloudflare keeps .next/cache between builds, and a
    // reused Turbopack cache once shipped a stylesheet missing rules from globals.css.
    turbopackFileSystemCacheForBuild: false,
  },
  // Hide the Next.js dev-tools button in `pnpm dev` (it never shows on the built site).
  devIndicators: false,
  // cacheComponents is deliberately off: this is a fully static site, and every [slug]
  // route uses `dynamicParams = false`, which Next 16 does not allow with cacheComponents.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Same public URLs as the live site.
  async redirects() {
    return [
      // The live site also serves the home page at /home; send those links to /.
      { source: "/home", destination: "/", permanent: true },
      { source: "/seo-company-chennai", destination: "/seo-company-in-chennai", permanent: true },
      { source: "/seo-company-coimbatore", destination: "/seo-company-in-coimbatore", permanent: true },
      { source: "/seo-company-nagercoil", destination: "/seo-company-in-nagercoil", permanent: true },
      // Old location URLs used `seo-company-<city>`; the pages are now `seo-company-in-<city>`.
      { source: "/locations/seo-company-:city((?!in-)[a-z0-9-]+)", destination: "/seo-company-in-:city", permanent: true },
    ];
  },
  async rewrites() {
    return [{ source: "/seo-company-in-:location", destination: "/locations/seo-company-in-:location" }];
  },
  images: {
    /** Serve AVIF first (smallest), then WebP. */
    formats: ["image/avif", "image/webp"],
    /** Next 16 only allows quality 75 unless listed here — needed for crisp portraits. */
    qualities: [75, 90, 100],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;

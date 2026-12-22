import type { NextConfig } from "next";
import legacyRedirects from "./content/redirects.json";

const withSlash = (path: string) => (path.endsWith("/") ? path : `${path}/`);

// Old URLs are matched with a trailing slash; Next.js adds a missing one first.
const permanent = (source: string, destination: string) => ({
  source: withSlash(source),
  destination: withSlash(destination),
  permanent: true,
});

const nextConfig: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { minimumCacheTTL: 2678400 },
  async redirects() {
    return [
      ...Object.entries(legacyRedirects).map(([from, to]) => permanent(from, to)),
      // Remaining WordPress archive URLs
      ...["category", "tag", "page", "author"].map((t) =>
        permanent(`/blog/${t}/:path*`, "/blog"),
      ),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
      {
        source: "/wp-content/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000" }],
      },
    ];
  },
};

export default nextConfig;

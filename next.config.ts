import type { NextConfig } from "next";

interface ISecurityHeaders {
  key: string;
  value: string;
}

const securityHeaders: ISecurityHeaders[] = [
  // Prevents your site from being embedded in an iframe (clickjacking)
  { key: "X-Frame-Options", value: "DENY" },
  // Stops browsers from guessing MIME types
  { key: "X-Content-Type-Options", value: "nosniff" },
  // Controls how much referrer info is sent when clicking external links
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // Disables browser features your portfolio doesn't use
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  // Forces HTTPS
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  /* config options here */
  headers: async () => {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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

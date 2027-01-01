import type { NextConfig } from "next";

import { ownTools } from "./src/content/tools";

const isDev = process.env.NODE_ENV === "development";

// The only other sites allowed inside a window on our pages: our tools that open here.
const toolSites = ownTools
  .filter(({ opensHere }) => opensHere)
  .map(({ url }) => new URL(url).origin);

// Pages are made ahead of time, so scripts can't carry a one-time code. 'unsafe-inline' is the price of that.
// Pictures may come from any https address, because the admin can add projects and tools with one.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  "media-src 'self' https:",
  "font-src 'self'",
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  `frame-src ${toolSites.join(" ") || "'none'"}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const camera = ["self", ...toolSites.map((site) => `"${site}"`)].join(" ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: `camera=(${camera}), microphone=(), geolocation=()`,
        },
      ],
    },
  ],
};

export default nextConfig;

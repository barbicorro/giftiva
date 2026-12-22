import type { NextConfig } from "next";

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];

// Sin `cacheComponents`: todo lo que se ve depende de la sesión.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  experimental: {
    // Una imagen de hasta 1 MB más el resto del formulario.
    serverActions: { bodySizeLimit: "1.5mb" },
  },
  headers: async () => [{ source: "/:path*", headers: SECURITY_HEADERS }],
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

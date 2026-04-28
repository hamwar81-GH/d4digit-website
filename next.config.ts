import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Strict mode for better error detection
  reactStrictMode: true,

  // Image optimization
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },

  // Security & performance headers
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/sitemap.xml",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      {
        source: "/robots.txt",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400" }],
      },
    ];
  },

  // Canonical redirect: always use the production www host.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "d4digit.com" }],
        destination: "https://www.d4digit.com/:path*",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "d4digit-website.vercel.app" }],
        destination: "https://www.d4digit.com/:path*",
        permanent: true,
      },
    ];
  },

  // Compress output
  compress: true,

  // Power headers
  poweredByHeader: false,
};

export default nextConfig;

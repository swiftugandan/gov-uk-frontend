import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    // Common security headers for all static assets
    const securityHeaders = [
      { key: "Access-Control-Allow-Origin", value: "*" },
      {
        key: "Cache-Control",
        value: "public, max-age=31536000, immutable",
      },
      // Prevent MIME type sniffing
      { key: "X-Content-Type-Options", value: "nosniff" },
    ];

    return [
      {
        source: "/assets/:path*",
        headers: securityHeaders,
      },
      {
        source: "/stylesheets/:path*",
        headers: securityHeaders,
      },
      {
        source: "/javascripts/:path*",
        headers: securityHeaders,
      },
      // Security headers for example HTML files
      {
        source: "/examples/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        ],
      },
    ];
  },
};

export default nextConfig;

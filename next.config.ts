import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  devIndicators: false,
  async rewrites() {
    return [
      {
        source: "/cloned-assets/:path*",
        destination: "https://trek-karakol-peak.base44.app/assets/:path*",
      },
      {
        source: "/api/:path*",
        destination: "https://trek-karakol-peak.base44.app/api/:path*",
      },
    ];
  },
};

export default nextConfig;

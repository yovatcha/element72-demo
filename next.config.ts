import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Element72 product-image CDN. Renders a styled fallback on error.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.element72.co.th",
        pathname: "/pub/media/**",
      },
    ],
  },
};

export default nextConfig;

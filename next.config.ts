import type { NextConfig } from "next";

const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "goldbelly.imgix.net",
      },
    ],
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.2"],
  experimental: {
    /* keep existing experimental flags here */
  },
};

export default nextConfig;

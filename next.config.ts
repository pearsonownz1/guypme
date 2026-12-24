import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    return [{ source: "/stepone", destination: "/stepone.pdf" }];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/cats", destination: "https://cats.kinfinds.com", permanent: true },
      { source: "/pets", destination: "https://cats.kinfinds.com", permanent: true },
      { source: "/kitchen", destination: "https://kitchen.kinfinds.com", permanent: true },
      { source: "/desk", destination: "https://desk.kinfinds.com", permanent: true },
      { source: "/office", destination: "https://desk.kinfinds.com", permanent: true },
      { source: "/shop", destination: "https://shop.kinfinds.com", permanent: true },
      { source: "/playbooks", destination: "https://shop.kinfinds.com", permanent: true },
    ];
  },
};

export default nextConfig;
